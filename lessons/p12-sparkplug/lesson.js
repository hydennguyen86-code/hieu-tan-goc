/* Lesson: p12-sparkplug — Cuộn đánh lửa và bugi: từ trường tích năng lượng, ngắt nhanh, cảm ứng điện từ, tia lửa (Vật lí 12, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-sparkplug/spark-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', CU = '#b45309', VI = '#7c3aed', SM = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bolt(x, y, c) { return path('M' + (x + 4) + ',' + (y - 12) + ' L' + (x - 5) + ',' + (y + 1) + ' H' + (x + 5) + ' L' + (x - 4) + ',' + (y + 12), c || VI, 4); }
  function plug(x, y) { return rect(x - 9, y - 50, 18, 30, WH, 4) + rect(x - 14, y - 20, 28, 14, SM, 2) + path('M' + x + ',' + (y - 6) + ' V' + (y + 6) + ' M' + (x + 12) + ',' + (y - 6) + ' V' + (y + 28) + ' H' + (x - 4), INK, 5); }
  function wind(x, y, n, dx, h, c, k) { var d = '', i; for (i = 0; i < n; i++) d += 'M' + (x + i * dx) + ',' + (y - h) + ' V' + (y + h) + ' '; return path(d, c, k); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(plug(104, 72) + bolt(104, 90, VI) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figGap = mid(plug(104, 68) + path('M70,72 V96 M64,78 L70,71 L76,78 M64,90 L70,97 L76,90', RD, 4));
  var figPrimary = mid(rect(54, 54, 100, 16, SM, 2) + wind(76, 62, 5, 14, 22, CU, 6) + path('M66,24 Q104,4 142,24', BL, 4) + path('M66,100 Q104,120 142,100', BL, 4));
  var figTwo = mid(rect(54, 54, 100, 16, SM, 2) + wind(66, 62, 3, 10, 24, CU, 6) + wind(106, 62, 9, 5, 24, RD, 2));

  /* learning part 2 */
  var figCut = mid(path('M54,88 H78 M126,88 H154', INK, 6) + ball(82, 88, 5, WH) + ball(126, 88, 5, WH) + path('M85,84 L112,56', INK, 6) + path('M66,28 Q104,8 142,28', '#93c5fd', 4) + path('M126,50 L146,70 M146,50 L126,70', RD, 4));
  var figInduce = mid(path('M58,20 V102 H156', INK, 4) + path('M64,46 H98 L104,96 H150', BL, 5) + path('M124,82 V36 M114,48 L124,34 L134,48', RD, 5));
  var figSpark = mid(rect(62, 18, 26, 34, SM, 2) + rect(62, 78, 26, 30, SM, 2) + bolt(75, 65, VI) + ball(124, 48, 8, '#ddd6fe') + ball(142, 66, 8, '#ddd6fe') + ball(122, 82, 8, '#ddd6fe'));

  /* learning part 3 */
  var figEngine = mid(path('M70,18 V108 M138,18 V108 M70,18 H138', INK, 5) + rect(74, 70, 60, 20, SM, 2) + path('M104,92 V108', INK, 7) + bolt(104, 38, VI) + path('M84,52 V62 M124,52 V62', OR, 5));
  var figNone = mid(rect(58, 46, 60, 38, '#86efac', 6) + rect(118, 56, 8, 18, INK, 1) + path('M92,50 L80,67 H96 L84,80', INK, 4) + path('M136,90 L144,98 L156,80', GN, 5));

  /* questions */
  var figC1 = card(rect(60, 72, 36, 26, '#86efac', 3) + path('M96,85 H112 V40 H128', INK, 4) + rect(122, 30, 32, 14, SM, 2) + wind(128, 37, 4, 7, 12, CU, 4) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(60, 48, 36, 30, '#86efac', 3) + path('M104,63 H122 M114,54 L123,63 L114,72', DG, 4) + bolt(142, 63, VI) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(54, 54, 100, 16, SM, 2) + wind(66, 62, 3, 10, 24, CU, 6) + wind(116, 62, 7, 5, 24, RD, 2) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(54, 54, 100, 16, '#d6a76a', 2) + wind(76, 62, 5, 14, 22, CU, 6) + sep(172) + ques(286, 84), 126);
  var figP3 = card(plug(104, 66) + sep(172) + ques(286, 84), 126);
  var figP4 = card(wind(66, 62, 3, 11, 26, CU, 6) + wind(112, 62, 8, 5, 26, RD, 2) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(104, 62, 34, WH) + path('M104,62 L124,44', RD, 5) + path('M76,62 H82 M126,62 H132 M104,34 V40', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(64, 60, 40, 40, RD, 5) + path('M74,58 V48 H94 V58', INK, 4) + '<ellipse cx="86" cy="108" rx="26" ry="5" fill="' + YL + '"/>' + rect(124, 40, 28, 40, WH, 4) + rect(133, 50, 10, 20, SM, 2) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(58, 40, 94, 46, YL, 8) + rect(66, 48, 20, 16, '#bae6fd', 2) + rect(94, 48, 20, 16, '#bae6fd', 2) + rect(122, 48, 20, 16, '#bae6fd', 2) + ball(78, 92, 9, DG) + ball(132, 92, 9, DG) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(60, 34, 60, 66, '#fecaca', 4) + plug(90, 74) + sep(172) + ques(286, 84), 126);
  var figSummary = figSpark;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-sparkplug',
    version: 1,
    minutes: 45,
    summary: q('Dòng 12 V tạo từ trường trong lõi sắt. Ngắt dòng thật nhanh, từ trường sụp, cuộn nhiều vòng sinh ra mấy chục ngàn vôn, đủ phóng tia lửa qua bugi.', 'A 12 V current builds a field in an iron core. Cut it fast, the field collapses, and a coil of many turns makes tens of thousands of volts.'),
    terms: [q('bugi', 'spark plug'), q('cuộn đánh lửa', 'ignition coil'), q('từ thông', 'magnetic flux'), q('suất điện động cảm ứng', 'induced emf')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'MaxAuto', verified: '2026-12-27', title: q('Bugi tạo ra tia lửa điện thế nào?', 'How a spark plug makes its spark (Vietnamese)'), url: 'https://www.youtube.com/watch?v=XbkeQTb2VcA' },
      { kind: 'video', lang: 'en', source: 'National MagLab', verified: '2026-12-27', title: q('Cuộn đánh lửa hoạt động ra sao? (tiếng Anh)', 'How ignition coils work'), url: 'https://www.youtube.com/watch?v=lWyn_eV-DzM' }
    ],
    steps: {
      hook: {
        scenario: q('Xe của ba chết máy, dắt vô tiệm. Chú thợ tháo bugi ra coi, rồi nhờ ba đề máy thử. Tách, tách, tách! Tia lửa tím nhảy qua khe hở. Nam ngó cái ắc quy nhỏ xíu, chữ in rõ ràng: 12 V. Còn chú thợ nói phải mấy ngàn vôn mới nhảy được như vậy.', 'Dad’s motorbike has died, so they push it to a repair shop. The mechanic takes out the spark plug and has Dad press the starter. Snap, snap, snap! Violet sparks jump the gap. Nam looks at the tiny battery, clearly marked 12 V. Yet it takes thousands of volts to do that, says the mechanic.'),
        prompt: q('Mấy ngàn vôn đó ở đâu ra?', 'Where do those thousands of volts come from?'),
        figure: { svg: figHook, alt: q('Bugi có tia lửa tím ở khe hở.', 'A spark plug with a violet spark in its gap.') },
        options: [
          { text: q('Ắc quy có ngăn giấu điện mạnh', 'The battery hides a stronger cell') },
          { text: q('Xăng sinh ra điện', 'The petrol makes electricity') },
          { text: q('Ngắt dòng thật nhanh trong cuộn dây', 'Current cut very fast in a coil') }
        ],
        answer: 2,
        reveal: q('Ngắt dòng thật nhanh trong cuộn dây. Trên xe có một cuộn dây quấn quanh lõi sắt. Dòng điện yếu từ ắc quy chạy vào, tích năng lượng dưới dạng từ trường. Rồi mạch cắt phụp một cái. Từ trường sụp đổ, và cuộn dây bật ra điện áp khổng lồ.', 'Current cut very fast in a coil. The bike carries a coil wound on an iron core. A weak battery current flows in and stores energy as a magnetic field. Then a circuit snaps it off. The field collapses and the coil kicks out a huge voltage.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-sparkplug/spark-lab',
        tasks: [
          { id: 'p12sk-t1', auto: true, text: q('Mở Vôn cao hay thấp. Đoán đúng ngay lần đầu ở 4 câu.', 'Open More volts or fewer. Get 4 cases right on the first guess.') },
          { id: 'p12sk-t2', auto: true, text: q('Mở An toàn bên chiếc xe. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Safe around the motorbike. Get 4 cases right on the first guess.') },
          { id: 'p12sk-t3', auto: false, text: q('Vào phòng tối, cởi áo len hoặc áo khoác nỉ thật nhanh. Có nghe tách tách, thấy đốm sáng không? Đó cũng là tia lửa qua không khí. Rồi đánh dấu.', 'In a dark room, pull off a woolly or fleece top quickly. Any crackles or flashes? Those are sparks through air too. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nạp vào từ trường', 'Loading up a field'), items: [
              { svg: figGap, alt: q('Bugi, mũi tên đỏ chỉ khe hở.', 'A spark plug with a red arrow at the gap.'), text: q('Đầu bugi có **khe hở** chừng 1 mm. Không khí **cách điện**, phải có **hàng ngàn vôn** mới phóng qua được.', 'The plug tip has a **gap** of about 1 mm. Air **insulates**, so it takes **thousands of volts** to cross.') },
              { svg: figPrimary, alt: q('Cuộn dây to quanh lõi, đường cong xanh bao ngoài.', 'A thick coil round a core with blue curves outside.'), text: q('Dòng 12 V chạy vào **cuộn sơ cấp**, chừng vài trăm vòng dây to. Lõi thành **nam châm điện**, chứa năng lượng.', 'A 12 V current enters the **primary coil**, a few hundred thick turns. The core becomes an **electromagnet** holding energy.') },
              { svg: figTwo, alt: q('Cuộn dây to và cuộn dây mảnh trên cùng lõi.', 'A thick coil and a thin coil on one core.'), text: q('Quấn chung lõi đó là **cuộn thứ cấp**: dây rất mảnh, **hàng chục ngàn vòng**.', 'On the same core sits the **secondary coil**: very thin wire, **tens of thousands of turns**.') }
          ] },
          { type: 'check', question: mc('p12sk-c1', 'predict',
            q('Nối cuộn dây thẳng vào ắc quy cho dòng điện chạy đều mãi. Bugi có nhảy tia lửa liên tục không?', 'Wire the coil straight to a battery so a steady current flows for good. Will the plug keep sparking?'),
            [
              [q('Có, tia rất to', 'Yes, big sparks'), q('Từ trường đứng yên thì cuộn thứ hai cảm thấy gì?', 'What does the second coil feel if the field stands still?')],
              [q('Không có tia nào', 'No sparks at all'), q('Từ trường không đổi thì cuộn thứ hai không sinh ra điện áp.', 'A field that never changes gives the second coil no voltage.'), true],
              [q('Có, nhưng tia nhỏ', 'Yes, but small ones'), q('Cảm ứng cần từ trường có hay cần từ trường đổi?', 'Does induction need a field, or a changing one?')],
              [q('Có, bugi sẽ nhấp nháy theo điệu nhạc đang mở ở tiệm sửa xe kế bên', 'Yes, it will blink in time to the music from the repair shop next door'), q('Bugi có tai nghe nhạc không?', 'Has a spark plug got ears?')]
            ],
            q('Để dòng chạy hoài như vậy cuộn dây còn nóng lên và cháy.', 'Left on like that, the coil just heats up and burns out.'),
            { svg: figC1, alt: q('Ắc quy nối vào một cuộn dây.', 'A battery wired to a coil.') }) },
          { type: 'chain', title: q('Ngắt!', 'Cut!'), items: [
              { svg: figCut, alt: q('Công tắc mở ra, đường từ trường mờ đi.', 'A switch opening while the field fades.'), text: q('Đúng lúc cần, mạch điện tử **ngắt dòng**. Từ trường trong lõi **sụp xuống** gần như tức thì.', 'At the right moment, electronics **cut the current**. The field in the core **collapses** almost at once.') },
              { svg: figInduce, alt: q('Đường xanh rơi thẳng xuống, mũi tên đỏ đi lên.', 'A blue line dropping steeply and a red arrow rising.'), text: q('Định luật Faraday: **từ thông đổi càng nhanh**, suất điện động **càng lớn**. Nhân thêm với số vòng dây.', 'Faraday’s law: the **faster the flux changes**, the **larger the emf**. Then multiply by the number of turns.') },
              { svg: figSpark, alt: q('Tia lửa giữa hai đầu kim loại.', 'A spark between two metal tips.'), text: q('Cuộn thứ cấp vọt lên **15 000 – 40 000 V**. Không khí trong khe bị **ion hoá**, **tia lửa** nhảy qua.', 'The secondary shoots up to **15,000 – 40,000 V**. Air in the gap is **ionised** and a **spark** jumps.') }
          ] },
          { type: 'check', question: mc('p12sk-c2', 'explain',
            q('Bạn reo lên: “Ắc quy yếu xìu mà ra mấy chục ngàn vôn! Vậy là cuộn dây đẻ ra năng lượng!” Thật ra thì sao?', 'A friend cheers, “A weak battery gives tens of thousands of volts! The coil must create energy!” What is really going on?'),
            [
              [q('Đúng vậy, năng lượng tự sinh ra', 'Quite so, energy appears from nothing'), q('Nếu vậy cần gì sạc ắc quy?', 'Then why would batteries need charging?')],
              [q('Năng lượng lấy từ xăng', 'The energy comes from petrol'), q('Lúc tia lửa chưa nhảy thì xăng cháy chưa?', 'Has the petrol burned before the spark?')],
              [q('Vôn cao nhưng dòng rất nhỏ và rất ngắn; năng lượng vẫn từ ắc quy', 'High volts but a tiny, brief current; the energy still comes from the battery'), q('Được cái này thì giảm cái kia, tổng không tăng.', 'Gain one, lose the other; the total never grows.'), true],
              [q('Cuộn dây đi vay năng lượng của hàng xóm, hẹn cuối tháng lãnh lương rồi trả', 'The coil borrows energy from the neighbours and promises to pay it back on payday'), q('Cuộn dây có lương không?', 'Does a coil get paid?')]
            ],
            q('Cuộn dây giống cái ná: kéo từ từ, thả ra một cái rất nhanh.', 'The coil is like a slingshot: pull slowly, release in a flash.'),
            { svg: figC2, alt: q('Ắc quy, mũi tên và tia lửa.', 'A battery, an arrow and a spark.') }) },
          { type: 'chain', title: q('Tia lửa làm việc gì', 'What the spark is for'), items: [
              { svg: figEngine, alt: q('Tia lửa trong xi lanh, pít tông bên dưới.', 'A spark in a cylinder above a piston.'), text: q('Tia lửa **mồi cháy** hỗn hợp xăng và không khí. Khí nóng nở ra, **đẩy pít tông** đi xuống.', 'The spark **lights** the mix of petrol and air. Hot gas expands and **drives the piston** down.') },
              { svg: figNone, alt: q('Cục pin có tia chớp và dấu tích.', 'A battery with a bolt and a tick.'), text: q('**Xe điện** không cần bugi. Máy **diesel** cũng không: nó nén không khí nóng tới mức dầu **tự cháy**.', '**Electric bikes** need no plugs. Nor do **diesels**: they squeeze air so hot that the fuel **lights itself**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi như từ trường sụp hết trong một nhịp. Mạch thật còn dao động, hao nhiệt và có loại dùng tụ điện.', 'We let the field collapse in one step. Real circuits ring, lose heat, and some types use a capacitor.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: từ trường có đang đổi không, và đổi nhanh cỡ nào?', 'Ask: is the field changing, and how fast?') },
        keyPoints: [
          { svg: figPrimary, alt: q('Dòng yếu nạp năng lượng vào từ trường.', 'A weak current loads energy into a field.'), text: q('Lõi sắt gom từ trường lại.', 'The iron core gathers the field.') },
          { svg: figInduce, alt: q('Ngắt càng nhanh, điện áp càng cao.', 'The faster the cut, the higher the voltage.'), text: q('Nhiều vòng dây thì càng cao nữa.', 'More turns push it higher still.') },
          { svg: figEngine, alt: q('Tia lửa chỉ mồi, xăng mới đẩy.', 'The spark lights; petrol pushes.'), text: q('Hơi xăng rất kị tia lửa.', 'Keep sparks away from petrol vapour.') }
        ],
        links: [
          { lesson: 'p12-induction', note: q('Con đã biết từ thông đổi thì cuộn dây có suất điện động. Bugi dùng đúng điều đó, chỉ là đổi thật nhanh với thật nhiều vòng.', 'You know a changing flux gives a coil an emf. A spark plug uses just that, with a very fast change and very many turns.') }
        ]
      },
      practice: {
        questions: [
          mc('p12sk-p1', 'find-error',
            q('Bạn nói: “Điện từ cuộn to chạy thẳng qua cuộn nhỏ rồi mạnh lên.” Nhầm ở đâu?', 'A friend says, “Electricity runs straight from the thick coil into the thin one and gets stronger.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Hai cuộn có cần nối dây với nhau mới hoạt động không?', 'Must the two coils be wired together to work?')],
              [q('Phải nói là chạy từ cuộn nhỏ qua cuộn to', 'It should say from thin to thick'), q('Đổi chiều thì có hết nhầm không?', 'Does swapping the order fix it?')],
              [q('Phải nói là có người đạp xe chở điện qua', 'It should say someone cycles the electricity across'), q('Người đó ngồi ở đâu trong cuộn dây?', 'Where would they sit inside the coil?')],
              [q('Năng lượng qua nhờ từ trường chung trong lõi sắt, không nhờ dòng điện chạy sang', 'Energy crosses by the shared magnetic field in the core, not by current flowing over'), q('Máy biến áp cũng chuyền năng lượng kiểu này.', 'A transformer passes energy the same way.'), true]
            ],
            q('Sạc không dây cũng vậy: giữa đế và điện thoại chỉ có từ trường.', 'Wireless charging too: between pad and phone there is just a field.'),
            { svg: figP1, alt: q('Hai cuộn dây trên một lõi.', 'Two coils on one core.') }),
          mc('p12sk-p2', 'what-if',
            q('Giả sử thay cái lõi sắt bằng khúc gỗ y hệt, còn mọi thứ giữ nguyên. Tia lửa sẽ ra sao?', 'Suppose the iron core is replaced by an identical piece of wood, all else unchanged. What happens to the spark?'),
            [
              [q('Mạnh hơn, vì gỗ nhẹ', 'Stronger, as wood is light'), q('Nam châm có hút gỗ không?', 'Does a magnet attract wood?')],
              [q('Không đổi', 'No change'), q('Lõi có góp phần vào từ trường không?', 'Does the core add to the field?')],
              [q('Yếu hẳn hoặc không nhảy nổi', 'Far weaker, or none at all'), q('Gỗ không gom được từ trường, nên lúc ngắt chẳng còn bao nhiêu để sụp.', 'Wood gathers no field, so little is left to collapse.'), true],
              [q('Gỗ nảy mầm, mọc lá, rồi đậu ra mấy cái bugi con treo lủng lẳng', 'The wood sprouts leaves and grows a crop of baby spark plugs dangling from its twigs'), q('Bugi có mọc trên cây không?', 'Do spark plugs grow on trees?')]
            ],
            q('Sắt làm từ trường mạnh lên cả trăm tới ngàn lần.', 'Iron can boost the field by hundreds to thousands of times.'),
            { svg: figP2, alt: q('Cuộn dây quấn quanh khúc gỗ.', 'A coil wound round a piece of wood.') }),
          mc('p12sk-p3', 'explain',
            q('Bugi xài lâu, hai đầu kim loại bị mòn, khe hở rộng ra. Xe khó nổ, chạy hay giật cục. Vì sao?', 'An old plug has worn tips and a wider gap. The bike is hard to start and jerks along. Why?'),
            [
              [q('Bugi mòn nên nhẹ, xe mất cân bằng', 'A worn plug is lighter, so the bike is off balance'), q('Một chút kim loại mòn nặng bao nhiêu?', 'How heavy is a speck of worn metal?')],
              [q('Khe rộng cần điện áp cao hơn, có lúc cuộn dây không với tới', 'A wider gap needs more volts, and at times the coil cannot reach them'), q('Lúc đó tia lửa hụt, xăng không cháy.', 'Then the spark fails and the petrol does not burn.'), true],
              [q('Khe rộng làm xăng chảy ra ngoài', 'Petrol leaks out of the gap'), q('Khe đó nằm trong hay ngoài xi lanh?', 'Is that gap inside or outside the cylinder?')],
              [q('Tia lửa quá mạnh', 'The spark is too strong'), q('Quãng nhảy xa hơn thì dễ hay khó hơn?', 'Is a longer jump easier or harder?')]
            ],
            q('Vì vậy thợ kiểm bugi theo lịch. Con không tự tháo khi máy còn nóng.', 'So mechanics check plugs on schedule. Never unscrew one yourself while the engine is hot.'),
            { svg: figP3, alt: q('Bugi có khe hở ở đầu dưới.', 'A spark plug with a gap at its tip.') }),
          {
            id: 'p12sk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lúc ngắt dòng, cuộn 200 vòng có 300 V ở hai đầu. Cuộn kia quấn chung lõi, có 16 000 vòng. Điện áp của nó là bao nhiêu kilôvôn?', 'At the break, a coil of 200 turns has 300 V across it. The other coil on the same core has 16,000 turns. What is its voltage in kilovolts?'),
            figure: { svg: figP4, alt: q('Hai cuộn dây ít vòng và nhiều vòng.', 'Two coils, few turns and many turns.') },
            answer: 24, tolerance: 0, unit: q('kV', 'kV'),
            commonErrors: [
              { value: 24000, feedback: q('Con ra vôn rồi. Đề hỏi đơn vị nào?', 'That is in volts. Which unit is asked for?') },
              { value: 80, feedback: q('Đó là số lần gấp lên của vòng dây. Còn nhân với điện áp nữa.', 'That is how many times more turns. Now multiply by the voltage.') }
            ],
            wrongFeedback: q('Tìm coi số vòng gấp mấy lần.', 'Find how many times more turns there are.'),
            hint: q('Nhân số lần đó với điện áp cuộn đầu, rồi đổi ra kilôvôn.', 'Multiply by the first coil’s voltage, then change to kilovolts.'),
            explain: q('Thật ra còn hao hụt, nên con số đo được thấp hơn một chút.', 'Real coils lose some, so the measured value is a little lower.')
          },
          {
            id: 'p12sk-p5', type: 'order', kind: 'predict',
            prompt: q('Một lần đánh lửa. Xếp thứ tự.', 'One spark, step by step. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Dòng điện chạy vào cuộn dây to', 'Current flows into the thick coil') },
              { text: q('Từ trường trong lõi lớn dần', 'The field in the core builds up') },
              { text: q('Mạch điện tử ngắt dòng', 'The electronics cut the current') },
              { text: q('Tia lửa nhảy qua khe bugi', 'A spark jumps the plug gap') }
            ],
            wrongFeedback: q('Chưa có từ trường thì ngắt có ra gì không?', 'Would a break do anything before there is a field?'),
            hint: q('Dòng chạy, từ trường, ngắt, tia lửa.', 'Current, field, break, spark.'),
            explain: q('Tất cả xong trong vài phần ngàn giây.', 'All over within a few thousandths of a second.')
          },
          mc('p12sk-p6', 'compute',
            q('Ở động cơ bốn kì, trục quay hai vòng thì bugi mới nhảy một lần. Trục quay 4 500 vòng mỗi phút. Mỗi giây có bao nhiêu tia lửa?', 'In a four-stroke engine the plug sparks once every two turns. The shaft makes 4,500 turns a minute. How many sparks is that each second?'),
            [
              [q('37,5', '37.5'), q('Đổi ra số vòng mỗi giây, rồi chia đôi.', 'Find the turns per second, then halve.'), true],
              [q('75', '75'), q('Đó là số vòng mỗi giây. Hai vòng mới có một tia.', 'Those are turns per second. It takes two for a spark.')],
              [q('2 250', '2,250'), q('Đó là số tia mỗi phút.', 'That is sparks per minute.')],
              [q('150', '150'), q('Con nhân hai thay vì chia hai.', 'You doubled where you should halve.')]
            ],
            q('Tai mình không nghe riêng từng tiếng được, nên máy nổ thành tiếng rền.', 'Ears cannot pick out each pop, so an engine sounds like a steady roar.'),
            { svg: figP6, alt: q('Đồng hồ đo vòng quay.', 'A rev counter.') })
        ]
      },
      apply: {
        intro: q('Nhà kho nồng mùi xăng, chuyến xe buýt thắng gấp, và cái bugi “thần kì”.', 'A shed that reeks of petrol, a bus that brakes hard and a “miracle” plug.'),
        questions: [
          mc('p12sk-a1', 'real-world',
            q('Nhà kho nồng nặc mùi xăng vì can bị rò. Trời tối, bạn con định bật đèn và quạt cho bay mùi. Con làm gì?', 'The shed reeks of petrol from a leaking can. It is dark, and your friend reaches for the light and fan switches. What do you do?'),
            [
              [q('Cản bạn, không bật tắt gì hết; cả hai ra ngoài và gọi người lớn', 'Stop them, touch no switch, both go outside and call an adult'), q('Công tắc cũng có thể nhảy tia lửa nhỏ, đủ đốt hơi xăng.', 'A switch can make a tiny spark, enough to light petrol vapour.'), true],
              [q('Bật quạt thôi, đừng bật đèn', 'Just the fan, not the light'), q('Quạt có công tắc và động cơ không?', 'Has a fan got a switch and a motor?')],
              [q('Bật đèn điện thoại, vào tìm can', 'Use a phone torch and go in to find the can'), q('Hít hơi xăng có hại không?', 'Is breathing petrol fumes harmful?')],
              [q('Đốt nến thơm loại to cho át mùi xăng, rồi rủ thêm mấy bạn tới kể chuyện ma', 'Light a big scented candle to hide the smell and invite friends over for ghost stories'), q('Nến có lửa không?', 'Has a candle got a flame?')]
            ],
            q('Người lớn mở cửa cho thoáng từ bên ngoài. Có cháy thì chạy ra xa rồi gọi 114.', 'Adults can open doors from outside to air it. If fire starts, get far away and call 114.'),
            { svg: figA1, alt: q('Can xăng rò cạnh công tắc.', 'A leaking petrol can by a switch.') }),
          mc('p12sk-a2', 'connect',
            q('Xe buýt đang chạy, bác tài giảm tốc từ từ thì ai cũng đứng vững. Thắng gấp một cái, cả xe chúi nhủi. Giống điều gì trong bài?', 'A bus slows gently and all stand steady. The driver slams the brakes and everyone lurches. What in the lesson is this like?'),
            [
              [q('Khe bugi mòn rộng ra', 'The plug gap wearing wider'), q('Trên xe buýt có cái gì mòn không?', 'Is anything on the bus worn?')],
              [q('Cuộn thứ hai có nhiều vòng dây', 'The second coil having many turns'), q('Số người trên xe có đổi không?', 'Does the number of riders change?')],
              [q('Không khí không dẫn điện', 'Air not conducting'), q('Ở đây có gì bị chặn lại không?', 'Is anything being blocked here?')],
              [q('Dòng điện tắt trong chớp mắt thì cú “giật” điện áp mới lớn', 'The current must vanish in a blink for a big voltage kick'), q('Cùng một thay đổi, càng gấp thì tác động càng mạnh.', 'Same change, but the quicker, the stronger the effect.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: trên xe là quán tính của người, trong cuộn dây là từ trường thay đổi.', 'The picture breaks at one point: on the bus it is people’s inertia; in the coil, a changing field.'),
            { svg: figA2, alt: q('Chiếc xe buýt.', 'A bus.') }),
          {
            id: 'p12sk-a3', type: 'open', kind: 'explain',
            prompt: q('Anh Tí khoe tờ quảng cáo: “Bugi thần kì, gắn vô giảm nửa tiền xăng!” Anh tính mua liền. Con nói gì?', 'Cousin Ti shows off an advert: “Miracle spark plug, halves your petrol bill!” He wants to buy it now. What do you say?'),
            figure: { svg: figA3, alt: q('Tờ quảng cáo có hình bugi.', 'An advert with a spark plug.') },
            points: [
              q('Bugi chỉ mồi lửa; sức đẩy xe là từ xăng cháy.', 'A plug just lights the fire; the push comes from burning petrol.'),
              q('Bugi còn tốt thì xăng đã cháy gần hết, khó tiết kiệm thêm nhiều.', 'With a good plug nearly all the petrol burns, so there is little to gain.'),
              q('Hỏi bằng chứng, xem sổ tay xe và hỏi thợ.', 'Ask for proof, check the manual and ask a mechanic.')
            ],
            model: q('Con nói: “Khoan mua anh ơi. Bugi giống cây quẹt mồi bếp thôi, nấu cơm là nhờ gas. Bugi anh còn tốt thì xăng đã cháy gần hết rồi, đâu ra một nửa nữa mà bớt? Anh coi sổ tay xe ghi loại nào, rồi hỏi thợ. Muốn đỡ xăng thì bơm bánh đủ hơi, chạy đều tay.”', 'I say, “Wait before you buy. A plug is like the match for a stove; the gas does the cooking. If yours works, nearly all the petrol burns already, so where would half come from? Check which type the manual lists and ask a mechanic. To save petrol, keep the tyres pumped and ride smoothly.”'),
            explain: q('Quảng cáo càng thần kì thì càng cần hỏi: năng lượng đó ở đâu ra?', 'The more miraculous the advert, the more you should ask where the energy comes from.')
          }
        ],
        mission: q('Cầm một đầu sợi dây nhảy dài. Rung thật chậm rồi giật thật nhanh một cái. Lần nào đầu kia hất lên mạnh hơn? Tay con đi cùng một quãng, chỉ khác tốc độ.', 'Hold one end of a long skipping rope. Move it slowly, then flick it fast. Which makes the far end leap more? Your hand moves the same distance, just at a different speed.')
      },
      review: {
        cards: [
          { id: 'p12sk-r1', front: q('Bugi cần khoảng bao nhiêu vôn?', 'Roughly what voltage does a plug need?'), back: q('Hàng ngàn tới mấy chục ngàn vôn.', 'Thousands to tens of thousands of volts.') },
          { id: 'p12sk-r2', front: q('Năng lượng chờ ở đâu trước khi ngắt dòng?', 'Where does the energy wait before the cut?'), back: q('Trong từ trường của lõi sắt.', 'In the magnetic field of the iron core.') },
          { id: 'p12sk-r3', front: q('Vì sao phải ngắt thật nhanh?', 'Why must the cut be so fast?'), back: q('Từ thông đổi nhanh thì suất điện động lớn.', 'A fast flux change gives a large emf.') },
          { id: 'p12sk-r4', front: q('Cuộn đánh lửa có tạo thêm năng lượng không?', 'Does the coil create energy?'), back: q('Không, vôn tăng thì dòng giảm.', 'No, as volts rise, current falls.') },
          { id: 'p12sk-r5', front: q('Ngửi thấy mùi xăng nồng thì làm gì?', 'What if you smell strong petrol fumes?'), back: q('Không bật tắt điện, ra ngoài, gọi người lớn.', 'Touch no switches, go outside, call an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
