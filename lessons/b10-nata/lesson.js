/* Lesson: b10-nata — Thạch dừa: vi khuẩn giấm hiếu khí dệt cellulose, lên men bề mặt, an toàn thực phẩm (Sinh học 10, vi sinh vật, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-nata/tray-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', CO = '#bae6fd', PL = '#a78bfa', BR = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function germ(x, y) { return rect(x - 16, y - 8, 32, 16, PL, 8); }
  function tray(x, y, w, h) { return '<path d="M' + x + ',' + y + ' H' + (x + w) + ' L' + (x + w - 8) + ',' + (y + h) + ' H' + (x + 8) + ' Z" fill="' + CO + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function cube(x, y) { return rect(x - 11, y - 11, 22, 22, WH, 4); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(tray(54, 58, 104, 44) + rect(58, 42, 96, 20, WH, 3) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figAir = mid(tray(54, 54, 100, 50) + germ(80, 52) + germ(126, 52) + [[70, 22], [104, 18], [138, 24]].map(function (p) { return ball(p[0], p[1], 7, '#fca5a5'); }).join(''));
  var figSpin = mid(germ(76, 62) + path('M96,62 Q106,48 116,62 Q126,76 136,62 Q146,48 156,62', '#94a3b8', 6) + [[58, 30], [80, 26], [70, 96]].map(function (p) { return ball(p[0], p[1], 7, YL); }).join(''));
  var figNet = mid(path('M54,30 L154,50 M54,58 L154,30 M54,84 L154,64 M54,64 L154,96 M66,20 L90,104 M104,18 L98,106 M144,20 L122,104', '#94a3b8', 4));

  /* learning part 2 */
  var figPour = mid(tray(54, 68, 100, 36) + '<path d="M66,14 Q76,26 66,34 Q56,26 66,14 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + rect(92, 18, 18, 18, WH, 2) + ball(138, 28, 10, YL));
  var figGrow = mid(tray(52, 56, 30, 44) + rect(55, 50, 24, 6, WH, 1) + tray(90, 56, 30, 44) + rect(93, 44, 24, 14, WH, 1) + tray(128, 56, 30, 44) + rect(131, 34, 24, 26, WH, 1));
  var figCook = mid(rect(60, 44, 88, 48, '#94a3b8', 6) + path('M50,56 H58 M150,56 H158', INK, 6) + path('M80,34 Q74,26 80,18 M104,34 Q98,26 104,18 M128,34 Q122,26 128,18', '#60a5fa', 4) + cube(84, 68) + cube(122, 68));

  /* learning part 3 */
  var figFibre = mid(cube(68, 40) + cube(68, 78) + path('M88,60 H108 M99,51 L110,60 L99,69', GN, 5) + '<path d="M124,26 Q160,24 152,54 Q144,66 152,80 Q150,102 124,98 Q132,62 124,26 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>');
  var figBand = mid(rect(54, 48, 100, 32, '#fcd9b6', 12) + rect(82, 40, 44, 48, WH, 4) + path('M104,52 V76 M92,64 H116', RD, 6));

  /* questions */
  var figC1 = card(tray(60, 52, 88, 46) + path('M56,34 H82 M66,26 L56,34 L66,42 M126,34 H152 M142,26 L152,34 L142,42', OR, 4) + sep(172) + ques(286, 84), 126);
  var figC2 = card(tray(52, 74, 62, 26) + rect(130, 26, 24, 74, CO, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(cube(80, 46) + cube(80, 80) + '<path d="M116,32 H152 V94 H116 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP2 = card(tray(56, 62, 96, 40) + path('M78,50 Q72,40 78,30 M104,50 Q98,40 104,30 M130,50 Q124,40 130,30', RD, 4) + sep(172) + ques(286, 84), 126);
  var figP3 = card(tray(56, 56, 96, 46) + rect(60, 42, 88, 16, WH, 2) + germ(84, 34) + germ(124, 34) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(60, 44, 56, 42, WH, 3) + path('M132,44 H148 M140,44 V86 M132,86 H148', DG, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(72, 32, 64, 60, WH, 6) + '<path d="M104,44 Q120,66 104,78 Q88,66 104,44 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA1 = card(tray(56, 60, 96, 42) + rect(60, 48, 88, 14, WH, 2) + [[84, 42], [94, 36], [104, 42], [126, 42]].map(function (p) { return ball(p[0], p[1], 6, '#65a30d'); }).join('') + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M60,22 H150 M104,22 V44', INK, 5) + '<path d="M94,44 H114 L104,58 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + rect(72, 90, 64, 10, WH, 2) + rect(72, 78, 64, 10, WH, 2) + sep(172) + ques(286, 84), 126);
  var figA3 = card('<path d="M66,38 H142 L132,104 H76 Z" fill="#d6b48a" stroke="' + INK + '" stroke-width="3"/>' + cube(92, 84) + cube(118, 78) + path('M118,58 L130,14', RD, 6) + sep(172) + ques(286, 84), 126);
  var figSummary = figGrow;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-nata',
    version: 1,
    minutes: 45,
    summary: q('Thạch dừa là tấm cellulose do vi khuẩn giấm dệt từ đường trên mặt nước dừa. Chúng cần oxygen nên phải để yên trong khay cạn, rồi luộc kĩ.', 'Nata is a sheet of cellulose woven from sugar by vinegar bacteria on coconut water. They need oxygen, so trays are shallow and still.'),
    terms: [q('vi khuẩn hiếu khí', 'aerobic bacterium'), q('cellulose', 'cellulose'), q('lên men', 'fermentation'), q('men giống', 'starter culture')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vũ Trụ Vi Sinh', verified: '2026-12-27', title: q('Vi khuẩn làm thạch dừa', 'The bacteria behind nata de coco (Vietnamese)'), url: 'https://www.youtube.com/watch?v=-GSCSf3iuUo' },
      { kind: 'video', lang: 'en', source: 'EnteMicrobialWorld', verified: '2026-12-27', title: q('Khoa học đằng sau thạch dừa (tiếng Anh)', 'Nata de coco: the science behind coconut jelly'), url: 'https://www.youtube.com/watch?v=g7NSYk5xRC0' }
    ],
    steps: {
      hook: {
        scenario: q('Lan theo ngoại ghé một xưởng nhỏ ở Bến Tre. Khay nào cũng chỉ có nước dừa, lỏng như nước lã. Bác chủ dẫn qua dãy khay để từ tuần trước: mặt nước đã mọc một tấm trắng dày, dai, kéo không đứt. Không bột, không đông lạnh, không ai đụng tay vào.', 'Lan and her gran visit a small workshop in Ben Tre. Each tray holds just coconut water, as runny as plain water. Then the owner shows the trays from last week: on top lies a thick white sheet, too tough to tear. No powder, no freezing, and nobody has touched it.'),
        prompt: q('Tấm trắng đó ở đâu ra?', 'Where did the white sheet come from?'),
        figure: { svg: figHook, alt: q('Khay nước dừa có tấm trắng nổi.', 'A tray with a white floating sheet.') },
        options: [
          { text: q('Cơm dừa vụn nổi lên kết lại', 'Bits of coconut flesh floated up and joined') },
          { text: q('Nước dừa bay hơi, còn lại lớp cặn', 'The water dried and left a crust') },
          { text: q('Vi khuẩn dệt nó từ đường trong nước dừa', 'Bacteria wove it from the sugar in the water') }
        ],
        answer: 2,
        reveal: q('Vi khuẩn dệt nó từ đường trong nước dừa. Bác chủ thả vào một ít men giống. Mỗi con vi khuẩn ăn đường rồi nhả ra một sợi mảnh hơn sợi tóc rất nhiều. Hàng tỉ sợi đan nhau thành tấm, và đó là thạch dừa.', 'Bacteria wove it from the sugar in the water. The owner adds a little starter. Each bacterium eats sugar and lets out a thread far finer than a hair. Billions of threads mesh into a sheet, and that is nata de coco.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-nata/tray-lab',
        tasks: [
          { id: 'b10ko-t1', auto: true, text: q('Mở Khay thạch dừa. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The nata tray. Get 4 cases right on the first guess.') },
          { id: 'b10ko-t2', auto: true, text: q('Mở Ăn cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Eating safely. Get 4 cases right on the first guess.') },
          { id: 'b10ko-t3', auto: false, text: q('Gỡ một nhúm bông gòn, thả vào nước, vớt lên bóp nhẹ. Nhúm bông giữ được nhiều nước không? Rồi đánh dấu.', 'Pull off a tuft of cotton wool, drop it in water, lift it and squeeze gently. Does it hold much water? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Thợ dệt tí hon', 'Tiny weavers'), items: [
              { svg: figAir, alt: q('Vi khuẩn ở mặt nước, bóng oxygen ở trên.', 'Bacteria at the surface with oxygen above.'), text: q('Thợ dệt là **vi khuẩn giấm**, tên khoa học *Komagataeibacter*. Chúng **hiếu khí**: cần **oxygen**, nên sống ở **mặt nước**.', 'The weavers are **vinegar bacteria**, called *Komagataeibacter*. They are **aerobic**: they need **oxygen**, so they live at the **surface**.') },
              { svg: figSpin, alt: q('Vi khuẩn nhả sợi, quanh nó có hạt đường.', 'A bacterium letting out a thread among sugar.'), text: q('Chúng ăn **đường**, nối các **glucose** thành mạch **cellulose**, rồi đẩy sợi **ra ngoài tế bào**.', 'They eat **sugar**, link **glucose** into **cellulose** chains and push the thread **out of the cell**.') },
              { svg: figNet, alt: q('Nhiều sợi đan chéo nhau.', 'Many threads crossing.'), text: q('Sợi đan thành **lưới rất mịn**. Lưới **ngậm đầy nước**, nên miếng thạch vừa mọng vừa dai.', 'The threads form a **very fine net**. It is **full of water**, so nata is both juicy and chewy.') }
          ] },
          { type: 'check', question: mc('b10ko-c1', 'predict',
            q('Bác thợ mới sốt ruột, cứ lắc khay nước dừa suốt ngày đêm. Cuối tuần, trong khay có gì?', 'An impatient new worker keeps shaking the tray day and night. What is in the tray at the end of the week?'),
            [
              [q('Tấm dày gấp đôi', 'A sheet twice as thick'), q('Mặt nước dập dềnh thì sợi có yên chỗ mà đan không?', 'Can threads mesh on a heaving surface?')],
              [q('Mấy cục lổn nhổn', 'Lumpy little blobs'), q('Sợi quấn thành cục, không trải thành tấm được.', 'The threads wind into lumps and cannot spread into a sheet.'), true],
              [q('Một khay kem dừa', 'A tray of coconut ice cream'), q('Lắc có làm nước lạnh đi không?', 'Does shaking make water cold?')],
              [q('Đàn vi khuẩn say sóng, viết đơn xin chuyển qua xưởng làm bánh tráng cho nó yên ổn', 'The bacteria get seasick and write in asking to move to a rice-paper workshop for some peace'), q('Vi khuẩn có biết viết đơn không?', 'Can bacteria write letters?')]
            ],
            q('Vì vậy xưởng thạch dừa xếp khay thành chồng rồi để yên.', 'So nata workshops stack the trays and leave them alone.'),
            { svg: figC1, alt: q('Khay bị lắc qua lắc lại.', 'A tray being shaken.') }) },
          { type: 'chain', title: q('Một mẻ thạch', 'One batch'), items: [
              { svg: figPour, alt: q('Giọt nước dừa, cục đường và men giống trên khay.', 'A drop, a sugar lump and a starter over a tray.'), text: q('Nước dừa được thêm **đường** và chút **giấm**. Độ **chua** kìm bớt các vi khuẩn lạ.', 'Coconut water gets **sugar** and a little **vinegar**. The **sourness** holds back unwanted microbes.') },
              { svg: figGrow, alt: q('Ba khay, tấm trắng dày dần.', 'Three trays with a thickening sheet.'), text: q('Để yên khoảng **một tới hai tuần**. Lớp mới mọc sát **không khí**, tấm cứ thế **dày lên**.', 'It rests for about **one to two weeks**. New layers form next to the **air**, and the sheet **thickens**.') },
              { svg: figCook, alt: q('Nồi nước sôi có viên thạch.', 'A boiling pot with cubes.'), text: q('Tấm được **rửa, ngâm, luộc kĩ** cho hết chua và **chết vi khuẩn**, rồi mới nấu với đường.', 'The sheet is **rinsed, soaked and boiled well** to lose its sourness and **kill bacteria**, then cooked in syrup.') }
          ] },
          { type: 'check', question: mc('b10ko-c2', 'explain',
            q('Cùng một lượng nước dừa, thợ luôn đổ ra khay rộng và cạn, không để trong bình cao. Vì sao?', 'With the same amount of coconut water, workers always use wide shallow trays and never tall jars. Why?'),
            [
              [q('Khay rẻ hơn bình', 'Trays are cheaper than jars'), q('Nếu bình miễn phí thì thợ có đổi không?', 'Would they switch if jars were free?')],
              [q('Nước dừa sợ độ cao', 'Coconut water fears heights'), q('Nước có biết sợ không?', 'Can water be afraid?')],
              [q('Mặt thoáng lớn thì nhiều vi khuẩn được thở hơn', 'More open surface lets more bacteria breathe'), q('Vi khuẩn này cần không khí mới làm việc được.', 'These bacteria need air to do their work.'), true],
              [q('Bình cao thì đàn vi khuẩn phải leo cầu thang bộ, tới nơi mệt quá nên nằm ngủ luôn chẳng chịu làm gì', 'In tall jars the bacteria must climb the stairs, arrive worn out and fall asleep without doing a thing'), q('Trong bình có cầu thang không?', 'Are there stairs in a jar?')]
            ],
            q('Khay rộng còn cho ra tấm phẳng, dễ cắt.', 'A wide tray also gives a flat sheet that is easy to cut.'),
            { svg: figC2, alt: q('Khay thấp rộng và bình cao hẹp.', 'A low wide tray and a tall narrow jar.') }) },
          { type: 'chain', title: q('Ăn vào và xa hơn', 'In your body and beyond'), items: [
              { svg: figFibre, alt: q('Viên thạch, mũi tên, đoạn ruột.', 'Cubes, an arrow and a length of gut.'), text: q('Người **không có enzyme** cắt cellulose. Thạch dừa là **chất xơ**, còn năng lượng chủ yếu từ **nước đường**.', 'People have **no enzyme** to cut cellulose. Nata is **fibre**; most of its energy comes from the **syrup**.') },
              { svg: figBand, alt: q('Cánh tay có miếng băng trắng.', 'An arm with a white dressing.'), text: q('Tấm cellulose sạch còn được làm **băng đắp vết bỏng**: giữ ẩm, thoáng khí, ít dính vào vết thương.', 'Pure sheets are also made into **burn dressings**: moist, airy and gentle on the wound.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể một loài vi khuẩn. Khay thật có thể có thêm nấm men và nhiều chủng khác nhau.', 'We follow one kind of bacterium. Real trays may also hold yeasts and several strains.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: vi sinh vật này ăn gì, cần gì, và để lại cái gì?', 'Ask: what does this microbe eat, what does it need, and what does it leave behind?') },
        keyPoints: [
          { svg: figAir, alt: q('Vi khuẩn giấm cần oxygen.', 'Vinegar bacteria need oxygen.'), text: q('Nên chúng làm việc ở mặt nước.', 'So they work at the surface.') },
          { svg: figSpin, alt: q('Chúng nối glucose thành sợi cellulose.', 'They link glucose into cellulose threads.'), text: q('Hàng tỉ sợi thành một tấm.', 'Billions of threads make a sheet.') },
          { svg: figCook, alt: q('Phải luộc kĩ trước khi ăn.', 'Boil it well before eating.'), text: q('Có mốc thì bỏ cả khay.', 'If there is mould, bin the whole tray.') }
        ],
        links: [
          { lesson: 'b10-ferment', note: q('Con đã biết người ta nhờ vi sinh vật làm yaourt, dưa chua. Ở đây vi sinh vật không để lại vị chua mà để lại cả một tấm sợi.', 'You know people use microbes for yoghurt and pickles. Here what they leave behind is a whole sheet of fibre.') }
        ]
      },
      practice: {
        questions: [
          mc('b10ko-p1', 'find-error',
            q('Bạn nói: “Thạch dừa với thạch rau câu là một, đều nấu lên rồi để nguội cho đông.” Nhầm ở đâu?', 'A friend says, “Nata and agar jelly are the same: you boil it and let it set.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Rau câu đông mất mấy tiếng? Còn thạch dừa?', 'How many hours does agar take? And nata?')],
              [q('Phải nói là cả hai đều làm từ sữa', 'It should say both are made of milk'), q('Nước dừa có phải là sữa bò không?', 'Is coconut water cow’s milk?')],
              [q('Phải nói là rau câu mới do vi khuẩn làm', 'It should say agar is the one bacteria make'), q('Rau câu lấy từ đâu ngoài biển?', 'What sea plant gives agar?')],
              [q('Rau câu là chất lấy từ rong biển, nguội thì đông; còn tấm này do sinh vật sống dệt dần', 'Agar comes from seaweed and sets as it cools; this sheet is woven little by little by living things'), q('Một bên chờ nguội, một bên chờ lớn.', 'One waits to cool, the other to grow.'), true]
            ],
            q('Vì vậy đun nóng lại thì rau câu chảy, còn thạch dừa vẫn nguyên.', 'So reheating melts agar jelly, while nata keeps its shape.'),
            { svg: figP1, alt: q('Viên thạch trắng và miếng rau câu đỏ.', 'White cubes and a red jelly.') }),
          mc('b10ko-p2', 'what-if',
            q('Giả sử thợ đun sôi nước dừa rồi đổ men giống vào ngay, không chờ nguội. Mười ngày sau, khay ra sao?', 'Suppose the worker boils the coconut water and adds the starter at once, without cooling. How is the tray ten days later?'),
            [
              [q('Tấm dày hơn vì ấm', 'A thicker sheet, thanks to the warmth'), q('Ấm và sôi có giống nhau không?', 'Are warm and boiling the same?')],
              [q('Tấm có màu đỏ', 'A red sheet'), q('Cái gì cho màu đỏ ở đây?', 'What would make it red?')],
              [q('Không có tấm nào, vì giống đã chết', 'No sheet, since the starter died'), q('Nóng cỡ đó phá hỏng enzyme và màng của vi khuẩn.', 'Such heat wrecks their enzymes and membranes.'), true],
              [q('Vi khuẩn mặc áo phao, bơi vòng tròn rồi mở tiệm xông hơi đông nghẹt khách tới nửa đêm', 'The bacteria put on life jackets, swim in rings and open a steam bath that is packed until midnight'), q('Vi khuẩn có áo phao không?', 'Do bacteria own life jackets?')]
            ],
            q('Làm yaourt hay ủ cơm rượu cũng phải chờ nguội bớt vì lẽ đó.', 'Yoghurt and rice wine must cool first for the same reason.'),
            { svg: figP2, alt: q('Khay nước đang bốc hơi nóng.', 'A steaming tray.') }),
          mc('b10ko-p3', 'explain',
            q('Vi khuẩn này bỏ ra rất nhiều đường để dệt tấm, thay vì dùng hết để sinh sôi. Tấm nổi đó có thể giúp gì cho chúng?', 'These bacteria spend much sugar on weaving instead of just multiplying. How might the floating sheet help them?'),
            [
              [q('Để đem bán', 'They sell it'), q('Vi khuẩn có đi chợ không?', 'Do bacteria go to market?')],
              [q('Nó như cái bè, giữ cả đàn gần không khí và khỏi bị khô', 'It is a raft that keeps them near air and stops them drying out'), q('Ở dưới đáy khay thì khó có oxygen.', 'Down at the bottom oxygen is scarce.'), true],
              [q('Để nhìn cho đẹp', 'It looks pretty'), q('Vi khuẩn có mắt không?', 'Have bacteria got eyes?')],
              [q('Để nước dừa ngọt hơn', 'It makes the water sweeter'), q('Đường trong khay tăng lên hay hao đi?', 'Does the sugar go up or down?')]
            ],
            q('Nhiều vi khuẩn khác cũng xây nhà chung như vậy, gọi là màng sinh học.', 'Many other bacteria build shared homes like this, called biofilms.'),
            { svg: figP3, alt: q('Vi khuẩn ở trên tấm nổi.', 'Bacteria on a floating sheet.') }),
          {
            id: 'b10ko-p4', type: 'numeric', kind: 'compute',
            prompt: q('Sau khi cấy men, 2 ngày đầu chưa thấy gì. Từ đó tấm dày thêm 1,5 mm mỗi ngày. Muốn tấm dày 18 mm thì phải chờ tất cả bao nhiêu ngày?', 'After the starter goes in, nothing shows for 2 days. Then the sheet thickens by 1.5 mm a day. How many days in all until it is 18 mm thick?'),
            figure: { svg: figP4, alt: q('Tấm thạch và thước đo bề dày.', 'A sheet with its thickness marked.') },
            answer: 14, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 12, feedback: q('Con quên mấy ngày đầu chưa thấy gì.', 'You forgot the days when nothing showed.') },
              { value: 27, feedback: q('Con nhân rồi. Muốn biết mấy ngày thì làm phép gì?', 'You multiplied. Which operation gives the days?') }
            ],
            wrongFeedback: q('Tấm cần bao nhiêu ngày để dày lên chừng đó?', 'How many days of thickening are needed?'),
            hint: q('Lấy bề dày chia cho phần dày thêm mỗi ngày, rồi cộng thời gian chờ lúc đầu.', 'Divide the thickness by the daily gain, then add the wait at the start.'),
            explain: q('Mấy ngày đầu vi khuẩn đang làm quen và nhân đông lên.', 'In the first days the bacteria settle in and multiply.')
          },
          {
            id: 'b10ko-p5', type: 'order', kind: 'predict',
            prompt: q('Một mẻ thạch dừa làm thế nào? Xếp thứ tự.', 'How is a batch of nata made? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đun nước dừa với đường, để nguội', 'Boil coconut water and sugar, let it cool') },
              { text: q('Cho men giống, đổ ra khay', 'Add the starter, pour into trays') },
              { text: q('Để yên cho tấm dày lên', 'Leave it still while the sheet thickens') },
              { text: q('Rửa, luộc kĩ, cắt hạt lựu', 'Rinse, boil well, cut into cubes') }
            ],
            wrongFeedback: q('Men giống sống được trong nước đang sôi không?', 'Can the starter live in boiling water?'),
            hint: q('Đun, cấy, chờ, luộc.', 'Boil, start, wait, boil again.'),
            explain: q('Lần luộc sau cùng làm hết chua và giết vi khuẩn còn sót.', 'The last boil removes the sourness and kills leftover bacteria.')
          },
          mc('b10ko-p6', 'compute',
            q('Miếng thạch dừa chưa nấu đường nặng 500 g, trong đó 98% là nước. Phơi khô hoàn toàn thì còn bao nhiêu gam?', 'A piece of plain nata weighs 500 g and is 98% water. How many grams are left when it is fully dried?'),
            [
              [q('10 g', '10 g'), q('Tính phần không phải là nước.', 'Find the part that is not water.'), true],
              [q('490 g', '490 g'), q('Đó là phần nước bay đi.', 'That is the water that leaves.')],
              [q('1 g', '1 g'), q('Con đếm lại số chữ số không.', 'Check the number of zeros.')],
              [q('50 g', '50 g'), q('Phần khô chiếm mấy phần trăm?', 'What per cent is dry?')]
            ],
            q('Chừng đó sợi mà giữ được cả một miếng to, vì sợi rất mảnh và rối vào nhau.', 'So little fibre holds up such a big piece because the threads are fine and tangled.'),
            { svg: figP6, alt: q('Miếng thạch ngậm nước.', 'A piece full of water.') })
        ]
      },
      apply: {
        intro: q('Khay thạch mọc đốm xanh, máy in 3D, và người bạn sợ vi khuẩn.', 'A tray with green spots, a 3D printer and a friend who fears bacteria.'),
        questions: [
          mc('b10ko-a1', 'real-world',
            q('Nhà bạn làm thử một khay. Trên mặt tấm trắng mọc mấy đốm xanh có lông. Bạn tính hớt đốm đi rồi ăn. Con khuyên gì?', 'Your friend’s family try a tray. Fuzzy green spots grow on the white sheet. Your friend means to scrape them off and eat the rest. What do you advise?'),
            [
              [q('Bỏ cả khay, rửa sạch dụng cụ bằng nước sôi rồi làm lại', 'Throw it all out, scald the tools and start again'), q('Sợi mốc ăn sâu hơn chỗ mắt thấy và có loại sinh chất độc.', 'Mould threads run deeper than you see, and some make poisons.'), true],
              [q('Hớt đi là được', 'Just scrape them off'), q('Phần rễ của mốc nằm ở đâu?', 'Where do the threads of mould go?')],
              [q('Rắc thêm đường lên đốm', 'Sprinkle sugar on them'), q('Mốc có thích đường không?', 'Does mould like sugar?')],
              [q('Để thêm một tuần cho đốm mọc thành bãi cỏ rồi thả con dế vào nuôi, mỗi tối nghe nó gáy', 'Leave it another week until it is a lawn, then keep a cricket on it and hear it sing each night'), q('Có ai muốn ăn bãi cỏ mốc không?', 'Who would eat a mouldy lawn?')]
            ],
            q('Muốn làm ở nhà thì làm cùng người lớn, và nhớ luộc kĩ trước khi ăn.', 'To make it at home, work with an adult and boil it well before eating.'),
            { svg: figA1, alt: q('Tấm trắng có đốm mốc xanh.', 'A white sheet with green mould.') }),
          mc('b10ko-a2', 'connect',
            q('Máy in 3D ép nhựa ra thành sợi mảnh, rải hết lớp này tới lớp khác cho tới khi thành cái ly. Giống điều gì trong bài?', 'A 3D printer squeezes out a fine plastic thread, laying it layer on layer until a cup appears. What in the lesson is this like?'),
            [
              [q('Luộc thạch cho hết chua', 'Boiling away the sourness'), q('Máy in có luộc cái ly không?', 'Does the printer boil the cup?')],
              [q('Pha giấm cho nước dừa chua', 'Making the water sour with vinegar'), q('Ở đây có gì chua không?', 'Is anything sour here?')],
              [q('Bụng mình không tiêu được sợi', 'Our gut not digesting fibre'), q('Có ai ăn cái ly không?', 'Is anyone eating the cup?')],
              [q('Từng tế bào nhả tơ, hàng tỉ tơ chồng lên thành một miếng dày', 'Each cell lets out a thread, and billions pile up into something thick'), q('Vật lớn được dựng nên từ sợi rất nhỏ.', 'Something large is built from very fine thread.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: máy in chạy theo bản vẽ, còn vi khuẩn không ai chỉ huy, sợi đan rối tự nhiên.', 'The picture breaks at one point: a printer follows a plan, while bacteria have no boss and their threads tangle freely.'),
            { svg: figA2, alt: q('Máy in 3D đang rải lớp.', 'A 3D printer laying down layers.') }),
          {
            id: 'b10ko-a3', type: 'open', kind: 'explain',
            prompt: q('Nghe kể thạch dừa do vi khuẩn làm, bạn con nhăn mặt: “Ghê quá! Từ nay tao không ăn gì có vi khuẩn.” Con nói gì?', 'Hearing that bacteria make nata, your friend pulls a face: “Gross! I will never eat anything with bacteria again.” What do you say?'),
            figure: { svg: figA3, alt: q('Ly trà sữa có thạch dừa.', 'A cup of milk tea with nata.') },
            points: [
              q('Yaourt, dưa chua, phô mai cũng nhờ vi khuẩn có ích.', 'Yoghurt, pickles and cheese also rely on helpful bacteria.'),
              q('Thạch dừa được luộc kĩ, ăn vào là ăn sợi, không phải ăn bầy vi khuẩn.', 'Nata is boiled well; you eat the fibre, not a swarm of germs.'),
              q('Cẩn thận là đúng: chọn chỗ sạch, coi nhãn, coi hạn dùng.', 'Care is wise: choose clean makers, check labels and dates.')
            ],
            model: q('Con nói: “Ha ha, vậy là khỏi yaourt, khỏi dưa chua, khỏi phô mai luôn đó nha! Có con xấu, có con tốt. Mấy con này chỉ dệt giùm mình tấm sợi, rồi người ta luộc kĩ mới bán. Bạn sợ dơ là đúng, nên mình mua chỗ có nhãn, còn hạn. Mà không thích thì khỏi ăn, đưa mình ăn giùm cho.”', 'I say, “Ha, then no yoghurt, no pickles and no cheese for you! Some germs are bad, some are good. These just weave the sheet, and it is boiled well before it is sold. You are right to care about cleanliness, so buy packs with a label and a good date. And if you do not like it, I will happily eat yours.”'),
            explain: q('Trong ruột mình cũng có hàng nghìn tỉ vi khuẩn đang giúp việc.', 'Trillions of bacteria are at work in your own gut as well.')
          }
        ],
        mission: q('Mua gói thạch dừa, kéo thử một viên rồi bẻ thử một miếng rau câu. Miếng nào dai, miếng nào giòn gãy? Soi mép dưới kính lúp.', 'Get a pack of nata. Pull one cube, then snap a piece of agar jelly. Which is chewy and which breaks cleanly? Look at the edges through a magnifier.')
      },
      review: {
        cards: [
          { id: 'b10ko-r1', front: q('Thạch dừa được làm từ chất gì?', 'What is nata made of?'), back: q('Cellulose do vi khuẩn dệt.', 'Cellulose woven by bacteria.') },
          { id: 'b10ko-r2', front: q('Vi khuẩn lấy nguyên liệu ở đâu?', 'Where do they get the material?'), back: q('Từ đường trong nước dừa.', 'From sugar in the coconut water.') },
          { id: 'b10ko-r3', front: q('Vì sao tấm mọc ở mặt nước?', 'Why does it grow at the surface?'), back: q('Vì vi khuẩn cần oxygen.', 'The bacteria need oxygen.') },
          { id: 'b10ko-r4', front: q('Vì sao thạch dừa là chất xơ?', 'Why is nata a fibre?'), back: q('Người không có enzyme cắt cellulose.', 'People have no enzyme for cellulose.') },
          { id: 'b10ko-r5', front: q('Thấy mốc trên khay thì làm gì?', 'What if mould grows on the tray?'), back: q('Bỏ hết, không hớt ra ăn.', 'Throw it all away; do not scrape and eat.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
