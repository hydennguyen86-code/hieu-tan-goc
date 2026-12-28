/* Lesson: c11-airbag — Túi khí xe hơi: chất rắn phân huỷ sinh nitrogen, cảm biến, lỗ thoát khí, dây an toàn (Hoá 11, nitrogen, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-airbag/bag-lab'].model, D = M.draw;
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
  function car(x, y, c) { return '<path d="M' + x + ',' + (y + 30) + ' V' + (y + 12) + ' L' + (x + 16) + ',' + (y + 9) + ' L' + (x + 28) + ',' + (y - 8) + ' H' + (x + 58) + ' L' + (x + 68) + ',' + (y + 9) + ' L' + (x + 78) + ',' + (y + 13) + ' V' + (y + 30) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + rect(x + 31, y - 2, 12, 11, WH, 1, INK, 2) + rect(x + 46, y - 2, 12, 11, WH, 1, INK, 2) + ball(x + 18, y + 31, 8, DG) + ball(x + 60, y + 31, 8, DG); }
  function n2(x, y) { return ball(x - 5, y, 6, BL) + ball(x + 5, y, 6, BL); }
  function man(x, y) { return ball(x, y, 11, SK) + rect(x - 11, y + 13, 20, 34, GN, 5); }
  var figHook = q2(path('M60,36 L70,90 M65,63 L52,68', INK, 7) + ball(98, 60, 24, WH) + ball(138, 52, 11, SK));

  /* learning part 1 */
  var figCrash = mid(car(56, 52, BL) + rect(140, 28, 14, 70, GY, 1));
  var figSensor = mid(rect(60, 44, 34, 34, DG, 4) + path('M70,54 V68 M77,50 V72 M84,56 V66', YL, 4) + path('M98,61 H124 M117,54 L125,61 L117,68', RD, 4) + '<path d="M140,38 L130,62 H140 L134,84 L152,54 H142 L148,38 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>');
  var figFast = mid(ball(80, 62, 26, WH) + path('M80,62 V46 M80,62 L88,66', INK, 4) + '<path d="M114,62 Q132,44 150,62 Q132,80 114,62 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + ball(132, 62, 6, INK));

  /* learning part 2 */
  var figPellet = mid(rect(60, 52, 88, 42, GY, 5) + [74, 90, 106, 122, 136].map(function (x, i) { return ball(x, i % 2 ? 78 : 68, 6, WH); }).join('') + path('M104,50 V36 L98,30 M104,36 L110,28', RD, 5));
  var figGas = mid(rect(56, 50, 24, 26, WH, 3) + path('M86,62 H102 M95,55 L103,62 L95,69', INK, 4) + n2(120, 34) + n2(140, 56) + n2(118, 72) + n2(140, 92));
  var figClean = mid(ball(72, 62, 14, YL) + path('M92,62 H112 M105,55 L113,62 L105,69', INK, 4) + rect(120, 46, 30, 32, GY, 4));

  /* learning part 3 */
  var figSoft = mid(ball(96, 62, 30, WH) + ball(142, 44, 10, SK) + path('M72,86 L60,98 M66,76 L54,82 M80,92 L74,106', BL, 4));
  var figSeat = mid(man(92, 32) + path('M82,46 L102,78', INK, 5) + path('M114,96 V56 M114,96 H72', DG, 7));

  /* questions */
  var figC1 = q2(car(62, 44, YL) + path('M56,86 Q68,96 80,86 Q92,78 104,86 Q116,96 128,86 Q140,78 152,86', INK, 4));
  var figC2 = q2(rect(62, 40, 26, 62, BL, 9) + rect(69, 28, 12, 12, GY, 2) + path('M88,52 H108', INK, 5) + ball(128, 56, 20, WH));
  var figP1 = q2(man(86, 34) + ball(132, 62, 20, WH));
  var figP2 = q2(ball(104, 62, 34, WH) + path('M84,42 L124,82 M124,42 L84,82', INK, 3));
  var figP3 = q2(n2(76, 40) + n2(104, 40) + n2(132, 40) + n2(76, 64) + n2(104, 64) + ball(132, 64, 8, RD) + n2(76, 88) + n2(104, 88) + n2(132, 88));
  var figP4 = q2(rect(70, 84, 68, 12, GY, 2) + '<path d="M80,82 Q104,48 128,82 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>');
  var figP5 = ABC;
  var figP6 = q2(ball(74, 62, 14, SK) + path('M92,62 H112 M105,55 L113,62 L105,69', RD, 4) + ball(134, 62, 18, WH));
  var figA1 = q2(ball(84, 42, 10, SK) + rect(74, 54, 20, 24, PK, 5) + path('M112,98 V50 M112,98 H66', DG, 8) + path('M126,60 H150', RD, 7));
  var figA2 = q2('<path d="M62,86 Q62,42 104,42 Q146,42 146,86 Z" fill="#ca8a04" stroke="' + INK + '" stroke-width="4"/>' + ball(84, 68, 5, WH) + ball(104, 58, 6, WH) + ball(124, 70, 5, WH) + path('M56,94 H152', INK, 5));
  var figA3 = q2(rect(66, 50, 32, 26, RD, 4) + path('M56,63 H66', INK, 8) + path('M112,56 H130 V70 H112', INK, 5) + path('M130,63 H152', INK, 8));
  var figSummary = figGas;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-airbag',
    version: 1,
    minutes: 45,
    summary: q('Xe đâm, cảm biến gửi điện tới dây mồi. Chất rắn phân huỷ, sinh ra nitrogen trong chừng 0,04 giây. Túi căng, rồi xẹp dần để đầu dừng êm hơn.', 'In a crash a sensor fires an igniter. A solid breaks down into nitrogen in about 0.04 seconds. The bag fills, then sags slowly so the head stops gently.'),
    terms: [q('túi khí', 'airbag'), q('phân huỷ', 'decompose'), q('nitrogen', 'nitrogen'), q('cảm biến', 'sensor')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học điện ôtô', verified: '2026-12-27', title: q('Hoạt động của túi khí và bộ căng đai', 'How airbags and belt tensioners work (Vietnamese)'), url: 'https://www.youtube.com/watch?v=sv8cjX0TL0E' },
      { kind: 'video', lang: 'en', source: 'Gino Del Guercio', verified: '2026-12-27', title: q('Hoá học của túi khí (tiếng Anh)', 'The chemistry of airbags'), url: 'https://www.youtube.com/watch?v=9vynOdF61aM' }
    ],
    steps: {
      hook: {
        scenario: q('Xe của cậu Ba bị tông trong bãi giữ xe. “Bụp!” Một cái túi trắng to đùng vọt ra từ vô lăng, rồi xẹp lép. Cậu chỉ bị trầy cằm. Nam nhìn cái vô lăng: bên trong bé xíu, đâu có chỗ nào chứa nổi từng đó khí.', 'Uncle Ba’s car was hit in a car park. Bang! A huge white bag shot out of the steering wheel and then sagged. Uncle just had a grazed chin. Nam stares at the wheel. It is tiny inside, with no room to store that much gas.'),
        prompt: q('Khí trong túi từ đâu ra?', 'Where did the gas come from?'),
        figure: { svg: figHook, alt: q('Túi trắng phồng ra từ vô lăng.', 'A white bag bulging from a steering wheel.') },
        options: [
          { text: q('Quạt gió của xe thổi vào', 'The car’s fan blew it in') },
          { text: q('Hơi thở của cậu Ba', 'Uncle’s own breath') },
          { text: q('Một chất rắn biến thành khí', 'A solid turned into gas') }
        ],
        answer: 2,
        reveal: q('Một chất rắn biến thành khí. Trong vô lăng có mấy viên nhỏ. Xe đâm mạnh, dòng điện mồi cho chúng nóng lên, chúng phân huỷ và nhả ra rất nhiều nitrogen. Chưa kịp chớp mắt, cái túi đã căng.', 'A solid turned into gas. Inside the wheel are some small pellets. In a hard crash a current heats them, they break down and let off lots of nitrogen. Before you can blink, the bag is full.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-airbag/bag-lab',
        tasks: [
          { id: 'c11tk-t1', auto: true, text: q('Mở Đỡ đau hay đau hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Gentler or harsher. Get 4 cases right on the first guess.') },
          { id: 'c11tk-t2', auto: true, text: q('Mở An toàn trên xe. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Safe in the car. Get 4 cases right on the first guess.') },
          { id: 'c11tk-t3', auto: false, text: q('Lần tới ngồi ô tô, tìm chữ “AIRBAG” trong xe. Con thấy mấy chỗ? Rồi đánh dấu.', 'Next time you are in a car, look for the word “AIRBAG”. How many places can you find it? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chạy đua với cú đâm', 'Racing the crash'), items: [
              { svg: figCrash, alt: q('Chiếc xe xanh sát bức tường.', 'A blue car against a wall.'), text: q('Đâm vào tường, xe khựng lại trong khoảng **0,1 giây**. Người thì **vẫn lao tới** theo quán tính.', 'Hitting a wall, a car stops in about **0.1 seconds**. The people **keep flying forward** by inertia.') },
              { svg: figSensor, alt: q('Hộp cảm biến gửi tia điện.', 'A sensor box sending a spark.'), text: q('**Cảm biến** nhận ra mức giảm tốc bất thường. Nó **đóng mạch**, cho dòng điện chạy tới dây mồi.', 'A **sensor** picks up the violent slowing. It **closes a circuit** and sends current to an igniter.') },
              { svg: figFast, alt: q('Đồng hồ và con mắt.', 'A clock and an eye.'), text: q('Túi phải căng xong trong khoảng **0,04 giây**. Một cái **chớp mắt** còn lâu hơn thế.', 'The bag must be full in about **0.04 seconds**. A **blink** takes longer than that.') }
          ] },
          { type: 'check', question: mc('c11tk-c1', 'predict',
            q('Xe chở Lan chạy qua đoạn đường ổ gà, dằn xóc liên tục, có lúc phanh hơi gấp. Túi khí sẽ ra sao?', 'Lan’s car bumps along a road full of potholes, and once it brakes rather sharply. What does the airbag do?'),
            [
              [q('Bung ra cho êm', 'It pops out to be cosy'), q('Mỗi ổ gà bung một lần thì ai lái được?', 'Who could drive if each pothole set it off?')],
              [q('Cứ nằm im', 'It stays put'), q('Xóc và phanh chưa giảm tốc dữ dội như đâm xe.', 'Bumps and braking are far gentler than a crash.'), true],
              [q('Phồng lên một nửa', 'It half inflates'), q('Phản ứng đã mồi rồi có dừng nửa chừng được không?', 'Once lit, can it stop halfway?')],
              [q('Nó thò đầu ra hỏi Lan có say xe không, đưa cho một viên kẹo gừng rồi chui vào lại', 'It pokes its head out, asks if Lan feels carsick, hands over a ginger sweet and slips back in'), q('Túi khí có biết hỏi thăm không?', 'Can an airbag ask how you are?')]
            ],
            q('Máy tính so mức giảm tốc với một ngưỡng rồi mới quyết định.', 'A computer checks the slowing against a set limit before deciding.'),
            { svg: figC1, alt: q('Xe chạy trên đường gồ ghề.', 'A car on a bumpy road.') }) },
          { type: 'chain', title: q('Chất rắn hoá khí', 'Solid into gas'), items: [
              { svg: figPellet, alt: q('Hộp xám đựng các viên trắng, tia lửa đỏ ở trên.', 'A grey box of white pellets with a red spark above.'), text: q('Trong hộp có **viên chất rắn**. Dây mồi nóng đỏ làm chúng **phân huỷ** cực nhanh.', 'In the box are **solid pellets**. A red-hot igniter makes them **break down** extremely fast.') },
              { svg: figGas, alt: q('Khối trắng nhả ra bốn phân tử xanh.', 'A white block giving off four blue molecules.'), text: q('Loại cũ dùng **sodium azide**: **2NaN₃ → 2Na + 3N₂**. Khí **nitrogen** tràn vào túi.', 'The old type uses **sodium azide**: **2NaN₃ → 2Na + 3N₂**. **Nitrogen** gas rushes into the bag.') },
              { svg: figClean, alt: q('Quả vàng biến thành khối xám.', 'A yellow ball turning into a grey block.'), text: q('**Natri** sinh ra rất nguy hiểm, nên có thêm chất khác **khoá nó lại**. Xe đời mới dùng **chất ít độc hơn**.', 'The **sodium** formed is dangerous, so other substances **lock it up**. Newer cars use **less toxic** ones.') }
          ] },
          { type: 'check', question: mc('c11tk-c2', 'explain',
            q('Có người đề nghị: bơm túi bằng khí nén qua van như bơm bánh xe, mất chừng một giây. Vì sao không ổn?', 'Someone suggests filling the bag with compressed air through a valve, like a tyre, in about one second. Why will that not do?'),
            [
              [q('Khí nén có mùi', 'Compressed air smells'), q('Mùi có quan trọng hơn cái đầu không?', 'Does smell matter more than a head?')],
              [q('Khí nén quá nhẹ', 'It is too light'), q('Khí trong túi nặng hay nhẹ thì ai để ý?', 'Who cares what the gas weighs?')],
              [q('Đầu đã đập rồi', 'The head has already hit'), q('Cú va xong trong chừng một phần mười giây.', 'A crash is over in about a tenth of a second.'), true],
              [q('Vì cái van phải xin chữ kí của bánh xe, mà bánh xe thì đang bận lăn nên chưa trả lời', 'Because the valve needs a signature from the tyre, which is too busy rolling along to reply'), q('Cái van có cần xin phép không?', 'Does a valve ask permission?')]
            ],
            q('Một số túi vẫn dùng khí nén, nhưng mở bằng một mồi nổ nhỏ để khí ào ra tức thì.', 'Some bags do use stored gas, but a tiny charge bursts it open at once.'),
            { svg: figC2, alt: q('Bình khí nén nối vào túi.', 'A gas cylinder joined to a bag.') }) },
          { type: 'chain', title: q('Đỡ sao cho êm', 'A gentle catch'), items: [
              { svg: figSoft, alt: q('Đầu chạm túi, khí thoát ra phía sau.', 'A head meets the bag and gas leaves at the back.'), text: q('Sau túi có **lỗ thoát khí**. Túi **xẹp dần**, đầu dừng **lâu hơn** nên lực **nhỏ hơn**.', 'The bag has **vents** at the back. It **sags slowly**, the head takes **longer** to stop and the force is **smaller**.') },
              { svg: figSeat, alt: q('Người ngồi ghế có dây chéo qua ngực.', 'A seated person with a belt across the chest.'), text: q('**Dây an toàn** giữ người đúng chỗ, cách túi một khoảng. **Trẻ em** nên ngồi **ghế sau**.', 'The **seat belt** keeps you in place, at a distance from the bag. **Children** should sit in **the back**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Phương trình chỉ là loại túi đời cũ. Mỗi hãng dùng hỗn hợp riêng, thường không công bố.', 'The equation is for the old type. Each maker has its own mixture and seldom tells.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất rắn nào sinh ra khí, khí gì, và nhanh cỡ nào?', 'Ask: which solid makes the gas, what gas is it, and how fast?') },
        keyPoints: [
          { svg: figGas, alt: q('Chất rắn phân huỷ, sinh ra nitrogen.', 'A solid breaks down into nitrogen.'), text: q('Ít chất rắn, rất nhiều khí.', 'Little solid, lots of gas.') },
          { svg: figFast, alt: q('Túi căng nhanh hơn chớp mắt.', 'The bag fills faster than a blink.'), text: q('Khoảng 0,04 giây.', 'About 0.04 seconds.') },
          { svg: figSeat, alt: q('Túi khí phải đi cùng dây an toàn.', 'An airbag needs a seat belt with it.'), text: q('Thiếu dây là nguy hiểm.', 'Without one it is dangerous.') }
        ],
        links: [
          { lesson: 'c11-nitrogen', note: q('Con đã biết phân tử N₂ có liên kết ba rất bền nên khá trơ. Vì vậy nó là khí hợp để đỡ người sau cú đâm.', 'You know the N₂ molecule has a very strong triple bond and is quite inert. That makes it a good gas to catch people in a crash.') }
        ]
      },
      practice: {
        questions: [
          mc('c11tk-p1', 'find-error',
            q('Bạn nói: “Xe đời mới có túi khí rồi, khỏi cài dây cho vướng.” Nhầm ở đâu?', 'A friend says, “New cars have airbags, so there is no need for a seat belt.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Bị tông bên hông thì túi trước mặt có đỡ không?', 'If hit from the side, does the front bag help?')],
              [q('Cài dây chỉ cần cho tài xế', 'Belts are for drivers'), q('Người ngồi bên cạnh có bị lao tới không?', 'Does the passenger not fly forward?')],
              [q('Chỉ xe cũ mới có túi khí', 'Old cars have airbags'), q('Đó có phải là chuyện cần sửa không?', 'Is that really the slip?')],
              [q('Không có dây, người lao sát vào túi ngay lúc nó đang nổ bung; hai thứ phải đi chung mới an toàn', 'Unbelted, you fly right up to the bag as it bursts out; the two are safe just as a pair'), q('Dây giữ khoảng cách, túi đỡ phần đầu và ngực.', 'The belt keeps the distance; the bag catches head and chest.'), true]
            ],
            q('Trong tên tiếng Anh của hệ thống này có chữ “phụ trợ”: nó phụ cho dây an toàn.', 'The system’s name in English includes “supplemental”: it backs up the belt.'),
            { svg: figP1, alt: q('Người ngồi trước túi khí.', 'A person in front of an airbag.') }),
          mc('c11tk-p2', 'what-if',
            q('Giả sử nhà máy may túi thật kín, khí vào rồi không thoát ra đâu được. Đầu người lao vào thì sao?', 'Suppose a factory sewed the bag perfectly tight, so that no gas could escape. What happens when a head flies into it?'),
            [
              [q('Êm hơn nhiều', 'It is much softer'), q('Nhảy lên quả bóng căng cứng thì có lún không?', 'Do you sink into a ball pumped rock hard?')],
              [q('Túi tự biến mất', 'The bag vanishes'), q('Khí không thoát thì túi đi đâu?', 'If gas cannot leave, where would it go?')],
              [q('Bị dội ngược lại', 'It bounces back'), q('Năng lượng trả lại thay vì theo khí ra ngoài.', 'The energy is handed back and not carried off by gas.'), true],
              [q('Đầu và túi thấy hợp nhau, rủ nhau đăng kí thi nhảy đôi rồi giành luôn giải phong cách', 'Head and bag get on so well that they enter a dance contest and win the prize for best style'), q('Cái túi có biết nhảy không?', 'Can a bag dance?')]
            ],
            q('Dội ngược mạnh có thể làm hại cổ.', 'A hard bounce can hurt the neck.'),
            { svg: figP2, alt: q('Túi căng tròn, khâu kín.', 'A tight, sewn-up bag.') }),
          mc('c11tk-p3', 'explain',
            q('Phản ứng trong túi khí được chọn để sinh ra nitrogen, chứ không phải hydrogen hay oxygen. Vì sao?', 'The reaction in an airbag is chosen to give nitrogen and not hydrogen or oxygen. Why?'),
            [
              [q('Nitrogen có mùi thơm', 'Nitrogen smells nice'), q('Con có ngửi thấy nitrogen trong không khí không?', 'Can you smell the nitrogen in air?')],
              [q('Nó khá trơ: không cháy, không giúp lửa cháy mạnh hơn, mà trong không khí vốn đã có rất nhiều', 'It is quite unreactive: it does not burn or feed a fire, and the air is already full of it'), q('Sau cú va, xăng có thể rò. Có khí cháy được thì rất nguy hiểm.', 'Petrol may leak after a crash, so a burning gas would be a disaster.'), true],
              [q('Nitrogen rẻ nhất', 'It is the cheapest'), q('An toàn hay rẻ, người ta lo cái nào trước?', 'Which comes first, safety or price?')],
              [q('Nó làm túi có màu trắng', 'It turns the bag white'), q('Vải túi được nhuộm hay do khí?', 'Is that the cloth or the gas?')]
            ],
            q('Liên kết ba trong N₂ rất bền, nên nitrogen ít chịu phản ứng ở nhiệt độ thường.', 'The triple bond in N₂ is very strong, so nitrogen seldom reacts at ordinary temperatures.'),
            { svg: figP3, alt: q('Nhiều phân tử xanh và một chấm đỏ.', 'Many blue molecules and a red dot.') }),
          {
            id: 'c11tk-p4', type: 'numeric', kind: 'compute',
            prompt: q('2NaN₃ → 2Na + 3N₂. Một túi khí kiểu cũ có 130 g NaN₃ (M = 65). Coi 1 mol khí chiếm 24 lít. Sinh ra bao nhiêu lít N₂?', '2NaN₃ → 2Na + 3N₂. An old type of airbag holds 130 g of NaN₃ (M = 65). Take 1 mol of gas as 24 litres. How many litres of N₂ form?'),
            figure: { svg: figP4, alt: q('Đống bột trắng.', 'A heap of white powder.') },
            answer: 72, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 48, feedback: q('Con coi 1 mol muối ra 1 mol khí. Nhìn lại hệ số trong phương trình.', 'You took one mole of gas per mole of salt. Look at the coefficients.') },
              { value: 144, feedback: q('Hệ số 3 là ứng với mấy mol NaN₃?', 'That 3 goes with how many moles of NaN₃?') }
            ],
            wrongFeedback: q('Có bao nhiêu mol NaN₃?', 'How many moles of NaN₃ are there?'),
            hint: q('Cứ 2 mol NaN₃ cho 3 mol N₂.', 'Each 2 mol of NaN₃ gives 3 mol of N₂.'),
            explain: q('Một nắm bột cho ra lượng khí đầy một cái ba lô to.', 'A handful of powder makes enough gas to fill a big rucksack.')
          },
          {
            id: 'c11tk-p5', type: 'order', kind: 'predict',
            prompt: q('Bên trong xe lúc đâm vào tường: xếp thứ tự.', 'Inside a car as it hits a wall: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cảm biến thấy xe khựng lại', 'A sensor notices the sudden stop') },
              { text: q('Dòng điện làm nóng dây mồi', 'A current heats the igniter') },
              { text: q('Viên thuốc phân huỷ, sinh khí', 'The pellets break down into gas') },
              { text: q('Túi căng ra trước mặt người', 'The bag swells in front of the person') }
            ],
            wrongFeedback: q('Trước khi có khí, cái gì phải nóng lên?', 'Before any gas, what must get hot?'),
            hint: q('Cảm biến, dây mồi, khí, túi.', 'Sensor, igniter, gas, bag.'),
            explain: q('Con đọc hết câu này thì túi đã bung xong cả chục lần.', 'While you read this line, a bag could have opened dozens of times.')
          },
          mc('c11tk-p6', 'compute',
            q('Đầu nặng 5 kg đang lao tới với tốc độ 12 m/s. Túi khí làm nó dừng lại trong 0,06 s. Lực trung bình là bao nhiêu?', 'A head of 5 kg is moving at 12 m/s. An airbag stops it in 0.06 s. What is the average force?'),
            [
              [q('1 000 N', '1 000 N'), q('Độ biến thiên động lượng chia cho thời gian.', 'Change in momentum divided by time.'), true],
              [q('100 N', '100 N'), q('Kiểm lại dấu phẩy của thời gian.', 'Check the decimal point in the time.')],
              [q('3,6 N', '3.6 N'), q('Dừng càng nhanh thì lực càng lớn hay càng nhỏ?', 'Does stopping faster mean more force or less?')],
              [q('10 000 N', '10 000 N'), q('Thừa một số không. Chia lại cho 0,06 thật kĩ.', 'There is a zero too many. Divide by 0.06 again with care.')]
            ],
            q('Đập thẳng vào kính, đầu dừng nhanh hơn chừng mười lần thì lực cũng lớn hơn chừng đó.', 'Against the windscreen a head stops about ten times faster, and the force is about ten times greater.'),
            { svg: figP6, alt: q('Đầu người lao vào túi.', 'A head flying into a bag.') })
        ]
      },
      apply: {
        intro: q('Em bé đòi ngồi ghế trước, mẻ bánh bò của bà, và cái khoá giả.', 'A child who wants the front seat, Gran’s steamed cakes and a dummy buckle.'),
        questions: [
          mc('c11tk-a1', 'real-world',
            q('Cả nhà đi taxi. Em của Lan bốn tuổi đòi ngồi trong lòng mẹ ở ghế trước cho dễ ngắm đường. Lan nên nói gì?', 'The family takes a taxi. Lan’s sibling, aged four, wants to sit on Mum’s lap in the front seat to see the road. What should Lan say?'),
            [
              [q('Mời em ra ghế sau, ngồi ghế trẻ em nếu có, cài dây cẩn thận', 'Get the child into the back, in a child seat if there is one, properly buckled'), q('Túi bung ra ở ghế trước rất nguy hiểm cho trẻ nhỏ.', 'A front airbag is very dangerous for a small child.'), true],
              [q('Ôm chặt là được', 'Just hold on tight'), q('Lúc xe khựng lại, tay mẹ có giữ nổi em không?', 'In a sudden stop, could Mum’s arms hold on?')],
              [q('Cài chung một dây', 'Share one belt'), q('Dây siết hai người thì ai bị ép?', 'With two in the belt, who gets squashed?')],
              [q('Cho em cầm lái luôn, đeo kính mát vào và xin tài xế ra ghế sau ngủ một giấc cho khoẻ', 'Give the child the wheel and some sunglasses, and send the driver to the back seat for a nice nap'), q('Em bốn tuổi có bằng lái chưa?', 'Has a four-year-old got a licence?')]
            ],
            q('Cơ quan an toàn giao thông Mỹ khuyên trẻ dưới 13 tuổi ngồi ghế sau.', 'The US road safety agency advises that children under 13 sit in the back.'),
            { svg: figA1, alt: q('Bạn nhỏ và ghế xe.', 'A small child and a car seat.') }),
          mc('c11tk-a2', 'connect',
            q('Bà làm bánh bò. Bà cho một muỗng bột nở vào, hấp lên thì bánh phồng to, bên trong đầy lỗ. Giống điều gì trong bài?', 'Gran makes steamed cakes. She adds a spoon of baking powder, and in the steamer they puff up, full of holes. What in the lesson is this like?'),
            [
              [q('Cảm biến giảm tốc', 'The crash sensor'), q('Cái bánh có đâm vào đâu không?', 'Did the cake crash into anything?')],
              [q('Dây an toàn giữ người', 'The belt holding you'), q('Bà có cài dây cho bánh không?', 'Did Gran buckle up the cakes?')],
              [q('Khí thoát qua lỗ túi', 'Gas leaving by vents'), q('Bánh có xẹp để đỡ ai không?', 'Do the cakes sag to catch anyone?')],
              [q('Một nhúm chất rắn gặp nóng nhả ra thể tích hơi lớn gấp bội, đẩy vỏ quanh nó căng lên', 'A pinch of solid, once hot, lets off a far bigger volume of gas that pushes out what surrounds it'), q('Bột nở sinh ra CO₂.', 'Baking powder gives off CO₂.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bánh phồng trong nhiều phút, còn túi khí chưa tới một cái chớp mắt.', 'The picture breaks at one point: cakes take minutes to rise, an airbag less than a blink.'),
            { svg: figA2, alt: q('Cái bánh phồng có lỗ.', 'A puffed cake with holes.') }),
          {
            id: 'c11tk-a3', type: 'open', kind: 'explain',
            prompt: q('Xe kêu “tít tít” vì chú chưa cài dây. Chú rút ra cái đầu khoá giả, cắm vào cho hết kêu rồi chạy tiếp. Con nói gì với chú?', 'The car beeps because your uncle is not buckled up. He plugs in a dummy buckle to silence it and drives on. What do you say?'),
            figure: { svg: figA3, alt: q('Đầu khoá và ổ khoá dây an toàn.', 'A belt buckle and its socket.') },
            points: [
              q('Tiếng kêu là để nhắc, tắt nó thì nguy hiểm vẫn còn.', 'The beep is a reminder. Silence it and the danger stays.'),
              q('Không dây thì túi khí có thể làm chú bị thương.', 'Without a belt the airbag itself may injure him.'),
              q('Nói nhẹ nhàng: con thương chú, mong chú về an toàn.', 'Say it kindly: I care, and I want you home safe.')
            ],
            model: q('Con nói: “Chú ơi, chú cài dây thật giùm con đi. Cái khoá đó chỉ gạt được cái chuông thôi. Lỡ đụng xe, chú lao tới đúng lúc túi bung ra thì đau lắm. Cài một cái có hai giây à. Con muốn chú về ăn cơm với tụi con.”', 'I say, “Uncle, please buckle up for real. That thing fools just the beeper. If you crash, you will fly forward right as the bag bursts out, and that hurts badly. It takes two seconds. I want you home for dinner with us.”'),
            explain: q('Nói lúc xe đang dừng, để chú khỏi bị phân tâm.', 'Say it while the car is stopped, so as not to distract him.')
          }
        ],
        mission: q('Cho một muỗng giấm vào túi ni lông, thêm nửa muỗng baking soda, giữ miệng túi hờ. Túi phồng nhanh hay chậm so với túi khí?', 'Put a spoon of vinegar in a plastic bag, add half a spoon of baking soda and hold the top loosely. Does it swell faster or slower than an airbag?')
      },
      review: {
        cards: [
          { id: 'c11tk-r1', front: q('Khí trong túi khí là gì?', 'What gas fills an airbag?'), back: q('Chủ yếu là nitrogen.', 'Mostly nitrogen.') },
          { id: 'c11tk-r2', front: q('Khí đó sinh ra từ đâu?', 'Where does that gas come from?'), back: q('Từ viên chất rắn bị phân huỷ.', 'From solid pellets breaking down.') },
          { id: 'c11tk-r3', front: q('Vì sao túi có lỗ thoát khí?', 'Why does the bag have vents?'), back: q('Để xẹp dần, đầu dừng êm hơn.', 'To sag slowly and stop the head gently.') },
          { id: 'c11tk-r4', front: q('Có túi khí có cần cài dây không?', 'Do you need a belt with an airbag?'), back: q('Có, luôn luôn cần.', 'Yes, always.') },
          { id: 'c11tk-r5', front: q('Trẻ nhỏ nên ngồi đâu trên xe?', 'Where should small children sit?'), back: q('Ghế sau, trong ghế trẻ em.', 'In the back, in a child seat.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
