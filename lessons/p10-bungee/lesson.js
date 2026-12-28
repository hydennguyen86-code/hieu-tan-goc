/* Lesson: p10-bungee — Nhảy bungee: thế năng, động năng, năng lượng đàn hồi, nhanh nhất khi hai lực bằng nhau, hãm êm (Vật lí 10, năng lượng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-bungee/cord-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BK = '#334155', SK = '#fcd9b6', PK = '#fda4af', SB = '#93c5fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }
  var ABC = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  function q2(inner) { return card(inner + sep(172) + ques(286, 84), 126); }
  function man(x, y, c) { return ball(x, y + 22, 7, SK) + path('M' + x + ',' + (y + 15) + ' V' + y + ' M' + x + ',' + y + ' L' + (x - 7) + ',' + (y - 12) + ' M' + x + ',' + y + ' L' + (x + 7) + ',' + (y - 12) + ' M' + x + ',' + (y + 10) + ' L' + (x - 11) + ',' + (y + 20) + ' M' + x + ',' + (y + 10) + ' L' + (x + 11) + ',' + (y + 20), c || OR, 5); }
  function deck(x) { return path('M' + (x - 40) + ',18 H' + (x + 6), INK, 7); }
  function arr(x, y, h, c) { var s = h < 0 ? -1 : 1; return path('M' + x + ',' + y + ' V' + (y + h) + ' M' + (x - 6) + ',' + (y + h - 8 * s) + ' L' + x + ',' + (y + h) + ' L' + (x + 6) + ',' + (y + h - 8 * s), c, 4); }
  function cord(x, y1, y2, w) { return path('M' + x + ',' + y1 + ' V' + y2, GN, w || 4); }
  var figHook = q2(deck(100) + path('M100,20 Q90,32 100,40 Q110,50 104,58', GN, 4) + man(104, 70));

  /* learning part 1 */
  var figHigh = mid(deck(92) + rect(56, 21, 12, 82, GY, 1) + man(116, 44) + arr(142, 40, 40, RD));
  var figSlack = mid(deck(100) + path('M100,20 Q76,40 96,56 Q112,68 104,40 Q112,30 118,58', GN, 4) + man(118, 70));
  var figTaut = mid(deck(84) + cord(78, 20, 46, 7) + ball(78, 50, 5, INK) + deck(136) + cord(130, 20, 86, 3) + ball(130, 90, 5, INK));

  /* learning part 2 */
  var figPeak = mid(deck(100) + cord(94, 20, 48) + man(94, 60) + arr(128, 56, -26, GN) + arr(128, 62, 26, RD));
  var figLow = mid(deck(100) + cord(94, 20, 62, 3) + man(94, 74) + path('M112,104 H150', BL, 5));
  var figBounce = mid(path('M56,24 L74,98 L92,42 L108,94 L122,58 L134,88 L144,70 L152,80', BL, 5));

  /* learning part 3 */
  var figSoft = mid(cord(76, 22, 92, 5) + arr(94, 90, -20, GN) + cord(126, 22, 46, 7) + arr(144, 90, -62, RD));
  var figTeam = mid(rect(66, 78, 76, 18, GY, 4) + rect(92, 82, 24, 10, WH, 2) + path('M98,76 V56 M110,76 V56 M104,56 V40 M104,46 L90,58 M104,46 L118,58', OR, 5) + ball(104, 30, 9, SK));

  /* questions */
  var figC1 = q2(deck(100) + cord(94, 20, 54) + man(94, 66));
  var figC2 = q2(deck(100) + cord(94, 20, 62, 3) + man(94, 74) + path('M124,82 H150', DG, 4));
  var figP1 = q2(path('M72,20 V100', DG, 7) + path('M68,30 L76,36 M68,46 L76,52 M68,62 L76,68 M68,78 L76,84', INK, 2) + cord(124, 20, 100, 7));
  var figP2 = q2(deck(100) + path('M94,20 Q82,30 94,38 Q106,46 94,54', GN, 4) + man(94, 66) + path('M130,40 V92 M124,48 L130,39 L136,48 M124,84 L130,93 L136,84', BL, 4));
  var figP3 = q2('<path d="M88,102 V64 Q78,50 84,46 L94,56 V26 Q98,20 102,26 V48 V22 Q106,16 110,22 V48 V26 Q114,20 118,26 V52 V34 Q122,30 126,34 V72 Q126,86 118,102 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + path('M98,74 H116 M98,84 H112', BL, 4));
  var figP4 = q2(deck(92) + man(112, 40) + path('M140,24 V98 M133,24 H147 M133,98 H147', DG, 3));
  var figP5 = ABC;
  var figP6 = q2(deck(100) + cord(94, 20, 62, 3) + man(94, 74) + path('M130,20 V100 M123,20 H137 M123,100 H137', DG, 3));
  var figA1 = q2(rect(62, 52, 40, 50, OR, 1) + path('M62,68 H102 M62,86 H102 M82,52 V68 M74,68 V86 M90,86 V102', INK, 2) + path('M102,54 Q118,62 114,78 Q110,92 124,98', GN, 5) + path('M56,102 H150', INK, 4));
  var figA2 = q2(ball(84, 44, 15, SB) + path('M84,29 L79,21 H89 Z', INK, 3) + path('M112,84 Q124,102 144,84', OR, 8) + path('M100,58 L112,72 M112,60 V73 H99', DG, 4));
  var figA3 = q2(deck(110) + rect(64, 21, 10, 82, GY, 1) + man(98, 48, BL) + path('M126,28 H150 M126,40 H144', DG, 4));
  var figSummary = figLow;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-bungee',
    version: 1,
    minutes: 45,
    summary: q('Nhảy bungee: thế năng thành động năng, rồi thành năng lượng đàn hồi trong dây. Nhanh nhất khi lực dây bằng trọng lượng. Dây giãn dài nên dừng êm.', 'In a bungee jump, potential energy turns to kinetic, then to elastic energy in the cord. Top speed comes when pull equals weight. A long stretch makes a soft stop.'),
    terms: [q('thế năng', 'potential energy'), q('động năng', 'kinetic energy'), q('năng lượng đàn hồi', 'elastic energy'), q('hợp lực', 'net force')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Và Hỏi ( Việt Nam )', verified: '2026-12-27', title: q('Trò nhảy bungee đã thay đổi thế nào?', 'How has bungee jumping changed? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=KHsiHa3hyiA' },
      { kind: 'video', lang: 'en', source: 'Learning Made Fun', verified: '2026-12-27', title: q('Năng lượng trong cú nhảy bungee 216 mét (tiếng Anh)', 'Energy explained through a 216 m bungee jump'), url: 'https://www.youtube.com/watch?v=FP2Wadht4Os' }
    ],
    steps: {
      hook: {
        scenario: q('Trên tivi, một người đứng ở mép cầu, chân buộc sợi dây to bằng cổ tay. Người ấy ngả ra. Rơi vun vút về phía mặt sông. Lan bụm mắt lại. Mở mắt ra thì thấy người đó đang bay ngược lên trời, cười ha hả.', 'On TV someone stands at the edge of a bridge with a cord as thick as a wrist tied to both ankles. They lean out and plunge towards the river. Lan covers both eyes. Peeping again, Lan sees the jumper flying back up into the sky, roaring with laughter.'),
        prompt: q('Đang rơi nhanh vậy, sao dừng lại mà không gãy lưng?', 'Falling that fast, how can anyone stop without a broken back?'),
        figure: { svg: figHook, alt: q('Người treo dưới sợi dây xanh.', 'A person below a green cord.') },
        options: [
          { text: q('Gió từ sông thổi lên đỡ', 'Wind off the river holds them') },
          { text: q('Người đó đã tập cho xương cứng', 'They trained to harden their bones') },
          { text: q('Sợi dây giãn ra thật dài', 'The cord stretches a long way') }
        ],
        answer: 2,
        reveal: q('Sợi dây giãn ra thật dài. Nó hãm người lại từng chút một, trên một quãng mấy chục mét, nên không có cú khựng nào. Trong lúc giãn, dây cất năng lượng của cú rơi. Rồi nó trả lại, và người ta bay lên.', 'The cord stretches a long way. It slows the jumper little by little over tens of metres, so there is no sudden stop. While stretching it stores the energy of the fall. Then it gives the energy back, and up they fly.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-bungee/cord-lab',
        tasks: [
          { id: 'p10bj-t1', auto: true, text: q('Mở Xuống sâu hay ít. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Deeper or not. Get 4 cases right on the first guess.') },
          { id: 'p10bj-t2', auto: true, text: q('Mở Chơi với dây thun. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Playing with elastic. Get 4 cases right on the first guess.') },
          { id: 'p10bj-t3', auto: false, text: q('Cột một món đồ chơi nhỏ, mềm vào dây thun rồi thả từ tay xuống. Chỗ nào nó chạy nhanh nhất, chỗ nào nó dừng? Rồi đánh dấu.', 'Tie a small soft toy to elastic and let it drop from your hand. Where is it fastest, and where does it stop? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cú rơi và sợi dây', 'The fall and the cord'), items: [
              { svg: figHigh, alt: q('Người rời cầu, mũi tên đỏ chỉ xuống.', 'A person off the bridge with a red arrow down.'), text: q('Đứng trên cao, người có **thế năng**. Rơi xuống, nó đổi thành **động năng**.', 'High up, a person has **potential energy**. In the fall it turns into **kinetic energy**.') },
              { svg: figSlack, alt: q('Sợi dây xanh còn chùng, uốn lượn.', 'A green cord, slack and curly.'), text: q('Khi dây **còn chùng**, nó **chưa kéo**. Người gần như **rơi tự do**.', 'While the cord is **slack**, it does **not pull**. The person is almost in **free fall**.') },
              { svg: figTaut, alt: q('Dây ngắn to và dây dài mảnh hơn.', 'A short thick cord and a longer thinner one.'), text: q('Khi bị kéo dài, dây **cất năng lượng đàn hồi**. Càng **giãn nhiều**, nó kéo lại càng **mạnh**.', 'Pulled longer, the cord **stores elastic energy**. The **more it stretches**, the **harder** it pulls back.') }
          ] },
          { type: 'check', question: mc('p10bj-c1', 'predict',
            q('Người nhảy vừa rơi hết đoạn dây chùng. Dây bắt đầu căng ra, còn kéo rất nhẹ. Ngay sau đó tốc độ của người ấy thế nào?', 'The jumper has just used up the slack. The cord begins to tighten, pulling very lightly. What happens to the speed right after that?'),
            [
              [q('Giảm liền', 'Drops at once'), q('Dây kéo nhẹ có thắng nổi trọng lượng chưa?', 'Can a light pull beat the weight yet?')],
              [q('Vẫn còn tăng thêm', 'Still goes up'), q('Trọng lượng còn lớn hơn lực dây thì vẫn nhanh dần.', 'While weight beats the cord, the jumper speeds up.'), true],
              [q('Về không ngay', 'Zero at once'), q('Có dừng cái rụp như đụng tường không?', 'Is it a dead stop, like hitting a wall?')],
              [q('Người ấy dừng lại giữa trời, lấy điện thoại ra chụp hình tự sướng rồi mới chịu rơi tiếp', 'The jumper halts in mid-air, takes out a phone for a selfie and just then agrees to carry on falling'), q('Đang rơi có tự dừng lại được không?', 'Can you pause a fall?')]
            ],
            q('Tốc độ còn tăng thì nó chỉ tăng chậm dần, cho tới lúc hai lực ngang nhau.', 'The speed still grows, but ever more slowly, until the two forces are level.'),
            { svg: figC1, alt: q('Sợi dây xanh thẳng và người bên dưới.', 'A straight green cord with a person below.') }) },
          { type: 'chain', title: q('Nhanh nhất và thấp nhất', 'Fastest and lowest'), items: [
              { svg: figPeak, alt: q('Mũi tên xanh lên và đỏ xuống dài bằng nhau.', 'Green arrow up and red arrow down, equally long.'), text: q('Người **nhanh nhất** ở chỗ **lực dây vừa bằng trọng lượng**. Qua chỗ đó mới bắt đầu chậm lại.', 'They are **fastest** where the **cord’s pull just equals the weight**. Past that point they slow down.') },
              { svg: figLow, alt: q('Người ở ngang vạch xanh thấp nhất.', 'A person level with the lowest blue line.'), text: q('Ở **điểm thấp nhất**, tốc độ **bằng không**. Gần hết năng lượng của cú rơi **nằm trong dây**.', 'At the **lowest point** the speed is **zero**. Nearly all the energy of the fall **sits in the cord**.') },
              { svg: figBounce, alt: q('Đường gấp khúc xanh thấp dần.', 'A blue zigzag getting smaller.'), text: q('Mỗi lần nhún lại **thấp hơn** lần trước. **Không khí** và **sợi dây nóng lên** đã lấy bớt năng lượng.', 'Each bob is **smaller** than the last. The **air** and the **warming cord** have taken some energy.') }
          ] },
          { type: 'check', question: mc('p10bj-c2', 'explain',
            q('Ở điểm thấp nhất, người nhảy có tốc độ bằng không. Vậy sao không treo yên ở đó mà bị bắn vọt lên?', 'At the lowest point the jumper’s speed is zero. Why not just hang there? Why shoot back up?'),
            [
              [q('Vì hết trọng lượng', 'The weight is gone'), q('Trái Đất có ngừng hút lúc đó không?', 'Does the Earth stop pulling then?')],
              [q('Vì gió thổi lên', 'Wind blows upwards'), q('Trời lặng gió thì có bật lên không?', 'Would there be a bounce on a calm day?')],
              [q('Vì dây thắng thế', 'The cord is winning'), q('Dây giãn nhiều nhất nên kéo mạnh nhất, vượt xa trọng lượng.', 'Stretched the most, it pulls the hardest, far more than the weight.'), true],
              [q('Dòng sông bên dưới thấy có khách tới thăm mà chưa mang quà nên lịch sự mời quay về', 'The river below sees a guest arriving without a gift and politely asks them to go back home'), q('Người nhảy có chạm nước không?', 'Did the jumper touch the water?')]
            ],
            q('Tốc độ bằng không chẳng có nghĩa là hợp lực bằng không. Quả bóng ở đỉnh cú ném cũng vậy.', 'Zero speed does not mean zero net force. A ball at the top of its throw is the same.'),
            { svg: figC2, alt: q('Người ở điểm thấp nhất.', 'A person at the lowest point.') }) },
          { type: 'chain', title: q('Vì sao không đau', 'Why it does not hurt'), items: [
              { svg: figSoft, alt: q('Dây dài với mũi tên ngắn, dây ngắn với mũi tên dài.', 'A long cord with a short arrow, a short cord with a long arrow.'), text: q('Cùng một cú rơi, **hãm trên quãng dài** cần **lực nhỏ**. Hãm trên quãng ngắn thì lực **rất lớn**.', 'For the same fall, **braking over a long way** needs a **small force**. A short way needs a **huge** one.') },
              { svg: figTeam, alt: q('Người đứng trên cái cân.', 'A person standing on scales.'), text: q('Dây phải **chọn theo cân nặng**, có **người có nghề** kiểm tra. **Không bao giờ tự làm** ở nhà.', 'The cord is **chosen by weight** and checked by **trained staff**. **Never try it** on your own.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi dây như lò xo nhẹ và bỏ qua không khí. Dây thật khá nặng, và kéo không đều như lò xo.', 'We treat the cord as a light spring and ignore the air. A real one is heavy and does not pull as evenly.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: năng lượng đang nằm ở đâu, và lúc này lực nào đang lớn hơn?', 'Ask: where is the energy now, and which force is winning?') },
        keyPoints: [
          { svg: figTaut, alt: q('Dây giãn cất năng lượng của cú rơi.', 'A stretched cord stores the fall’s energy.'), text: q('Rồi trả lại để bật lên.', 'Then it gives it back.') },
          { svg: figPeak, alt: q('Nhanh nhất khi lực dây bằng trọng lượng.', 'Fastest when pull equals weight.'), text: q('Lúc đó hợp lực bằng không.', 'The net force is zero there.') },
          { svg: figSoft, alt: q('Dừng trên quãng dài thì lực nhỏ.', 'A long stop means a small force.'), text: q('Dừng gấp mới nguy hiểm.', 'Sudden stops are the danger.') }
        ],
        links: [
          { lesson: 'p10-energy', note: q('Con đã biết thế năng và động năng đổi qua lại. Ở đây có thêm chỗ cất thứ ba: sợi dây đang giãn.', 'You know potential and kinetic energy swap places. Here there is a third store: the stretched cord.') }
        ]
      },
      practice: {
        questions: [
          mc('p10bj-p1', 'find-error',
            q('Bạn nói: “Thay dây thun bằng dây thép thì chắc hơn nhiều, nhảy sẽ an toàn hơn.” Nhầm ở đâu?', 'A friend says, “Swap the elastic for steel cable. It is far stronger, so the jump is safer.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Nhảy xuống nệm với nhảy xuống xi măng, cái nào chắc hơn?', 'Mattress or concrete: which is firmer?')],
              [q('Dây thép dễ đứt hơn', 'Steel snaps more easily'), q('Người ta treo cầu bằng dây gì?', 'What holds up suspension bridges?')],
              [q('Dây thép quá nóng', 'Steel gets too hot'), q('Nóng có phải chuyện chính lúc này không?', 'Is heat the main worry here?')],
              [q('Thép chắc nhưng gần như không giãn: đang rơi nhanh mà khựng lại tức khắc thì cơ thể bị giật dữ dội', 'Steel is strong but hardly stretches: stop dead at high speed and your body takes a savage jerk'), q('Chắc và êm là hai chuyện khác nhau.', 'Strong and gentle are two different things.'), true]
            ],
            q('Dân leo núi cũng dùng loại dây giãn được để đỡ cú té.', 'Climbers too use ropes that stretch, to soften a fall.'),
            { svg: figP1, alt: q('Sợi thép xám và sợi dây xanh.', 'A grey steel cable and a green cord.') }),
          mc('p10bj-p2', 'what-if',
            q('Giả sử không có sức cản không khí và sợi dây không hề nóng lên chút nào khi co giãn. Cú nhảy sẽ ra sao?', 'Suppose there were no air resistance and the cord never warmed at all as it stretched. How would the jump go?'),
            [
              [q('Không rơi được', 'No falling at all'), q('Trọng lực có mất theo không?', 'Would gravity vanish too?')],
              [q('Rơi mãi không lên', 'Falling with no return'), q('Sợi dây có còn kéo không?', 'Is the cord still pulling?')],
              [q('Nhún mãi không thôi', 'Bobbing for ever'), q('Cơ năng không mất đi đâu thì cứ lên cao như cũ.', 'With no energy lost, each rise is as high as the last.'), true],
              [q('Người nhảy buồn ngủ quá nên xin nhân viên mang ra một cái gối và một ly sữa ấm', 'The jumper gets so sleepy that the staff are asked to bring out a pillow and a cup of warm milk'), q('Vật lí có mang gối ra không?', 'Does physics deliver pillows?')]
            ],
            q('Ngoài đời, sau vài lần nhún là người ta thả dây xuống đón khách.', 'In real life, after a few bobs the crew come to fetch the jumper.'),
            { svg: figP2, alt: q('Người và mũi tên hai đầu lên xuống.', 'A person with an up-and-down arrow.') }),
          mc('p10bj-p3', 'explain',
            q('Trước khi nhảy, nhân viên cân khách tới hai lần rồi viết số lên tay. Vì sao họ kĩ vậy?', 'Before a jump the crew weigh each guest twice and write the number on a hand. Why so careful?'),
            [
              [q('Để tính tiền vé', 'To work out the fare'), q('Vé có bán theo kí như bán thịt không?', 'Are tickets sold by the kilo?')],
              [q('Người nặng làm dây giãn dài hơn; chọn nhầm sợi quá mềm thì có thể đập xuống nước hoặc mặt đất', 'Heavier people stretch it further; pick a cord that is too soft and they may hit the water or the ground'), q('Vì vậy mỗi khoảng cân có một loại dây riêng.', 'So each weight range has its own cord.'), true],
              [q('Để biết ai rơi nhanh', 'To see who falls fast'), q('Lúc dây còn chùng, người nặng có rơi nhanh hơn hẳn không?', 'While it is slack, do heavy people fall much faster?')],
              [q('Để khách bớt sợ', 'To calm the guest'), q('Nhìn số cân có làm ai bớt run không?', 'Does seeing your weight stop the shaking?')]
            ],
            q('Mỗi sợi dây còn được đếm số lần dùng, đủ số là bỏ.', 'Each cord’s jumps are counted too, and at the limit it is thrown away.'),
            { svg: figP3, alt: q('Bàn tay có viết chữ.', 'A hand with writing on it.') }),
          {
            id: 'p10bj-p4', type: 'numeric', kind: 'compute',
            prompt: q('Sợi dây chưa giãn dài 80 m. Lấy g = 10 m/s², bỏ qua sức cản. Người bước ra khỏi cầu. Lúc dây vừa thẳng, tốc độ là bao nhiêu m/s?', 'The unstretched cord is 80 m long. Take g = 10 m/s² and ignore drag. Someone steps off the bridge. How fast, in m/s, are they going as the cord comes straight?'),
            figure: { svg: figP4, alt: q('Người rơi cạnh thước đo.', 'A person falling beside a scale.') },
            answer: 40, tolerance: 0, unit: q('m/s', 'm/s'),
            commonErrors: [
              { value: 1600, feedback: q('Đó mới là bình phương của tốc độ.', 'That is the speed squared.') },
              { value: 800, feedback: q('Con mới nhân g với h. Còn thiếu gì trong công thức cơ năng?', 'You just multiplied g by h. What is missing from the energy formula?') }
            ],
            wrongFeedback: q('Thế năng mất đi biến thành gì?', 'What does the lost potential energy turn into?'),
            hint: q('mgh = ½mv², vậy v² = 2gh.', 'mgh = ½mv², so v² = 2gh.'),
            explain: q('Khối lượng rút gọn mất: nặng hay nhẹ thì đoạn này cũng như nhau.', 'Mass cancels: heavy or light, this part is the same.')
          },
          {
            id: 'p10bj-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc rời cầu tới đáy cú rơi: xếp thứ tự.', 'From leaving the bridge to the bottom: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Rơi tự do, dây còn chùng', 'Free fall with a slack cord') },
              { text: q('Dây thẳng, bắt đầu kéo nhẹ', 'The cord comes straight and tugs lightly') },
              { text: q('Hai lực ngang nhau, nhanh nhất', 'The two forces match: top speed') },
              { text: q('Dây giãn hết cỡ, dừng một thoáng', 'The cord is at full stretch: a brief stop') }
            ],
            wrongFeedback: q('Lúc mới bước ra, dây có kéo không?', 'Does the cord pull as you step off?'),
            hint: q('Chùng, thẳng, nhanh nhất, dừng.', 'Slack, straight, fastest, stop.'),
            explain: q('Rồi mọi thứ chạy ngược lại trên đường lên.', 'Then everything runs in reverse on the way up.')
          },
          mc('p10bj-p6', 'compute',
            q('Người nặng 70 kg rơi tổng cộng 60 m thì tới điểm thấp nhất. Lấy g = 10 m/s², bỏ qua hao phí. Dây đang giữ bao nhiêu năng lượng?', 'A 70 kg person falls 60 m in all to the lowest point. Take g = 10 m/s² and ignore losses. How much energy is the cord holding?'),
            [
              [q('42 kJ', '42 kJ'), q('Ở đáy không còn động năng: thế năng nằm hết trong dây.', 'At the bottom no kinetic energy is left: the cord has it all.'), true],
              [q('4,2 kJ', '4.2 kJ'), q('Kiểm lại số không khi đổi sang kilôjun.', 'Check the zeros when turning to kilojoules.')],
              [q('420 kJ', '420 kJ'), q('Dư một số không rồi.', 'There is one zero too many.')],
              [q('0,6 kJ', '0.6 kJ'), q('Con quên nhân khối lượng.', 'You forgot to multiply by the mass.')]
            ],
            q('Chừng đó năng lượng đủ nâng một chiếc xe hơi nhỏ lên cao vài mét.', 'That is enough energy to lift a small car a few metres.'),
            { svg: figP6, alt: q('Người ở đáy cú rơi, cạnh thước đo.', 'A person at the bottom, beside a scale.') })
        ]
      },
      apply: {
        intro: q('Sợi dây thun quần, quả bong bóng nước, và tiếng hô “nhát”.', 'Some waistband elastic, a water balloon and a shout of “coward”.'),
        questions: [
          mc('p10bj-a1', 'real-world',
            q('Nam thấy mấy bạn nối dây thun quần thành sợi dài, tính cột vào chân rồi nhảy từ bờ tường cao xuống “như bungee”. Nam nên làm gì?', 'Nam finds some friends knotting waistband elastic into a long cord. They plan to tie it to their ankles and jump off a high wall “like bungee”. What should Nam do?'),
            [
              [q('Can lại ngay, cất sợi dây đi, gọi người lớn tới', 'Stop them right away, put the cord away and fetch an adult'), q('Không ai tính được dây đó giãn bao nhiêu, và nút thắt sẽ tuột.', 'Nobody knows how far it stretches, and the knots will slip.'), true],
              [q('Bảo bạn nhẹ nhất nhảy thử', 'Let the lightest go first'), q('Bạn nhẹ té đầu xuống đất có đau không?', 'Does a light person get hurt landing on their head?')],
              [q('Trải cái chiếu ở dưới', 'Lay a mat below'), q('Tấm chiếu dày bao nhiêu?', 'How thick is a mat?')],
              [q('Làm ban giám khảo, chấm điểm dáng nhảy, trao cúp giấy và phát biểu cảm tưởng cho cả xóm nghe', 'Be the judge, score each style, hand out a paper cup and make a speech for the whole street'), q('Chấm điểm có giữ được ai khỏi té không?', 'Do scores stop anyone falling?')]
            ],
            q('Muốn thử thì dùng búp bê. Đo xem dây giãn bao nhiêu, vui không kém.', 'To experiment, use a doll. Measuring the stretch is just as much fun.'),
            { svg: figA1, alt: q('Bờ tường gạch và sợi dây.', 'A brick wall and a cord.') }),
          mc('p10bj-a2', 'connect',
            q('Lan chụp bong bóng nước. Để tay cứng đờ thì nó vỡ toé. Lan rụt tay lùi theo quả bóng thì nó còn nguyên. Giống điều gì trong bài?', 'Lan catches water balloons. With stiff hands they burst. When Lan draws both hands back along with the balloon, it stays whole. What in the lesson is this like?'),
            [
              [q('Lúc rơi tự do', 'The free fall part'), q('Lúc đó có gì đang hãm lại không?', 'Is anything slowing it down then?')],
              [q('Nhún lên thấp dần', 'Bobs getting smaller'), q('Quả bóng có nảy lên mấy lần không?', 'Does the balloon bounce several times?')],
              [q('Dây chùng không kéo', 'A slack cord not pulling'), q('Tay Lan có đang đỡ quả bóng không?', 'Are Lan’s hands holding the balloon?')],
              [q('Cho nó giảm tốc từ từ trên một quãng dài, vậy là cú giật nhẹ đi nhiều', 'Let it lose speed bit by bit over a long distance, and the jolt is far gentler'), q('Túi khí, nệm nhảy cao, mũ bảo hiểm đều chơi chiêu này.', 'Airbags, high-jump mats and helmets all use this trick.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tay Lan không trả năng lượng lại, còn sợi dây thì bắn người lên.', 'The picture breaks at one point: hands give no energy back, while the cord flings you up again.'),
            { svg: figA2, alt: q('Bong bóng nước và bàn tay đỡ.', 'A water balloon and a catching hand.') }),
          {
            id: 'p10bj-a3', type: 'open', kind: 'explain',
            prompt: q('Anh của bạn con đã đứng trên cầu bungee, run quá, muốn thôi. Đám bạn phía sau hô: “Nhát! Nhảy đi!” Con nói gì với anh ấy?', 'Your friend’s older brother is on the bungee platform, shaking, and wants to stop. The gang behind shouts, “Coward! Jump!” What do you say to him?'),
            figure: { svg: figA3, alt: q('Người đứng trên cầu cao.', 'A person on a high platform.') },
            points: [
              q('Muốn dừng lúc nào cũng được, không cần giải thích.', 'You can stop at any time without explaining.'),
              q('Bị ép mà nhảy thì không phải là can đảm.', 'Jumping since others push you is not courage.'),
              q('Bệnh tim, lưng, mắt hay đang mang thai thì không nhảy.', 'No jumping with heart, back or eye trouble, or in pregnancy.')
            ],
            model: q('Con nói: “Anh xuống đi, đâu có sao. Tiền vé mất thì thôi, chân anh run vậy mà. Nói không trước mặt đám đông còn khó hơn nhảy đó.” Rồi con quay qua mấy anh kia: “Ai muốn nhảy thì lên mà nhảy, đừng hối người khác.”', 'I say, “Come down, it is fine. Forget the ticket money, your legs are shaking. Saying no in front of a crowd is harder than jumping.” Then I turn to the others: “If you want a jump, go and do it. Stop pushing people.”'),
            explain: q('Cách này dùng được cho mọi lần bị thách.', 'This works any time someone is dared.')
          }
        ],
        mission: q('Cột một cục đất sét nhỏ vào dây thun, thả từ mép bàn. Đo dây giãn dài nhất bao nhiêu. Thêm đất sét gấp đôi rồi đo lại.', 'Tie a small lump of clay to elastic and drop it from a table edge. Measure the longest stretch. Double the clay and measure again.')
      },
      review: {
        cards: [
          { id: 'p10bj-r1', front: q('Lúc dây còn chùng, người rơi thế nào?', 'How do they fall while the cord is slack?'), back: q('Gần như rơi tự do.', 'Almost in free fall.') },
          { id: 'p10bj-r2', front: q('Người nhảy nhanh nhất ở đâu?', 'Where is a jumper fastest?'), back: q('Chỗ lực dây bằng trọng lượng.', 'Where the pull equals the weight.') },
          { id: 'p10bj-r3', front: q('Ở điểm thấp nhất năng lượng nằm đâu?', 'Where is the energy at the lowest point?'), back: q('Trong sợi dây đang giãn.', 'In the stretched cord.') },
          { id: 'p10bj-r4', front: q('Vì sao mỗi lần nhún thấp dần?', 'Why do the bobs shrink?'), back: q('Năng lượng mất dần ra thành nhiệt.', 'Energy is slowly lost as heat.') },
          { id: 'p10bj-r5', front: q('Vì sao dây phải giãn được?', 'Why must the cord stretch?'), back: q('Để hãm trên quãng dài, lực nhỏ.', 'To brake over a long way with a small force.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
