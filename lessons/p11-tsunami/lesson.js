/* Lesson: p11-tsunami — Sóng thần (Vật lí 11, sóng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-tsunami/depth'].model, D = M.draw;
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
  function boat(x, y) { return '<path d="M' + (x - 20) + ',' + y + ' H' + (x + 20) + ' L' + (x + 13) + ',' + (y + 11) + ' H' + (x - 13) + ' Z" fill="#a16207" stroke="' + INK + '" stroke-width="3"/>' + path('M' + x + ',' + y + ' V' + (y - 22), INK, 3) + '<path d="M' + (x + 3) + ',' + (y - 22) + ' L' + (x + 16) + ',' + (y - 7) + ' H' + (x + 3) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>'; }
  function house(x) { return '<path d="M' + (x - 17) + ',62 L' + x + ',44 L' + (x + 17) + ',62 Z" fill="#dc2626" stroke="' + INK + '" stroke-width="3"/>' + rect(x - 13, 62, 26, 26, '#fef3c7'); }
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(boat(82, 66) + path('M54,86 H112', BL, 4) + sep(128) + house(158) + sep(190) + big(294, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figLift = centred('<path d="M54,98 V80 H96 V64 H140 V98 Z" fill="#a16207" stroke="' + INK + '" stroke-width="3"/>' + path('M54,46 H92 Q100,46 104,36 H140', BL, 5), 103);
  var figLong = centred(path('M54,60 Q130,52 206,60', BL, 5) + path('M54,84 H206 M62,77 L54,84 L62,91 M198,77 L206,84 L198,91', GY, 3), 70);
  var figFast = centred('<path d="M56,64 Q58,54 74,54 H128 Q142,56 146,64 Q142,72 128,72 H70 Q58,72 56,64 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + path('M96,72 L82,92 M66,54 L58,38', INK, 4), 99);

  /* learning part 2 */
  var figSqueeze = centred(path('M54,54 Q70,44 86,54 T118,54'.replace(' T118,54', ' Q102,64 118,54 Q128,44 138,54 Q146,64 154,54 Q160,46 166,54'), BL, 4) + '<path d="M54,98 V90 L166,72 V98 Z" fill="#a16207" stroke="' + INK + '" stroke-width="3"/>', 90);
  var figTall = centred('<path d="M58,96 V80 Q82,78 96,52 Q104,34 122,38 Q110,46 114,62 Q118,80 134,96 Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="3"/>' + sep(152) + house(182), 72);
  var figDry = centred('<path d="M54,96 V72 L170,96 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M96,58 Q104,48 116,58 Q104,68 96,58 Z M96,58 L87,51 V65 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="3"/>', 88);

  /* learning part 3 */
  var figRace = centred(path('M54,48 L64,40 L74,56 L84,40 L94,56 L104,40 L114,56 L124,48 H146 M138,40 L147,48 L138,56', RD, 4) + path('M54,82 Q66,72 78,82 H96 M88,74 L97,82 L88,90', BL, 4), 100);
  var figClock = centred(ball(84, 64, 28, '#fff') + path('M84,64 V44 M84,64 L98,72', INK, 4), 116);

  /* questions */
  var figC1 = card(boat(82, 66) + path('M54,86 H112', BL, 4) + sep(130) + big(264, 84, '?', RED, 54), 126);
  var figC2 = card(house(76) + sep(108) + person(134) + person(162, '#f9a8d4') + sep(188) + big(292, 84, '?', RED, 54), 126);
  var figP1 = card(path('M56,48 H104 Q116,48 112,38 M56,64 H124 M56,80 H100 Q112,80 108,92', GY, 5) + sep(142) + big(270, 84, '?', RED, 54), 126);
  var figP2 = card(rect(56, 66, 44, 24, '#a16207') + rect(104, 66, 44, 24, '#ca8a04') + path('M60,50 H94 M68,43 L60,50 L68,57 M110,50 H144 M136,43 L144,50 L136,57', RD, 4) + sep(166) + big(282, 84, '?', RED, 54), 126);
  var figP3 = card(ball(82, 46, 11, '#fde047') + path('M82,57 V84', INK, 3) + rect(66, 84, 32, 12, '#94a3b8') + sep(118) + big(258, 84, '?', RED, 54), 126);
  var figP4 = card('<path d="M54,88 Q66,58 82,60 Q104,54 112,88 Z" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>' + sep(130) + big(264, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M54,64 Q78,40 102,64 Q126,88 150,64', BL, 5) + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figA1 = card(path('M56,64 L64,48 L74,80 L84,44 L94,82 L102,56 L108,64', RD, 4) + sep(126) + person(152) + sep(178) + big(286, 84, '?', RED, 54), 126);
  var figA2 = card(rect(56, 58, 40, 20, '#f87171', 6) + ball(66, 82, 5, INK) + ball(86, 82, 5, INK) + rect(106, 58, 40, 20, '#93c5fd', 6) + ball(116, 82, 5, INK) + ball(136, 82, 5, INK) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figA3 = card(rect(62, 34, 34, 62, '#1e293b', 6) + rect(67, 42, 24, 44, '#fecaca', 2) + sep(116) + big(258, 84, '?', RED, 54), 126);
  var figSummary = centred(boat(80, 66) + path('M54,86 H108', BL, 4) + sep(126) + house(156), 87);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-tsunami',
    version: 1,
    minutes: 45,
    summary: q('Ngoài khơi sóng thần rất dài, thấp và chạy nhanh. Vào chỗ cạn, nó chậm lại, dồn ngắn và dựng cao.', 'At sea a tsunami is long, low and fast. In the shallows it slows, bunches up and rears high.'),
    terms: [q('sóng thần', 'tsunami'), q('bước sóng', 'wavelength'), q('tốc độ truyền sóng', 'wave speed'), q('độ sâu', 'depth')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THIÊN HÀ TV', verified: '2026-12-27', title: q('Sóng thần xảy ra như thế nào?', 'How does a tsunami happen? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=fsGOFKTGhuo' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Sóng thần hoạt động ra sao (tiếng Anh)', 'How tsunamis work'), url: 'https://www.youtube.com/watch?v=Wx9vPv-T51I' }
    ],
    steps: {
      hook: {
        scenario: q('Người Nhật kể: ngư dân đi đánh cá xa bờ, cả ngày biển êm. Chiều về, làng chài đã bị sóng cuốn sạch.', 'The Japanese tell of fishermen working far offshore on a calm day. They came home to find their village swept away.'),
        prompt: q('Vì sao ngoài khơi họ không thấy gì?', 'Why did they notice nothing out at sea?'),
        figure: { svg: figHook, alt: q('Con thuyền ngoài khơi và ngôi nhà trên bờ.', 'A boat at sea and a house on shore.') },
        options: [
          { text: q('Sóng ấy chỉ sinh ra ở sát bờ', 'That wave was born right by the shore') },
          { text: q('Ngoài khơi nó rất thấp và rất dài', 'Out at sea it is very low and very long') },
          { text: q('Họ mải kéo lưới nên không để ý', 'They were too busy with their nets') }
        ],
        answer: 2,
        reveal: q('Sóng thần đã chạy ngang dưới thuyền họ. Nhưng ở chỗ nước sâu nó thường cao chưa tới một mét, mà trải dài cả trăm ki-lô-mét. Thuyền nhấc lên rồi hạ xuống trong nhiều phút, chậm tới mức không ai hay. Chữ tsunami trong tiếng Nhật nghĩa là “sóng ở bến cảng”.', 'The tsunami ran right under their boats. But over deep water it is mostly under a metre high, spread across a hundred kilometres or more. A boat is lifted and lowered over many minutes, too slowly to feel. In Japanese, tsunami means “harbour wave”.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-tsunami/depth',
        tasks: [
          { id: 'p11qk-t1', auto: true, text: q('Mở Sóng thần ở đâu chạy nhanh hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does a tsunami run faster. Get 4 cases right on the first guess.') },
          { id: 'p11qk-t2', auto: true, text: q('Mở Khi sóng thần vào gần bờ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open When a tsunami nears the shore. Get 4 cases right on the first guess.') },
          { id: 'p11qk-t3', auto: false, text: q('Đổ nước vào khay, sâu một đốt tay, nghiêng nhẹ rồi nhìn sóng chạy qua lại. Đổ sâu gấp ba, làm lại. Lần nào nhanh hơn? Kể rồi đánh dấu.', 'Fill a tray one finger-joint deep, tilt it gently and watch the wave cross. Make it three times deeper and repeat. Which is faster? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ngoài khơi: dài, thấp, nhanh', 'At sea: long, low, fast'), items: [
              { svg: figLift, alt: q('Đáy biển nhô lên, mặt nước nhô theo.', 'The seabed rises and the surface rises too.'), text: q('**Động đất dưới biển** làm đáy nhô lên hay sụt xuống. **Cả cột nước** phía trên bị đẩy theo.', 'An **undersea quake** makes the seabed rise or drop. The **whole column of water** above moves with it.') },
              { svg: figLong, alt: q('Đường cong rất thoải và mũi tên dài.', 'A very gentle curve and a long arrow.'), text: q('**Bước sóng** dài tới **hàng trăm ki-lô-mét**, mà ngoài khơi sóng thường cao **chưa tới một mét**.', 'Its **wavelength** can be **hundreds of kilometres**, yet at sea it is mostly **under a metre** high.') },
              { svg: figFast, alt: q('Chiếc máy bay.', 'A jet plane.'), text: q('Sóng dài như vậy chạy theo **độ sâu**: v = √(g·h). Biển sâu 4000 m thì nhanh cỡ **máy bay**.', 'So long a wave runs by **depth**: v = √(g·h). Over 4000 m of sea it is about as fast as a **jet**.') }
          ] },
          { type: 'check', question: mc('p11qk-c1', 'predict',
            q('Tàu cá đang ở vùng nước rất sâu, xa bờ, thì radio báo có sóng thần. Thuyền trưởng nên làm gì?', 'A fishing boat is far out over very deep water when the radio warns of a tsunami. What should the captain do?'),
            [
              [q('Chạy hết tốc lực về cảng để buộc tàu lại', 'Race back to port at full speed and tie the boat up'), q('Sóng thần dữ nhất ở đâu, ngoài khơi hay trong cảng?', 'Where is a tsunami fiercest, at sea or in port?')],
              [q('Ở lại vùng nước sâu, đừng vào gần bờ', 'Stay over deep water, away from the shore'), q('Ngoài ấy sóng thấp và dài, tàu chỉ nhấc lên rất từ từ.', 'Out there the wave is low and long, and lifts the boat very gently.'), true],
              [q('Vào chỗ nước cạn rồi thả neo cho chắc', 'Move into shallow water and drop anchor'), q('Vào chỗ cạn thì sóng thấp đi hay cao lên?', 'Does the wave get lower or higher in the shallows?')],
              [q('Quay ngang tàu để đón sóng', 'Turn the boat side-on to meet the wave'), q('Chỗ tàu đang ở có con sóng dốc nào không?', 'Is there any steep wave where the boat is?')]
            ],
            q('Phải chờ cơ quan chức năng báo hết nguy hiểm mới vào. Nước trong cảng còn xoáy mạnh nhiều giờ. Còn nếu tàu đang buộc trong cảng thì bỏ tàu, chạy lên cao.', 'Wait for the authorities to say it is over: harbour water keeps swirling for hours. If the boat is tied up in port, leave it and run uphill.'),
            { svg: figC1, alt: q('Con tàu ngoài khơi.', 'A boat out at sea.') }) },
          { type: 'chain', title: q('Vào bờ: chậm, ngắn, cao', 'Near shore: slow, short, high'), items: [
              { svg: figSqueeze, alt: q('Các đỉnh sóng dày dần trên đáy dốc.', 'Crests crowding above a sloping bed.'), text: q('Vào chỗ cạn, phần đầu **chậm lại** trước, phần sau **dồn tới**. Bước sóng **ngắn đi**.', 'In the shallows the front **slows** first and the back **catches up**. The wavelength **shrinks**.') },
              { svg: figTall, alt: q('Sóng dựng cao trước ngôi nhà.', 'A wave rearing up before a house.'), text: q('**Năng lượng** dồn vào **ít nước hơn**, nên sóng **dựng cao** và xô rất mạnh.', 'The **energy** is packed into **less water**, so the wave **rears up** and shoves hard.') },
              { svg: figDry, alt: q('Bãi cát trơ ra và con cá.', 'Bare sand and a fish.'), text: q('Nếu phần trũng tới trước, **biển rút ra** rất xa. Đó là lúc **phải chạy**. Nhưng **không phải lần nào** cũng rút.', 'If the dip comes first, the **sea draws back** a long way. That means **run**. But it does **not always** happen.') }
          ] },
          { type: 'check', question: mc('p11qk-c2', 'explain',
            q('Đợt nước đầu đã rút ra. Vì sao vẫn chưa được xuống bãi tìm đồ?', 'The first flood has drained away. Why must you not go down to look for your things yet?'),
            [
              [q('Vì cát còn ướt, đi sẽ bị lún chân', 'Because the sand is wet and your feet will sink'), q('Cát ướt có phải là thứ giết người không?', 'Is wet sand what kills people?')],
              [q('Vì nước biển rút ra thì sẽ kéo theo mưa lớn', 'Because water flowing out to sea brings heavy rain with it'), q('Sóng thần có làm ra mây mưa không?', 'Does a tsunami make rain clouds?')],
              [q('Vì còn những đợt sau, có khi lớn hơn, cách nhau cả tiếng', 'Because more waves follow, perhaps bigger, up to an hour apart'), q('Nhiều người đã mất vì quay lại sau đợt đầu.', 'Many have died by going back after the first one.'), true],
              [q('Vì đồ đạc đã trôi đi hết rồi', 'Because your things will all be gone'), q('Nếu đồ vẫn còn đó thì xuống có an toàn không?', 'If they were still there, would it be safe?')]
            ],
            q('Sóng thần là một chuỗi đợt nước. Ở lại chỗ cao nhiều giờ, tới khi có thông báo chính thức.', 'A tsunami is a train of waves. Stay on high ground for hours, until there is an official message.'),
            { svg: figC2, alt: q('Ngôi nhà và hai người đứng chờ.', 'A house and two people waiting.') }) },
          { type: 'chain', title: q('Báo trước nhờ đâu?', 'How can we be warned?'), items: [
              { svg: figRace, alt: q('Đường rung đỏ chạy xa hơn sóng xanh.', 'A red tremor ahead of a blue wave.'), text: q('**Sóng địa chấn** chạy trong đá nhanh hơn sóng thần **hàng chục lần**, nên máy đo biết trước.', '**Seismic waves** in rock run **tens of times** faster than a tsunami, so instruments know first.') },
              { svg: figClock, alt: q('Mặt đồng hồ.', 'A clock face.'), text: q('Động đất **ở xa** thì có vài giờ. **Ở gần** chỉ có **vài phút**: đất rung lâu là tín hiệu để chạy.', 'A **far** quake leaves hours. A **near** one leaves **minutes**: long shaking is your signal to run.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Công thức v = √(g·h) chỉ đúng khi bước sóng dài hơn độ sâu nhiều lần. Sóng gió ngoài khơi không theo công thức này.', 'v = √(g·h) holds just when the wavelength is many times the depth. Wind waves at sea do not follow it.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chỗ này nước sâu bao nhiêu?', 'Ask: how deep is the water here?') },
        keyPoints: [
          { svg: figLong, alt: q('Sóng dài và thấp.', 'A long, low wave.'), text: q('Ngoài khơi: dài, thấp, chạy rất nhanh.', 'At sea: long, low and very fast.') },
          { svg: figTall, alt: q('Sóng dựng cao.', 'A wave rearing up.'), text: q('Vào chỗ cạn: chậm, ngắn, dựng cao.', 'In shallows: slow, short and high.') },
          { svg: figClock, alt: q('Đồng hồ.', 'A clock.'), text: q('Ở biển thấy đất rung lâu: chạy lên cao.', 'Long shaking at the beach: run uphill.') }
        ],
        links: [
          { lesson: 'p11-waves', note: q('Con đã biết v = λf và sóng ngang, sóng dọc. Ở đây tần số giữ nguyên mà tốc độ đổi, nên bước sóng phải đổi theo.', 'You know v = λf and the two kinds of wave. Here the frequency stays while the speed changes, so the wavelength must follow.') }
        ]
      },
      practice: {
        questions: [
          mc('p11qk-p1', 'find-error',
            q('Một bạn nói: “Sóng thần là sóng biển gặp gió bão thật mạnh.” Bạn ấy nhầm ở đâu?', 'A classmate says: “A tsunami is a sea wave in a really strong storm.” Where is the slip?'),
            [
              [q('Phải có cả gió bão lẫn trăng tròn thì mới thành sóng thần', 'It takes both a strong storm and a full moon to make a real tsunami'), q('Hôm trời đẹp có động đất dưới biển thì sao?', 'What if the seabed quakes on a fine day?')],
              [q('Gió bão thổi từ bờ ra, không phải từ biển vào', 'Storm winds blow out from land, not in from the sea'), q('Đổi hướng gió thì có thành sóng thần không?', 'Would turning the wind make a tsunami?')],
              [q('Sóng thần chỉ có ở vùng biển lạnh', 'Tsunamis happen just in cold seas'), q('Năm 2004 sóng thần ập vào Thái Lan. Biển ở đó lạnh không?', 'In 2004 one hit Thailand. Is the sea there cold?')],
              [q('Gió chỉ lay lớp nước mặt, sóng thần do cả cột nước bị đẩy', 'Wind stirs the top layer, a tsunami moves the whole depth'), q('Vì thế nó mang nhiều nước và chạy sâu vào đất liền.', 'That is why it carries so much water so far inland.'), true]
            ],
            q('Ngoài động đất, núi lửa phun hay đất đá trượt xuống biển cũng đẩy được cả cột nước. Nước dâng do bão thì nguy hiểm theo cách khác.', 'Besides quakes, eruptions and landslides into the sea can shove the whole depth of water. Storm surge is dangerous in its own, different way.'),
            { svg: figP1, alt: q('Gió thổi.', 'Wind blowing.') }),
          mc('p11qk-p2', 'what-if',
            q('Nếu động đất rất mạnh dưới biển nhưng hai mảng chỉ trượt ngang qua nhau thì sao?', 'What if a very strong undersea quake just slides two plates sideways past each other?'),
            [
              [q('Sóng thần sẽ to gấp đôi', 'The tsunami will be twice as big'), q('Trượt ngang có nâng nước lên không?', 'Does sliding sideways lift any water?')],
              [q('Biển sẽ nứt ra làm hai', 'The sea will split in two'), q('Nước có tự lấp vào khe được không?', 'Can water fill a gap by itself?')],
              [q('Thường chỉ có sóng nhỏ, vì nước ít bị nâng lên', 'Mostly just small waves, as little water is lifted'), q('Mạnh thôi chưa đủ. Đáy biển phải nhô lên hoặc sụt xuống.', 'Strength is not enough. The seabed has to rise or drop.'), true],
              [q('Sóng sẽ chạy ngang theo bờ, không bao giờ vào bờ', 'Waves will just run along the coast and never come ashore'), q('Sóng lan theo một hướng hay nhiều hướng?', 'Do waves spread one way or many ways?')]
            ],
            q('Người đứng trên bờ không biết được đáy biển vừa nhô lên hay trượt ngang. Thấy đất rung lâu là cứ chạy lên cao đã.', 'Standing on the beach you cannot tell which way the seabed moved. If the ground shakes for long, head uphill anyway.'),
            { svg: figP2, alt: q('Hai khối đất trượt ngang.', 'Two blocks sliding sideways.') }),
          mc('p11qk-p3', 'explain',
            q('Ngoài khơi, sóng gió nhấp nhô mấy mét. Máy đặt dưới đáy biển vẫn nhận ra sóng thần chỉ cao vài xăng-ti-mét. Vì sao?', 'Out at sea, wind waves toss by metres. A sensor on the seabed still spots a tsunami just centimetres high. How?'),
            [
              [q('Vì sóng thần có màu khác với sóng gió, nên máy nhìn ra được', 'Because a tsunami has a different colour, so the sensor can see it'), q('Dưới đáy biển tối om, máy nhìn bằng gì?', 'It is pitch dark down there. What would it see with?')],
              [q('Vì sóng gió ngắn, xuống sâu là tắt; sóng thần dài nên áp suất đổi tới tận đáy', 'Because short wind waves die out with depth, while a long tsunami changes pressure down to the bottom'), q('Lặn xuống sâu thì hết chòng chành cũng vì vậy.', 'That is why the rocking stops when you dive deep.'), true],
              [q('Vì ở đáy biển có dòng nước ấm', 'Because there is a warm current on the seabed'), q('Máy đo áp suất hay đo nhiệt độ?', 'Does it measure pressure or heat?')],
              [q('Vì sóng thần kêu rất to dưới nước, máy nghe được từ xa', 'Because a tsunami is very loud under water and is heard from afar'), q('Sóng dâng lên chậm trong nhiều phút có kêu to không?', 'Is a rise that takes many minutes loud?')]
            ],
            q('Máy ở đáy báo lên phao trên mặt, phao gửi tin qua vệ tinh. Nhờ vậy người ta biết có sóng thật hay không, đỡ báo động nhầm.', 'The seabed sensor tells a buoy, and the buoy sends word by satellite. So people learn whether a wave is real, with fewer false alarms.'),
            { svg: figP3, alt: q('Phao trên mặt, máy dưới đáy.', 'A buoy on top, a sensor below.') }),
          {
            id: 'p11qk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Sóng thần chạy 200 m/s ngoài khơi. Một hòn đảo ở cách đó 1440 km. Người trên đảo có bao nhiêu phút?', 'A tsunami runs at 200 m/s across the ocean. An island lies 1440 km away. How many minutes do the islanders have?'),
            figure: { svg: figP4, alt: q('Hòn đảo.', 'An island.') },
            answer: 120, tolerance: 0, unit: q('phút', 'minutes'),
            commonErrors: [
              { value: 7200, feedback: q('Đó là số giây. Đề hỏi phút.', 'That is in seconds. Minutes are asked for.') },
              { value: 2, feedback: q('Đó là số giờ. Đề hỏi phút.', 'That is in hours. Minutes are asked for.') }
            ],
            wrongFeedback: q('Đổi quãng đường ra mét rồi chia cho tốc độ.', 'Turn the distance into metres, then divide by the speed.'),
            hint: q('1440000 : 200 = 7200 giây.', '1440000 : 200 = 7200 seconds.'),
            explain: q('1440000 : 200 = 7200 giây, tức 120 phút. Sóng thần từ rãnh Manila tới miền Trung nước ta cũng mất cỡ ấy theo các mô hình.', '1440000 : 200 = 7200 seconds, or 120 minutes. In computer models, a tsunami from the Manila Trench takes about that long to reach central Viet Nam.')
          },
          {
            id: 'p11qk-p5', type: 'order', kind: 'predict',
            prompt: q('Một trận sóng thần diễn ra thế nào? Xếp theo thứ tự.', 'How does a tsunami unfold? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đáy biển bật lên', 'The seabed jumps up') },
              { text: q('Cả cột nước phía trên bị đội lên', 'The whole column of water above is lifted') },
              { text: q('Sóng thấp và dài toả ra khắp đại dương', 'A low, long wave spreads across the ocean') },
              { text: q('Tới chỗ cạn, sóng chậm lại và dựng cao', 'In the shallows it slows and rears up') }
            ],
            wrongFeedback: q('Nước đang đứng yên, cái gì đẩy nó trước?', 'The water was still. What pushed it first?'),
            hint: q('Đáy bật, nước đội lên, toả ra, dựng cao.', 'Seabed, lifted water, spreading, rearing up.'),
            explain: q('Từ bước đầu tới bước cuối có khi vài phút, có khi nửa ngày, tuỳ con ở gần hay xa chỗ động đất.', 'From first step to last may take minutes or half a day, depending on how far you are from the quake.')
          },
          mc('p11qk-p6', 'compute',
            q('Ở chỗ sâu, sóng chạy 150 m/s và có bước sóng 90 km. Vào chỗ cạn còn 15 m/s, tần số không đổi. Bước sóng còn bao nhiêu?', 'In deep water a wave runs at 150 m/s with a wavelength of 90 km. In the shallows it drops to 15 m/s with the same frequency. What is the wavelength now?'),
            [
              [q('9 km', '9 km'), q('Tốc độ giảm mười lần thì bước sóng cũng ngắn lại mười lần.', 'A tenth of the speed gives a tenth of the wavelength.'), true],
              [q('90 km', '90 km'), q('Tần số không đổi mà tốc độ đổi. Vậy v = λf còn đúng không?', 'The speed changed, the frequency did not. Does v = λf still hold?')],
              [q('900 km', '900 km'), q('Đỉnh trước chậm lại thì khoảng cách dài ra hay ngắn đi?', 'If the front crest slows, does the gap grow or shrink?')],
              [q('75 km', '75 km'), q('Con lấy ki-lô-mét trừ cho mét trên giây. Trừ được không?', 'You took metres per second from kilometres. Is that allowed?')]
            ],
            q('Bước sóng vẫn còn cả chín ki-lô-mét, nên nước dâng liên tục nhiều phút chứ không vỗ một cái rồi thôi.', 'It is still nine kilometres long, so the water keeps rising for minutes rather than slapping once and stopping.'),
            { svg: figP6, alt: q('Một bước sóng.', 'One wavelength.') })
        ]
      },
      apply: {
        intro: q('Đất rung ở bãi biển, xe dồn trên cao tốc, và một tin lan trên mạng.', 'Shaking at the beach, cars bunching up, and a post going round.'),
        questions: [
          mc('p11qk-a1', 'real-world',
            q('Con đang chơi ở bãi biển thì đất rung mạnh và lâu, đứng không vững. Chưa có loa báo gì. Con làm gì?', 'You are on a beach when the ground shakes hard and long, and you can barely stand. No siren has sounded. What do you do?'),
            [
              [q('Hết rung là chạy bộ ngay lên chỗ cao, vừa chạy vừa gọi mọi người', 'Once it stops, run to high ground at once, calling to others as you go'), q('Nếu động đất ở gần, sóng tới trong vài phút, trước cả loa báo.', 'If the quake was near, waves come within minutes, before any siren.'), true],
              [q('Đứng chờ loa báo rồi mới đi cho chắc', 'Wait for the siren before you move, to be sure'), q('Nếu sóng tới trước loa thì sao?', 'What if the wave comes before the siren?')],
              [q('Ra mép nước xem biển có rút không', 'Go to the water’s edge to see if the sea draws back'), q('Có phải lần nào biển cũng rút trước không?', 'Does the sea draw back each time?')],
              [q('Lên xe hơi, lái dọc bờ biển về khách sạn', 'Get in the car and drive along the coast to the hotel'), q('Dọc bờ biển là đi xa sóng hay đi cùng sóng?', 'Does the coast road take you away from the wave?')]
            ],
            q('Không có đồi thì chạy vào sâu trong đất liền, hoặc lên tầng cao của nhà bê tông chắc. Đừng quay lại lấy đồ. Gọi cứu nạn: 112.', 'With no hill, go as far inland as you can, or up a strong concrete building. Never go back for your things. For rescue, call 112.'),
            { svg: figA1, alt: q('Đất rung và một người.', 'Shaking ground and a person.') }),
          mc('p11qk-a2', 'connect',
            q('Xe đang chạy nhanh trên cao tốc. Tới chỗ sửa đường, xe đầu chậm lại, các xe sau dồn sát vào nhau. Chuyện này giống điều gì?', 'Cars speed along a motorway. At roadworks the first car slows and those behind bunch up. What is this like?'),
            [
              [q('Tiếng còi xe đang chạy xa dần', 'The horn of a car driving away'), q('Ở đó nguồn sóng chuyển động. Còn ở đây cái gì đổi?', 'There the source moves. What changes here?')],
              [q('Một sợi dây đàn đang rung', 'A guitar string vibrating'), q('Sóng trên dây đàn có đi tới chỗ nào cạn hơn không?', 'Does a wave on a string reach any shallows?')],
              [q('Hai loa cùng phát, có chỗ to chỗ nhỏ', 'Two speakers, loud in some spots and soft in others'), q('Ở đây có hai nguồn không?', 'Are there two sources here?')],
              [q('Sóng thần chạy vào gần bờ', 'A tsunami nearing the shore'), q('Phần trước chậm lại, phần sau dồn tới.', 'The front slows and the back catches up.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: xe dồn lại thì nằm yên thành hàng, còn nước dồn lại thì dâng cao lên.', 'The picture breaks at one point: bunched cars just sit in a line, while bunched water piles up.'),
            { svg: figA2, alt: q('Hai chiếc xe dồn sát nhau.', 'Two cars close together.') }),
          {
            id: 'p11qk-a3', type: 'open', kind: 'explain',
            prompt: q('Mạng lan truyền tin: “Đúng 7 giờ tối mai sẽ có sóng thần ở Nha Trang, chia sẻ gấp!” Con nói gì với cả nhà?', 'A post is spreading: “A tsunami will hit Nha Trang at exactly 7 tomorrow evening, share now!” What do you tell your family?'),
            figure: { svg: figA3, alt: q('Chiếc điện thoại có tin nhắn đỏ.', 'A phone with a red message.') },
            points: [
              q('Chưa ai đoán được ngày giờ động đất.', 'Nobody can predict the hour of a quake.'),
              q('Xem tin ở cơ quan báo tin động đất, sóng thần.', 'Check the official quake and tsunami office.'),
              q('Không chia sẻ tin chưa kiểm.', 'Do not share unchecked news.')
            ],
            model: q('Tin này sai rồi. Chưa ai biết trước ngày giờ động đất. Người ta chỉ báo được sóng thần sau khi đất đã rung, vì sóng cần thời gian mới tới. Nhà mình xem tin ở cơ quan báo tin động đất và đài báo, đừng chia sẻ. Nhưng nếu ở biển mà đất rung lâu thì chạy lên cao liền.', 'This is false. Nobody knows the hour of a quake in advance. A tsunami can be warned of just after the ground has shaken, since the wave needs time to arrive. Let us check the official quake office and the news, and not share it. But if the ground shakes for long at the beach, run uphill at once.'),
            explain: q('Tin giả làm người ta hoảng, rồi lần sau có báo động thật lại không tin. Đó mới là cái hại lớn.', 'False news scares people, and then they ignore the real alarm. That is the greater harm.')
          }
        ],
        mission: q('Lần tới cả nhà đi biển, việc đầu tiên khi tới nơi: cùng tìm chỗ cao gần nhất, đi bộ thử một lần và bấm giờ. Hẹn luôn: nếu lạc nhau thì ai cũng tới đó, không quay lại tìm.', 'On your next beach trip, first thing on arrival: find the nearest high ground together, walk there once and time it. Agree that if you get split up, all go there and nobody turns back.')
      },
      review: {
        cards: [
          { id: 'p11qk-r1', front: q('Sóng thần sinh ra từ đâu?', 'What starts a tsunami?'), back: q('Thường do đáy biển nhô lên hay sụt xuống đột ngột.', 'Mostly a sudden rise or drop of the seabed.') },
          { id: 'p11qk-r2', front: q('Vì sao ngoài khơi khó nhận ra?', 'Why is it hard to notice at sea?'), back: q('Vì nó rất thấp và rất dài.', 'It is very low and very long.') },
          { id: 'p11qk-r3', front: q('Tốc độ của nó theo cái gì?', 'What sets its speed?'), back: q('Theo độ sâu của nước.', 'The depth of the water.') },
          { id: 'p11qk-r4', front: q('Vì sao vào bờ lại cao lên?', 'Why does it grow near the shore?'), back: q('Phần sau dồn tới, năng lượng nằm trong ít nước hơn.', 'The back catches up and the energy sits in less water.') },
          { id: 'p11qk-r5', front: q('Đất rung lâu ở bãi biển thì làm gì?', 'Long shaking at the beach: what do you do?'), back: q('Chạy ngay lên chỗ cao, không chờ loa.', 'Run to high ground at once, siren or not.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
