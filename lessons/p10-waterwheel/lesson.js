/* Lesson: p10-waterwheel — Cọn nước: động năng dòng chảy, công suất, thế năng, hiệu suất (Vật lí 10, công và năng lượng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-waterwheel/wheel-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#b45309', TN = '#fcd34d', WT = '#60a5fa';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function wheel(x, y, r) { var d = r * 0.7; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + BR + '" stroke-width="5"/>' + path('M' + (x - r) + ',' + y + ' H' + (x + r) + ' M' + x + ',' + (y - r) + ' V' + (y + r) + ' M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), BR, 3) + ball(x, y, 5, TN); }
  function water(a, b, y) { var s = '', x; for (x = a; x + 20 <= b; x += 20) s += 'M' + x + ',' + y + ' Q' + (x + 5) + ',' + (y - 6) + ' ' + (x + 10) + ',' + y + ' Q' + (x + 15) + ',' + (y + 6) + ' ' + (x + 20) + ',' + y + ' '; return path(s, WT, 5); }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 11) + ' Q' + (x + 11) + ',' + (y + 4) + ' ' + x + ',' + (y + 8) + ' Q' + (x - 11) + ',' + (y + 4) + ' ' + x + ',' + (y - 11) + ' Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(wheel(100, 60, 38) + water(54, 154, 106) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figPush = mid(rect(126, 28, 12, 70, TN, 2) + path('M58,48 H112 M104,40 L114,48 L104,56', BL, 5) + path('M58,78 H112 M104,70 L114,78 L104,86', BL, 5));
  var figTurn = mid(wheel(104, 58, 34) + path('M62,34 Q74,14 96,12 M87,6 L97,12 L89,20', GN, 4) + water(54, 154, 106));
  var figCube = mid(rect(66, 86, 26, 13, WT, 2) + rect(122, 16, 26, 83, WT, 2) + path('M54,104 H156', INK, 4));

  /* learning part 2 */
  var figFill = mid('<path d="M76,44 L136,64 L130,84 L70,64 Z" fill="' + TN + '" stroke="' + INK + '" stroke-width="3"/>' + water(54, 154, 102));
  var figLift = mid(rect(60, 84, 44, 16, WT, 3) + path('M82,74 V34 M74,43 L82,32 L90,43', GN, 5) + rect(60, 10, 44, 14, WT, 3) + path('M134,14 V100 M126,14 H142 M126,100 H142', DG, 4));
  var figPour = mid('<path d="M58,28 L104,48 L98,66 L52,46 Z" fill="' + TN + '" stroke="' + INK + '" stroke-width="3"/>' + path('M110,62 Q120,68 120,84', WT, 6) + path('M88,92 V104 H156 V92', BR, 5));

  /* learning part 3 */
  var figShare = mid([58, 76, 94, 112].map(function (x) { return drop(x, 74); }).join('') + drop(146, 26) + path('M54,98 H122', DG, 4) + path('M132,48 H158', DG, 4));
  var figMend = mid(path('M66,22 V102 M66,48 H76 M66,76 H76', GN, 8) + path('M104,96 L138,40', BR, 8) + '<path d="M126,30 L152,46 L146,56 L120,40 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>');

  /* questions */
  var figC1 = card(wheel(74, 80, 18) + wheel(126, 62, 36) + path('M52,108 H164', DG, 4) + sep(172) + ques(286, 84), 126);
  var figC2 = card(wheel(104, 52, 32) + water(54, 154, 102) + sep(172) + ques(286, 84), 126);
  var figP1 = card(wheel(104, 62, 42) + sep(172) + ques(286, 84), 126);
  var figP2 = card('<circle cx="104" cy="62" r="28" fill="none" stroke="' + BR + '" stroke-width="5"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var a = i * Math.PI / 5; return ball(Math.round(104 + 42 * Math.cos(a)), Math.round(62 + 42 * Math.sin(a)), 7, TN); }).join('') + sep(172) + ques(286, 84), 126);
  var figP3 = card(wheel(112, 72, 30) + path('M54,30 H104', WT, 7) + path('M150,48 Q160,72 150,96', WT, 6) + sep(172) + ques(286, 84), 126);
  var figP4 = card([62, 88, 114, 140].map(function (x) { return rect(x - 8, 34, 16, 60, TN, 4); }).join('') + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(water(54, 94, 100) + path('M108,104 V34 H158', GN, 6) + drop(132, 20) + sep(172) + ques(286, 84), 126);
  var figA1 = card(water(54, 94, 100) + path('M100,106 V48 H160', BR, 6) + path('M120,40 V26 M134,40 V22 M148,40 V26', GN, 5) + sep(172) + ques(286, 84), 126);
  var figA2 = card([62, 82, 102].map(function (x) { return ball(x, 84, 8, YL); }).join('') + rect(116, 26, 40, 26, WH, 3) + path('M124,39 H148', RD, 4) + sep(172) + ques(286, 84), 126);
  var figA3 = card(wheel(80, 62, 26) + rect(122, 50, 34, 34, '#94a3b8', 4) + path('M139,50 V32 H156', DG, 6) + sep(172) + ques(286, 84), 126);
  var figSummary = figTurn;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-waterwheel',
    version: 1,
    minutes: 45,
    summary: q('Dòng suối trao động năng cho cánh cọn. Cọn đổi nó thành thế năng của nước trong ống tre. Đưa càng cao thì càng ít nước, vì năng lượng có hạn.', 'A stream gives kinetic energy to the paddles. The wheel turns it into potential energy of water in bamboo tubes. Higher means less water.'),
    terms: [q('động năng', 'kinetic energy'), q('thế năng', 'potential energy'), q('công suất', 'power'), q('hiệu suất', 'efficiency')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Trí Khôn Nhân Loại', verified: '2026-12-27', title: q('Không cần điện, đưa nước suối lên ruộng cao', 'Lifting stream water without power (Vietnamese)'), url: 'https://www.youtube.com/watch?v=zLnMV4As1lE' },
      { kind: 'video', lang: 'en', source: 'One Mechanism', verified: '2026-12-27', title: q('Cọn nước đưa nước sông lên máng (tiếng Anh)', 'How a noria water wheel lifts river water into a channel'), url: 'https://www.youtube.com/watch?v=DYfFEF4I9OQ' }
    ],
    steps: {
      hook: {
        scenario: q('Lan ngủ lại một bản trên núi. Suốt đêm có tiếng cót két, cót két ngoài suối. Sáng ra, Lan thấy một bánh xe tre cao hơn mái nhà. Suối ở tận dưới kia, vậy mà nước cứ đều đều chảy vào thửa ruộng trên cao. Không dây điện, không máy nổ, cũng chẳng có ai đứng đó.', 'Lan stays the night in a hill village. All night something creaks down by the stream. In the morning she sees a bamboo wheel taller than the house. The stream is far below, yet water keeps trickling into the field up above. No wires, no engine, and nobody there.'),
        prompt: q('Cái gì đưa nước lên cao suốt đêm?', 'What lifted the water all night?'),
        figure: { svg: figHook, alt: q('Cọn nước trên dòng suối.', 'A waterwheel on a stream.') },
        options: [
          { text: q('Tre hút nước lên như ống hút', 'Bamboo sucks water up like a straw') },
          { text: q('Có người đạp cọn cả đêm', 'Somebody pedalled it all night') },
          { text: q('Suối tự đẩy cọn chở nước của chính nó', 'The stream drove a wheel that carried its own water') }
        ],
        answer: 2,
        reveal: q('Suối tự đẩy cọn chở nước của chính nó. Dòng nước xô vào mấy tấm cánh làm bánh xe quay. Ống tre buộc quanh vành nhúng xuống, múc đầy, rồi theo vòng quay lên cao. Suối còn chảy thì cọn còn làm việc.', 'The stream drove a wheel that carried its own water. The current shoves the paddles and turns the wheel. Tubes tied round the rim dip, fill and ride up. While the stream runs, the wheel works.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-waterwheel/wheel-lab',
        tasks: [
          { id: 'p10gn-t1', auto: true, text: q('Mở Nhiều hay ít nước. Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or less water. Get 4 cases right on the first guess.') },
          { id: 'p10gn-t2', auto: true, text: q('Mở An toàn bên suối. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Safe by the stream. Get 4 cases right on the first guess.') },
          { id: 'p10gn-t3', auto: false, text: q('Cầm cái muỗng đưa ngang dưới vòi nước, lúc mở nhẹ, lúc mở mạnh. Tay con thấy bị đẩy khác nhau ra sao? Rồi đánh dấu.', 'Hold a spoon under the tap, first on gently, then harder. How does the push on your hand differ? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Suối làm việc', 'The stream at work'), items: [
              { svg: figPush, alt: q('Hai mũi tên xanh đẩy vào tấm cánh.', 'Two blue arrows pushing a paddle.'), text: q('Nước đang chảy có **động năng**. Nó xô vào **cánh cọn** và **sinh công**.', 'Moving water has **kinetic energy**. It shoves the **paddles** and **does work**.') },
              { svg: figTurn, alt: q('Bánh xe tre và mũi tên quay.', 'A bamboo wheel with a turning arrow.'), text: q('Hết cánh này tới cánh khác được đẩy, nên bánh xe **quay đều**, ngày cũng như đêm.', 'One paddle after another is pushed, so the wheel **turns steadily**, day and night.') },
              { svg: figCube, alt: q('Một cột thấp và một cột cao gấp nhiều lần.', 'A short bar and one many times taller.'), text: q('Tốc độ dòng tăng **gấp đôi** thì công suất của dòng nước tăng tới **gấp tám**.', 'When the stream runs **twice** as fast, the power it carries grows **eight times**.') }
          ] },
          { type: 'check', question: mc('p10gn-c1', 'predict',
            q('Suối vẫn y như cũ. Bà con thay cọn cũ bằng cọn cao gấp đôi. Nước đổ lên mỗi phút thay đổi thế nào?', 'The stream stays the same. The villagers swap the old wheel for one twice as tall. How does the water delivered each minute change?'),
            [
              [q('Cao hơn và nhiều hơn', 'Higher and more'), q('Suối có cho thêm năng lượng không?', 'Does the stream give any extra energy?')],
              [q('Cao hơn mà ít hơn', 'Higher but less'), q('Năng lượng chừng đó, đưa càng cao thì đưa được càng ít.', 'For the same energy, the higher you lift, the less you lift.'), true],
              [q('Không có gì thay đổi', 'Nothing changes'), q('Miệng máng bây giờ nằm ở đâu?', 'Where is the trough now?')],
              [q('Cọn cao quá nên nước chóng mặt, xin xuống giữa đường rồi đi bộ về suối', 'The wheel is so tall that the water feels dizzy, gets off halfway and walks back to the stream'), q('Nước có biết chóng mặt không?', 'Can water feel dizzy?')]
            ],
            q('Vì vậy người ta làm cọn vừa đủ cao cho thửa ruộng, không làm cao hơn cần thiết.', 'So people build a wheel just tall enough for the field and no taller.'),
            { svg: figC1, alt: q('Một cọn nhỏ và một cọn lớn.', 'A small wheel and a large one.') }) },
          { type: 'chain', title: q('Chuyến đi của ống tre', 'A tube’s journey'), items: [
              { svg: figFill, alt: q('Ống tre nghiêng, gần mặt nước.', 'A slanting tube near the water.'), text: q('Ống tre buộc **hơi nghiêng** quanh vành. Xuống tới suối, nó **múc đầy** nước.', 'Tubes are tied **at a slant** round the rim. Down in the stream each one **fills up**.') },
              { svg: figLift, alt: q('Khối nước dưới thấp, mũi tên lên, khối nước trên cao.', 'Water low down, an arrow up, water up high.'), text: q('Vành cọn nâng ống lên. **Động năng** của suối thành **thế năng** mgh của nước trong ống.', 'The rim lifts the tube. The stream’s **kinetic energy** becomes **potential energy** mgh of the water inside.') },
              { svg: figPour, alt: q('Ống chúc xuống, nước chảy vào máng.', 'A tipped tube pouring into a trough.'), text: q('Qua khỏi đỉnh, miệng ống **chúc xuống**, nước đổ vào **máng** rồi chảy ra ruộng.', 'Past the top, the mouth **tips down** and water pours into a **trough** that leads to the field.') }
          ] },
          { type: 'check', question: mc('p10gn-c2', 'explain',
            q('Đứng trên bờ nhìn kĩ, con thấy nước vừa qua khỏi cọn chảy lừ đừ hơn nước đang tới. Vì sao?', 'Watch closely from the bank: water just past the wheel moves more lazily than the water arriving. Why?'),
            [
              [q('Nước bị cọn làm lạnh', 'The wheel chills the water'), q('Gỗ và tre có làm lạnh nước không?', 'Do wood and bamboo cool water?')],
              [q('Suối tới đó thì dốc lên', 'The stream runs uphill there'), q('Nước có tự chảy ngược dốc không?', 'Does water run uphill by itself?')],
              [q('Nó vừa trao bớt động năng cho cánh cọn', 'It has just handed some kinetic energy to the paddles'), q('Cọn được thêm bao nhiêu thì dòng nước mất ít nhất chừng đó.', 'Whatever the wheel gains, the stream loses at least as much.'), true],
              [q('Nước đi ngang thấy cọn đẹp quá nên đi chậm lại để ngắm, có đứa còn quay đầu chụp hình', 'The water finds the wheel so lovely that it slows down to admire it, and some of it turns back for a photo'), q('Nước có mắt không?', 'Has water got eyes?')]
            ],
            q('Không cọn nào lấy hết được động năng: nước phải còn chảy đi, nhường chỗ cho nước mới.', 'No wheel can take it all: the water must keep moving to make room for more.'),
            { svg: figC2, alt: q('Cọn nước trên dòng suối.', 'A wheel on a stream.') }) },
          { type: 'chain', title: q('Không có gì miễn phí', 'Nothing is free'), items: [
              { svg: figShare, alt: q('Bốn giọt nước ở thấp, một giọt ở cao.', 'Four drops low down, one up high.'), text: q('Cọn chỉ **chuyển** năng lượng chứ không tạo thêm. **Hiệu suất** luôn dưới **100%**.', 'A wheel **transfers** energy; it makes none. Its **efficiency** is always below **100%**.') },
              { svg: figMend, alt: q('Cây tre và cái búa.', 'Bamboo and a hammer.'), text: q('Cọn làm từ **tre, gỗ, dây rừng**. Lũ cuốn hư thì bà con **sửa hoặc làm lại**.', 'It is made of **bamboo, wood and vines**. When floods wreck it, villagers **mend or rebuild** it.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi dòng suối chảy đều và bỏ qua phần nước rỉ. Cọn thật có lúc nhanh lúc chậm.', 'We take the stream as steady and ignore leaks. A real wheel speeds up and slows down.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: năng lượng này từ đâu tới, và đang biến thành gì?', 'Ask: where does this energy come from, and what is it turning into?') },
        keyPoints: [
          { svg: figPush, alt: q('Nước chảy có động năng, đẩy cánh cọn.', 'Moving water has kinetic energy and pushes paddles.'), text: q('Suối mạnh thì cọn khoẻ.', 'A strong stream makes a strong wheel.') },
          { svg: figLift, alt: q('Cọn đổi động năng thành thế năng.', 'The wheel turns kinetic into potential energy.'), text: q('Nâng nước: mgh.', 'Lifting water: mgh.') },
          { svg: figShare, alt: q('Lên càng cao thì càng ít nước.', 'The higher the lift, the less water.'), text: q('Năng lượng chỉ có chừng đó.', 'There is just so much energy.') }
        ],
        links: [
          { lesson: 'p10-power', note: q('Con đã biết công suất là công chia cho thời gian. Mỗi giây suối cho bấy nhiêu công, nên cọn chỉ nâng được bấy nhiêu nước.', 'You know power is work over time. Each second the stream does so much work, so the wheel can lift just so much water.') }
        ]
      },
      practice: {
        questions: [
          mc('p10gn-p1', 'find-error',
            q('Bạn nói: “Cọn nước quay hoài mà chẳng tốn gì. Đúng là động cơ vĩnh cửu!” Nhầm ở đâu?', 'A friend says, “The wheel turns for ever and uses nothing. A perpetual motion machine!” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Mùa khô cọn có quay không?', 'Does it turn in the dry season?')],
              [q('Phải nói là nó chạy bằng gió', 'It should say it runs on wind'), q('Cái gì đang đập vào cánh?', 'What is hitting the paddles?')],
              [q('Phải nói là cọn chạy pin', 'It should say it has batteries'), q('Trong khúc tre có pin không?', 'Is there a battery in bamboo?')],
              [q('Có tốn: nó sống nhờ năng lượng của suối, mà suối có nhờ nắng và mưa', 'It does use energy: the stream’s, and the stream itself depends on sun and rain'), q('Nắng làm nước bốc hơi, mưa trả nước lại trên núi.', 'The sun lifts water as vapour; rain returns it to the hills.'), true]
            ],
            q('Nên cọn nước là một cách dùng năng lượng tái tạo.', 'So a waterwheel is a way to use renewable energy.'),
            { svg: figP1, alt: q('Cái cọn tre.', 'A bamboo wheel.') }),
          mc('p10gn-p2', 'what-if',
            q('Giả sử con tham, buộc số ống tre nhiều gấp năm lần cho mau đầy ruộng. Chuyện gì dễ xảy ra?', 'Suppose you get greedy and tie on five times as many tubes to fill the field faster. What is likely?'),
            [
              [q('Nước lên gấp năm lần', 'Five times the water'), q('Suối có đẩy mạnh hơn gấp năm lần không?', 'Does the stream push five times harder?')],
              [q('Cọn quay nhanh hơn', 'It spins faster'), q('Đeo thêm đồ nặng thì con chạy nhanh hơn à?', 'Do you run faster with a heavier bag?')],
              [q('Cọn nặng quá, quay ì ạch rồi đứng', 'Too heavy, it crawls and then stops'), q('Dòng nước không đủ sức thắng trọng lượng nước ở một bên.', 'The stream cannot beat the weight of water on one side.'), true],
              [q('Cọn giận, bứt khỏi trục, lăn một mạch xuống chợ huyện mua kem ăn cho hạ hoả', 'The wheel is so cross that it breaks loose and rolls all the way to market for an ice cream to cool down'), q('Cọn có biết giận không?', 'Can a wheel be cross?')]
            ],
            q('Người làm cọn giỏi biết chọn số ống vừa với sức suối.', 'A good wheel maker matches the number of tubes to the stream.'),
            { svg: figP2, alt: q('Bánh xe gắn rất nhiều ống.', 'A wheel crowded with tubes.') }),
          mc('p10gn-p3', 'explain',
            q('Có loại guồng để nước đổ từ trên xuống, chứa đầy các ngăn. Nó thường tận dụng năng lượng tốt hơn cọn thô sơ cắm xuống suối. Vì sao?', 'Some wheels take water from above, filling buckets on the rim. They usually use energy better than a simple wheel dipped in a stream. Why?'),
            [
              [q('Vì nước ở trên nhẹ hơn', 'Water up there is lighter'), q('Một lít nước ở đâu cũng nặng chừng đó.', 'A litre weighs the same anywhere nearby.')],
              [q('Nước nằm trong ngăn, đè xuống suốt nửa vòng, ít bị văng phí', 'Water sits in the buckets and presses down for half a turn, with little splashed away'), q('Trọng lực làm việc đều đặn trên cả đoạn đường xuống.', 'Gravity works steadily all the way down.'), true],
              [q('Vì nó đẹp hơn', 'It is prettier'), q('Đẹp có sinh ra công không?', 'Does beauty do work?')],
              [q('Vì nó không có ma sát', 'It has no friction'), q('Trục nào quay mà không cọ?', 'What axle turns without rubbing?')]
            ],
            q('Loại này cần chỗ có thác hay mương cao, đâu phải suối nào cũng có.', 'It needs a fall or a high channel, which not every stream has.'),
            { svg: figP3, alt: q('Nước đổ từ trên xuống guồng.', 'Water falling onto a wheel.') }),
          {
            id: 'p10gn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cọn có 40 ống tre, mỗi ống đổ được 0,5 lít vào máng. Cọn quay 3 vòng mỗi phút. Trong một giờ nó đưa lên bao nhiêu lít nước?', 'A wheel has 40 tubes, each pouring 0.5 litres into the trough. It makes 3 turns a minute. How many litres does it lift in one hour?'),
            figure: { svg: figP4, alt: q('Bốn ống tre.', 'Four bamboo tubes.') },
            answer: 3600, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 60, feedback: q('Đó là số lít trong một phút.', 'That is the litres in one minute.') },
              { value: 1200, feedback: q('Con quên cọn quay mấy vòng mỗi phút rồi.', 'You forgot how many turns it makes each minute.') }
            ],
            wrongFeedback: q('Một vòng đổ được bao nhiêu lít?', 'How many litres does one turn deliver?'),
            hint: q('Nhân với số vòng mỗi phút, rồi với số phút trong một giờ.', 'Multiply by turns a minute, then by minutes in an hour.'),
            explain: q('Thật ra ống rỉ và văng bớt, nên số nước tới ruộng ít hơn.', 'Real tubes leak and splash, so the field gets less.')
          },
          {
            id: 'p10gn-p5', type: 'order', kind: 'predict',
            prompt: q('Nước đi từ suối lên ruộng ra sao? Xếp thứ tự.', 'How does water get from stream to field? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Suối đẩy cánh, cọn quay', 'The stream pushes the paddles round') },
              { text: q('Ống tre nhúng xuống, múc đầy', 'A tube dips down and fills') },
              { text: q('Ống lên cao, chở theo nước', 'The tube rises with its load') },
              { text: q('Ống chúc xuống, nước vào máng', 'The tube tips into the trough') }
            ],
            wrongFeedback: q('Ống phải làm gì trước khi chở được nước?', 'What must a tube do before it can carry water?'),
            hint: q('Đẩy, múc, chở, đổ.', 'Push, fill, carry, pour.'),
            explain: q('Từ máng, nước tự chảy xuống ruộng nhờ độ dốc.', 'From the trough, water runs down to the field by itself.')
          },
          mc('p10gn-p6', 'compute',
            q('Mỗi giây cọn nhận từ suối 400 J, và 30% trong đó dùng để nâng nước lên cao 6 m. Lấy g = 10 m/s². Mỗi giây nâng được bao nhiêu nước?', 'Each second a wheel takes 400 J from the stream, and 30% of it lifts water 6 m. Take g = 10 m/s². How much water is lifted each second?'),
            [
              [q('2 kg', '2 kg'), q('Tính phần năng lượng có ích, rồi chia cho g nhân độ cao.', 'Find the useful energy, then divide by g times height.'), true],
              [q('6,7 kg', '6.7 kg'), q('Con quên phần hao phí rồi.', 'You forgot the losses.')],
              [q('20 kg', '20 kg'), q('Con quên chia cho g.', 'You did not divide by g.')],
              [q('4,7 kg', '4.7 kg'), q('Con lấy đúng phần bị phí để tính.', 'You used the wasted part.')]
            ],
            q('Phần còn lại thành ma sát, nước văng và tiếng cót két.', 'The rest goes into friction, splashes and creaks.'),
            { svg: figP6, alt: q('Bậc cao và giọt nước ở trên.', 'A high ledge with a drop on it.') })
        ]
      },
      apply: {
        intro: q('Cha con Nam tính làm cọn, tấm vé cả trường góp, và câu chê lạc hậu.', 'Nam and Dad plan a wheel, a whole school buys a ticket, and someone says “backward”.'),
        questions: [
          mc('p10gn-a1', 'real-world',
            q('Nhà Nam trên núi, ruộng nằm cao hơn suối, chưa có điện. Nam xin ba làm cọn. Hai cha con nên làm gì trước tiên?', 'Nam’s family farms a field above a stream, with no power line. Nam asks Dad to build a wheel. What should they do first?'),
            [
              [q('Đo ruộng cao hơn suối bao nhiêu, coi nước mạnh cỡ nào, hỏi người từng làm cọn', 'Measure how high the field is, see how strong the stream is, ask someone who has built one'), q('Biết độ cao và sức nước rồi mới biết làm cọn lớn cỡ nào.', 'Height and stream strength decide the size.'), true],
              [q('Đốn thật nhiều tre rồi tính sau', 'Cut lots of bamboo and think later'), q('Lỡ suối yếu quá thì đống tre đó làm gì?', 'What if the stream is too weak?')],
              [q('Mua sơn trước', 'Buy the paint first'), q('Sơn có đưa nước lên không?', 'Will paint lift water?')],
              [q('Dắt con trâu ra suối, dạy nó đạp xe đạp nước, mỗi tối trả công một bó cỏ và một câu chuyện cười', 'Take the buffalo to the stream, teach it to ride a pedal boat and pay it each evening in grass and jokes'), q('Trâu có chịu đạp xe không?', 'Would a buffalo pedal?')]
            ],
            q('Cọn dẫn nước của suối chung, nên cũng nên bàn với hàng xóm phía dưới.', 'A stream is shared, so talk with the neighbours downstream too.'),
            { svg: figA1, alt: q('Suối thấp, ruộng lúa trên cao.', 'A low stream and a field up high.') }),
          mc('p10gn-a2', 'connect',
            q('Cả trường mỗi bạn góp một ngàn đồng. Gom lại vừa đủ mua cho một bạn tấm vé máy bay đi thi xa. Giống điều gì trong bài?', 'Every pupil in school gives a small coin. Together it just pays for one plane ticket to a far-off contest. What in the lesson is this like?'),
            [
              [q('Ống tre bị rỉ', 'A leaking tube'), q('Ở đây có ai làm rơi tiền không?', 'Is anyone dropping money?')],
              [q('Cọn đứng yên mùa khô', 'A wheel idle in the dry season'), q('Ở đây có thiếu người góp không?', 'Are givers missing here?')],
              [q('Nước đổ vào máng', 'Water tipping into the trough'), q('Chỗ này nói về góp hay về đổ?', 'Is this about giving or pouring?')],
              [q('Rất nhiều nước dưới thấp nhường chút sức để một ít nước lên cao', 'Plenty of low water gives up a little so that a little water can go high'), q('Góp nhỏ mà đông thì đủ cho một chuyến đi xa.', 'Many small shares pay for one long trip.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: góp tiền thì giữ đủ từng đồng, còn cọn nước luôn hao bớt dọc đường.', 'The picture breaks at one point: coins can all be counted at the end, but a wheel always loses some energy.'),
            { svg: figA2, alt: q('Mấy đồng tiền và tấm vé.', 'Some coins and a ticket.') }),
          {
            id: 'p10gn-a3', type: 'open', kind: 'explain',
            prompt: q('Có người đi du lịch nói: “Thời này còn xài cọn, lạc hậu quá. Dẹp hết, mua máy bơm!” Con nói gì?', 'A tourist says, “Still using wheels? How backward. Scrap them all and buy pumps!” What do you say?'),
            figure: { svg: figA3, alt: q('Cái cọn và cái máy bơm.', 'A wheel and a pump.') },
            points: [
              q('Cọn không tốn điện hay dầu, không khói, hư thì sửa bằng tre.', 'A wheel needs no power or fuel, makes no smoke and is mended with bamboo.'),
              q('Máy bơm hơn ở chỗ mạnh, dùng được cả khi suối yếu.', 'A pump wins on strength and works even when the stream is weak.'),
              q('Chọn cái nào là tuỳ nơi, nên hỏi người làm ruộng ở đó.', 'Which is better depends on the place, so ask the farmers there.')
            ],
            model: q('Con nói: “Dạ, con thấy nó hay mà. Suối chảy sẵn, cọn chạy cả đêm không tốn đồng tiền điện nào, gãy thì chặt tre vá lại. Máy bơm thì khoẻ hơn, mùa khô chắc phải cần. Nhưng cô chú ở đây làm ruộng mấy chục năm rồi, mình hỏi thử coi cô chú thích cái nào.”', 'I say, “I think it is clever. The stream is there anyway, the wheel runs all night for free, and a broken bit is patched with bamboo. A pump is stronger and may be needed in the dry season. But people here have farmed for decades. Let us ask which they like.”'),
            explain: q('Cũ hay mới không quan trọng bằng có hợp với chỗ dùng hay không.', 'Old or new matters less than whether it suits the place.')
          }
        ],
        mission: q('Khứa sáu khía quanh miếng xốp tròn, cắm sáu cái muỗng nhựa, xiên que tre làm trục. Đưa muỗng dưới vòi chảy nhẹ: nó quay chiều nào? Hứng nước lại để tưới cây.', 'Stick six plastic spoons round a foam disc, with a skewer as the axle. Hold it under a gentle tap: which way does it turn? Catch the water for your plants.')
      },
      review: {
        cards: [
          { id: 'p10gn-r1', front: q('Cọn nước lấy năng lượng từ đâu?', 'Where does a waterwheel get its energy?'), back: q('Động năng của dòng suối.', 'The kinetic energy of the stream.') },
          { id: 'p10gn-r2', front: q('Năng lượng đó thành gì?', 'What does that energy become?'), back: q('Thế năng của nước được nâng lên.', 'Potential energy of the lifted water.') },
          { id: 'p10gn-r3', front: q('Cọn cao hơn, suối như cũ thì sao?', 'A taller wheel on the same stream?'), back: q('Nước lên cao hơn nhưng ít hơn.', 'Water goes higher, but there is less.') },
          { id: 'p10gn-r4', front: q('Cọn có phải động cơ vĩnh cửu không?', 'Is it a perpetual motion machine?'), back: q('Không, suối cạn là nó đứng.', 'No, it stops when the stream dries up.') },
          { id: 'p10gn-r5', front: q('Khi chơi gần cọn phải nhớ gì?', 'What should you remember near a wheel?'), back: q('Đứng trên bờ, không đu cánh, không lội chỗ xiết.', 'Stay on the bank; no swinging, no wading in fast water.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
