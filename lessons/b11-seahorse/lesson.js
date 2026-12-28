/* Lesson: b11-seahorse — Cá ngựa đực mang thai: giao tử, túi ấp, trao đổi khí, độ mặn, bảo tồn (Sinh học 11, sinh sản ở động vật, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-seahorse/pouch-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fef9c3', OR = '#fdba74', PK = '#f9a8d4', SEA = '#bae6fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function horse(x, y, c, big) { return path('M' + (x - 2) + ',' + (y + 14) + ' Q' + (x + 4) + ',' + (y + 44) + ' ' + (x - 10) + ',' + (y + 44) + ' Q' + (x - 20) + ',' + (y + 42) + ' ' + (x - 14) + ',' + (y + 34), INK, 11) + path('M' + (x - 2) + ',' + (y + 14) + ' Q' + (x + 4) + ',' + (y + 44) + ' ' + (x - 10) + ',' + (y + 44) + ' Q' + (x - 20) + ',' + (y + 42) + ' ' + (x - 14) + ',' + (y + 34), c, 6) + '<path d="M' + (x - 6) + ',' + (y - 26) + ' Q' + (x + 14) + ',' + (y - 20) + ' ' + (x + 8) + ',' + (y + 4) + ' Q' + (x + 6) + ',' + (y + 18) + ' ' + (x - 6) + ',' + (y + 20) + ' Q' + (x - (big ? 30 : 16)) + ',' + (y + 12) + ' ' + (x - (big ? 20 : 12)) + ',' + (y - 4) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + rect(x - 30, y - 36, 22, 8, c, 3) + ball(x - 4, y - 34, 11, c) + ball(x - 6, y - 36, 2, INK); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(horse(120, 58, OR, true) + [[62, 48], [72, 66], [58, 82]].map(function (p) { return ball(p[0], p[1], 5, OR); }).join('') + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figCells = mid(ball(76, 60, 21, YL) + ball(132, 60, 7, '#93c5fd') + path('M141,60 Q147,52 151,60 Q154,66 158,60', INK, 3));
  var figGive = mid(horse(146, 58, PK, false) + horse(84, 58, OR, true));
  var figBrood = mid('<path d="M58,34 Q104,14 150,34 Q160,100 104,108 Q48,100 58,34 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + [[82, 50], [112, 46], [134, 62], [78, 78], [106, 74], [124, 90]].map(function (p) { return ball(p[0], p[1], 9, YL); }).join(''));

  /* learning part 2 */
  var figGas = mid(rect(54, 24, 20, 82, '#fca5a5', 4) + ball(136, 64, 20, YL) + path('M82,50 H106 M98,42 L108,50 L98,58', RD, 5) + path('M108,82 H84 M92,74 L82,82 L92,90', DG, 5));
  var figSalt = mid(rect(56, 34, 38, 66, SEA, 4) + ball(75, 72, 5, WH) + rect(114, 34, 38, 66, SEA, 4) + [[126, 50], [142, 58], [126, 70], [142, 80], [128, 90]].map(function (p) { return ball(p[0], p[1], 5, WH); }).join(''));
  var figFeed = mid('<path d="M66,30 Q86,58 66,74 Q46,58 66,30 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + path('M88,62 H108 M99,53 L110,62 L99,71', GN, 5) + ball(138, 62, 20, YL) + ball(134, 60, 4, INK));

  /* learning part 3 */
  var figBirth = mid(horse(136, 58, OR, true) + [[60, 30], [76, 48], [62, 62], [80, 76], [62, 90]].map(function (p) { return ball(p[0], p[1], 5, OR); }).join(''));
  var figFew = mid([0, 1, 2, 3, 4].map(function (i) { return [0, 1, 2, 3].map(function (j) { return ball(64 + 20 * i, 30 + 22 * j, 6, i === 2 && j === 1 ? GN : GY); }).join(''); }).join(''));

  /* questions */
  var figC1 = card(horse(112, 58, OR, false) + sep(172) + ques(286, 84), 126);
  var figC2 = card(horse(82, 58, OR, true) + '<path d="M130,28 Q156,28 154,62 Q154,102 130,102 Q116,84 124,62 Q116,44 130,28 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP1 = card(horse(112, 58, OR, true) + sep(172) + ques(286, 84), 126);
  var figP2 = card('<path d="M62,30 Q50,104 104,106 Q158,104 146,30" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + ball(88, 74, 8, YL) + ball(112, 84, 8, YL) + ball(124, 62, 8, YL) + sep(172) + ques(286, 84), 126);
  var figP3 = card(horse(112, 58, PK, false) + sep(172) + ques(286, 84), 126);
  var figP4 = card([0, 1, 2, 3, 4].map(function (i) { return ball(64 + 20 * i, 46, 7, OR) + ball(64 + 20 * i, 78, 7, OR); }).join('') + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(104, 62, 34, YL) + ball(96, 58, 6, INK) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(74, 40, 60, 66, '#fde68a', 8) + rect(88, 20, 32, 16, '#b45309', 3) + path('M104,56 Q116,60 108,74 Q102,84 108,94', DG, 6) + sep(172) + ques(286, 84), 126);
  var figA2 = card(ball(104, 40, 22, WH) + rect(92, 32, 26, 16, '#1e3a8a', 5) + rect(76, 68, 56, 38, WH, 8) + rect(92, 78, 24, 14, '#f87171', 2) + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(84, 46, 16, '#fcd9b6') + rect(66, 68, 38, 36, '#60a5fa', 8) + ball(132, 66, 11, '#fcd9b6') + rect(120, 82, 25, 22, YL, 6) + sep(172) + ques(286, 84), 126);
  var figSummary = figBrood;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-seahorse',
    version: 1,
    minutes: 45,
    summary: q('Con cái tạo trứng rồi chuyển vào túi của con đực. Túi đưa oxygen, chỉnh độ mặn, thêm chất béo cho phôi. Đực hay cái tính theo giao tử.', 'The female makes eggs and passes them into the male’s pouch. It brings oxygen, adjusts salt and adds fats. Sex is told by gametes.'),
    terms: [q('túi ấp', 'brood pouch'), q('giao tử', 'gamete'), q('phôi', 'embryo'), q('tiến hoá hội tụ', 'convergent evolution')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Đố Biết Vì Sao', verified: '2026-12-27', title: q('Vì sao cá ngựa đực lại mang thai?', 'Why male seahorses get pregnant (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ZKD2Vohwloc' },
      { kind: 'video', lang: 'en', source: 'Frankenscience', verified: '2026-12-27', title: q('Cá ngựa đực tiến hoá để sinh con thế nào? (tiếng Anh)', 'How male seahorses evolved to give birth'), url: 'https://www.youtube.com/watch?v=UxI2hKxFfAA' }
    ],
    steps: {
      hook: {
        scenario: q('Ở viện hải dương, Nam dán mũi vô bể kính. Một con cá ngựa bụng tròn vo cứ gập người, gập người. Bỗng “phụt”: mấy chục con bé xíu bắn ra, bơi tứ tung. Nam reo: “Mẹ nó đẻ kìa!” Chú nhân viên cười: “Con đó là cha.”', 'At the aquarium Nam presses his nose to the glass. A seahorse with a round belly bends, and bends again. Suddenly, puff! Dozens of tiny ones shoot out and scatter. “Look, she is having babies!” he shouts. The keeper smiles. “That one is the father.”'),
        prompt: q('Con đực làm sao mà đẻ được?', 'How can a male give birth?'),
        figure: { svg: figHook, alt: q('Cá ngựa bụng to và mấy con nhỏ.', 'A big-bellied seahorse with small ones.') },
        options: [
          { text: q('Nó đã đổi từ đực thành cái', 'It changed from male to female') },
          { text: q('Nó ngậm con trong miệng rồi nhả ra', 'It kept them in its mouth') },
          { text: q('Nó mang trứng của con cái trong túi ở bụng', 'It carried her eggs in a belly pouch') }
        ],
        answer: 2,
        reveal: q('Nó mang trứng của con cái trong túi ở bụng. Con cái tạo trứng rồi chuyển qua. Con đực cho tinh trùng, giữ đàn phôi trong cái túi kín vài tuần. Lúc con đủ lớn, cái túi co bóp đẩy chúng ra ngoài.', 'It carried her eggs in a belly pouch. She makes the eggs and hands them over. He adds sperm and keeps the embryos in the closed pouch for some weeks. When they are ready, the pouch squeezes them out.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-seahorse/pouch-lab',
        tasks: [
          { id: 'b11sh-t1', auto: true, text: q('Mở Có lợi hay bất lợi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Help or harm. Get 4 cases right on the first guess.') },
          { id: 'b11sh-t2', auto: true, text: q('Mở Bạn của cá ngựa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Friends of seahorses. Get 4 cases right on the first guess.') },
          { id: 'b11sh-t3', auto: false, text: q('Đứng một chân trong một phút, rồi đứng lại mà một tay vịn ghế. Cá ngựa bơi yếu, cuộn đuôi vào cỏ biển kiểu đó. Rồi đánh dấu.', 'Stand on one leg for a minute, then again holding a chair. Seahorses swim weakly and curl their tails round seagrass like that. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ai cho gì?', 'Who gives what?'), items: [
              { svg: figCells, alt: q('Tế bào trứng to và tinh trùng nhỏ.', 'A large egg and a small sperm.'), text: q('Con **cái** tạo **trứng** to, có noãn hoàng. Con **đực** tạo **tinh trùng** nhỏ. Cá ngựa cũng vậy.', 'A **female** makes large, yolky **eggs**. A **male** makes tiny **sperm**. Seahorses are no exception.') },
              { svg: figGive, alt: q('Hai con cá ngựa sát nhau.', 'Two seahorses close together.'), text: q('Con cái **chuyển trứng** vào túi ấp trước bụng con đực. Trứng được **thụ tinh** với tinh trùng của nó.', 'She **passes her eggs** into the brood pouch on his belly. They are **fertilised** by his sperm.') },
              { svg: figBrood, alt: q('Cái túi kín với nhiều trứng tròn.', 'A closed pouch full of round eggs.'), text: q('Miệng túi **khép lại**. Phôi nằm sát vách túi. Tuỳ loài, thai kì dài khoảng **2 tới 4 tuần**.', 'The pouch **closes**. Embryos nestle in its wall. Depending on species, pregnancy lasts about **2 to 4 weeks**.') }
          ] },
          { type: 'check', question: mc('b11sh-c1', 'predict',
            q('Một ông cha cá ngựa vừa đẻ xong sáng nay, bụng xẹp lép. Theo con, vài ngày tới dễ có chuyện gì?', 'A seahorse father gave birth this morning and his belly is flat again. What is likely in the next few days?'),
            [
              [q('Cha chết vì kiệt sức', 'He dies, worn out'), q('Nếu vậy sao có đôi đẻ nhiều lứa một mùa?', 'Then how can a pair have several broods a season?')],
              [q('Cha nhận lứa trứng mới', 'He takes in a new batch of eggs'), q('Trong lúc cha mang bầu, con cái đã chuẩn bị trứng rồi.', 'While he was pregnant, she was getting eggs ready.'), true],
              [q('Cha hoá thành mẹ', 'He turns into a female'), q('Con đực có đổi giới sau khi đẻ không?', 'Does birth change his sex?')],
              [q('Cha xin nghỉ thai sản sáu tháng, nằm võng coi phim, nhờ bà nội cá ngựa hầm giò heo đu đủ', 'He takes six months of leave, lies in a hammock with films and asks Grandma seahorse for papaya soup'), q('Dưới biển có giò heo không?', 'Is there papaya soup in the sea?')]
            ],
            q('Mùa ấm, một đôi có thể sinh hết lứa này tới lứa khác.', 'In warm months a pair may have one brood after another.'),
            { svg: figC1, alt: q('Con cá ngựa bụng xẹp.', 'A seahorse with a flat belly.') }) },
          { type: 'chain', title: q('Bên trong cái túi', 'Inside the pouch'), items: [
              { svg: figGas, alt: q('Mạch máu đỏ, mũi tên tới phôi và mũi tên về.', 'A red vessel with arrows to and from an embryo.'), text: q('**Mạch máu** trong vách túi mang **oxygen** tới và lấy **CO₂** đi, giống việc của nhau thai.', '**Blood vessels** in the wall bring **oxygen** and take away **CO₂**, much like a placenta.') },
              { svg: figSalt, alt: q('Hai ly nước, ly sau nhiều hạt muối hơn.', 'Two tanks, the second with more salt.'), text: q('Túi giữ **độ mặn** vừa với phôi, rồi chỉnh dần để con **quen nước biển** trước khi sinh.', 'The pouch keeps the **salt level** right, then shifts it so the young are **used to seawater** by birth.') },
              { svg: figFeed, alt: q('Giọt chất béo, mũi tên tới phôi có mắt.', 'A drop of fat, an arrow to an embryo with an eye.'), text: q('Phôi ăn **noãn hoàng** của mẹ, và được cha tiếp thêm **chất béo**.', 'Embryos live on their mother’s **yolk** and get extra **fats** from their father.') }
          ] },
          { type: 'check', question: mc('b11sh-c2', 'explain',
            q('Các nhà khoa học hay so cái túi cá ngựa với nhau thai của người. Cá và người đâu có họ gần. Vì sao so được?', 'Scientists often compare the seahorse pouch to the human placenta. Fish and people are not close kin. Why does it make sense?'),
            [
              [q('Vì hai thứ cùng màu đỏ', 'Both are red'), q('Cà chua cũng đỏ, có phải nhau thai không?', 'A tomato is red too. Is it a placenta?')],
              [q('Vì người là con cháu cá ngựa', 'People descend from seahorses'), q('Bà cố của con có đuôi cuộn không?', 'Did your great-grandmother have a curly tail?')],
              [q('Chúng làm cùng một việc, dù hình thành theo hai đường riêng', 'They do the same job, though each arose on its own path'), q('Cùng một khó khăn, hai nhóm vật tìm ra lời giải giống nhau.', 'One problem, and two groups found a similar answer.'), true],
              [q('Vì cả hai đều biết hát ru, mỗi tối ru một bài, bữa nào quên lời thì ngân nga cho tới sáng', 'Both know lullabies and sing one each night, and when they forget the words they hum until morning'), q('Cái túi có biết hát không?', 'Can a pouch sing?')]
            ],
            q('Người ta gọi đó là tiến hoá hội tụ.', 'This is called convergent evolution.'),
            { svg: figC2, alt: q('Cá ngựa cha và bụng bầu của người.', 'A seahorse father and a pregnant belly.') }) },
          { type: 'chain', title: q('Ra biển lớn', 'Out to sea'), items: [
              { svg: figBirth, alt: q('Cá ngựa cha và đàn con bơi ra.', 'A father and his young swimming out.'), text: q('Cha **co bóp** đẩy con ra, từ vài chục tới **hơn một nghìn**. Con phải **tự lo** liền.', 'He **squeezes** them out, from dozens to **over a thousand**. They must **fend for themselves** at once.') },
              { svg: figFew, alt: q('Nhiều chấm xám, một chấm xanh.', 'Many grey dots and one green.'), text: q('**Rất ít con** sống tới lớn. Người bắt cá ngựa làm thuốc và quà lưu niệm lại làm chúng **ít thêm**.', '**Very few** live to grow up. Catching them for medicine and souvenirs makes them **rarer still**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể chung cho cả nhóm. Có nhiều loài cá ngựa, số con và thời gian mang thai khác nhau.', 'We speak of the whole group. There are many species, with different brood sizes and pregnancy lengths.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: con nào tạo trứng, con nào tạo tinh trùng, và ai chăm con?', 'Ask: who makes eggs, who makes sperm, and who does the caring?') },
        keyPoints: [
          { svg: figCells, alt: q('Đực hay cái tính theo giao tử.', 'Sex is told by gametes.'), text: q('Con đực vẫn tạo tinh trùng.', 'The male still makes sperm.') },
          { svg: figGas, alt: q('Túi ấp làm việc giống nhau thai.', 'The brood pouch works like a placenta.'), text: q('Đưa oxygen, lấy CO₂ đi.', 'Oxygen in, CO₂ out.') },
          { svg: figFew, alt: q('Đẻ nhiều nhưng sống rất ít.', 'Many are born, very few survive.'), text: q('Cá ngựa cần được bảo vệ.', 'Seahorses need protecting.') }
        ],
        links: [
          { lesson: 'b11-animal-repro', note: q('Con đã biết trứng, tinh trùng và thụ tinh. Cá ngựa cũng có đủ các bước đó, chỉ đổi chỗ người mang con.', 'You know about eggs, sperm and fertilisation. Seahorses have all those steps; what changes is who carries the young.') }
        ]
      },
      practice: {
        questions: [
          mc('b11sh-p1', 'find-error',
            q('Bạn nói: “Con nào mang bầu thì con đó là cái. Vậy con này là cái rồi!” Nhầm ở đâu?', 'A friend says, “Whoever is pregnant is the female. So this one is female!” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Vậy con kia, con tạo ra trứng, gọi là gì?', 'Then what is the one that made the eggs?')],
              [q('Phải nói là con to hơn mới là cái', 'It should say the bigger one is female'), q('Gà trống to hơn gà mái, vậy gà trống là cái à?', 'A cock is bigger than a hen. Is he female?')],
              [q('Phải nói là cá ngựa không có giới tính', 'It should say they have no sexes'), q('Vậy tinh trùng từ đâu ra?', 'Then where do sperm come from?')],
              [q('Đực hay cái tính theo loại giao tử nó tạo ra, chứ không theo con nào mang con', 'Sex is told by the gametes an animal makes, not by who carries the young'), q('Cái bụng to chỉ cho biết ai đang trông con.', 'A big belly just shows who is minding the young.'), true]
            ],
            q('Cá chìa vôi và rồng biển, họ hàng của cá ngựa, cũng để cha lo trứng.', 'Pipefish and sea dragons, their relatives, also leave the eggs to father.'),
            { svg: figP1, alt: q('Cá ngựa bụng to.', 'A seahorse with a big belly.') }),
          mc('b11sh-p2', 'what-if',
            q('Giả sử cái túi hở toang ngay từ ngày đầu, nước biển tràn ra tràn vào. Đàn phôi dễ gặp chuyện gì?', 'Suppose the pouch gapes open from day one and seawater washes in and out. What may happen to the embryos?'),
            [
              [q('Lớn nhanh gấp đôi nhờ thoáng khí', 'They grow twice as fast in the breeze'), q('Phôi non có tự lo được muối và nước chưa?', 'Can a young embryo handle salt and water alone?')],
              [q('Tự mọc túi riêng', 'Each grows its own pouch'), q('Phôi có đủ sức làm vậy không?', 'Could an embryo do that?')],
              [q('Trôi mất hoặc chết vì sốc nước mặn', 'They drift away or die of salt shock'), q('Cửa túi khép kín là để giữ chỗ ở ổn định cho con.', 'A shut pouch keeps their home steady.'), true],
              [q('Chúng rủ nhau ra ngoài mở tiệm tạp hoá, bán rong biển sấy, bữa nào ế thì ăn hết hàng', 'They pop out to open a corner shop selling dried seaweed, and on slow days they eat the stock'), q('Phôi có biết buôn bán không?', 'Can embryos run a shop?')]
            ],
            q('Con mới sinh thì đã sẵn sàng cho nước biển thật.', 'By birth the young are ready for real seawater.'),
            { svg: figP2, alt: q('Cái túi mở miệng, có trứng bên trong.', 'An open pouch with eggs in it.') }),
          mc('b11sh-p3', 'explain',
            q('Cha gánh việc mang thai. Theo nhiều nhà khoa học, chuyện này có thể lợi gì cho cả đôi?', 'Father takes on the pregnancy. According to many scientists, how might this help the pair?'),
            [
              [q('Con cái được đi chơi', 'Mum can go sightseeing'), q('Đi chơi có làm con cháu đông hơn không?', 'Does sightseeing give more young?')],
              [q('Con cái dồn sức làm lứa trứng kế, nên đôi cá sinh được nhiều lứa hơn', 'She can put her energy into the next eggs, so the pair raises more broods'), q('Hai việc nặng chia cho hai bên làm cùng lúc.', 'Two heavy jobs are shared and done at once.'), true],
              [q('Con đực bơi nhanh hơn', 'He swims faster'), q('Bụng to thì bơi nhanh lên hay chậm đi?', 'Does a big belly speed you up?')],
              [q('Biển bớt mặn', 'The sea gets less salty'), q('Vài con cá có đổi được cả biển không?', 'Can a few fish change the sea?')]
            ],
            q('Đây là một giả thuyết, vẫn còn được kiểm chứng.', 'This is a hypothesis that is still being tested.'),
            { svg: figP3, alt: q('Con cá ngựa cái.', 'A female seahorse.') }),
          {
            id: 'b11sh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một đôi cá ngựa sinh 6 lứa, mỗi lứa 800 con. Giả sử cứ 1 000 con thì 5 con sống tới lớn. Đôi này có bao nhiêu con sống tới lớn?', 'A pair has 6 broods of 800 young. Suppose 5 in every 1,000 live to grow up. How many of their young grow up?'),
            figure: { svg: figP4, alt: q('Đàn cá ngựa con.', 'Many baby seahorses.') },
            answer: 24, tolerance: 0, unit: q('con', 'seahorses'),
            commonErrors: [
              { value: 4800, feedback: q('Đó là tổng số con sinh ra.', 'That is how many were born.') },
              { value: 4, feedback: q('Con mới tính một lứa.', 'That is for one brood.') }
            ],
            wrongFeedback: q('Tính tổng số con sinh ra trước.', 'First find how many are born.'),
            hint: q('Lấy tổng đó nhân với phần sống sót.', 'Multiply the total by the share that survives.'),
            explain: q('Đẻ thật nhiều là cách bù cho số con bị ăn mất.', 'Having so many makes up for all those eaten.')
          },
          {
            id: 'b11sh-p5', type: 'order', kind: 'predict',
            prompt: q('Một lứa cá ngựa ra đời thế nào? Xếp thứ tự.', 'How does a seahorse brood come about? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đôi cá quấn đuôi, bơi bên nhau', 'The pair link tails and swim together') },
              { text: q('Con cái đưa trứng vào túi con đực', 'She passes her eggs into his pouch') },
              { text: q('Phôi lớn dần, bụng cha phình to', 'Embryos grow and his belly swells') },
              { text: q('Cha gập người, đẩy đàn con ra', 'He bends and pushes the young out') }
            ],
            wrongFeedback: q('Bụng cha to lên trước hay sau khi nhận trứng?', 'Does his belly swell before or after he gets the eggs?'),
            hint: q('Làm quen, trao trứng, mang thai, sinh.', 'Courtship, eggs, pregnancy, birth.'),
            explain: q('Nhiều đôi còn chào nhau bằng một điệu múa mỗi sáng.', 'Many pairs even greet each other with a dance each morning.')
          },
          mc('b11sh-p6', 'compute',
            q('Một lứa có 400 phôi. Giả sử mỗi phôi cần 0,2 microlít oxygen mỗi giờ. Trong một ngày, cái túi phải đưa vào bao nhiêu oxygen?', 'A brood has 400 embryos. Suppose each needs 0.2 microlitres of oxygen an hour. How much oxygen must the pouch bring in over one day?'),
            [
              [q('1 920 microlít', '1,920 microlitres'), q('Tính cho cả lứa trong một giờ, rồi nhân với số giờ.', 'Work out the whole brood for an hour, then times the hours.'), true],
              [q('80 microlít', '80 microlitres'), q('Đó là cho một giờ.', 'That is for one hour.')],
              [q('4,8 microlít', '4.8 microlitres'), q('Đó là cho một phôi.', 'That is for one embryo.')],
              [q('3 840 microlít', '3,840 microlitres'), q('Một ngày có mấy giờ?', 'How many hours are in a day?')]
            ],
            q('Phôi càng lớn càng cần nhiều, nên cuối thai kì túi mọc thêm mạch máu.', 'Bigger embryos need more, so late in pregnancy the pouch grows extra vessels.'),
            { svg: figP6, alt: q('Một phôi tròn.', 'A round embryo.') })
        ]
      },
      apply: {
        intro: q('Hũ rượu ở chợ đêm, bộ đồ phi hành gia, và người cha ở nhà giữ em.', 'A jar at a night market, an astronaut’s suit and a father who stays home.'),
        questions: [
          mc('b11sh-a1', 'real-world',
            q('Ở chợ đêm vùng biển, người bán mời ba mua hũ rượu ngâm cá ngựa: “Bổ lắm!” Con nói gì với ba?', 'At a seaside night market a seller offers Dad a jar of seahorses in alcohol: “Very good for you!” What do you tell Dad?'),
            [
              [q('Ba đừng mua: chưa có bằng chứng chắc là bổ, mà cá ngựa hoang đang bị bắt quá nhiều', 'Please do not: there is no firm proof it helps, and too many wild ones are being caught'), q('Bớt một người mua là bớt một lí do để người ta đi bắt.', 'One buyer fewer is one reason fewer to catch them.'), true],
              [q('Mua, vì đã chết rồi', 'Buy it, they are already dead'), q('Bán hết hũ này thì người ta làm gì tiếp?', 'What will the seller do once this jar is sold?')],
              [q('Mua về cho con uống thử', 'Buy it and let me try some'), q('Trẻ em có được uống rượu không?', 'Should children drink alcohol?')],
              [q('Mở nắp hũ, đổ hết ra biển, hô thật to ba lần cho cá sống lại rồi nắm tay ba chạy cho lẹ', 'Open the jar, tip it into the sea, shout three times to bring them back to life, then grab Dad and run'), q('Con vật ngâm rượu rồi có sống lại được không?', 'Can pickled animals come back to life?')]
            ],
            q('Mọi loài cá ngựa đều nằm trong danh sách kiểm soát buôn bán quốc tế CITES.', 'All seahorses are on the CITES list that controls international trade.'),
            { svg: figA1, alt: q('Hũ ngâm cá ngựa.', 'A jar with a seahorse in it.') }),
          mc('b11sh-a2', 'connect',
            q('Phi hành gia bước ra ngoài con tàu. Bộ đồ kín mít bơm oxygen, hút CO₂, giữ ấm. Giống điều gì trong bài?', 'An astronaut steps outside the ship. The sealed suit supplies oxygen, removes CO₂ and keeps the body warm. What in the lesson is this like?'),
            [
              [q('Đẻ thật nhiều con', 'Having a huge number of young'), q('Ở đây có nhiều người hay một người?', 'Is it one person here or many?')],
              [q('Con cái tạo ra trứng', 'The female making eggs'), q('Bộ đồ có tạo ra phi hành gia không?', 'Does the suit make the astronaut?')],
              [q('Cá ngựa bị bắt đem bán', 'Seahorses caught for sale'), q('Ở đây có ai mua bán gì không?', 'Is anyone selling anything here?')],
              [q('Chỗ ở khép kín, luôn được chỉnh cho hợp với người bên trong', 'A closed home, always adjusted to suit whoever is inside'), q('Bên ngoài khắc nghiệt, bên trong vừa đủ để sống.', 'Harsh outside, just right inside.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bộ đồ là máy móc, còn cái túi là mô sống, tự lớn lên và thay đổi theo đàn con.', 'The picture breaks at one point: a suit is a machine, while the pouch is living tissue that changes with the young.'),
            { svg: figA2, alt: q('Phi hành gia.', 'An astronaut.') }),
          {
            id: 'b11sh-a3', type: 'open', kind: 'explain',
            prompt: q('Ba của Nam nghỉ làm ở nhà giữ em, nấu cơm. Mấy bạn chọc: “Ba mày làm việc đàn bà!” Nam cúi mặt. Con nói gì?', 'Nam’s dad stays home to mind the baby and cook. Some classmates tease, “Your dad does women’s work!” Nam looks down. What do you say?'),
            figure: { svg: figA3, alt: q('Người cha và em bé.', 'A father and a baby.') },
            points: [
              q('Chăm con, nấu ăn là việc của ai làm được thì làm, không riêng ai.', 'Child care and cooking belong to whoever can do them, not to one sex.'),
              q('Nói với mấy bạn là đừng chọc, câu đó làm Nam buồn.', 'Ask the others to stop; that remark hurts Nam.'),
              q('Hỏi han Nam; nếu bị chọc hoài thì cùng báo cô.', 'Check on Nam; if it goes on, tell a teacher together.')
            ],
            model: q('Con nói: “Thôi nha, câu đó nghe đau lắm. Ba Nam vừa giữ em vừa nấu cơm, giỏi muốn xỉu luôn. Nhà nào cũng cần người lo, ai lo cũng quý.” Rồi con quay qua Nam: “Bữa nào cho mình qua ăn ké món ba bạn nấu nha. Tụi nó mà chọc nữa thì mình đi với bạn lên nói cô.”', 'I say, “Stop it, that really hurts. Nam’s dad looks after a baby and cooks too, which is amazing. Every home needs someone to care for it.” Then I turn to Nam: “Can I come and try your dad’s cooking one day? If they start again, I will go with you to the teacher.”'),
            explain: q('Cá ngựa cho thấy thiên nhiên có nhiều kiểu làm cha, nhưng ba Nam đâu cần con cá nào chứng minh giùm.', 'Seahorses show that nature has many ways to be a father, but Nam’s dad needs no fish to prove his worth.')
          }
        ],
        mission: q('Hỏi cả nhà: con vật nào có cha ấp trứng hay giữ con? Kể ra năm con, rồi tìm sách coi đúng mấy con.', 'Ask your family: which animals have fathers that guard eggs or young? Name five, then check a book to see how many you got.')
      },
      review: {
        cards: [
          { id: 'b11sh-r1', front: q('Con nào tạo trứng: cá ngựa đực hay cái?', 'Who makes the eggs, male or female?'), back: q('Con cái, rồi chuyển cho con đực.', 'The female, who passes them to the male.') },
          { id: 'b11sh-r2', front: q('Dựa vào đâu để gọi là đực?', 'What makes an animal male?'), back: q('Nó tạo ra tinh trùng.', 'It makes sperm.') },
          { id: 'b11sh-r3', front: q('Túi ấp làm những việc gì?', 'What does the brood pouch do?'), back: q('Đưa oxygen, lấy CO₂, chỉnh độ mặn, thêm chất béo.', 'Brings oxygen, removes CO₂, adjusts salt, adds fats.') },
          { id: 'b11sh-r4', front: q('Vì sao cha đẻ nhiều con vậy?', 'Why so many young?'), back: q('Vì rất ít con sống tới lớn.', 'Because very few live to grow up.') },
          { id: 'b11sh-r5', front: q('Mình giúp cá ngựa cách nào?', 'How can we help seahorses?'), back: q('Không mua đồ làm từ chúng, giữ cỏ biển.', 'Do not buy things made from them; protect seagrass.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
