/* Lesson: c10-dryice — Đá khô: CO₂ rắn, lực hút phân tử yếu, thăng hoa, khói là giọt nước, không đậy kín (Hoá 10, liên kết và tương tác, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-dryice/frost-lab'].model, D = M.draw;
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
  function co2(x, y) { return ball(x - 10, y, 6, RD) + ball(x + 10, y, 6, RD) + ball(x, y, 7, DG); }
  function cube(x, y) { return '<path d="M' + x + ',' + (y + 12) + ' L' + (x + 14) + ',' + y + ' H' + (x + 54) + ' L' + (x + 40) + ',' + (y + 12) + ' Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>' + rect(x, y + 12, 40, 26, '#e2e8f0', 1) + '<path d="M' + (x + 40) + ',' + (y + 12) + ' L' + (x + 54) + ',' + y + ' V' + (y + 26) + ' L' + (x + 40) + ',' + (y + 38) + ' Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function fog(y) { return path('M58,' + y + ' Q68,' + (y - 10) + ' 78,' + y + ' Q88,' + (y + 10) + ' 98,' + y + ' Q108,' + (y - 10) + ' 118,' + y + ' Q128,' + (y + 10) + ' 138,' + y + ' Q144,' + (y - 8) + ' 150,' + y, SB, 6); }
  var figHook = q2(cube(76, 32) + fog(86) + fog(100));

  /* learning part 1 */
  var figSolid = mid([0, 1, 2].map(function (i) { return [0, 1, 2].map(function (j) { return co2(72 + i * 32, 36 + j * 26); }).join(''); }).join(''));
  var figWeak = mid(co2(80, 36) + co2(128, 36) + co2(80, 88) + co2(128, 88) + [[104, 36], [80, 62], [128, 62], [104, 88]].map(function (p) { return path('M' + (p[0] - 3) + ',' + p[1] + ' H' + (p[0] + 3), GY, 4); }).join(''));
  var figSkip = mid(cube(58, 50) + path('M118,64 H130 M124,58 L131,64 L124,70', INK, 4) + co2(142, 32) + co2(142, 98) + path('M100,28 Q120,14 128,26', RD, 4));

  /* learning part 2 */
  var figFog = mid(cube(78, 60) + [[66, 46], [82, 34], [98, 44], [116, 32], [134, 42], [148, 56]].map(function (p) { return ball(p[0], p[1], 5, SB); }).join(''));
  var figHeavy = mid(rect(56, 24, 96, 80, WH, 3) + rect(58, 74, 92, 28, GY, 1, GY, 1) + co2(78, 88) + co2(108, 88) + co2(136, 88) + ball(76, 44, 5, BL) + ball(86, 44, 5, BL) + ball(118, 50, 5, BL) + ball(128, 50, 5, BL));
  var figSwell = mid(cube(54, 58) + path('M112,76 H122 M116,70 L123,76 L116,82', INK, 4) + rect(128, 20, 26, 84, SB, 12));

  /* learning part 3 */
  var figBurst = mid(rect(88, 44, 32, 56, SB, 7) + rect(96, 32, 16, 12, RD, 2) + path('M80,40 L64,28 M78,66 H58 M80,92 L64,104 M128,40 L144,28 M130,66 H150 M128,92 L144,104', OR, 5));
  var figBurn = mid(rect(60, 56, 50, 38, SK, 10) + path('M68,58 V34 M80,56 V28 M92,56 V30 M103,58 V38', SK, 10) + rect(124, 52, 26, 22, WH, 2) + path('M116,34 L124,44 M137,28 V42 M152,34 L146,44', BL, 4));

  /* questions */
  var figC1 = q2(cube(78, 40) + path('M58,88 H150 M70,98 H138', INK, 5));
  var figC2 = q2(rect(58, 22, 92, 82, WH, 3) + rect(74, 80, 9, 22, YL, 1) + rect(124, 50, 9, 52, YL, 1) + ball(78, 72, 5, OR) + ball(128, 42, 5, OR));
  var figP1 = q2(cube(62, 56) + fog(38) + ball(136, 72, 13, SK));
  var figP2 = q2(rect(70, 24, 68, 78, GY, 8) + cube(77, 50) + path('M104,10 V20', INK, 6));
  var figP3 = q2(rect(62, 50, 84, 50, WH, 4) + rect(58, 38, 92, 14, SB, 3) + rect(78, 66, 12, 22, RD, 2) + rect(98, 66, 12, 22, RD, 2) + rect(118, 66, 12, 22, RD, 2));
  var figP4 = q2(cube(78, 30) + rect(66, 76, 76, 12, DG, 3) + path('M80,94 H128', INK, 5));
  var figP5 = ABC;
  var figP6 = q2(path('M60,100 V52 L104,24 L148,52 V100 Z', INK, 5) + cube(78, 58));
  var figA1 = q2(rect(90, 44, 30, 58, SB, 7) + rect(97, 32, 16, 12, RD, 2) + rect(96, 80, 18, 16, WH, 2));
  var figA2 = q2(path('M56,34 H152', INK, 4) + '<path d="M78,38 H130 L144,58 L132,66 L126,58 V98 H82 V58 L76,66 L64,58 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="4"/>' + path('M90,102 V108 M104,102 V108 M118,102 V108', SB, 4));
  var figA3 = q2('<path d="M74,38 H134 L126,102 H82 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="4"/>' + rect(92, 76, 18, 14, WH, 2) + path('M118,38 L130,16', INK, 5));
  var figSummary = figSkip;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-dryice',
    version: 1,
    minutes: 45,
    summary: q('Đá khô là CO₂ rắn, lạnh −79 °C. Các phân tử hút nhau yếu nên bay thẳng thành khí, không chảy lỏng. Khói trắng là giọt nước. Đậy kín nó là nổ.', 'Dry ice is solid CO₂ at −79 °C. Its molecules attract weakly and go straight to gas with no liquid. The white fog is water droplets. Sealed up, it bursts.'),
    terms: [q('đá khô', 'dry ice'), q('thăng hoa', 'sublimation'), q('lực hút giữa các phân tử', 'intermolecular force'), q('áp suất', 'pressure')],
    videos: [
      { kind: 'video', lang: 'vi', source: '??Why??', verified: '2026-12-27', title: q('Tại sao đá khô bốc khói?', 'Why does dry ice smoke? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=MMtfKt0pnnc' },
      { kind: 'video', lang: 'en', source: 'Edinburgh Science', verified: '2026-12-27', title: q('Thí nghiệm về thăng hoa (tiếng Anh)', 'Science experiment: sublimation'), url: 'https://www.youtube.com/watch?v=ezjGJZRnDZg' }
    ],
    steps: {
      hook: {
        scenario: q('Ba mua kem về, trong túi có gói trắng đục ghi “Đừng sờ”. Ba đeo găng, thả nó vào chậu ngoài sân. Khói trắng ùn ùn tràn qua miệng chậu, bò là là trên mặt đất như phim ma. Không có lửa. Lan đưa tay gần chỗ khói, thấy tay hơi ẩm.', 'Dad brings home ice cream, and in the bag is a cloudy white packet marked “Do not touch”. Wearing gloves, Dad drops it into a tub in the yard. White smoke pours over the rim and creeps along the ground as in a ghost film. There is no fire. Lan holds a hand near the smoke and it feels damp.'),
        prompt: q('Đám khói trắng đó làm từ gì?', 'What is that white smoke made of?'),
        figure: { svg: figHook, alt: q('Cục trắng có mù xanh nhạt phía dưới.', 'A white block with pale mist below.') },
        options: [
          { text: q('Tro bay ra từ một thứ đang cháy', 'Ash from something burning') },
          { text: q('Bột trắng của gói đó tung lên', 'White powder from the packet') },
          { text: q('Giọt nước li ti có sẵn từ không khí', 'Tiny drops of water from the air') }
        ],
        answer: 2,
        reveal: q('Giọt nước li ti có sẵn từ không khí. Cục đó là đá khô, tức CO₂ rắn, lạnh tới −79 °C. Không khí quanh nó bị lạnh đột ngột, hơi nước đọng thành sương, y như hơi thở mùa đông. Vì vậy tay Lan thấy ẩm.', 'Tiny drops of water from the air. The lump is dry ice, solid CO₂, as cold as −79 °C. Air around it chills suddenly and its vapour turns to mist, just like breath in winter. That is why Lan’s hand felt damp.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-dryice/frost-lab',
        tasks: [
          { id: 'c10dk-t1', auto: true, text: q('Mở Mau hết hay lâu hết. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Sooner or later. Get 4 cases right on the first guess.') },
          { id: 'c10dk-t2', auto: true, text: q('Mở Đá khô và an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Dry ice and safety. Get 4 cases right on the first guess.') },
          { id: 'c10dk-t3', auto: false, text: q('Hà hơi vào mặt gương lạnh. Lớp mờ đó là gì, từ đâu ra? Rồi đánh dấu.', 'Breathe on a cold mirror. What is the misty layer, and where did it come from? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Rắn rồi thành khí', 'Solid straight to gas'), items: [
              { svg: figSolid, alt: q('Chín phân tử CO₂ xếp thành hàng.', 'Nine CO₂ molecules in rows.'), text: q('Đá khô là **CO₂ ở thể rắn**. Mặt nó lạnh khoảng **−79 °C**, lạnh hơn tủ đông rất nhiều.', 'Dry ice is **solid CO₂**. Its surface is about **−79 °C**, far colder than a freezer.') },
              { svg: figWeak, alt: q('Bốn phân tử nối nhau bằng gạch xám mờ.', 'Four molecules joined by faint grey dashes.'), text: q('Phân tử CO₂ **không phân cực**. Chúng chỉ giữ nhau bằng **lực hút yếu**, nên rất dễ rời nhau.', 'CO₂ molecules are **non-polar**. They hold on by **weak attractions**, so they part very easily.') },
              { svg: figSkip, alt: q('Khối rắn, mũi tên, phân tử bay tự do.', 'A solid, an arrow and free molecules.'), text: q('Ở áp suất thường, CO₂ đi **thẳng từ rắn sang khí**. Chuyện đó gọi là **thăng hoa**.', 'At normal pressure CO₂ goes **straight from solid to gas**. This is called **sublimation**.') }
          ] },
          { type: 'check', question: mc('c10dk-c1', 'predict',
            q('Tối nay Lan để một cục đá khô bằng hộp diêm lên đĩa sứ, ngoài hiên thoáng gió. Sáng mai trên đĩa có gì?', 'Tonight Lan leaves a piece of dry ice the size of a matchbox on a china plate on the breezy porch. What is on the plate next morning?'),
            [
              [q('Một vũng nước lớn', 'A big puddle'), q('Trong cục đó có phân tử nước không?', 'Were there water molecules in the lump?')],
              [q('Chẳng còn gì cả', 'Nothing at all'), q('Cả cục đã bay vào không khí thành CO₂.', 'The whole lump has gone into the air as CO₂.'), true],
              [q('Cục đó to hơn', 'A bigger lump'), q('Ngoài hiên có lạnh hơn −79 °C không?', 'Is the porch colder than −79 °C?')],
              [q('Một bức thư cảm ơn viết tay, kèm lời hứa sang năm sẽ quay lại thăm và mang theo anh em', 'A handwritten thank-you letter promising to come back next year and bring its brothers and sisters'), q('Cục đá khô có biết viết thư không?', 'Can dry ice write letters?')]
            ],
            q('Có khi đĩa hơi ẩm, đó là sương từ không khí bám vào chỗ lạnh.', 'The plate may be a little damp: that is dew from the air on a cold spot.'),
            { svg: figC1, alt: q('Cục đá khô trên đĩa.', 'Dry ice on a plate.') }) },
          { type: 'chain', title: q('Khói và khí', 'Fog and gas'), items: [
              { svg: figFog, alt: q('Các giọt xanh lơ lửng quanh cục đá.', 'Blue drops floating round the block.'), text: q('Khí lạnh làm **hơi nước trong không khí** đọng thành **giọt li ti**. Đó là khói trắng.', 'The cold gas makes **water vapour in the air** gather into **tiny drops**. That is the white fog.') },
              { svg: figHeavy, alt: q('Phân tử CO₂ nằm dưới, không khí ở trên.', 'CO₂ molecules below, air above.'), text: q('CO₂ có **M = 44**, không khí khoảng **29**. Nó **nặng hơn**, lại đang lạnh, nên **tràn xuống thấp**.', 'CO₂ has **M = 44**, air about **29**. It is **heavier**, and cold as well, so it **flows low**.') },
              { svg: figSwell, alt: q('Khối nhỏ cạnh cột khí cao.', 'A small block beside a tall column of gas.'), text: q('Chỉ **1 kg** đá khô cho hơn **540 lít** khí. Các phân tử tản ra xa nhau gấp nhiều lần.', 'Just **1 kg** of dry ice gives over **540 litres** of gas. The molecules end up many times further apart.') }
          ] },
          { type: 'check', question: mc('c10dk-c2', 'explain',
            q('Trong một thùng kính có hai cây nến, cây thấp và cây cao. Người lớn thả đá khô xuống đáy. Cây thấp tắt trước. Vì sao?', 'In a glass tank stand two candles, a short and a tall one. An adult drops dry ice on the bottom. The short one goes out first. Why?'),
            [
              [q('Cây thấp ít sáp', 'It has less wax'), q('Còn sáp mà vẫn tắt thì thiếu cái gì?', 'It still has wax, so what is missing?')],
              [q('Cây thấp bị lạnh', 'It felt the cold'), q('Nến có tắt vì trời lạnh không?', 'Do candles go out on cold days?')],
              [q('Đáy đầy khí trước', 'The bottom fills first'), q('CO₂ đẩy oxygen lên cao, lửa thấp hết oxygen.', 'CO₂ lifts the oxygen up, and the low flame runs out.'), true],
              [q('Cây cao đóng tiền thuê oxygen đúng hạn, còn cây thấp quên nên bị cắt từ sáng sớm nay', 'The tall one paid its oxygen bill on time, but the short one forgot and was cut off this morning'), q('Oxygen có phải đóng tiền không?', 'Is oxygen billed?')]
            ],
            q('Vì lẽ đó hầm sâu, đáy tàu có CO₂ rất nguy hiểm: vào là ngạt mà không ngửi thấy gì.', 'That is why pits and ship holds with CO₂ are so dangerous: you suffocate without smelling a thing.'),
            { svg: figC2, alt: q('Hai cây nến cao thấp trong thùng.', 'A short and a tall candle in a tank.') }) },
          { type: 'chain', title: q('Ba điều phải nhớ', 'What to remember'), items: [
              { svg: figBurst, alt: q('Chai đậy kín, vạch cam toả ra.', 'A capped bottle with orange lines bursting out.'), text: q('**Không bao giờ đậy kín**. Khí ép tới mức **chai, hộp nổ tung**. Để ở chỗ **thoáng** kẻo ngạt.', '**Never seal it in**. Gas builds up until **bottles and boxes burst**. Keep it somewhere **airy** or you may suffocate.') },
              { svg: figBurn, alt: q('Bàn tay cạnh cục trắng rất lạnh.', 'A hand beside a very cold white lump.'), text: q('Chạm vào là **phỏng lạnh**. Chỉ **người lớn** cầm, bằng **găng dày** hoặc kẹp.', 'Touching it causes **frostbite**. Just **adults** should handle it, with **thick gloves** or tongs.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi khói chỉ là giọt nước. Thật ra trong đó còn trộn CO₂ và không khí lạnh.', 'We treat the fog as water drops. In truth CO₂ and cold air are mixed in.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất này giữ nhau bằng lực mạnh hay yếu, và khí sinh ra đi đâu?', 'Ask: is this substance held by strong or weak forces, and where does the gas go?') },
        keyPoints: [
          { svg: figSkip, alt: q('Đá khô đi thẳng từ rắn sang khí.', 'Dry ice goes straight to gas.'), text: q('Gọi là thăng hoa.', 'It is called sublimation.') },
          { svg: figFog, alt: q('Khói trắng là giọt nước li ti.', 'The white fog is tiny water drops.'), text: q('CO₂ thì không có màu.', 'CO₂ has no colour.') },
          { svg: figBurst, alt: q('Đừng bao giờ đậy kín đá khô.', 'Never seal dry ice in.'), text: q('Khí ép làm nổ chai.', 'The gas bursts the bottle.') }
        ],
        links: [
          { lesson: 'c10-intermolecular', note: q('Con đã biết phân tử hút nhau yếu thì chất dễ bay hơi. CO₂ là ví dụ rõ nhất: yếu tới mức bỏ qua luôn thể lỏng.', 'You know that weak attraction makes a substance evaporate easily. CO₂ is the clearest case: so weak that it skips being a liquid.') }
        ]
      },
      practice: {
        questions: [
          mc('c10dk-p1', 'find-error',
            q('Bạn nói: “Khói trắng của đá khô chính là CO₂, nhìn thấy nó bay luôn kìa.” Nhầm ở đâu?', 'A friend says, “The white smoke from dry ice is the CO₂ itself. Look, you can see it.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('CO₂ trong hơi thở của con có màu trắng không?', 'Is the CO₂ in your breath white?')],
              [q('Đó là khói cháy', 'It is smoke from burning'), q('Có lửa ở đâu không?', 'Is there a fire anywhere?')],
              [q('Đó là bụi đá', 'It is ice dust'), q('Sờ vào khói có thấy hạt cứng không?', 'Does the fog feel gritty?')],
              [q('CO₂ không có màu; mắt mình thấy là những giọt nước li ti, còn CO₂ thì trôi lẫn trong đó', 'CO₂ has no colour; what we see are tiny water droplets, with the CO₂ drifting unseen among them'), q('Chỗ khói tan rồi vẫn có thể còn nhiều CO₂.', 'Where the fog has cleared there may still be plenty of CO₂.'), true]
            ],
            q('Vì vậy đừng lấy “hết khói” làm dấu hiệu là hết nguy hiểm.', 'So “no more fog” does not mean “no more danger”.'),
            { svg: figP1, alt: q('Đá khô, khói và một người.', 'Dry ice, fog and a person.') }),
          mc('c10dk-p2', 'what-if',
            q('Các nhà khoa học nén CO₂ rắn trong buồng thép tới áp suất gấp mười lần khí quyển rồi mới cho ấm lên từ từ. Điều gì khác đi?', 'Scientists squeeze solid CO₂ in a steel chamber to ten times atmospheric pressure, then let it warm slowly. What is different?'),
            [
              [q('Nó không ấm lên được', 'It cannot warm up'), q('Nén lại thì nhiệt có ngừng truyền không?', 'Does pressure stop heat?')],
              [q('Nó biến thành nước', 'It becomes water'), q('Có thêm hydrogen vào đâu không?', 'Did anyone add hydrogen?')],
              [q('Nó chảy ra thành lỏng', 'It melts to a liquid'), q('Áp suất cao giữ các phân tử gần nhau.', 'High pressure keeps molecules close together.'), true],
              [q('Nó chịu hết nổi áp lực, nộp đơn xin nghỉ phép một tuần rồi đi biển cho khuây khoả', 'It cannot stand the pressure, hands in a leave form for a week and goes to the seaside to relax'), q('Áp suất với áp lực công việc có giống nhau không?', 'Is that kind of pressure the same as stress?')]
            ],
            q('Bình chữa cháy CO₂ chứa CO₂ lỏng, nhờ nén mạnh. Trẻ em không được tự thử việc nén này.', 'CO₂ fire extinguishers hold liquid CO₂ thanks to high pressure. Children must not try squeezing it themselves.'),
            { svg: figP2, alt: q('Khối rắn trong buồng thép.', 'A solid in a steel chamber.') }),
          mc('c10dk-p3', 'explain',
            q('Gửi vắc-xin đi xa, người ta hay chèn đá khô chứ không chèn nước đá. Vì sao?', 'When vaccines travel far, people often pack them in dry ice and not ordinary ice. Why?'),
            [
              [q('Đá khô rẻ hơn', 'It is cheaper'), q('Nước đá và đá khô, thứ nào dễ làm ở nhà?', 'Which can you make at home?')],
              [q('Nó lạnh hơn nước đá nhiều, và khi hết thì không để lại nước làm ướt hộp', 'It is far colder than water ice, and when it is gone it leaves no water to soak the boxes'), q('Có loại vắc-xin phải giữ dưới −60 °C.', 'Some vaccines must stay below −60 °C.'), true],
              [q('Nó diệt vi khuẩn trong thuốc', 'It kills germs in them'), q('Vắc-xin đã được đóng kín chưa?', 'Are vaccines not sealed already?')],
              [q('Nó nhẹ như bông', 'It is as light as cotton'), q('Đá khô nặng hơn hay nhẹ hơn nước đá cùng cỡ?', 'Is it heavier or lighter than ice of that size?')]
            ],
            q('Thùng chở phải có khe thoát khí, và người chở phải để xe thoáng.', 'The box needs a gap for gas, and the driver needs an airy van.'),
            { svg: figP3, alt: q('Thùng xốp có ba lọ.', 'A foam box with three vials.') }),
          {
            id: 'c10dk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một cục đá khô nặng 550 g. Cho M của CO₂ là 44 g/mol và 1 mol khí chiếm 24 lít. Bay hơi hết thì được bao nhiêu lít khí?', 'A block of dry ice weighs 550 g. Take M of CO₂ as 44 g/mol and 1 mol of gas as 24 litres. How many litres of gas does it give?'),
            figure: { svg: figP4, alt: q('Cục đá khô trên cân.', 'Dry ice on a scale.') },
            answer: 300, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 12.5, feedback: q('Đó là số mol. Mỗi mol chiếm bao nhiêu lít?', 'Those are moles. How many litres does each take up?') },
              { value: 13200, feedback: q('Con nhân thẳng gam với lít. Phải đổi gam ra mol trước.', 'You multiplied grams by litres. Turn grams into moles first.') }
            ],
            wrongFeedback: q('Có bao nhiêu mol CO₂?', 'How many moles of CO₂ are there?'),
            hint: q('n = m/M, rồi V = n × 24.', 'n = m/M, then V = n × 24.'),
            explain: q('Từ một cục nhỏ mà ra khí đầy hai cái bồn tắm.', 'A small lump gives enough gas to fill two bathtubs.')
          },
          {
            id: 'c10dk-p5', type: 'order', kind: 'predict',
            prompt: q('Vì sao quanh cục đá khô có mù trắng? Xếp thứ tự.', 'Why is there white fog around dry ice? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cục đá khô nhận nhiệt từ xung quanh', 'The dry ice takes in heat from around it') },
              { text: q('Phân tử CO₂ rời cục, bay ra', 'CO₂ molecules leave the lump') },
              { text: q('Khí rất lạnh toả ra xung quanh', 'Very cold gas spreads out') },
              { text: q('Hơi nước trong không khí đọng thành giọt', 'Water vapour in the air gathers into drops') }
            ],
            wrongFeedback: q('Không nhận nhiệt thì phân tử có rời đi không?', 'Would molecules leave without any heat?'),
            hint: q('Nhiệt, rời, lạnh, đọng.', 'Heat, leave, cold, drops.'),
            explain: q('Trời càng ẩm thì mù càng dày.', 'The damper the air, the thicker the fog.')
          },
          mc('c10dk-p6', 'compute',
            q('Phòng kín rộng 40 m³. Đá khô nhả ra 800 lít CO₂ và trộn đều trong phòng. Khí đó chiếm bao nhiêu phần trăm thể tích phòng?', 'A closed room is 40 m³. Dry ice gives off 800 litres of CO₂, which mixes evenly. What percentage of the room’s volume is that?'),
            [
              [q('2%', '2%'), q('Đổi lít sang mét khối trước.', 'Turn litres into cubic metres first.'), true],
              [q('20%', '20%'), q('Một mét khối có bao nhiêu lít?', 'How many litres in a cubic metre?')],
              [q('0,2%', '0.2%'), q('Kiểm lại số không khi đổi đơn vị.', 'Check the zeros when converting.')],
              [q('5%', '5%'), q('Con chia ngược hai số rồi.', 'You divided the two the wrong way round.')]
            ],
            q('Không khí bình thường chỉ có khoảng 0,04%. Mức vừa tính đã đủ làm khó chịu, nhức đầu.', 'Ordinary air has just about 0.04%. The level you found is enough to cause discomfort and headaches.'),
            { svg: figP6, alt: q('Căn phòng có cục đá khô.', 'A room with dry ice in it.') })
        ]
      },
      apply: {
        intro: q('Cái chai sắp nổ, chiếc áo đông cứng, và ly nước bốc khói.', 'A bottle about to burst, a frozen shirt and a smoking drink.'),
        questions: [
          mc('c10dk-a1', 'real-world',
            q('Nam thấy bạn vừa bỏ mấy mẩu đá khô vào chai nhựa, vặn nắp thật chặt rồi đặt xuống sân để “coi nó phồng”. Nam nên làm gì?', 'Nam sees a friend drop bits of dry ice into a plastic bottle, screw the cap on tight and set it in the yard “to watch it swell”. What should Nam do?'),
            [
              [q('Kéo cả bọn chạy ra xa, cấm ai lại gần cái chai, gọi người lớn', 'Get everyone well away, let nobody near the bottle and call an adult'), q('Không ai biết lúc nào nó nổ. Mảnh nhựa có thể làm mù mắt.', 'Nobody knows when it will burst. Flying plastic can blind.'), true],
              [q('Chạy lại mở nắp', 'Run over and undo it'), q('Nếu nó nổ ngay lúc tay con cầm nắp thì sao?', 'What if it bursts as you hold the cap?')],
              [q('Đứng gần quay phim', 'Stand close and film'), q('Mảnh văng có tránh cái điện thoại không?', 'Will the bits steer round your phone?')],
              [q('Thổi còi làm trọng tài, đếm tới mười rồi tuyên bố cái chai thắng cuộc thi nín thở', 'Blow a whistle as referee, count to ten and declare the bottle winner of the breath-holding contest'), q('Cái chai có biết chờ đếm xong không?', 'Will the bottle wait for your count?')]
            ],
            q('Chờ thật lâu, để người lớn quyết định. Chai chưa nổ vẫn còn nguy hiểm.', 'Wait a long time and let adults decide. A bottle that has not burst is still dangerous.'),
            { svg: figA1, alt: q('Chai đậy kín có cục trắng bên trong.', 'A sealed bottle with a white lump inside.') }),
          mc('c10dk-a2', 'connect',
            q('Ở xứ lạnh, người ta phơi áo ướt ngoài trời −15 °C. Áo đông cứng như tấm ván. Vài hôm sau áo khô, dưới đất không có giọt nước nào. Giống điều gì trong bài?', 'In a cold country people hang wet shirts out at −15 °C. They freeze as stiff as boards. A few days later they are dry, with not a drop on the ground. What in the lesson is this like?'),
            [
              [q('Khí nặng tràn xuống thấp', 'Heavy gas sinking low'), q('Trong chuyện cái áo có khí nào chìm xuống không?', 'Does any gas sink in this story?')],
              [q('Chai kín bị nổ', 'The sealed bottle bursting'), q('Cái áo có bị đậy nắp không?', 'Was the shirt capped?')],
              [q('Sương trắng đọng lại', 'White mist gathering'), q('Nước đang đọng vào hay đang bỏ đi?', 'Is water arriving or leaving?')],
              [q('Từng phân tử bứt khỏi khối cứng rồi đi luôn vào gió, bỏ qua hẳn giai đoạn ướt', 'Molecules break off the hard mass one by one and go straight off on the wind, skipping the wet stage'), q('Nước đá cũng thăng hoa, chỉ là rất chậm.', 'Water ice sublimes too, just very slowly.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nước đá vẫn chảy lỏng được khi ấm lên trên 0 °C, còn CO₂ ở áp suất thường thì không.', 'The picture breaks at one point: water ice can melt above 0 °C, while CO₂ at normal pressure never does.'),
            { svg: figA2, alt: q('Áo ướt đông cứng trên dây phơi.', 'A frozen shirt on a line.') }),
          {
            id: 'c10dk-a3', type: 'open', kind: 'explain',
            prompt: q('Quán bán nước bốc khói. Dưới đáy ly còn mẩu đá khô trắng. Em bé đi cùng con định húp hết một hơi. Con làm gì, nói gì?', 'A shop sells a smoking drink. A white bit of dry ice still lies at the bottom. The small child with you is about to gulp it all down. What do you do and say?'),
            figure: { svg: figA3, alt: q('Ly nước cam có mẩu trắng.', 'An orange drink with a white bit.') },
            points: [
              q('Giữ ly lại: nuốt đá khô có thể làm phỏng bên trong.', 'Take the glass: swallowed dry ice can injure you inside.'),
              q('Chờ hết sạch cục trắng và hết khói mới uống.', 'Wait until the white bit and the fog are gone.'),
              q('Nói người lớn và quán biết để khách sau khỏi bị.', 'Tell an adult and the shop, for the next customers.')
            ],
            model: q('Con đặt tay lên miệng ly: “Khoan, em! Cục trắng dưới kia lạnh lắm, nuốt vô là phỏng bụng luôn. Mình để đó coi nó bốc khói đã, chừng nào hết hẳn rồi mới uống.” Rồi con gọi mẹ và nói với cô bán hàng: “Cô ơi, còn đá khô trong ly nè.”', 'I put my hand over the glass: “Wait! That white bit is terribly cold. Swallow it and it will burn your tummy. Let us watch it smoke and drink when it has all gone.” Then I call Mum and tell the seller: “Excuse me, there is still dry ice in this glass.”'),
            explain: q('Ai lỡ nuốt đá khô thì gọi 115 ngay.', 'If anyone does swallow dry ice, call 115 at once.')
          }
        ],
        mission: q('Hỏi người lớn: nhà mình từng nhận đồ gì có kèm đá khô chưa? Lúc đó gói đá khô được để ở đâu, có thoáng không?', 'Ask an adult: has anything ever come to your home packed in dry ice? Where was the packet put, and was it airy there?')
      },
      review: {
        cards: [
          { id: 'c10dk-r1', front: q('Đá khô là chất gì?', 'What is dry ice?'), back: q('CO₂ ở thể rắn.', 'Solid CO₂.') },
          { id: 'c10dk-r2', front: q('Thăng hoa là gì?', 'What is sublimation?'), back: q('Đi thẳng từ rắn sang khí.', 'Going straight from solid to gas.') },
          { id: 'c10dk-r3', front: q('Khói trắng quanh đá khô là gì?', 'What is the white fog round dry ice?'), back: q('Giọt nước từ hơi nước trong không khí.', 'Water drops from vapour in the air.') },
          { id: 'c10dk-r4', front: q('Vì sao CO₂ đọng ở chỗ thấp?', 'Why does CO₂ gather low down?'), back: q('Nó nặng hơn không khí.', 'It is heavier than air.') },
          { id: 'c10dk-r5', front: q('Vì sao không được đậy kín đá khô?', 'Why never seal dry ice?'), back: q('Khí sinh ra nhiều làm nổ hộp.', 'So much gas forms that the box bursts.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
