/* Lesson: p11-doppler — Hiệu ứng Doppler (Vật lí 11). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-doppler/siren-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', WV = '#60a5fa';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ringo(x, y, r, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + (c || WV) + '" stroke-width="' + (w || 3) + '"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function back(x1, x2, y, c) { return path('M' + x2 + ',' + y + ' H' + x1 + ' M' + (x1 + 8) + ',' + (y - 7) + ' L' + x1 + ',' + y + ' L' + (x1 + 8) + ',' + (y + 7), c, 4); }
  function man(x, y) { return ball(x, y, 9, '#fcd9b6') + path('M' + x + ',' + (y + 11) + ' V' + (y + 30) + ' M' + x + ',' + (y + 30) + ' L' + (x - 7) + ',' + (y + 44) + ' M' + x + ',' + (y + 30) + ' L' + (x + 7) + ',' + (y + 44), INK, 4); }
  function car(x, y) { return rect(x, y, 40, 22, '#fff', 4) + ball(x + 10, y + 25, 5, '#334155') + ball(x + 30, y + 25, 5, '#334155') + rect(x + 15, y - 8, 10, 7, RD, 2); }
  function wave(x1, step, n, y, h) { var s = 'M' + x1 + ',' + y, i; for (i = 0; i < n; i += 1) s += ' Q' + (x1 + step * i + step / 2) + ',' + (y + (i % 2 ? h : -h)) + ' ' + (x1 + step * (i + 1)) + ',' + y; return s; }
  function jet(x, y) { return '<path d="M' + (x + 14) + ',' + y + ' L' + (x - 12) + ',' + (y - 9) + ' V' + (y + 9) + ' Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(car(50, 60) + arr(100, 128, 72, RD) + sep(144) + man(166, 42) + sep(190) + car(206, 60) + arr(254, 280, 72, RD) + sep(294) + big(344, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figBunch = centred(ringo(86, 64, 11) + ringo(82, 64, 21) + ringo(78, 64, 31) + ball(90, 64, 6, RD) + arr(124, 150, 64, RD), 101);
  var figPitch = card(path(wave(50, 7, 10, 64, 34), BL, 4) + big(148, 76, 'f↑', GN, 30) + sep(178) + path(wave(192, 20, 4, 64, 34), ORANGE, 4) + big(302, 76, 'f↓', ORANGE, 30), 126);
  var figMe = centred(ball(66, 64, 10, RD) + ringo(66, 64, 19) + ringo(66, 64, 29) + man(130, 42) + sep(152) + back(166, 194, 64, BL), 84);

  /* learning part 2 */
  var figMach = centred(ringo(100, 64, 10) + ringo(90, 64, 20) + ringo(80, 64, 30) + ball(110, 64, 6, RD) + sep(134) + big(196, 76, 'M = 1', RED, 34), 56);
  var figCone = centred(ringo(120, 64, 8) + ringo(96, 64, 18) + ringo(74, 64, 27) + path('M66,28 L144,64 L66,100', RD, 4) + jet(140, 64), 100);
  var figLight = centred(ball(72, 64, 18, '#60a5fa') + arr(96, 122, 64, INK) + sep(138) + ball(196, 64, 18, '#f87171') + back(150, 172, 64, INK), 66);

  /* using it */
  var figBlood = centred(rect(50, 30, 26, 16, '#94a3b8') + path('M54,52 V60 M63,52 V60 M72,52 V60', BL, 3) + rect(46, 66, 90, 30, '#fecaca', 6) + ball(64, 81, 6, RD) + ball(86, 81, 6, RD) + arr(100, 126, 81, INK), 109);
  var figRadar = centred(rect(48, 46, 22, 34, '#94a3b8', 3) + path('M59,84 V100', INK, 4) + path('M80,46 Q90,62 80,78 M92,40 Q106,62 92,84', BL, 4) + car(122, 58) + sep(178) + ball(206, 64, 18, '#fff') + path('M206,64 L216,53', RD, 4), 64);

  /* questions */
  var figC1 = card(ringo(90, 64, 36, '#94a3b8') + ball(90, 64, 9, '#fcd9b6') + rect(78, 21, 24, 14, '#fff', 3) + sep(144) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(jet(94, 36) + man(62, 60) + sep(116) + path('M130,64 Q150,42 170,64 Q150,86 130,64 Z', INK, 4) + ball(150, 64, 6, INK) + sep(184) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(car(50, 60) + arr(100, 124, 72, RD) + man(148, 42) + sep(172) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(ball(76, 64, 12, RD) + ringo(76, 64, 24) + ringo(76, 64, 34) + sep(122) + path('M160,30 L142,66 H158 L148,100 L178,56 H160 L172,30 Z', ORANGE, 4) + sep(194) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M50,54 Q66,36 80,54 Q94,36 110,54 Q98,56 96,68 Q88,62 80,74 Q72,62 64,68 Q62,56 50,54 Z" fill="#64748b" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M122,48 Q130,60 122,72 M134,42 Q146,60 134,78', BL, 4) + sep(158) + ball(182, 64, 6, INK) + path('M178,56 L168,44 M186,56 L196,44', '#94a3b8', 4) + sep(210) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(car(50, 60) + arr(100, 124, 72, RD) + sep(140) + big(178, 76, 'Hz', BL, 32) + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(jet(66, 64) + arr(90, 122, 64, RD) + sep(138) + ball(164, 64, 17, '#fff') + path('M164,53 V64 H172', INK, 4) + sep(194) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(ball(72, 40, 12, '#fcd9b6') + path('M72,54 V98 M72,66 L98,76', INK, 5) + rect(100, 70, 16, 12, '#94a3b8') + sep(130) + rect(146, 36, 54, 42, '#1e293b', 4) + path('M152,62 L162,62 L168,46 L176,72 L182,62 H194', '#4ade80', 3) + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(man(66, 42) + arr(82, 104, 86, RD) + ball(96, 54, 6, ORANGE) + ball(114, 54, 6, ORANGE) + ball(132, 54, 6, ORANGE) + man(158, 42) + sep(180) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(path('M52,96 H150', '#94a3b8', 5) + rect(60, 72, 20, 22, '#fde68a') + rect(92, 72, 20, 22, '#fde68a') + rect(124, 72, 20, 22, '#fde68a') + jet(100, 42) + sep(166) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ringo(86, 64, 11) + ringo(82, 64, 21) + ringo(78, 64, 31) + ball(90, 64, 6, RD) + arr(124, 150, 64, RD) + sep(166) + tick(200, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-doppler',
    version: 1,
    minutes: 45,
    summary: q('Nguồn và tai lại gần nhau thì nghe cao hơn, xa nhau thì trầm hơn. Nguồn nhanh hơn âm thì kéo theo nón sóng, gây tiếng nổ.', 'Source and ear closing in: higher pitch. Moving apart: lower. A source faster than sound drags a cone of waves that booms.'),
    terms: [q('hiệu ứng Doppler', 'Doppler effect'), q('tần số', 'frequency'), q('siêu âm', 'ultrasound'), q('tiếng nổ siêu âm', 'sonic boom')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học 1 biết 10', verified: '2026-12-27', title: q('Vật lí 11: Hiệu ứng Doppler', 'Grade 11 physics: the Doppler effect (Vietnamese)'), url: 'https://www.youtube.com/watch?v=PRBtMEP4xto' },
      { kind: 'video', lang: 'en', source: 'ScienceClic English', verified: '2026-12-27', title: q('Hiệu ứng Doppler bằng hình (tiếng Anh)', 'The Doppler effect explained visually'), url: 'https://www.youtube.com/watch?v=Ur3F-JLdq_Q' }
    ],
    steps: {
      hook: {
        scenario: q('Xe cứu thương hú còi lao tới, giọng cao chói. Vừa lướt qua chỗ con, giọng nó tụt xuống nghe ồ ồ. Người ngồi trong xe lại nói: “Còi vẫn kêu một giọng mà!”', 'An ambulance races up, its siren high and sharp. The moment it passes you the pitch drops to a low drone. Yet the people inside say: “It never changed!”'),
        prompt: q('Vì sao giọng còi tụt xuống?', 'Why does the pitch drop?'),
        figure: { svg: figHook, alt: q('Xe chạy tới người, rồi chạy xa ra.', 'A car coming to a person, then leaving.') },
        options: [
          { text: q('Tài xế vặn còi trầm xuống', 'The driver turned it down') },
          { text: q('Sóng phía sau xe bị kéo thưa', 'Waves behind it are stretched') },
          { text: q('Gió thổi bớt tiếng đi', 'Wind blew some of it away') }
        ],
        answer: 2,
        reveal: q('Còi vẫn rung đều như cũ. Nhưng xe chạy theo sóng của chính nó: phía trước, các đỉnh sóng dồn sát, tới tai con dày hơn nên nghe cao. Phía sau, các đỉnh bị kéo xa nhau, tới thưa hơn nên nghe trầm. Xe lướt qua là con chuyển từ phía trước sang phía sau.', 'The siren shakes as steadily as ever. But the car chases its own waves: in front, crests crowd together and reach you more often, so it sounds high. Behind, they are stretched and arrive less often, so it sounds low. As it passes, you go from front to back.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-doppler/siren-lab',
        tasks: [
          { id: 'p11dp-t1', auto: true, text: q('Mở Nghe cao hay trầm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Higher or lower. Get 4 cases right on the first guess.') },
          { id: 'p11dp-t2', auto: true, text: q('Mở Ai chạy nhanh hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who wins the race. Get 4 cases right on the first guess.') },
          { id: 'p11dp-t3', auto: false, text: q('Đứng trong sân hay trên lề, cùng người lớn, nghe xe máy chạy ngang. Giọng máy đổi lúc nào? Làm xong thì đánh dấu.', 'From a yard or pavement, with an adult, listen to motorbikes go by. When does the note change? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vòng sóng dồn và thưa', 'Rings bunched and stretched'), items: [
              { svg: figBunch, alt: q('Các vòng sóng dồn về phía xe chạy tới.', 'Rings crowd on the side it moves toward.'), text: q('Nguồn vừa phát vừa chạy, nên tâm mỗi vòng sóng **nhích theo**. Phía trước **dày**, phía sau **thưa**.', 'A moving source shifts the centre of **each new ring**. Rings are **crowded** ahead and **spread** behind.') },
              { svg: figPitch, alt: q('Sóng dày nghe cao, sóng thưa nghe trầm.', 'Crowded waves sound high, spread ones low.'), text: q('Bước sóng **ngắn** thì mỗi giây nhiều đỉnh tới tai: tần số **cao**. Đó là **hiệu ứng Doppler**.', '**Shorter** waves bring more crests a second: a **higher** frequency. That is the **Doppler effect**.') },
              { svg: figMe, alt: q('Người đi về phía nguồn âm.', 'A person moving toward the source.'), text: q('Nguồn đứng yên, **tai** đi tới cũng nghe **cao hơn**: tai đi đón sóng.', 'With the source still, a moving **ear** also hears **higher**: it goes to meet the waves.') }
          ] },
          { type: 'check', question: mc('p11dp-c1', 'explain',
            q('Xe cứu thương hú còi, chạy vòng tròn đều quanh con. Con đứng đúng tâm. Con nghe giọng còi thế nào?', 'An ambulance sounds its siren while driving a steady circle around you. You stand right at the centre. How does the siren sound?'),
            [
              [q('Cao vút, vì xe đang chạy rất nhanh', 'Very high, because it is driving so fast'), q('Xe nhanh, nhưng nó có tới gần con hơn không?', 'It is fast, but does it get nearer to you?')],
              [q('Không đổi giọng, vì xe luôn cách con một quãng như nhau', 'No change, as it is always equally far from you'), q('Chạy nhanh mấy mà không gần, không xa thì giọng vẫn vậy.', 'However fast, with no closing or parting the pitch stays.'), true],
              [q('Lên xuống liên tục, vì xe đổi hướng', 'Up and down, as it keeps turning'), q('Hướng đổi, còn khoảng cách tới con thì sao?', 'The direction changes. What about the distance to you?')],
              [q('Trầm dần cho tới khi tắt hẳn', 'Lower and lower until it is gone'), q('Xe có chạy xa dần khỏi con không?', 'Is it getting farther from you?')]
            ],
            q('Người đứng ngoài vòng tròn thì nghe giọng lên xuống theo từng vòng, vì với họ xe lúc gần lại lúc xa ra.', 'Someone outside the circle hears it rise and fall each lap, as for them it comes nearer, then goes away.'),
            { svg: figC1, alt: q('Xe chạy vòng tròn, người đứng ở tâm.', 'A car on a circle, a person at the centre.') }) },
          { type: 'chain', title: q('Khi nguồn đuổi kịp sóng', 'When the source catches its waves'), items: [
              { svg: figMach, alt: q('Các vòng sóng chạm nhau ở một điểm, M = 1.', 'Rings touching at one point, M = 1.'), text: q('Nguồn nhanh **bằng âm** gọi là **Mach 1**. Mọi vòng sóng dồn lại **ngay mũi**.', 'A source **as fast as sound** is at **Mach 1**. All its rings pile up **at the nose**.') },
              { svg: figCone, alt: q('Máy bay kéo theo một nón sóng.', 'A jet dragging a cone of waves.'), text: q('**Nhanh hơn âm**: sóng gộp thành **cái nón** phía sau. Nón chạm tai thì nghe **tiếng nổ siêu âm**.', '**Faster than sound**: waves merge into a **cone** behind. When it touches your ear you hear a **sonic boom**.') },
              { svg: figLight, alt: q('Sao tới gần hơi xanh, sao ra xa hơi đỏ.', 'A star coming looks bluer, one leaving redder.'), text: q('**Ánh sáng** cũng vậy: nguồn tới gần lệch về **xanh**, ra xa lệch về **đỏ**. Các thiên hà xa đều lệch **đỏ**.', '**Light** does it too: coming shifts to **blue**, leaving to **red**. Distant galaxies all shift to **red**.') }
          ] },
          { type: 'check', question: mc('p11dp-c2', 'predict',
            q('Máy bay chiến đấu bay nhanh hơn âm, lướt ngang trên đầu con. Con thấy và nghe theo thứ tự nào?', 'A fighter jet flying faster than sound passes right overhead. In what order do you see and hear it?'),
            [
              [q('Nghe ầm trước, rồi mới thấy máy bay tới', 'A bang first, then you see it arrive'), q('Tiếng của nó có chạy trước nó được không?', 'Can its own sound get ahead of it?')],
              [q('Nghe và thấy cùng một lúc ngay trên đỉnh đầu', 'You hear and see it together, right overhead'), q('Tiếng từ trên cao xuống tới con có cần thời gian không?', 'Does sound need time to come down to you?')],
              [q('Thấy nó bay qua êm ru, rồi mới nghe ầm', 'It passes in silence, then comes the bang'), q('Tiếng nổ tới sau khi máy bay đã qua khỏi con.', 'The bang gets to you once the jet has passed.'), true],
              [q('Chỉ thấy, không khi nào nghe gì', 'You see it and never hear a thing'), q('Sóng âm bị bỏ lại, nhưng có biến mất không?', 'The sound falls behind, but does it vanish?')]
            ],
            q('Vì tiếng ầm làm vỡ cửa kính và làm người ta giật mình, nhiều nước không cho bay siêu âm trên đất liền.', 'Because the bang can break windows and frighten people, many countries ban supersonic flight over land.'),
            { svg: figC2, alt: q('Máy bay qua đầu người, và con mắt.', 'A jet over a person, and an eye.') }) },
          { type: 'chain', title: q('Đo tốc độ bằng sóng', 'Measuring speed with waves'), items: [
              { svg: figBlood, alt: q('Đầu dò phát siêu âm vào mạch máu.', 'A probe sends ultrasound into a vessel.'), text: q('**Siêu âm Doppler**: sóng dội từ **hồng cầu** đang chảy bị lệch tần số, cho biết máu chảy **nhanh hay chậm**.', '**Doppler ultrasound**: echoes off moving **red cells** shift, telling how **fast** the blood flows.') },
              { svg: figRadar, alt: q('Máy đo tốc độ chiếu sóng vào xe.', 'A speed gun aiming waves at a car.'), text: q('**Radar** đo tốc độ xe, đo gió trong **bão**. Lệch càng nhiều thì vật chạy càng **nhanh**.', '**Radar** measures cars and the winds in **storms**. The bigger the shift, the **faster** the thing.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây trời lặng gió và nguồn chạy thẳng tới hay thẳng ra xa. Nếu chạy xiên thì giọng đổi ít hơn.', 'Here there is no wind, and the source moves straight at you or straight away. At a slant the change is smaller.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: khoảng cách đang ngắn lại hay dài ra?', 'Ask: is the gap shrinking or growing?') },
        keyPoints: [
          { svg: figPitch, alt: q('Lại gần nghe cao, ra xa nghe trầm.', 'Nearing is higher, leaving is lower.'), text: q('Còi thì vẫn một giọng.', 'The siren itself never changes.') },
          { svg: figCone, alt: q('Nhanh hơn âm thì có tiếng nổ.', 'Faster than sound makes a boom.'), text: q('Nón sóng kéo theo sau.', 'A cone trails behind.') },
          { svg: figRadar, alt: q('Đo độ lệch là biết tốc độ.', 'The shift gives the speed.'), text: q('Dùng cho xe, máu, bão, sao.', 'For cars, blood, storms, stars.') }
        ],
        links: [
          { lesson: 'p11-waves', note: q('Bài ấy cho v = λf. Bài này giữ nguyên v, còn λ bị dồn ngắn hay kéo dài, nên f nghe được thay đổi.', 'That lesson gave v = λf. Here v stays put while λ is squeezed or stretched, so the f you hear changes.') },
          { lesson: 'p11-interference', note: q('Các vòng sóng chồng lên nhau thì cộng lại. Ở nón siêu âm, rất nhiều đỉnh cùng cộng vào một chỗ nên thành tiếng nổ.', 'Overlapping rings add up. On a sonic cone a great many crests add at one place, which makes the boom.') }
        ]
      },
      practice: {
        questions: [
          mc('p11dp-p1', 'find-error',
            q('Một bạn viết: “Xe chạy đều, thẳng về phía mình. Càng tới gần, giọng còi càng lúc càng cao lên.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “The car comes straight at me at a steady speed. As it gets nearer, the pitch keeps climbing.” Where is the slip?'),
            [
              [q('Giọng còi lúc tới gần phải trầm xuống', 'The pitch should be lower as it approaches'), q('Vòng sóng phía trước xe dày hay thưa?', 'Are the rings in front crowded or spread out?')],
              [q('Xe chạy đều thì còi không kêu được', 'A siren cannot sound at steady speed'), q('Xe cứu thương chạy đều vẫn hú mà?', 'Do ambulances not wail at steady speed?')],
              [q('Tai người không nghe ra cao thấp', 'Our ears cannot tell high from low'), q('Vậy sao con nhận ra bài hát?', 'Then how do you recognise a song?')],
              [q('Lẫn to với cao: tiếng chỉ to dần lên', 'Loud is mixed up with high: it just gets louder'), q('Tốc độ đều thì giọng cao hơn một mức cố định.', 'At steady speed the pitch is raised by a fixed amount.'), true]
            ],
            q('Ngoài đường, xe đi lệch sang bên con một chút, nên lúc tới gần giọng còn hơi tụt, rồi tụt nhanh khi lướt qua.', 'On a real road the car passes to one side, so the pitch even sags a little as it nears, then drops quickly as it goes by.'),
            { svg: figP1, alt: q('Xe chạy tới một người.', 'A car driving toward a person.') }),
          mc('p11dp-p2', 'what-if',
            q('Nếu âm thanh đi nhanh như ánh sáng thì xe cứu thương chạy qua, con còn nghe đổi giọng không?', 'What if sound were as fast as light? Would you still hear the siren change as the ambulance passes?'),
            [
              [q('Có, và đổi nhiều hơn bây giờ', 'Yes, and far more than now'), q('Trong một nhịp còi, xe đuổi kịp sóng được bao nhiêu phần?', 'In one beat, how much of the wave would the car catch up?')],
              [q('Còi sẽ câm, vì sóng bay đi hết', 'It would fall silent, as the waves all fly off'), q('Sóng tới tai con nhanh hơn thì có mất đi không?', 'If waves come faster, are they lost?')],
              [q('Gần như không, vì xe quá chậm so với sóng', 'Hardly, as the car is so slow beside the wave'), q('Đổi nhiều hay ít tuỳ xe nhanh cỡ nào so với sóng.', 'How much it shifts depends on car speed against wave speed.'), true],
              [q('Có, nhưng chỉ người trong xe nghe', 'Yes, but just for those inside the car'), q('Người trong xe có lại gần cái còi không?', 'Do they get nearer to the siren?')]
            ],
            q('Vì vậy đèn xe chạy tới không hề đổi màu trước mắt con. Muốn thấy ánh sáng đổi, phải đo rất tinh hoặc nhìn thiên hà chạy cực nhanh.', 'So headlights never change colour as a car comes. To see light shift you need very fine tools, or galaxies moving at enormous speed.'),
            { svg: figP2, alt: q('Nguồn âm và tia chớp.', 'A sound source and a bolt of lightning.') }),
          mc('p11dp-p3', 'explain',
            q('Dơi kêu một tiếng, tiếng dội từ con mồi về nghe cao hơn tiếng nó kêu. Dơi biết được gì?', 'A bat calls, and the echo from its prey comes back higher than the call. What does the bat learn?'),
            [
              [q('Con mồi to hơn dơi nhiều lần, nên tiếng dội mới cao lên', 'The prey is far bigger than the bat, so the echo is higher'), q('Vật to thì dội mạnh hơn. Có làm cao hơn không?', 'A big thing echoes louder. Does that make it higher?')],
              [q('Dơi và con mồi đang lại gần nhau', 'The bat and its prey are closing in on each other'), q('Tiếng dội cao lên bao nhiêu còn cho biết nhanh cỡ nào.', 'How much higher even tells how fast.'), true],
              [q('Con mồi đã bay đi rất xa', 'The prey has already flown far away'), q('Xa nhau thì giọng lên hay xuống?', 'Does moving apart raise or lower the pitch?')],
              [q('Con mồi cũng đang kêu theo dơi bằng một giọng cao hơn', 'The prey is calling back in a higher voice of its own'), q('Tiếng dội là của ai phát ra?', 'Whose sound is an echo?')]
            ],
            q('Có loài dơi còn tự hạ giọng khi bay nhanh, để tiếng dội về rơi đúng vào nốt tai nó nghe rõ nhất.', 'Some bats even lower their voice as they speed up, so the echo lands on the note their ears hear best.'),
            { svg: figP3, alt: q('Con dơi kêu và một con côn trùng.', 'A bat calling and an insect.') }),
          {
            id: 'p11dp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Còi phát 600 đỉnh sóng mỗi giây. Âm đi 340 m/s, xe chạy tới con 40 m/s. Vậy 600 đỉnh dồn trong 300 m. Con nghe bao nhiêu Hz?', 'A siren sends 600 crests a second. Sound goes 340 m/s and the car comes at 40 m/s, so 600 crests fit in 300 m. How many Hz do you hear?'),
            figure: { svg: figP4, alt: q('Xe chạy tới và chữ Hz.', 'A car approaching and the letters Hz.') },
            answer: 680, tolerance: 0, unit: q('Hz', 'Hz'),
            commonErrors: [
              { value: 640, feedback: q('Con cộng 40 vào 600. Hai số ấy khác đơn vị mà?', 'You added 40 to 600. Are those not different units?') },
              { value: 560, feedback: q('Con trừ 40. Lại gần thì nghe cao hơn hay thấp hơn?', 'You took off 40. Is it higher or lower when closing in?') }
            ],
            wrongFeedback: q('Mỗi đỉnh cách nhau 300 : 600 = 0,5 m.', 'Crests are 300 : 600 = 0.5 m apart.'),
            hint: q('340 : 0,5.', '340 : 0.5.'),
            explain: q('Đỉnh cách đỉnh 300 : 600 = 0,5 m. Mỗi giây 340 m sóng lướt qua tai, tức là 340 : 0,5 = 680 đỉnh. Viết gọn: f nghe = f · v : (v − tốc độ xe).', 'Crests are 300 : 600 = 0.5 m apart. Each second 340 m of wave passes your ear, so 340 : 0.5 = 680 crests. In short: f heard = f · v : (v − car speed).')
          },
          {
            id: 'p11dp-p5', type: 'order', kind: 'predict',
            prompt: q('Súng radar đo tốc độ xe làm việc theo thứ tự nào?', 'In what order does a radar speed gun work?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Bắn sóng về phía xe', 'Send waves at the car') },
              { text: q('Sóng dội về, tần số đã đổi', 'The echo returns with a new frequency') },
              { text: q('Lấy hai tần số trừ nhau', 'Subtract the two frequencies') },
              { text: q('Tính ra tốc độ của xe', 'Work out the speed of the car') }
            ],
            wrongFeedback: q('Muốn có tiếng dội thì phải làm gì trước?', 'What must come before an echo?'),
            hint: q('Bắn, dội, trừ, tính.', 'Send, echo, subtract, work out.'),
            explain: q('Chênh càng nhiều thì xe càng nhanh. Sóng của súng radar là vi sóng, không phải âm thanh.', 'The bigger the difference, the faster the car. A radar gun uses microwaves, not sound.')
          },
          mc('p11dp-p6', 'compute',
            q('Máy bay bay Mach 2, tức là gấp 2 lần âm. Âm đi 340 m/s. Trong 10 giây nó bay được bao xa?', 'A jet flies at Mach 2, or 2 times the speed of sound. Sound goes 340 m/s. How far does it fly in 10 seconds?'),
            [
              [q('6800 m', '6800 m'), q('340 × 2 × 10 = 6800 (m).', '340 × 2 × 10 = 6800 (m).'), true],
              [q('3400 m', '3400 m'), q('Đó là quãng đường của âm. Máy bay nhanh hơn mấy lần?', 'That is how far sound goes. How many times faster is the jet?')],
              [q('680 m', '680 m'), q('Đó mới là một giây.', 'That is just one second.')],
              [q('1700 m', '1700 m'), q('Con chia đôi rồi. Mach 2 là nhanh hơn hay chậm hơn âm?', 'You halved it. Is Mach 2 faster or slower than sound?')]
            ],
            q('Gần 7 km trong lúc con đếm tới mười. Trên cao trời lạnh nên âm đi chậm hơn, Mach 2 ở đó cũng nhỏ hơn một chút.', 'Nearly 7 km while you count to ten. High up the air is cold and sound is slower, so Mach 2 is a bit less there.'),
            { svg: figP6, alt: q('Máy bay lao đi và đồng hồ.', 'A speeding jet and a clock.') })
        ]
      },
      apply: {
        intro: q('Lần đi siêu âm của bà, trò ném bóng với ba, và tiếng nổ trên trời.', 'Grandma’s scan, a game of catch with Dad, and a bang in the sky.'),
        questions: [
          mc('p11dp-a1', 'real-world',
            q('Bà phải đi siêu âm Doppler tim. Bà lo: “Máy đó chiếu phóng xạ, lại kêu phù phù, chắc tim bà hư rồi.” Con nói gì?', 'Grandma needs a Doppler heart scan. She worries: “It uses radiation, and it goes whoosh, so my heart must be broken.” What do you say?'),
            [
              [q('Máy dùng âm thanh, tiếng phù là máu đang chảy, bà cứ hỏi bác sĩ', 'It uses sound; the whoosh is blood flowing; ask the doctor anything'), q('Máy đổi độ lệch tần số thành tiếng cho bác sĩ nghe.', 'The machine turns the shift into a sound for the doctor.'), true],
              [q('Bà đừng đi, vì nghe tiếng phù phù là máy đang làm hại tim', 'Do not go, because that whoosh means it is hurting your heart'), q('Tiếng ấy do máy phát ra để làm gì?', 'What is that sound made for?')],
              [q('Bà uống thuốc trợ tim gấp đôi trước khi đi', 'Take a double dose of heart medicine first'), q('Tự tăng liều thuốc tim có nguy hiểm không?', 'Is raising the dose on your own safe?')],
              [q('Con nghe tiếng rồi tự đoán bệnh cho bà, khỏi cần bác sĩ', 'I will listen and tell you what is wrong, with no doctor needed'), q('Con có được học để đọc kết quả ấy chưa?', 'Have you been trained to read it?')]
            ],
            q('Siêu âm không dùng tia X. Bà không tự bỏ thuốc hay thêm thuốc. Đau ngực, khó thở thì gọi 115 ngay, đừng chờ tới ngày hẹn.', 'Ultrasound uses no X-rays. Grandma should not drop or add medicine on her own. With chest pain or trouble breathing call 115 at once; do not wait for the appointment.'),
            { svg: figA1, alt: q('Người được siêu âm và màn hình.', 'A person being scanned and a screen.') }),
          mc('p11dp-a2', 'connect',
            q('Ba ném bóng cho con, cứ một giây một quả, vừa ném vừa bước tới. Con thấy bóng bay tới dồn dập hơn. Giống ý nào?', 'Dad throws you a ball each second while walking toward you. The balls seem to come thicker and faster. Which idea is that like?'),
            [
              [q('Nón sóng sau máy bay', 'The cone behind a jet'), q('Ba có đi nhanh hơn quả bóng không?', 'Does Dad walk faster than the ball?')],
              [q('Chạy vòng tròn quanh con', 'Driving in a circle round you'), q('Ba có tới gần con hơn không?', 'Is Dad getting nearer?')],
              [q('Thiên hà chạy ra xa', 'A galaxy moving off'), q('Ba đang tới hay đang lùi?', 'Is Dad coming or going?')],
              [q('Còi xe đang chạy tới', 'A siren on its way to you'), q('Quả sau đi quãng ngắn hơn quả trước nên tới sớm.', 'Each ball has less far to go, so it comes early.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ba vừa đi vừa ném thì bóng bay nhanh hơn. Còn âm thanh vẫn đi 340 m/s, dù xe chạy nhanh hay chậm.', 'The picture breaks at one point: a ball thrown while walking flies faster. Sound still goes 340 m/s, however fast the car is.'),
            { svg: figA2, alt: q('Người bước tới ném ba quả bóng.', 'A person walking up and throwing three balls.') }),
          {
            id: 'p11dp-a3', type: 'open', kind: 'explain',
            prompt: q('Anh họ nói: “Tiếng nổ siêu âm chỉ kêu đúng một lần, ngay lúc máy bay vượt qua tốc độ âm.” Con nói sao?', 'Your cousin says: “A sonic boom happens just once, at the moment the jet passes the speed of sound.” What do you say?'),
            figure: { svg: figA3, alt: q('Máy bay bay qua ba ngôi nhà.', 'A jet flying over three houses.') },
            points: [
              q('Còn bay nhanh hơn âm là còn kéo nón sóng theo.', 'While it is faster than sound it drags the cone along.'),
              q('Nón quét qua nhà nào, nhà đó nghe một lần.', 'Each house hears it once as the cone sweeps by.'),
              q('Người lái không nghe vì nón ở phía sau.', 'The pilot hears none, as the cone is behind.')
            ],
            model: q('Con nói anh ơi, máy bay còn bay nhanh hơn âm thì nó còn kéo cái nón sóng theo sau, giống thuyền kéo sóng chữ V. Nón quét tới nhà nào thì nhà đó nghe ầm một cái. Mỗi người chỉ nghe một lần nên mới tưởng nó chỉ nổ một lần.', 'I would say that while the jet flies faster than sound it drags the cone behind it, like a boat’s V-shaped wake. Each house hears one bang as the cone sweeps by. Each person hears it once, so it is easy to think it happened just once.'),
            explain: q('Thử nhìn chiếc ghe chạy trên sông: ai đứng trên bờ cũng thấy sóng vỗ một lượt, mà ghe thì tạo sóng suốt đường đi.', 'Watch a boat on a river: each person on the bank gets one slap of waves, yet the boat makes them all the way.')
          }
        ],
        mission: q('Nhờ người lớn đạp xe ngang qua con trong sân, điện thoại mở một nốt đều, để chắc trong giỏ xe. Con nhắm mắt nghe và giơ tay lúc giọng đổi. Rồi đổi vai: con ngồi yên trên xe thì có nghe đổi không?', 'Ask an adult to cycle past you in a yard with a phone playing one steady note, safe in the basket. Close your eyes and raise a hand when the pitch changes. Then swap: riding along with it, do you hear any change?')
      },
      review: {
        cards: [
          { id: 'p11dp-r1', front: q('Hiệu ứng Doppler là gì?', 'What is the Doppler effect?'), back: q('Tần số nghe được đổi khi nguồn và người nghe lại gần hay xa nhau.', 'The frequency heard changes when source and listener close in or part.') },
          { id: 'p11dp-r2', front: q('Xe chạy ra xa thì giọng còi thế nào?', 'How does a siren sound as it leaves?'), back: q('Trầm hơn.', 'Lower.') },
          { id: 'p11dp-r3', front: q('Mach 1 là gì?', 'What is Mach 1?'), back: q('Nhanh đúng bằng âm thanh.', 'Exactly the speed of sound.') },
          { id: 'p11dp-r4', front: q('Vì sao thiên hà xa trông lệch về đỏ?', 'Why do distant galaxies shift to red?'), back: q('Khoảng cách tới chúng đang tăng, sóng bị kéo dài.', 'Their distance is growing, so the waves are stretched.') },
          { id: 'p11dp-r5', front: q('Siêu âm Doppler đo gì trong người?', 'What does Doppler ultrasound measure in the body?'), back: q('Máu chảy nhanh hay chậm, chảy hướng nào.', 'How fast blood flows, and which way.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
