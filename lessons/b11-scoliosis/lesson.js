/* Lesson: b11-scoliosis — Vẹo cột sống ở tuổi đang lớn: góc Cobb, nguyên nhân, áo nẹp (Sinh học 11, sinh trưởng và phát triển, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-scoliosis/spine-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', BR = '#bfdbfe';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function tilt(x, y, m, w, h) { var p = function (a, b) { return (x + a).toFixed(1) + ',' + (y + a * m + b).toFixed(1); }; return '<path d="M' + p(-w, -h) + ' L' + p(w, -h) + ' L' + p(w, h) + ' L' + p(-w, h) + ' Z" fill="#ffffff" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function spine(x, b) { var s = '', i, t; for (i = 0; i < 7; i++) { t = i / 6 * Math.PI; s += tilt(x + b * Math.sin(t), 28 + i * 12, -b * 0.02 * Math.cos(t), 9, 4.5); } return s; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(ball(104, 32, 14, SK) + '<path d="M72,68 Q74,56 92,54 H112 Q134,48 138,60 L134,106 H76 Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="3"/>' + path('M58,68 H66 M144,56 H152', RD, 5) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figTwo = centred(spine(80, 0) + sep(108) + path('M136,20 Q152,38 136,58 Q122,78 138,104', INK, 9), 91);
  var figCurve = centred(spine(94, 24), 94);
  var figCobb = centred(spine(84, 18) + path('M58,39 L136,12 M58,89 L136,116', RD, 3), 103);

  /* learning part 2 */
  var figUnknown = centred(spine(74, 14) + big(130, 80, '?', OR, 50), 95);
  var figGrow = centred(path('M66,104 V84 M94,104 V72 M122,104 V46 M148,104 V32', GN, 13) + path('M56,108 H156', INK, 4), 94);
  var figBag = centred('<path d="M74,50 Q74,30 104,30 Q134,30 134,50 V104 H74 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + rect(84, 72, 40, 22, '#fed7aa', 4) + path('M92,30 Q92,18 104,18 Q116,18 116,30', INK, 4), 96);

  /* learning part 3 */
  var figBrace = centred('<path d="M70,34 Q82,64 70,100 H138 Q130,64 138,34 Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="3"/>' + path('M80,50 H128 M82,84 H128', INK, 5), 96);
  var figLife = centred(ball(104, 28, 11, SK) + path('M104,42 V74 M104,52 L78,36 M104,52 L132,38 M104,74 L82,102 M104,74 L134,94', INK, 6) + ball(148, 96, 7, '#ffffff'), 84);

  /* questions */
  var figC1 = card(path('M132,104 V66 Q104,40 74,58', INK, 18) + path('M132,104 V66 Q104,40 74,58', BR, 12) + ball(68, 76, 11, SK) + path('M94,64 V98', INK, 5) + sep(172) + ques(286, 84), 126);
  var figC2 = card(ball(76, 46, 10, SK) + path('M76,58 V82 M76,82 L66,104 M76,82 L86,104 M62,66 H90', INK, 5) + ball(130, 28, 11, SK) + path('M130,42 V76 M130,76 L118,104 M130,76 L142,104 M114,52 H146', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP1 = card(path('M58,24 H150', INK, 6) + path('M88,26 V48 M120,26 V48', INK, 4) + ball(104, 48, 10, SK) + path('M88,48 L104,64 L120,48 M104,64 V88 M104,88 L96,106 M104,88 L112,106', INK, 4) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(60, 26, 60, 78, '#ffffff', 4) + path('M72,44 H108 M72,60 H108 M72,76 H96', GY, 4) + path('M126,96 L150,54', BL, 7) + sep(172) + ques(286, 84), 126);
  var figP3 = card('<ellipse cx="104" cy="64" rx="46" ry="30" fill="none" stroke="' + INK + '" stroke-width="5"/>' + ball(104, 90, 11, '#ffffff') + sep(172) + ques(286, 84), 126);
  var figP4 = card(tilt(99, 34, -0.306, 24, 8) + tilt(99, 94, 0.158, 24, 8) + path('M56,64 H70 M80,64 H94 M104,64 H118 M128,64 H142', GY, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(64, 18, 26, 88, '#fde68a', 2) + path('M64,34 H76 M64,50 H76 M64,66 H76 M64,82 H76', INK, 3) + ball(126, 44, 11, SK) + path('M126,56 V82 M126,82 L116,106 M126,82 L136,106 M110,66 H142', INK, 5) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(74, 20, 60, 88, INK, 8) + rect(80, 30, 48, 66, '#ffffff', 2) + rect(88, 40, 32, 24, BR, 3) + path('M88,76 H120 M88,86 H108', RD, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M104,18 V106', INK, 6) + path('M104,100 L62,94 M104,86 L70,72 M104,72 L92,54 M104,58 L120,42 M104,44 L142,38 M104,30 L148,30', OR, 6) + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(104, 28, 12, SK) + '<path d="M82,46 H126 L122,100 H86 Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="3"/>' + path('M84,62 H124 M86,84 H122', INK, 4) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(spine(84, 18) + path('M58,39 L136,12 M58,89 L136,116', RD, 3), 103);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-scoliosis',
    version: 1,
    minutes: 45,
    summary: q('Vẹo cột sống là cột sống nghiêng sang bên và xoay. Phần lớn chưa rõ nguyên nhân, hay lộ ra lúc cao nhanh. Bác sĩ đo góc để chọn cách làm.', 'In scoliosis the spine bends sideways and turns. The cause is mostly unknown, and it often shows in a growth spurt. Doctors measure the angle to choose.'),
    terms: [q('vẹo cột sống', 'scoliosis'), q('đốt sống', 'vertebra'), q('góc Cobb', 'Cobb angle'), q('áo nẹp', 'brace')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV24', verified: '2026-12-27', title: q('Cảnh báo cong vẹo cột sống tuổi học đường', 'A warning on spinal curves at school age (Vietnamese)'), url: 'https://www.youtube.com/watch?v=fuzOMOpwsCA' },
      { kind: 'video', lang: 'en', source: 'Children’s Hospital Colorado', verified: '2026-12-27', title: q('Vẹo cột sống là gì? (tiếng Anh)', 'What is scoliosis?'), url: 'https://www.youtube.com/watch?v=gQTyP9WQj_I' }
    ],
    steps: {
      hook: {
        scenario: q('Mẹ ngắm Lan thử áo mới và khựng lại: vai trái thấp, vai phải cao. Lan năm nay cao vọt. Bà chép miệng: “Tại cái cặp nặng đó!”', 'Mum watches Lan try a new shirt and pauses: the left shoulder is low, the right one high. Lan has shot up this year. Grandma sighs, “It is that heavy school bag!”'),
        prompt: q('Đa số trường hợp vẹo cột sống là do đâu?', 'What causes most cases of scoliosis?'),
        figure: { svg: figHook, alt: q('Một bạn có hai vai lệch nhau.', 'A child with uneven shoulders.') },
        options: [
          { text: q('Đeo cặp nặng', 'A heavy school bag') },
          { text: q('Ngồi học sai tư thế', 'Slouching at the desk') },
          { text: q('Phần lớn chưa rõ vì sao', 'Mostly, nobody knows yet') }
        ],
        answer: 2,
        reveal: q('Khoảng tám trong mười trường hợp là loại chưa rõ nguyên nhân, hay lộ ra ở tuổi dậy thì. Cặp nặng làm mỏi và đau lưng, nhưng nghiên cứu chưa cho thấy nó gây vẹo. Vai lệch cũng chưa chắc là vẹo. Muốn biết phải khám và đo góc trên phim.', 'About eight in ten cases have no known cause and tend to show at puberty. A heavy bag tires and hurts the back, but research has not shown that it causes scoliosis. Uneven shoulders do not prove it either. To know, see a doctor and measure the angle.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-scoliosis/spine-lab',
        tasks: [
          { id: 'b11sc-t1', auto: true, text: q('Mở Có cần đi khám. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does it need a doctor. Get 4 cases right on the first guess.') },
          { id: 'b11sc-t2', auto: true, text: q('Mở Góc này thì sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What about this angle. Get 4 cases right on the first guess.') },
          { id: 'b11sc-t3', auto: false, text: q('Nhờ người nhà đo chiều cao, ghi kèm ngày. So với lần trước, con cao thêm bao nhiêu? Kể rồi đánh dấu.', 'Ask family to measure your height and note the date. How much have you grown since last time? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vẹo là gì', 'What scoliosis is'), items: [
              { svg: figTwo, alt: q('Cột sống nhìn từ sau và từ bên.', 'A spine from behind and from the side.'), text: q('Nhìn **từ sau**, cột sống khoẻ gần như **thẳng**. Nhìn **từ bên**, nó cong nhẹ, và vậy là **đúng**.', 'From **behind**, a healthy spine is nearly **straight**. From the **side** it curves gently, as it **should**.') },
              { svg: figCurve, alt: q('Cột sống cong sang một bên.', 'A spine curving to one side.'), text: q('**Vẹo** là nhìn từ sau thấy cột sống **cong sang bên**, thường kèm **xoay**.', 'In **scoliosis** the spine seen from behind **curves sideways**, mostly with a **turn**.') },
              { svg: figCobb, alt: q('Hai đường kẻ theo đốt nghiêng nhất.', 'Two lines along the most tilted vertebrae.'), text: q('Trên phim, kẻ theo hai **đốt nghiêng nhất**. Góc giữa hai đường từ **10°** trở lên mới gọi là vẹo.', 'On an X-ray, draw along the two **most tilted** vertebrae. **10°** or more between the lines counts as scoliosis.') }
          ] },
          { type: 'check', question: mc('b11sc-c1', 'predict',
            q('Lan có cột sống vẹo. Lan cúi gập người, buông hai tay. Đứng phía sau nhìn, bác sĩ dễ thấy gì?', 'Lan has scoliosis. She bends forward and lets her arms hang. What is the doctor behind her likely to see?'),
            [
              [q('Lưng phẳng như mặt bàn', 'A back as flat as a table'), q('Xương sườn gắn vào đâu?', 'What are the ribs fixed to?')],
              [q('Một bên lưng nhô cao hơn bên kia', 'One side of the back sticking up higher'), q('Cúi xuống thì chỗ xoay lộ rõ hơn lúc đứng.', 'Bending makes the twist easier to see.'), true],
              [q('Cột sống tự thẳng lại hẳn', 'The spine straightening for good'), q('Cúi một cái mà xương đổi dáng được sao?', 'Can one bend reshape bones?')],
              [q('Một cái cầu vồng nhỏ bắc từ vai xuống hông, càng cúi lâu càng thêm nhiều màu, tới lúc đứng lên mới chịu tắt', 'A little rainbow from shoulder to hip that gains colours the longer she bends and fades when she stands up'), q('Ánh sáng nào làm ra cầu vồng ở lưng?', 'What light would make a rainbow on a back?')]
            ],
            q('Bài cúi người này gọi là bài kiểm tra Adams. Nó giúp phát hiện, chứ chưa đủ để kết luận.', 'This is the Adams forward bend test. It helps spot a curve but cannot settle the matter.'),
            { svg: figC1, alt: q('Một người cúi gập.', 'A person bending forward.') }) },
          { type: 'chain', title: q('Vì sao bị', 'Why it happens'), items: [
              { svg: figUnknown, alt: q('Cột sống và dấu hỏi.', 'A spine and a question mark.'), text: q('Phần lớn **chưa rõ nguyên nhân**. Có khi **nhiều người trong nhà** cùng bị, nên gene có góp phần.', 'Mostly the **cause is unknown**. It can **run in families**, so genes play a part.') },
              { svg: figGrow, alt: q('Bốn cột cao dần.', 'Four bars getting taller.'), text: q('Nó hay lộ ra ở **tuổi dậy thì**, lúc người **cao rất nhanh**.', 'It tends to show at **puberty**, when people **shoot up**.') },
              { svg: figBag, alt: q('Một chiếc cặp.', 'A school bag.'), text: q('**Cặp nặng** làm **mỏi, đau lưng**. Nhẹ bớt là tốt, dù chưa thấy nó **gây vẹo**.', 'A **heavy bag** makes backs **tired and sore**. Lighten it, though it is not shown to **cause scoliosis**.') }
          ] },
          { type: 'check', question: mc('b11sc-c2', 'explain',
            q('Hai người cùng góc 20°: một bạn 11 tuổi, một cô 30 tuổi. Bác sĩ hẹn bạn nhỏ quay lại sớm hơn nhiều. Vì sao?', 'Two people both measure 20°: a child of 11 and a woman of 30. The child is asked back much sooner. Why?'),
            [
              [q('Trẻ em hay quên', 'Children forget things'), q('Góc cong có liên quan tới trí nhớ không?', 'Does a curve depend on memory?')],
              [q('Người lớn không có cột sống', 'Grown-ups have no spine'), q('Vậy người lớn đứng bằng gì?', 'Then what holds adults up?')],
              [q('Xương bạn nhỏ còn dài ra, nên góc có thể đổi nhanh', 'The child’s bones are still lengthening, so the angle may change fast'), q('Hết cao thì đường cong nhỏ thường đứng yên.', 'Once growth ends, a small curve mostly stays put.'), true],
              [q('Bác sĩ thích nói chuyện với trẻ em hơn, vì trẻ em hay kể chuyện con mèo ở nhà cho cả phòng khám nghe', 'The doctor prefers talking with children, since they tell the whole clinic stories about the cat at home'), q('Lịch hẹn có dựa vào chuyện con mèo không?', 'Are appointments based on cats?')]
            ],
            q('Vì vậy bác sĩ hỏi cả chiều cao và tuổi dậy thì, có khi chụp thêm bàn tay để xem xương còn lớn không.', 'So doctors ask about height and puberty, and may X-ray a hand to see if bones are still growing.'),
            { svg: figC2, alt: q('Một người nhỏ và một người lớn.', 'A small person and a tall one.') }) },
          { type: 'chain', title: q('Rồi làm gì', 'Then what'), items: [
              { svg: figBrace, alt: q('Một chiếc áo nẹp.', 'A brace.'), text: q('**Áo nẹp** giữ cho đường cong **đừng nặng thêm** lúc đang lớn. Đeo càng **đủ giờ** càng có ích.', 'A **brace** keeps the curve **from growing** as you grow. The **more hours** worn, the more it helps.') },
              { svg: figLife, alt: q('Một người đang chơi thể thao.', 'A person playing sport.'), text: q('Đa số chỉ **cong nhẹ**: vẫn học, **chơi thể thao**, sống như mọi người.', 'Most have a **mild curve**: they study, **play sports** and live like anyone.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Mốc góc trong bài là mốc thường dùng, mỗi nơi lệch chút ít. Bác sĩ còn xét tuổi, chỗ cong và đường cong có đang tăng không.', 'Our cut-offs are common ones and vary a little. Doctors also weigh age, where the curve is and whether it is growing.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: góc bao nhiêu? Người đó còn cao nữa không?', 'Ask: how big is the angle? Is the person still growing?') },
        keyPoints: [
          { svg: figCurve, alt: q('Cong sang bên và xoay.', 'Bends sideways and turns.'), text: q('Nhìn từ sau, không phải nhìn ngang.', 'Look from behind, not from the side.') },
          { svg: figUnknown, alt: q('Phần lớn chưa rõ vì sao.', 'Mostly no known cause.'), text: q('Không phải lỗi của ai.', 'It is nobody’s fault.') },
          { svg: figCobb, alt: q('Đo góc rồi mới quyết.', 'Measure, then decide.'), text: q('Theo dõi, áo nẹp, hay bàn chuyện mổ.', 'Watch, brace, or discuss surgery.') }
        ],
        links: [
          { lesson: 'b11-animal-growth', note: q('Con đã biết tuổi dậy thì có hormone làm xương dài nhanh. Đó cũng là lúc đường cong dễ đổi nhất.', 'You know puberty hormones lengthen bones fast. That is also when a curve changes most easily.') },
          { lesson: 'b11-bone', note: q('Xương sống luôn được sửa và xây lại. Áo nẹp tác động đúng lúc xương còn đang lớn.', 'Living bone is always being rebuilt. A brace works while bones are still growing.') }
        ]
      },
      practice: {
        questions: [
          mc('b11sc-p1', 'find-error',
            q('Bạn nói: “Vẹo cột sống thì cứ đu xà mỗi ngày là hết, khỏi cần đi khám.” Nhầm ở đâu?', 'A friend says, “Scoliosis goes away if you hang from a bar daily, so skip the doctor.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đu xong bước xuống, xương có giữ dáng đó không?', 'Do bones keep that shape once you let go?')],
              [q('Phải nói là đu bằng chân', 'It should say hang by your feet'), q('Đổi đầu xuống dưới thì xương có thẳng ra không?', 'Would going upside down straighten bone?')],
              [q('Phải nói là đu trên cây dừa vào đêm trăng tròn, có người đứng dưới hát đúng bài thì xương mới chịu nghe lời', 'It should say hang from a coconut palm at full moon while someone below sings the right song so bones obey'), q('Trăng có chỉnh được xương không?', 'Can the moon adjust bones?')],
              [q('Tập cho cơ khoẻ thì tốt, nhưng không thay được việc đo góc và theo dõi', 'Exercise is good for muscles, but it cannot replace measuring and follow-up'), q('Có loại bài tập riêng, do chuyên viên hướng dẫn.', 'There are special exercises, taught by specialists.'), true]
            ],
            q('Người vẹo nhẹ vẫn nên bơi, chạy, đá bóng như mọi người. Bỏ khám mới là điều đáng lo.', 'People with mild curves should swim, run and play like everyone. Skipping check-ups is the real worry.'),
            { svg: figP1, alt: q('Người đu xà.', 'A person hanging from a bar.') }),
          mc('b11sc-p2', 'what-if',
            q('Giả sử trường chỉ dùng mỗi bài cúi người rồi kết luận luôn ai bị vẹo, không gửi ai đi chụp phim. Điều gì dễ xảy ra?', 'Suppose a school used the bending test alone to decide who has scoliosis, with no X-rays. What is likely?'),
            [
              [q('Cả trường hết vẹo', 'The school is cured'), q('Nhìn thôi có chữa được không?', 'Does looking cure anything?')],
              [q('Ai cũng cao thêm', 'Everyone grows taller'), q('Cúi người có làm dài xương không?', 'Does bending lengthen bones?')],
              [q('Có bạn bị bỏ sót, có bạn lo lắng oan', 'Some are missed and some worry for nothing'), q('Nhìn bằng mắt thì nhanh, nhưng không đo được góc.', 'Eyes are quick but cannot measure an angle.'), true],
              [q('Các bạn cúi lâu quá nên quen luôn, từ đó cả trường đi học bằng cách nhìn ngược thế giới qua hai đầu gối', 'They bend so long that they get used to it, and the whole school walks about viewing the world between its knees'), q('Ai lại đi học kiểu đó?', 'Who goes to school like that?')]
            ],
            q('Bài kiểm tra nhanh để biết ai cần xem kĩ. Phim chụp mới cho con số.', 'A quick test shows who needs a closer look. The X-ray gives the number.'),
            { svg: figP2, alt: q('Tờ danh sách và cây bút.', 'A checklist and a pen.') }),
          mc('b11sc-p3', 'explain',
            q('Ở người bị vẹo, xương sườn một bên thường nhô ra phía sau. Vì sao?', 'In scoliosis the ribs on one side often stick out at the back. Why?'),
            [
              [q('Ăn nhiều quá', 'From eating too much'), q('Thức ăn có nằm trong xương sườn không?', 'Does food sit in the ribs?')],
              [q('Đốt sống xoay, kéo xương sườn gắn vào nó xoay theo', 'The vertebrae turn and carry the ribs fixed to them'), q('Hãy hình dung tay lái quay thì hai tay cầm quay theo.', 'Think of handlebars: turn the stem and both grips move.'), true],
              [q('Bên đó có thêm xương', 'There are extra bones'), q('Đếm trên phim thì hai bên có bằng nhau không?', 'On an X-ray, do the sides count the same?')],
              [q('Cơ bên đó tập nhiều', 'That side trains more'), q('Vậy sao phim cho thấy xương lệch?', 'Then why does the X-ray show turned bones?')]
            ],
            q('Khi đường cong rất lớn, lồng ngực bị méo có thể làm phổi khó nở. Đó là một lí do phải theo dõi.', 'With a very large curve, a misshapen chest can keep lungs from filling well. That is one reason to follow up.'),
            { svg: figP3, alt: q('Lồng ngực nhìn từ trên xuống.', 'A rib cage seen from above.') }),
          {
            id: 'b11sc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trên phim, đốt nghiêng nhất ở trên lệch 17° so với phương ngang. Đốt nghiêng nhất ở dưới lệch 9° về phía ngược lại. Góc giữa hai đốt là bao nhiêu độ?', 'On an X-ray, the most tilted upper vertebra leans 17° from level. The most tilted lower one leans 9° the opposite way. What is the angle between them, in degrees?'),
            figure: { svg: figP4, alt: q('Hai đốt sống và đường ngang.', 'Two vertebrae and a level line.') },
            answer: 26, tolerance: 0, unit: q('°', '°'),
            commonErrors: [
              { value: 8, feedback: q('Hai đốt nghiêng cùng phía hay ngược phía?', 'Do they lean the same way or opposite ways?') },
              { value: 13, feedback: q('Con lấy trung bình rồi. Ta cần góc mở giữa hai đường.', 'You took the mean. We need the opening between the two lines.') }
            ],
            wrongFeedback: q('Đi từ đốt trên về ngang, rồi sang đốt dưới.', 'Go from the upper one to level, then on to the lower one.'),
            hint: q('Hai đoạn góc nối nhau thì cộng lại.', 'Two angles end to end are added.'),
            explain: q('Đây là góc Cobb. Hai người đo cùng một tấm phim có thể lệch nhau vài độ, nên bác sĩ xem cả xu hướng.', 'This is the Cobb angle. Two people reading one film may differ by a few degrees, so doctors watch the trend.')
          },
          {
            id: 'b11sc-p5', type: 'order', kind: 'predict',
            prompt: q('Từ nghi ngờ tới kế hoạch: xếp thứ tự.', 'From suspicion to a plan: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Người nhà để ý thấy hai vai lệch', 'Family notice uneven shoulders') },
              { text: q('Bác sĩ khám và cho chụp phim', 'A doctor examines and orders an X-ray') },
              { text: q('Đo góc trên tấm phim', 'The angle is measured on the film') },
              { text: q('Chọn cách làm và hẹn ngày đo lại', 'A plan is chosen and the next check is booked') }
            ],
            wrongFeedback: q('Phải có phim rồi mới đo được.', 'You need the film before you can measure.'),
            hint: q('Thấy, khám, đo, chọn.', 'Notice, examine, measure, choose.'),
            explain: q('Chụp X-quang dùng liều nhỏ, và bác sĩ chỉ chụp khi cần, vì con còn phải theo dõi lâu.', 'X-rays use small doses, taken as needed, since follow-up may last years.')
          },
          mc('b11sc-p6', 'compute',
            q('Trong 5 tháng Lan cao thêm 3,5 cm. Nếu giữ nguyên nhịp đó, một năm Lan cao thêm bao nhiêu?', 'Lan grew 3.5 cm in 5 months. At the same pace, how much would she grow in a year?'),
            [
              [q('8,4 cm', '8.4 cm'), q('Mỗi tháng 0,7 cm, nhân mười hai tháng.', 'That is 0.7 cm a month, times twelve.'), true],
              [q('42 cm', '42 cm'), q('Một năm mà cao thêm nửa cái bàn à?', 'Half a table’s height in a year?')],
              [q('17,5 cm', '17.5 cm'), q('Con nhân số tháng, thay vì chia để ra một tháng.', 'You multiplied by the months in place of dividing.')],
              [q('0,7 cm', '0.7 cm'), q('Đó mới là một tháng.', 'That is a single month.')]
            ],
            q('Nhịp này là lúc cao nhanh của tuổi dậy thì. Đây cũng là lúc nên để ý lưng nhất.', 'This is a puberty growth spurt, and the time to keep the closest eye on the back.'),
            { svg: figP6, alt: q('Một bạn đứng cạnh thước.', 'A child beside a ruler.') })
        ]
      },
      apply: {
        intro: q('Chiếc đai bán trên mạng, cầu thang xoắn, và bạn đeo áo nẹp.', 'A strap sold online, a spiral staircase, and a classmate in a brace.'),
        questions: [
          mc('b11sc-a1', 'real-world',
            q('Nam thấy vai mình lệch. Trên mạng có người bán “đai thẳng lưng, hết vẹo sau 7 ngày”. Con khuyên Nam gì?', 'Nam notices uneven shoulders. Someone online sells “a strap that fixes scoliosis in 7 days”. What do you advise?'),
            [
              [q('Khoan mua; nói với ba mẹ để đi khám và đo trước đã', 'Do not buy it yet; tell your parents, see a doctor and get measured first'), q('Chưa biết có vẹo không thì chữa cái gì?', 'What is there to treat before anyone has checked?'), true],
              [q('Mua hai cái cho chắc', 'Buy two to be safe'), q('Hai cái không rõ hiệu quả thì thành rõ à?', 'Do two unproven straps make a proven one?')],
              [q('Mua về đeo thật chặt cả ngày lẫn đêm, thấy khó thở thì ráng chịu, vì càng khó chịu là xương càng mau thẳng', 'Buy it and wear it very tight day and night; if you cannot breathe, bear it, as discomfort means bones are straightening'), q('Khó thở có phải dấu hiệu tốt không?', 'Is trouble breathing a good sign?')],
              [q('Giấu luôn cho đỡ lo', 'Hide it to avoid worry'), q('Nếu góc đang tăng thì giấu có làm nó dừng không?', 'If the angle is growing, would hiding stop it?')]
            ],
            q('Áo nẹp chữa vẹo do chuyên viên làm riêng theo phim của từng người, có hẹn chỉnh lại. Nó khác đai bán đại trà.', 'A scoliosis brace is made by specialists from each person’s X-ray and adjusted over time. It is not a mass-market strap.'),
            { svg: figA1, alt: q('Quảng cáo trên điện thoại.', 'An advert on a phone.') }),
          mc('b11sc-a2', 'connect',
            q('Chụp cầu thang xoắn từ phía trước, tấm hình không cho biết hết các bậc quay ra sao. Giống điều gì trong bài?', 'A photo of a spiral staircase from the front does not show fully how the steps turn. What in the lesson is this like?'),
            [
              [q('Cặp nặng làm mỏi lưng', 'A heavy bag tiring the back'), q('Cầu thang có đang mang gì nặng không?', 'Is the staircase carrying a load?')],
              [q('Người ta chưa rõ nguyên nhân', 'The cause is not yet known'), q('Người xây có biết vì sao nó xoắn không?', 'Does its builder know why it spirals?')],
              [q('Lưng nhìn ngang cong nhẹ', 'The gentle curve seen from the side'), q('Cái đó có xoay bậc nào không?', 'Does any step turn there?')],
              [q('Vẹo là chuyện ba chiều, phim chụp thẳng chưa kể hết', 'Scoliosis is three-dimensional, and a front X-ray tells part of it'), q('Vừa lệch sang bên, vừa xoay.', 'It bends sideways and turns too.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cầu thang được xây xoắn đều có chủ ý, còn cột sống chỉ xoay ở một đoạn, không ai muốn.', 'The picture breaks at one point: a staircase is built to spiral evenly, while a spine turns in one stretch and nobody planned it.'),
            { svg: figA2, alt: q('Cầu thang xoắn quanh một trụ.', 'A staircase winding round a post.') }),
          {
            id: 'b11sc-a3', type: 'open', kind: 'explain',
            prompt: q('Lan phải đeo áo nẹp đi học. Vài bạn gõ vào áo cộc cộc rồi cười. Con sẽ nói gì, làm gì?', 'Lan has to wear a brace to school. Some classmates knock on it and laugh. What would you say and do?'),
            figure: { svg: figA3, alt: q('Một bạn mặc áo nẹp.', 'A child wearing a brace.') },
            points: [
              q('Nói các bạn dừng: đó là đồ chữa bệnh, và là người của Lan.', 'Tell them to stop: it is medical gear, and it is Lan’s body.'),
              q('Hỏi Lan cần gì, và rủ Lan chơi chung như thường.', 'Ask Lan what she needs and include her as usual.'),
              q('Vẫn bị trêu thì báo thầy cô; không ai tự gây ra chuyện vẹo.', 'If it goes on, tell a teacher; nobody brings scoliosis on themselves.')
            ],
            model: q('Con nói: “Dừng lại đi, đừng gõ vào người bạn.” Áo nẹp giữ cho lưng Lan khỏi cong thêm lúc đang lớn, và Lan đâu có làm gì sai để bị vẹo. Con hỏi Lan có muốn con đi cùng không, rồi rủ Lan chơi như mọi ngày. Nếu còn trêu, con báo cô giáo.', 'I say, “Stop, do not knock on her.” The brace keeps Lan’s curve from growing while she grows, and she did nothing wrong to get it. I ask if she wants company, then we play as usual. If the teasing goes on, I tell the teacher.'),
            explain: q('Bị trêu nhiều có thể khiến người ta bỏ đeo nẹp. Lời nói của con giúp được thật.', 'Teasing can make people stop wearing a brace. What you say truly helps.')
          }
        ],
        mission: q('Xếp chồng tám khối gỗ, dán mũi tên ở mặt trước mỗi khối. Đẩy lệch mấy khối giữa sang bên và xoay chúng một chút. Nhìn từ trước, từ bên, từ trên. Đoán trước: từ hướng nào thấy rõ các mũi tên xoay nhất?', 'Stack eight wooden blocks and stick an arrow on the front of each. Push the middle ones sideways and turn them a little. Look from the front, the side and above. Guess first: from where are the turned arrows clearest?')
      },
      review: {
        cards: [
          { id: 'b11sc-r1', front: q('Vẹo cột sống là gì?', 'What is scoliosis?'), back: q('Cột sống cong sang bên và xoay.', 'A spine that bends sideways and turns.') },
          { id: 'b11sc-r2', front: q('Phần lớn do đâu?', 'What causes most cases?'), back: q('Chưa rõ nguyên nhân.', 'Nobody knows yet.') },
          { id: 'b11sc-r3', front: q('Cặp nặng thì sao?', 'What about a heavy bag?'), back: q('Làm đau lưng, chưa thấy gây vẹo.', 'It hurts backs; not shown to cause scoliosis.') },
          { id: 'b11sc-r4', front: q('Vì sao theo dõi kĩ tuổi đang lớn?', 'Why watch closely during growth?'), back: q('Đường cong có thể tăng nhanh.', 'A curve can grow quickly.') },
          { id: 'b11sc-r5', front: q('Áo nẹp để làm gì?', 'What is a brace for?'), back: q('Giữ đường cong đừng nặng thêm.', 'To keep the curve from getting worse.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
