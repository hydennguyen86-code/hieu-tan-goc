/* Lesson: c11-pidan — Trứng bắc thảo: kiềm làm biến tính đạm, gel, FeS, NH₃ (Hoá học 11, pH, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-pidan/egg-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', AM = '#a16207', DK = '#3f4a1f';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function egg(x, y, s, c) { return '<path d="M' + x + ',' + (y - s) + ' C' + (x + s * 0.8) + ',' + (y - s) + ' ' + (x + s) + ',' + (y + s * 0.8) + ' ' + x + ',' + (y + s * 0.8) + ' C' + (x - s) + ',' + (y + s * 0.8) + ' ' + (x - s * 0.8) + ',' + (y - s) + ' ' + x + ',' + (y - s) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function jar(x, y, w, h, c) { return '<rect x="' + x + '" y="' + (y + 14) + '" width="' + w + '" height="' + (h - 14) + '" fill="' + c + '"/>' + path('M' + x + ',' + y + ' V' + (y + h) + ' H' + (x + w) + ' V' + y, INK, 3); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(egg(88, 68, 32, AM) + ball(88, 72, 13, DK) + egg(134, 74, 24, '#e2e8f0') + sep(168) + ques(284, 84), 126);

  /* learning part 1 */
  var figLye = centred(jar(58, 34, 92, 66, '#dbeafe') + big(104, 82, 'OH⁻', BL, 30), 96);
  var figPores = centred(path('M74,18 V34 M74,46 V62 M74,74 V90 M74,102 V110', INK, 7) + path('M56,40 H98 M89,33 L99,40 L89,47 M56,68 H98 M89,61 L99,68 L89,75 M56,96 H98 M89,89 L99,96 L89,103', BL, 3.5), 123);
  var figNet = centred(path('M56,40 Q74,24 92,40 Q110,56 128,40 Q142,28 150,40 M56,68 Q74,52 92,68 Q110,84 128,68 Q142,56 150,68 M56,96 Q74,80 92,96 Q110,112 128,96 Q142,84 150,96', AM, 4) + path('M74,32 V60 M110,48 V76 M140,34 V62 M74,60 V88 M110,76 V104 M140,62 V90', BL, 3), 97);

  /* learning part 2 */
  var figSulfur = centred(path('M58,46 Q74,30 90,46 Q106,62 122,46 Q136,32 150,46', AM, 5) + big(104, 100, 'S²⁻', OR, 34), 96);
  var figFeS = centred(ball(104, 64, 42, '#fbbf24') + '<circle cx="104" cy="64" r="36" fill="none" stroke="' + DK + '" stroke-width="10"/>' + big(104, 73, 'FeS', INK, 24), 96);
  var figNH3 = centred(egg(84, 84, 22, AM) + path('M72,54 Q64,44 72,34 Q80,26 72,16 M94,54 Q86,44 94,34 Q102,26 94,16', GN, 3.5) + big(136, 60, 'NH₃', GN, 24), 88);

  /* learning part 3 */
  var figPlug = centred(path('M74,18 V34 M74,46 V62 M74,74 V90 M74,102 V110', INK, 7) + ball(74, 40, 5, GY) + ball(74, 68, 5, GY) + ball(74, 96, 5, GY) + big(118, 78, 'Zn', GY, 28), 98);
  var figKeep = centred(egg(104, 70, 40, AM) + big(104, 80, 'pH', '#fff', 26), 96);

  /* questions */
  var figC1 = card(jar(58, 26, 92, 76, '#dbeafe') + egg(104, 74, 24, '#e2e8f0') + sep(166) + ques(283, 84), 126);
  var figC2 = card('<path d="M58,70 H128 Q124,98 93,98 Q62,98 58,70 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + egg(82, 54, 14, AM) + egg(106, 54, 14, AM) + path('M146,24 Q136,38 146,44 Q156,38 146,24', OR, 3) + sep(172) + ques(286, 84), 126);
  var figP1 = card(egg(84, 72, 34, AM) + big(142, 76, '100', INK, 24) + sep(178) + ques(289, 84), 126);
  var figP2 = card(egg(104, 68, 40, '#fff') + ball(104, 74, 16, '#fef9c3') + sep(166) + ques(283, 84), 126);
  var figP3 = card(rect(62, 72, 84, 28, '#64748b', 6) + path('M146,80 H158', INK, 6) + egg(88, 56, 16, '#fff') + egg(122, 56, 16, '#fff') + sep(174) + ques(287, 84), 126);
  var figP4 = card(egg(76, 76, 22, '#fff') + egg(132, 76, 22, AM) + big(76, 38, 'pH', INK, 22) + big(132, 38, 'pH', INK, 22) + sep(168) + ques(284, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(jar(60, 40, 86, 60, '#dbeafe') + path('M78,96 Q104,70 130,96', GY, 6) + sep(166) + ques(283, 84), 126);
  var figA1 = card(rect(82, 40, 36, 60, '#e0f2fe', 8) + rect(92, 26, 16, 14, BL, 2) + path('M84,64 H116', BL, 3) + sep(166) + ques(283, 84), 126);
  var figA2 = card(path('M62,34 H86 V46 H66 V40 H80 M62,70 H86 V82 H66 V76 H80', GY, 3) + path('M108,28 V100 M126,28 V100 M144,28 V100 M100,40 H152 M100,64 H152 M100,88 H152', GY, 3) + sep(170) + ques(285, 84), 126);
  var figA3 = card(rect(58, 58, 92, 40, '#fef3c7', 4) + egg(78, 56, 14, AM) + egg(104, 56, 14, '#e2e8f0') + egg(130, 56, 14, AM) + sep(168) + ques(284, 84), 126);
  var figSummary = centred(egg(104, 68, 40, AM) + ball(104, 74, 17, DK), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-pidan',
    version: 1,
    minutes: 45,
    summary: q('Vôi và soda tạo NaOH. OH⁻ qua vỏ, làm sợi đạm duỗi ra rồi nối thành lưới ngậm nước. Lưu huỳnh gặp sắt tạo màu xanh đen, NH₃ tạo mùi khai.', 'Lime and soda make NaOH. OH⁻ enters and opens protein threads, which join in a wet net. Sulfur and iron give dark green; NH₃ the sharp smell.'),
    terms: [q('kiềm', 'alkali'), q('biến tính đạm', 'protein denaturation'), q('gel', 'gel'), q('iron(II) sulfide', 'iron(II) sulfide')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tinh Hoa Nghề Xưa', verified: '2026-12-27', title: q('Trứng bắc thảo kiểu xưa: nước trà, vôi, tro', 'Century eggs the old way: tea, lime and ash (Vietnamese)'), url: 'https://www.youtube.com/watch?v=x3t7LqY5zQE' },
      { kind: 'video', lang: 'en', source: 'Reactions', verified: '2026-12-27', title: q('Trứng bắc thảo là gì? (tiếng Anh)', 'What are century eggs?'), url: 'https://www.youtube.com/watch?v=NL8kMj-GlLs' }
    ],
    steps: {
      hook: {
        scenario: q('Con bóc một quả trứng bắc thảo. Lòng trắng trong như thạch màu trà, lòng đỏ xanh đen. Quả trứng này chưa từng gặp lửa.', 'You peel a century egg. The white is clear jelly the colour of tea, the yolk dark green. This egg has never met a fire.'),
        prompt: q('Vậy cái gì làm nó đông lại?', 'So what made it set?'),
        figure: { svg: figHook, alt: q('Trứng bắc thảo bổ đôi.', 'A century egg cut open.') },
        options: [
          { text: q('Để lâu nên khô lại', 'It dried out with age') },
          { text: q('Phơi nắng nhiều ngày', 'Days in the sun') },
          { text: q('Chất kiềm thấm qua vỏ', 'Alkali soaking through the shell') }
        ],
        answer: 2,
        reveal: q('Người ta ủ trứng với vôi, soda, tro và muối. Hỗn hợp này sinh ra kiềm mạnh. Kiềm lách qua những lỗ rất nhỏ trên vỏ. Bên trong, nó làm các sợi đạm đang cuộn tròn bung ra, rồi móc vào nhau thành tấm lưới ngậm nước. Thế là lòng trắng đông lại, không cần lửa.', 'The eggs are packed in lime, soda, ash and salt. This mix makes a strong alkali, which slips through tiny holes in the shell. Inside, it makes curled protein threads open and hook together in a net that holds water. So the white sets with no fire.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-pidan/egg-lab',
        tasks: [
          { id: 'c11bt-t1', auto: true, text: q('Mở Ai làm đạm đông lại. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What set the protein. Get 4 cases right on the first guess.') },
          { id: 'c11bt-t2', auto: true, text: q('Mở Dấu vết này do đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What left this sign. Get 4 cases right on the first guess.') },
          { id: 'c11bt-t3', auto: false, text: q('Hỏi người nấu ăn trong nhà: món nào có vắt chanh hay giấm vào thịt cá? Thịt đổi màu ra sao? Kể rồi đánh dấu.', 'Ask whoever cooks at home: which dishes put lime or vinegar on meat or fish? How does its colour change? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Kiềm làm việc của lửa', 'Alkali does the work of fire'), items: [
              { svg: figLye, alt: q('Hũ có ion OH⁻.', 'A jar with OH⁻ ions.'), text: q('**Vôi** và **soda** gặp nước sinh ra **NaOH**, một kiềm mạnh có nhiều **ion OH⁻**.', '**Lime** and **soda** in water make **NaOH**, a strong alkali full of **OH⁻ ions**.') },
              { svg: figPores, alt: q('Mũi tên đi qua lỗ trên vỏ.', 'Arrows passing holes in the shell.'), text: q('Vỏ trứng có **rất nhiều lỗ nhỏ**. OH⁻ **thấm vào** từng chút, ngày này qua ngày khác.', 'A shell has **a great many tiny holes**. OH⁻ **soaks in** bit by bit, day after day.') },
              { svg: figNet, alt: q('Các sợi nối nhau thành lưới.', 'Threads joined in a net.'), text: q('Sợi đạm đang **cuộn tròn** thì **bung ra**, rồi **nối thành lưới** giữ nước: đó là **gel**.', '**Curled** protein threads **open up**, then **join in a net** that holds water: a **gel**.') }
          ] },
          { type: 'check', question: mc('c11bt-c1', 'predict',
            q('Trứng ngâm trong nước kiềm quá lâu, kiềm cứ thấm vào mãi. Lòng trắng đang dai như thạch sẽ ra sao?', 'An egg stays in the alkali far too long, and more keeps soaking in. What becomes of its firm, jelly-like white?'),
            [
              [q('Càng lúc càng cứng như đá', 'It gets as hard as stone'), q('Kiềm chỉ biết nối thôi sao?', 'Is joining all that alkali can do?')],
              [q('Mềm nhũn rồi chảy lỏng trở lại', 'It goes soft, then runny again'), q('Quá nhiều kiềm thì lưới bị cắt vụn.', 'Too much alkali chops the net to bits.'), true],
              [q('Vẫn y như vậy', 'It stays the same'), q('Kiềm vẫn đang vào mà không có gì đổi sao?', 'With alkali still coming in, would nothing change?')],
              [q('Nở ra thành một quả trứng to gấp đôi, đội vỏ lên rồi lăn ra khỏi hũ đi tìm con vịt mẹ của nó', 'It swells to twice the size, lifts off its shell and rolls out of the jar to look for its mother duck'), q('Vỏ trứng có nở theo được không?', 'Can a shell stretch like that?')]
            ],
            q('Vì vậy thợ phải canh ngày rất kĩ: sớm quá thì chưa đông, trễ quá thì hư.', 'So makers count the days with care: too early and it has not set, too late and it is spoiled.'),
            { svg: figC1, alt: q('Trứng nằm trong hũ nước kiềm.', 'An egg in a jar of alkali.') }) },
          { type: 'chain', title: q('Màu lạ, mùi lạ', 'Odd colour, odd smell'), items: [
              { svg: figSulfur, alt: q('Sợi đạm nhả ra ion S²⁻.', 'A protein thread giving off S²⁻ ions.'), text: q('Kiềm bẻ một phần đạm có **lưu huỳnh**, nhả ra **ion sulfide**.', 'Alkali breaks some protein that holds **sulfur** and sets **sulfide ions** free.') },
              { svg: figFeS, alt: q('Lòng đỏ có viền FeS.', 'A yolk with a ring of FeS.'), text: q('Sulfide gặp **sắt** trong lòng đỏ, thành **FeS** màu **xanh đen**.', 'Sulfide meets **iron** in the yolk and becomes **FeS**, which looks **dark green**.') },
              { svg: figNH3, alt: q('Khí NH₃ bay lên từ quả trứng.', 'NH₃ gas rising from the egg.'), text: q('Đạm bị cắt nhỏ còn nhả ra khí **NH₃**, có **mùi khai**.', 'Protein cut into bits also gives off **NH₃** gas with a **sharp smell**.') }
          ] },
          { type: 'check', question: mc('c11bt-c2', 'explain',
            q('Nhiều người chấm trứng bắc thảo với chút giấm. Mùi khai giảm hẳn. Vì sao?', 'Many people dip century egg in a little vinegar. The sharp smell drops at once. Why?'),
            [
              [q('Giấm làm mũi bị tê', 'Vinegar numbs the nose'), q('Vậy con có còn ngửi được mùi giấm không?', 'Then could you still smell the vinegar?')],
              [q('Giấm làm trứng tươi lại', 'Vinegar makes it fresh again'), q('Lòng trắng có trở lại lỏng trong không?', 'Does the white turn raw again?')],
              [q('Axit giữ NH₃ lại ở dạng muối, không bay lên nữa', 'The acid holds the NH₃ as a salt, so it cannot rise'), q('NH₃ là base, gặp axit thì thành ion NH₄⁺.', 'NH₃ is a base; with acid it becomes the ion NH₄⁺.'), true],
              [q('Vì mùi khai rất ghét mùi chua, hai bên cãi nhau một hồi rồi mùi khai giận dỗi bỏ đi sang nhà hàng xóm', 'The sharp smell cannot stand sour things, so the two quarrel until it storms off to the house next door'), q('Mùi có biết giận không?', 'Can a smell take offence?')]
            ],
            q('Nước chanh rửa mùi tanh của cá cũng theo cách này, vì mùi tanh là do các amine.', 'Lemon juice takes away a fishy smell in the same way, as that smell comes from amines.'),
            { svg: figC2, alt: q('Chén trứng và giọt giấm.', 'A bowl of eggs and a drop of vinegar.') }) },
          { type: 'chain', title: q('Canh cho vừa', 'Getting it just right'), items: [
              { svg: figPlug, alt: q('Muối kẽm bít lỗ trên vỏ.', 'Zinc salts blocking holes in the shell.'), text: q('Người ta thêm **muối kim loại** như **kẽm** để kiềm vào **chậm lại**. Xưa có nơi dùng **chì**, rất độc.', 'Makers add **metal salts** such as **zinc** to **slow** the alkali. Some once used **lead**, which is very toxic.') },
              { svg: figKeep, alt: q('Quả trứng có chữ pH.', 'An egg marked pH.'), text: q('Bên trong **mặn** và **pH cao**, nhiều vi khuẩn **khó sống**. Nhưng trứng vẫn có **hạn dùng**.', 'Inside it is **salty** with a **high pH**, so many bacteria **struggle**. Still, it has a **use-by date**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gộp nhiều phản ứng làm một. Màu nâu còn do trà và do đường phản ứng với đạm; muối kim loại làm việc ra sao vẫn đang được nghiên cứu.', 'We lump many reactions together. Tea, and sugar reacting with protein, add brown; how metal salts work is still studied.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: đạm bị đổi bởi nhiệt, axit hay kiềm? Màu và mùi từ nguyên tố nào?', 'Ask: was the protein changed by heat, acid or alkali? Which elements give the colour and smell?') },
        keyPoints: [
          { svg: figNet, alt: q('Kiềm thay lửa.', 'Alkali for fire.'), text: q('Sợi đạm duỗi ra, nối thành lưới ngậm nước.', 'Protein threads open and join in a wet net.') },
          { svg: figFeS, alt: q('Màu xanh đen.', 'Dark green.'), text: q('Lưu huỳnh gặp sắt thành FeS.', 'Sulfur meets iron and makes FeS.') },
          { svg: figNH3, alt: q('Mùi khai.', 'The sharp smell.'), text: q('Khí NH₃; chút giấm là bớt.', 'NH₃ gas; a little vinegar helps.') }
        ],
        links: [
          { lesson: 'c11-ph', note: q('Con đã biết mỗi bậc pH là mười lần. Trứng bắc thảo cho thấy vài bậc ấy đủ làm đông cả lòng trắng.', 'You know each step of pH is tenfold. A century egg shows that a few steps can set a whole egg white.') },
          { lesson: 'c12-protein', note: q('Lên lớp 12 con sẽ gặp kĩ hơn các sợi đạm và cách chúng đổi dạng.', 'In grade 12 you will look more closely at protein threads and how they change shape.') }
        ]
      },
      practice: {
        questions: [
          mc('c11bt-p1', 'find-error',
            q('Bạn nói: “Gọi là trứng trăm năm vì phải chôn dưới đất cả trăm năm.” Nhầm ở đâu?', 'A friend says, “It is called a hundred-year egg because it is buried for a hundred years.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Vậy ai chôn những quả bán ở chợ hôm nay?', 'Then who buried the ones on sale today?')],
              [q('Phải nói là một ngàn năm', 'It should say a thousand years'), q('Càng lâu hơn thì có hợp lí hơn không?', 'Is an even longer time more likely?')],
              [q('Phải nói là trứng của loài vịt sống được trăm tuổi, mỗi năm chỉ đẻ một quả đúng vào đêm giao thừa', 'It should say it is laid by ducks that live a hundred years and lay a single egg each New Year’s Eve'), q('Có loài vịt nào sống lâu vậy không?', 'Is there any duck that lives so long?')],
              [q('Đó chỉ là tên gọi; ủ chừng vài tuần đến vài tháng là được', 'It is just a name; a few weeks to a few months is enough'), q('Kiềm mạnh làm việc nhanh hơn thời gian.', 'Strong alkali works faster than time.'), true]
            ],
            q('Màu sẫm làm quả trứng trông cổ xưa, nên cái tên nghe rất hợp.', 'Its dark colour looks ancient, so the name seems to fit.'),
            { svg: figP1, alt: q('Trứng bắc thảo và số 100.', 'A century egg and the number 100.') }),
          mc('c11bt-p2', 'what-if',
            q('Giả sử có loại trứng mà lòng đỏ hoàn toàn không có sắt. Đem ủ kiềm như thường thì sao?', 'Suppose there were eggs with no iron at all in the yolk. What if you cured them in alkali as usual?'),
            [
              [q('Trứng không đông được', 'They could not set'), q('Sắt có làm lòng trắng đông không?', 'Is it iron that sets the white?')],
              [q('Trứng thành nam châm', 'They would become magnets'), q('Thiếu sắt thì lấy gì làm nam châm?', 'A magnet made without iron?')],
              [q('Vẫn đông và có mùi, nhưng lòng đỏ không ngả xanh đen', 'They would set and smell, but the yolk would not go dark green'), q('Thiếu một nửa nguyên liệu của chất màu.', 'Half of what makes the colour is missing.'), true],
              [q('Lòng đỏ sẽ buồn vì thiếu chất, rồi xin lòng trắng cho mượn một ít sắt để hai bên cùng có màu đẹp như nhau', 'The yolk would feel sad and ask the white to lend it some iron so that both could have a fine colour'), q('Lòng đỏ có biết xin không?', 'Can a yolk ask for things?')]
            ],
            q('Lòng trắng có rất ít sắt, nên nó chỉ ngả nâu trong chứ không xanh đen.', 'The white has very little iron, so it turns clear brown and not dark green.'),
            { svg: figP2, alt: q('Trứng có lòng đỏ nhạt.', 'An egg with a pale yolk.') }),
          mc('c11bt-p3', 'explain',
            q('Trứng luộc mười phút rồi thả ngay vào nước lạnh thì lòng đỏ ít bị viền xanh. Vì sao?', 'Boil an egg for ten minutes, drop it straight into cold water, and the yolk gets less of a green ring. Why?'),
            [
              [q('Nước lạnh rửa trôi màu xanh', 'Cold water washes the green off'), q('Nước có chui qua vỏ vào tận lòng đỏ không?', 'Does water get through to the yolk?')],
              [q('Nguội nhanh thì ít khí lưu huỳnh sinh ra và đi tới lòng đỏ hơn', 'Cooling fast means less sulfur gas forms and reaches the yolk'), q('Nóng càng lâu, phản ứng càng nhiều.', 'Longer heat, more reaction.'), true],
              [q('Lòng đỏ co lại trốn mất', 'The yolk shrinks away and hides'), q('Bổ ra thì lòng đỏ còn đó không?', 'Cut it open: is the yolk still there?')],
              [q('Vỏ trứng dày lên', 'The shell gets thicker'), q('Vỏ dày thì liên quan gì tới màu bên trong?', 'What has the shell to do with the colour inside?')]
            ],
            q('Viền xanh trông không đẹp nhưng ăn được, không độc.', 'The green ring looks odd but is safe to eat.'),
            { svg: figP3, alt: q('Nồi trứng.', 'A pan of eggs.') }),
          {
            id: 'c11bt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lòng trắng trứng để vài ngày có pH bằng 9. Ủ kiềm xong, pH đo được 12. Nồng độ ion OH⁻ đã tăng lên gấp mấy lần?', 'The white of an egg a few days old has pH 9. After curing it measures pH 12. How many times greater is the concentration of OH⁻ ions?'),
            figure: { svg: figP4, alt: q('Hai quả trứng, trước và sau khi ủ.', 'Two eggs, before and after curing.') },
            answer: 1000, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 3, feedback: q('Đó là hiệu của hai pH. Mỗi bậc pH là gấp mấy lần?', 'That is the gap in pH. What does one step of pH mean?') },
              { value: 30, feedback: q('Các bậc nhân với nhau hay cộng lại?', 'Do the steps multiply or add?') }
            ],
            wrongFeedback: q('Mỗi bậc pH thì OH⁻ đổi 10 lần.', 'Each step of pH changes OH⁻ by a factor of 10.'),
            hint: q('Ba bậc: 10 × 10 × 10.', 'Three steps: 10 × 10 × 10.'),
            explain: q('Chỉ vài bậc pH thôi mà khác nhau cả ngàn lần. Vì vậy đừng coi thường nước kiềm.', 'Just a few steps of pH, yet a thousandfold change. So never take alkali lightly.')
          },
          {
            id: 'c11bt-p5', type: 'order', kind: 'predict',
            prompt: q('Lòng trắng đông trong kiềm: xếp thứ tự.', 'How the white sets in alkali: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Vôi và soda gặp nước, sinh ra NaOH', 'Lime and soda meet water and make NaOH') },
              { text: q('Ion OH⁻ qua các lỗ nhỏ trên vỏ', 'OH⁻ ions pass the tiny holes in the shell') },
              { text: q('Sợi đạm cuộn tròn bung ra', 'Curled protein threads open up') },
              { text: q('Các sợi nối thành lưới ngậm nước', 'The threads join in a net that holds water') }
            ],
            wrongFeedback: q('Kiềm phải có trước rồi mới vào được trong.', 'The alkali has to exist before it can get in.'),
            hint: q('Tạo kiềm, vào vỏ, duỗi, nối.', 'Make, enter, open, join.'),
            explain: q('Luộc trứng cũng có hai bước cuối, chỉ khác là nhiệt làm sợi đạm bung ra.', 'Boiling shares the last two steps; there it is heat that opens the threads.')
          },
          mc('c11bt-p6', 'compute',
            q('Cho 212 g soda Na₂CO₃ (M = 106) phản ứng hết với vôi tôi: Ca(OH)₂ + Na₂CO₃ → CaCO₃ + 2NaOH. Thu được bao nhiêu gam NaOH (M = 40)?', 'Let 212 g of soda Na₂CO₃ (M = 106) react fully with slaked lime: Ca(OH)₂ + Na₂CO₃ → CaCO₃ + 2NaOH. How many grams of NaOH (M = 40) form?'),
            [
              [q('160 g', '160 g'), q('2 mol soda cho 4 mol NaOH.', '2 mol of soda give 4 mol of NaOH.'), true],
              [q('80 g', '80 g'), q('Con quên hệ số đứng trước NaOH.', 'You left out the number in front of NaOH.')],
              [q('424 g', '424 g'), q('Con nhân thẳng khối lượng. Phải đổi ra mol trước.', 'You doubled the mass. Turn it into moles first.')],
              [q('40 g', '40 g'), q('Con chia cho hệ số thay vì nhân.', 'You divided by the number instead of multiplying.')]
            ],
            q('CaCO₃ là chất bột trắng lắng xuống đáy, chính là đá vôi.', 'CaCO₃ is the white powder that settles: it is limestone.'),
            { svg: figP6, alt: q('Hũ phản ứng có chất rắn ở đáy.', 'A jar with a solid at the bottom.') })
        ]
      },
      apply: {
        intro: q('Chai nước tro trong bếp, hộp kẹp giấy, và nồi cháo của bà.', 'A bottle of lye in the kitchen, a box of paper clips, and grandma’s porridge.'),
        questions: [
          mc('c11bt-a1', 'real-world',
            q('Nước tro tàu để nấu bánh được rót vào chai nước suối. Em nhỏ uống nhầm một ngụm, kêu rát họng. Con làm gì?', 'Lye water for making cakes was kept in a drinking-water bottle. A small child takes a gulp and cries that their throat burns. What do you do?'),
            [
              [q('Lấy chai đó ra xa, cho súc miệng rồi nhổ, không gây nôn, gọi 115 ngay', 'Take the bottle away, have them rinse and spit, do not cause vomiting, and call 115 at once'), q('Nôn thì kiềm đi qua họng thêm lần nữa.', 'Vomiting brings the alkali through the throat again.'), true],
              [q('Móc họng cho em nôn ra hết thật nhanh, rồi cho em nằm ngủ một giấc đến chiều, khi nào em dậy thì hỏi thăm lại', 'Put a finger down the child’s throat to bring it all up fast, then let them sleep until the afternoon and ask how they feel'), q('Kiềm đi ngược lên thì họng ra sao?', 'What happens to the throat on the way back up?')],
              [q('Cho uống giấm để trung hoà', 'Give vinegar to neutralise it'), q('Phản ứng ấy toả nhiệt ngay trong họng thì sao?', 'What if that reaction gives off heat in the throat?')],
              [q('Chờ xem có sao không', 'Wait and see'), q('Bỏng bên trong có nhìn thấy từ ngoài không?', 'Can you see a burn inside?')]
            ],
            q('Đừng bao giờ đựng hoá chất trong chai nước uống. Văng vào mắt thì xả nước sạch liên tục ít nhất 15 phút rồi đi viện.', 'Never keep chemicals in a drinks bottle. If it gets in the eye, rinse with clean water for at least 15 minutes, then go to hospital.'),
            { svg: figA1, alt: q('Chai nước không nhãn.', 'A bottle with no label.') }),
          mc('c11bt-a2', 'connect',
            q('Con có một hộp kẹp giấy. Con bẻ thẳng từng cái, rồi móc chúng với nhau thành tấm lưới. Lưới giữ được cả trái banh nước. Giống điều gì trong bài?', 'You have a box of paper clips. You straighten each, then hook them into a net. The net can hold a water ball. What in the lesson is this like?'),
            [
              [q('Lòng đỏ ngả màu', 'The yolk changing colour'), q('Kẹp giấy có đổi màu không?', 'Do the clips change colour?')],
              [q('Mùi khai bay lên', 'The sharp smell rising'), q('Có thứ gì bay đi không?', 'Does anything fly off?')],
              [q('Lỗ trên vỏ bị bít lại', 'The holes in the shell being blocked'), q('Con đang bít lỗ hay đang móc nối?', 'Are you blocking holes, or hooking things up?')],
              [q('Lòng trắng lỏng thành thạch: chuỗi đạm mở ra, bám vào nhau, giữ nước', 'Runny white turning to jelly: protein chains open, cling together and trap water'), q('Kẹp thẳng là sợi, móc là chỗ nối.', 'Straight clips are threads, hooks are the joins.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: con phải tự tay móc từng cái, còn sợi đạm va vào nhau rồi tự dính.', 'The picture breaks at one point: you hook each clip by hand, while protein threads bump and stick by themselves.'),
            { svg: figA2, alt: q('Kẹp giấy và tấm lưới.', 'Paper clips and a net.') }),
          {
            id: 'c11bt-a3', type: 'open', kind: 'explain',
            prompt: q('Bà nhờ con mua trứng bắc thảo về nấu cháo. Ở chợ có rổ trứng không nhãn, siêu thị có hộp ghi rõ nơi làm. Con chọn và để ý những gì?', 'Grandma asks you to buy century eggs for porridge. The market has a basket with no label; the shop has a box naming the maker. What do you choose and look for?'),
            figure: { svg: figA3, alt: q('Hộp trứng.', 'A box of eggs.') },
            points: [
              q('Nguồn gốc: có nơi sản xuất, hạn dùng, ghi không dùng chì.', 'Source: a maker, a use-by date, and a note that no lead was used.'),
              q('Nhìn và ngửi: vỏ không nứt, thạch còn dai; chảy nhớt hay thối thì bỏ.', 'Look and smell: no cracks, firm jelly; if slimy or rotten, throw it out.'),
              q('Ăn vừa phải: trứng mặn, nhiều kiềm; em bé và người bệnh thận nên hỏi bác sĩ.', 'Eat in moderation: salty and alkaline; babies and kidney patients should ask a doctor.')
            ],
            model: q('Con lấy hộp có tên nơi làm, còn hạn, ghi không dùng chì. Về nhà con xem vỏ có nứt không. Bóc ra, thạch phải trong và dai. Quả nào chảy nhớt hay có mùi thối thì con bỏ, không tiếc. Mỗi người con chia một ít thôi vì trứng khá mặn. Em bé thì con để bà hỏi bác sĩ trước.', 'I take the box that names its maker, is in date and says no lead was used. At home I check for cracks. Inside, the jelly should be clear and firm. Any egg that is slimy or smells rotten goes in the bin. I give everyone a small share, as it is quite salty. For the baby, we ask a doctor first.'),
            explain: q('Nhãn không bảo đảm tuyệt đối, nhưng có nơi sản xuất thì khi có chuyện còn biết đường hỏi.', 'A label is no full guarantee, but with a named maker you know whom to ask if something goes wrong.')
          }
        ],
        mission: q('Nhờ người lớn luộc hai quả trứng. Vớt quả thứ nhất sau 10 phút, thả ngay vào nước lạnh. Để quả thứ hai sôi 25 phút rồi cho nguội từ từ. Đoán trước: quả nào có viền xanh rõ hơn? Bổ ra xem. Đừng tự ủ trứng bằng vôi hay xút.', 'Ask an adult to boil two eggs. Take the first out after 10 minutes and drop it in cold water. Boil the second for 25 minutes and let it cool slowly. Guess first: which has the clearer green ring? Cut them open. Do not cure eggs with lime or caustic soda yourself.')
      },
      review: {
        cards: [
          { id: 'c11bt-r1', front: q('Cái gì làm trứng bắc thảo đông?', 'What sets a century egg?'), back: q('Kiềm mạnh làm đạm đổi dạng.', 'Strong alkali reshapes the protein.') },
          { id: 'c11bt-r2', front: q('Gel là gì?', 'What is a gel?'), back: q('Lưới sợi giữ nước bên trong.', 'A net of threads holding water.') },
          { id: 'c11bt-r3', front: q('Màu xanh đen là chất gì?', 'What is the dark green?'), back: q('FeS, do sắt gặp lưu huỳnh.', 'FeS, from iron and sulfur.') },
          { id: 'c11bt-r4', front: q('Vì sao giấm làm bớt mùi khai?', 'Why does vinegar cut the smell?'), back: q('Axit giữ NH₃ thành muối.', 'Acid holds NH₃ as a salt.') },
          { id: 'c11bt-r5', front: q('Uống nhầm nước tro thì sao?', 'Someone swallows lye?'), back: q('Không gây nôn, gọi 115 ngay.', 'Do not cause vomiting; call 115 at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
