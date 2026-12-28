/* Lesson: p11-shoulderpole — Đòn gánh tre: cân bằng moment, đàn hồi, nhịp riêng, lực dội lên vai (Vật lí 11, dao động, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-shoulderpole/pole-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bfdbfe', GY = '#cbd5e1', DG = '#475569', BR = '#92400e', SK = '#fed7aa', WH = '#ffffff', YL = '#facc15', TR = '#ca8a04';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function basket(x, y, w) { return '<path d="M' + (x - w) + ',' + y + ' H' + (x + w) + ' L' + (x + w - 5) + ',' + (y + 15) + ' H' + (x - w + 5) + ' Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function hang(x, y, z) { return path('M' + x + ',' + y + ' L' + (x - 9) + ',' + z + ' M' + x + ',' + y + ' L' + (x + 9) + ',' + z, DG, 2); }
  function man(x, y) { return ball(x + 9, y - 16, 8, SK) + path('M' + x + ',' + y + ' V' + (y + 30) + ' L' + (x - 9) + ',' + (y + 56) + ' M' + x + ',' + (y + 30) + ' L' + (x + 10) + ',' + (y + 56), INK, 5); }
  function gang(bend) { var y = 50, e = y + bend; return man(104, y) + path('M62,' + e + ' Q104,' + (y - bend) + ' 146,' + e, TR, 6) + hang(66, e, e + 28) + hang(142, e, e + 28) + basket(66, e + 28, 12) + basket(142, e + 28, 12); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(gang(6) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figBalance = centred(path('M60,44 H148', TR, 6) + '<path d="M104,50 L92,72 H116 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>' + hang(68, 46, 76) + hang(140, 46, 76) + basket(68, 76, 12) + basket(140, 76, 12), 96);
  var figShift = centred(path('M60,44 H148', TR, 6) + '<path d="M86,50 L74,72 H98 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>' + hang(65, 46, 80) + hang(142, 46, 76) + rect(54, 80, 24, 26, BR, 3) + rect(135, 76, 14, 14, BR, 3), 98);
  var figTotal = centred(path('M60,52 H148', TR, 6) + path('M66,60 V96 M58,86 L66,97 L74,86 M142,60 V96 M134,86 L142,97 L150,86', RD, 5) + path('M104,46 V14 M94,25 L104,13 L114,25', GN, 7), 96);

  /* learning part 2 */
  var figBob = centred(ball(66, 34, 8, SK) + path('M66,44 V72 L58,104 M66,72 L74,104', INK, 5) + ball(104, 46, 8, SK) + path('M104,56 V80 L88,104 M104,80 L120,104', INK, 5) + ball(142, 34, 8, SK) + path('M142,44 V72 L134,104 M142,72 L150,104', INK, 5) + path('M56,16 Q85,34 104,30 Q123,34 152,16', RD, 3), 96);
  var figBend = centred(path('M58,74 Q104,30 150,74', TR, 7) + path('M58,96 H150', GY, 3) + path('M104,48 V26 M96,35 L104,25 L112,35', GN, 5) + path('M66,84 V102 M59,94 L66,103 L73,94 M142,84 V102 M135,94 L142,103 L149,94', RD, 4), 96);
  var figCalm = centred(path('M56,54 Q66,14 76,54 Q86,94 96,54 Q106,14 116,54 Q126,94 136,54 Q144,18 152,40', RD, 4) + path('M56,54 Q66,38 76,54 Q86,70 96,54 Q106,38 116,54 Q126,70 136,54 Q144,40 152,46', GN, 5), 96);

  /* learning part 3 */
  var figStudy = centred(gang(8), 96);
  var figShock = centred(ball(72, 88, 19, GY) + ball(136, 88, 19, GY) + path('M72,88 L82,76 L68,68 L82,60 L68,52 L78,44 M136,88 L146,76 L132,68 L146,60 L132,52 L142,44', BL, 4) + rect(62, 26, 90, 16, RD, 5), 96);

  /* questions */
  var figC1 = card(path('M58,44 H150', TR, 8) + path('M58,84 H150', DG, 8) + sep(172) + ques(286, 84), 126);
  var figC2 = card(path('M60,98 H76 M84,90 H100 M108,98 H124 M132,90 H148', BR, 9) + ball(104, 48, 24, WH) + path('M104,48 V32 M104,48 L114,54', INK, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(path('M78,30 H130 L142,104 H66 Z', INK, 5) + ball(104, 66, 20, WH) + path('M104,66 L116,54', RD, 4) + sep(172) + ques(286, 84), 126);
  var figP2 = card(gang(12) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(74, 14, 14, 92, GN, 4) + rect(98, 14, 14, 92, GN, 4) + rect(122, 14, 14, 92, GN, 4) + path('M74,44 H88 M74,76 H88 M98,36 H112 M98,68 H112 M122,50 H136 M122,82 H136', INK, 3) + sep(172) + ques(286, 84), 126);
  var figP4 = card(path('M60,40 H148', TR, 6) + hang(66, 42, 74) + hang(142, 42, 74) + rect(54, 74, 26, 28, BR, 3) + rect(131, 74, 21, 21, BR, 3) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(104, 34, 13, SK) + path('M72,104 V72 Q74,58 104,58 Q134,58 136,72 V104', INK, 5) + path('M56,60 H152', TR, 7) + sep(172) + ques(286, 84), 126);
  var figA1 = card(ball(76, 46, 9, SK) + path('M76,56 V82 L68,104 M76,82 L84,104', INK, 5) + basket(124, 74, 26) + ball(114, 62, 9, RD) + ball(132, 62, 9, RD) + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M62,62 H146 Q144,100 104,102 Q64,100 62,62 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M62,60 Q82,50 104,60 Q126,70 146,60', '#f97316', 6) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(56, 16, 26, 92, GY, 1) + rect(126, 16, 26, 92, GY, 1) + path('M104,24 V104', DG, 3) + basket(104, 78, 15) + sep(172) + ques(286, 84), 126);
  var figSummary = figCalm;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-shoulderpole',
    version: 1,
    minutes: 45,
    summary: q('Đòn tre không làm hàng nhẹ ký. Nó cong theo từng bước nên lực dội lên vai dịu xuống. Người gánh giỏi canh nhịp chân theo nhịp nhún của đòn.', 'A bamboo pole does not cut the kilos. It bends with each step, so jolts on the shoulder soften. Skilled carriers time their feet to its bounce.'),
    terms: [q('dao động', 'oscillation'), q('đàn hồi', 'elastic'), q('tần số riêng', 'natural frequency'), q('moment lực', 'moment of a force')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Người Xưa Sống Thế Nào', verified: '2026-12-27', title: q('Vì sao đòn gánh hàng rong xưa cong vút hai đầu?', 'Why did the old carrying poles curve up at both ends? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=RQK3-YpmZp0' },
      { kind: 'video', lang: 'en', source: 'The Craftmen’s Valley', verified: '2026-12-27', title: q('Đòn gánh tre: cơ học xưa ít người hiểu (tiếng Anh)', 'The bamboo shoulder pole: ancient mechanics'), url: 'https://www.youtube.com/watch?v=h9yKxQELi4Y' }
    ],
    steps: {
      hook: {
        scenario: q('Sáng sớm, cô bán tàu hũ đi vào hẻm. Hai thúng cộng lại nặng gần nửa người cô. Vậy mà cô bước thoăn thoắt, cái đòn tre nhún lên nhún xuống như có nhạc.', 'Early in the morning a tofu seller walks into the alley. Her two baskets weigh nearly half as much as she does. Yet her steps are quick, and the bamboo pole bobs up and down as if to music.'),
        prompt: q('Đòn gánh nhún như vậy để làm gì?', 'What is all that bobbing for?'),
        figure: { svg: figHook, alt: q('Người gánh hai thúng.', 'A person carrying two baskets.') },
        options: [
          { text: q('Cho đẹp mắt người mua', 'To please the buyers') },
          { text: q('Cho hàng nhẹ bớt ký', 'To make the goods weigh less') },
          { text: q('Cho vai khỏi bị giật', 'To spare the shoulder from jerks') }
        ],
        answer: 2,
        reveal: q('Hàng vẫn nặng đúng từng ấy ký. Nhưng mỗi bước đi, thân người nhấp nhô, và cái đòn cong xuống đón lấy cú nhấp nhô đó. Các nhà khoa học từng về Việt Nam đo người nông dân đang gánh. Họ thấy đòn tre thật sự làm lực lên vai dịu đi.', 'The goods weigh just as many kilos. But the body bobs with each step, and the pole bends to take up that bob. Scientists have come to Vietnam to measure farm workers as they carried. They found bamboo really does soften the force on the shoulder.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-shoulderpole/pole-lab',
        tasks: [
          { id: 'p11dg-t1', auto: true, text: q('Mở Vai êm hay vai đau. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Soft or sore shoulder. Get 4 cases right on the first guess.') },
          { id: 'p11dg-t2', auto: true, text: q('Mở Gánh cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Carrying safely. Get 4 cases right on the first guess.') },
          { id: 'p11dg-t3', auto: false, text: q('Hỏi ông bà hay người lớn trong nhà: ngày trước ai từng gánh, gánh cái gì, đi bao xa? Nghe xong đánh dấu.', 'Ask an older person at home who used to carry with a pole, what they carried and how far. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Giữ cho gánh cân', 'Keeping the balance'), items: [
              { svg: figBalance, alt: q('Hai thúng bằng nhau.', 'Two equal baskets.'), text: q('Hai thúng **nặng bằng nhau** thì vai đặt **chính giữa**. Hai bên có **moment** bằng nhau.', 'With **equal loads** the shoulder goes in the **middle**. Both sides have equal **moments**.') },
              { svg: figShift, alt: q('Vai gần bên nặng hơn.', 'The shoulder nearer the heavy side.'), text: q('Một bên nặng hơn thì **dời vai về bên nặng**. Tay đòn **ngắn** bù cho **nặng**.', 'If one side is heavier, **move the shoulder towards it**. A **shorter arm** makes up for **more weight**.') },
              { svg: figTotal, alt: q('Vai đỡ cả hai bên.', 'The shoulder holds both sides.'), text: q('Dù đặt ở đâu, tính **trung bình** vai vẫn đỡ **đủ trọng lượng** cả hai thúng.', 'Wherever it sits, **on average** the shoulder still holds the **full weight** of both baskets.') }
          ] },
          { type: 'check', question: mc('p11dg-c1', 'predict',
            q('Thay đòn tre dẻo bằng ống sắt cứng, nặng y như nhau, gánh cùng món hàng. Vai người gánh thấy gì?', 'Swap the bendy bamboo for a stiff steel tube of equal weight, with the same goods. What does the shoulder feel?'),
            [
              [q('Hàng nặng gấp đôi', 'The goods weigh twice as much'), q('Khối lượng hàng có đổi không?', 'Did the mass of the goods change?')],
              [q('Hàng nặng như cũ, mà mỗi bước giật mạnh hơn', 'The same goods, but each step jerks harder'), q('Ống cứng không cong nên cú nhún truyền thẳng vào vai.', 'A stiff tube will not bend, so each bounce goes straight in.'), true],
              [q('Hàng nhẹ hẳn đi', 'The goods get much lighter'), q('Sắt có nâng hàng lên giùm không?', 'Does steel lift the goods for you?')],
              [q('Ống sắt nóng tính nên càu nhàu suốt đường, đòi người gánh trả tiền công', 'The bad-tempered tube grumbles all the way and demands wages'), q('Ống sắt có biết nói không?', 'Can a steel tube talk?')]
            ],
            q('Trong một nghiên cứu, người chưa quen gánh cũng tốn sức ít hơn chừng một phần hai mươi khi dùng đòn tre.', 'In one study even beginners used about one twentieth less energy with bamboo than with steel.'),
            { svg: figC1, alt: q('Đòn tre và ống sắt.', 'A bamboo pole and a steel tube.') }) },
          { type: 'chain', title: q('Cái đòn biết nhún', 'A pole that bobs'), items: [
              { svg: figBob, alt: q('Thân người nhấp nhô.', 'A bobbing body.'), text: q('Khi đi, thân người **nhô lên hạ xuống** mỗi bước. Đỡ vật cứng thì vai **bị dội** theo.', 'As you walk, your body **rises and falls** with every step. A stiff load **jolts** the shoulder each time.') },
              { svg: figBend, alt: q('Đòn tre cong.', 'A bent bamboo pole.'), text: q('Đòn tre **đàn hồi**: cong xuống rồi bật lên như **lò xo**. Nó có **nhịp nhún riêng**.', 'A bamboo pole is **elastic**: it bends and springs back like a **spring**, with a **beat of its own**.') },
              { svg: figCalm, alt: q('Đường đỏ gắt, đường xanh dịu.', 'A sharp red line and a gentle green one.'), text: q('Nhờ đòn cong, lực lên vai **bớt nhấp nhô**: đỉnh **thấp xuống**, đáy **cao lên**.', 'Thanks to the bend, the force **swings less**: peaks **come down**, dips **come up**.') }
          ] },
          { type: 'check', question: mc('p11dg-c2', 'explain',
            q('Người gánh lâu năm, hễ vác nặng bằng đòn tre là đổi nhịp bước đi một chút. Đổi để làm gì?', 'People who have carried for years shift their step rate a little when using bamboo with a heavy load. What for?'),
            [
              [q('Để khách mua hàng chú ý', 'To catch buyers’ eyes'), q('Trên đường vắng họ có đổi nhịp không?', 'Do they do it on an empty road?')],
              [q('Để hàng nhẹ ký đi', 'To make the goods lighter'), q('Bước nhanh hay chậm thì cân có đổi số không?', 'Does the scale change with your steps?')],
              [q('Cho chân và cái đòn ăn ý với nhau', 'So that legs and pole work together'), q('Đòn có nhịp riêng, chân phải canh theo.', 'The pole has its own beat, and legs must match it.'), true],
              [q('Để mấy trái cam trong thúng khỏi buồn ngủ rồi lăn ra đường nằm', 'To keep the oranges from dozing off and rolling into the road'), q('Trái cam có ngủ không?', 'Do oranges sleep?')]
            ],
            q('Họ không tính toán gì cả. Cơ thể tự tìm ra nhịp đỡ mệt sau nhiều năm.', 'They calculate nothing. Over the years the body finds the least tiring beat.'),
            { svg: figC2, alt: q('Bước chân và đồng hồ.', 'Footsteps and a clock.') }) },
          { type: 'chain', title: q('Từ gánh hàng tới xe máy', 'From pole to motorbike'), items: [
              { svg: figStudy, alt: q('Người nông dân gánh hàng.', 'A farm worker carrying.'), text: q('Đo người nông dân Việt Nam đang gánh, các nhà khoa học thấy họ **tự chỉnh nhịp bước** để đỡ tốn sức.', 'Measuring Vietnamese farm workers, scientists saw them **adjust their steps** by themselves to save effort.') },
              { svg: figShock, alt: q('Lò xo giảm xóc trên xe.', 'Springs on a vehicle.'), text: q('**Giảm xóc** xe máy cũng dùng ý này: **lò xo** đón cú xóc, người ngồi **êm hơn**.', 'A motorbike’s **suspension** uses the idea too: **springs** take the bump and the rider sits **more softly**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi đòn như lò xo đều hai bên. Đòn thật dày mỏng khác nhau, và thúng còn đung đưa.', 'We treat the pole as an even spring. Real poles vary in thickness, and baskets also swing.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lực trung bình có đổi không, hay chỉ đỉnh lực đổi?', 'Ask: does the average force change, or just the peaks?') },
        keyPoints: [
          { svg: figShift, alt: q('Vai dời về bên nặng hơn.', 'Shift towards the heavier side.'), text: q('Để moment hai bên bằng nhau.', 'To make the moments equal.') },
          { svg: figTotal, alt: q('Số ký trên vai không đổi.', 'The kilos do not change.'), text: q('Tính trung bình là vậy.', 'On average, that is.') },
          { svg: figCalm, alt: q('Đòn dẻo làm lực bớt nhấp nhô.', 'A bendy pole evens out the force.'), text: q('Vai đỡ bị dội.', 'The shoulder is jolted less.') }
        ],
        links: [
          { lesson: 'p11-resonance', note: q('Con đã biết vật nào cũng có nhịp riêng và chuyện gì xảy ra khi bị lay đúng nhịp. Đòn gánh cũng có nhịp như vậy.', 'You know everything has its own beat, and what happens when it is shaken in time. A carrying pole has one too.') }
        ]
      },
      practice: {
        questions: [
          mc('p11dg-p1', 'find-error',
            q('Bạn nói: “Đòn tre dẻo làm gánh hàng nhẹ đi, cân lên sẽ thấy ít ký hơn.” Nhầm ở đâu?', 'A friend says, “A bendy pole makes the goods lighter; the scale would show fewer kilos.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đem hàng lên cân thì đòn có còn ở đó không?', 'Is the pole there when goods are weighed?')],
              [q('Phải nói là hàng nặng thêm', 'It should say the goods get heavier'), q('Có ai bỏ thêm hàng vào không?', 'Did anyone add goods?')],
              [q('Phải nói là hàng tự đi bộ bên cạnh cho người gánh đỡ mệt', 'It should say the goods walk alongside to spare the carrier'), q('Thúng có chân không?', 'Has a basket got legs?')],
              [q('Số ký giữ nguyên, chỉ có cú giật là dịu bớt', 'The kilos stay; just the jerks grow gentler'), q('Trung bình vai vẫn đỡ đúng bằng trọng lượng.', 'On average the shoulder still holds the full weight.'), true]
            ],
            q('Đỡ giật mà không nhẹ ký: vì vậy gánh cả ngày vẫn rất mệt.', 'Fewer jerks but no fewer kilos, so a day of carrying is still exhausting.'),
            { svg: figP1, alt: q('Cái cân.', 'A weighing scale.') }),
          mc('p11dg-p2', 'what-if',
            q('Giả sử nhịp bước trùng khít nhịp riêng của đòn, mà không có gì hãm lại. Hai cái thúng sẽ ra sao?', 'Suppose the steps match the pole’s natural beat exactly and nothing damps it. What happens to the baskets?'),
            [
              [q('Đứng im phăng phắc', 'They hang perfectly still'), q('Đẩy xích đu đúng nhịp thì xích đu đứng im sao?', 'Does a swing stay still when pushed in time?')],
              [q('Tự bay lên khỏi đòn rồi biến mất', 'They fly off and vanish'), q('Đồ vật có biến mất được không?', 'Can things vanish?')],
              [q('Nhún mỗi lúc một mạnh, khó mà giữ', 'They bounce harder and harder, tough to control'), q('Đó là cộng hưởng: cú đẩy nào cũng trúng lúc.', 'That is resonance: every push comes at the right time.'), true],
              [q('Chúng thành đôi bạn thân, rủ nhau nhảy điệu lam-ba-đa giữa chợ cho khách coi', 'They become best friends and dance the lambada for the market crowd'), q('Thúng có biết nhảy không?', 'Can baskets dance?')]
            ],
            q('Người gánh giỏi giữ cho đòn nhún vừa phải, đưa tay ghì dây khi thúng bật quá cao.', 'A skilled carrier keeps the bounce moderate and steadies the ropes when it grows.'),
            { svg: figP2, alt: q('Người gánh, đòn cong nhiều.', 'A carrier with a strongly bent pole.') }),
          mc('p11dg-p3', 'explain',
            q('Người ta chọn tre già làm đòn gánh, không chọn thanh gỗ dày cứng hay nhánh cây mềm oặt. Vì sao?', 'People choose mature bamboo for the pole, not a thick stiff plank or a floppy branch. Why?'),
            [
              [q('Tre già có màu đẹp hơn', 'Mature bamboo looks nicer'), q('Màu có giúp chịu nặng không?', 'Does colour help carry weight?')],
              [q('Uốn được mà bật lại, không gãy cũng không oằn luôn', 'It bends and springs back without snapping or sagging'), q('Đó là tính đàn hồi, cộng với độ bền.', 'That is elasticity together with strength.'), true],
              [q('Tre nặng nên gánh cho chắc', 'Bamboo is heavy, so it feels solid'), q('Người gánh có muốn vác thêm ký không?', 'Does a carrier want extra kilos?')],
              [q('Tre không bao giờ mục', 'Bamboo never rots'), q('Tre bỏ ngoài mưa lâu ngày thì sao?', 'What happens to bamboo left in the rain?')]
            ],
            q('Sợi tre chạy dọc thân, lõi lại rỗng: nhẹ mà chịu uốn rất tốt.', 'Bamboo fibres run lengthwise round a hollow core: light, yet very good at bending.'),
            { svg: figP3, alt: q('Ba thân tre.', 'Three bamboo stems.') }),
          {
            id: 'p11dg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đòn dài 150 cm. Thúng trước nặng 12 kg, thúng sau 8 kg. Vai phải cách đầu trước bao nhiêu cm thì gánh cân? Bỏ qua khối lượng đòn.', 'A pole is 150 cm long. The front basket is 12 kg, the back one 8 kg. How many cm from the front end must the shoulder be to balance? Ignore the pole’s mass.'),
            figure: { svg: figP4, alt: q('Đòn gánh với hai thúng nặng khác nhau.', 'A pole with two unequal loads.') },
            answer: 60, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 75, feedback: q('Đó là chính giữa. Hai thúng có nặng bằng nhau không?', 'That is the middle. Are the baskets equal?') },
              { value: 90, feedback: q('Đó là khoảng cách tới đầu kia. Vai gần bên nặng hay bên nhẹ?', 'That is the distance to the other end. Is the shoulder nearer the heavy side or the light one?') }
            ],
            wrongFeedback: q('Hai bên phải có moment bằng nhau: khối lượng nhân khoảng cách.', 'Both sides need equal moments: mass times distance.'),
            hint: q('Bên nặng thì khoảng cách ngắn. Hai khoảng cộng lại bằng chiều dài đòn.', 'The heavier side has the shorter distance. Together they make the whole pole.'),
            explain: q('Người gánh làm việc này bằng cảm giác: xê dịch vai tới khi đòn nằm yên.', 'Carriers do this by feel, sliding the shoulder until the pole settles.')
          },
          {
            id: 'p11dg-p5', type: 'order', kind: 'predict',
            prompt: q('Nhấc gánh lên cho đúng: xếp thứ tự.', 'Lifting the load properly: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chia hàng vào hai thúng', 'Share the goods between two baskets') },
              { text: q('Ngồi xuống, kê vai vào đòn, lưng thẳng', 'Squat, set the shoulder under the pole, back straight') },
              { text: q('Đứng lên bằng sức của chân', 'Stand up using the legs') },
              { text: q('Bước đi theo nhịp nhún của đòn', 'Walk to the bounce of the pole') }
            ],
            wrongFeedback: q('Thúng còn trống thì gánh cái gì?', 'With empty baskets, what is there to carry?'),
            hint: q('Chia, kê vai, đứng, bước.', 'Share, set, stand, walk.'),
            explain: q('Khom lưng nhấc đồ nặng dễ đau lưng. Để cho chân làm.', 'Lifting with a bent back can hurt it. Let the legs do the work.')
          },
          mc('p11dg-p6', 'compute',
            q('Với đòn cứng, lực dội lên vai lúc mạnh nhất là 450 N. Đòn tre bớt được 18%. Lúc này lực mạnh nhất là bao nhiêu?', 'With a stiff pole the peak force on the shoulder is 450 N. Bamboo cuts it by 18%. What is the peak now?'),
            [
              [q('369 N', '369 N'), q('Lấy đi phần được bớt, giữ lại phần còn.', 'Take off the part that is cut and keep the rest.'), true],
              [q('432 N', '432 N'), q('Con trừ thẳng con số phần trăm. Phần trăm của cái gì?', 'You subtracted the percentage itself. A percentage of what?')],
              [q('81 N', '81 N'), q('Đó là phần được bớt. Đề hỏi phần nào?', 'That is the part cut off. Which part is asked for?')],
              [q('531 N', '531 N'), q('Bớt đi mà sao lực lại lớn hơn?', 'If it is cut, how can it grow?')]
            ],
            q('Tỉ lệ này lấy từ bài báo kể về nghiên cứu với người gánh Việt Nam. Số niutơn là ví dụ.', 'The ratio comes from a report on a study of Vietnamese carriers. The newtons are an example.'),
            { svg: figP6, alt: q('Vai và cái đòn.', 'A shoulder and a pole.') })
        ]
      },
      apply: {
        intro: q('Đôi thúng rau của bà, tô canh đầy, và cô bán tàu hũ.', 'Grandma’s baskets, a full bowl of soup, and a tofu seller.'),
        questions: [
          mc('p11dg-a1', 'real-world',
            q('Bà gánh đôi thúng rau 30 kg ra chợ. Nam mười hai tuổi, thương bà, đòi gánh thay hết. Con bày cách nào?', 'Grandma carries 30 kg of vegetables to market. Nam, aged twelve, wants to carry it all for her. What do you suggest?'),
            [
              [q('Chia ra nhiều chuyến nhỏ, hoặc mượn xe đẩy rồi cùng đẩy', 'Split it into small trips, or borrow a trolley and push together'), q('Vừa giúp được bà vừa giữ cái lưng của mình.', 'It helps Grandma and spares your own back.'), true],
              [q('Gánh hết một lần cho lẹ', 'Carry it all at once to be quick'), q('30 kg so với thân mình Nam thì sao?', 'How does 30 kg compare with Nam’s own body?')],
              [q('Đi thật nhanh để mau tới', 'Hurry to get there sooner'), q('Bước gấp thì thúng nhún mạnh hay nhẹ?', 'Do hurried steps bounce it more or less?')],
              [q('Kêu mấy bó rau tự xếp hàng đi bộ ra chợ, bà cháu mình đi sau vừa ăn kem vừa coi', 'Tell the vegetables to line up and walk while we follow with ice cream'), q('Bó rau có chân không?', 'Have vegetables got legs?')]
            ],
            q('Người lớn khoẻ mạnh còn đau vai vì gánh nặng lâu năm, huống chi trẻ em.', 'Even strong adults get sore shoulders after years of heavy loads, let alone children.'),
            { svg: figA1, alt: q('Trẻ em và thúng rau.', 'A child and a full basket.') }),
          mc('p11dg-a2', 'connect',
            q('Bưng tô canh đầy, ai gồng cứng tay thì canh sánh ra. Ai thả lỏng khuỷu tay thì canh gần như nằm yên. Giống điều gì trong bài?', 'Carrying a full bowl of soup, stiff arms make it slop. Loose elbows keep it nearly still. What in the lesson is this like?'),
            [
              [q('Vai dời về bên nặng', 'The shoulder moving to the heavy side'), q('Tô canh có hai đầu nặng nhẹ khác nhau không?', 'Has the bowl a heavy end and a light one?')],
              [q('Tổng trọng lượng không đổi', 'The total weight staying the same'), q('Chuyện này nói về nặng nhẹ hay về sánh?', 'Is this about weight or about slopping?')],
              [q('Thân người nhấp nhô khi đi', 'The body bobbing as it walks'), q('Đó là chỗ gây sánh. Cái gì làm nó dịu đi?', 'That causes slopping. What calms it?')],
              [q('Có một chỗ mềm ở giữa đón lấy rung lắc', 'A soft part in between takes up the shaking'), q('Khuỷu tay làm việc giống cái đòn tre.', 'Elbows do the job of the bamboo.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: khuỷu tay do cơ điều khiển, còn đòn tre tự bật lại nhờ đàn hồi.', 'The picture breaks at one point: muscles steer an elbow, but bamboo springs back by itself.'),
            { svg: figA2, alt: q('Tô canh sóng sánh.', 'A slopping bowl of soup.') }),
          {
            id: 'p11dg-a3', type: 'open', kind: 'explain',
            prompt: q('Thấy cô bán tàu hũ gánh hàng vào hẻm, bạn cười: “Thời nay ai còn gánh, sao không mua xe cho rồi.” Con nói gì?', 'Seeing a tofu seller carry her pole down an alley, a friend laughs: “Who still does that? Why not just buy a cart?” What do you say?'),
            figure: { svg: figA3, alt: q('Con hẻm nhỏ và cái thúng.', 'A narrow alley and a basket.') },
            points: [
              q('Hẻm hẹp, bờ ruộng, bậc thang: xe khó vào mà gánh vẫn đi được.', 'Narrow alleys, field banks, steps: a cart struggles where a pole can go.'),
              q('Đòn tre là thiết kế hay: nhẹ, rẻ, bớt cú dội lên vai.', 'The bamboo pole is clever design: light, cheap, gentle on the shoulder.'),
              q('Việc ấy vẫn nặng nhọc, nên mình tôn trọng và nhường đường.', 'It is still hard work, so we show respect and give way.')
            ],
            model: q('Con nói: “Bạn thử đẩy xe qua hẻm này coi, kẹt liền.” Cái đòn tre đó ông bà mình nghĩ ra hay lắm: nó cong theo từng bước nên vai đỡ bị dội. Mà cô vẫn phải đỡ đủ số ký, đi cả buổi. Mình đứng nép vô cho cô qua, rồi mua một chén tàu hũ đi.', 'I say, “Try pushing a cart down this alley; it would get stuck.” That bamboo pole is a clever old idea: it bends with every step, so the shoulder is jolted less. She still holds every kilo, all morning. Let us step aside for her, then buy a bowl of tofu.'),
            explain: q('Đồ cũ chưa chắc là đồ dở. Có khi nó đã được sửa qua hàng trăm năm.', 'Old does not mean poor. It may have been improved over hundreds of years.')
          }
        ],
        mission: q('Lấy một cây thước nhựa dẻo và một cây bút chì. Treo ở mỗi đầu thước một túi nhỏ đựng vài đồng xu, rồi đỡ giữa thước bằng ngón tay và nhún nhẹ. Làm lại với bút chì. Đoán trước: cái nào truyền cú nhún xuống túi gắt hơn?', 'Take a bendy plastic ruler and a pencil. Hang a tiny bag with a few coins from each end of the ruler, rest its middle on a finger and bob gently. Repeat with the pencil. Guess first: which passes the bob on more sharply?')
      },
      review: {
        cards: [
          { id: 'p11dg-r1', front: q('Đòn tre có làm hàng nhẹ ký không?', 'Does bamboo cut the kilos?'), back: q('Không, chỉ bớt cú dội.', 'No, it just softens jolts.') },
          { id: 'p11dg-r2', front: q('Hai thúng nặng khác nhau thì đặt vai đâu?', 'Unequal baskets: where does the shoulder go?'), back: q('Gần bên nặng hơn.', 'Nearer the heavier one.') },
          { id: 'p11dg-r3', front: q('Vì sao đòn tre giống lò xo?', 'Why is the pole like a spring?'), back: q('Nó cong rồi bật lại.', 'It bends and springs back.') },
          { id: 'p11dg-r4', front: q('Người gánh giỏi chỉnh cái gì?', 'What do skilled carriers adjust?'), back: q('Nhịp bước chân.', 'Their step rate.') },
          { id: 'p11dg-r5', front: q('Đồ nào cũng dùng ý này?', 'What else uses the idea?'), back: q('Giảm xóc xe máy.', 'A motorbike’s suspension.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
