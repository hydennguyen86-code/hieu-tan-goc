/* Lesson: p11-lightningrod — Kim thu sét: điện trường ở đầu nhọn, tia dẫn, dây nối đất, giới hạn bảo vệ (Vật lí 11, điện trường, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-lightningrod/strike-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e', CL = '#94a3b8', WA = '#fef3c7';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function cloud(x, y) { return '<path d="M' + (x - 42) + ',' + (y + 14) + ' Q' + (x - 48) + ',' + (y - 6) + ' ' + (x - 24) + ',' + (y - 6) + ' Q' + (x - 12) + ',' + (y - 22) + ' ' + (x + 8) + ',' + (y - 12) + ' Q' + (x + 30) + ',' + (y - 18) + ' ' + (x + 34) + ',' + (y - 2) + ' Q' + (x + 50) + ',' + y + ' ' + (x + 42) + ',' + (y + 14) + ' Z" fill="' + CL + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function minus(x, y) { return path('M' + (x - 5) + ',' + y + ' H' + (x + 5), WH, 4); }
  function plus(x, y) { return path('M' + (x - 5) + ',' + y + ' H' + (x + 5) + ' M' + x + ',' + (y - 5) + ' V' + (y + 5), RD, 4); }
  function house(x, y) { return '<path d="M' + (x - 30) + ',' + y + ' L' + x + ',' + (y - 22) + ' L' + (x + 30) + ',' + y + ' Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + rect(x - 24, y, 48, 28, WA, 1); }
  function rod(x, y, h) { return path('M' + x + ',' + y + ' V' + (y - h), DG, 4); }
  function bolt(x, y) { return '<path d="M' + (x + 4) + ',' + y + ' L' + (x - 9) + ',' + (y + 18) + ' H' + (x + 1) + ' L' + (x - 5) + ',' + (y + 34) + ' L' + (x + 11) + ',' + (y + 12) + ' H' + (x + 2) + ' L' + (x + 10) + ',' + y + ' Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(house(100, 80) + rod(100, 58, 34) + path('M100,58 L134,82 V112', DG, 4) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figCharge = mid(cloud(104, 30) + minus(82, 36) + minus(104, 36) + minus(126, 36) + path('M56,104 H152', BR, 5) + plus(74, 92) + plus(104, 92) + plus(134, 92));
  var figCrowd = mid(path('M56,106 H152', BR, 5) + '<path d="M84,104 Q104,20 124,104 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + plus(104, 58) + plus(96, 72) + plus(113, 72) + plus(66, 95) + plus(143, 95));
  var figTorn = mid(ball(80, 40, 7, WH) + ball(122, 34, 7, WH) + ball(98, 88, 7, RD) + ball(114, 80, 4, BL) + ball(66, 80, 7, RD) + ball(80, 74, 4, BL) + ball(140, 84, 7, RD) + ball(148, 70, 4, BL));

  /* learning part 2 */
  var figLeader = mid(cloud(100, 26) + path('M100,42 L90,54 L104,64 L96,76', YL, 6) + rod(104, 116, 16) + path('M104,99 L108,90 L101,84', RD, 4));
  var figPath = mid(house(94, 74) + rod(94, 52, 34) + path('M94,52 L130,76 V106', BL, 7) + path('M138,84 V98 M132,91 L138,99 L144,91', RD, 4));
  var figEarth = mid(path('M56,40 H152', BR, 6) + path('M104,14 V104', DG, 7) + path('M94,66 L72,80 M94,88 L76,104 M114,66 L136,80 M114,88 L132,104', BL, 4));

  /* learning part 3 */
  var figWires = mid(house(88, 74) + path('M120,92 H156', INK, 4) + bolt(140, 48));
  var figIndoor = mid(house(92, 72) + ball(84, 84, 6, OR) + path('M84,91 V98', INK, 4) + ball(138, 60, 16, WH) + path('M138,60 V50 M138,60 L145,64', INK, 3));

  /* questions */
  var figC1 = card(path('M56,108 H152', BR, 5) + '<path d="M72,106 L80,34 L88,106 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + rect(122, 62, 12, 45, GY, 1) + ball(128, 48, 15, GY) + sep(172) + ques(286, 84), 126);
  var figC2 = card(house(94, 74) + rod(94, 52, 34) + path('M94,52 L130,76 V82 M130,98 V110', BL, 6) + path('M122,86 L138,94', RD, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(cloud(104, 30) + house(104, 84) + rod(104, 62, 14) + sep(172) + ques(286, 84), 126);
  var figP2 = card(house(94, 74) + rod(94, 52, 34) + path('M94,52 L132,76 V110', BL, 2) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(95, 66, 18, 44, BR, 2) + ball(104, 44, 26, '#22c55e') + path('M104,68 L100,80 L108,90 L102,104', YL, 4) + sep(172) + ques(286, 84), 126);
  var figP4 = card(path('M60,62 H128', BL, 10) + path('M120,44 L144,62 L120,80', BL, 7) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M56,46 H152', BR, 6) + path('M104,16 V96', DG, 7) + path('M126,62 V94 M118,86 L126,95 L134,86', BL, 4) + sep(172) + ques(286, 84), 126);
  var figA1 = card(house(88, 74) + path('M118,50 V108', BL, 6) + ball(136, 66, 8, OR) + path('M136,75 V94 L130,108 M136,94 L142,108', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card(house(84, 60) + path('M120,30 L132,70 L150,104', BL, 11) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(70, 40, 60, 40, GY, 4) + path('M100,82 V94 M82,96 H118 M130,60 H154', INK, 5) + bolt(142, 18) + sep(172) + ques(286, 84), 126);
  var figSummary = figPath;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-lightningrod',
    version: 1,
    minutes: 45,
    summary: q('Kim thu sét không đuổi mây. Nó cao, đón tia sét, rồi dây to và cọc đưa dòng điện xuống đất, khỏi đi qua nhà. Người vẫn phải vào trong.', 'A lightning rod chases no clouds. It is tall, meets the strike, and a thick cable and stake lead it to earth, not through the house. People must still go in.'),
    terms: [q('kim thu sét', 'lightning rod'), q('điện trường', 'electric field'), q('tia dẫn', 'leader'), q('nối đất', 'earthing')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tại Sao Lại Thế', verified: '2026-12-27', title: q('Hiểu sai về cột thu lôi', 'What we get wrong about lightning rods (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Gf0j99Q65FQ' },
      { kind: 'video', lang: 'en', source: 'The Royal Institution', verified: '2026-12-27', title: q('Cột thu lôi hoạt động thế nào? (tiếng Anh)', 'How lightning rods work'), url: 'https://www.youtube.com/watch?v=UKe1LaMLWTY' }
    ],
    steps: {
      hook: {
        scenario: q('Trên nóc trường Lan có một cây kim sắt nhọn hoắt. Từ chân kim, một sợi dây to bằng ngón tay chạy dọc tường rồi chui xuống đất. Bác bảo vệ dặn: “Đừng đứa nào đụng vô sợi dây này nghe!”', 'On the roof of Lan’s school stands a sharp iron needle. From its foot a cable as thick as a finger runs down the wall and into the ground. The caretaker warns, “Nobody touch this cable!”'),
        prompt: q('Cây kim đó làm gì khi trời giông?', 'What does the needle do in a storm?'),
        figure: { svg: figHook, alt: q('Cây kim trên mái và sợi dây xuống đất.', 'A needle on the roof and a cable to the ground.') },
        options: [
          { text: q('Đuổi mây giông đi chỗ khác', 'Chases the storm away') },
          { text: q('Hút dần cho mây hết điện', 'Slowly drains the cloud') },
          { text: q('Đón sét rồi đưa xuống đất', 'Meets the lightning and leads it to earth') }
        ],
        answer: 2,
        reveal: q('Đón sét rồi đưa xuống đất. Cây kim không đuổi được mây, cũng không hút cạn điện của nó. Nhưng vì đứng cao và dẫn điện tốt, nó thường là chỗ sét chạm vào trước. Dòng điện chạy theo sợi dây to, tản vào lòng đất, thay vì đi xuyên qua mái, tường và người ở trong.', 'It meets the lightning and leads it to earth. It cannot chase clouds or drain them. But being tall and a good conductor, it is usually what lightning touches first. The current runs down the thick cable and spreads into the soil instead of going through the roof, walls and people.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-lightningrod/strike-lab',
        tasks: [
          { id: 'p11lr-t1', auto: true, text: q('Mở Sét hay trúng đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where it strikes. Get 4 cases right on the first guess.') },
          { id: 'p11lr-t2', auto: true, text: q('Mở Khi trời giông. Đoán đúng ngay lần đầu ở 4 câu.', 'Open In a storm. Get 4 cases right on the first guess.') },
          { id: 'p11lr-t3', auto: false, text: q('Hôm nào trời đẹp, đi một vòng tìm cây kim trên nóc trường, chùa, nhà thờ hay toà nhà cao. Nhìn theo sợi dây xuống đất, đứng xa và đừng đụng. Rồi đánh dấu.', 'On a fine day, look for the needle on a school, temple, church or tall building. Follow its cable down with your eyes, from a distance, without touching. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Trời và đất kéo nhau', 'Sky and earth pull at each other'), items: [
              { svg: figCharge, alt: q('Đáy mây mang điện âm, mặt đất mang điện dương.', 'Negative cloud base, positive ground.'), text: q('Đáy mây giông thường mang **điện âm**. Nó đẩy electron trong đất ra xa, mặt đất bên dưới thành **dương**.', 'A storm cloud’s base is usually **negative**. It pushes electrons in the ground away, leaving the surface below **positive**.') },
              { svg: figCrowd, alt: q('Điện tích dồn lên chỗ nhô cao.', 'Charge crowding on a raised spot.'), text: q('Điện tích dương **dồn lên chỗ nhô cao**: ngọn cây, mái nhà, đầu người. **Điện trường** ở đó mạnh lên.', 'Positive charge **crowds onto raised spots**: treetops, roofs, heads. The **electric field** grows strong there.') },
              { svg: figTorn, alt: q('Hạt khí bị tách electron.', 'Air particles losing electrons.'), text: q('Điện trường mạnh quá thì **xé** hạt khí thành ion và electron. Không khí đang cách điện bỗng **dẫn điện**.', 'Too strong a field **tears** air into ions and electrons. Air, normally an insulator, suddenly **conducts**.') }
          ] },
          { type: 'check', question: mc('p11lr-c1', 'predict',
            q('Dưới mây giông có hai cột kim loại cao bằng nhau: một cột đầu nhọn, một cột gắn quả cầu to. Không khí quanh đâu dễ bị xé hơn?', 'Under a storm cloud stand two metal posts of equal height: one ends in a point, one in a big ball. Around which is air torn apart first?'),
            [
              [q('Quanh quả cầu, vì nó to', 'Round the ball, as it is big'), q('Cùng ngần ấy điện tích trải trên mặt rộng thì dày hay thưa?', 'Spread over a wide surface, is charge dense or thin?')],
              [q('Quanh đầu nhọn', 'Round the sharp point'), q('Điện tích dồn vào chỗ cong gắt nên điện trường ở đó mạnh nhất.', 'Charge crowds where the curve is tight, so the field is strongest.'), true],
              [q('Hai bên y hệt nhau', 'Just the same at both'), q('Hình dạng có đổi chỗ đứng của điện tích không?', 'Does shape change where charges sit?')],
              [q('Quanh cột nào kể chuyện cười hay hơn làm không khí cười nứt cả bụng', 'Round whichever post tells better jokes and has the air in stitches'), q('Không khí có hiểu chuyện cười không?', 'Does air get jokes?')]
            ],
            q('Kim thu sét ngày nay có loại đầu hơi tù, vẫn làm việc tốt. Điều quan trọng nhất là cao và nối đất.', 'Some modern rods have slightly blunt tips and still work well. What matters most is height and a good earth.'),
            { svg: figC1, alt: q('Cột đầu nhọn và cột đầu tròn.', 'A pointed post and a round-topped post.') }) },
          { type: 'chain', title: q('Mở sẵn một lối đi', 'Opening a way through'), items: [
              { svg: figLeader, alt: q('Tia từ mây và tia từ đầu kim sắp gặp nhau.', 'A leader from above nearly meeting a streamer.'), text: q('**Tia dẫn** bò xuống từng nấc. Khi tới gần, đầu kim phóng một tia nhỏ **lên đón**. Hai tia chạm nhau.', 'A **leader** creeps down in steps. As it nears, the tip sends a small streamer **up to meet it**. They touch.') },
              { svg: figPath, alt: q('Dòng điện chạy theo dây ngoài tường.', 'Current running down the outer cable.'), text: q('Dòng điện hàng chục nghìn ampe chạy theo **sợi dây to**, vì đường đó **điện trở rất nhỏ**.', 'A current of tens of thousands of amperes takes the **thick cable**, a path of **very low resistance**.') },
              { svg: figEarth, alt: q('Cọc sắt đưa điện toả vào đất.', 'A stake spreading current into soil.'), text: q('Dây nối với **cọc chôn sâu** trong đất ẩm. Điện **toả ra** khắp nơi rồi yếu dần.', 'The cable joins **stakes driven deep** into damp soil. The current **spreads out** and fades.') }
          ] },
          { type: 'check', question: mc('p11lr-c2', 'explain',
            q('Dây nối từ cây kim xuống đất bị đứt mà không ai hay. Thợ nói: “Vậy còn nguy hơn là không có kim.” Vì sao?', 'The cable from the rod to the ground is broken and nobody knows. An expert says, “That is worse than having no rod.” Why?'),
            [
              [q('Kim sẽ bị gỉ xấu xí', 'The rod will rust and look ugly'), q('Gỉ có làm ai bị thương ngay không?', 'Does rust hurt anyone at once?')],
              [q('Mây sẽ giông lâu hơn', 'The storm will last longer'), q('Một sợi dây có điều khiển được mây không?', 'Can a cable control clouds?')],
              [q('Sét vẫn trúng kim, rồi nhảy vào tường và dây điện trong nhà', 'Lightning still hits the rod, then leaps into walls and wiring'), q('Có cửa vào mà mất lối ra.', 'A way in with no way out.'), true],
              [q('Cây kim buồn vì mất bạn nên không thèm đứng thẳng nữa', 'The rod is so sad at losing its friend that it refuses to stand up straight'), q('Kim có biết buồn không?', 'Can a rod be sad?')]
            ],
            q('Vì vậy hệ thống chống sét phải được thợ kiểm tra định kì.', 'That is why lightning protection must be inspected regularly.'),
            { svg: figC2, alt: q('Dây nối đất bị đứt.', 'A broken earth cable.') }) },
          { type: 'chain', title: q('Nó chưa lo hết', 'What it does not cover'), items: [
              { svg: figWires, alt: q('Sét trúng đường dây ngoài nhà.', 'Lightning on the line outside.'), text: q('Sét trúng **đường dây ở xa** vẫn đẩy điện vào ổ cắm. **Rút phích** trước khi giông tới.', 'A strike on a **distant line** still pushes a surge into sockets. **Unplug** before the storm arrives.') },
              { svg: figIndoor, alt: q('Bạn nhỏ trong nhà và chiếc đồng hồ.', 'A child indoors and a clock.'), text: q('Nghe sấm thì **vào nhà kín**. Chờ **30 phút** sau tiếng sấm cuối hãy ra.', 'When you hear thunder, **go inside**. Wait **30 minutes** after the last rumble before going out.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ mây chỉ có điện âm ở đáy. Mây thật có nhiều lớp điện tích, và có những tia sét mang điện dương.', 'We draw just negative charge at the base. Real clouds have several layers, and some strikes are positive.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: sét sẽ chạm chỗ nào trước, rồi đi đường nào xuống đất?', 'Ask: what will lightning touch first, and which way will it reach the earth?') },
        keyPoints: [
          { svg: figCrowd, alt: q('Điện trường mạnh nhất ở chỗ cao và nhọn.', 'The field is strongest at high, sharp spots.'), text: q('Ở đó không khí dễ bị xé nhất.', 'Air is torn most easily there.') },
          { svg: figPath, alt: q('Kim đón sét, dây to đưa xuống đất.', 'The rod meets it, the cable leads it down.'), text: q('Đứt dây thì thành nguy hiểm.', 'A broken cable makes it dangerous.') },
          { svg: figIndoor, alt: q('Có kim thì người vẫn phải vào nhà.', 'Even with a rod, people must go in.'), text: q('Chờ 30 phút sau tiếng sấm cuối.', 'Wait 30 minutes after the last thunder.') }
        ],
        links: [
          { lesson: 'p11-efield', note: q('Con đã biết điện trường quanh vật nhiễm điện. Đầu kim là chỗ điện trường bị dồn mạnh nhất.', 'You know the field around a charged object. The needle’s tip is where that field is squeezed strongest.') }
        ]
      },
      practice: {
        questions: [
          mc('p11lr-p1', 'find-error',
            q('Bạn nói: “Trường mình có cột thu lôi rồi, nên sét không đánh xuống đây nữa.” Nhầm ở đâu?', 'A friend says, “Our school has a lightning rod, so lightning no longer strikes here.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Cây kim có làm mây hết điện không?', 'Does a rod empty the cloud?')],
              [q('Phải nói là sét chỉ đánh vào ban đêm', 'It should say lightning just strikes at night'), q('Con từng thấy chớp ban ngày chưa?', 'Have you seen lightning by day?')],
              [q('Phải nói là sét sợ thầy hiệu trưởng nên bay vòng qua trường khác', 'It should say lightning is scared of the head teacher and detours'), q('Sét có biết ai là hiệu trưởng không?', 'Does lightning know the head?')],
              [q('Sét vẫn đánh; cây kim chỉ đón nó và đưa xuống đất an toàn', 'Lightning still strikes; the rod just receives it and leads it safely down'), q('Sân trường lúc giông vẫn nguy hiểm.', 'The playground is still dangerous in a storm.'), true]
            ],
            q('Cây kim giữ cho ngôi nhà. Còn người ngoài sân thì phải vào trong.', 'The rod guards the building. People outside must come in.'),
            { svg: figP1, alt: q('Mây giông trên mái trường.', 'A storm cloud over a school roof.') }),
          mc('p11lr-p2', 'what-if',
            q('Giả sử thợ tiếc tiền, thay sợi dây to bằng một sợi kẽm mảnh như sợi tóc. Sét trúng cây kim thì sao?', 'Suppose the fitter saves money and swaps the thick cable for a wire as fine as a hair. Lightning hits the rod. What happens?'),
            [
              [q('Vẫn tốt, dây nào cũng dẫn điện', 'Still fine, any wire conducts'), q('Dây mảnh thì điện trở lớn hay nhỏ?', 'Has a fine wire high or low resistance?')],
              [q('Sét đi chậm lại nên hiền hơn', 'Lightning slows and turns gentle'), q('Đường khó đi thì năng lượng biến thành gì?', 'On a hard path, what does the energy turn into?')],
              [q('Sợi kẽm nóng chảy, đứt ngay, rồi sét phóng sang tường', 'The wire melts and snaps at once, and lightning jumps to the wall'), q('Điện trở lớn, dòng điện lớn thì nóng dữ dội.', 'High resistance with a huge current means fierce heat.'), true],
              [q('Sợi kẽm mắc cỡ vì ốm quá nên rủ tia sét đi ăn phở cho mập', 'The wire is so shy about being thin that it takes the lightning out for noodle soup'), q('Sợi kẽm có ăn được không?', 'Can a wire eat?')]
            ],
            q('Vì vậy có quy định về độ to của dây, và dây phải chạy thẳng, ít khúc quanh gắt.', 'So there are rules on cable thickness, and it should run straight with few sharp bends.'),
            { svg: figP2, alt: q('Sợi dây rất mảnh từ kim xuống đất.', 'A very fine wire from the rod to the ground.') }),
          mc('p11lr-p3', 'explain',
            q('Sét trúng một cây còn tươi, thân cây nổ toác như có mìn. Bên trong đã xảy ra chuyện gì?', 'Lightning hits a living tree and the trunk bursts as if mined. What happened inside?'),
            [
              [q('Cây có thuốc nổ', 'The tree held explosives'), q('Cây hút gì từ đất lên?', 'What does a tree draw from the soil?')],
              [q('Nhựa cây hoá hơi trong chớp mắt rồi bung ra', 'Sap turned to steam in a flash and burst out'), q('Dòng điện lớn chạy qua chỗ khó dẫn thì sinh nhiều nhiệt.', 'A huge current through a poor conductor makes much heat.'), true],
              [q('Sấm làm cây giật mình', 'Thunder startled the tree'), q('Sấm tới trước hay sét tới trước?', 'Which came first, thunder or bolt?')],
              [q('Gió bẻ gãy cây', 'Wind snapped it'), q('Gió bẻ thì cây gãy ngang hay nứt dọc?', 'Does wind snap across or split along?')]
            ],
            q('Dây đồng to dẫn điện rất tốt nên không bị vậy.', 'A thick copper cable conducts so well that this does not happen.'),
            { svg: figP3, alt: q('Thân cây bị nứt dọc.', 'A trunk split lengthwise.') }),
          {
            id: 'p11lr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một tia sét có dòng điện 24 000 A chạy trong 0,5 ms (1 ms là một phần nghìn giây). Điện lượng truyền xuống đất là bao nhiêu?', 'A lightning stroke carries 24 000 A for 0.5 ms (1 ms is a thousandth of a second). How much charge reaches the ground?'),
            figure: { svg: figP4, alt: q('Dòng điện lớn chạy qua.', 'A large current flowing.') },
            answer: 12, tolerance: 0, unit: q('C', 'C'),
            commonErrors: [
              { value: 12000, feedback: q('Con quên đổi mili giây ra giây.', 'You forgot to change milliseconds to seconds.') },
              { value: 48, feedback: q('Con chia rồi. Dòng điện chạy càng lâu thì điện lượng nhiều lên hay ít đi?', 'You divided. Does a longer flow bring more charge or less?') }
            ],
            wrongFeedback: q('Đổi thời gian ra giây trước.', 'Change the time to seconds first.'),
            hint: q('Điện lượng bằng dòng điện nhân thời gian.', 'Charge is current times time.'),
            explain: q('Điện lượng không nhiều. Đáng sợ là nó đi hết trong chớp mắt.', 'That is not much charge. What is scary is how fast it all goes.')
          },
          {
            id: 'p11lr-p5', type: 'order', kind: 'predict',
            prompt: q('Một cú sét trúng cây kim. Xếp thứ tự.', 'A strike on the rod. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đáy mây tích đầy điện âm', 'The cloud base fills with negative charge') },
              { text: q('Tia dẫn bò từ mây xuống từng nấc', 'A leader creeps down from the cloud in steps') },
              { text: q('Đầu kim phóng một tia nhỏ lên gặp nó', 'The tip sends a small streamer up to meet it') },
              { text: q('Dòng điện lớn chạy theo dây xuống đất', 'A huge current runs down the cable to earth') }
            ],
            wrongFeedback: q('Dòng điện lớn chạy trước hay sau khi hai tia gặp nhau?', 'Does the big current flow before or after they meet?'),
            hint: q('Tích, bò, đón, xả.', 'Fill, creep, greet, discharge.'),
            explain: q('Ánh chớp chói loà chính là bước cuối.', 'The dazzling flash is the last step.')
          },
          mc('p11lr-p6', 'compute',
            q('Dòng sét 16 kA chạy vào cọc đất có điện trở 8 Ω. Giữa cọc và mặt đất ở xa có hiệu điện thế bao nhiêu?', 'A 16 kA stroke enters an earth stake of resistance 8 Ω. What is the voltage between the stake and distant ground?'),
            [
              [q('128 kV', '128 kV'), q('Định luật Ohm: dòng nhân điện trở.', 'Ohm’s law: current times resistance.'), true],
              [q('2 kV', '2 kV'), q('Con chia rồi. Coi lại định luật Ohm.', 'You divided. Check Ohm’s law.')],
              [q('24 kV', '24 kV'), q('Ampe cộng với ôm được không?', 'Can amperes be added to ohms?')],
              [q('1280 kV', '1280 kV'), q('Dư một số không.', 'One zero too many.')]
            ],
            q('Vì vậy lúc giông phải đứng xa cọc và dây nối đất. Cọc càng tốt thì điện trở càng nhỏ.', 'So keep well away from the stake and cable in a storm. A better stake has less resistance.'),
            { svg: figP6, alt: q('Cọc kim loại cắm trong đất.', 'A metal stake in the ground.') })
        ]
      },
      apply: {
        intro: q('Sợi dây ngoài hiên, con mương của ba, và máy tính của bác hàng xóm.', 'The cable outside, Dad’s ditch and a neighbour’s computer.'),
        questions: [
          mc('p11lr-a1', 'real-world',
            q('Đang giông, Nam ra hiên đứng tựa vào sợi dây to chạy từ kim xuống đất: “Đứng cạnh đồ chống sét là an toàn nhất!” Con nói gì?', 'In a storm Nam goes out and leans on the thick cable from the rod: “Next to the lightning gear is the safest place!” What do you say?'),
            [
              [q('Vô nhà ngay! Sét chạy qua chính sợi dây đó và có thể nhảy sang người', 'Come in now! Lightning runs down that very cable and can jump to you'), q('Trong nhà thì đứng xa tường ngoài, dây điện, ống nước.', 'Indoors, keep off outer walls, wires and pipes.'), true],
              [q('Ừ, đứng đó đi', 'Yes, stay there'), q('Dây đó sinh ra để cho cái gì chạy qua?', 'What is that cable there to carry?')],
              [q('Mang dép vô là được', 'Just put sandals on'), q('Đế dép mỏng có chặn nổi hàng trăm nghìn vôn không?', 'Can thin soles stop hundreds of thousands of volts?')],
              [q('Buộc thêm cái nơ hồng vào sợi dây cho tia sét thấy vui vẻ mà đi nhẹ nhàng', 'Tie a pink bow on the cable so the lightning feels cheerful and treads softly'), q('Sét có thích nơ không?', 'Does lightning like bows?')]
            ],
            q('Ở trong nhà tới 30 phút sau tiếng sấm cuối. Ai bị sét đánh thì gọi 115 và ép tim nếu không thở; chạm vào người đó không bị giật.', 'Stay in until 30 minutes after the last thunder. If someone is struck, call 115 and do compressions if they are not breathing; they are safe to touch.'),
            { svg: figA1, alt: q('Bạn nhỏ đứng cạnh dây nối đất.', 'A child beside the earth cable.') }),
          mc('p11lr-a2', 'connect',
            q('Nhà ở chân đồi hay bị nước lũ tràn vào. Ba đào một con mương sâu bên hông, dẫn thẳng ra sông. Mưa vẫn vậy mà nhà khô ráo. Giống điều gì trong bài?', 'A house below a hill keeps flooding. Dad digs a deep ditch beside it, straight to the river. It rains as before, yet the house stays dry. What in the lesson is this like?'),
            [
              [q('Mây giông tích điện', 'A storm cloud filling with charge'), q('Con mương làm ra nước hay dẫn nước?', 'Does a ditch make water or lead it?')],
              [q('Không khí bị xé thành hạt mang điện', 'Air torn into charged bits'), q('Ở đây có cái gì bị xé ra không?', 'Is anything torn here?')],
              [q('Thân cây tươi nổ toác khi bị sét đánh trúng', 'A living trunk bursting when struck'), q('Chuyện nói về thiệt hại hay về cách tránh?', 'Is it about harm or avoiding it?')],
              [q('Kim và dây mở sẵn một lối dễ đi, để sét khỏi qua nhà', 'Rod and cable offer an easy way, so lightning skips the house'), q('Không ngăn được thì mình dẫn đường.', 'What you cannot stop, you can steer.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nước chảy theo dốc, còn sét chọn đường khó đoán, nên kim chỉ giảm nguy cơ thôi.', 'The picture breaks at one point: water follows the slope, but lightning is hard to predict, so a rod just lowers the risk.'),
            { svg: figA2, alt: q('Mương nước cạnh ngôi nhà.', 'A ditch beside a house.') }),
          {
            id: 'p11lr-a3', type: 'open', kind: 'explain',
            prompt: q('Bác hàng xóm nói: “Nhà tui có kim thu sét rồi. Giông cỡ nào tui cũng cắm máy tính làm việc.” Con góp ý gì?', 'A neighbour says, “I have a lightning rod, so I work on my plugged-in computer in any storm.” What could you suggest?'),
            figure: { svg: figA3, alt: q('Máy tính cắm dây và tia sét.', 'A plugged-in computer and lightning.') },
            points: [
              q('Kim giữ mái nhà; điện sét vẫn có thể theo dây điện, dây mạng vào.', 'The rod guards the roof; surges can still come by power and data wires.'),
              q('Rút phích trước khi giông tới, hoặc nhờ thợ gắn thiết bị chống sét lan truyền.', 'Unplug before the storm, or have a surge protector fitted.'),
              q('Đang giông thì đừng sờ vào dây, ống nước; nhờ thợ kiểm tra dây nối đất.', 'In the storm keep off wires and pipes; have the earth cable checked.')
            ],
            model: q('Con nói: “Dạ, cây kim lo phần mái nhà. Mà sét đánh trúng đường dây ngoài kia thì điện vẫn chạy theo dây vô máy bác đó.” Con khuyên bác nghe đài báo giông thì rút phích trước, dùng máy bằng pin, và nhờ thợ đo lại dây nối đất mỗi năm.', 'I say, “The rod looks after the roof. But if lightning hits the line outside, the surge can follow the wires into your computer.” I suggest unplugging when a storm is forecast, working on battery, and having the earth cable checked each year.'),
            explain: q('Đồ bảo vệ nào cũng có giới hạn. Hỏi rõ nó lo phần nào.', 'Every protection has limits. Ask which part it covers.')
          }
        ],
        mission: q('Làm một tia sét tí hon: tối, trời khô, chà bong bóng vào tóc hay áo len, rồi đưa từ từ tới gần cái muỗng kim loại. Có nghe tách tách, thấy đốm sáng không? Làm xa bếp gas và chai cồn. Đừng bao giờ thử với sét thật.', 'Make a tiny lightning: on a dry evening rub a balloon on hair or a jumper, then bring it slowly to a metal spoon. Hear a crackle, see a spark? Keep away from gas stoves and alcohol. Never try with real lightning.')
      },
      review: {
        cards: [
          { id: 'p11lr-r1', front: q('Kim thu sét có đuổi được mây không?', 'Can a lightning rod chase clouds away?'), back: q('Không, nó đón sét và dẫn xuống đất.', 'No, it meets lightning and leads it to earth.') },
          { id: 'p11lr-r2', front: q('Vì sao kim phải đứng cao?', 'Why must the rod stand high?'), back: q('Để sét chạm vào nó trước.', 'So lightning touches it first.') },
          { id: 'p11lr-r3', front: q('Vì sao dây phải to?', 'Why is the cable thick?'), back: q('Để điện trở thật nhỏ.', 'To keep resistance tiny.') },
          { id: 'p11lr-r4', front: q('Dây nối đất bị đứt thì sao?', 'What if the earth cable breaks?'), back: q('Sét nhảy vào nhà, rất nguy hiểm.', 'Lightning leaps into the house: very dangerous.') },
          { id: 'p11lr-r5', front: q('Hết sấm bao lâu thì mới ra ngoài?', 'How long after thunder may you go out?'), back: q('30 phút.', '30 minutes.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
