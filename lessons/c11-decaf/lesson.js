/* Lesson: c11-decaf — Cà phê khử caffeine: chiết bằng nước, dung môi, CO₂ siêu tới hạn (Hoá học 11, tách chất, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-decaf/bean-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bfdbfe', GY = '#cbd5e1', DG = '#475569', SK = '#fed7aa', WH = '#ffffff', YL = '#fde047', OR = '#f97316', BR = '#78350f', LG = '#86efac';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function caf(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + OR + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function bean(x, y, c, k) { k = k || 1; return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 24 * k + '" ry="' + 16 * k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 22 * k) + ',' + (y + 2) + ' Q' + (x - 8 * k) + ',' + (y - 9 * k) + ' ' + x + ',' + y + ' Q' + (x + 8 * k) + ',' + (y + 9 * k) + ' ' + (x + 22 * k) + ',' + (y - 2), INK, 2); }
  function cup(x, y, c) { return '<path d="M' + (x - 18) + ',' + y + ' H' + (x + 18) + ' L' + (x + 13) + ',' + (y + 34) + ' H' + (x - 13) + ' Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>' + '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="17" ry="5" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function tank(c) { return rect(62, 22, 84, 86, c, 10, INK, 5); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cup(78, 54, BR) + cup(132, 54, BR) + path('M70,44 Q64,34 72,24 M84,44 Q78,34 86,24 M124,44 Q118,34 126,24 M138,44 Q132,34 140,24', GY, 4) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figPlant = centred(path('M104,112 V30 M104,70 L72,52 M104,56 L136,38', '#15803d', 6) + ball(72, 62, 9, RD) + ball(136, 50, 9, RD) + ball(90, 40, 9, RD), 96);
  var figMix = centred(bean(104, 62, LG, 1.9) + caf(80, 50) + caf(104, 80) + caf(128, 74) + rect(94, 40, 9, 9, YL) + rect(122, 48, 9, 9, YL) + rect(78, 70, 9, 9, YL), 96);
  var figLoss = centred(rect(62, 54, 84, 52, LB, 6) + bean(104, 34, LG, 0.9) + caf(80, 74) + caf(120, 92) + caf(100, 88) + rect(92, 66, 9, 9, YL) + rect(124, 66, 9, 9, YL) + rect(74, 88, 9, 9, YL), 96);

  /* learning part 2 */
  var figWater = centred(rect(58, 36, 40, 62, LB, 4) + rect(118, 36, 34, 62, DG, 4) + path('M100,52 H114 M108,45 L115,52 L108,59 M116,84 H102 M108,77 L101,84 L108,91', BL, 4) + caf(128, 50) + caf(142, 66) + caf(130, 82), 95);
  var figSolvent = centred(tank('#ecfccb') + bean(104, 84, LG, 0.9) + path('M92,60 L84,40 M116,60 L124,40', GN, 4) + caf(82, 34) + caf(126, 34) + caf(104, 48), 96);
  var figSuper = centred(tank('#e0e7ff') + bean(104, 82, LG, 0.9) + path('M50,65 H58 M150,65 H158', INK, 5) + caf(80, 40) + caf(104, 50) + caf(128, 38), 96);

  /* learning part 3 */
  var figLeft = centred(cup(104, 46, BR) + caf(104, 70), 96);
  var figTeen = centred(ball(78, 42, 14, SK) + path('M78,58 V88 L68,108 M78,88 L88,108 M60,72 H96', INK, 5) + rect(118, 44, 26, 48, YL, 4) + path('M110,34 L152,102 M152,34 L110,102', RD, 6), 94);

  /* questions */
  var figC1 = card(rect(60, 28, 88, 78, LB, 6) + bean(104, 78, LG) + rect(74, 40, 9, 9, YL) + rect(98, 36, 9, 9, YL) + rect(124, 42, 9, 9, YL) + sep(172) + ques(286, 84), 126);
  var figC2 = card(tank('#e0e7ff') + caf(84, 80) + caf(104, 88) + caf(124, 78) + path('M104,20 V8 H124', INK, 6) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(70, 26, 68, 82, '#fef3c7', 4) + bean(104, 60, BR, 0.9) + path('M84,92 H124', DG, 5) + sep(172) + ques(286, 84), 126);
  var figP2 = card(tank(WH) + path('M146,40 L158,32 M146,50 H160 M146,60 L158,68', RD, 4) + bean(104, 82, LG, 0.9) + sep(172) + ques(286, 84), 126);
  var figP3 = card(bean(76, 64, LG, 0.7) + path('M98,64 H114 M107,57 L115,64 L107,71', DG, 4) + bean(136, 64, LG, 0.9) + sep(172) + ques(286, 84), 126);
  var figP4 = card(path('M84,38 L108,24 L132,38 V68 L108,82 L84,68 Z M132,38 L152,34 M132,68 L150,76', INK, 5) + ball(84, 68, 7, BL) + ball(108, 82, 7, BL) + ball(108, 24, 7, GY) + ball(150, 78, 7, BL) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M70,34 H138 L150,106 H58 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="4"/>' + bean(104, 74, LG) + sep(172) + ques(286, 84), 126);
  var figA1 = card(ball(76, 44, 14, SK) + path('M76,60 V84 M58,76 H94', INK, 5) + rect(112, 34, 24, 46, YL, 4) + rect(56, 92, 92, 10, BR) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M80,58 V36 Q80,18 104,18 Q128,18 128,36 V58', RD, 14) + path('M72,72 L92,78 M116,78 L136,72 M94,88 L112,86', DG, 5) + ball(70, 102, 6, LB) + ball(104, 104, 6, LB) + ball(138, 102, 6, LB) + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(80, 42, 15, SK) + ball(80, 22, 8, GY) + path('M80,58 V92 M62,72 H100', INK, 5) + cup(126, 62, BR) + sep(172) + ques(286, 84), 126);
  var figSummary = figSuper;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-decaf',
    version: 1,
    minutes: 45,
    summary: q('Caffeine được tách từ hạt xanh bằng chiết: nước đã no chất tạo vị, dung môi hữu cơ, hoặc CO₂ nén mạnh. Lấy ra phần lớn, vẫn sót một ít.', 'Caffeine is extracted from green beans with flavour-filled water, an organic solvent or highly compressed CO₂. Most comes out; a little stays.'),
    terms: [q('chiết', 'extraction'), q('dung môi', 'solvent'), q('siêu tới hạn', 'supercritical'), q('khử caffeine', 'decaffeinated')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa Học Đồ Uống', verified: '2026-12-27', title: q('Cà phê decaf vẫn còn caffeine', 'Decaf still has some caffeine (Vietnamese)'), url: 'https://www.youtube.com/watch?v=BVptStYM6n8' },
      { kind: 'video', lang: 'en', source: 'Seeker', verified: '2026-12-27', title: q('Khử caffeine trong cà phê ra sao? (tiếng Anh)', 'How coffee is decaffeinated'), url: 'https://www.youtube.com/watch?v=LCJeRclWv2k' }
    ],
    steps: {
      hook: {
        scenario: q('Hai ly cà phê để cạnh nhau. Cùng đen, cùng đắng, cùng thơm. Ly bên phải pha từ bịch ghi chữ “decaf”, nghĩa là đã khử caffeine, chất làm mình tỉnh ngủ.', 'Two cups of coffee side by side. Both black, both bitter, both fragrant. The right one comes from a bag marked “decaf”: the caffeine, which keeps us awake, has been removed.'),
        prompt: q('Người ta lấy caffeine ra vào lúc nào?', 'When do they take the caffeine out?'),
        figure: { svg: figHook, alt: q('Hai ly cà phê giống hệt nhau.', 'Two cups that look the same.') },
        options: [
          { text: q('Lúc pha, nhờ giấy lọc', 'While brewing, with a paper filter') },
          { text: q('Sau khi rang, đem hạt đi rửa', 'After roasting, by washing the beans') },
          { text: q('Khi hạt còn xanh, chưa rang', 'While the beans are green, before roasting') }
        ],
        answer: 2,
        reveal: q('Khi hạt còn xanh. Lúc đó mùi thơm chưa có, vì mùi sinh ra trong lúc rang. Người ta kéo caffeine ra trước, sấy khô, rồi mới rang như thường. Giấy lọc thì giữ bã chứ không giữ caffeine. Còn rang rồi mới rửa thì mùi vị trôi theo nước.', 'While they are green. The aroma does not exist yet, because roasting makes it. Caffeine is drawn out first, the beans are dried, then roasted as usual. A paper filter stops grounds, not caffeine. And washing roasted beans would rinse the taste away.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-decaf/bean-lab',
        tasks: [
          { id: 'c11dc-t1', auto: true, text: q('Mở Làm gì với hạt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What to do with beans. Get 4 cases right on the first guess.') },
          { id: 'c11dc-t2', auto: true, text: q('Mở Đoán caffeine. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Guess the caffeine. Get 4 cases right on the first guess.') },
          { id: 'c11dc-t3', auto: false, text: q('Đọc nhãn ba món trong nhà: trà, nước ngọt, sô-cô-la. Tìm chữ caffeine rồi đánh dấu, có hay không cũng được.', 'Read three labels at home: tea, a soft drink, chocolate. Look for the word caffeine and tick, whether you find it or not.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bài toán của người làm decaf', 'The decaf maker’s problem'), items: [
              { svg: figPlant, alt: q('Cây cà phê có trái đỏ.', 'A coffee plant with red fruit.'), text: q('Cây cà phê làm ra **caffeine** trong lá và hạt. Chất này **đắng**, làm **sâu bọ** ngán.', 'Coffee plants make **caffeine** in leaves and seeds. It is **bitter** and puts **insects** off.') },
              { svg: figMix, alt: q('Caffeine nằm lẫn với chất tạo vị.', 'Caffeine mixed with flavour makers.'), text: q('Trong hạt, caffeine nằm **lẫn** với đường, acid và hàng trăm **chất tạo vị** khác.', 'In the bean, caffeine sits **mixed in** with sugars, acids and hundreds of other **flavour makers**.') },
              { svg: figLoss, alt: q('Nước nóng kéo ra đủ thứ.', 'Hot water taking out all sorts.'), text: q('**Nước nóng** hoà tan caffeine, nhưng kéo luôn chất tạo vị. Cần cách **lấy một, chừa một**.', '**Hot water** dissolves caffeine but takes flavour too. We need a way to **take one and leave the other**.') }
          ] },
          { type: 'check', question: mc('c11dc-c1', 'predict',
            q('Thả hạt xanh vào nước ấm đã no đường, acid và chất tạo vị của cà phê, chỉ thiếu caffeine. Chất nào sẽ đi từ hạt ra nước?', 'Put green beans in warm water already full of coffee sugars, acids and flavours, lacking just caffeine. What moves from bean to water?'),
            [
              [q('Đường và acid', 'Sugars and acids'), q('Nước đã no mấy chất đó rồi thì còn chỗ không?', 'The water is already full of those. Is there room?')],
              [q('Riêng thứ mà nước đang thiếu', 'Just the thing the water lacks'), q('Trong nước chưa có nó, nên nó cứ đi ra.', 'The water has none, so out it goes.'), true],
              [q('Không chất nào', 'Nothing'), q('Bên trong hạt và ngoài nước đã cân bằng hết chưa?', 'Is everything balanced inside and out?')],
              [q('Con kiến đang ngủ quên trong hạt từ hôm hái', 'An ant asleep in the bean since picking day'), q('Kiến có phải là chất tan không?', 'Is an ant a solute?')]
            ],
            q('Chất tan đi từ chỗ nhiều sang chỗ ít, cho tới khi hai bên cân bằng.', 'A solute moves from where there is more to where there is less, until the sides balance.'),
            { svg: figC1, alt: q('Hạt xanh trong nước có chất tạo vị.', 'A green bean in water full of flavour.') }) },
          { type: 'chain', title: q('Ba cách kéo riêng caffeine', 'Three ways to take just caffeine'), items: [
              { svg: figWater, alt: q('Nước đi qua than rồi quay lại hạt.', 'Water passing through carbon and back.'), text: q('**Cách dùng nước**: nước đầy vị ngâm hạt, rồi chạy qua **than hoạt tính** để giữ caffeine lại, xài tiếp.', '**Water**: flavour-filled water soaks the beans, then passes through **activated carbon** that holds the caffeine, and is reused.') },
              { svg: figSolvent, alt: q('Dung môi rút caffeine ra khỏi hạt.', 'A solvent drawing caffeine from a bean.'), text: q('**Dung môi hữu cơ** như ethyl acetate ưa caffeine hơn chất tạo vị. Nó **sôi thấp**, hấp và sấy là bay.', '**Organic solvents** such as ethyl acetate prefer caffeine to flavours. They **boil low**, so steaming and drying drive them off.') },
              { svg: figSuper, alt: q('Bình CO₂ nén chứa hạt.', 'A tank of compressed CO₂ with a bean.'), text: q('**CO₂** trên 31 °C, nén hơn 73 lần khí quyển: **siêu tới hạn**, len như khí, hoà tan như chất lỏng.', '**CO₂** above 31 °C, squeezed past 73 atmospheres, is **supercritical**: it creeps in like gas and dissolves like liquid.') }
          ] },
          { type: 'check', question: mc('c11dc-c2', 'explain',
            q('CO₂ nén đã ôm đầy caffeine. Người ta cho nó qua bình khác rồi xả bớt áp suất. Làm vậy để chi?', 'Compressed CO₂ is loaded with caffeine. It moves to another tank and the pressure is let down. What for?'),
            [
              [q('Để bình khỏi nặng', 'To make the tank lighter'), q('Cái cần lấy ra là gì?', 'What do we want to collect?')],
              [q('Để cà phê thơm hơn', 'To make the coffee smell better'), q('Trong bình đó có hạt cà phê không?', 'Are there beans in that tank?')],
              [q('CO₂ thành khí thường, nhả caffeine lại trong bình', 'CO₂ turns back to plain gas and drops the caffeine'), q('Khí loãng thì không giữ nổi caffeine nữa.', 'Thin gas can no longer hold caffeine.'), true],
              [q('Để CO₂ được nghỉ giải lao, uống miếng nước rồi làm tiếp', 'So the CO₂ can take a break and sip some water'), q('CO₂ có biết mệt không?', 'Does CO₂ get tired?')]
            ],
            q('CO₂ đó nén lại xài tiếp. Caffeine thu được thì bán làm thuốc hay nước ngọt.', 'That CO₂ is compressed and used again. The caffeine is sold for medicines and soft drinks.'),
            { svg: figC2, alt: q('Bình có van xả và caffeine ở đáy.', 'A tank with a valve, caffeine at the bottom.') }) },
          { type: 'chain', title: q('Tới ly trên bàn', 'Down to the cup'), items: [
              { svg: figLeft, alt: q('Ly cà phê còn một chút caffeine.', 'A cup with a bit of caffeine left.'), text: q('Ly decaf **vẫn sót một ít** caffeine. Mỗi hãng, mỗi loại một khác.', 'Decaf **still holds a little** caffeine. It varies with the brand and the bean.') },
              { svg: figTeen, alt: q('Trẻ em nên tránh nước tăng lực.', 'Children should avoid energy drinks.'), text: q('Dưới 12 tuổi **nên tránh** caffeine. Từ 12 đến 18: không quá **100 mg** một ngày, **đừng uống** nước tăng lực.', 'Under 12, **avoid** caffeine. From 12 to 18: no more than **100 mg** a day and **no energy drinks**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói như chỉ caffeine bị kéo ra. Thật ra cách nào cũng làm mất theo một ít chất tạo vị.', 'We speak as if just caffeine leaves. In truth every method loses a little flavour too.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất nào hoà tan thứ mình muốn lấy mà chừa thứ mình muốn giữ?', 'Ask: what dissolves the thing I want out and spares the thing I want kept?') },
        keyPoints: [
          { svg: figMix, alt: q('Caffeine nằm lẫn với chất tạo vị.', 'Caffeine is mixed with flavour makers.'), text: q('Nên phải tách khi hạt còn xanh.', 'So separate while the beans are green.') },
          { svg: figSuper, alt: q('CO₂ nén mạnh hoà tan được caffeine.', 'Highly compressed CO₂ dissolves caffeine.'), text: q('Xả áp là hai thứ rời nhau.', 'Release the pressure and they part.') },
          { svg: figLeft, alt: q('Decaf là bớt, chưa phải là hết.', 'Decaf means less, not none.'), text: q('Uống nhiều vẫn cộng dồn.', 'Many cups still add up.') }
        ],
        links: [
          { lesson: 'c11-separation', note: q('Con đã biết chiết là dùng dung môi kéo chất cần lấy ra. Khử caffeine là chiết, làm với cả tấn hạt.', 'You know extraction uses a solvent to pull a substance out. Decaffeination is extraction by the tonne.') }
        ]
      },
      practice: {
        questions: [
          mc('c11dc-p1', 'find-error',
            q('Bạn nói: “Bịch ghi decaf là sạch bóng caffeine. Uống mười ly buổi tối cũng như uống nước.” Nhầm ở đâu?', 'A friend says, “Decaf on the bag means zero caffeine. Ten cups at night are just like water.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Có cách tách nào lấy được sạch hoàn toàn không?', 'Does any separation remove every last bit?')],
              [q('Phải nói là decaf đậm gấp đôi', 'It should say decaf is twice as strong'), q('Lấy bớt ra thì còn nhiều hơn sao?', 'Take some out and have more left?')],
              [q('Phải nói là mười ly đó nên uống cùng với mười cái bánh', 'It should say the ten cups go with ten cakes'), q('Bánh có gỡ caffeine ra không?', 'Do cakes remove caffeine?')],
              [q('Chỉ lấy ra phần lớn; mười ly thì phần sót lại cộng dồn', 'Most is removed; over ten cups the leftovers add up'), q('Mỗi ly một chút, nhiều ly thì thành đáng kể.', 'A little each time becomes a fair amount.'), true]
            ],
            q('Decaf bớt caffeine rất nhiều, nhưng “bớt” khác với “hết”.', 'Decaf has far less caffeine, but “less” is not “none”.'),
            { svg: figP1, alt: q('Bịch cà phê có dòng chữ.', 'A coffee bag with a line of print.') }),
          mc('c11dc-p2', 'what-if',
            q('Giả sử bình CO₂ bị xì, áp suất tụt xuống bằng không khí bên ngoài. Việc tách caffeine sẽ ra sao?', 'Suppose the CO₂ tank leaks and the pressure falls to that of the air outside. What happens to the extraction?'),
            [
              [q('Nhanh hơn vì thoáng', 'Faster, with more room'), q('Phân tử CO₂ lúc này dày hay thưa?', 'Are the CO₂ molecules now crowded or sparse?')],
              [q('Không có gì khác', 'No different'), q('Nén mạnh để làm gì, nếu không cần?', 'Why squeeze so hard if it is not needed?')],
              [q('Gần như ngừng, vì khí loãng hoà tan rất kém', 'It almost stops, as thin gas dissolves very little'), q('Phân tử thưa quá, không vây quanh caffeine được.', 'Too few molecules to surround the caffeine.'), true],
              [q('Hạt cà phê bay lên trần nhà rồi nở thành bong bóng', 'The beans float to the ceiling and swell into balloons'), q('CO₂ có làm hạt nhẹ hơn không khí không?', 'Would CO₂ make beans lighter than air?')]
            ],
            q('Muốn khí hoà tan được như chất lỏng thì phải ép các phân tử lại thật gần.', 'For a gas to dissolve things like a liquid, its molecules must be squeezed close.'),
            { svg: figP2, alt: q('Bình bị xì khí.', 'A leaking tank.') }),
          mc('c11dc-p3', 'explain',
            q('Trước khi cho dung môi vào, người ta luôn làm ẩm hạt cho phồng lên. Vì sao?', 'Before any solvent goes in, the beans are always dampened until they swell. Why?'),
            [
              [q('Để hạt nặng ký bán được giá', 'To make them heavier to sell'), q('Lát nữa có đem sấy khô không?', 'Will they be dried again later?')],
              [q('Hạt nở ra thì caffeine bên trong dễ thoát ra', 'A swollen bean lets the caffeine inside get out'), q('Hạt khô cứng thì đường đi bị bít.', 'In a hard dry bean the paths are shut.'), true],
              [q('Để hạt đổi sang màu nâu', 'To turn them brown'), q('Cái gì làm hạt nâu: nước hay lửa?', 'What browns a bean: water or fire?')],
              [q('Để rửa bụi', 'To wash off dust'), q('Rửa bụi thì có cần chờ nở không?', 'Need you wait for swelling to rinse dust?')]
            ],
            q('Phần lớn cách khử caffeine đều bắt đầu bằng bước này.', 'Most ways of removing caffeine begin with this step.'),
            { svg: figP3, alt: q('Hạt xanh nhỏ rồi phồng to.', 'A green bean swelling.') }),
          {
            id: 'c11dc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Caffeine có công thức C₈H₁₀N₄O₂. Biết C = 12, H = 1, N = 14, O = 16. Tính khối lượng mol.', 'Caffeine is C₈H₁₀N₄O₂. Given C = 12, H = 1, N = 14, O = 16, find its molar mass.'),
            figure: { svg: figP4, alt: q('Khung phân tử có vòng.', 'A ring-shaped molecule.') },
            answer: 194, tolerance: 0, unit: q('g/mol', 'g/mol'),
            commonErrors: [
              { value: 43, feedback: q('Con mới cộng mỗi loại một nguyên tử. Coi lại mấy số nhỏ phía dưới.', 'You added one atom of each. Look again at the small numbers.') },
              { value: 178, feedback: q('Còn thiếu một nguyên tử oxygen. Trong công thức có mấy O?', 'One oxygen is missing. How many O are in the formula?') }
            ],
            wrongFeedback: q('Mỗi nguyên tố: lấy số nguyên tử nhân với khối lượng.', 'For each element: atoms times mass.'),
            hint: q('Cộng bốn phần C, H, N, O lại.', 'Add the four parts C, H, N and O.'),
            explain: q('Phân tử nhỏ, có nhiều N và O, nên tan được cả trong nước nóng lẫn vài dung môi hữu cơ.', 'A small molecule with plenty of N and O, so it dissolves in hot water and in some organic solvents.')
          },
          {
            id: 'c11dc-p5', type: 'order', kind: 'predict',
            prompt: q('Một mẻ cà phê decaf ở nhà máy. Xếp thứ tự.', 'A batch of decaf at the plant. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Làm ẩm hạt xanh cho nở', 'Dampen green beans until they swell') },
              { text: q('Cho chất lỏng hoặc CO₂ nén chảy qua hạt', 'Run a liquid or compressed CO₂ through them') },
              { text: q('Sấy hạt xanh cho khô lại', 'Dry the green beans again') },
              { text: q('Rang cho lên màu, lên mùi', 'Roast for colour and aroma') }
            ],
            wrongFeedback: q('Mùi thơm sinh ra ở bước nào? Bước đó phải để sau chót.', 'Which step makes the aroma? That one goes last.'),
            hint: q('Ẩm, rửa, khô, rang.', 'Damp, rinse, dry, roast.'),
            explain: q('Hạt decaf xanh trông nâu hơn hạt thường, nên người rang phải canh lửa kĩ hơn.', 'Green decaf beans look browner than ordinary ones, so roasters must watch the heat more closely.')
          },
          mc('c11dc-p6', 'compute',
            q('Một mẻ 500 kg hạt xanh, caffeine chiếm 1,4% khối lượng. Nếu lấy ra được hết thì có bao nhiêu caffeine?', 'A batch holds 500 kg of green beans, 1.4% caffeine by mass. If it all came out, how much caffeine would there be?'),
            [
              [q('7 kg', '7 kg'), q('Phần trăm là chia cho một trăm.', 'Per cent means divide by a hundred.'), true],
              [q('70 kg', '70 kg'), q('Một phần mười số hạt là caffeine thì có nhiều quá không?', 'Would a tenth or more of the beans be caffeine?')],
              [q('700 kg', '700 kg'), q('Nặng hơn cả mẻ hạt thì có được không?', 'Can it outweigh the whole batch?')],
              [q('0,7 kg', '0.7 kg'), q('Con đã chia dư một lần cho mười.', 'You divided by ten once too often.')]
            ],
            q('Thật ra luôn sót lại một ít. Người ta dừng khi phần còn lại đủ thấp.', 'In truth a little always stays. They stop once what is left is low enough.'),
            { svg: figP6, alt: q('Bao hạt cà phê xanh.', 'A sack of green coffee.') })
        ]
      },
      apply: {
        intro: q('Đêm trước ngày thi, thùng đinh lẫn nút, và ly cà phê của bà.', 'The night before a test, nails among buttons, and Grandma’s cup.'),
        questions: [
          mc('c11dc-a1', 'real-world',
            q('Mai thi, tối nay Nam tính uống hai lon nước tăng lực để thức học. Con khuyên gì?', 'There is a test tomorrow and Nam plans two cans of energy drink to study through the night. What do you advise?'),
            [
              [q('Đừng uống, ôn vừa đủ rồi đi ngủ; ngủ giúp nhớ bài', 'Skip them, revise a bit, then sleep; sleep helps memory'), q('Có lon đã vượt mức cả ngày của tuổi teen.', 'One can may already exceed a teen’s limit for a day.'), true],
              [q('Uống một lon thôi', 'Have just one'), q('Một lon cỡ lớn có thể chứa bao nhiêu?', 'How much might one big can hold?')],
              [q('Đổi qua cà phê đen', 'Switch to black coffee'), q('Trong đó có cùng chất gì?', 'Which same substance is in it?')],
              [q('Đổ nước tăng lực lên cuốn tập cho mấy trang giấy tỉnh táo', 'Pour the drink over the notebook to keep the pages awake'), q('Giấy có cần thức không?', 'Does paper need to stay up?')]
            ],
            q('Lỡ uống nhiều mà tim đập dồn, run, đau ngực hay khó thở: báo người lớn ngay, gọi 115.', 'After too much, with a racing heart, shaking, chest pain or trouble breathing: tell an adult at once and call 115.'),
            { svg: figA1, alt: q('Nam ngồi bàn học cạnh lon nước.', 'Nam at a desk beside a can.') }),
          mc('c11dc-a2', 'connect',
            q('Cô Tư đổ đinh sắt lẫn nút nhựa. Cô rà nam châm: đinh dính lên hết, nút nằm lại. Giống điều gì trong bài?', 'A shopkeeper spills iron nails among plastic buttons. A magnet picks up the nails and leaves the buttons. What in the lesson is this like?'),
            [
              [q('Rang hạt cho lên mùi', 'Roasting for aroma'), q('Nam châm có đốt nóng gì không?', 'Does a magnet heat anything?')],
              [q('Cây tự làm ra caffeine', 'The plant making caffeine'), q('Đinh có được tạo ra lúc đó không?', 'Were the nails made just then?')],
              [q('Sấy hạt cho khô', 'Drying the beans'), q('Ở đây có nước bay đi không?', 'Is any water leaving here?')],
              [q('Chọn dung môi ưa caffeine mà ít đụng chất tạo vị', 'Picking a solvent that likes caffeine and mostly spares flavour'), q('Muốn tách thì tìm chỗ hai chất khác nhau.', 'To separate things, find where they differ.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nam châm lấy đinh một lần là hết, còn dung môi phải rửa nhiều lần và vẫn sót.', 'The picture breaks at one point: a magnet gets every nail in one go, while a solvent needs many rinses and still leaves some.'),
            { svg: figA2, alt: q('Nam châm hút đinh, chừa nút.', 'A magnet lifting nails, leaving buttons.') }),
          {
            id: 'c11dc-a3', type: 'open', kind: 'explain',
            prompt: q('Bà nội khó ngủ mà ghiền cà phê sau bữa tối. Bà hỏi: “Đổi qua loại decaf được không con?” Con nói gì?', 'Grandma sleeps badly but loves coffee after dinner. She asks, “Could I switch to decaf?” What do you say?'),
            figure: { svg: figA3, alt: q('Bà và một ly cà phê.', 'Grandma and a cup of coffee.') },
            points: [
              q('Được, decaf bớt caffeine nhiều nên đỡ mất ngủ hơn.', 'Yes, decaf has far less caffeine, so it disturbs sleep less.'),
              q('Vẫn sót một ít: uống một ly, uống sớm hơn thì tốt.', 'A little remains: one cup, and earlier is better.'),
              q('Mất ngủ hoài hoặc đang uống thuốc thì hỏi bác sĩ.', 'If sleep stays bad, or with medicines, ask a doctor.')
            ],
            model: q('Con nói: “Dạ được bà. Người ta lấy caffeine ra gần hết từ lúc hạt còn xanh nên vị vẫn còn. Nhưng còn sót một chút, bà uống một ly thôi, uống sớm sớm nha. Nếu bà vẫn khó ngủ thì nói ba mẹ chở đi khám.” Rồi con pha, bà cháu ngồi nói chuyện.', 'I say, “Yes, Grandma. They take out nearly all the caffeine while the beans are green, so the taste stays. A little is left, so have one cup, and have it early. If you still cannot sleep, let us ask Mum and Dad to take you to a doctor.” Then I make it and we sit and chat.'),
            explain: q('Mất ngủ có nhiều lý do. Cà phê chỉ là một.', 'Poor sleep has many causes. Coffee is just one.')
          }
        ],
        mission: q('Lấy hũ có nắp, đổ nước nửa hũ, thêm ba muỗng dầu ăn và nửa muỗng bột nghệ. Đậy kín, lắc đều, để yên mười phút. Màu vàng nằm ở lớp nào nhiều hơn? Đoán trước đã. Nghệ dính áo rất khó giặt.', 'Take a jar with a lid, half fill it with water, add three spoons of cooking oil and half a spoon of turmeric. Close it, shake, then wait ten minutes. Which layer is more yellow? Guess first. Turmeric stains clothes badly.')
      },
      review: {
        cards: [
          { id: 'c11dc-r1', front: q('Caffeine được lấy ra khi nào?', 'When is caffeine removed?'), back: q('Khi hạt còn xanh.', 'While the beans are green.') },
          { id: 'c11dc-r2', front: q('Khử caffeine là cách tách nào?', 'What separation method is it?'), back: q('Chiết.', 'Extraction.') },
          { id: 'c11dc-r3', front: q('CO₂ siêu tới hạn có gì hay?', 'What is special about supercritical CO₂?'), back: q('Len như khí, hoà tan như chất lỏng.', 'Creeps like gas, dissolves like liquid.') },
          { id: 'c11dc-r4', front: q('Decaf còn caffeine không?', 'Has decaf any caffeine?'), back: q('Còn một ít.', 'A little.') },
          { id: 'c11dc-r5', front: q('Tuổi teen nên tránh món nào?', 'What should teens avoid?'), back: q('Nước tăng lực.', 'Energy drinks.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
