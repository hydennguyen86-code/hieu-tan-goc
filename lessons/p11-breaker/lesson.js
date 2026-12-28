/* Lesson: p11-breaker — Aptomat: quá tải, ngắn mạch, thanh lưỡng kim, nam châm điện, thiết bị chống dòng rò (Vật lí 11, năng lượng điện, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-breaker/trip-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e', CU = '#d97706';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bolt(x, y) { return '<path d="M' + (x + 4) + ',' + y + ' L' + (x - 9) + ',' + (y + 18) + ' H' + (x + 1) + ' L' + (x - 5) + ',' + (y + 34) + ' L' + (x + 11) + ',' + (y + 12) + ' H' + (x + 2) + ' L' + (x + 10) + ',' + y + ' Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function brk(x, y, on) { return rect(x - 20, y - 36, 40, 72, WH, 5) + rect(x - 8, on ? y - 22 : y + 4, 16, 20, on ? GN : RD, 3); }
  function heat(x, y) { return path('M' + x + ',' + y + ' Q' + (x - 6) + ',' + (y - 8) + ' ' + x + ',' + (y - 16), OR, 4); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(brk(82, 62, false) + rect(116, 42, 36, 40, DG, 4) + ball(134, 62, 8, '#1e293b') + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figSum = mid(path('M56,28 H150 M72,28 V56 M104,28 V56 M136,28 V56', CU, 5) + rect(60, 58, 24, 30, '#93c5fd', 4) + rect(92, 58, 24, 30, '#fca5a5', 4) + rect(124, 58, 24, 30, '#fde68a', 4));
  var figHeat = mid(path('M58,84 H150', CU, 11) + heat(78, 66) + heat(104, 66) + heat(130, 66) + heat(91, 44) + heat(117, 44));
  var figFire = mid(path('M56,92 H92 M116,92 H152', CU, 9) + '<path d="M104,26 Q128,52 120,74 Q116,92 104,94 Q90,92 87,74 Q84,60 96,50 Q100,40 104,26 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>');

  /* learning part 2 */
  var figBend = mid(rect(56, 24, 12, 78, DG, 2) + path('M70,46 H146', '#94a3b8', 7) + path('M70,84 Q112,84 140,64', RD, 7) + path('M70,91 Q114,92 145,70', BL, 7) + heat(100, 74));
  var figCoil = mid(path('M58,62 H150', DG, 9) + path('M70,82 V42 M82,82 V42 M94,82 V42 M106,82 V42', CU, 6) + bolt(134, 14) + path('M116,98 H146 M136,90 L147,98 L136,106', GN, 4));
  var figBack = mid(brk(78, 62, false) + path('M106,62 H122 M115,55 L123,62 L115,69', BL, 4) + brk(150, 62, true));

  /* learning part 3 */
  var figBody = mid(ball(76, 32, 11, '#fcd9b6') + path('M76,44 V78 M76,54 L98,46 M76,78 L66,102 M76,78 L86,102', DG, 6) + bolt(110, 30) + brk(142, 64, true));
  var figRcd = mid(path('M58,42 H146 M136,34 L147,42 L136,50', RD, 5) + path('M150,82 H62 M72,74 L61,82 L72,90', BL, 5) + ball(104, 62, 13, YL) + path('M99,62 H109', INK, 4));

  /* questions */
  var figC1 = card(brk(78, 62, true) + path('M100,42 H158', CU, 3) + S.t(136, 90, '40 A', '40 A', { size: 22, weight: 800, fill: INK }) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(64, 16, 44, 92, '#bae6fd', 4) + path('M64,46 H108 M98,56 V72', INK, 4) + bolt(136, 42) + sep(172) + ques(286, 84), 126);
  var figP1 = card(brk(76, 62, true) + path('M116,96 V42', '#fcd9b6', 14) + path('M132,22 V104', CU, 6) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(56, 28, 12, 68, DG, 2) + path('M70,62 H148', CU, 13) + sep(172) + ques(286, 84), 126);
  var figP3 = card(brk(90, 62, false) + path('M132,92 V36 M122,48 L132,35 L142,48', BL, 5) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(56, 42, 40, 50, '#93c5fd', 6) + path('M64,40 Q76,26 88,40', INK, 5) + '<path d="M108,90 H156 V72 Q152,58 128,58 Q114,66 108,90 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M58,40 H146 M136,32 L147,40 L136,48', RD, 6) + path('M150,86 H62 M72,78 L61,86 L72,94', BL, 4) + sep(172) + ques(286, 84), 126);
  var figA1 = card(ball(82, 32, 12, '#fcd9b6') + path('M82,46 V80 M82,56 L112,56 M82,80 L70,106 M82,80 L94,106', DG, 6) + rect(116, 40, 34, 34, '#bfdbfe', 17) + bolt(106, 74) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(78, 22, 52, 82, '#d6a76a', 3) + ball(120, 64, 4, YL) + path('M54,42 H72 M65,35 L73,42 L65,49 M154,82 H136 M143,75 L135,82 L143,89', BL, 4) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(56, 72, 96, 28, WH, 6) + rect(64, 44, 20, 26, '#fca5a5', 3) + rect(94, 44, 20, 26, '#fca5a5', 3) + rect(124, 44, 20, 26, '#fca5a5', 3) + heat(74, 34) + heat(104, 34) + heat(134, 34) + sep(172) + ques(286, 84), 126);
  var figSummary = figBack;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-breaker',
    version: 1,
    minutes: 45,
    summary: q('Quá tải làm dây nóng. Aptomat ngắt chậm nhờ thanh hai kim loại, ngắt nhanh nhờ nam châm điện. Muốn chống giật thì cần thiết bị so dòng đi với dòng về.', 'Overload heats wires. A breaker cuts slowly with a two-metal strip and fast with an electromagnet. Shock protection compares current out and back.'),
    terms: [q('aptomat', 'circuit breaker'), q('quá tải', 'overload'), q('ngắn mạch', 'short circuit'), q('dòng rò', 'leakage current')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nhật ký kỹ sư', verified: '2026-12-27', title: q('Bên trong một cái aptomat', 'Inside a circuit breaker (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9WPz1naWK6s' },
      { kind: 'video', lang: 'en', source: 'Explorer', verified: '2026-12-27', title: q('Aptomat nhỏ hoạt động thế nào? (tiếng Anh)', 'How does a miniature circuit breaker work?'), url: 'https://www.youtube.com/watch?v=oYLIpN4RwEg' }
    ],
    steps: {
      hook: {
        scenario: q('Chiều chủ nhật, má nấu cơm, chiên gà, bật lò nướng; chị Hai sấy tóc; ba mở máy lạnh. “Phụp!” Cả nhà tối thui. Ba rút bớt vài phích cắm, mở tủ điện, gạt một cái cần lên. Đèn sáng lại, chẳng phải thay món gì.', 'Sunday evening: Mum cooks rice, fries chicken and heats the oven; big sister dries her hair; Dad turns on the air conditioner. Click! Darkness. Dad unplugs a few things, opens the fuse box and flips a lever. The lights return, and nothing had to be replaced.'),
        prompt: q('Vì sao cái cần đó tự nhảy xuống?', 'Why did that lever drop by itself?'),
        figure: { svg: figHook, alt: q('Cần gạt đã rơi xuống, nhà tối.', 'The lever has dropped and the house is dark.') },
        options: [
          { text: q('Cả khu bị cúp điện', 'The whole area lost power') },
          { text: q('Nó hết pin', 'Its battery ran out') },
          { text: q('Dòng quá lớn, nó ngắt để dây khỏi cháy', 'Too much current; it cuts off to save the wires') }
        ],
        answer: 2,
        reveal: q('Dòng quá lớn, nó ngắt để dây khỏi cháy. Mỗi món kéo một phần dòng điện qua cùng một sợi dây. Cộng lại quá nhiều thì dây nóng lên. Aptomat thấy vậy liền ngắt mạch. Bớt đồ điện đi, gạt lên là xài tiếp, khác với cầu chì phải thay.', 'Too much current; it cuts off to save the wires. Each appliance draws a share through the same wire. Add up too many and the wire heats. The breaker opens the circuit. Unplug some, flip it up and carry on, unlike a fuse, which must be replaced.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-breaker/trip-lab',
        tasks: [
          { id: 'p11cb-t1', auto: true, text: q('Mở Nhảy hay không nhảy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will it trip. Get 4 cases right on the first guess.') },
          { id: 'p11cb-t2', auto: true, text: q('Mở Điện trong nhà. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Power at home. Get 4 cases right on the first guess.') },
          { id: 'p11cb-t3', auto: false, text: q('Nhờ người lớn chỉ tủ điện trong nhà. Con chỉ nhìn, không chạm: cần gạt nào cho bếp, cái nào có nút Test? Rồi đánh dấu.', 'Ask an adult to show you the fuse box. Look, do not touch: which lever is for the kitchen, and which has a Test button? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao dây nóng?', 'Why do wires heat up?'), items: [
              { svg: figSum, alt: q('Ba món đồ mắc chung một dây.', 'Three appliances on one wire.'), text: q('Đồ điện trong nhà mắc **song song**. Mỗi món lấy một dòng, và dây chung phải gánh **tổng** các dòng.', 'Home appliances are wired in **parallel**. Each takes its current, and the shared wire carries the **sum**.') },
              { svg: figHeat, alt: q('Sợi dây đồng toả nhiệt.', 'A copper wire giving off heat.'), text: q('Dây có điện trở nên **toả nhiệt**. Dòng **gấp đôi** thì nhiệt toả ra **gấp bốn**.', 'Wire has resistance, so it **gives off heat**. **Twice** the current means **four times** the heat.') },
              { svg: figFire, alt: q('Ngọn lửa ở giữa sợi dây.', 'A flame in the middle of a wire.'), text: q('Quá nóng thì **vỏ nhựa chảy**, dễ **cháy nhà**. Cần một thứ biết ngắt mạch **trước lúc đó**.', 'Too hot and the **plastic melts**, which can **start a fire**. Something must break the circuit **before that**.') }
          ] },
          { type: 'check', question: mc('p11cb-c1', 'predict',
            q('Dây trong tường chịu được 16 A. Thấy aptomat nhảy hoài, một người thay loại 40 A cho “khoẻ”. Khi nhà lại xài quá nhiều điện thì sao?', 'The wire in the wall can take 16 A. Tired of trips, someone fits a “stronger” 40 A breaker. What happens when the house overuses power again?'),
            [
              [q('Dây khoẻ lên theo', 'The wire gets stronger too'), q('Thay cái hộp thì sợi đồng trong tường có dày lên không?', 'Does a new box thicken the copper in the wall?')],
              [q('Dây nóng cháy mà aptomat vẫn chưa ngắt', 'The wire overheats before it cuts off'), q('Nó chờ tới mức của nó, còn dây thì đã quá sức từ lâu.', 'It waits for its own limit, long after the wire has passed its own.'), true],
              [q('Điện yếu đi, khỏi lo', 'The supply weakens, no worry'), q('Ai làm cho điện yếu đi?', 'What would weaken the supply?')],
              [q('Con số lớn hơn làm dòng điện sợ quá, tự chia nhau đi từng nhóm nhỏ', 'The bigger number scares the current into walking along in small groups'), q('Electron có đọc được con số trên hộp không?', 'Can electrons read the number on the box?')]
            ],
            q('Aptomat phải chọn theo dây. Muốn xài nhiều hơn thì nhờ thợ điện kéo thêm đường dây.', 'A breaker must match its wire. To use more, have an electrician add another line.'),
            { svg: figC1, alt: q('Aptomat lớn nối với dây mảnh.', 'A big breaker on a thin wire.') }) },
          { type: 'chain', title: q('Hai người gác cổng', 'Two gatekeepers'), items: [
              { svg: figBend, alt: q('Thanh hai kim loại thẳng, rồi cong lên.', 'A two-metal strip, straight and then bent.'), text: q('**Quá tải**: thanh **hai kim loại** nóng dần rồi **cong**, đẩy bật chốt. Mất vài giây tới vài phút.', '**Overload**: a **two-metal strip** slowly heats and **bends**, knocking the latch. It takes seconds to minutes.') },
              { svg: figCoil, alt: q('Cuộn dây kéo thanh sắt.', 'A coil pulling an iron rod.'), text: q('**Ngắn mạch**: dòng vọt lên hàng trăm ampe. **Cuộn dây** thành nam châm mạnh, **giật chốt** trong chớp mắt.', '**Short circuit**: current leaps to hundreds of amps. The **coil** becomes a strong magnet and **yanks the latch** in a blink.') },
              { svg: figBack, alt: q('Cần gạt từ dưới lên trên.', 'A lever going from down to up.'), text: q('Cầu chì chảy là phải thay. Aptomat thì **tìm lỗi, sửa xong, gạt lên** là dùng tiếp.', 'A blown fuse must be replaced. With a breaker you **find the fault, fix it, flip it up** and carry on.') }
          ] },
          { type: 'check', question: mc('p11cb-c2', 'explain',
            q('Mỗi lần tủ lạnh khởi động, dòng điện vọt lên gấp mấy lần trong chớp mắt rồi hạ xuống. Aptomat vẫn đứng yên. Vì sao?', 'Each time a fridge starts, its current jumps to several times normal for a blink, then falls. The breaker stays put. Why?'),
            [
              [q('Tủ lạnh không tốn điện', 'A fridge uses no power'), q('Vậy hoá đơn cuối tháng ở đâu ra?', 'Then where does the bill come from?')],
              [q('Tủ lạnh lạnh nên làm mát dây', 'The fridge is cold, so it cools the wire'), q('Dây có chạy qua ngăn đá không?', 'Does the wire run through the freezer?')],
              [q('Thanh kim loại chưa kịp nóng, nên chưa cong', 'The strip has no time to warm, so it has not bent'), q('Và cú vọt chưa đủ mạnh để cuộn dây giật chốt.', 'And the jump is too small for the coil to pull the latch.'), true],
              [q('Aptomat và tủ lạnh là bạn thân nên nó nhắm mắt làm ngơ cho qua hết mọi chuyện', 'The breaker and the fridge are best friends, so it shuts its eyes and lets everything pass'), q('Đồ điện có kết bạn không?', 'Do appliances make friends?')]
            ],
            q('Chậm ở đây là cố ý. Nếu nhạy quá thì cứ tủ lạnh chạy là nhà tối.', 'The delay is on purpose. If it were too quick, the lights would go out with every fridge start.'),
            { svg: figC2, alt: q('Tủ lạnh vừa khởi động.', 'A fridge starting up.') }) },
          { type: 'chain', title: q('Còn người thì ai canh?', 'Who guards people?'), items: [
              { svg: figBody, alt: q('Người bị giật, cần gạt vẫn ở trên.', 'A person being shocked while the lever stays up.'), text: q('Dòng qua người chỉ cần **vài chục miliampe** đã nguy hiểm. Aptomat thường **không nhận ra**.', 'Just **tens of milliamps** through a body are dangerous. An ordinary breaker **does not notice**.') },
              { svg: figRcd, alt: q('Dòng đi và dòng về được so với nhau.', 'Outgoing and returning currents being compared.'), text: q('**Thiết bị chống dòng rò** so **dòng đi** với **dòng về**. Lệch cỡ **30 mA** là nó cắt.', 'A **leakage device** compares current **out** and **back**. A gap of about **30 mA** makes it cut off.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi aptomat như có một mức ngắt rõ ràng. Thật ra thời gian ngắt tuỳ dòng lớn cỡ nào và trời nóng hay lạnh.', 'We treat a breaker as having one sharp limit. Really, the trip time depends on the current and the weather.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: dòng này quá lớn, tăng vọt, hay bị rò mất?', 'Ask: is this current too big, suddenly huge, or leaking away?') },
        keyPoints: [
          { svg: figHeat, alt: q('Dòng quá lớn làm dây nóng, dễ cháy.', 'Too much current heats wires and can start fires.'), text: q('Nhiệt tăng theo bình phương dòng.', 'Heat grows with the square of current.') },
          { svg: figBend, alt: q('Thanh kim loại lo quá tải, cuộn dây lo ngắn mạch.', 'The strip handles overloads, the coil handles shorts.'), text: q('Một chậm, một nhanh.', 'One slow, one fast.') },
          { svg: figRcd, alt: q('Chống giật phải nhờ thiết bị chống dòng rò.', 'Shock protection needs a leakage device.'), text: q('Aptomat thường canh dây, không canh người.', 'An ordinary breaker guards wires, not people.') }
        ],
        links: [
          { lesson: 'p11-electric-power', note: q('Con đã biết công suất bằng điện áp nhân dòng, và dây toả nhiệt theo bình phương dòng. Aptomat sinh ra là vì điều đó.', 'You know power is voltage times current, and wires heat with the square of current. That is why breakers exist.') }
        ]
      },
      practice: {
        questions: [
          mc('p11cb-p1', 'find-error',
            q('Bạn nói: “Nhà mình có aptomat 16 A rồi, lỡ chạm dây điện nó sẽ ngắt để cứu mình.” Nhầm ở đâu?', 'A friend says, “We have a 16 A breaker, so if I touch a wire it will cut off and save me.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Dòng qua người có lên tới mức đó không?', 'Does the current through a body get that high?')],
              [q('Phải là loại 40 A mới cứu được', 'It takes a 40 A one to save you'), q('Số càng lớn thì càng nhạy hay càng lì?', 'Does a bigger number make it keener or duller?')],
              [q('Phải nói là nó sẽ gọi điện cho má tới cứu', 'It should say it will phone Mum to come and help'), q('Nó có danh bạ không?', 'Has it got a contact list?')],
              [q('Dòng đủ giết người nhỏ hơn mức đó rất nhiều, nên nó không hay biết', 'A deadly current is far below that level, so it notices nothing'), q('Nó canh cho sợi dây, không canh cho người.', 'It guards the wire, not the person.'), true]
            ],
            q('Vì vậy đừng bao giờ thử chạm vào dây hay ổ điện, dù nhà có thiết bị gì.', 'So never test a wire or socket by touch, whatever devices you have.'),
            { svg: figP1, alt: q('Ngón tay sát một sợi dây điện.', 'A finger close to a wire.') }),
          mc('p11cb-p2', 'what-if',
            q('Giả sử nhà máy làm ẩu, thay thanh hai kim loại bằng một thanh đồng đơn. Aptomat này còn làm được gì?', 'Suppose a careless factory swaps the two-metal strip for plain copper. What can this breaker still do?'),
            [
              [q('Không làm được gì hết', 'Nothing at all'), q('Trong hộp còn bộ phận nào nữa?', 'What else is inside the box?')],
              [q('Vẫn làm đủ cả hai việc', 'Both of its jobs'), q('Thanh đồng đơn nóng lên thì có cong không?', 'Does plain copper bend when warm?')],
              [q('Vẫn ngắt khi chập điện, nhưng bỏ qua khi quá tải', 'It still cuts a short circuit but misses an overload'), q('Cuộn dây vẫn còn, chỉ người canh nhiệt là mất.', 'The coil is still there; just the heat guard is gone.'), true],
              [q('Nó chuyển nghề, sáng làm chuông cửa, tối làm đèn ngủ cho cả xóm', 'It changes jobs: doorbell by day and night light for the whole street after dark'), q('Hộp này có chuông không?', 'Is there a bell in the box?')]
            ],
            q('Hai kim loại nở khác nhau nên mới cong. Một kim loại chỉ dài thêm chút xíu.', 'Two metals expand by different amounts, so they bend. One metal just gets slightly longer.'),
            { svg: figP2, alt: q('Một thanh kim loại đơn.', 'A plain metal strip.') }),
          mc('p11cb-p3', 'explain',
            q('Gạt lên là nó nhảy xuống liền, gạt ba lần nhảy cả ba. Điều đó cho biết gì?', 'You flip it up and it drops at once, three times out of three. What does that tell you?'),
            [
              [q('Lò xo bị mỏi', 'The spring is tired'), q('Mỏi thì sao lại nhanh như vậy?', 'Would a tired spring be so quick?')],
              [q('Mạch vẫn còn chỗ hỏng, nhiều khả năng là chập', 'The circuit still has a fault, most likely a short'), q('Đừng gạt nữa: ngắt điện và gọi thợ.', 'Stop flipping: keep it off and call an electrician.'), true],
              [q('Điện đang yếu', 'The supply is weak'), q('Dòng yếu thì có làm nó nhảy không?', 'Would a weak current trip it?')],
              [q('Tay gạt sai cách', 'You flip it the wrong way'), q('Có mấy cách gạt một cái cần?', 'How many ways are there to flip a lever?')]
            ],
            q('Thợ sẽ đo coi lỗi nằm ở một món đồ điện, ở ổ cắm hay ở dây trong tường.', 'The electrician will test whether the fault is in an appliance, a socket or the wall wiring.'),
            { svg: figP3, alt: q('Cần gạt cứ rơi xuống.', 'A lever that keeps dropping.') }),
          {
            id: 'p11cb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ấm nước 1760 W và bàn ủi 1540 W cùng chạy ở điện áp 220 V trên một đường dây. Dòng điện tổng là bao nhiêu ampe?', 'A 1760 W kettle and a 1540 W iron run together at 220 V on one line. What is the total current in amps?'),
            figure: { svg: figP4, alt: q('Ấm nước và bàn ủi.', 'A kettle and an iron.') },
            answer: 15, tolerance: 0, unit: q('A', 'A'),
            commonErrors: [
              { value: 8, feedback: q('Đó mới là phần của ấm nước.', 'That is the share of the kettle alone.') },
              { value: 1, feedback: q('Hai dòng điện này cộng lại hay trừ đi?', 'Do these two currents add or subtract?') }
            ],
            wrongFeedback: q('Mỗi món lấy một dòng riêng, bằng công suất chia điện áp.', 'Each takes its own current: power divided by voltage.'),
            hint: q('Cộng công suất hai món rồi chia cho điện áp.', 'Add the two powers, then divide by the voltage.'),
            explain: q('Hai món nhỏ mà đã gần hết sức của một nhánh dây thường gặp.', 'Two small things nearly fill a typical branch.')
          },
          {
            id: 'p11cb-p5', type: 'order', kind: 'predict',
            prompt: q('Aptomat nhảy vì quá tải. Xếp thứ tự.', 'A breaker trips from overload. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cắm thêm quá nhiều đồ điện', 'Too many appliances are plugged in') },
              { text: q('Dòng tăng, thanh kim loại nóng dần', 'The current rises and the strip warms') },
              { text: q('Thanh cong lên, đẩy bật chốt', 'The strip bends and knocks the latch') },
              { text: q('Lò xo kéo hai tiếp điểm rời nhau', 'A spring pulls the contacts apart') }
            ],
            wrongFeedback: q('Lò xo bung ra được khi cái gì đã bật?', 'What must let go before the spring can act?'),
            hint: q('Cắm, nóng, cong, rời.', 'Plug, warm, bend, part.'),
            explain: q('Dòng càng lớn thì chuỗi này chạy càng nhanh.', 'The bigger the current, the faster this runs.')
          },
          mc('p11cb-p6', 'compute',
            q('Thiết bị chống giật đo thấy dòng đi ra là 5,02 A, dòng trở về là 4,98 A. Dòng rò là bao nhiêu miliampe?', 'A leakage device measures 5.02 A going out and 4.98 A coming back. How many milliamps leak away?'),
            [
              [q('40 mA', '40 mA'), q('Lấy hiệu hai dòng rồi đổi ra miliampe.', 'Take the difference, then convert to milliamps.'), true],
              [q('4 mA', '4 mA'), q('Đếm lại số chữ số sau dấu phẩy khi đổi đơn vị.', 'Count the decimal places again when converting.')],
              [q('0,04 mA', '0.04 mA'), q('Con quên đổi đơn vị rồi.', 'You forgot to convert the unit.')],
              [q('10 A', '10 A'), q('Con cộng rồi. Rò là phần đi mà không về.', 'You added. The leak is what leaves and never returns.')]
            ],
            q('Vượt mức cho phép rồi, thiết bị sẽ ngắt trong chớp mắt.', 'That is over the limit, so the device cuts off in a blink.'),
            { svg: figP6, alt: q('Dòng đi lớn hơn dòng về.', 'More current out than back.') })
        ]
      },
      apply: {
        intro: q('Cây quạt hở điện, bác bảo vệ rạp phim, và ổ kéo dài của dì Ba.', 'A faulty fan, a cinema guard and Aunt Ba’s extension lead.'),
        questions: [
          mc('p11cb-a1', 'real-world',
            q('Anh Hai chạm vào cây quạt hở điện, bị giật cứng người, tay không buông ra được. Con làm gì trước tiên?', 'Your big brother touches a faulty fan, goes rigid from the shock and cannot let go. What do you do first?'),
            [
              [q('Không chạm vào anh, la to gọi người lớn và ngắt cầu dao liền', 'Do not touch him, shout for an adult and switch off at the main breaker'), q('Chạm vào là con cũng bị giật theo.', 'Touch him and you get the shock too.'), true],
              [q('Nắm tay kéo anh ra', 'Grab his hand and pull'), q('Điện có đi tiếp qua tay con không?', 'Can the current go on through your hand?')],
              [q('Tạt nước cho anh tỉnh', 'Splash water to wake him'), q('Nước làm điện dễ đi hay khó đi hơn?', 'Does water make it easier or harder for current?')],
              [q('Lấy điện thoại quay phim lại để lát nữa đưa cho aptomat coi nó làm biếng cỡ nào', 'Film it on your phone so that later you can show the breaker how lazy it was'), q('Lúc này từng giây có quý không?', 'Does each second matter now?')]
            ],
            q('Điện đã ngắt thì gọi 115. Anh không thở thì người lớn ép tim. Tỉnh lại rồi vẫn phải đi khám.', 'Once the power is off, call 115. If he is not breathing, an adult starts CPR. Even if he recovers, he needs a check-up.'),
            { svg: figA1, alt: q('Người đang chạm vào cây quạt hở điện.', 'A person touching a faulty fan.') }),
          mc('p11cb-a2', 'connect',
            q('Bác bảo vệ rạp phim đếm người ra ở giờ nghỉ rồi đếm người vào lại. Thiếu một người là bác báo động ngay. Giống điều gì trong bài?', 'A cinema guard counts people out at the break and counts them back in. One missing and the alarm goes. What in the lesson is this like?'),
            [
              [q('Dây đồng nóng lên khi dòng tăng', 'A copper wire heating as current grows'), q('Bác bảo vệ có đang nóng lên không?', 'Is the guard heating up?')],
              [q('Thanh hai kim loại cong dần', 'The two-metal strip slowly bending'), q('Bác báo động từ từ hay ngay?', 'Does the guard react slowly or at once?')],
              [q('Cầu chì chảy ra rồi phải thay', 'A fuse melting and needing replacement'), q('Sau giờ nghỉ có phải thay bác khác không?', 'Must the guard be replaced afterwards?')],
              [q('Thiết bị chống giật thấy điện đi mà không về đủ thì ngắt', 'The leakage device cuts off when not all the current returns'), q('Phần thiếu có thể đang chạy qua một người.', 'The missing part may be flowing through a person.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bác đếm từng người, còn thiết bị so hai từ trường của hai dòng.', 'The picture breaks at one point: the guard counts heads, while the device compares the magnetic fields of two currents.'),
            { svg: figA2, alt: q('Cửa rạp có người ra, người vào.', 'A cinema door with people going out and in.') }),
          {
            id: 'p11cb-a3', type: 'open', kind: 'explain',
            prompt: q('Dì Ba cắm nồi chiên, bếp từ và máy sấy chung một ổ kéo dài. Phích nóng ran. Dì nói: “Aptomat chưa nhảy là chưa sao.” Con nói gì?', 'Aunt Ba plugs a fryer, a hob and a hair dryer into one extension lead. The plug is hot. “The breaker has not tripped, so it is fine,” she says. What do you say?'),
            figure: { svg: figA3, alt: q('Ổ kéo dài cắm ba món đang nóng.', 'An extension lead with three hot plugs.') },
            points: [
              q('Ổ kéo dài thường chịu ít hơn dây trong tường, nên hỏng trước khi aptomat nhảy.', 'An extension lead often takes less than the wall wire, so it fails first.'),
              q('Phích nóng là dấu hiệu nguy hiểm: tắt máy, ngưng dùng.', 'A hot plug is a danger sign: switch off and stop.'),
              q('Món công suất lớn cắm riêng từng ổ tường, từng món một.', 'Plug heavy appliances into separate wall sockets, one at a time.')
            ],
            model: q('Con nói: “Dì ơi, aptomat canh dây trong tường, chứ đâu canh ổ kéo dài. Phích nóng vậy là sắp chảy nhựa rồi. Dì tắt máy, rút ra giùm con. Mấy món này mình cắm thẳng vào ổ tường, xài từng món. Ổ nào còn nóng thì gọi thợ điện coi.”', 'I say, “The breaker guards the wall wire, not the extension lead. A plug that hot may soon melt. Please switch off and unplug. Let us use wall sockets, one appliance at a time, and call an electrician if a socket still gets hot.”'),
            explain: q('Thiết bị bảo vệ là lớp chắn cuối, không phải giấy phép xài thả cửa.', 'A safety device is the last barrier, not permission to overload.')
          }
        ],
        mission: q('Đọc nhãn dưới đáy ba món đồ điện đã rút phích, ghi số W. Cộng lại rồi chia cho 220 để ra số ampe. Nếu cả ba chạy cùng lúc, nhánh dây 16 A có chịu nổi không?', 'Read the labels under three unplugged appliances and note the watts. Add them and divide by 220 to get amps. If all three ran at once, could a 16 A branch cope?')
      },
      review: {
        cards: [
          { id: 'p11cb-r1', front: q('Quá tải là gì?', 'What is an overload?'), back: q('Tổng dòng vượt sức chịu của dây.', 'The total current is more than the wire can take.') },
          { id: 'p11cb-r2', front: q('Bộ phận nào lo quá tải?', 'Which part handles overload?'), back: q('Thanh hai kim loại, nóng lên thì cong.', 'The two-metal strip, which bends when warm.') },
          { id: 'p11cb-r3', front: q('Bộ phận nào lo ngắn mạch?', 'Which part handles a short circuit?'), back: q('Cuộn dây, thành nam châm giật chốt.', 'The coil, a magnet that pulls the latch.') },
          { id: 'p11cb-r4', front: q('Vì sao không thay aptomat lớn hơn cho khỏi nhảy?', 'Why not fit a bigger breaker to stop the trips?'), back: q('Dây sẽ cháy trước khi nó ngắt.', 'The wire would burn before it cuts off.') },
          { id: 'p11cb-r5', front: q('Thiết bị chống giật so cái gì?', 'What does a leakage device compare?'), back: q('Dòng đi ra với dòng trở về.', 'Current going out with current coming back.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
