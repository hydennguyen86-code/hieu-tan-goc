/* Lesson: p12-balloon — Khinh khí cầu: đẳng áp, khối lượng riêng, lực đẩy Archimedes, chọn tầng gió (Vật lí 12, khí lí tưởng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-balloon/lift-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#fb923c', SK = '#fed7aa', GY = '#cbd5e1', BR = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bit(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + c + '"/>'; }
  function bag(x, c) { return '<path d="M' + (x - 9) + ',84 Q' + (x - 34) + ',62 ' + (x - 31) + ',42 Q' + (x - 24) + ',14 ' + x + ',14 Q' + (x + 24) + ',14 ' + (x + 31) + ',42 Q' + (x + 34) + ',62 ' + (x + 9) + ',84 Z" fill="' + (c || OR) + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function craft(x, c) { return bag(x, c) + rect(x - 9, 94, 18, 14, BR, 2) + path('M' + (x - 8) + ',84 V94 M' + (x + 8) + ',84 V94', INK, 2); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(craft(104) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figHeat = centred(bag(104, '#ffedd5') + bit(90, 34, RD) + bit(116, 30, RD) + bit(104, 52, RD) + bit(86, 58, RD) + bit(120, 56, RD) + path('M92,92 L78,108 M78,97 V109 H90 M116,92 L130,108 M130,97 V109 H118', RD, 4), 96);
  var figLess = centred(rect(56, 32, 42, 62, '#ffedd5', 3) + bit(64, 42, RD) + bit(77, 45, RD) + bit(90, 41, RD) + bit(66, 62, RD) + bit(79, 65, RD) + bit(90, 60, RD) + bit(64, 82, RD) + bit(77, 84, RD) + bit(90, 80, RD) + rect(112, 32, 42, 62, '#dbeafe', 3) + bit(122, 42, BL) + bit(134, 42, BL) + bit(145, 42, BL) + bit(122, 56, BL) + bit(134, 56, BL) + bit(145, 56, BL) + bit(122, 70, BL) + bit(134, 70, BL) + bit(145, 70, BL) + bit(122, 84, BL) + bit(134, 84, BL) + bit(145, 84, BL), 95);
  var figPush = centred(craft(96) + path('M148,100 V34 M137,46 L148,32 L159,46', GN, 7), 87);

  /* learning part 2 */
  var figBurn = centred(bag(104) + '<path d="M104,90 Q118,104 111,112 Q104,119 97,112 Q90,104 104,90 Z" fill="' + RD + '"/>', 96);
  var figVent = centred(bag(104) + path('M90,20 H118', '#ffffff', 6) + path('M66,30 V88 M57,78 L66,90 L75,78', BL, 6), 104);
  var figWinds = centred(path('M62,30 H140 M128,20 L142,30 L128,40', BL, 5) + path('M146,64 H68 M80,54 L66,64 L80,74', OR, 5) + path('M62,98 H140 M128,88 L142,98 L128,108', GN, 5), 96);

  /* learning part 3 */
  var figLimit = centred(rect(94, 18, 20, 66, '#ffffff', 10) + '<circle cx="104" cy="92" r="16" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>' + rect(100, 38, 8, 50, RD, 2, RD, 1) + path('M122,34 H146', RD, 5), 83);
  var figLantern = centred('<path d="M84,86 L76,32 Q104,16 132,32 L124,86 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="4"/>' + path('M64,24 L146,106', RD, 7), 95);

  /* questions */
  var figC1 = card(ball(80, 56, 16, '#fde047') + path('M126,30 V84 M103,44 L149,70 M103,70 L149,44', BL, 5) + sep(172) + ques(286, 84), 126);
  var figC2 = card(path('M84,22 V108', INK, 6) + '<path d="M88,26 L102,34 L98,60 L106,82 L88,76 Z" fill="' + RD + '"/>' + sep(172) + ques(286, 84), 126);
  var figP1 = card(bit(80, 44, RD) + bit(112, 40, RD) + bit(96, 66, RD) + bit(128, 72, RD) + bit(78, 86, RD) + sep(172) + ques(286, 84), 126);
  var figP2 = card(bag(104, GY) + path('M90,96 H118', INK, 9) + sep(172) + ques(286, 84), 126);
  var figP3 = card('<path d="M56,108 L92,46 L112,78 L126,58 L152,108 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figP4 = card(bag(104) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M58,44 H130 Q148,44 148,30 M58,66 H148 M58,88 H122 Q140,88 140,102', BL, 6) + sep(172) + ques(286, 84), 126);
  var figA1 = card('<path d="M60,66 L104,30 L148,66 V106 H60 Z" fill="#fecaca" stroke="' + INK + '" stroke-width="4"/>' + '<path d="M118,12 Q132,28 125,36 Q118,43 111,36 Q104,28 118,12 Z" fill="' + RD + '"/>' + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M58,78 Q104,60 152,78 Q104,96 58,78 Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="4"/>' + path('M94,48 L86,68 M103,48 V68 M112,48 L120,68 M122,40 L132,28', INK, 3) + ball(88, 46, 9, INK) + ball(104, 46, 6, INK) + ball(118, 44, 7, INK) + path('M60,108 Q74,100 88,108 Q102,114 116,108 Q130,100 146,108', BL, 5) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(74, 24, 60, 56, '#e2e8f0', 6) + path('M88,96 H120', INK, 5) + '<path d="M104,84 Q112,92 108,96 H100 Q96,92 104,84 Z" fill="' + RD + '"/>' + sep(172) + ques(286, 84), 126);
  var figSummary = centred(craft(96) + path('M148,100 V34 M137,46 L148,32 L159,46', GN, 7), 87);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-balloon',
    version: 1,
    minutes: 45,
    summary: q('Đốt nóng làm khí trong túi nở và tràn bớt ra. Khí cầu nhẹ hơn phần khí lạnh nó chiếm chỗ nên bay lên. Gió đưa đi, phi công chọn độ cao.', 'Heating makes the air inside expand and spill out. Lighter than the cold air it displaces, the balloon rises. Wind carries it; the pilot picks the height.'),
    terms: [q('khinh khí cầu', 'hot-air balloon'), q('khối lượng riêng', 'density'), q('lực đẩy Archimedes', 'buoyant force'), q('quá trình đẳng áp', 'isobaric process')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa học khó hiểu', verified: '2026-12-27', title: q('Khinh khí cầu bay lên và điều khiển thế nào?', 'How hot-air balloons rise and steer (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9MCVlmktE6g' },
      { kind: 'video', lang: 'en', source: 'BBC Earth Science', verified: '2026-12-27', title: q('Khinh khí cầu hoạt động ra sao? (tiếng Anh)', 'This Is How Hot Air Balloons Work'), url: 'https://www.youtube.com/watch?v=UQsyd5CuTTk' }
    ],
    steps: {
      hook: {
        scenario: q('Mờ sáng ở lễ hội, cái túi vải to bằng toà nhà từ từ đứng dậy. Lửa phụt phù phù. Giỏ có năm người nhấc khỏi cỏ, nhẹ như không. Lan tìm mãi: không cánh, không cánh quạt, không động cơ.', 'At a dawn festival a cloth bag as big as a building slowly stands up. The flame roars. A basket with five people lifts off the grass as if weightless. Lan looks and looks: no wings, no propeller, no engine.'),
        prompt: q('Cái gì nhấc giỏ lên?', 'What lifts the basket?'),
        figure: { svg: figHook, alt: q('Khinh khí cầu.', 'A hot-air balloon.') },
        options: [
          { text: q('Ngọn lửa phụt mạnh đẩy như tên lửa', 'The roaring flame pushes like a rocket') },
          { text: q('Khí nóng không có trọng lượng', 'Hot air has no weight') },
          { text: q('Khí lạnh bên ngoài nặng hơn nên đẩy túi lên', 'Heavier cold air outside pushes the bag up') }
        ],
        answer: 2,
        reveal: q('Lửa làm khí trong túi nở ra, một phần tràn khỏi miệng túi. Phần còn lại vẫn có trọng lượng, nhưng nhẹ hơn cùng chừng ấy khí lạnh. Khí lạnh xung quanh chèn xuống dưới, đẩy túi lên, giống nước đẩy cái phao. Túi đủ to thì nhấc được cả giỏ người.', 'The flame makes the air inside expand, and some spills out of the mouth. What remains still has weight, yet less than the same amount of cold air. Cold air crowds in below and pushes the bag up, as water pushes a float. If the bag is big enough, it lifts a basket of people.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-balloon/lift-lab',
        tasks: [
          { id: 'p12kh-t1', auto: true, text: q('Mở Lên hay xuống. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Up or down. Get 4 cases right on the first guess.') },
          { id: 'p12kh-t2', auto: true, text: q('Mở Chở được bao nhiêu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How much can it carry. Get 4 cases right on the first guess.') },
          { id: 'p12kh-t3', auto: false, text: q('Ngước nhìn mây hai tầng cao thấp khác nhau. Chúng có trôi cùng hướng, cùng tốc độ không? Kể rồi đánh dấu. Đừng nhìn thẳng mặt trời.', 'Look for clouds at two different heights. Do they drift the same way and at the same speed? Tell someone, then tick. Never look straight at the sun.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao bay lên', 'Why it rises'), items: [
              { svg: figHeat, alt: q('Khí nóng tràn ra miệng túi.', 'Hot air spilling out of the mouth.'), text: q('Khí **nóng lên** thì **nở ra**. Miệng túi để hở, nên một phần khí **tràn ra ngoài**.', 'Air **expands** when **heated**. The mouth is open, so some of it **spills out**.') },
              { svg: figLess, alt: q('Khí nóng thưa, khí lạnh dày.', 'Thin hot air, dense cold air.'), text: q('Cùng một mét khối, khí nóng **ít phân tử hơn** nên **nhẹ hơn**: **khối lượng riêng nhỏ**.', 'In one cubic metre, hot air has **fewer molecules** and so is **lighter**: its **density is lower**.') },
              { svg: figPush, alt: q('Lực đẩy lên khí cầu.', 'The upward push on a balloon.'), text: q('**Lực đẩy Archimedes** bằng trọng lượng **khí lạnh bị chiếm chỗ**. Lớn hơn tổng trọng lượng thì **bay**.', 'The **buoyant force** equals the weight of the **cold air displaced**. If it beats the total weight, it **rises**.') }
          ] },
          { type: 'check', question: mc('p12kh-c1', 'predict',
            q('Khí trong túi đều đốt tới 95 °C. Buổi sáng ngoài trời 12 °C, buổi trưa 36 °C. Lúc nào khinh khí cầu chở được nhiều hơn?', 'The air inside is heated to 95 °C each time. It is 12 °C outside in the morning and 36 °C at noon. When can it carry more?'),
            [
              [q('Như nhau, vì khí trong túi như nhau', 'The same, since the inside is the same'), q('Khí bên ngoài có như nhau không?', 'Is the outside air the same?')],
              [q('Lúc sáng sớm', 'At dawn'), q('Khí ngoài lạnh thì đặc và nặng hơn, đẩy mạnh hơn.', 'Cold outside air is denser and pushes harder.'), true],
              [q('Lúc giữa trưa', 'At midday'), q('Khí ngoài nóng thì nặng thêm hay nhẹ đi?', 'Does hot outside air weigh more or less?')],
              [q('Lúc nào khinh khí cầu ăn sáng no, vì no bụng thì mới có sức mà cõng cả đoàn khách', 'Whenever it has had a good breakfast, for a full belly is what carries a whole party'), q('Khí cầu có ăn sáng không?', 'Does a balloon eat breakfast?')]
            ],
            q('Đó là một lí do người ta hay bay lúc bình minh. Lí do nữa là gió sớm thường êm.', 'That is one reason flights go at dawn. The other is that early wind tends to be calm.'),
            { svg: figC1, alt: q('Mặt trời và bông tuyết.', 'A sun and a snowflake.') }) },
          { type: 'chain', title: q('Lên, xuống và đi đâu', 'Up, down and where to'), items: [
              { svg: figBurn, alt: q('Lửa dưới miệng túi.', 'A flame below the mouth.'), text: q('**Đốt thêm** thì lên. **Ngừng đốt**, khí nguội dần thì **xuống từ từ**.', '**Burn more** to climb. **Stop**, and the air cools, so you **sink slowly**.') },
              { svg: figVent, alt: q('Mở nắp trên đỉnh.', 'Opening the top vent.'), text: q('Kéo dây **mở nắp trên đỉnh**: khí nóng thoát ra, **xuống nhanh hơn**.', 'Pull the cord to **open the top vent**: hot air escapes and you **sink faster**.') },
              { svg: figWinds, alt: q('Ba tầng gió khác hướng.', 'Three layers of wind.'), text: q('Không có bánh lái. Mỗi **độ cao** có **gió khác hướng**, nên phi công lên xuống để **chọn gió**.', 'There is no rudder. Each **height** has **wind of its own**, so pilots climb or sink to **pick one**.') }
          ] },
          { type: 'check', question: mc('p12kh-c2', 'explain',
            q('Khinh khí cầu đang trôi 20 km/h. Vậy mà trên giỏ, lá cờ nhỏ cứ rũ xuống, tóc không bay. Vì sao?', 'The balloon drifts at 20 km/h. Yet in the basket the little flag hangs limp and hair stays still. Why?'),
            [
              [q('Trên cao không có không khí', 'There is no air up there'), q('Vậy cái gì nâng khí cầu?', 'Then what holds the balloon up?')],
              [q('Lá cờ nặng quá', 'The flag is too heavy'), q('Đứng dưới đất thì cờ ấy có bay không?', 'Would it flap on the ground?')],
              [q('Giỏ đi cùng tốc độ với gió', 'The basket moves as fast as the wind'), q('So với gió, giỏ đang đứng yên.', 'Relative to the wind, it stands still.'), true],
              [q('Lá cờ đang mải ngắm ruộng lúa bên dưới, quên mất việc của mình là phải bay phần phật', 'The flag is so busy admiring the rice fields that it forgets its job is to flap'), q('Lá cờ có mắt không?', 'Has a flag got eyes?')]
            ],
            q('Vì vậy khách trên giỏ hay nói: “Êm quá, tưởng đứng yên.”', 'That is why passengers often say it feels as if they are not moving.'),
            { svg: figC2, alt: q('Lá cờ rũ.', 'A limp flag.') }) },
          { type: 'chain', title: q('Giữ an toàn', 'Staying safe'), items: [
              { svg: figLimit, alt: q('Nhiệt kế có vạch giới hạn.', 'A thermometer with a limit mark.'), text: q('Vải túi chỉ chịu nóng **có hạn**, thường quanh **120 °C**. Phi công luôn **canh nhiệt kế**.', 'The fabric has a **heat limit**, often around **120 °C**. Pilots always **watch the thermometer**.') },
              { svg: figLantern, alt: q('Đèn trời bị gạch chéo.', 'A crossed-out sky lantern.'), text: q('**Đèn trời** bay cùng cách, nhưng **không ai điều khiển**, dễ **gây cháy**. Việt Nam **cấm thả**.', '**Sky lanterns** fly the same way, but **nobody steers** them and they **start fires**. Vietnam **bans** them.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi khí trong túi nóng đều. Thật ra phần đỉnh nóng hơn phần gần miệng túi khá nhiều.', 'We treat the air inside as evenly hot. In fact the top is much hotter than the part near the mouth.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: khí nào nặng hơn, và chênh lệch ấy có lớn hơn phần phải chở không?', 'Ask: which air is heavier, and does the difference beat the load?') },
        keyPoints: [
          { svg: figLess, alt: q('Khí nóng thưa hơn nên nhẹ hơn.', 'Hot air is thinner, so lighter.'), text: q('Phân tử không nhẹ đi.', 'Molecules do not lose weight.') },
          { svg: figPush, alt: q('Khí lạnh đẩy túi lên.', 'Cold air pushes the bag up.'), text: q('Trời lạnh thì đẩy mạnh hơn.', 'Cold days push harder.') },
          { svg: figWinds, alt: q('Lên xuống để chọn hướng gió.', 'Climb or sink to choose the wind.'), text: q('Không có bánh lái.', 'There is no rudder.') }
        ],
        links: [
          { lesson: 'p12-charles', note: q('Con đã biết V tỉ lệ với T khi áp suất không đổi. Miệng túi hở nên đây đúng là đẳng áp.', 'You know V is proportional to T at constant pressure. With its mouth open, the envelope is just that case.') }
        ]
      },
      practice: {
        questions: [
          mc('p12kh-p1', 'find-error',
            q('Bạn nói: “Khí nóng nhẹ hơn vì mỗi phân tử bị nóng thì nhẹ đi.” Nhầm ở đâu?', 'A friend says, “Hot air is lighter because each heated molecule loses weight.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đun nóng một viên bi thì nó có nhẹ đi không?', 'Does a marble weigh less when hot?')],
              [q('Phải nói là phân tử nặng lên', 'It should say molecules get heavier'), q('Vậy túi khí sẽ nặng hay nhẹ?', 'Then would the bag be heavy or light?')],
              [q('Phải nói là phân tử đổ mồ hôi nhiều quá nên sụt cân, đứa nào siêng tập thì sụt nhanh hơn', 'It should say molecules sweat off the pounds, and the keenest exercisers slim down fastest'), q('Phân tử có đổ mồ hôi không?', 'Do molecules sweat?')],
              [q('Mỗi phân tử vẫn nặng như cũ; chỉ là chúng đứng thưa hơn', 'Each one weighs the same; they are just more spread out'), q('Cùng một chỗ mà ít phân tử hơn.', 'Fewer of them in the same space.'), true]
            ],
            q('Muốn khí nhẹ hơn nữa thì đổi loại phân tử, như helium. Đó là loại khí cầu khác.', 'To get lighter still, change the molecules, as with helium. That is another kind of balloon.'),
            { svg: figP1, alt: q('Các phân tử khí.', 'Gas molecules.') }),
          mc('p12kh-p2', 'what-if',
            q('Giả sử túi cứng như thép, không giãn, miệng hàn kín. Vẫn đốt nóng khí bên trong. Nó có bay không?', 'Suppose the envelope is rigid like steel with its mouth welded shut. You still heat the air inside. Will it fly?'),
            [
              [q('Bay nhanh gấp đôi', 'Twice as fast'), q('Có chút khí nào ra khỏi túi chưa?', 'Has any air left yet?')],
              [q('Bay ngang', 'It goes sideways'), q('Ai đẩy nó sang ngang?', 'What pushes it sideways?')],
              [q('Nằm yên, vì chẳng nhẹ đi chút nào', 'It stays put, having lost no weight'), q('Khí không ra được thì khối lượng còn nguyên.', 'No air gets out, so the mass is unchanged.'), true],
              [q('Nó đứng dậy đi bộ ra bến xe, mua vé về quê, vì bị nhốt nóng quá ai mà chịu cho nổi', 'It gets up, walks to the station and buys a ticket home, since nobody can bear being shut in the heat'), q('Cái túi có chân không?', 'Has the bag got legs?')]
            ],
            q('Áp suất trong túi kín cứ tăng, rất nguy hiểm. Vì vậy miệng khinh khí cầu luôn để hở.', 'Pressure in a sealed bag keeps rising, which is very dangerous. So a real balloon’s mouth is always open.'),
            { svg: figP2, alt: q('Cái túi bị bịt kín.', 'A sealed bag.') }),
          mc('p12kh-p3', 'explain',
            q('Khí trong túi giữ nguyên độ nóng. Khí cầu lên tới một độ cao rồi tự dừng, không lên mãi. Vì sao?', 'The air inside keeps the same heat. The balloon climbs to a certain height and stops by itself. Why?'),
            [
              [q('Trên đó có trần nhà', 'There is a ceiling up there'), q('Bầu trời có trần không?', 'Does the sky have a ceiling?')],
              [q('Càng cao không khí càng loãng, đẩy yếu dần', 'Higher air is thinner and pushes less'), q('Tới lúc lực đẩy vừa bằng trọng lượng thì dừng.', 'It stops where the push just equals the weight.'), true],
              [q('Hết trọng lực', 'Gravity runs out'), q('Nếu hết trọng lực thì nó có dừng không?', 'Without gravity, would it stop?')],
              [q('Khách sợ quá nên nặng thêm', 'Fear makes passengers heavier'), q('Sợ có làm tăng khối lượng không?', 'Does fear add mass?')]
            ],
            q('Muốn lên nữa thì đốt thêm. Nhưng khí trong túi không được nóng quá mức cho phép.', 'To climb further, burn more. But the air inside must stay below its limit.'),
            { svg: figP3, alt: q('Đỉnh núi cao.', 'High mountain peaks.') }),
          {
            id: 'p12kh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Túi khí cầu chứa 2 400 m³. Mỗi mét khối khí lạnh bên ngoài nặng 1,2 kg, khí nóng bên trong nặng 0,95 kg. Nó nâng được tổng cộng bao nhiêu kg?', 'An envelope holds 2 400 m³. Each cubic metre of cold air outside is 1.2 kg; the hot air inside is 0.95 kg. How many kg can it lift in total?'),
            figure: { svg: figP4, alt: q('Túi khinh khí cầu.', 'A balloon envelope.') },
            answer: 600, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 2880, feedback: q('Đó là khối lượng khí lạnh bị chiếm chỗ. Còn khí nóng bên trong thì sao?', 'That is the cold air displaced. What about the hot air inside?') },
              { value: 2280, feedback: q('Đó là khối lượng khí nóng. Con cần phần chênh lệch.', 'That is the hot air itself. You need the difference.') }
            ],
            wrongFeedback: q('Tìm chênh lệch cho mỗi mét khối trước.', 'Find the difference per cubic metre first.'),
            hint: q('Lấy chênh lệch nhân với thể tích túi.', 'Multiply the difference by the volume.'),
            explain: q('Con số này gồm cả túi, giỏ, bình gas. Phần cho khách còn chừng một nửa.', 'That includes the bag, basket and gas tanks. Perhaps half is left for people.')
          },
          {
            id: 'p12kh-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc châm lửa tới lúc bay: xếp thứ tự.', 'From lighting up to take-off: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lửa làm nóng khí trong túi', 'The flame heats the air inside') },
              { text: q('Khí nở, một phần tràn ra miệng túi', 'Air expands and some spills out of the mouth') },
              { text: q('Cả khí cầu nhẹ hơn khí nó chiếm chỗ', 'The whole craft is lighter than the air it displaces') },
              { text: q('Giỏ rời mặt đất', 'The basket leaves the ground') }
            ],
            wrongFeedback: q('Lửa trước tiên.', 'Flame first.'),
            hint: q('Nóng, tràn, nhẹ, bay.', 'Heat, spill, light, lift.'),
            explain: q('Trước đó người ta còn dùng quạt lớn thổi khí lạnh cho túi phồng lên.', 'Before that, a big fan blows cold air in to puff up the envelope.')
          },
          mc('p12kh-p6', 'compute',
            q('Gió đều 18 km/h thổi khí cầu đi 40 phút. Xe đón khách phải chạy theo bao xa?', 'A steady 18 km/h wind carries the balloon for 40 minutes. How far away must the pick-up car go?'),
            [
              [q('12 km', '12 km'), q('Bốn mươi phút là hai phần ba giờ.', 'Forty minutes is two thirds of an hour.'), true],
              [q('720 km', '720 km'), q('Vận tốc tính theo giờ hay phút?', 'Is the speed per hour or per minute?')],
              [q('27 km', '27 km'), q('Chưa tới một giờ mà đi hơn mười tám sao?', 'Under an hour, yet further than eighteen?')],
              [q('0,45 km', '0.45 km'), q('Đi lâu hơn thì xa hơn. Con nhân hay chia?', 'Longer means further. Multiply or divide?')]
            ],
            q('Phi công không chắc sẽ đáp ở đâu, nên luôn có xe chạy theo.', 'A pilot cannot be sure where they will land, so a car always follows.'),
            { svg: figP6, alt: q('Luồng gió.', 'Streams of wind.') })
        ]
      },
      apply: {
        intro: q('Đèn trời trên mái nhà, con kiến trên lá, và một ý tưởng có lửa.', 'A lantern on a roof, an ant on a leaf, and an idea with fire.'),
        questions: [
          mc('p12kh-a1', 'real-world',
            q('Buổi tối, một chiếc đèn trời còn cháy rơi xuống mái nhà hàng xóm. Con làm gì?', 'One evening a sky lantern, still burning, lands on a neighbour’s roof. What do you do?'),
            [
              [q('Báo người lớn, gọi 114, đứng xa', 'Tell an adult, call 114 and stay back'), q('Gọi nhà bên ấy ra ngoài nữa. Nói rõ địa chỉ khi gọi.', 'Get the neighbours out too. Give a clear address when you call.'), true],
              [q('Trèo lên mái dập lửa', 'Climb up and put it out'), q('Trèo mái ban đêm, gần lửa, chuyện gì dễ xảy ra?', 'On a roof at night by a fire, what could happen?')],
              [q('Đợi nó tự tắt', 'Wait for it to go out'), q('Mái có thứ gì dễ cháy không?', 'Might something on the roof catch fire?')],
              [q('Ước một điều thật to, vì đèn rơi trúng nhà ai thì nhà đó được làm chủ điều ước cả năm', 'Make a loud wish, since the house a lantern lands on owns all wishes for the year'), q('Điều ước có dập được lửa không?', 'Can a wish put out a fire?')]
            ],
            q('Thả đèn trời bị cấm ở Việt Nam từ năm 2009, vì đã gây ra nhiều vụ cháy.', 'Releasing sky lanterns has been banned in Vietnam since 2009, after many fires.'),
            { svg: figA1, alt: q('Lửa rơi xuống mái nhà.', 'Fire landing on a roof.') }),
          mc('p12kh-a2', 'connect',
            q('Con kiến ngồi trên chiếc lá trôi theo suối. Nó thấy nước quanh lá gần như lặng. Giống điều gì trong bài?', 'An ant rides a leaf down a stream. To it, the water round the leaf looks almost still. What in the lesson is this like?'),
            [
              [q('Khí nóng tràn ra miệng túi', 'Hot air spilling from the mouth'), q('Chiếc lá có bị đốt nóng không?', 'Is the leaf being heated?')],
              [q('Mở nắp để đi xuống', 'Opening the vent to go down'), q('Con kiến có mở gì không?', 'Did the ant open anything?')],
              [q('Vải túi chịu nóng có hạn', 'Fabric having a heat limit'), q('Ở suối có gì nóng không?', 'Is anything hot in the stream?')],
              [q('Đi cùng dòng thì không thấy dòng', 'Moving with a flow, you do not feel it'), q('Người đứng trên bờ mới thấy lá trôi nhanh.', 'Someone on the bank sees the leaf rush by.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: phi công đổi được tầng gió, còn chiếc lá chỉ nằm trên mặt nước.', 'The picture breaks at one point: a pilot can change layers of wind; the leaf stays on the surface.'),
            { svg: figA2, alt: q('Con kiến trên chiếc lá.', 'An ant on a leaf.') }),
          {
            id: 'p12kh-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn rủ làm khinh khí cầu bằng túi ni lông, bông tẩm cồn đốt ở dưới, thả từ sân thượng. Con nói gì?', 'A friend suggests a homemade balloon: a plastic bag with burning alcohol-soaked cotton below, launched from the rooftop. What do you say?'),
            figure: { svg: figA3, alt: q('Túi ni lông và lửa.', 'A plastic bag and a flame.') },
            points: [
              q('Không làm: ni lông cháy chảy, dính da, cồn bùng lửa.', 'No: burning plastic drips and sticks; alcohol flares up.'),
              q('Bay rồi thì không ai điều khiển, rơi đâu cháy đó.', 'Once up, nobody controls it; it burns where it lands.'),
              q('Gợi ý cách vui mà không có lửa.', 'Suggest something fun without fire.')
            ],
            model: q('Con nói: “Ý hay, mà đừng dùng lửa.” Ni lông cháy sẽ chảy, dính vào da rất nặng, còn cồn thì bùng lên bất ngờ. Bay mất rồi thì rơi vào nhà ai cũng cháy. Mình chụp bong bóng lên miệng chai, ngâm nước ấm xem nó phồng, vẫn thấy khí nở mà.', 'I say, “Fun idea, but no fire.” Burning plastic drips and sticks to skin, and alcohol flares without warning. Once it drifts off, it can burn any house it lands on. Let us stretch a balloon over a bottle and stand it in warm water; we still see air expand.'),
            explain: q('Lửa và cồn cộng sân thượng là ba thứ nguy hiểm cùng lúc.', 'Fire, alcohol and a rooftop are three dangers at once.')
          }
        ],
        mission: q('Chụp quả bong bóng lên miệng chai nhựa rỗng. Đặt chai vào tô nước ấm một phút, rồi sang tô nước đá. Đoán trước bong bóng thay đổi ra sao. Vì sao?', 'Stretch a balloon over an empty plastic bottle. Stand it in a bowl of warm water for a minute, then in iced water. Guess first how the balloon will change. Why?')
      },
      review: {
        cards: [
          { id: 'p12kh-r1', front: q('Vì sao khí nóng nhẹ hơn?', 'Why is hot air lighter?'), back: q('Cùng thể tích mà ít phân tử hơn.', 'Fewer molecules in the same volume.') },
          { id: 'p12kh-r2', front: q('Cái gì đẩy khí cầu lên?', 'What pushes the balloon up?'), back: q('Khí lạnh xung quanh.', 'The cold air around it.') },
          { id: 'p12kh-r3', front: q('Vì sao miệng túi để hở?', 'Why is the mouth open?'), back: q('Để khí nở ra tràn bớt.', 'So expanding air can spill out.') },
          { id: 'p12kh-r4', front: q('Phi công lái bằng gì?', 'How does a pilot steer?'), back: q('Đổi độ cao để chọn gió.', 'By changing height to pick a wind.') },
          { id: 'p12kh-r5', front: q('Vì sao hay bay sáng sớm?', 'Why fly early in the morning?'), back: q('Khí lạnh đẩy mạnh, gió êm.', 'Cold air pushes harder and wind is calm.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
