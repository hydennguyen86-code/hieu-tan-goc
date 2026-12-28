/* Lesson: p12-electron-microscope — Kính hiển vi electron: bước sóng de Broglie, thấu kính từ (Vật lí 12, lượng tử, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-electron-microscope/zoom-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  function virus(x, y, r, c) { var s = '', i; for (i = 0; i < 8; i++) { var a = i * Math.PI / 4, X1 = x + Math.cos(a) * r, Y1 = y + Math.sin(a) * r, X2 = x + Math.cos(a) * (r + 7), Y2 = y + Math.sin(a) * (r + 7); s += path('M' + X1.toFixed(1) + ',' + Y1.toFixed(1) + ' L' + X2.toFixed(1) + ',' + Y2.toFixed(1), INK, 3); } return s + ball(x, y, r, c || GY); }
  function wave(x, y, n, w, h, c) { var d = 'M' + x + ',' + y, i; for (i = 0; i < n; i++) d += ' Q' + (x + i * w + w / 2) + ',' + (y + (i % 2 ? h : -h)) + ' ' + (x + (i + 1) * w) + ',' + y; return path(d, c, 4); }
  function coil(x, y) { return rect(x, y, 15, 18, OR, 3) + path('M' + (x + 4) + ',' + (y + 4) + ' L' + (x + 11) + ',' + (y + 14) + ' M' + (x + 11) + ',' + (y + 4) + ' L' + (x + 4) + ',' + (y + 14), INK, 2); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(virus(88, 64, 16) + sep(130) + big(265, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figLimit = centred(wave(58, 64, 3, 32, 34, YE) + ball(106, 64, 5, RD), 94);
  var figWave = centred(ball(72, 64, 9, BL) + arr(88, 104, 64) + wave(112, 64, 6, 9, 20, BL), 85);
  var figVolt = centred(wave(60, 46, 3, 28, 22, YE) + wave(60, 80, 12, 7, 16, BL), 98);

  /* learning part 2 */
  var figLens = centred(coil(60, 55) + coil(125, 55) + path('M84,36 Q88,64 100,90 M116,36 Q112,64 100,90', BL, 3.5), 100);
  var figVacuum = centred(rect(66, 36, 38, 56, '#fff', 4) + path('M85,42 V86 M79,79 L85,87 L91,79', BL, 3) + ball(126, 48, 5, GY) + ball(142, 68, 5, GY) + ball(124, 84, 5, GY), 94);
  var figCoat = centred('<path d="M60,88 Q74,50 94,56 Q116,60 126,88 Z" fill="#92400e" stroke="' + YE + '" stroke-width="7"/>', 107);

  /* learning part 3 */
  var figTwo = centred(rect(58, 60, 48, 8, '#fde68a', 1) + path('M70,38 V54 M94,38 V54 M70,74 V90 M94,74 V90', BL, 3.5) + path('M124,84 L138,66 L152,84 L166,66 L180,84', '#92400e', 5) + path('M152,38 V58 M146,52 L152,59 L158,52', BL, 3.5), 81);
  var figColour = centred(virus(82, 64, 13) + arr(108, 124, 64) + virus(150, 64, 13, '#fb7185'), 84);

  /* questions */
  var figC1 = card(ball(88, 62, 24, '#fff') + path('M88,62 L102,48', RD, 5) + path('M70,92 H106', INK, 4) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figC2 = card(rect(60, 40, 70, 50, '#bae6fd', 6) + '<path d="M78,64 Q92,52 106,64 Q92,76 78,64 Z" fill="#86efac" stroke="' + INK + '" stroke-width="3"/>' + path('M106,64 Q112,58 118,64', INK, 3) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figP1 = card(virus(84, 64, 16, '#fb7185') + sep(128) + big(264, 84, '?', RED, 54), 126);
  var figP2 = card(rect(60, 44, 56, 40, '#fde68a', 3) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figP3 = card(rect(100, 36, 34, 56, '#fef3c7', 2) + ball(74, 48, 8, '#fcd9b6') + path('M74,57 V76 M74,76 L66,92 M74,76 L82,92 M62,66 H86', INK, 4) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figP4 = card(rect(60, 38, 60, 54, '#fff', 3) + virus(90, 65, 11) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(wave(60, 64, 3, 24, 26, BL) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M66,50 H122 V72 Q94,96 66,72 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + path('M66,54 Q52,62 66,70 M122,54 Q136,62 122,70', INK, 3) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figA2 = card(path('M66,86 V72 H80 V58 H94 V72 H108 V86', INK, 5) + ball(76, 44, 9, OR) + ball(118, 52, 3, YE) + ball(128, 62, 3, YE) + ball(120, 72, 3, YE) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figA3 = card(rect(62, 38, 40, 54, INK, 5) + virus(82, 62, 7, '#fb7185') + path('M118,42 L142,66 M142,42 L118,66', RD, 5) + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figSummary = centred(wave(60, 46, 3, 28, 22, YE) + wave(60, 80, 12, 7, 16, BL), 98);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-electron-microscope',
    version: 1,
    minutes: 45,
    summary: q('Muốn thấy vật nhỏ thì sóng dùng để nhìn phải nhỏ hơn vật. Sóng electron ngắn hơn ánh sáng rất nhiều, nên thấy được virus.', 'To see something small, the wave you look with must be smaller. Electron waves are far shorter than light, so they reveal viruses.'),
    terms: [q('kính hiển vi electron', 'electron microscope'), q('bước sóng de Broglie', 'de Broglie wavelength'), q('độ phân giải', 'resolution'), q('thấu kính từ', 'magnetic lens')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'namkuner', verified: '2026-12-27', title: q('Kính hiển vi điện tử hoạt động như thế nào?', 'How does an electron microscope work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=czoRq_RMS5g' },
      { kind: 'video', lang: 'en', source: 'Branch Education', verified: '2026-12-27', title: q('Kính hiển vi electron: chụp ảnh nguyên tử (tiếng Anh)', 'How do electron microscopes work?'), url: 'https://www.youtube.com/watch?v=9DnnxvS6BBQ' }
    ],
    steps: {
      hook: {
        scenario: q('Hình virus cúm trong sách rõ từng cái gai, nhưng ảnh gốc không có màu nào. Kính tốt nhất ở trường thì chẳng thấy gì.', 'The book’s flu virus shows each spike, though the original has no colour. The best school microscope shows nothing at all.'),
        prompt: q('Vì sao kính ở trường chịu thua?', 'Why does the school microscope fail?'),
        figure: { svg: figHook, alt: q('Con virus màu xám.', 'A grey virus.') },
        options: [
          { text: q('Đèn của kính chưa đủ sáng', 'Its lamp is not bright enough') },
          { text: q('Kính phóng to chưa đủ', 'It does not enlarge enough') },
          { text: q('Sóng ánh sáng to hơn con virus', 'Light waves are bigger than the virus') }
        ],
        answer: 2,
        reveal: q('Phóng to thêm chỉ được một vệt mờ to hơn. Sóng ánh sáng dài gấp mấy lần con virus nên trùm qua nó, không ghi được chi tiết. Phải đổi sang thứ có sóng ngắn hơn hẳn. Thứ đó là electron.', 'Enlarging more just gives a bigger blur. A wave of light is several times longer than the virus, so it washes over and carries no detail. We must switch to something with a far shorter wave: the electron.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-electron-microscope/zoom-lab',
        tasks: [
          { id: 'p12el-t1', auto: true, text: q('Mở Nhỏ cỡ nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How small. Get 4 cases right on the first guess.') },
          { id: 'p12el-t2', auto: true, text: q('Mở Quét hay xuyên. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Scan or shoot through. Get 4 cases right on the first guess.') },
          { id: 'p12el-t3', auto: false, text: q('Tìm trong sách hoặc trên báo ba tấm ảnh phóng to. Ảnh nào chụp bằng ánh sáng, ảnh nào bằng electron? Dấu hiệu nào cho con biết? Kể rồi đánh dấu.', 'Find three enlarged pictures in books or news. Which used light and which used electrons? What clue tells you? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Sóng ngắn mới thấy vật nhỏ', 'Short waves for small things'), items: [
              { svg: figLimit, alt: q('Sóng ánh sáng to hơn vật.', 'A light wave bigger than the thing.'), text: q('**Ánh sáng** nhìn thấy có bước sóng **400 tới 700 nm**. Kính thường không tách nổi hai điểm gần hơn khoảng **200 nm**.', 'Visible **light** has waves of **400 to 700 nm**. Ordinary microscopes cannot split points closer than about **200 nm**.') },
              { svg: figWave, alt: q('Electron chạy kèm theo sóng.', 'A moving electron with its wave.'), text: q('**Electron** cũng có sóng: **λ = h / (m·v)**. Khối lượng hay **vận tốc** càng lớn, sóng càng **ngắn**.', 'An **electron** has a wave too: **λ = h / (m·v)**. The bigger the mass or the **speed**, the **shorter** the wave.') },
              { svg: figVolt, alt: q('Sóng vàng dài, sóng xanh ngắn.', 'A long yellow wave, a short blue one.'), text: q('Qua điện áp **100 kV**, sóng electron **ngắn hơn ánh sáng** hơn **một trăm ngàn lần**.', 'After **100 kV**, an electron’s wave is over **a hundred thousand times shorter** than light’s.') }
          ] },
          { type: 'check', question: mc('p12el-c1', 'predict',
            q('Trên máy có núm chỉnh điện áp. Muốn hình có thể nét hơn nữa thì vặn thế nào, vì sao?', 'The machine has a voltage knob. To make sharper pictures possible, which way do you turn it, and why?'),
            [
              [q('Vặn xuống cho đỡ nóng', 'Down, to keep it cool'), q('Nguội hơn thì sóng dài ra hay ngắn lại?', 'Does cooler make the wave longer or shorter?')],
              [q('Vặn lên, electron chạy nhanh hơn nên sóng ngắn lại', 'Up: faster electrons have shorter waves'), q('Quá mạnh thì lại làm hỏng mẫu, nên phải chọn vừa.', 'Too strong damages the sample, so choose with care.'), true],
              [q('Vặn đâu cũng như nhau', 'It makes no difference'), q('Vận tốc có mặt trong công thức bước sóng không?', 'Is speed in the formula for the wavelength?')],
              [q('Vặn lên, vì điện áp cao làm cái bóng đèn trong máy sáng hơn nên mình nhìn vào mẫu rõ hơn hẳn', 'Up, since a high voltage makes the lamp in the machine brighter and the sample is easier to look at'), q('Trong máy này có dùng ánh sáng để nhìn mẫu không?', 'Does this machine use light to view the sample?')]
            ],
            q('Sóng ngắn là điều kiện cần. Ngoài đời, độ nét còn bị cuộn từ và rung động giữ lại.', 'A short wave is needed but not enough. In practice the magnetic coils and vibrations also limit sharpness.'),
            { svg: figC1, alt: q('Núm chỉnh điện áp.', 'A voltage knob.') }) },
          { type: 'chain', title: q('Bên trong cỗ máy', 'Inside the machine'), items: [
              { svg: figLens, alt: q('Hai cuộn dây gom tia.', 'Two coils gather a beam.'), text: q('Thuỷ tinh chặn mất electron. Máy dùng **cuộn dây có từ trường** để **bẻ và gom** tia, gọi là **thấu kính từ**.', 'Glass would stop electrons. The machine uses **magnetic coils** to **bend and gather** the beam: **magnetic lenses**.') },
              { svg: figVacuum, alt: q('Ống không có không khí.', 'A tube without air.'), text: q('Trong ống phải là **chân không**. Có không khí thì electron **va vào phân tử khí** và văng lung tung.', 'The tube must hold a **vacuum**. With air inside, electrons would **hit gas molecules** and scatter.') },
              { svg: figCoat, alt: q('Mẫu được phủ lớp vàng.', 'A sample with a gold coat.'), text: q('Mẫu không dẫn điện thì electron **ứ lại** làm hình loá. Người ta phủ lớp **vàng cực mỏng** cho điện **thoát đi**.', 'On a sample that does not conduct, electrons **pile up** and glare. A **very thin gold** coat lets the charge **drain away**.') }
          ] },
          { type: 'check', question: mc('p12el-c2', 'explain',
            q('Muốn quay phim con trùng giày đang bơi trong giọt nước bằng kính electron loại thường. Được không?', 'You want to film a paramecium swimming in a drop, using an ordinary electron microscope. Will it work?'),
            [
              [q('Được, càng rõ', 'Yes, and sharper'), q('Trong ống máy có không khí không?', 'Is there air in the tube?')],
              [q('Không, vì con trùng quá to', 'No, it is too big'), q('Máy này chụp cả con kiến được không?', 'Does this machine picture whole ants?')],
              [q('Không, trong chân không nước bay hết và con vật chết khô', 'No: in the vacuum the water boils off and the creature dries out and dies'), q('Mẫu sống thường phải làm khô hoặc đông lạnh trước.', 'Living samples are usually dried or frozen first.'), true],
              [q('Được, miễn là tắt hết đèn trong phòng để cho con trùng đừng sợ ánh sáng mà bơi trốn ra chỗ khác', 'Yes, as long as all the lamps are off, so that it is not scared by the light and swims off to hide'), q('Nó cần nước hay cần bóng tối để sống?', 'Does it need water or darkness to live?')]
            ],
            q('Ngày nay có buồng đặc biệt giữ được chút nước. Nhưng muốn xem vật sống bơi thì kính ánh sáng vẫn tiện nhất.', 'Special chambers can now hold a little water. Still, to watch living things swim, a light microscope is handiest.'),
            { svg: figC2, alt: q('Trùng giày trong giọt nước.', 'A paramecium in water.') }) },
          { type: 'chain', title: q('Hai kiểu, và chuyện màu sắc', 'Two kinds, and the matter of colour'), items: [
              { svg: figTwo, alt: q('Xuyên qua lát mỏng, và quét bề mặt.', 'Through a slice, and over a surface.'), text: q('**TEM** bắn **xuyên qua** lát mỏng, thấy bên trong. **SEM** **quét** trên bề mặt, thấy chỗ lồi lõm.', 'A **TEM** shoots **through** a thin slice and shows the inside. An **SEM** **scans** the surface and shows its relief.') },
              { svg: figColour, alt: q('Ảnh xám được tô màu.', 'A grey picture gets colour.'), text: q('Electron **không mang màu**, máy chỉ ghi **đậm nhạt**. Màu trong sách là do người ta **tô thêm**.', 'Electrons **carry no colour**; the machine records just **light and dark**. Colours in books are **added later**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói sóng ngắn thì thấy rõ. Thật ra thấu kính từ chưa hoàn hảo, nên máy chỉ đạt cỡ một nguyên tử, xa mức sóng cho phép.', 'We say short waves give detail. Magnetic lenses are imperfect, so machines reach about one atom, far above the wave’s own limit.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: vật này nhỏ hơn hay lớn hơn sóng mình dùng để nhìn?', 'Ask: is this thing smaller or larger than the wave I look with?') },
        keyPoints: [
          { svg: figVolt, alt: q('Hai loại sóng.', 'Two waves.'), text: q('Sóng càng ngắn, thấy được vật càng nhỏ.', 'The shorter the wave, the smaller the detail.') },
          { svg: figLens, alt: q('Cuộn từ.', 'Magnetic coils.'), text: q('Electron được gom lại bằng từ trường.', 'Electrons are gathered by magnetic fields.') },
          { svg: figColour, alt: q('Ảnh tô màu.', 'A coloured picture.'), text: q('Ảnh electron gốc chỉ có đậm và nhạt.', 'An original electron picture is just light and dark.') }
        ],
        links: [
          { lesson: 'p12-quantum', note: q('Con đã biết electron vừa là hạt vừa là sóng. Đây là chỗ người ta dùng sóng ấy để nhìn.', 'You know electrons are both particle and wave. Here people put that wave to work for seeing.') },
          { lesson: 'p12-magnetic-force', note: q('Con đã biết từ trường làm điện tích bay bị bẻ cong. Thấu kính từ dựa đúng vào lực ấy.', 'You know a magnetic field bends a moving charge. Magnetic lenses rest on that very force.') }
        ]
      },
      practice: {
        questions: [
          mc('p12el-p1', 'find-error',
            q('Báo đăng ảnh virus đỏ hồng, gai xanh. Bạn nói: “Vậy virus này màu đỏ.” Nhầm ở đâu?', 'A newspaper shows a pink-red virus with blue spikes. A friend says, “So this virus is red.” Where is the slip?'),
            [
              [q('Virus thật ra màu xanh lá cây, nhưng lúc in báo thì người thợ đã pha nhầm mực của trang kế bên', 'The virus is really green, but the printers mixed in ink from the next page of the paper by mistake'), q('Báo khác in cùng ảnh ấy có màu gì?', 'What colour is it in other papers?')],
              [q('Không nhầm', 'There is no slip'), q('Ánh sáng đỏ có dội lại từ vật nhỏ vậy không?', 'Does red light bounce off so small a thing?')],
              [q('Virus màu trắng', 'It is white'), q('Trắng cũng là một màu của ánh sáng.', 'White is a colour of light too.')],
              [q('Ảnh gốc chỉ có đậm nhạt; màu do người ta tô thêm cho dễ nhìn', 'The original has just light and dark; colour was added to help the eye'), q('Virus nhỏ hơn cả sóng ánh sáng.', 'A virus is smaller than a wave of light.'), true]
            ],
            q('Tạp chí khoa học thường ghi chú “màu nhân tạo” dưới ảnh. Nhớ tìm dòng chữ nhỏ ấy.', 'Science magazines often note “false colour” under the picture. Look for that small print.'),
            { svg: figP1, alt: q('Virus tô màu.', 'A coloured virus.') }),
          mc('p12el-p2', 'what-if',
            q('Để chụp kiểu xuyên qua, mẫu phải cắt rất mỏng. Nếu lỡ cắt dày gấp một ngàn lần thì hình ra sao?', 'For the shoot-through kind the sample is cut very thin. If it is cut a thousand times too thick, what shows?'),
            [
              [q('Nét hơn hẳn', 'A sharper picture'), q('Tờ giấy và cuốn sách, thứ nào đèn pin rọi qua được?', 'Which lets a torch through, a sheet or a book?')],
              [q('Có màu', 'A coloured picture'), q('Dày hơn thì electron có sinh ra màu không?', 'Do electrons gain colour from thickness?')],
              [q('Tối đen, vì electron kẹt lại bên trong, không ra được phía sau', 'Black, as the electrons get stuck inside and never come out behind'), q('Electron va vào nguyên tử nên đi không được xa.', 'Electrons hit atoms, so they do not get far.'), true],
              [q('Y như cũ, vì electron nhỏ tới mức đi xuyên được qua mọi thứ, kể cả bức tường bê tông dày cả mét', 'Just the same, since electrons are so small that they pass through anything, even a metre of concrete'), q('Vậy vì sao vỏ nhựa chặn được dòng điện?', 'Then why does a plastic coating stop a current?')]
            ],
            q('Vì vậy người ta dùng dao kim cương cắt lát mỏng cỡ một phần ngàn bề dày sợi tóc.', 'That is why a diamond knife cuts slices about a thousandth of a hair’s width.'),
            { svg: figP2, alt: q('Miếng mẫu quá dày.', 'A sample far too thick.') }),
          mc('p12el-p3', 'explain',
            q('Mọi vật chuyển động đều có sóng đi kèm. Sao con bước qua cửa mà không bị toả ra hai bên như sóng qua khe?', 'Every moving thing has a wave. So why do you not spread out like a wave through a gap when you walk through a door?'),
            [
              [q('Vì con đi chậm quá', 'You walk too slowly'), q('Theo công thức, chậm thì sóng dài hay ngắn?', 'By the formula, does slow mean long or short?')],
              [q('Con nặng quá nên sóng nhỏ tới mức không khe nào hẹp cho vừa', 'You are so heavy that the wave is too tiny for any gap to match'), q('Muốn toả ra thì khe phải cỡ bước sóng.', 'To spread, a gap must be about one wavelength.'), true],
              [q('Vì người không có sóng', 'People have no wave'), q('Đề vừa nói gì về mọi vật?', 'What did the question say of every thing?')],
              [q('Vì cánh cửa làm bằng gỗ, mà gỗ thì hút hết sóng của người vào trong nên không còn gì để toả ra', 'Because the door is made of wood, and wood soaks up the whole wave of a person so none is left to spread'), q('Đi qua cửa sắt thì có toả ra không?', 'Would you spread through a steel door?')]
            ],
            q('Bước sóng của một người đang đi nhỏ hơn hạt nhân nguyên tử tới hàng tỉ tỉ lần. Coi như không có.', 'The wavelength of a walking person is smaller than an atomic nucleus by a factor of billions of billions. It might as well not exist.'),
            { svg: figP3, alt: q('Người bước qua cửa.', 'A person at a doorway.') }),
          {
            id: 'p12el-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ảnh được phóng to 40 000 lần. Trên ảnh, con virus rộng 6 mm. Ngoài đời nó rộng bao nhiêu nm? (1 mm = 1 000 000 nm)', 'A picture is enlarged 40 000 times. On it a virus is 6 mm wide. How many nm is it in real life? (1 mm = 1 000 000 nm)'),
            figure: { svg: figP4, alt: q('Ảnh chụp con virus.', 'A picture of a virus.') },
            answer: 150, tolerance: 0, unit: q('nm', 'nm'),
            commonErrors: [
              { value: 240000, feedback: q('Con nhân. Vật thật phải nhỏ hơn ảnh.', 'You multiplied. The real thing must be smaller.') },
              { value: 6000000, feedback: q('Con đổi đơn vị rồi mà quên chia cho độ phóng to.', 'You changed units but forgot the enlargement.') }
            ],
            wrongFeedback: q('Đổi 6 mm ra nm trước.', 'Turn 6 mm into nm first.'),
            hint: q('Rồi chia cho 40 000.', 'Then divide by 40 000.'),
            explain: q('Ảnh khoa học thường không ghi độ phóng to mà vẽ một vạch thước ở góc. Vạch ấy vẫn đúng khi ảnh bị kéo to, thu nhỏ.', 'Science pictures often give a scale bar in the corner, not an enlargement. The bar stays right when the picture is resized.')
          },
          {
            id: 'p12el-p5', type: 'order', kind: 'predict',
            prompt: q('Đường đi của electron trong máy: xếp thứ tự.', 'An electron’s path through the machine: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Dây nóng nhả electron ra', 'A hot wire lets electrons go') },
              { text: q('Điện áp cao kéo chúng chạy nhanh', 'A high voltage speeds them up') },
              { text: q('Cuộn từ gom chùm tia lại', 'Magnetic coils gather the beam') },
              { text: q('Tia gặp mẫu, bộ thu ghi thành hình', 'The beam meets the sample; a detector records it') }
            ],
            wrongFeedback: q('Phải chạy nhanh rồi mới gom lại.', 'They speed up before being gathered.'),
            hint: q('Nhả, tăng tốc, gom, ghi.', 'Release, speed up, gather, record.'),
            explain: q('Bốn khâu này gần giống máy chiếu: nguồn, thấu kính, phim, màn. Chỉ có điều nguồn sáng ở đây là electron.', 'The four steps resemble a projector: source, lens, film, screen. Here the source gives electrons in place of light.')
          },
          mc('p12el-p6', 'compute',
            q('Bước sóng electron giảm 2 lần khi điện áp tăng 4 lần. Ở 25 kV nó là 8 pm. Lên 100 kV thì còn khoảng bao nhiêu?', 'An electron’s wavelength gets 2 times shorter when the voltage goes up 4 times. At 25 kV it is 8 pm. About how much is it at 100 kV?'),
            [
              [q('4 pm', '4 pm'), q('100 : 25 = 4 lần, nên sóng giảm một nửa.', '100 ÷ 25 = 4 times, so the wave halves.'), true],
              [q('2 pm', '2 pm'), q('Con giảm 4 lần. Đọc lại câu đầu.', 'You cut it by 4. Read the first sentence again.')],
              [q('16 pm', '16 pm'), q('Con cho nó dài ra. Nhanh hơn thì sóng thế nào?', 'You made it longer. What does faster do?')],
              [q('32 pm', '32 pm'), q('Con nhân với 4.', 'You multiplied by 4.')]
            ],
            q('Đo kĩ thì còn 3,7 pm: electron chạy nhanh quá nửa vận tốc ánh sáng nên phải thêm chút hiệu chỉnh của Einstein.', 'Measured carefully it is 3.7 pm: the electron goes at over half the speed of light, so Einstein’s correction is needed.'),
            { svg: figP6, alt: q('Sóng electron.', 'An electron wave.') })
        ]
      },
      apply: {
        intro: q('Khẩu trang “nano”, bức tượng trong bóng tối, và một bài đăng trên mạng.', 'A “nano” mask, a statue in the dark, and a post online.'),
        questions: [
          mc('p12el-a1', 'real-world',
            q('Quảng cáo “khẩu trang nano” in ảnh kính electron rất đẹp, giá gấp mười loại thường. Con hỏi người bán điều gì?', 'An ad for a “nano mask” shows a lovely electron-microscope picture. It costs ten times the usual. What do you ask the seller?'),
            [
              [q('Xin xem kết quả đo lọc bụi theo tiêu chuẩn nào', 'Ask for its filter test result and the standard used'), q('Ảnh đẹp không cho biết lọc được bao nhiêu phần trăm.', 'A lovely picture does not say what share it filters.'), true],
              [q('Không cần hỏi, vì đã chụp được bằng cái máy đắt tiền như vậy thì chắc chắn hàng phải là hàng tốt', 'No need to ask: anything pictured with such an expensive machine must surely be a product of high quality'), q('Chụp một miếng giẻ bằng máy ấy có ra hình đẹp không?', 'Would a rag also look lovely in that machine?')],
              [q('Hỏi có màu hồng không', 'Ask if it comes in pink'), q('Màu có liên quan tới việc lọc không?', 'Does colour affect filtering?')],
              [q('Hỏi ảnh phóng mấy lần', 'Ask how much it is enlarged'), q('Biết con số ấy thì có biết nó lọc tốt không?', 'Would that number tell you how well it filters?')]
            ],
            q('Khẩu trang tốt phải ghi tiêu chuẩn, và phải ôm kín mặt. Hở hai bên thì sợi mịn cỡ nào cũng uổng.', 'A good mask states its standard and must seal to the face. With gaps at the sides, the finest fibres are wasted.'),
            { svg: figA1, alt: q('Cái khẩu trang.', 'A face mask.') }),
          mc('p12el-a2', 'connect',
            q('Đoán hình bức tượng nhỏ trong bóng tối: ném quả bóng rổ vào thì chẳng biết gì, rắc cát lên thì cát đọng rõ từng nếp. Giống điều gì trong bài?', 'You must guess the shape of a small statue in the dark. Bouncing a basketball off it tells nothing; sprinkled sand settles into every fold. What in the lesson is this like?'),
            [
              [q('Phủ vàng lên mẫu', 'Coating a sample with gold'), q('Cát ở đây dùng để dẫn điện, hay để dò hình?', 'Is the sand here to conduct, or to feel the shape?')],
              [q('Hút không khí khỏi ống', 'Pumping air out of the tube'), q('Bóng tối ở đây có phải chân không không?', 'Is this darkness a vacuum?')],
              [q('Tô màu cho ảnh virus', 'Colouring a virus picture'), q('Trò này cho biết màu hay cho biết dáng?', 'Does this game show colour or shape?')],
              [q('Dò bằng sóng dài thì trùm qua hết, sóng ngắn mới bắt được chi tiết', 'Probing with long waves glosses over it all; short ones catch the detail'), q('Bóng rổ là ánh sáng, cát là electron.', 'The basketball is light, the sand is electrons.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hạt cát nhỏ vì thân nó nhỏ. Còn electron dò được chi tiết là nhờ bước sóng ngắn.', 'The picture breaks at one point: sand is fine because its grains are small. Electrons show detail because their wave is short.'),
            { svg: figA2, alt: q('Bức tượng, quả bóng và cát.', 'A statue, a ball and sand.') }),
          {
            id: 'p12el-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn gửi một bài trên mạng: “Ảnh virus toàn là tô màu, vậy ảnh là giả, virus không có thật.” Con trả lời sao?', 'A friend shares a post: “Virus pictures are all coloured in, so they are fake and viruses are not real.” How do you answer?'),
            figure: { svg: figA3, alt: q('Điện thoại có ảnh virus.', 'A phone with a virus picture.') },
            points: [
              q('Công nhận phần đúng: màu trong ảnh là tô thêm.', 'Grant what is true: the colours were added.'),
              q('Nói rõ: hình dáng là do máy ghi thật, ảnh gốc đen trắng.', 'Be clear: the shape was truly recorded; the original is grey.'),
              q('Đưa bằng chứng khác: nhiều phòng thí nghiệm chụp ra giống nhau, đọc được gene của nó.', 'Give other evidence: many labs get the same picture and can read its genes.')
            ],
            model: q('Bạn nói đúng một nửa đó: màu là người ta tô cho dễ nhìn. Nhưng hình thì thật, máy ghi lại đậm nhạt chứ không ai vẽ. Phòng thí nghiệm ở nhiều nước chụp ra giống nhau, rồi còn đọc được từng chữ trong gene của virus nữa. Mình gửi bạn ảnh gốc đen trắng nha.', 'You are half right: the colours are painted in to help the eye. But the shape is real. The machine records light and dark; nobody draws it. Labs in many countries get the same picture, and they can read the virus’s genes letter by letter. I will send you the grey original.'),
            explain: q('Cách trả lời này hay hơn cãi nhau: nhận phần đúng trước, rồi mới chỉ ra chỗ nhảy cóc.', 'This beats arguing: accept the true part first, then point to the leap that does not follow.')
          }
        ],
        mission: q('Nhờ người nhà giấu một món đồ nhỏ dưới khăn dày. Con dò bằng cả nắm tay, vẽ lại hình. Rồi dò bằng một ngón tay, vẽ lại. Rồi bằng đầu bút chì. Hình nào giống nhất? Vì sao?', 'Have someone hide a small object under a thick cloth. Feel it with your whole fist and draw it. Then with one finger, then with a pencil tip. Which drawing is closest? Why?')
      },
      review: {
        cards: [
          { id: 'p12el-r1', front: q('Vì sao kính ánh sáng không thấy virus?', 'Why does a light microscope miss viruses?'), back: q('Sóng ánh sáng dài hơn con virus.', 'Light waves are longer than a virus.') },
          { id: 'p12el-r2', front: q('Electron chạy nhanh hơn thì sóng ra sao?', 'What happens to the wave of a faster electron?'), back: q('Ngắn lại.', 'It gets shorter.') },
          { id: 'p12el-r3', front: q('Thấu kính trong máy làm bằng gì?', 'What are its lenses made of?'), back: q('Cuộn dây có từ trường.', 'Coils with a magnetic field.') },
          { id: 'p12el-r4', front: q('Vì sao trong ống phải là chân không?', 'Why must the tube hold a vacuum?'), back: q('Để electron không va vào phân tử khí.', 'So electrons do not hit gas molecules.') },
          { id: 'p12el-r5', front: q('Màu trong ảnh virus từ đâu ra?', 'Where do the colours in virus pictures come from?'), back: q('Người ta tô thêm.', 'People add them.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
