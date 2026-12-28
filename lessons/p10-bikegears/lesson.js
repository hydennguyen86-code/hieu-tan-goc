/* Lesson: p10-bikegears — Số xe đạp: đĩa, líp, công, công suất, đổi lực lấy quãng đường (Vật lí 10, công suất, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-bikegears/gear-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bfdbfe', GY = '#cbd5e1', DG = '#475569', SK = '#fed7aa', WH = '#ffffff', YL = '#fde047', OR = '#fdba74', BR = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function gear(x, y, r, n, c) { var d = '', i, a; for (i = 0; i < n; i++) { a = 2 * Math.PI * i / n; d += 'M' + (x + r * Math.cos(a)).toFixed(1) + ',' + (y + r * Math.sin(a)).toFixed(1) + ' L' + (x + (r + 5) * Math.cos(a)).toFixed(1) + ',' + (y + (r + 5) * Math.sin(a)).toFixed(1) + ' '; } return path(d.trim(), INK, 4) + ball(x, y, r, c) + ball(x, y, 3, INK); }
  function drive(r, k) { return path('M82,' + (60 - r - 5) + ' L136,' + (60 - k - 5) + ' M82,' + (60 + r + 5) + ' L136,' + (60 + k + 5), DG, 3) + gear(82, 60, r, 14, GY) + gear(136, 60, k, k > 14 ? 12 : 8, OR); }
  function bike(x, y, X2, Y2, c) { return path('M' + x + ',' + y + ' L' + ((x + X2) / 2) + ',' + ((y + Y2) / 2 - 12) + ' L' + X2 + ',' + Y2, c, 4) + ball(x, y, 8, WH) + ball(X2, Y2, 8, WH) + ball((x + X2) / 2, (y + Y2) / 2 - 24, 7, SK); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M56,110 L156,50 V110 Z', BR, 5) + bike(70, 86, 92, 73, RD) + bike(114, 60, 136, 47, BL) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figRhythm = centred(gear(104, 62, 24, 14, GY) + path('M104,62 L128,86 M120,90 H138', INK, 6) + path('M66,60 Q66,24 100,20 M90,12 L101,20 L92,29', GN, 4), 98);
  var figTeeth = centred(drive(26, 12), 98);
  var figShift = centred(rect(84, 22, 8, 80, OR) + rect(98, 34, 8, 56, OR) + rect(112, 44, 8, 36, OR) + path('M66,62 H142', INK, 6) + path('M142,30 H126 M133,22 L125,30 L133,38', GN, 4), 96);

  /* learning part 2 */
  var figEasy = centred(drive(18, 26), 87);
  var figTrade = centred(path('M70,30 V52 M62,44 L70,53 L78,44', RD, 5) + path('M96,40 H150 M142,32 L151,40 L142,48', BL, 5) + path('M70,66 V104 M58,92 L70,105 L82,92', RD, 9) + path('M96,86 H122 M114,78 L123,86 L114,94', BL, 5), 97);
  var figHard = centred(drive(28, 10), 100);

  /* learning part 3 */
  var figPower = centred(path('M58,104 L92,104 L124,60 H152', BR, 6) + gear(82, 40, 16, 12, GY) + path('M112,26 Q134,14 144,34 M136,32 L145,36 L148,26', GN, 4), 95);
  var figEarly = centred(path('M56,104 H100 L152,58', BR, 6) + bike(66, 92, 86, 92, BL) + path('M104,34 V56 M97,49 L104,57 L111,49', GN, 5), 96);

  /* questions */
  var figC1 = card(path('M82,29 L136,45 M82,91 L136,75', DG, 3) + gear(82, 60, 26, 14, GY) + gear(136, 60, 10, 8, OR) + sep(172) + ques(286, 84), 126);
  var figC2 = card(path('M56,100 H152', BR, 6) + bike(84, 86, 116, 86, BL) + path('M56,40 H72 M56,56 H66', GY, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(path('M56,108 L152,50 V108 Z', BR, 5) + bike(88, 74, 110, 61, BL) + sep(172) + ques(286, 84), 126);
  var figP2 = card(gear(104, 62, 34, 18, OR) + sep(172) + ques(286, 84), 126);
  var figP3 = card(path('M56,106 L152,72', BR, 6) + ball(78, 82, 11, GY) + ball(128, 64, 11, GY) + path('M78,82 L92,56 L122,48 L128,64 M116,36 L126,46', RD, 7) + sep(172) + ques(286, 84), 126);
  var figP4 = card(gear(80, 62, 22, 14, GY) + ball(132, 62, 22, WH) + path('M132,62 V42 M132,62 L149,72 M132,62 L115,72', GY, 3) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M56,108 L152,50 V108 Z', BR, 5) + path('M84,24 V54 M74,44 L84,55 L94,44', RD, 6) + sep(172) + ques(286, 84), 126);
  var figA1 = card(gear(84, 62, 24, 14, GY) + path('M110,48 Q128,66 116,86 Q104,104 82,100', DG, 4) + '<path d="M128,36 L150,28 L154,46 L132,54 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M76,72 L148,36', DG, 10) + ball(72, 74, 13, OR) + path('M148,60 Q142,92 110,106 M120,96 L109,106 L123,110', BL, 4) + sep(172) + ques(286, 84), 126);
  var figA3 = card(path('M56,108 L152,62', BR, 6) + ball(90, 78, 8, WH) + ball(114, 67, 8, WH) + path('M90,78 L104,60 L114,67', BL, 4) + ball(68, 58, 8, SK) + path('M68,68 V88 M68,74 L98,62', INK, 4) + sep(172) + ques(286, 84), 126);
  var figSummary = figEasy;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-bikegears',
    version: 1,
    minutes: 45,
    summary: q('Líp to: chân ép nhẹ, mỗi vòng đi ngắn. Líp nhỏ thì ngược lại. Lực nhân quãng đường gần như không đổi, nên số xe chỉ giúp giữ nhịp chân.', 'Big cog: a light push, little distance per turn. Small cog: the reverse. Force times distance barely changes; gears just keep your rhythm.'),
    terms: [q('líp', 'rear cog'), q('đĩa', 'chainring'), q('công', 'work'), q('công suất', 'power')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chừng Story', verified: '2026-12-27', title: q('Tại sao xe đạp lại cần bộ chuyển số?', 'Why does a bicycle need gears? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=h3B285bhTU0' },
      { kind: 'video', lang: 'en', source: 'Quasar-Ed', verified: '2026-12-27', title: q('Số xe đạp hoạt động ra sao? (tiếng Anh)', 'How bicycle gears work'), url: 'https://www.youtube.com/watch?v=u3_4fkfSYiQ' }
    ],
    steps: {
      hook: {
        scenario: q('Nam và Lan nặng bằng nhau, đi hai chiếc xe y hệt, cùng leo một con dốc. Nam để líp nhỏ nhất, đứng lên đạp, mặt đỏ gay. Lan gạt qua líp to nhất, ngồi đạp lia lịa, nhẹ tênh.', 'Nam and Lan weigh the same, ride identical bikes and climb the same hill. Nam stays on the smallest cog, stands on the pedals and goes red. Lan moves to the biggest cog, sits and spins along with ease.'),
        prompt: q('Lên tới đỉnh, ai đã làm nhiều công hơn?', 'At the top, who has done more work?'),
        figure: { svg: figHook, alt: q('Hai chiếc xe trên một con dốc.', 'Two bikes on one hill.') },
        options: [
          { text: q('Nam', 'Nam') },
          { text: q('Lan', 'Lan') },
          { text: q('Gần như bằng nhau', 'About the same') }
        ],
        answer: 2,
        reveal: q('Gần như bằng nhau. Hai bạn cùng ký, cùng lên một độ cao, nên công nâng như nhau. Líp to chỉ chia phần việc đó ra thành nhiều vòng nhẹ. Nhưng bắp chân thấy khác: ép mạnh thì mau mỏi, nên lên tới nơi Nam thở dốc hơn.', 'About the same. They weigh the same and rise the same height, so the lifting work matches. The big cog just splits that job into many light turns. Muscles do notice: hard pushing tires them sooner, so Nam arrives more breathless.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-bikegears/gear-lab',
        tasks: [
          { id: 'p10bg-t1', auto: true, text: q('Mở Chân thấy sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How legs feel. Get 4 cases right on the first guess.') },
          { id: 'p10bg-t2', auto: true, text: q('Mở Chọn số. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pick a gear. Get 4 cases right on the first guess.') },
          { id: 'p10bg-t3', auto: false, text: q('Tìm một chiếc xe có nhiều số đang dựng yên. Đếm xem nó có mấy đĩa, mấy líp, rồi đánh dấu. Nhìn thôi, đừng đụng vào sên.', 'Find a parked bike with gears. Count its rings and cogs, then tick. Look, and keep fingers off the chain.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ bàn chân tới bánh sau', 'From foot to back wheel'), items: [
              { svg: figRhythm, alt: q('Bàn đạp quay đều.', 'Pedals turning steadily.'), text: q('Chân thích **ép vừa phải, quay đều nhịp**. Dốc và gió cứ phá cái nhịp đó.', 'Legs like a **medium push at a steady rate**. Hills and wind keep upsetting that rate.') },
              { svg: figTeeth, alt: q('Sên nối đĩa trước với líp sau.', 'A chain linking front ring and rear cog.'), text: q('**Sên** móc từng răng. Đĩa trước đẩy đi bao nhiêu răng thì **líp sau** nhận đúng bấy nhiêu.', 'The **chain** hooks tooth by tooth. However many teeth the ring sends, the **rear cog** receives.') },
              { svg: figShift, alt: q('Sên nhích qua một líp khác.', 'The chain sliding to another cog.'), text: q('Cần sang số đẩy sên **qua líp khác cỡ**. Chân vẫn quay vậy, mà xe đi khác hẳn.', 'The shifter nudges the chain **onto another size of cog**. Feet turn as before, yet the bike behaves quite differently.') }
          ] },
          { type: 'check', question: mc('p10bg-c1', 'predict',
            q('Kê bánh sau hổng khỏi đất, để sên ở líp nhỏ nhất. Quay bàn đạp thật chậm đúng một vòng. Bánh sau quay thế nào?', 'Lift the back wheel off the ground, chain on the smallest rear cog. Turn the pedals slowly, one full turn. What does the back wheel do?'),
            [
              [q('Đúng một vòng', 'Exactly one turn'), q('Líp nhỏ có đủ răng cho cả đoạn sên đó không?', 'Has the small cog enough teeth for that much chain?')],
              [q('Nhiều hơn một vòng', 'More than one turn'), q('Líp nhỏ phải quay thêm mới nuốt hết đoạn sên.', 'The small cog must keep turning to take in all that chain.'), true],
              [q('Chưa tới một vòng', 'Less than one turn'), q('Bên nào ít răng hơn?', 'Which side has fewer teeth?')],
              [q('Đứng yên, vì bánh xe đang bận ngủ trưa trong bóng mát', 'It stays put, being busy with a nap in the shade'), q('Sên có kéo líp không?', 'Is the chain pulling the cog?')]
            ],
            q('Lấy số răng đĩa chia cho số răng líp là ra số vòng của bánh sau.', 'Divide the ring’s teeth by the cog’s teeth to get the turns of the back wheel.'),
            { svg: figC1, alt: q('Đĩa trước và líp sau nhỏ.', 'A front ring and a small rear cog.') }) },
          { type: 'chain', title: q('Được lực, mất đường', 'Gain force, lose distance'), items: [
              { svg: figEasy, alt: q('Đĩa nhỏ và líp to.', 'A small ring and a big cog.'), text: q('**Líp to**: mỗi vòng đạp xe đi **ngắn**, bù lại chân ép **nhẹ**.', '**Big cog**: each pedal turn goes a **short** way, but the push is **light**.') },
              { svg: figHard, alt: q('Đĩa to và líp nhỏ.', 'A big ring and a small cog.'), text: q('**Líp nhỏ**: mỗi vòng đi **xa**, nhưng chân phải ép **nặng**.', '**Small cog**: each turn goes **far**, but the push is **heavy**.') },
              { svg: figTrade, alt: q('Lực nhỏ đi đường dài, lực lớn đi đường ngắn.', 'Small force, long way; big force, short way.'), text: q('**Công = lực × quãng đường.** Lực giảm thì đường tăng, tích của chúng gần như giữ nguyên.', '**Work = force × distance.** As force falls, distance grows, and the product hardly changes.') }
          ] },
          { type: 'check', question: mc('p10bg-c2', 'explain',
            q('Đường bằng, Lan để số nhẹ nhất. Hai chân quay tít như chong chóng mà xe không nhanh thêm. Vì sao?', 'On a flat road Lan uses the easiest gear. Feet whirl like a pinwheel, yet the bike gets no faster. Why?'),
            [
              [q('Bánh xe bị xẹp', 'A tyre has gone flat'), q('Xe xẹp thì chân nặng hay nhẹ?', 'Would a flat tyre feel hard or easy?')],
              [q('Lan hết sức rồi', 'Lan has run out of strength'), q('Chân đang thấy nặng hay thấy hụt?', 'Do the legs feel loaded or empty?')],
              [q('Mỗi vòng đạp đi quá ngắn, chân quay không kịp', 'Each turn covers too little ground and feet cannot keep up'), q('Nhịp chân có giới hạn, nên phải đổi số.', 'Leg speed has a limit, so it is time to shift.'), true],
              [q('Chiếc xe thấy cảnh đẹp quá nên cố tình đi chậm để ngắm', 'The bike likes the view so much that it dawdles on purpose'), q('Xe đạp có mắt không?', 'Has a bike got eyes?')]
            ],
            q('Tốc độ xe bằng nhịp chân nhân với quãng đường của mỗi vòng đạp.', 'Bike speed is pedalling rate times the distance covered per turn.'),
            { svg: figC2, alt: q('Xe đạp trên đường bằng.', 'A bike on a flat road.') }) },
          { type: 'chain', title: q('Sang số cho khéo', 'Shifting well'), items: [
              { svg: figPower, alt: q('Dốc thoải và nhịp quay đều.', 'A slope and a steady spin.'), text: q('Chân có **công suất** vừa sức. Lên dốc thì chịu **chậm lại**, đổi lấy lực kéo lớn hơn.', 'Legs have a comfortable **power**. Uphill, accept **going slower** in return for a stronger pull.') },
              { svg: figEarly, alt: q('Xe còn ở chân dốc.', 'A bike still at the foot of the hill.'), text: q('Sang số **trước khi vô dốc**. Ép mạnh lúc sên đang nhảy thì dễ **tuột sên**.', 'Shift **before the hill**. Pushing hard while the chain moves across can **throw it off**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài bỏ qua ma sát của sên và việc bắp chân tốn sức cả khi ép mà không nhúc nhích.', 'We ignore chain friction, and that muscles tire even when pushing without moving.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: đang cần lực, hay đang cần đi xa mỗi vòng?', 'Ask: do I need force, or distance per turn?') },
        keyPoints: [
          { svg: figEasy, alt: q('Líp to: chân nhẹ, mỗi vòng đi ngắn.', 'Big cog: light push, short distance.'), text: q('Hợp để leo dốc.', 'Good for climbing.') },
          { svg: figHard, alt: q('Líp nhỏ: chân nặng, mỗi vòng đi xa.', 'Small cog: heavy push, long distance.'), text: q('Hợp với đường bằng.', 'Good on the flat.') },
          { svg: figTrade, alt: q('Công gần như không đổi.', 'The work hardly changes.'), text: q('Số xe chỉ đổi lực lấy đường.', 'Gears just swap force for distance.') }
        ],
        links: [
          { lesson: 'p10-power', note: q('Con đã biết công suất bằng lực nhân tốc độ. Số xe đạp là chỗ con tự tay chỉnh hai thứ đó.', 'You know power is force times speed. Bike gears let you adjust those two by hand.') }
        ]
      },
      practice: {
        questions: [
          mc('p10bg-p1', 'find-error',
            q('Bạn nói: “Để số nhẹ là leo dốc khỏi tốn công, giống như được khuyến mãi.” Nhầm ở đâu?', 'A friend says, “In an easy gear, climbing costs no work, like a free gift.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Lên cao thì phải thắng cái gì?', 'What must be beaten to get higher?')],
              [q('Phải nói là số nhẹ làm xe nhẹ ký hơn', 'It should say the easy gear makes the bike weigh less'), q('Gạt cần thì có tháo bớt món nào ra không?', 'Does moving a lever take parts off?')],
              [q('Phải nói là con dốc tự cúi xuống cho mình qua', 'It should say the hill bows down to let us pass'), q('Con dốc có biết lịch sự không?', 'Do hills have manners?')],
              [q('Ép nhẹ hơn thôi, còn công thì vẫn cỡ đó vì đạp thêm vòng', 'The push is lighter, but the work is about the same: more turns'), q('Trả góp thì mỗi lần ít, cộng lại vẫn đủ.', 'Pay in small bits and the total is still the same.'), true]
            ],
            q('Không máy móc nào tặng thêm công. Nó chỉ đổi lực lấy quãng đường.', 'No machine hands out free work. It just swaps force for distance.'),
            { svg: figP1, alt: q('Xe đạp trên dốc.', 'A bike on a hill.') }),
          mc('p10bg-p2', 'what-if',
            q('Giả sử một chiếc xe chỉ có một líp, mà líp đó rất to. Đi học bằng xe này sẽ ra sao?', 'Suppose a bike has a single rear cog, a very big one. What is riding it to school like?'),
            [
              [q('Đi đâu cũng nhanh', 'Fast everywhere'), q('Mỗi vòng đạp xe đi được dài hay ngắn?', 'Does each turn take you far or not?')],
              [q('Đường bằng nhanh, lên dốc nặng', 'Fast on the flat, heavy uphill'), q('Líp to thì chân ép nặng hay nhẹ?', 'Does a big cog mean a heavy or light push?')],
              [q('Lên dốc dễ, đường bằng thì chậm', 'Easy uphill, slow on the flat'), q('Được cái này thì mất cái kia.', 'You gain one thing and lose another.'), true],
              [q('Xe tự chạy tới trường, còn mình ở nhà ăn sáng tiếp', 'It rides to school alone while you finish breakfast'), q('Ai đạp cho nó chạy?', 'Who would do the pedalling?')]
            ],
            q('Vì vậy xe một số thường chọn líp cỡ vừa, đủ dùng cho cả hai.', 'So single-speed bikes usually pick a middling cog that copes with both.'),
            { svg: figP2, alt: q('Một cái líp to.', 'One big cog.') }),
          mc('p10bg-p3', 'explain',
            q('Chở nặng lên cầu, bác lái xe máy trả về số thấp. Máy vẫn mạnh như cũ, xe chạy chậm lại mà kéo được. Vì sao?', 'Carrying a load up a bridge, a motorbike rider drops to a low gear. The engine is as strong as ever, the bike slows, yet it pulls. Why?'),
            [
              [q('Số thấp làm xe bớt nặng', 'Low gear makes the bike lighter'), q('Thùng hàng có bớt ký nào không?', 'Did the load lose any weight?')],
              [q('Cùng công suất, chạy chậm lại thì lực kéo lớn hơn', 'Same power, so a slower speed gives more pull'), q('Công suất bằng lực nhân tốc độ.', 'Power equals force times speed.'), true],
              [q('Số thấp làm cầu bớt dốc', 'Low gear flattens the bridge'), q('Cầu có đổi hình không?', 'Does the bridge change shape?')],
              [q('Để máy kêu to cho oai', 'To make the engine sound grand and impress people walking by'), q('Tiếng kêu có kéo được hàng không?', 'Can noise pull a load?')]
            ],
            q('P = F × v. P giữ nguyên, v giảm thì F tăng. Xe đạp cũng theo luật này.', 'P = F × v. With P fixed, lowering v raises F. Bicycles obey the same rule.'),
            { svg: figP3, alt: q('Xe máy lên cầu.', 'A motorbike climbing a bridge.') }),
          {
            id: 'p10bg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đĩa trước có 44 răng, líp sau có 11 răng. Bánh sau lăn một vòng đi được 2 m. Đạp đúng một vòng thì xe đi được bao xa?', 'The front ring has 44 teeth and the rear cog 11. The back wheel rolls 2 m per turn. How far does one turn of the pedals take you?'),
            figure: { svg: figP4, alt: q('Đĩa răng và bánh xe.', 'A toothed ring and a wheel.') },
            answer: 8, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 4, feedback: q('Đó là số vòng của bánh sau. Mỗi vòng lăn được mấy mét?', 'That is the turns of the back wheel. How many metres per turn?') },
              { value: 2, feedback: q('Bánh sau có quay đúng một vòng không? So số răng hai bên.', 'Does the back wheel turn just once? Compare the teeth.') }
            ],
            wrongFeedback: q('Tìm số vòng bánh sau trước đã.', 'First find the turns of the back wheel.'),
            hint: q('Lấy răng đĩa chia răng líp, rồi nhân với quãng đường mỗi vòng bánh.', 'Ring teeth divided by cog teeth, then times the distance per wheel turn.'),
            explain: q('Đây là số nặng. Đổi qua líp to thì mỗi vòng đạp đi ngắn hơn, bù lại chân nhẹ.', 'This is a hard gear. On a bigger cog each turn goes less far, but legs have it easier.')
          },
          {
            id: 'p10bg-p5', type: 'order', kind: 'predict',
            prompt: q('Lan đang đạp xe tới một con dốc. Xếp thứ tự cho khéo.', 'Lan is riding towards a hill. Put a smooth shift in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Thấy dốc ở phía trước', 'Spot the hill ahead') },
              { text: q('Vẫn đạp, nhưng ép chân nhẹ lại', 'Keep pedalling but press more gently') },
              { text: q('Gạt cần cho sên trèo qua líp to', 'Move the lever so the chain climbs to a big cog') },
              { text: q('Vô dốc, quay đều chân', 'Start climbing at a steady spin') }
            ],
            wrongFeedback: q('Sên chuyển êm nhất lúc nào?', 'When does a chain move across most smoothly?'),
            hint: q('Thấy, nhẹ chân, gạt, leo.', 'See, ease, shift, climb.'),
            explain: q('Sên cần chạy mới nhảy líp được, nên đừng gạt lúc đứng yên.', 'A chain must be moving to change cogs, so do not shift while standing still.')
          },
          mc('p10bg-p6', 'compute',
            q('Leo một con dốc ở số nặng: chân ép 300 N, đạp 30 vòng. Qua số nhẹ, chân ép 120 N. Bỏ qua ma sát, phải đạp mấy vòng?', 'Climbing in a hard gear takes a 300 N push for 30 turns. In an easy gear the push is 120 N. Ignoring friction, how many turns?'),
            [
              [q('75 vòng', '75 turns'), q('Lực nhân số vòng phải bằng nhau ở hai lần leo.', 'Push times turns must match for both climbs.'), true],
              [q('12 vòng', '12 turns'), q('Ép nhẹ hơn mà đạp ít vòng hơn thì công có đủ không?', 'A lighter push and fewer turns: is that enough work?')],
              [q('45 vòng', '45 turns'), q('Đó mới là số vòng đạp thêm.', 'Those are just the extra turns.')],
              [q('150 vòng', '150 turns'), q('Con đã cộng hai thứ khác loại với nhau.', 'You added two different kinds of thing.')]
            ],
            q('Chân ép nhẹ đi bao nhiêu lần thì số vòng tăng bấy nhiêu lần.', 'However many times lighter the push, that many times more turns.'),
            { svg: figP6, alt: q('Con dốc và mũi tên ép xuống.', 'A hill and a downward push.') })
        ]
      },
      apply: {
        intro: q('Sên tuột, cây cờ lê dài, và một em nhỏ chê xe dở.', 'A slipped chain, a long wrench and a child who blames the bike.'),
        questions: [
          mc('p10bg-a1', 'real-world',
            q('Sên bị tuột. Nam định thò tay gắn lại trong lúc Lan quay bàn đạp cho lẹ. Con nói gì?', 'The chain has come off. Nam wants to put it back by hand while Lan turns the pedals to speed things up. What do you say?'),
            [
              [q('Khoan, để bàn đạp đứng yên hẳn rồi hãy đụng tay vô, nhờ người lớn giúp', 'Wait: pedals quite still before any hand goes in, and ask an adult'), q('Răng líp kẹp ngón tay rất nhanh, rụt không kịp.', 'Cog teeth catch a finger faster than you can pull away.'), true],
              [q('Quay chậm thôi là được', 'Turning slowly is fine'), q('Quay chậm thì răng có hết cứng không?', 'Are the teeth any softer when slow?')],
              [q('Mang găng len vào rồi làm', 'Put on woolly gloves'), q('Sợi len vướng vào răng thì sao?', 'What if the wool snags on a tooth?')],
              [q('Hát cho sên nghe một bài thật hay để nó tự leo lên lại', 'Sing the chain a lovely song so it climbs back by itself'), q('Sên có tai không?', 'Has a chain got ears?')]
            ],
            q('Lỡ bị kẹp: ngừng quay ngay, gọi người lớn, đừng giật mạnh. Chảy máu nhiều hay dập ngón thì đi cấp cứu.', 'If a finger is caught: stop at once, call an adult, do not yank. Heavy bleeding or a crushed finger needs emergency care.'),
            { svg: figA1, alt: q('Sên tuột và một bàn tay.', 'A slipped chain and a hand.') }),
          mc('p10bg-a2', 'connect',
            q('Thợ vặn ốc bằng cờ lê thật dài: tay nhẹ hẳn, nhưng phải đi một vòng rộng hơn nhiều. Giống điều gì trong bài?', 'A mechanic uses a very long wrench: the hand hardly strains but must sweep a much wider circle. What in the lesson is this like?'),
            [
              [q('Sên tuột khi ép quá mạnh', 'A chain slipping under a hard push'), q('Cái cờ lê có bị tuột không?', 'Did the wrench slip?')],
              [q('Sên móc vào từng cái răng', 'A chain hooking each tooth'), q('Chuyện này nói về răng hay về lực?', 'Is this about teeth or about force?')],
              [q('Sang số thật sớm, lúc bánh trước còn chưa chạm chân dốc', 'Shifting early, before the front wheel reaches the hill'), q('Người thợ có đang canh thời điểm không?', 'Is the mechanic timing something?')],
              [q('Leo dốc ở líp to: chân nhẹ mà đạp nhiều vòng', 'Climbing on a big cog: a light push, many turns'), q('Hai bên đều lấy đường dài đổi lấy lực nhỏ.', 'Both trade a longer path for a smaller force.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cờ lê là một đòn bẩy, còn xe đạp là nhiều đòn nối nhau qua sợi sên.', 'The picture breaks at one point: a wrench is one lever, a bike is several levers linked by a chain.'),
            { svg: figA2, alt: q('Cờ lê dài vặn ốc.', 'A long wrench on a nut.') }),
          {
            id: 'p10bg-a3', type: 'open', kind: 'explain',
            prompt: q('Em của Lan mới có xe nhiều số. Tới dốc nào em cũng xuống dắt bộ rồi nói: “Xe này dở.” Con chỉ em sao?', 'Lan’s little sibling has a new bike with gears, walks it up every hill and says, “This bike is no good.” What do you show them?'),
            figure: { svg: figA3, alt: q('Một em nhỏ dắt xe lên dốc.', 'A child pushing a bike uphill.') },
            points: [
              q('Thấy dốc thì đổi qua líp to trước khi vô dốc.', 'See a hill, move to a big cog before it starts.'),
              q('Quay nhiều vòng nhẹ thay cho ít vòng nặng; công cũng cỡ đó.', 'Many light turns instead of a few heavy ones; the work is similar.'),
              q('Tập ở sân vắng, đội nón. Mệt thì dắt bộ cũng không sao.', 'Practise in an empty yard with a helmet. Walking when tired is fine.')
            ],
            model: q('Con nói: “Xe em tốt mà, tại chưa bấm số đó.” Ra sân vắng, đội nón, con cho em thử líp nhỏ rồi líp to, coi cái nào nhẹ chân. Sau đó tập: thấy dốc thì bớt ép, bấm qua líp to, rồi quay đều. Dốc cao quá thì hai đứa xuống dắt, có sao đâu.', 'I say, “Your bike is fine, you just have not used the gears yet.” In an empty yard, helmets on, we try the small cog, then the big one, and feel which is lighter. Then we practise: spot the hill, ease off, shift to the big cog, spin steadily. If it is too steep we walk, and that is fine.'),
            explain: q('Dạy lại cho người khác cũng là cách biết mình hiểu tới đâu.', 'Teaching someone else shows you how well you understand.')
          }
        ],
        mission: q('Nhờ người lớn nhấc bánh sau khỏi đất. Dán một miếng băng keo lên vỏ bánh. Người lớn quay bàn đạp thật chậm đúng một vòng, con đứng xa đếm miếng băng keo qua mấy lần. Đổi líp rồi đếm lại. Đoán trước: líp nào cho nhiều vòng hơn?', 'Ask an adult to lift the back wheel. Stick a bit of tape on the tyre. The adult turns the pedals slowly, one full turn, while you stand back and count how often the tape goes by. Change cogs and count again. Guess first: which cog gives more turns?')
      },
      review: {
        cards: [
          { id: 'p10bg-r1', front: q('Leo dốc thì dùng líp to hay nhỏ?', 'Big or small cog for a hill?'), back: q('Líp to, chân nhẹ hơn.', 'Big: a lighter push.') },
          { id: 'p10bg-r2', front: q('Số nhẹ có bớt công không?', 'Does an easy gear cut the work?'), back: q('Không, chỉ bớt lực.', 'No, just the force.') },
          { id: 'p10bg-r3', front: q('Tính số vòng bánh sau thế nào?', 'How do you find the wheel turns?'), back: q('Răng đĩa chia răng líp.', 'Ring teeth over cog teeth.') },
          { id: 'p10bg-r4', front: q('Khi nào nên sang số?', 'When should you shift?'), back: q('Trước khi vô dốc.', 'Before the hill.') },
          { id: 'p10bg-r5', front: q('Sên tuột thì làm gì trước?', 'The chain is off. What first?'), back: q('Để bàn đạp đứng yên hẳn.', 'Get the pedals quite still.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
