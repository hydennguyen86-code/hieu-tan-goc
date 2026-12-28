/* Lesson: c12-leather — Thuộc da: collagen, tannin, cầu nối crom(III), nước thải (Hoá 12, protein, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-leather/hide-lab'].model, D = M.draw;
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
  function boot(x, y) { return '<path d="M' + x + ',' + (y + 50) + ' V' + y + ' H' + (x + 32) + ' L' + (x + 40) + ',' + (y + 22) + ' Q' + (x + 82) + ',' + (y + 24) + ' ' + (x + 86) + ',' + (y + 50) + ' Z" fill="#92400e" stroke="' + INK + '" stroke-width="4"/>' + path('M' + (x - 2) + ',' + (y + 55) + ' H' + (x + 88), INK, 6); }
  function wave(y, c) { return path('M56,' + y + ' Q72,' + (y - 12) + ' 88,' + y + ' Q104,' + (y + 12) + ' 120,' + y + ' Q136,' + (y - 12) + ' 152,' + y, c, 6); }
  function germ(x, y) { return rect(x - 8, y - 5, 16, 10, GN, 5, INK, 2); }
  var figHook = q2(boot(62, 34));

  /* learning part 1 */
  var figFibre = mid(wave(48, RD) + wave(62, BL) + wave(76, OR));
  var figRot = mid(wave(40, RD) + wave(88, RD) + germ(72, 64) + germ(104, 62) + germ(136, 66));
  var figDry = mid(rect(58, 48, 92, 28, '#ca8a04', 2) + path('M78,48 L86,62 L80,76 M122,48 L114,60 L124,76', INK, 3) + ball(138, 24, 10, YL));

  /* learning part 2 */
  var figBark = mid(rect(56, 22, 22, 82, '#92400e', 3) + path('M62,34 V52 M70,60 V80', INK, 3) + wave(40, RD).replace('M56', 'M92').replace('Q72,28 88,40 Q104,52 120,40 Q136,28 152,40', 'Q107,28 122,40 Q137,52 152,40') + ball(106, 62, 8, '#92400e') + ball(124, 72, 8, '#92400e') + ball(140, 60, 8, '#92400e') + path('M92,92 Q107,80 122,92 Q137,104 152,92', RD, 6));
  var figBridge = mid(wave(34, RD) + wave(92, RD) + path('M74,36 V82 M134,36 V82', INK, 4) + ball(74, 60, 11, GN) + ball(134, 60, 11, GN));
  var figLock = mid(wave(34, RD) + wave(92, RD) + path('M74,36 V82 M134,36 V82', INK, 4) + ball(74, 60, 8, GN) + ball(134, 60, 8, GN) + germ(104, 62) + path('M92,48 L116,76', INK, 4));

  /* learning part 3 */
  var figBreath = mid(wave(62, '#92400e') + path('M72,98 V84 M104,102 V88 M136,98 V84 M72,42 V26 M65,33 L72,25 L79,33 M104,40 V24 M97,31 L104,23 L111,31 M136,42 V26 M129,33 L136,25 L143,33', BL, 4));
  var figWaste = mid(rect(56, 42, 40, 40, GY, 3) + path('M100,62 H114 M107,55 L115,62 L107,69', INK, 4) + '<path d="M136,34 Q158,66 136,84 Q114,66 136,34 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="4"/>');

  /* questions */
  var figC1 = q2(rect(62, 66, 84, 26, '#ca8a04', 2) + '<path d="M72,40 Q72,24 88,26 Q98,12 112,22 Q130,18 132,34 Q134,44 122,44 H82 Q72,46 72,40 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M84,50 V58 M104,50 V58 M124,50 V58', BL, 4));
  var figC2 = q2('<path d="M62,42 H146 L138,102 H70 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="4"/>' + rect(78, 58, 18, 34, '#ca8a04', 2) + rect(112, 58, 18, 34, '#92400e', 2) + path('M84,32 V20 M104,32 V20 M124,32 V20', RD, 4));
  var figP1 = q2(rect(60, 36, 36, 52, '#92400e', 2) + rect(112, 36, 36, 52, '#92400e', 2) + path('M104,22 V102', INK, 3));
  var figP2 = q2(ball(82, 40, 11, DG) + ball(82, 84, 11, DG) + path('M92,46 L146,82 M92,78 L146,42', INK, 7));
  var figP3 = q2(rect(58, 26, 40, 76, '#92400e', 3) + path('M68,38 V60 M84,52 V86', INK, 3) + ball(132, 62, 20, GN));
  var figP4 = q2(rect(60, 34, 88, 60, SK, 4) + '<path d="M104,44 Q120,66 104,80 Q88,66 104,44 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>');
  var figP5 = ABC;
  var figP6 = q2(rect(60, 86, 88, 12, GY, 3) + '<path d="M76,84 Q104,38 132,84 Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="4"/>');
  var figA1 = q2(boot(62, 42) + '<path d="M130,14 Q142,28 130,38 Q118,28 130,14 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>');
  var figA2 = q2(path('M62,30 H146 M62,54 H146 M62,78 H146 M74,20 V96 M104,20 V96 M134,20 V96', '#ca8a04', 7) + [74, 104, 134].map(function (x) { return ball(x, 30, 5, INK) + ball(x, 54, 5, INK) + ball(x, 78, 5, INK); }).join(''));
  var figA3 = q2(rect(62, 72, 84, 14, BL, 6) + path('M78,72 Q104,34 130,72', RD, 7));
  var figSummary = figBridge;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-leather',
    version: 1,
    minutes: 45,
    summary: q('Da tươi là sợi collagen, vi khuẩn ăn được. Thuộc da là đưa tannin hoặc ion crom vào nối các sợi lại. Bị khoá chặt, da không thối và vẫn mềm.', 'Raw hide is collagen fibre that germs can eat. Tanning links the fibres with tannins or chromium ions. Locked like this, it stays soft and does not rot.'),
    terms: [q('collagen', 'collagen'), q('thuộc da', 'tanning'), q('tannin', 'tannin'), q('liên kết ngang', 'cross-link')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Alden Đó Đây', verified: '2026-12-27', title: q('Da thuộc là gì? Các cách thuộc da', 'What is leather? Ways of tanning (Vietnamese)'), url: 'https://www.youtube.com/watch?v=5o1kZo7_bgs' },
      { kind: 'video', lang: 'en', source: 'International Leather Club', verified: '2026-12-27', title: q('Thuộc da bằng vỏ cây và bằng crom (tiếng Anh)', 'How leather is made: veg and chrome tanning'), url: 'https://www.youtube.com/watch?v=VzUqGtmUeRc' }
    ],
    steps: {
      hook: {
        scenario: q('Miếng da heo ngoại quên trong bếp, hai hôm sau cả nhà bịt mũi. Lan nhìn xuống đôi giày da bò của ông ngoại. Nó cũng là da thú. Ông mang từ hồi mẹ Lan còn nhỏ, dính mưa không biết bao nhiêu lần, mà có thối đâu.', 'Gran forgot a piece of pork skin in the kitchen, and two days later the whole family held their noses. Lan looks down at Grandad’s cowhide shoes. They are animal skin as well. Grandad has worn them since Lan’s mum was small, through countless rains, and they never rotted.'),
        prompt: q('Sao đôi giày không thối?', 'Why did the shoes not rot?'),
        figure: { svg: figHook, alt: q('Chiếc giày da màu nâu.', 'A brown leather shoe.') },
        options: [
          { text: q('Da bò không có vi khuẩn nào thích', 'No germ likes cowhide') },
          { text: q('Giày được phơi nắng mỗi ngày', 'They are sunned each day') },
          { text: q('Các sợi trong da đã bị khoá lại', 'The fibres in it were locked together') }
        ],
        answer: 2,
        reveal: q('Các sợi trong da đã bị khoá lại. Da thú là vô số sợi protein. Vi khuẩn cắt sợi ra để ăn, thế là thối. Người thợ cho một chất ngấm vào, nối các sợi với nhau. Vi khuẩn không cắt nổi nữa.', 'The fibres in it were locked together. Animal skin is a mass of protein fibres. Germs cut them up to eat, and that is rotting. Tanners soak in a substance that links the fibres, and germs can no longer cut them.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-leather/hide-lab',
        tasks: [
          { id: 'c12le-t1', auto: true, text: q('Mở Giày bền hay mau hỏng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Last or spoil. Get 4 cases right on the first guess.') },
          { id: 'c12le-t2', auto: true, text: q('Mở Xi, hoá chất, khói. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Polish, chemicals, smoke. Get 4 cases right on the first guess.') },
          { id: 'c12le-t3', auto: false, text: q('Tìm một món đồ bằng da trong nhà. Ngó mép cắt: con có thấy các sợi nhỏ không? Rồi đánh dấu.', 'Find something made of leather at home. Look at a cut edge: can you see tiny fibres? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Da tươi', 'Raw hide'), items: [
              { svg: figFibre, alt: q('Ba mạch màu chạy song song.', 'Three coloured chains side by side.'), text: q('Da làm từ **collagen**: **ba mạch protein** xoắn vào nhau như sợi dây thừng, bện thành **tấm lưới** dày.', 'Skin is made of **collagen**: **three protein chains** twisted like rope and matted into a thick **mesh**.') },
              { svg: figRot, alt: q('Vi khuẩn xanh nằm giữa các sợi đỏ.', 'Green germs among red fibres.'), text: q('Da tươi rất ướt. **Vi khuẩn** tiết **enzyme** cắt collagen ra ăn. Da **thối rữa**.', 'Raw hide is very wet. **Bacteria** release **enzymes** that cut collagen for food. The hide **rots**.') },
              { svg: figDry, alt: q('Tấm da khô có vết nứt dưới nắng.', 'A dry cracked hide in the sun.'), text: q('Phơi khô thì vi khuẩn **ngừng ăn**. Nhưng các sợi **dính chặt nhau**, tấm da **cứng đơ** và dễ nứt.', 'Dried out, bacteria **stop eating**. But the fibres **stick together**, and the hide goes **stiff** and cracks.') }
          ] },
          { type: 'check', question: mc('c12le-c1', 'predict',
            q('Một tấm da bò chỉ phơi khô, chưa xử lý gì thêm. Để quên ngoài hiên, trời mưa mấy ngày liền. Tấm da sẽ ra sao?', 'A cowhide was simply dried, with no other treatment. It is forgotten on the porch and it rains for days. What becomes of it?'),
            [
              [q('Cứng hơn nữa', 'It gets even harder'), q('Nước vào giữa các sợi thì chúng còn dính nhau không?', 'Do fibres stay stuck once water gets between them?')],
              [q('Mềm ra rồi thối', 'It softens and rots'), q('Có nước trở lại thì vi khuẩn lại làm việc.', 'With water back, bacteria go back to work.'), true],
              [q('Biến thành giày', 'It turns into shoes'), q('Ai cắt, ai khâu?', 'Who would cut and sew?')],
              [q('Nó nhớ đồng cỏ quá nên tự đứng dậy, rung rung bốn góc rồi đi tìm con bò cũ để xin ở chung', 'It misses the meadow so much that it gets up, shakes its corners and goes off to move back in with the cow'), q('Tấm da có đi được không?', 'Can a hide walk?')]
            ],
            q('Vì vậy phơi khô chỉ là cách giữ tạm.', 'So drying alone is just a stopgap.'),
            { svg: figC1, alt: q('Tấm da dưới mưa.', 'A hide in the rain.') }) },
          { type: 'chain', title: q('Khoá các sợi lại', 'Locking the fibres'), items: [
              { svg: figBark, alt: q('Vỏ cây và các hạt nâu giữa hai sợi.', 'Bark and brown dots between two fibres.'), text: q('**Tannin** từ vỏ cây chen vào giữa các sợi, bám bằng rất nhiều **liên kết hydro**.', '**Tannins** from bark squeeze between fibres and cling on with many **hydrogen bonds**.') },
              { svg: figBridge, alt: q('Hai sợi đỏ nối nhau qua hạt xanh lá.', 'Two red fibres joined through green dots.'), text: q('**Ion crom(III)** gắn với **nhóm axit** trên hai sợi khác nhau, thành **cầu nối** giữa chúng.', '**Chromium(III) ions** attach to **acid groups** on two different fibres and form a **bridge**.') },
              { svg: figLock, alt: q('Vi khuẩn bị gạch chéo giữa hai sợi đã nối.', 'A crossed-out germ between linked fibres.'), text: q('Sợi đã bị nối thì **enzyme không cắt nổi**. Các sợi cũng không dính bết vào nhau, nên da **mềm**.', '**Enzymes cannot cut** linked fibres. The fibres no longer clump together either, so leather stays **soft**.') }
          ] },
          { type: 'check', question: mc('c12le-c2', 'explain',
            q('Thả một dải da sống và một dải da thuộc bằng crom vào nước 80 °C. Dải da sống co rúm lại, dải kia vẫn phẳng. Vì sao?', 'Drop a strip of raw hide and a strip of chrome leather into water at 80 °C. The raw one shrivels and the other stays flat. Why?'),
            [
              [q('Da thuộc dày hơn', 'Leather is thicker'), q('Nếu hai dải dày bằng nhau thì sao?', 'What if both are equally thick?')],
              [q('Da sống sợ nóng', 'Raw hide fears heat'), q('Miếng da có biết sợ không?', 'Can a hide be afraid?')],
              [q('Cầu nối giữ sợi lại', 'Bridges hold the fibres'), q('Nóng làm mạch xoắn muốn bung ra, cầu nối không cho.', 'Heat tries to unwind the coils and the bridges forbid it.'), true],
              [q('Dải da thuộc từng đi học lớp yoga nước nóng nên biết cách thở đều và nằm thẳng suốt buổi', 'The leather strip has taken hot-water yoga classes and knows how to breathe and lie flat all session'), q('Dải da có học yoga không?', 'Does a strip do yoga?')]
            ],
            q('Thợ thuộc da dùng đúng phép thử nước nóng này để biết da đã thuộc xong chưa.', 'Tanners use just this hot-water test to tell if a hide is done.'),
            { svg: figC2, alt: q('Hai dải da trong nồi nước nóng.', 'Two strips in hot water.') }) },
          { type: 'chain', title: q('Được và mất', 'Gains and costs'), items: [
              { svg: figBreath, alt: q('Mũi tên xanh đi xuyên qua lớp da.', 'Blue arrows passing through leather.'), text: q('Giữa các sợi vẫn còn **khe hở**, cho **hơi nước** đi qua. Chân đỡ bí hơn so với giày nhựa.', 'There are still **gaps** between fibres that let **water vapour** out. Feet are less stuffy than in plastic.') },
              { svg: figWaste, alt: q('Nhà máy và giọt nước.', 'A factory and a drop of water.'), text: q('Nước thải thuộc da có **crom**, muối và chất hữu cơ. Phải **xử lý kĩ** trước khi thải ra sông.', 'Tannery waste water holds **chromium**, salt and organic matter. It must be **treated well** before reaching a river.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Crom(III) trong da khác crom(VI), chất gây ung thư. Da làm ẩu có thể lẫn crom(VI).', 'Chromium(III) in leather differs from cancer-causing chromium(VI). Poorly made leather may hold some.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: vật này làm từ sợi gì, và cái gì đang nối các sợi lại?', 'Ask: what fibres is it made of, and what links them?') },
        keyPoints: [
          { svg: figRot, alt: q('Da tươi thối vì enzyme cắt collagen.', 'Enzymes cut collagen, so hide rots.'), text: q('Có nước là vi khuẩn làm việc.', 'Water lets germs work.') },
          { svg: figBridge, alt: q('Thuộc da là nối các sợi lại.', 'Tanning links the fibres.'), text: q('Dùng tannin hoặc ion crom.', 'With tannins or chromium ions.') },
          { svg: figLock, alt: q('Sợi bị khoá, da không thối.', 'Locked fibres do not rot.'), text: q('Mà vẫn mềm và dẻo.', 'And they stay supple.') }
        ],
        links: [
          { lesson: 'c12-protein', note: q('Con đã biết protein bị enzyme cắt nhỏ. Thuộc da làm điều ngược lại: nối protein lại để enzyme không cắt được.', 'You know enzymes cut proteins up. Tanning does the opposite: it links proteins so that enzymes cannot.') }
        ]
      },
      practice: {
        questions: [
          mc('c12le-p1', 'find-error',
            q('Bạn nói: “Người ta sơn kín mặt ngoài nên da mới không thối.” Nhầm ở đâu?', 'A friend says, “Leather does not rot because the outside is painted shut.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Cắt đôi miếng da thì mặt cắt có sơn không?', 'If you cut it, is the cut edge painted?')],
              [q('Phải nói là dán keo', 'It is glued shut'), q('Keo ở ngoài thì bên trong ra sao?', 'Glue outside: what about inside?')],
              [q('Phải nói là ướp lạnh', 'It is kept cold'), q('Giày của con có để trong tủ lạnh không?', 'Do your shoes live in a fridge?')],
              [q('Chất thuộc ngấm qua cả bề dày và gắn với từng sợi, nên cắt ra chỗ nào cũng bền', 'The tanning agent soaks right through and attaches to each fibre, so any cut edge is just as stable'), q('Lớp sơn chỉ để đẹp và chống bẩn.', 'Paint is for looks and against dirt.'), true]
            ],
            q('Nhìn mép dây nịt bị sờn con sẽ thấy các sợi bên trong.', 'Look at a worn belt edge and you can see the fibres inside.'),
            { svg: figP1, alt: q('Miếng da bị cắt đôi.', 'A piece of leather cut in two.') }),
          mc('c12le-p2', 'what-if',
            q('Giả sử có loại vi khuẩn mới tiết ra chất cắt được các cầu nối crom. Đôi giày da để chỗ ẩm sẽ thế nào?', 'Suppose a new germ made a substance that cuts the chromium bridges. What would happen to leather shoes left in the damp?'),
            [
              [q('Giày chắc hơn', 'They get tougher'), q('Mất cầu nối thì sợi bền hơn hay yếu hơn?', 'Without bridges, are fibres stronger?')],
              [q('Giày hoá đá', 'They turn to stone'), q('Collagen có biến thành đá được không?', 'Can collagen become stone?')],
              [q('Giày lại thối được', 'They could rot again'), q('Sợi hết bị khoá thì enzyme cắt được.', 'Unlocked fibres can be cut by enzymes.'), true],
              [q('Giày viết đơn xin nghỉ phép, đính kèm giấy bác sĩ và hẹn tuần sau mới đi làm trở lại', 'They hand in a leave form with a doctor’s note and promise to be back at work next week'), q('Giày có biết viết đơn không?', 'Can shoes fill in forms?')]
            ],
            q('Da thuộc vẫn hỏng theo thời gian, chỉ là chậm hơn rất nhiều.', 'Leather does break down in time, just far more slowly.'),
            { svg: figP2, alt: q('Cái kéo.', 'A pair of scissors.') }),
          mc('c12le-p3', 'explain',
            q('Thuộc bằng vỏ cây mất từ vài tuần tới nhiều tháng. Thuộc bằng muối crom chỉ mất chừng một ngày. Vì sao vỏ cây lâu vậy?', 'Tanning with bark takes weeks to many months. With chromium salts it takes about a day. Why is bark so slow?'),
            [
              [q('Cây lười', 'Trees are lazy'), q('Vỏ cây đã bóc ra rồi thì cây còn làm gì?', 'Once the bark is off, what can the tree do?')],
              [q('Phân tử tannin to, len vào giữa các sợi rất chậm; ion crom nhỏ nên lọt vào nhanh', 'Tannin molecules are big and creep in between fibres slowly; chromium ions are small and slip in'), q('Da càng dày thì chờ càng lâu.', 'The thicker the hide, the longer the wait.'), true],
              [q('Vỏ cây có màu nâu', 'Bark is brown'), q('Màu có làm nó chậm lại không?', 'Does colour slow it down?')],
              [q('Người ta quên khuấy', 'They forget to stir'), q('Có khuấy thì xong trong một ngày không?', 'Would stirring do it in a day?')]
            ],
            q('Da thuộc bằng vỏ cây thường cứng cáp, hợp làm dây nịt, đế giày.', 'Bark-tanned leather is often firm, good for belts and soles.'),
            { svg: figP3, alt: q('Mảnh vỏ cây và một ion nhỏ.', 'A piece of bark and a small ion.') }),
          {
            id: 'c12le-p4', type: 'numeric', kind: 'compute',
            prompt: q('Tấm da tươi 40 kg có 65% là nước. Phơi tới khi nước chỉ còn chiếm 20% khối lượng. Tấm da lúc đó nặng bao nhiêu kilôgam?', 'A fresh hide of 40 kg is 65% water. It is dried until water makes up just 20% of its mass. How many kilograms does it weigh then?'),
            figure: { svg: figP4, alt: q('Tấm da và giọt nước.', 'A hide and a drop of water.') },
            answer: 17.5, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 14, feedback: q('Đó là phần khô. Tấm da còn nước nữa mà.', 'That is the dry part. There is still some water.') },
              { value: 22, feedback: q('Phần trăm lúc sau tính trên khối lượng mới, không phải khối lượng cũ.', 'The later percentage is of the new mass, not the old one.') }
            ],
            wrongFeedback: q('Phần nào không đổi khi phơi?', 'Which part does not change on drying?'),
            hint: q('Tìm khối lượng phần khô. Nó chiếm bao nhiêu phần trăm lúc sau?', 'Find the dry mass. What percentage is it afterwards?'),
            explain: q('Mất hơn một nửa khối lượng, toàn là nước.', 'More than half the mass is gone, and all of it was water.')
          },
          {
            id: 'c12le-p5', type: 'order', kind: 'predict',
            prompt: q('Từ tấm da tươi tới miếng da mềm: xếp thứ tự.', 'From fresh hide to soft leather: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cạo sạch lông và thịt thừa', 'Scrape off hair and flesh') },
              { text: q('Ngâm cho chất thuộc ngấm vào', 'Soak so the tanning agent gets in') },
              { text: q('Các sợi được nối lại với nhau', 'Fibres become linked together') },
              { text: q('Phơi khô, thoa dầu cho mềm', 'Dry it and rub in oil to soften') }
            ],
            wrongFeedback: q('Còn lông thì chất thuộc có ngấm đều được không?', 'With hair on, can the agent soak in evenly?'),
            hint: q('Cạo, ngâm, nối, dầu.', 'Scrape, soak, link, oil.'),
            explain: q('Dầu vào cuối cùng, để sợi trượt lên nhau mà không gãy.', 'Oil goes in last, so that fibres slide without snapping.')
          },
          mc('c12le-p6', 'compute',
            q('Thợ cân 78,4 g Cr₂(SO₄)₃, M = 392 g/mol. Cho biết Cr = 52. Trong đó có bao nhiêu gam crom?', 'A tanner weighs out 78.4 g of Cr₂(SO₄)₃, with M = 392 g/mol. Given Cr = 52, how many grams of chromium are in it?'),
            [
              [q('20,8 g', '20.8 g'), q('Tìm số mol muối, rồi đếm số nguyên tử crom.', 'Find the moles of salt, then count the chromium atoms.'), true],
              [q('10,4 g', '10.4 g'), q('Mỗi công thức có mấy nguyên tử crom?', 'How many chromium atoms per formula?')],
              [q('41,6 g', '41.6 g'), q('Con đã nhân đôi mấy lần rồi?', 'How many times have you doubled?')],
              [q('2,08 g', '2.08 g'), q('Kiểm lại dấu phẩy.', 'Check the decimal point.')]
            ],
            q('Nhà máy tốt thu lại crom còn trong nước để dùng tiếp.', 'Good factories recover the chromium left in the water and reuse it.'),
            { svg: figP6, alt: q('Đống bột xanh lá trên cân.', 'Green powder on a scale.') })
        ]
      },
      apply: {
        intro: q('Đôi giày ướt sũng, cái rổ của bà, và đôi dép bị chê.', 'Soaking shoes, Gran’s basket and a pair of sandals someone sneers at.'),
        questions: [
          mc('c12le-a1', 'real-world',
            q('Nam dầm mưa về, đôi giày da ướt sũng, mai phải mang. Nam định kê giày sát bếp lửa cho mau khô. Nam nên làm gì?', 'Nam comes home soaked and the leather shoes are dripping. They are needed tomorrow, so Nam plans to dry them right by the fire. What should Nam do?'),
            [
              [q('Nhét giấy báo vào trong, để nơi thoáng gió, giấy ướt thì thay', 'Stuff them with newspaper in an airy spot, changing the paper as it gets wet'), q('Giấy hút nước từ bên trong, da khô từ từ.', 'Paper draws water from inside, and the leather dries gently.'), true],
              [q('Cứ kê sát lửa', 'Put them by the fire'), q('Collagen ướt gặp nóng thì sao?', 'What does wet collagen do in heat?')],
              [q('Bỏ vào lò vi sóng', 'Microwave them'), q('Giày có đinh kim loại thì sao?', 'What about metal nails in the shoe?')],
              [q('Mang giày ướt đi ngủ, đắp mền cho chúng rồi kể chuyện sa mạc để chúng quên chuyện mưa', 'Wear them to bed, tuck them in and tell them desert stories until they forget about the rain'), q('Kể chuyện sa mạc thì nước có bay hơi không?', 'Do desert stories evaporate water?')]
            ],
            q('Da ướt gặp nóng gắt sẽ co, cứng và nứt. Giày kê sát lửa còn dễ gây cháy nhà.', 'Wet leather shrinks, stiffens and cracks in strong heat. Shoes by a fire can also set a house alight.'),
            { svg: figA1, alt: q('Chiếc giày da bị ướt.', 'A wet leather shoe.') }),
          mc('c12le-a2', 'connect',
            q('Bà đan cái rổ tre. Nan mới gác lên nhau thì rút ra dễ ợt. Bà cột dây ở mọi chỗ giao, kéo mạnh cũng không bung. Giống điều gì trong bài?', 'Gran weaves a bamboo basket. While the strips just lie across each other they pull out easily. She ties each crossing, and now a hard tug does nothing. What in the lesson is this like?'),
            [
              [q('Phơi da cho khô', 'Drying a hide'), q('Bà có phơi cái rổ không?', 'Is she drying the basket?')],
              [q('Hơi nước thoát ra', 'Vapour escaping'), q('Có hơi nước nào ở đây không?', 'Is there any vapour here?')],
              [q('Cạo lông trên da', 'Scraping off hair'), q('Có gì bị cạo đi không?', 'Is anything scraped off?')],
              [q('Những sợi vốn rời nhau được cột ở rất nhiều điểm nên không kéo riêng sợi nào ra được', 'Strands that were separate get tied at so many points that none can be pulled out alone'), q('Mỗi nút dây là một ion crom.', 'Each knot is a chromium ion.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nút dây tháo ra được, còn cầu nối hoá học rất khó gỡ.', 'The picture breaks at one point: knots can be undone, while chemical bridges are very hard to remove.'),
            { svg: figA2, alt: q('Nan tre có nút ở chỗ giao.', 'Bamboo strips with knots where they cross.') }),
          {
            id: 'c12le-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn mới tới lớp mang dép giả da. Có đứa chê: “Đồ giả, đồ dỏm!” Con nói gì?', 'A new classmate wears imitation leather sandals. Someone sneers, “Fake! Cheap junk!” What do you say?'),
            figure: { svg: figA3, alt: q('Chiếc dép.', 'A sandal.') },
            points: [
              q('Giả da làm từ nhựa và vải, nhẹ và dễ lau.', 'Imitation leather is plastic on cloth, light and easy to wipe.'),
              q('Da thật bền nhưng tốn da thú, nước và hoá chất.', 'Real leather lasts but takes hides, water and chemicals.'),
              q('Mang gì là chuyện của bạn, đừng chê.', 'What they wear is their business. Do not sneer.')
            ],
            model: q('Con nói: “Dép đó nhẹ, mưa lau cái là khô, có gì mà dỏm. Da thật thì bền thiệt, mà phải có con bò, rồi tốn nước, tốn hoá chất nữa. Mỗi thứ hay một kiểu. Thôi, rủ bạn mới ra chơi đá cầu với tụi mình đi.”', 'I say, “Those are light, and after rain one wipe and they are dry. What is wrong with that? Real leather lasts, sure, but it takes a cow, lots of water and chemicals. Each has its good side. Come on, let us ask the new kid to play with us.”'),
            explain: q('Giả da cũng có mặt dở: lâu ngày hay bong tróc, khó phân huỷ.', 'Imitation leather has a downside too: it often peels and hardly breaks down.')
          }
        ],
        mission: q('Pha một ly trà đậm, để nguội, ngâm một miếng khăn giấy và một sợi chỉ trắng. Tannin trong trà nhuộm chúng thành màu gì?', 'Make strong tea, let it cool, and soak a paper towel and a white thread in it. What colour do the tannins in tea turn them?')
      },
      review: {
        cards: [
          { id: 'c12le-r1', front: q('Da thú làm từ sợi gì?', 'What fibre is skin made of?'), back: q('Collagen, một loại protein.', 'Collagen, a protein.') },
          { id: 'c12le-r2', front: q('Vì sao da tươi thối?', 'Why does raw hide rot?'), back: q('Enzyme của vi khuẩn cắt collagen.', 'Enzymes from bacteria cut collagen.') },
          { id: 'c12le-r3', front: q('Ion crom làm gì?', 'What do chromium ions do?'), back: q('Bắc cầu nối hai sợi collagen.', 'They bridge two collagen fibres.') },
          { id: 'c12le-r4', front: q('Vì sao phơi khô là chưa đủ?', 'Why is drying not enough?'), back: q('Gặp nước là thối trở lại.', 'Once wet, it rots again.') },
          { id: 'c12le-r5', front: q('Giày da ướt thì làm khô thế nào?', 'How do you dry wet leather shoes?'), back: q('Để nơi thoáng gió, tránh xa lửa.', 'In an airy place, far from fire.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
