/* Lesson: c12-desalination — Khử mặn: chưng cất, thẩm thấu ngược, nước thải mặn (Hoá học 12, chuyên đề xử lí nước, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-desalination/salt-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bfdbfe', GY = '#cbd5e1', DG = '#475569', BR = '#92400e', SK = '#fed7aa', WH = '#ffffff', YL = '#facc15';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function salt(l) { return l.map(function (p) { return ball(p[0], p[1], 5, WH); }).join(''); }
  function pot(y) { return '<path d="M62,' + y + ' H146 V96 Q146,108 134,108 H74 Q62,108 62,96 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function tank(l, r) { return rect(56, 28, 49, 78, l, 2) + rect(105, 28, 49, 78, r, 2) + '<path d="M105,28 V106" stroke="' + RD + '" stroke-width="5" stroke-dasharray="8 6"/>'; }
  function tree(c) { return rect(99, 70, 10, 38, BR, 1) + ball(104, 46, 26, c); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card('<path d="M76,20 H132 L142,106 H66 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="4"/>' + salt([[90, 50], [116, 58], [94, 80], [118, 88]]) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figIons = centred(rect(56, 22, 98, 86, LB, 4) + ball(78, 48, 11, YL) + ball(126, 80, 15, GN) + ball(80, 86, 11, YL) + ball(124, 42, 15, GN), 95);
  var figCloth = centred(path('M56,64 H70 M80,64 H94 M104,64 H118 M128,64 H150', BR, 7) + salt([[75, 40], [99, 36], [123, 42], [75, 90], [99, 94], [123, 88]]) + path('M140,30 V50 M140,78 V98 M133,90 L140,99 L147,90', BL, 4), 97);
  var figBoil = centred(pot(62) + salt([[80, 86], [104, 92], [128, 84]]) + path('M84,52 Q76,42 84,32 Q92,22 84,14 M124,52 Q116,42 124,32 Q132,22 124,14', '#94a3b8', 5), 96);

  /* learning part 2 */
  var figOsmosis = centred(tank(LB, LB) + salt([[122, 44], [140, 60], [122, 78], [140, 94]]) + path('M66,64 H94 M85,55 L95,64 L85,73', BL, 5), 95);
  var figReverse = centred(tank(LB, LB) + salt([[122, 42], [142, 46], [122, 90], [142, 94]]) + path('M146,68 H66 M77,59 L65,68 L77,77', RD, 5), 95);
  var figPump = centred(rect(56, 46, 40, 40, DG, 6) + ball(76, 66, 12, WH) + path('M76,66 L84,58', RD, 4) + path('M98,66 H122 M113,57 L123,66 L113,75', RD, 5) + rect(128, 34, 22, 64, GY, 8), 97);

  /* learning part 3 */
  var figPrice = centred('<path d="M78,18 L58,66 H76 L68,106 L98,52 H80 L92,18 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="4"/>' + rect(112, 44, 38, 62, LB, 3) + salt([[122, 58], [140, 62], [122, 78], [140, 82], [131, 96]]), 96);
  var figRain = centred(path('M66,18 L60,32 M92,14 L86,28 M118,14 L112,28 M144,18 L138,32', BL, 5) + '<path d="M80,44 H128 Q146,74 128,108 H80 Q62,74 80,44 Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="4"/>' + rect(74, 38, 60, 9, DG, 3), 98);

  /* questions */
  var figC1 = card(pot(56) + rect(56, 42, 96, 10, DG, 4) + ball(104, 34, 6, INK) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(80, 24, 48, 50, GY, 8) + path('M92,76 V104 M84,95 L92,105 L100,95', BL, 5) + path('M118,76 V104 M110,95 L118,105 L126,95', DG, 5) + sep(172) + ques(286, 84), 126);
  var figP1 = card('<path d="M76,22 H132 L124,106 H84 Z" fill="#eff6ff" stroke="' + INK + '" stroke-width="4"/>' + path('M81,48 H127', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP2 = card(path('M104,20 V40 M104,86 V106', RD, 9) + ball(72, 62, 7, WH) + ball(132, 62, 7, LB) + sep(172) + ques(286, 84), 126);
  var figP3 = card(path('M56,100 H152', BR, 6) + path('M66,98 V74 M66,84 L58,74 M66,84 L74,74 M92,98 V74 M92,84 L84,74 M92,84 L100,74 M118,98 V74 M118,84 L110,74 M118,84 L126,74 M144,98 V74', GN, 4) + ball(104, 38, 15, YL) + sep(172) + ques(286, 84), 126);
  var figP4 = card(pot(50) + salt([[80, 74], [104, 80], [128, 74], [92, 94], [118, 94]]) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(82, 22, 44, 84, GY, 10) + path('M56,40 H78 M70,32 L79,40 L70,48', BL, 5) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(84, 46, 40, 62, '#f8fafc', 8) + rect(88, 34, 32, 12, YL, 2) + '<path d="M94,34 Q96,16 104,14 Q112,16 114,34 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M56,106 L152,106 V52 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + ball(100, 58, 17, BR) + sep(172) + ques(286, 84), 126);
  var figA3 = card(tree('#ca8a04') + path('M58,92 Q72,82 84,100', BL, 6) + sep(172) + ques(286, 84), 126);
  var figSummary = figReverse;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-desalination',
    version: 1,
    minutes: 45,
    summary: q('Muối tan thì vải, phèn hay đun sôi đều không lấy ra được. Chưng cất cho nước bay đi, còn RO ép nước qua màng. Cả hai tốn năng lượng và để lại nước rất mặn.', 'Cloth, alum or boiling cannot remove dissolved salt. Distilling lets water fly off; RO presses it through a membrane. Both need energy and leave brine.'),
    terms: [q('chưng cất', 'distillation'), q('thẩm thấu ngược (RO)', 'reverse osmosis (RO)'), q('màng bán thấm', 'semipermeable membrane'), q('nước muối đậm đặc', 'brine')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Siêu Thị Kiến Thức', verified: '2026-12-27', title: q('Biến nước biển thành nước ngọt', 'Turning sea water into fresh water (Vietnamese)'), url: 'https://www.youtube.com/watch?v=v02PcGW7Z6c' },
      { kind: 'video', lang: 'en', source: 'SydneyWaterTV', verified: '2026-12-27', title: q('Thẩm thấu ngược hoạt động thế nào? (tiếng Anh)', 'How does reverse osmosis work?'), url: 'https://www.youtube.com/watch?v=aVdWqbpbv_Y' }
    ],
    steps: {
      hook: {
        scenario: q('Mùa khô ở miền Tây, nước biển lấn sâu vào sông. Lan múc nước lên, thấy trong veo. Lan lọc qua khăn, đánh phèn, rồi đun sôi sùng sục. Nếm thử một chút: vẫn mặn!', 'It is the dry season in the Mekong Delta and the sea has pushed up the river. The water Lan scoops looks clear. Lan strains it through cloth, clears it with alum and boils it hard. One tiny taste: still salty!'),
        prompt: q('Làm sao tách được muối ra khỏi nước?', 'How can salt be parted from the water?'),
        figure: { svg: figHook, alt: q('Ca nước mặn.', 'A scoop of salty water.') },
        options: [
          { text: q('Khuấy thật lâu cho muối lắng xuống', 'Stir for ages until the salt sinks') },
          { text: q('Chờ cho muối tự bay đi', 'Wait for the salt to fly off') },
          { text: q('Cho nước đi, bắt muối ở lại', 'Let the water go and make the salt stay') }
        ],
        answer: 2,
        reveal: q('Có hai cách. Một là cho nước bay hơi rồi hứng lại, muối nằm lại trong nồi. Hai là ép nước qua một lớp màng cực mịn, muối bị chặn. Mùa khô 2019–2020, gần một trăm ngàn hộ miền Tây thiếu nước ngọt, nên chuyện này rất đáng học.', 'There are two ways. Let the water evaporate and catch it, leaving salt in the pot. Or press water through an extremely fine membrane that blocks salt. In the 2019–2020 dry season nearly a hundred thousand delta homes ran short of fresh water, so this is well worth learning.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-desalination/salt-lab',
        tasks: [
          { id: 'c12ds-t1', auto: true, text: q('Mở Mặn thêm hay bớt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open More salty or less. Get 4 cases right on the first guess.') },
          { id: 'c12ds-t2', auto: true, text: q('Mở Mùa nước mặn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The salty season. Get 4 cases right on the first guess.') },
          { id: 'c12ds-t3', auto: false, text: q('Hỏi người nhà: nước mình dùng từ đâu tới? Sông, giếng, mưa hay nhà máy? Vẽ đường đi của nó rồi đánh dấu.', 'Ask at home where your water comes from: river, well, rain or plant? Draw its journey, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Muối trốn trong nước', 'Salt hiding in water'), items: [
              { svg: figIons, alt: q('Ion muối trong nước.', 'Salt ions in water.'), text: q('Muối tan ra thành **ion Na⁺ và Cl⁻**, nhỏ tới mức **mắt không thấy**.', 'Salt dissolves into **Na⁺ and Cl⁻ ions**, far too small **to see**.') },
              { svg: figCloth, alt: q('Muối lọt qua vải.', 'Salt passing through cloth.'), text: q('**Vải** hay **bông lọc** chỉ giữ được cát, bùn. Ion thì **lọt qua hết**.', '**Cloth** or **cotton filters** hold sand and mud. Ions **slip straight through**.') },
              { svg: figBoil, alt: q('Nồi nước sôi.', 'A boiling pot.'), text: q('Ở 100 °C, **nước hoá hơi**. Ion muối thì **không bay** ở nhiệt độ ấy.', 'At 100 °C **water turns to vapour**. Salt ions do **not fly off** at that heat.') }
          ] },
          { type: 'check', question: mc('c12ds-c1', 'predict',
            q('Lan nấu nồi nước mặn, đậy nắp. Chờ nguội, Lan nếm giọt nước đọng dưới nắp. Vị ra sao?', 'Lan heats a covered pot of salty water. When it cools, Lan tastes the drops under the lid. What are they like?'),
            [
              [q('Mặn hơn trong nồi', 'Saltier than the pot'), q('Ion muối có bay lên tới nắp không?', 'Do salt ions fly up to the lid?')],
              [q('Nhạt như nước mưa', 'Plain, like rainwater'), q('Chỉ có phân tử nước bay lên rồi ngưng lại.', 'Just water molecules rose and turned back to liquid.'), true],
              [q('Ngọt như nước mía', 'Sweet as cane juice'), q('Trong nồi có đường không?', 'Was there sugar in the pot?')],
              [q('Có vị của cái nắp nồi đang giận vì bị hơi nóng phả vào mặt suốt buổi chiều', 'Like an angry lid that had steam in its face all afternoon'), q('Nắp nồi có biết giận không?', 'Can a lid be angry?')]
            ],
            q('Đó là chưng cất. Mưa cũng sinh ra kiểu ấy: nước biển bay hơi, muối ở lại biển.', 'That is distillation. Rain forms the same way: sea water evaporates and the salt stays behind.'),
            { svg: figC1, alt: q('Nồi nước đậy nắp.', 'A covered pot.') }) },
          { type: 'chain', title: q('Ép nước đi ngược', 'Pushing water backwards'), items: [
              { svg: figOsmosis, alt: q('Nước tự đi sang bên mặn.', 'Water drifting to the salty side.'), text: q('Qua **màng bán thấm**, nước tự đi từ bên **nhạt sang bên mặn**. Đó là **thẩm thấu**.', 'Through a **semipermeable membrane**, water drifts from the **fresh to the salty** side: **osmosis**.') },
              { svg: figReverse, alt: q('Ép nước quay lại.', 'Water pressed back.'), text: q('Bơm **ép đủ mạnh** vào bên mặn, nước **đi ngược** sang bên nhạt: **thẩm thấu ngược**, tức là **RO**.', 'Pump **hard enough** on the salty side and water **goes back** to the fresh side: **reverse osmosis**, or **RO**.') },
              { svg: figPump, alt: q('Bơm và ống màng.', 'A pump and a membrane tube.'), text: q('Nước càng mặn càng phải **ép mạnh**. Với nước biển, áp suất gấp **mấy chục lần** khí quyển.', 'The saltier the water, the **harder the push**. Sea water needs **dozens of times** air pressure.') }
          ] },
          { type: 'check', question: mc('c12ds-c2', 'explain',
            q('Máy lọc RO có hai đường ra: một vòi uống, một ống thải. Nước ở ống thải mặn hơn cả nước đưa vào. Vì sao?', 'An RO machine has two outlets: a drinking tap and a waste pipe. The waste is saltier than the water going in. Why?'),
            [
              [q('Máy tự sinh ra muối', 'The machine makes salt'), q('Muối làm ra từ đâu nếu không có trong nước?', 'From what, if not from the water?')],
              [q('Ống thải bị dơ', 'The waste pipe is dirty'), q('Thay ống mới thì nước thải có hết mặn không?', 'Would a new pipe stop the saltiness?')],
              [q('Muối bị chặn dồn hết vào phần nước còn lại', 'All the blocked salt is packed into the water left over'), q('Bấy nhiêu muối mà ít nước hơn.', 'As much salt, but less water.'), true],
              [q('Máy ghét ống thải nên cứ chiều chiều lại lén rắc thêm một nắm muối hột cho bõ ghét', 'The machine dislikes the pipe and sneaks in a handful of coarse salt every evening'), q('Máy có tay để rắc không?', 'Has the machine got hands?')]
            ],
            q('Nhà máy lọc nước biển phải tính chỗ xả phần này. Xả dồn một chỗ thì cá tôm ở đó khổ.', 'Sea-water plants must plan where this goes. Dumped in one spot, it hurts the fish there.'),
            { svg: figC2, alt: q('Máy có hai đường nước ra.', 'A filter with two outlets.') }) },
          { type: 'chain', title: q('Cái giá của nước ngọt', 'The price of fresh water'), items: [
              { svg: figPrice, alt: q('Điện và nước thải mặn.', 'Power and salty waste.'), text: q('Lọc nước biển **tốn điện** hơn xử lí nước sông khoảng **mười lần**, và còn thải ra **nước rất mặn**.', 'Filtering sea water takes about **ten times the power** of treating river water, and leaves **brine**.') },
              { svg: figRain, alt: q('Lu hứng nước mưa.', 'A jar catching rain.'), text: q('Cách rẻ nhất vẫn là **giữ nước ngọt đang có**: trữ mưa, **đậy kín**, dùng tiết kiệm.', 'The cheapest way is still to **keep the fresh water we have**: store rain, **cover it**, use it sparingly.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi màng chặn hết muối. Màng thật vẫn để lọt một ít, và cần thay theo hạn.', 'We treat the membrane as stopping all salt. Real ones let a little through and need changing.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nước đi đâu, và muối ở lại đâu?', 'Ask: where does the water go, and where does the salt stay?') },
        keyPoints: [
          { svg: figBoil, alt: q('Đun sôi không lấy muối ra.', 'Boiling removes no salt.'), text: q('Chỉ có nước bay đi.', 'Just the water flies off.') },
          { svg: figReverse, alt: q('RO ép nước qua màng.', 'RO presses water through a membrane.'), text: q('Muối bị chặn lại.', 'Salt is blocked.') },
          { svg: figPrice, alt: q('Muối không biến mất.', 'The salt does not vanish.'), text: q('Nó dồn vào nước thải.', 'It gathers in the waste.') }
        ],
        links: [
          { lesson: 'c12-water', note: q('Con đã biết cách làm trong và khử trùng nước. Hai việc ấy không lấy được muối tan, nên cần thêm màng.', 'You know how water is cleared and disinfected. Neither removes dissolved salt, so a membrane is needed.') }
        ]
      },
      practice: {
        questions: [
          mc('c12ds-p1', 'find-error',
            q('Bạn nói: “Nước này trong veo, thấy cả đáy ly, chắc chắn uống được.” Nhầm ở đâu?', 'A friend says, “This water is so clear I can see the bottom, so it must be safe to drink.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Hoà một muỗng muối vào nước, con còn thấy muối không?', 'Stir in a spoon of salt: can you still see it?')],
              [q('Phải nói là nước đục mới uống được', 'It should say cloudy water is the safe kind'), q('Con muốn uống ly nước đục không?', 'Would you like a cloudy glass?')],
              [q('Phải nói là nước chỉ uống được khi soi thấy mặt mình đang cười trong đó', 'It should say water is safe when your reflection in it is smiling'), q('Mặt cười có diệt được vi khuẩn không?', 'Does a smile kill germs?')],
              [q('Mắt không thấy muối tan hay vi khuẩn', 'Eyes miss dissolved salt and germs'), q('Trong là một chuyện, sạch là chuyện khác.', 'Clear is one thing; clean is another.'), true]
            ],
            q('Muốn biết mặn hay không thì đo bằng máy đo độ mặn. Nước lạ thì đừng nếm.', 'To know about salt, use a salinity meter. Do not taste strange water.'),
            { svg: figP1, alt: q('Ly nước trong.', 'A glass of clear water.') }),
          mc('c12ds-p2', 'what-if',
            q('Giả sử màng RO bị mòn, lỗ rộng ra gấp trăm lần. Nước ở vòi uống sẽ ra sao?', 'Suppose an RO membrane wore out and its gaps became a hundred times wider. What would the drinking tap give?'),
            [
              [q('Tinh khiết hơn vì chảy mạnh hơn', 'Purer water, as it flows faster'), q('Lỗ rộng thì cái gì cũng dễ chui qua, trong đó có gì?', 'Wider gaps let more through. What might come too?')],
              [q('Không có giọt nào', 'Not a drop'), q('Lỗ rộng ra thì nước khó qua hơn sao?', 'Do wider gaps make it harder for water?')],
              [q('Nước mặn gần như chưa lọc', 'Water almost as salty as before'), q('Muối theo nước chui qua luôn.', 'The salt goes through along with the water.'), true],
              [q('Toàn cá khô, vì cả đàn cá chui qua được rồi tự phơi nắng ngay miệng vòi', 'Dried fish, since a whole shoal swam through and sunned itself on the tap'), q('Lỗ có rộng bằng con cá không?', 'Are the gaps as wide as a fish?')]
            ],
            q('Vì vậy máy lọc phải thay màng đúng hạn. Quá hạn thì máy vẫn chạy mà nước không sạch.', 'So membranes must be changed on time. A worn one still runs, but the water is not clean.'),
            { svg: figP2, alt: q('Màng có lỗ rất rộng.', 'A membrane with a very wide gap.') }),
          mc('c12ds-p3', 'explain',
            q('Đun nước biển rồi hứng hơi cũng ra nước ngọt. Vậy mà không ai làm thế để tưới cả cánh đồng. Vì sao?', 'Boiling sea water and catching the steam gives fresh water. Yet nobody waters whole rice fields that way. Why?'),
            [
              [q('Lúa không thích nước từ hơi', 'Rice dislikes water from steam'), q('Mưa từ đâu mà có?', 'Where does rain come from?')],
              [q('Tốn quá nhiều nhiệt để hoá hơi từng ấy nước', 'It takes too much heat to vaporise that much water'), q('Nước hoá hơi ngốn rất nhiều năng lượng.', 'Turning water to vapour swallows a lot of energy.'), true],
              [q('Nước từ hơi vẫn còn mặn', 'Water from steam is still salty'), q('Muối ở lại đâu khi nước bay đi?', 'Where does the salt stay as water leaves?')],
              [q('Nước biển hết rồi', 'The sea has run out'), q('Biển chiếm bao nhiêu phần mặt đất?', 'How much of the Earth is sea?')]
            ],
            q('Ở vài nước khô hạn có nhà máy chưng cất, nhưng họ tận dụng hơi nóng thừa của nhà máy điện.', 'Some dry countries do have distillation plants, but they use spare heat from power stations.'),
            { svg: figP3, alt: q('Ruộng lúa khô dưới nắng.', 'A dry rice field in the sun.') }),
          {
            id: 'c12ds-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nồi có 12 lít nước, mỗi lít chứa 5 g muối. Đun tới khi còn 8 lít. Lúc này mỗi lít chứa mấy gam muối?', 'A pot holds 12 litres of water with 5 g of salt in each litre. It is boiled down to 8 litres. How many grams of salt are in each litre now?'),
            figure: { svg: figP4, alt: q('Nồi nước mặn.', 'A pot of salty water.') },
            answer: 7.5, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 5, feedback: q('Nước vơi rồi mà muối thì sao?', 'Water has gone. What about the salt?') },
              { value: 15, feedback: q('Con chia cho phần nước bay đi. Muối nằm trong phần nào?', 'You divided by the water that left. Which part holds the salt?') }
            ],
            wrongFeedback: q('Tính tổng số gam muối trong nồi trước.', 'Find the total grams of salt first.'),
            hint: q('Muối còn nguyên. Chia cho số lít còn lại.', 'All the salt remains. Divide by the litres left.'),
            explain: q('Vậy đun sôi diệt được mầm bệnh nhưng làm nước mặn hơn.', 'So boiling kills germs but leaves water saltier.')
          },
          {
            id: 'c12ds-p5', type: 'order', kind: 'predict',
            prompt: q('Từ biển tới vòi nước: xếp thứ tự.', 'From sea to tap: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hút nước biển vào nhà máy', 'Draw sea water into the plant') },
              { text: q('Lọc bỏ rác, cát và rong', 'Strain out litter, sand and weed') },
              { text: q('Bơm ép nước qua màng RO', 'Pump it hard through RO membranes') },
              { text: q('Thêm chút khoáng, khử trùng, đưa tới nhà', 'Add some minerals, disinfect, send to homes') }
            ],
            wrongFeedback: q('Cát mà chạm vào màng mỏng thì sao?', 'What would sand do to a thin membrane?'),
            hint: q('Hút, lọc thô, ép, hoàn thiện.', 'Draw, strain, press, finish.'),
            explain: q('Lọc thô đi trước để màng khỏi nghẹt và rách.', 'Straining first keeps the membrane from clogging and tearing.')
          },
          mc('c12ds-p6', 'compute',
            q('Đưa 250 lít nước biển vào máy, thu được 100 lít nước ngọt. Tỉ lệ thu hồi là bao nhiêu phần trăm?', 'A plant takes in 250 litres of sea water and yields 100 litres of fresh water. What percentage is recovered?'),
            [
              [q('40%', '40%'), q('Lấy nước ngọt chia cho nước đưa vào.', 'Divide fresh water by the water taken in.'), true],
              [q('60%', '60%'), q('Đó là phần của dòng nào?', 'Which stream has that share?')],
              [q('150%', '150%'), q('Con vừa trừ. Tỉ lệ thu hồi có vượt quá toàn bộ được không?', 'You subtracted. Can you recover more than all of it?')],
              [q('2,5%', '2.5%'), q('Con chia ngược rồi. Số nào là phần, số nào là tổng?', 'You divided the wrong way. Which is the part and which the whole?')]
            ],
            q('Phần còn lại là nước rất mặn. Trung bình các nhà máy thải nhiều hơn lượng nước ngọt làm ra.', 'The rest is very salty water. On average, plants give off more of it than fresh water.'),
            { svg: figP6, alt: q('Nước vào bộ lọc.', 'Water entering a filter.') })
        ]
      },
      apply: {
        intro: q('Bình sữa em bé, hòn đá trên dốc, và cây xoài rụng lá.', 'A baby’s bottle, a rock on a slope, and a mango tree losing leaves.'),
        questions: [
          mc('c12ds-a1', 'real-world',
            q('Mùa hạn mặn, nước máy nhà Nam lợ lợ. Người nhà tính đun sôi thật kĩ để pha sữa cho em bé. Con góp ý gì?', 'In the salty dry season Nam’s tap water tastes brackish. The family plans to boil it well and mix the baby’s milk with it. What do you suggest?'),
            [
              [q('Xin hoặc mua nước ngọt sạch để pha, vì đun sôi không bớt muối', 'Get clean fresh water for the milk, as boiling removes no salt'), q('Thận em bé còn yếu, thừa muối rất hại. Em đã uống thì hỏi bác sĩ.', 'A baby’s kidneys are weak; extra salt harms. If already given, ask a doctor.'), true],
              [q('Đun lâu gấp ba cho chắc', 'Boil it three times as long'), q('Đun càng lâu thì nồi càng mặn hay càng nhạt?', 'Does longer boiling make it saltier or plainer?')],
              [q('Thêm đường cho át vị mặn', 'Add sugar to hide the taste'), q('Che vị đi thì muối có biến mất không?', 'Does hiding the taste remove the salt?')],
              [q('Cho em bé tập ăn mặn từ nhỏ để lớn lên làm nghề nếm nước mắm cho cả xóm', 'Train the baby on salt early for a career tasting fish sauce for the street'), q('Em bé mấy tháng tuổi có đi làm được không?', 'Can a baby have a job?')]
            ],
            q('Đun sôi vẫn cần để diệt mầm bệnh, nhưng phải đun nước ngọt.', 'Boiling is still needed to kill germs, but boil fresh water.'),
            { svg: figA1, alt: q('Bình sữa em bé.', 'A baby’s bottle.') }),
          mc('c12ds-a2', 'connect',
            q('Đặt hòn đá tròn trên dốc, buông tay là nó lăn xuống. Muốn nó lên dốc thì phải đẩy thật mạnh. Giống điều gì trong bài?', 'A round rock on a slope rolls down when you let go. To get it uphill you must push really hard. What in the lesson is this like?'),
            [
              [q('Muối ở lại khi nước bay hơi', 'Salt staying as water evaporates'), q('Hòn đá có bay hơi không?', 'Does the rock evaporate?')],
              [q('Vải không giữ được muối', 'Cloth failing to hold salt'), q('Trong chuyện này có cái gì lọt qua lỗ không?', 'Does anything slip through a hole here?')],
              [q('Trữ mưa trong lu', 'Storing rain in a jar'), q('Có ai cất hòn đá đi để dành không?', 'Is anyone saving the rock for later?')],
              [q('Dùng lực thắng chiều mà nước vốn muốn đi', 'Using force to beat the way water wants to go'), q('Buông tay, ngừng bơm, thì mọi thứ lại theo chiều cũ.', 'Let go, or stop the pump, and it all goes the old way.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hòn đá bị kéo bởi trọng lực, còn nước dịch chuyển vì hai bên khác độ mặn.', 'The picture breaks at one point: gravity pulls the rock, but water moves because the two sides differ in salt.'),
            { svg: figA2, alt: q('Hòn đá trên dốc.', 'A rock on a slope.') }),
          {
            id: 'c12ds-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà bên lọc nước lợ bằng máy RO, ngày nào cũng xả ống thải vào gốc xoài. Lá xoài cháy mép, rụng dần. Con nói gì với họ?', 'The neighbours filter brackish water with an RO machine and drain the waste onto a mango tree daily. Its leaves are browning and falling. What do you tell them?'),
            figure: { svg: figA3, alt: q('Cây xoài lá vàng.', 'A mango tree with yellow leaves.') },
            points: [
              q('Nước ở ống thải mặn hơn nước đưa vào.', 'The waste water is saltier than what went in.'),
              q('Muối tích trong đất làm rễ khó hút nước, cây héo.', 'Salt builds up in soil, roots struggle to drink, the tree wilts.'),
              q('Ngưng xả vào gốc; tưới nước ngọt cho đất nhả bớt muối.', 'Stop draining it there; flush the soil with fresh water.')
            ],
            model: q('Con nói: “Cô ơi, nước thải của máy còn mặn hơn nước giếng nữa đó.” Đổ hoài thì muối đọng trong đất, rễ xoài khát ngay trong đất ướt. Cô chuyển ống ra chỗ khác giùm cây nha. Mùa mưa tới, nước mưa sẽ rửa bớt muối. Mình hỏi thêm cán bộ nông nghiệp cho chắc.', 'I say, “The waste is even saltier than your well water.” Salt builds up, so the roots go thirsty in wet soil. Please move the pipe away from the tree. When the rains come they will wash some salt out. Let us also ask the farm adviser to be sure.'),
            explain: q('Lọc nước không làm muối biến mất. Nó chỉ dời muối sang chỗ khác.', 'Filtering does not make salt vanish. It moves the salt elsewhere.')
          }
        ],
        mission: q('Lấy hai cái đĩa sẫm màu. Một đĩa đổ nước lọc, một đĩa đổ nước pha muối, lượng như nhau. Phơi nắng tới khô. Đoán trước đĩa nào còn vệt trắng. Vệt ấy là gì, và nước đã đi đâu?', 'Take two dark plates. Put plain water in one and salty water in the other, equal amounts. Leave them in the sun to dry. Guess first which keeps a white stain. What is it, and where did the water go?')
      },
      review: {
        cards: [
          { id: 'c12ds-r1', front: q('Đun sôi có bớt mặn không?', 'Does boiling remove salt?'), back: q('Không, còn mặn hơn.', 'No, it gets saltier.') },
          { id: 'c12ds-r2', front: q('Chưng cất là gì?', 'What is distillation?'), back: q('Cho nước bay hơi rồi hứng lại.', 'Evaporating water and catching it.') },
          { id: 'c12ds-r3', front: q('RO làm gì?', 'What does RO do?'), back: q('Ép nước qua màng, chặn muối.', 'Presses water through a membrane, blocking salt.') },
          { id: 'c12ds-r4', front: q('Vì sao phải ép mạnh?', 'Why push so hard?'), back: q('Vì nước vốn chạy về bên mặn.', 'Water naturally heads for the salty side.') },
          { id: 'c12ds-r5', front: q('Muối đi đâu sau khi lọc?', 'Where does the salt go?'), back: q('Dồn vào nước thải.', 'Into the waste water.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
