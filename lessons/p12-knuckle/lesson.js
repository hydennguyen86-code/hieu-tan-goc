/* Lesson: p12-knuckle — Bẻ khớp ngón tay: áp suất giảm, khí hoà tan tách thành hốc khí (Vật lí 12, khí lí tưởng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-knuckle/joint-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', FL = '#fde68a';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function joint(g, f) { return rect(98 - g, 36, 12 + 2 * g, 56, f || FL, 6) + rect(56, 46, 46 - g, 36, '#ffffff', 14) + rect(106 + g, 46, 46 - g, 36, '#ffffff', 14); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(56, 50, 100, 26, SK, 13) + path('M92,54 V72 M124,54 V72', INK, 2.5) + path('M108,38 V22 M92,40 L82,28 M124,40 L134,28', OR, 5) + sep(174) + ques(287, 84), 126);

  /* learning part 1 */
  var figJoint = centred(joint(0), 96);
  var figGas = centred(rect(60, 28, 88, 72, FL, 8) + ball(80, 48, 4, '#ffffff') + ball(104, 44, 4, '#ffffff') + ball(130, 52, 4, '#ffffff') + ball(90, 74, 4, '#ffffff') + ball(118, 78, 4, '#ffffff') + ball(136, 84, 4, '#ffffff'), 96);
  var figPull = centred(joint(8) + path('M76,106 H56 M64,99 L55,106 L64,113 M132,106 H152 M144,99 L153,106 L144,113', BL, 4), 96);

  /* learning part 2 */
  var figPop = centred(joint(10) + ball(104, 64, 9, '#bae6fd') + path('M104,28 V16 M88,30 L80,20 M120,30 L128,20', OR, 4), 96);
  var figStay = centred(ball(72, 64, 15, '#bae6fd') + path('M92,64 H102 M97,59 L103,64 L97,69', INK, 3) + ball(118, 64, 8, '#bae6fd') + path('M130,64 H138 M134,60 L139,64 L134,68', INK, 3) + ball(150, 64, 3, '#bae6fd'), 95);
  var figScan = centred(rect(56, 24, 98, 80, INK, 6) + rect(66, 50, 34, 28, GY, 10) + rect(112, 50, 34, 28, GY, 10) + '<rect x="103" y="50" width="6" height="28" fill="#ffffff"/>', 95);

  /* learning part 3 */
  var figSafe = centred(rect(56, 50, 60, 26, SK, 13) + path('M76,54 V72 M96,54 V72', INK, 2.5) + path('M126,64 L136,74 L154,50', GN, 6), 94);
  var figProp = centred(ball(104, 64, 8, GY) + '<path d="M104,54 Q88,34 104,20 Q120,34 104,54 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/><path d="M112,70 Q136,70 140,92 Q116,94 112,70 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/><path d="M96,70 Q72,70 68,92 Q92,94 96,70 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + ball(130, 30, 4, '#ffffff') + ball(148, 74, 4, '#ffffff') + ball(76, 58, 4, '#ffffff'), 90);

  /* questions */
  function syringe(x) { return rect(x, 50, 62, 28, '#fecaca', 3) + path('M' + (x - 14) + ',64 H' + x, INK, 5) + path('M' + (x + 62) + ',64 H' + (x + 84) + ' M' + (x + 84) + ',52 V76', INK, 5); }
  var figC1 = card(syringe(70) + sep(174) + ques(287, 84), 126);
  var figC2 = card(rect(56, 44, 100, 26, SK, 13) + path('M92,48 V66 M124,48 V66', INK, 2.5) + ball(104, 94, 13, '#ffffff') + path('M104,86 V94 H110', INK, 3) + sep(174) + ques(287, 84), 126);
  var figP1 = card(rect(56, 46, 46, 36, '#ffffff', 14) + rect(106, 46, 46, 36, '#ffffff', 14) + sep(172) + ques(286, 84), 126);
  var figP2 = card(joint(4, '#e2e8f0') + sep(170) + ques(285, 84), 126);
  var figP3 = card(joint(6) + path('M96,106 H112 M96,100 V112 M112,100 V112', RD, 3) + sep(170) + ques(285, 84), 126);
  var figP4 = card(rect(70, 50, 62, 28, '#ffffff', 3) + path('M56,64 H70', INK, 5) + path('M132,64 H154 M154,52 V76', INK, 5) + sep(174) + ques(287, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M92,20 H116 V36 Q130,44 130,58 V104 H78 V58 Q78,44 92,36 Z', INK, 4) + ball(94, 82, 4, '#ffffff') + ball(112, 70, 4, '#ffffff') + ball(102, 58, 4, '#ffffff') + sep(166) + ques(283, 84), 126);
  var figA1 = card(path('M62,92 L98,72 L112,44', INK, 26) + path('M62,92 L98,72 L112,44', SK, 20) + '<circle cx="98" cy="70" r="15" fill="#c084fc" stroke="' + INK + '" stroke-width="2.5"/>' + sep(168) + ques(284, 84), 126);
  var figA2 = card(rect(64, 26, 14, 78, '#e2e8f0', 2) + '<path d="M80,40 Q104,44 104,64 Q104,84 80,88 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>' + path('M106,64 H140 M132,57 L141,64 L132,71', OR, 5) + sep(168) + ques(284, 84), 126);
  var figA3 = card(ball(104, 38, 17, SK) + path('M104,56 V70 M72,106 Q72,72 104,72 Q136,72 136,106', INK, 5) + path('M132,30 Q150,44 134,60 M144,56 L133,61 L133,49', RD, 4) + sep(170) + ques(285, 84), 126);
  var figSummary = centred(joint(10) + ball(104, 64, 9, '#bae6fd'), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-knuckle',
    version: 1,
    minutes: 45,
    summary: q('Kéo ngón tay, hai mặt khớp bật ra, áp suất trong dịch khớp tụt mạnh. Khí hoà tan tách ra thành một hốc, kêu rắc, rồi tan lại sau chừng hai mươi phút.', 'Pull a finger and the joint faces snap apart; fluid pressure plunges. Gas comes out as a pocket with a crack, then dissolves in some twenty minutes.'),
    terms: [q('áp suất', 'pressure'), q('khí hoà tan', 'dissolved gas'), q('dịch khớp', 'joint fluid'), q('hốc khí', 'gas pocket')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Đếm Thử Xem', verified: '2026-12-27', title: q('Vì sao bẻ ngón tay kêu rắc, bẻ lại ngay thì im?', 'Why does a knuckle crack once, then go silent? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=5_2QtZ42PEA' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vì sao khớp ngón tay kêu? (tiếng Anh)', 'Why do your knuckles pop?'), url: 'https://www.youtube.com/watch?v=IjiKUmfaZr4' }
    ],
    steps: {
      hook: {
        scenario: q('Nam kéo ngón trỏ: rắc! Kéo lại liền thì im re. Ăn cơm xong kéo lần nữa, lại rắc. Bà nhăn mặt: “Coi chừng gãy xương.”', 'Nam pulls his index finger: crack! He pulls again at once: silence. After dinner he tries once more: crack. Grandma frowns, “You will break a bone.”'),
        prompt: q('Cái gì kêu trong ngón tay?', 'What cracks inside the finger?'),
        figure: { svg: figHook, alt: q('Một ngón tay phát ra tiếng.', 'A finger making a sound.') },
        options: [
          { text: q('Hai đầu xương quẹt nhau', 'Two bone ends scraping') },
          { text: q('Sợi gân bị đứt', 'A tendon snapping') },
          { text: q('Khí trong khớp bật ra thành hốc', 'Gas in the joint popping into a pocket') }
        ],
        answer: 2,
        reveal: q('Giữa hai đốt xương là một túi kín chứa chất lỏng trơn, có khí hoà tan. Khi kéo, hai mặt khớp dính nhau rồi bật ra rất nhanh, áp suất tụt mạnh. Khí tách ra thành một hốc và ta nghe tiếng rắc. Hốc khí còn đó thì chưa kêu lại được, phải đợi nó tan.', 'Between two finger bones lies a sealed pouch of slippery fluid with gas dissolved in it. Pulled, the faces cling and then snap apart, and pressure plunges. Gas comes out as a pocket, and we hear a crack. While that pocket lasts it cannot crack again.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-knuckle/joint-lab',
        tasks: [
          { id: 'p12kn-t1', auto: true, text: q('Mở Áp suất đổi thế nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does pressure change. Get 4 cases right on the first guess.') },
          { id: 'p12kn-t2', auto: true, text: q('Mở Khớp này sao rồi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How is this joint. Get 4 cases right on the first guess.') },
          { id: 'p12kn-t3', auto: false, text: q('Từ từ vặn nắp một chai nước ngọt, nhìn trong chai trước và sau tiếng xì. Con thấy gì khác? Kể rồi đánh dấu.', 'Slowly twist open a soda bottle, looking inside before and after the hiss. What changes? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bên trong khớp', 'Inside a joint'), items: [
              { svg: figJoint, alt: q('Hai đầu xương, giữa có chất lỏng.', 'Two bone ends with fluid between.'), text: q('Hai đầu xương có **sụn trơn**, nằm trong một **túi kín** chứa **dịch khớp**.', 'Two bone ends coated in **slippery cartilage** sit in a **sealed pouch** of **joint fluid**.') },
              { svg: figGas, alt: q('Chất lỏng có khí hoà tan.', 'Fluid with dissolved gas.'), text: q('Trong dịch khớp có **khí hoà tan**, như nước ngọt **chưa mở nắp**: có mà không thấy.', 'Joint fluid has **dissolved gas**, like **unopened** soda: it is there but out of sight.') },
              { svg: figPull, alt: q('Hai đầu xương bị kéo ra.', 'Bone ends being pulled apart.'), text: q('Kéo ngón tay thì **khoang khớp rộng ra**. Rộng ra mà vẫn kín thì **áp suất giảm**.', 'Pulling makes the **space wider**. Wider yet still sealed means **lower pressure**.') }
          ] },
          { type: 'check', question: mc('p12kn-c1', 'predict',
            q('Hút nước ngọt có ga vào ống tiêm không kim, bịt kín đầu, rồi kéo mạnh pít tông. Con thấy gì?', 'Draw fizzy drink into a needle-free syringe, block the tip and pull the plunger hard. What do you see?'),
            [
              [q('Nước đổi thành màu xanh', 'The drink turns blue'), q('Kéo pít tông có thêm phẩm màu không?', 'Does pulling add dye?')],
              [q('Rất nhiều bọt hiện ra trong nước', 'Lots of bubbles appear in the drink'), q('Áp suất thấp thì chất lỏng giữ được ít khí hơn.', 'At low pressure a liquid holds less gas.'), true],
              [q('Nước đông thành đá', 'The drink freezes'), q('Có ai làm lạnh nó không?', 'Did anyone chill it?')],
              [q('Mấy phân tử khí rủ nhau nắm tay nhảy vòng tròn, làm ống tiêm quay tít rồi bay khỏi tay con lên trần nhà', 'The gas molecules hold hands and dance in a ring, so the syringe spins out of your hand up to the ceiling'), q('Ống tiêm có tự bay được không?', 'Can a syringe fly by itself?')]
            ],
            q('Thả pít tông về, phần lớn bọt lại tan vào nước. Áp suất quyết định khí ở trong hay ở ngoài.', 'Let the plunger go back and most bubbles dissolve again. Pressure decides whether gas stays in or comes out.'),
            { svg: figC1, alt: q('Ống tiêm chứa nước ngọt.', 'A syringe of fizzy drink.') }) },
          { type: 'chain', title: q('Khoảnh khắc kêu rắc', 'The moment of the crack'), items: [
              { svg: figPop, alt: q('Hốc khí hiện ra ở giữa.', 'A gas pocket appearing in the middle.'), text: q('Hai mặt khớp đang dính bỗng **bật ra**. Áp suất tụt, khí tách thành **một hốc**: **rắc!**', 'The clinging faces suddenly **snap apart**. Pressure plunges and gas forms **a pocket**: **crack!**') },
              { svg: figStay, alt: q('Bọt nhỏ dần rồi mất.', 'A bubble shrinking away.'), text: q('Khí ở lại một lúc rồi **từ từ tan** vào dịch khớp, mất chừng **hai mươi phút**.', 'The gas lingers, then **slowly dissolves** into the fluid, over about **twenty minutes**.') },
              { svg: figScan, alt: q('Ảnh chụp có vệt sáng giữa khớp.', 'A scan with a bright line in the joint.'), text: q('Các nhà khoa học **quay phim ngón tay** bằng máy MRI: hốc khí hiện ra **đúng lúc** có tiếng.', 'Scientists **filmed a finger** by MRI: the pocket appears **at the very moment** of the crack.') }
          ] },
          { type: 'check', question: mc('p12kn-c2', 'explain',
            q('Ngón tay vừa kêu rắc. Kéo lại liền thì im re. Vì sao?', 'A finger has just cracked. Pull it again at once and there is silence. Why?'),
            [
              [q('Xương đã mệt', 'The bone is tired'), q('Xương có cần nghỉ để kêu không?', 'Do bones rest before making noise?')],
              [q('Ngón tay đã dài ra hẳn', 'The finger is longer for good'), q('Đo lại ngày mai xem có dài thêm không?', 'Would it measure longer tomorrow?')],
              [q('Trong khớp còn hốc khí, nên hai mặt không dính chặt để bật ra nữa', 'A gas pocket is still there, so the faces no longer cling and snap apart'), q('Đợi khí tan hết thì khớp mới sẵn sàng lại.', 'Once the gas dissolves, the joint is ready again.'), true],
              [q('Ngón tay giận vì bị kéo mà không xin phép, nên nó quyết định im lặng cho tới khi con chịu nói lời xin lỗi', 'The finger is cross at being pulled without asking, so it keeps silent until you say you are sorry'), q('Ngón tay có biết giận không?', 'Can a finger be cross?')]
            ],
            q('Cái khoảng chờ này là manh mối lớn giúp nhà khoa học đoán ra thủ phạm là khí, không phải xương.', 'This waiting time was a big clue that the culprit was gas, not bone.'),
            { svg: figC2, alt: q('Ngón tay và chiếc đồng hồ.', 'A finger and a clock.') }) },
          { type: 'chain', title: q('Có hại không', 'Is it harmful'), items: [
              { svg: figSafe, alt: q('Ngón tay và dấu tích.', 'A finger and a tick.'), text: q('**Không đau, không sưng** thì chưa thấy hại gì. **Đau, sưng, kẹt** thì đi khám.', '**No pain or swelling**: no known harm. **Pain, swelling, sticking**: see a doctor.') },
              { svg: figProp, alt: q('Chân vịt tàu có bọt xung quanh.', 'A ship’s propeller with bubbles round it.'), text: q('**Chân vịt tàu** quay nhanh cũng làm nước tụt áp, sinh bọt. Bọt sập xuống **khoét mòn kim loại**.', 'A fast **ship’s propeller** also drops the pressure and makes bubbles. Collapsing, they **pit the metal**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói tiếng kêu do hốc khí hiện ra. Có nhóm nghiên cứu cho rằng do bọt sập một phần; các nhà khoa học vẫn còn bàn.', 'We say the crack comes as the pocket forms. Some researchers say it comes from a partial collapse; scientists still debate it.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: áp suất tăng hay giảm? Khí đang ở trong hay tách ra?', 'Ask: is pressure rising or falling? Is gas in or out?') },
        keyPoints: [
          { svg: figPull, alt: q('Rộng ra, áp suất giảm.', 'More room, less pressure.'), text: q('Kéo ngón tay làm khoang khớp nở.', 'Pulling widens the joint space.') },
          { svg: figPop, alt: q('Khí tách ra, kêu rắc.', 'Gas comes out with a crack.'), text: q('Áp suất thấp thì chất lỏng giữ ít khí.', 'At low pressure fluid holds less gas.') },
          { svg: figStay, alt: q('Đợi khí tan.', 'Wait for it to dissolve.'), text: q('Còn hốc khí thì chưa kêu lại.', 'While the pocket lasts, no second crack.') }
        ],
        links: [
          { lesson: 'p12-boyle', note: q('Con đã biết khí kín nở ra thì áp suất giảm. Trong khớp cũng vậy, và áp suất giảm kéo khí ra khỏi chất lỏng.', 'You know a sealed gas that expands loses pressure. In a joint the same drop pulls gas out of the fluid.') },
          { lesson: 'p12-ideal-gas', note: q('Muốn biết hốc khí lớn cỡ nào, người ta dùng áp suất, thể tích và số mol như trong phương trình khí.', 'To size up the gas pocket, people use pressure, volume and moles, as in the gas equation.') }
        ]
      },
      practice: {
        questions: [
          mc('p12kn-p1', 'find-error',
            q('Bạn nói: “Bẻ ngón tay kêu là vì hai đầu xương quẹt vào nhau, bẻ hoài xương sẽ mòn.” Nhầm ở đâu?', 'A friend says, “Knuckles crack because two bone ends scrape, so doing it wears them away.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Kéo ra thì hai đầu xương lại gần hay xa nhau?', 'When pulled, do the ends get closer or farther?')],
              [q('Phải nói là da tay quẹt vào nhau', 'It should say skin scraping'), q('Đeo găng tay vào thì còn kêu không?', 'Would it crack inside a glove?')],
              [q('Phải nói là có con dế nhỏ sống trong khớp, mỗi lần nhà bị kéo thì nó giật mình gáy lên một tiếng', 'It should say a tiny cricket lives in the joint and chirps in fright each time its house is pulled'), q('Ảnh chụp khớp có thấy dế không?', 'Do scans show a cricket?')],
              [q('Lúc kéo, hai đầu xương rời xa nhau; tiếng đến từ khí trong dịch khớp', 'Pulling moves the ends apart; the sound comes from gas in the joint fluid'), q('Đầu xương còn có sụn trơn bọc ngoài.', 'The ends are also coated in slippery cartilage.'), true]
            ],
            q('Chưa nghiên cứu nào cho thấy thói quen này gây viêm khớp. Nhưng đang đau mà cố bẻ thì không nên.', 'No study has shown that this habit causes arthritis. But do not force a joint that hurts.'),
            { svg: figP1, alt: q('Hai đầu xương cạnh nhau.', 'Two bone ends side by side.') }),
          mc('p12kn-p2', 'what-if',
            q('Giả sử chất lỏng trong khớp không chứa chút khí hoà tan nào. Kéo ngón tay thì dễ thế nào?', 'Suppose joint fluid held no dissolved gas at all. What would likely happen when you pull a finger?'),
            [
              [q('Kêu to gấp đôi', 'It cracks twice as loud'), q('Lấy gì để làm thành hốc?', 'What would fill the pocket?')],
              [q('Ngón tay bay ra', 'The finger flies off'), q('Dây chằng để làm gì?', 'What are ligaments for?')],
              [q('Khó kêu hơn nhiều, vì thiếu thứ để tạo hốc', 'Far harder to crack, with little to form a pocket from'), q('Nước ngọt để lâu hết ga cũng ít sủi bọt.', 'Flat soda hardly bubbles either.'), true],
              [q('Ngón tay sẽ gửi thư khiếu nại lên bộ não, đòi được bơm thêm nước ngọt mỗi sáng để còn có cái mà kêu', 'The finger writes to the brain to complain, asking for a fresh pump of soda each morning to have something to crack with'), q('Ngón tay có viết thư không?', 'Do fingers write letters?')]
            ],
            q('Người lặn sâu mà trồi lên nhanh cũng bị khí tách ra thành bọt, nhưng ở trong máu. Chuyện đó rất nguy hiểm.', 'Divers who surface too fast also get bubbles from dissolved gas, but in the blood. That is very dangerous.'),
            { svg: figP2, alt: q('Khớp có chất lỏng màu xám.', 'A joint with grey fluid.') }),
          mc('p12kn-p3', 'explain',
            q('Chụp hình ngay sau tiếng rắc, bác sĩ thấy khe giữa hai đầu xương rộng hơn lúc trước một chút. Vì sao?', 'A scan right after the crack shows the gap between the bone ends slightly wider than before. Why?'),
            [
              [q('Xương bị mòn bớt', 'The bone wore down'), q('Chỉ một tiếng kêu mà mòn được sao?', 'Could one crack wear it down?')],
              [q('Hốc khí chiếm thêm chỗ, đẩy hai mặt ra xa nhau', 'A gas pocket takes up room and keeps the faces apart'), q('Khi khí tan hết, khe hẹp lại như cũ.', 'As the gas dissolves, the gap closes again.'), true],
              [q('Máy chụp bị rung', 'The scanner shook'), q('Chụp lại nhiều lần vẫn vậy thì sao?', 'What if repeat scans agree?')],
              [q('Ngón tay phồng vì lạnh', 'It swelled with cold'), q('Lạnh thì vật thường nở hay co?', 'Do things mostly swell or shrink in the cold?')]
            ],
            q('Vì khe rộng hơn nên khớp cử động dễ hơn một lát. Đó là lí do nhiều người thấy “đã”.', 'With a wider gap the joint moves more freely for a while. That is why many people find it satisfying.'),
            { svg: figP3, alt: q('Khe giữa hai đầu xương được đo.', 'The gap between bone ends being measured.') }),
          {
            id: 'p12kn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ống tiêm bịt kín chứa 2,4 cm³ không khí ở áp suất 160 kPa. Kéo pít tông tới 9,6 cm³, nhiệt độ không đổi. Áp suất bên trong giờ là bao nhiêu?', 'A blocked syringe holds 2.4 cm³ of air at a pressure of 160 kPa. Pull the plunger to 9.6 cm³ at constant temperature. What is the pressure inside now?'),
            figure: { svg: figP4, alt: q('Ống tiêm với pít tông kéo ra.', 'A syringe with its plunger pulled.') },
            answer: 40, tolerance: 0, unit: q('kPa', 'kPa'),
            commonErrors: [
              { value: 640, feedback: q('Rộng ra thì áp suất tăng hay giảm?', 'With more room, does pressure rise or fall?') },
              { value: 152.8, feedback: q('Con lấy áp suất trừ thể tích. Hai đại lượng ấy trừ nhau được không?', 'You took volume from pressure. Can those be subtracted?') }
            ],
            wrongFeedback: q('Thể tích lớn gấp mấy lần?', 'How many times larger is the volume?'),
            hint: q('Gấp bốn, nên áp suất còn một phần tư.', 'Four times, so a quarter of the pressure is left.'),
            explain: q('Trong khớp, khoang chứa dịch chỉ nở ra chút xíu mà áp suất đã tụt mạnh, vì chất lỏng gần như không giãn.', 'In a joint the space grows just a little, yet pressure plunges, since liquid hardly stretches.')
          },
          {
            id: 'p12kn-p5', type: 'order', kind: 'predict',
            prompt: q('Chuyện gì xảy ra trong khớp: xếp thứ tự.', 'What happens inside the joint: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ngón tay bị kéo, hai mặt khớp còn dính nhau', 'The finger is pulled while the faces still cling') },
              { text: q('Hai mặt bật ra, áp suất tụt xuống', 'The faces snap apart and pressure plunges') },
              { text: q('Hốc khí hiện ra, nghe tiếng rắc', 'A gas pocket appears with a crack') },
              { text: q('Khí từ từ tan trở lại vào chất lỏng', 'The gas slowly dissolves back into the fluid') }
            ],
            wrongFeedback: q('Lúc mới kéo thì chưa có gì kêu.', 'At the start of the pull nothing cracks.'),
            hint: q('Dính, bật, rắc, tan.', 'Cling, snap, crack, dissolve.'),
            explain: q('Ba bước đầu xong trong chưa tới nửa giây. Bước cuối kéo dài chừng hai mươi phút.', 'The first three take under half a second. The last takes about twenty minutes.')
          },
          mc('p12kn-p6', 'compute',
            q('Lượng khí hoà tan tối đa tỉ lệ thuận với áp suất. Ở 100 kPa, một chai giữ được 860 mg CO₂. Hạ còn 35 kPa thì bao nhiêu miligam thoát ra?', 'The most gas a liquid can hold is proportional to pressure. At 100 kPa a bottle holds 860 mg of CO₂. At 35 kPa, how many milligrams come out?'),
            [
              [q('559 mg', '559 mg'), q('Mất 65% so với lúc đầu.', 'It loses 65% of the start.'), true],
              [q('301 mg', '301 mg'), q('Đó là phần còn giữ lại được.', 'That is what stays dissolved.')],
              [q('825 mg', '825 mg'), q('Con lấy miligam trừ kilopascal rồi.', 'You subtracted kilopascals from milligrams.')],
              [q('1 161 mg', '1,161 mg'), q('Có thể thoát ra nhiều hơn lượng có sẵn không?', 'Can more come out than was there?')]
            ],
            q('Quy luật này là định luật Henry. Nó đúng cho nước ngọt, dịch khớp và cả máu của thợ lặn.', 'This rule is Henry’s law. It holds for soda, joint fluid and a diver’s blood.'),
            { svg: figP6, alt: q('Chai nước có bọt.', 'A bottle with bubbles.') })
        ]
      },
      apply: {
        intro: q('Ngón tay sưng ở sân bóng, chiếc móc hút, và lời rủ vặn cổ.', 'A swollen finger on the pitch, a suction hook, and an offer to twist your neck.'),
        questions: [
          mc('p12kn-a1', 'real-world',
            q('Đá bóng ngã chống tay, ngón của Nam sưng tím và lệch sang bên. Một bạn đòi kéo mạnh cho vô khớp. Con làm gì?', 'Nam falls on his hand at football. His finger is swollen, purple and bent sideways. A friend wants to yank it back in. What do you do?'),
            [
              [q('Không cho kéo; giữ yên ngón tay, chườm lạnh qua khăn, đi khám', 'Stop the pulling; keep the finger still, cool it through a cloth, see a doctor'), q('Kéo bừa có thể làm rách mạch máu và dây thần kinh.', 'Yanking may tear vessels and nerves.'), true],
              [q('Cứ kéo nhanh cho xong', 'Pull it fast and be done'), q('Nếu xương đang gãy thì sao?', 'What if the bone is broken?')],
              [q('Kéo từ từ, nếu nghe tiếng rắc là đã vào khớp, còn chưa nghe thì gọi thêm hai bạn nữa tới kéo phụ cho mạnh', 'Pull slowly; a crack means it is back in, and if there is none, call two more friends to help pull harder'), q('Tiếng rắc có cho biết xương nằm đúng chỗ không?', 'Does a crack prove the bone is in place?')],
              [q('Bóp dầu nóng', 'Rub in hot oil'), q('Chỗ đang sưng mà làm nóng thì sao?', 'What does heat do to a swelling?')]
            ],
            q('Tháo nhẫn ngay nếu có, vì ngón sẽ sưng thêm. Ngón tê, trắng bệch hay lạnh ngắt thì đi cấp cứu.', 'Take off any ring at once, as the finger will swell more. If it is numb, white or icy, go to emergency care.'),
            { svg: figA1, alt: q('Ngón tay cong, sưng tím.', 'A bent finger with purple swelling.') }),
          mc('p12kn-a2', 'connect',
            q('Móc hút dính trên gạch men: kéo mãi không nhúc nhích, rồi bỗng bật ra cái “bốc”. Giống điều gì trong bài?', 'A suction hook on a tile will not budge as you pull, then suddenly comes off with a pop. What in the lesson is this like?'),
            [
              [q('Khí tan lại vào dịch', 'Gas dissolving back'), q('Con đang nhìn lúc nhanh hay lúc chậm?', 'Are you looking at the fast part or the slow one?')],
              [q('Sụn bọc đầu xương', 'Cartilage coating bone'), q('Cái móc có lớp sụn nào không?', 'Does the hook have cartilage?')],
              [q('Người thợ lặn trồi lên nhanh', 'A diver surfacing fast'), q('Ở đây có ai đang đổi độ sâu không?', 'Is anybody changing depth here?')],
              [q('Hai mặt khớp chống lại lực kéo rồi tách ra trong chớp mắt', 'Joint faces resisting a pull, then parting in a flash'), q('Lực dồn lại, rồi thả ra một lần.', 'Force builds up, then lets go at once.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: móc hút kêu vì không khí bên ngoài ùa vào, còn khớp thì kín, khí từ chính chất lỏng mà ra.', 'The picture breaks at one point: a hook pops as outside air rushes in, while a joint is sealed and its gas comes from the fluid.'),
            { svg: figA2, alt: q('Móc hút bị kéo khỏi tường.', 'A suction hook pulled off a wall.') }),
          {
            id: 'p12kn-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con xem clip rồi đòi vặn cổ con cho kêu “rắc”, nói là đã lắm. Con trả lời sao?', 'A friend saw a video and wants to twist your neck until it cracks, saying it feels great. What do you answer?'),
            figure: { svg: figA3, alt: q('Đầu và mũi tên vặn cổ.', 'A head with an arrow twisting the neck.') },
            points: [
              q('Từ chối thẳng: cổ là của con, không ai được vặn.', 'Say no plainly: it is your neck and nobody twists it.'),
              q('Lí do: trong cổ có tuỷ sống và mạch máu nuôi não, vặn mạnh dễ hư.', 'Why: the neck holds the spinal cord and vessels feeding the brain.'),
              q('Thay vào: tự xoay nhẹ, đứng dậy đi lại; đau hay chóng mặt thì đi khám.', 'Instead: gentle turns, get up and move; if sore or dizzy, see a doctor.')
            ],
            model: q('Con nói không, và lấy tay bạn ra. Ngón tay kêu thì chỉ là bọt khí, còn cổ có tuỷ sống với mạch máu nuôi não, vặn mạnh có thể liệt hay đột quỵ. Mỏi cổ thì con tự nghiêng nhẹ, đứng lên đi một vòng. Con cũng rủ bạn đừng làm vậy với ai khác.', 'I say no and move the hands away. A finger crack is just gas, but the neck holds the spinal cord and vessels feeding the brain; a hard twist can paralyse or cause a stroke. If my neck is stiff I tilt it gently and walk around. I ask my friend not to do it to anyone else.'),
            explain: q('Sau khi cổ bị vặn mà đau dữ, chóng mặt, nói khó hay yếu tay chân: gọi 115 ngay.', 'After a neck twist, bad pain, dizziness, trouble speaking or weak limbs mean: call 115 at once.')
          }
        ],
        mission: q('Dùng ống tiêm nhựa không kim. Hút một ít nước ngọt, đuổi hết không khí, bịt đầu bằng ngón tay rồi kéo pít tông. Làm lại với nước lọc đã để nguội. Đoán trước: ống nào nhiều bọt hơn?', 'Use a plastic syringe with no needle. Draw in some soda, push out all air, block the tip with a finger and pull. Repeat with plain water that has cooled after boiling. Guess first: which makes more bubbles?')
      },
      review: {
        cards: [
          { id: 'p12kn-r1', front: q('Tiếng rắc từ đâu ra?', 'Where does the crack come from?'), back: q('Hốc khí hiện ra trong dịch khớp.', 'A gas pocket forming in joint fluid.') },
          { id: 'p12kn-r2', front: q('Vì sao khí tách ra?', 'Why does the gas come out?'), back: q('Áp suất tụt khi hai mặt khớp bật ra.', 'Pressure plunges as the faces snap apart.') },
          { id: 'p12kn-r3', front: q('Bao lâu mới kêu lại được?', 'When can it crack again?'), back: q('Chừng hai mươi phút, khi khí tan hết.', 'In about twenty minutes, once the gas dissolves.') },
          { id: 'p12kn-r4', front: q('Bẻ ngón tay có gây viêm khớp không?', 'Does it cause arthritis?'), back: q('Chưa có bằng chứng là có.', 'There is no evidence that it does.') },
          { id: 'p12kn-r5', front: q('Có nên để bạn vặn cổ không?', 'Should a friend twist your neck?'), back: q('Không bao giờ.', 'Never.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
