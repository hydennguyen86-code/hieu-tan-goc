/* Lesson: b11-appendix — Ruột thừa: vị trí, mô miễn dịch, vì sao viêm, dấu hiệu phải đi khám (Sinh học 11, tiêu hoá, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-appendix/belly-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bfdbfe', GY = '#cbd5e1', DG = '#475569', PK = '#fda4af', SK = '#fed7aa', WH = '#ffffff', YL = '#facc15', BR = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bug(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function belly() { return '<path d="M62,14 H146 Q138,56 152,110 H56 Q70,56 62,14 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + '<circle cx="104" cy="62" r="4" fill="' + INK + '"/>'; }
  function tube(w) { return path('M76,20 V96', PK, 34) + path('M76,74 H140', INK, w + 6) + path('M76,74 H138', PK, w); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M54,104 H154', LB, 10) + '<path d="M62,98 Q104,18 146,98 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="4"/>' + path('M104,52 V76 M92,64 H116', WH, 7) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figWhere = centred(belly() + path('M82,94 V78', PK, 12) + path('M82,90 L94,100', RD, 6), 96);
  var figBlind = centred(tube(16), 95);
  var figGuard = centred(path('M58,46 H150 M58,92 H150', PK, 12) + ball(76, 46, 8, LB) + ball(104, 46, 8, LB) + ball(132, 46, 8, LB) + bug(84, 69, GN) + bug(106, 71, GN) + bug(130, 68, GN), 96);

  /* learning part 2 */
  var figSwell = centred(tube(30) + ball(98, 74, 9, BR) + bug(114, 68, GN) + bug(126, 78, GN) + bug(114, 83, GN), 92);
  var figMove = centred(belly() + path('M104,62 L86,88', RD, 5) + ball(84, 90, 8, RD), 96);
  var figBurst = centred(tube(30) + ball(98, 74, 9, BR) + path('M134,58 L146,46 M142,74 H156 M134,90 L146,102', RD, 5), 92);

  /* learning part 3 */
  var figSafe = centred('<path d="M62,64 L104,24 L146,64 V106 H62 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + bug(84, 82, GN) + bug(104, 76, GN) + bug(124, 84, GN) + bug(94, 95, GN) + bug(114, 95, GN), 96);
  var figWell = centred(belly() + path('M76,84 L90,94', DG, 4) + path('M112,92 L120,100 L138,82', GN, 6), 96);

  /* questions */
  var figC1 = card(tube(16) + ball(98, 74, 7, BR) + sep(172) + ques(286, 84), 126);
  var figC2 = card(belly() + ball(84, 90, 7, WH) + '<circle cx="104" cy="62" r="13" fill="none" stroke="' + BL + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figP1 = card(ball(104, 62, 38, '#bbf7d0') + ball(104, 62, 26, PK) + ball(96, 54, 4, YL) + ball(112, 56, 4, YL) + ball(104, 72, 4, YL) + sep(172) + ques(286, 84), 126);
  var figP2 = card(path('M64,40 H140 M64,82 H140', PK, 12) + bug(76, 62, GN) + path('M96,62 H146 M136,53 L147,62 L136,71', BL, 5) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(60, 24, 46, 78, WH, 4) + path('M70,44 H96 M70,60 H96 M70,76 H88', DG, 4) + rect(124, 32, 16, 66, WH, 7) + rect(124, 60, 16, 38, RD, 7) + sep(172) + ques(286, 84), 126);
  var figP4 = card(ball(72, 40, 11, SK) + ball(104, 40, 11, SK) + ball(136, 40, 11, SK) + ball(72, 80, 11, SK) + ball(104, 80, 11, SK) + ball(136, 80, 11, SK) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(104, 62, 38, WH) + path('M104,62 V36 M104,62 L86,52', INK, 5) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(56, 74, 96, 22, WH, 4) + ball(72, 62, 11, SK) + rect(86, 58, 62, 20, LB, 8) + path('M126,18 Q114,22 116,34 Q122,46 138,42 Q124,34 126,18 Z', DG, 3) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M58,30 H150', INK, 5) + '<path d="M64,30 H144 Q140,70 114,72 H94 Q68,70 64,30 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="4"/>' + path('M104,74 V108', DG, 12) + ball(104, 82, 7, GN) + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(78, 40, 13, SK) + path('M78,54 Q66,76 82,104 M80,66 L98,78', INK, 5) + ball(132, 34, 13, SK) + path('M132,48 V80 L122,106 M132,80 L142,106', INK, 5) + sep(172) + ques(286, 84), 126);
  var figSummary = figMove;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-appendix',
    version: 1,
    minutes: 45,
    summary: q('Ruột thừa là ống cụt nối với đầu ruột già. Bị chặn thì nó sưng, có thể thủng. Đau bụng tăng dần, nhất là dưới bên phải, phải đi khám ngay.', 'The appendix is a dead-end tube on the large intestine. Blocked, it swells and may burst. Growing belly pain, above all low right, needs a doctor now.'),
    terms: [q('ruột thừa', 'appendix'), q('manh tràng', 'caecum'), q('mô bạch huyết', 'lymphoid tissue'), q('viêm ruột thừa', 'appendicitis')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Xưởng Hoạt Hình Sức Khỏe', verified: '2026-12-27', title: q('Ruột thừa có thực sự “thừa”?', 'Is the appendix really useless? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=PUet7KUTHNI' },
      { kind: 'video', lang: 'en', source: 'WCCO - CBS Minnesota', verified: '2026-12-27', title: q('Ruột thừa để làm gì? (tiếng Anh)', 'What’s the purpose of the appendix?'), url: 'https://www.youtube.com/watch?v=KGs8ekQi4Ig' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1961, giữa mùa lạnh Nam Cực, bác sĩ Rogozov đau bụng dữ dội. Cả trạm chỉ có một bác sĩ là chính người ấy. Bão tuyết, không máy bay nào tới được. Rogozov gây tê, rồi tự mổ cho mình.', 'In 1961, in the cold of Antarctica, Dr Rogozov had terrible belly pain. The station had just one doctor: Rogozov. With snowstorms outside, no plane could come. Rogozov numbed the skin and operated on himself.'),
        prompt: q('Sao không ráng chờ hết bão?', 'Why not wait for the storm to pass?'),
        figure: { svg: figHook, alt: q('Lều trạm giữa tuyết.', 'A station tent in the snow.') },
        options: [
          { text: q('Vì muốn nổi tiếng', 'To become famous') },
          { text: q('Vì hết thuốc giảm đau', 'The painkillers had run out') },
          { text: q('Vì chỗ viêm có thể vỡ ra', 'The sore part might burst') }
        ],
        answer: 2,
        reveal: q('Bác sĩ ấy bị viêm ruột thừa. Để lâu, nó có thể thủng, vi khuẩn tràn khắp bụng, và khi đó rất khó cứu. Mấy người bạn cầm gương, cầm đèn phụ giúp. Khoảng hai tuần sau, Rogozov đi làm lại. Đó là đường cùng, không ai nên bắt chước. Mình thì có 115 và bệnh viện.', 'It was appendicitis. Left too long, it can burst and spread bacteria through the belly, and then saving the patient is very hard. Friends held a mirror and a lamp. About two weeks later Rogozov was back at work. It was a last resort, never to be copied. We have 115 and hospitals.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-appendix/belly-lab',
        tasks: [
          { id: 'b11ap-t1', auto: true, text: q('Mở Đau bụng kiểu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What kind of bellyache. Get 4 cases right on the first guess.') },
          { id: 'b11ap-t2', auto: true, text: q('Mở Lúc bụng đau. Đoán đúng ngay lần đầu ở 4 câu.', 'Open When your belly hurts. Get 4 cases right on the first guess.') },
          { id: 'b11ap-t3', auto: false, text: q('Hỏi ba mẹ: bệnh viện nào gần nhà mình có cấp cứu ban đêm? Đọc lại tên và số 115 rồi đánh dấu.', 'Ask your parents which nearby hospital has a night emergency room. Say its name and 115 aloud, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cái ống nhỏ cuối ruột', 'The little tube at the end'), items: [
              { svg: figWhere, alt: q('Ruột thừa ở bụng dưới bên phải.', 'The appendix, low on the right.'), text: q('Ruột thừa nằm ở **bụng dưới, bên phải** của mình, dài bằng khoảng **một ngón tay**.', 'The appendix lies in the **lower belly, on your right**. It is about as long as **a finger**.') },
              { svg: figBlind, alt: q('Ống cụt nối vào ruột to.', 'A dead-end tube joined to the big gut.'), text: q('Nó nối vào **đầu ruột già** (manh tràng). Ống **chỉ có một đầu hở**, đầu kia bịt kín.', 'It joins the **start of the large intestine** (caecum). The tube is **open at one end** and closed at the other.') },
              { svg: figGuard, alt: q('Thành ống có tế bào canh gác.', 'A wall with guard cells.'), text: q('Trong thành ống có nhiều **mô bạch huyết**, nơi tế bào **miễn dịch** gặp vi khuẩn đường ruột.', 'Its wall holds plenty of **lymphoid tissue**, where **immune** cells meet gut bacteria.') }
          ] },
          { type: 'check', question: mc('b11ap-c1', 'predict',
            q('Một cục phân nhỏ, cứng như sỏi, chèn ngay miệng cái ống cụt này. Bên trong ống sẽ ra sao?', 'A small lump of stool, hard as a pebble, jams the mouth of this dead-end tube. What happens inside?'),
            [
              [q('Ống tự mọc thêm một miệng khác', 'The tube grows a second mouth'), q('Con có thấy cơ quan nào tự đục thêm cửa không?', 'Do organs drill themselves new doors?')],
              [q('Dịch ứ lại, vi khuẩn sinh sôi, ống căng lên', 'Fluid builds up, bacteria multiply, the tube swells'), q('Vào không được mà ra cũng không xong.', 'Nothing can get in or out.'), true],
              [q('Chẳng có gì xảy ra', 'Nothing at all'), q('Thành ống có ngừng tiết dịch không?', 'Does the wall stop making fluid?')],
              [q('Cục phân thấy cô đơn nên mở quán cà phê trong đó rồi mời bạn bè tới chơi', 'The lump feels lonely, opens a coffee shop in there and invites its friends'), q('Cục phân có bạn bè không?', 'Has a lump got friends?')]
            ],
            q('Mô miễn dịch trong thành ống sưng lên cũng có thể bịt miệng ống, hay gặp ở người trẻ.', 'Swollen immune tissue in the wall can block the mouth too, often in young people.'),
            { svg: figC1, alt: q('Ống cụt có vật chặn.', 'A dead-end tube with a plug.') }) },
          { type: 'chain', title: q('Khi ống bị viêm', 'When the tube is inflamed'), items: [
              { svg: figSwell, alt: q('Ống sưng to.', 'A swollen tube.'), text: q('Ống càng **căng**, mạch máu trong thành càng bị **ép**. Thiếu máu nuôi, thành ống **yếu** đi.', 'The more the tube **swells**, the more its blood vessels are **squeezed**. Starved of blood, the wall **weakens**.') },
              { svg: figMove, alt: q('Từ rốn xuống dưới bên phải.', 'From the navel to the lower right.'), text: q('Thường **đau quanh rốn** trước, rồi **dồn xuống dưới bên phải**. Hay kèm **chán ăn, ói, sốt**.', 'Pain often starts **round the navel**, then **settles low on the right**, often with **no appetite, vomiting, fever**.') },
              { svg: figBurst, alt: q('Ống bị thủng.', 'The tube bursting.'), text: q('Để lâu, ống có thể **thủng**, vi khuẩn tràn ra bụng: **nguy hiểm tính mạng**. Vì vậy phải đi **sớm**.', 'Left alone it may **burst** and spill bacteria into the belly: **life-threatening**. So go **early**.') }
          ] },
          { type: 'check', question: mc('b11ap-c2', 'explain',
            q('Viêm ruột thừa hay bắt đầu đau quanh rốn, về sau mới đau rõ một chỗ phía dưới bên phải. Vì sao cơn đau “đổi chỗ”?', 'Appendicitis often starts as pain round the navel and later settles low on the right. Why does the pain “move”?'),
            [
              [q('Ruột thừa bò đi', 'The appendix crawls away'), q('Nó dính vào đâu?', 'What is it attached to?')],
              [q('Bệnh nhân đổi tư thế nằm', 'The patient turned over'), q('Nằm yên một chỗ thì đau có đổi không?', 'Does it still move if you lie still?')],
              [q('Viêm lan tới lớp lót thành bụng, nơi báo đúng chỗ', 'It reaches the belly’s lining, which reports the exact spot'), q('Dây thần kinh của ruột thì chỉ báo mơ hồ ở giữa.', 'Gut nerves give just a vague middle signal.'), true],
              [q('Cơn đau thích đi du lịch nên xách va li từ rốn xuống dưới nghỉ mát', 'The pain loves travel and packs a suitcase for a holiday down south'), q('Cơn đau có va li không?', 'Does pain own a suitcase?')]
            ],
            q('Không phải ai cũng đau đúng kiểu này. Trẻ nhỏ có thể đau khắp bụng.', 'Not everyone gets this pattern. Small children may hurt all over the belly.'),
            { svg: figC2, alt: q('Cái bụng với hai vị trí.', 'A belly with two places marked.') }) },
          { type: 'chain', title: q('Có “thừa” thật không', 'Is it really spare'), items: [
              { svg: figSafe, alt: q('Vi khuẩn trú trong ngôi nhà.', 'Bacteria sheltering in a house.'), text: q('Có **giả thuyết** cho rằng đó là **chỗ trú** của lợi khuẩn: tiêu chảy xong, chúng ra **gieo lại** ruột.', 'One **hypothesis** calls it a **shelter** for helpful bacteria, which **reseed** the gut after diarrhoea.') },
              { svg: figWell, alt: q('Vết mổ đã lành.', 'A healed cut.'), text: q('Nhưng cắt đi rồi người ta **vẫn sống khoẻ**. Viêm thì phải chữa, thường là **mổ**.', 'Yet people **live well** without it. When inflamed it must be treated, usually by **surgery**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ ruột thừa luôn ở một chỗ. Ở nhiều người nó nằm lệch, nên chỗ đau cũng khác.', 'We draw the appendix in one place. In many people it lies elsewhere, so the pain differs too.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: đau có tăng dần không, có kèm sốt hay ói không?', 'Ask: is the pain growing, and is there fever or vomiting?') },
        keyPoints: [
          { svg: figBlind, alt: q('Ruột thừa là ống cụt, dễ bị chặn.', 'A dead-end tube, easy to block.'), text: q('Chỉ có một đầu hở.', 'It has one open end.') },
          { svg: figMove, alt: q('Đau quanh rốn rồi xuống dưới bên phải.', 'Navel first, then low on the right.'), text: q('Không phải ai cũng vậy.', 'Not in everyone.') },
          { svg: figBurst, alt: q('Đau tăng dần: báo người lớn, đi khám ngay.', 'Growing pain: tell an adult, go now.'), text: q('Để lâu có thể thủng.', 'Left alone it may burst.') }
        ],
        links: [
          { lesson: 'b11-digestion', note: q('Con đã theo thức ăn từ miệng tới ruột già. Ruột thừa là nhánh cụt ngay ngã rẽ giữa ruột non và ruột già.', 'You followed food from the mouth to the large intestine. The appendix is a side alley just past where the small gut meets the large.') }
        ]
      },
      practice: {
        questions: [
          mc('b11ap-p1', 'find-error',
            q('Bạn nói: “Nuốt hột ổi là hột rớt vô ruột thừa, thế nào cũng phải mổ.” Nhầm ở đâu?', 'A friend says, “Swallow guava seeds and they drop into the appendix; you are bound to need surgery.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Bao nhiêu người ăn ổi mỗi ngày?', 'How many people eat guava every day?')],
              [q('Phải nói là hột chui lên phổi', 'It should say the seeds climb to the lungs'), q('Đồ ăn đi đường nào?', 'Which way does food go?')],
              [q('Phải nói là hột nảy mầm, mọc thành cây ổi chui ra lỗ tai', 'It should say they sprout and a guava tree comes out of your ears'), q('Trong bụng có ánh sáng cho cây không?', 'Is there light in there for a tree?')],
              [q('Hột gần như luôn theo phân ra ngoài, gây viêm thì cực hiếm', 'Seeds almost always leave with the stool; trouble is extremely rare'), q('Mổ cả ngàn ca mới gặp chừng một ca có hột.', 'Surgeons see about one seed in a thousand or more operations.'), true]
            ],
            q('Nhưng ăn cả rổ ổi còn hột thì dễ táo bón. Vừa phải là được.', 'A whole basket of seedy guava may still constipate you. Go easy.'),
            { svg: figP1, alt: q('Trái ổi bổ đôi.', 'A guava cut in half.') }),
          mc('b11ap-p2', 'what-if',
            q('Giả sử một người đã cắt ruột thừa bị tiêu chảy nặng, vi khuẩn có lợi trôi đi gần hết. Theo giả thuyết trong bài, chuyện gì dễ xảy ra?', 'Suppose someone without an appendix has severe diarrhoea that flushes out most helpful bacteria. By the idea in the lesson, what is likely?'),
            [
              [q('Không bao giờ có vi khuẩn lại', 'They never have bacteria again'), q('Thức ăn hằng ngày có mang vi khuẩn không?', 'Does daily food carry bacteria?')],
              [q('Ruột thừa mọc lại', 'The appendix grows back'), q('Cắt đi rồi thì có mọc lại không?', 'Does it regrow once removed?')],
              [q('Vi khuẩn có lợi vẫn về, có thể chậm hơn chút', 'Helpful bacteria still return, perhaps a bit later'), q('Mất một chỗ trú, nhưng còn nhiều nguồn khác.', 'One shelter is gone, but there are other sources.'), true],
              [q('Vi khuẩn giận dỗi bỏ nhà đi bụi, để lại lá thư tay thật dài trên bàn', 'The bacteria run away in a huff, leaving a long letter on the table'), q('Vi khuẩn có viết thư không?', 'Do bacteria write letters?')]
            ],
            q('Đây mới là giả thuyết. Các nghiên cứu về chuyện này còn chưa thống nhất.', 'This is still a hypothesis, and studies do not all agree.'),
            { svg: figP2, alt: q('Dòng nước cuốn qua ruột.', 'A flow rushing through the gut.') }),
          mc('b11ap-p3', 'explain',
            q('Bụng đau đúng phía dưới bên phải, vậy mà bác sĩ còn thử máu với siêu âm. Vì sao chưa mổ liền?', 'The pain is low on the right, yet the doctor still orders a blood test and an ultrasound. Why not operate at once?'),
            [
              [q('Để chờ hết đau', 'To wait until it stops hurting'), q('Chờ mà không theo dõi thì có an toàn không?', 'Is waiting without checking safe?')],
              [q('Nhiều bệnh khác cũng đau giống vậy, phải kiểm cho chắc', 'Many other illnesses hurt the same way, so it must be checked'), q('Mổ nhầm cũng là một vết mổ.', 'A needless operation is still an operation.'), true],
              [q('Vì máy siêu âm đẹp', 'The scanner looks nice'), q('Máy đẹp có chữa được bệnh không?', 'Does a pretty machine cure anyone?')],
              [q('Để đếm máu', 'To count the blood'), q('Bác sĩ tìm dấu hiệu gì trong máu?', 'What sign is sought in the blood?')]
            ],
            q('Bạch cầu tăng cho biết có viêm, siêu âm cho thấy ống có to ra không. Ghép lại mới chắc.', 'More white cells point to inflammation, and the scan shows whether the tube is swollen. Together they convince.'),
            { svg: figP3, alt: q('Tờ kết quả và ống máu.', 'A result sheet and a blood tube.') }),
          {
            id: 'b11ap-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cứ 100 người thì chừng 7 người bị viêm ruột thừa vào lúc nào đó trong đời. Trường con có 1 400 học sinh. Tính ra chừng bao nhiêu em?', 'About 7 in every 100 people get appendicitis at some time in life. Your school has 1 400 pupils. About how many would that be?'),
            figure: { svg: figP4, alt: q('Một nhóm học sinh.', 'A group of pupils.') },
            answer: 98, tolerance: 0, unit: q('người', 'people'),
            commonErrors: [
              { value: 200, feedback: q('Con chia cho số người bị. Trong mỗi nhóm có mấy người bị?', 'You divided by the number affected. How many are affected in each group?') },
              { value: 1302, feedback: q('Đó là số người không bị. Đề hỏi bên nào?', 'That is how many never get it. Which side is asked for?') }
            ],
            wrongFeedback: q('Chia trường thành từng nhóm một trăm người.', 'Split the school into groups of a hundred.'),
            hint: q('Có mấy nhóm? Mỗi nhóm có mấy người bị?', 'How many groups? How many affected in each?'),
            explain: q('Đây là tính cho cả đời, không phải cho một năm học. Nhưng nó cho thấy bệnh này không hiếm.', 'This is for a whole lifetime, not one school year. Still, it shows the illness is not rare.')
          },
          {
            id: 'b11ap-p5', type: 'order', kind: 'predict',
            prompt: q('Bệnh nặng dần nếu không chữa. Xếp thứ tự.', 'How it worsens if untreated. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Miệng ống bị chặn', 'The mouth of the tube is blocked') },
              { text: q('Dịch dồn lại, ống căng to', 'Fluid collects and the tube stretches') },
              { text: q('Mạch máu bị ép, thành ống yếu đi', 'Blood vessels are squeezed and the wall weakens') },
              { text: q('Ống thủng, vi khuẩn tràn ra bụng', 'The tube bursts and bacteria spill into the belly') }
            ],
            wrongFeedback: q('Cái gì phải xảy ra thì dịch mới dồn lại?', 'What must happen before fluid collects?'),
            hint: q('Chặn, căng, yếu, thủng.', 'Blocked, stretched, weak, burst.'),
            explain: q('Chữa ở bước càng sớm thì càng nhẹ nhàng.', 'The earlier the step you treat, the easier it is.')
          },
          mc('b11ap-p6', 'compute',
            q('Bạn Lan bắt đầu đau bụng lúc 22:00, tới 14:00 hôm sau mới được đưa vào viện. Lan đã đau bao nhiêu giờ?', 'Lan’s belly starts to hurt at 22:00, and Lan gets to hospital at 14:00 the next day. For how many hours has it hurt?'),
            [
              [q('16', '16'), q('Hai tiếng tới nửa đêm, rồi cộng phần của hôm sau.', 'Two hours to midnight, then the part of the next day.'), true],
              [q('8', '8'), q('Con lấy hiệu hai con số trên đồng hồ. Giữa hai mốc có nửa đêm không?', 'You took the difference of the clock numbers. Is midnight in between?')],
              [q('36', '36'), q('Con cộng hai mốc giờ với nhau. Cộng vậy có nghĩa gì?', 'You added two clock times. What would that mean?')],
              [q('40', '40'), q('Từ tối tới trưa hôm sau có dài hơn một ngày không?', 'Is evening to next afternoon more than a day?')]
            ],
            q('Nhớ giờ bắt đầu đau giúp bác sĩ rất nhiều. Càng để lâu, nguy cơ ống bị thủng càng cao.', 'Knowing when it began helps the doctor a lot. The longer it is left, the greater the risk of bursting.'),
            { svg: figP6, alt: q('Cái đồng hồ.', 'A clock.') })
        ]
      },
      apply: {
        intro: q('Em họ đau bụng nửa đêm, cái bồn rửa bị nghẹt, và bí mật của bạn.', 'A cousin ill at midnight, a blocked sink, and a friend’s secret.'),
        questions: [
          mc('b11ap-a1', 'real-world',
            q('Nửa đêm em họ ôm bụng dưới bên phải, ói, người hâm hấp. Dì định cho uống thuốc xổ rồi chườm nóng. Con nói gì?', 'At midnight a young cousin clutches the lower right belly, vomits and feels warm. Your aunt reaches for a laxative and a hot pack. What do you say?'),
            [
              [q('Đừng dì ơi, đưa em đi cấp cứu liền, đừng cho ăn uống gì thêm', 'Please don’t; take them to emergency now, with no more food or drink'), q('Thuốc xổ và chườm nóng có thể làm ruột thừa viêm dễ thủng.', 'Laxatives and heat may make an inflamed appendix burst.'), true],
              [q('Sáng mai hãy tính', 'Let’s see in the morning'), q('Mỗi giờ trôi qua thì nguy cơ tăng hay giảm?', 'Does the risk rise or fall each hour?')],
              [q('Cho uống thuốc giảm đau rồi ngủ', 'Give a painkiller and sleep'), q('Hết đau thì chỗ viêm có hết chưa?', 'If the pain fades, is the inflammation gone?')],
              [q('Bật nhạc sàn thật to cho em nhảy một lát, mồ hôi ra là khỏi bệnh', 'Put on loud dance music; a good sweat will cure anything'), q('Đang đau mà nhảy thì sao?', 'What does dancing do to that pain?')]
            ],
            q('Gọi 115 hoặc tự đưa đi, cách nào nhanh hơn. Uống thuốc gì cũng phải hỏi bác sĩ trước.', 'Call 115 or drive there, whichever is faster. Ask a doctor before giving any medicine.'),
            { svg: figA1, alt: q('Trẻ nằm trên giường ban đêm.', 'A child in bed at night.') }),
          mc('b11ap-a2', 'connect',
            q('Cọng rau bịt cổ ống bồn rửa chén: nước ứ đầy bồn, để qua đêm bốc mùi. Giống điều gì trong bài?', 'A leaf stalk plugs the kitchen sink. Water fills the bowl and by morning it smells. What in the lesson is this like?'),
            [
              [q('Lợi khuẩn trú trong ống', 'Helpful bacteria sheltering'), q('Bồn này đang giúp ai trú ẩn hay đang nghẹt?', 'Is this sink a shelter, or jammed?')],
              [q('Vết mổ lành lại', 'A wound healing'), q('Chỗ nào trong bồn đang lành?', 'What is healing in the sink?')],
              [q('Đau quanh rốn', 'Pain round the navel'), q('Cái bồn có thấy đau không?', 'Does a sink feel pain?')],
              [q('Lối ra duy nhất bị nghẹt nên mọi thứ dồn lại rồi hỏng', 'The one way out is jammed, so everything backs up and goes bad'), q('Nghẹt một chỗ nhỏ mà cả phần phía sau khổ theo.', 'One small jam, and all behind it suffers.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bồn thì tự thông được, còn bụng thì đừng tự nắn bóp, phải để bác sĩ.', 'The picture breaks at one point: you can clear a sink yourself, but never press and knead a belly. Leave that to a doctor.'),
            { svg: figA2, alt: q('Bồn rửa bị nghẹt.', 'A blocked sink.') }),
          {
            id: 'b11ap-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn đau bụng từ sáng, đi không thẳng lưng, mà sợ mổ nên dặn con đừng nói với ai. Con nói gì với bạn?', 'Your friend’s belly has hurt since morning and they walk bent over. Afraid of surgery, they beg you to tell no one. What do you say?'),
            figure: { svg: figA3, alt: q('Một bạn ôm bụng, một bạn đứng cạnh.', 'One child holding their belly, another beside them.') },
            points: [
              q('Sợ là chuyện bình thường, mình không chê bạn.', 'Being scared is normal, and I will not tease you.'),
              q('Đau tăng dần mà giấu đi mới nguy hiểm; khám sớm thì chữa nhẹ hơn.', 'Hiding a growing pain is the real danger; an early check means easier treatment.'),
              q('Mình phải báo cô giáo hay ba mẹ ngay, và mình đi cùng bạn.', 'I have to tell a teacher or your parents now, and I will come with you.')
            ],
            model: q('Con nói: “Mình biết bạn sợ, mình cũng sợ mổ lắm. Nhưng đau tới nỗi đi khom vậy thì mình không giữ bí mật được đâu.” Chưa chắc bạn phải mổ, bác sĩ khám rồi mới biết. Giờ mình dìu bạn tới phòng y tế, cô gọi cho mẹ bạn, mình ngồi đó chờ với bạn.', 'I say, “I know you are scared; surgery scares me too. But if it hurts so much you walk bent over, I cannot keep this secret.” You may not need surgery at all; a doctor has to look first. Let me help you to the nurse’s room. They will call your mum and I will wait with you.'),
            explain: q('Có những bí mật không nên giữ: chuyện sức khoẻ, chuyện an toàn của bạn mình.', 'Some secrets should not be kept: those about a friend’s health or safety.')
          }
        ],
        mission: q('Lấy chiếc găng tay cao su, cho vào một ngón chừng hai muỗng nước. Xoắn chặt gốc ngón rồi bóp nhẹ phần đáy ngón trên bồn rửa. Đoán trước: chỗ khác của ngón sẽ căng hay xẹp? Xong nhớ bỏ găng vào thùng rác.', 'Put about two spoonfuls of water into one finger of a rubber glove. Twist its base shut and gently squeeze part of the finger over the sink. Guess first: will the rest of the finger go tight or slack? Bin the glove afterwards.')
      },
      review: {
        cards: [
          { id: 'b11ap-r1', front: q('Ruột thừa nối vào đâu?', 'What does the appendix join?'), back: q('Đầu ruột già.', 'The start of the large intestine.') },
          { id: 'b11ap-r2', front: q('Vì sao ống này dễ bị nghẹt?', 'Why does it block easily?'), back: q('Nó chỉ có một đầu hở.', 'It has just one open end.') },
          { id: 'b11ap-r3', front: q('Đau thường đi từ đâu tới đâu?', 'Where does the pain often go?'), back: q('Từ quanh rốn xuống dưới bên phải.', 'From the navel to the lower right.') },
          { id: 'b11ap-r4', front: q('Nghi viêm ruột thừa thì đừng làm gì?', 'What must you avoid if you suspect it?'), back: q('Uống thuốc xổ, chườm nóng, chờ đợi.', 'Laxatives, heat and waiting.') },
          { id: 'b11ap-r5', front: q('Cắt ruột thừa rồi có sống khoẻ không?', 'Can you live well without it?'), back: q('Có, vẫn khoẻ.', 'Yes, quite well.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
