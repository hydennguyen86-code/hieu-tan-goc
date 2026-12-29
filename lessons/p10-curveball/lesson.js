/* Lesson: p10-curveball — Cú sút vòng cung: bóng xoáy hất không khí sang một bên, phản lực đẩy ngang, hiệu ứng Magnus (Vật lí 10, động lực học, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-curveball/kick-lab'].model, D = M.draw;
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
  function bl(x, y, r) { return ball(x, y, r, WH) + '<path d="M' + x + ',' + (y - r * 0.42) + ' L' + (x + r * 0.4) + ',' + (y - r * 0.12) + ' L' + (x + r * 0.25) + ',' + (y + r * 0.36) + ' H' + (x - r * 0.25) + ' L' + (x - r * 0.4) + ',' + (y - r * 0.12) + ' Z" fill="' + INK + '"/>'; }
  function ar(x, y, w, c, t) { var s = w < 0 ? -1 : 1; return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 7 * s) + ',' + (y - 6) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 7 * s) + ',' + (y + 6), c, t || 4); }
  function av(x, y, h, c, t) { var s = h < 0 ? -1 : 1; return path('M' + x + ',' + y + ' V' + (y + h) + ' M' + (x - 6) + ',' + (y + h - 7 * s) + ' L' + x + ',' + (y + h) + ' L' + (x + 6) + ',' + (y + h - 7 * s), c, t || 4); }
  function spin(x, y, r) { return path('M' + (x + r) + ',' + (y - 4) + ' Q' + (x + r - 2) + ',' + (y - r) + ' ' + x + ',' + (y - r) + ' Q' + (x - r + 4) + ',' + (y - r) + ' ' + (x - r) + ',' + (y - 6) + ' M' + (x - r - 5) + ',' + (y - 15) + ' L' + (x - r) + ',' + (y - 5) + ' L' + (x - r + 9) + ',' + (y - 11), RD, 4); }
  function goal(x, y) { return path('M' + x + ',' + (y + 26) + ' V' + y + ' H' + (x + 38) + ' V' + (y + 26), DG, 5); }
  var figHook = q2(goal(90, 20) + rect(88, 58, 8, 16, BL, 2) + rect(98, 58, 8, 16, BL, 2) + rect(108, 58, 8, 16, BL, 2) + bl(74, 92, 10));

  /* learning part 1 */
  var figOff = mid(bl(106, 62, 26) + ar(56, 78, 24, OR, 6) + path('M106,20 V34 M106,90 V104', DG, 3));
  var figLayer = mid(bl(104, 64, 18) + spin(104, 64, 28) + path('M150,64 H128', DG, 2) + path('M96,95 Q112,99 124,90', BL, 4));
  var figSides = mid(bl(104, 62, 17) + path('M152,34 Q104,26 58,34 M67,27 L57,34 L67,40', BL, 6) + path('M152,92 Q104,98 80,92 M88,85 L79,92 L88,98', BL, 3));

  /* learning part 2 */
  var figPush = mid(bl(112, 58, 16) + av(112, 36, -20, RD, 5) + path('M92,64 Q76,70 66,92 M63,81 L65,93 L76,88', BL, 5));
  var figArc = mid(path('M58,96 Q104,90 128,64 Q144,46 148,24', GN, 5) + bl(60, 94, 8) + bl(148, 26, 8));
  var figSlow = mid(path('M56,50 H100', DG, 9) + path('M56,84 Q92,84 100,56', GN, 5) + bl(122, 52, 14) + spin(122, 52, 22));

  /* learning part 3 */
  var figSport = mid(ball(74, 44, 12, WH) + ball(74, 84, 12, '#a3e635') + rect(110, 34, 30, 34, RD, 14) + rect(121, 68, 8, 26, OR, 2));
  var figShip = mid('<path d="M58,78 H150 L138,100 H70 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="4"/>' + rect(76, 30, 15, 46, WH, 5) + rect(112, 30, 15, 46, WH, 5) + path('M74,24 Q84,14 94,22 M110,24 Q120,14 130,22', RD, 3));

  /* questions */
  var figC1 = q2(ball(76, 60, 20, OR) + ball(130, 60, 20, '#92400e'));
  var figC2 = q2(path('M58,96 H96 Q136,92 146,40', GN, 5) + bl(144, 34, 10));
  var figP1 = q2(bl(130, 38, 12) + path('M70,24 V64 L82,84 H98', SK, 11) + rect(74, 80, 28, 12, INK, 4));
  var figP2 = q2(rect(56, 84, 94, 7, GN, 1) + rect(100, 68, 5, 16, WH, 0) + ball(72, 44, 8, OR) + path('M58,38 Q66,28 78,32 M71,26 L79,32 L72,38', RD, 3));
  var figP3 = q2(path('M58,90 Q72,66 82,76 Q92,88 102,64 Q110,48 122,56', DG, 4) + bl(134, 48, 12));
  var figP4 = q2(bl(92, 62, 20) + ar(118, 62, 30, RD, 6));
  var figP5 = ABC;
  var figP6 = q2(path('M60,24 V98', DG, 4) + path('M60,98 Q64,52 104,30', GN, 5) + bl(110, 30, 9) + path('M66,20 H100', RD, 3));
  var figA1 = q2(ball(104, 44, 20, SK) + path('M92,40 L98,46 M98,40 L92,46 M110,40 L116,46 M116,40 L110,46', INK, 3) + rect(86, 66, 36, 34, BL, 8) + path('M74,24 L80,30 M134,24 L128,30 M104,12 V20', OR, 4));
  var figA2 = q2('<path d="M104,24 Q124,50 118,90 H90 Q84,50 104,24 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="4"/>' + path('M118,66 L144,84', '#78350f', 5) + rect(138, 80, 12, 16, '#78350f', 3));
  var figA3 = q2(ball(74, 50, 11, SK) + rect(62, 63, 24, 32, BL, 6) + bl(110, 88, 9) + ball(140, 50, 11, SK) + rect(128, 63, 24, 32, BL, 6));
  var figSummary = figPush;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-curveball',
    version: 1,
    minutes: 45,
    summary: q('Bóng xoáy kéo không khí quanh mình và hất nó sang một bên. Không khí đẩy lại, bóng cong về phía kia. Bóng càng nhẹ, càng xoáy, càng chậm thì cong càng gắt.', 'A spinning ball drags the air around it and throws it to one side. The air pushes back and the ball curves. Light, slow and fast-spinning balls curve most.'),
    terms: [q('hiệu ứng Magnus', 'Magnus effect'), q('xoáy', 'spin'), q('phản lực', 'reaction force'), q('gia tốc', 'acceleration')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KHOAN ĐÃ! SAO LẠI THẾ ?', verified: '2026-12-27', title: q('Vì sao sút xoáy bóng lại cong như quả chuối?', 'Why does a spinning shot bend like a banana? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=WFXKlkb1mUE' },
      { kind: 'video', lang: 'en', source: 'The Football Archive', verified: '2026-12-27', title: q('Vật lí của cú đá phạt Roberto Carlos (tiếng Anh)', 'The physics of Roberto Carlos’s free kick'), url: 'https://www.youtube.com/watch?v=BTpMy87mHjI' }
    ],
    steps: {
      hook: {
        scenario: q('Đá phạt. Ba bạn đứng làm hàng rào che kín khung thành. Nam chạy đà, quệt má trong bàn chân. Bóng bay vòng ra ngoài hàng rào, ai cũng tưởng ra ngoài sân. Rồi nó bẻ ngược vào, nằm gọn trong lưới.', 'A free kick. Three players form a wall and hide the goal. Nam runs up and brushes the ball with the inside of the foot. It swings out round the wall and everyone thinks it is going wide. Then it bends back and lands in the net.'),
        prompt: q('Ai đã đẩy ngang quả bóng giữa trời?', 'What pushed the ball sideways in mid-air?'),
        figure: { svg: figHook, alt: q('Khung thành, hàng rào ba người, quả bóng.', 'A goal, a wall of three players and a ball.') },
        options: [
          { text: q('Trọng lực của Trái Đất', 'The Earth’s gravity') },
          { text: q('Cái chân, từ lúc sút', 'The foot, from the kick') },
          { text: q('Không khí ở quanh nó', 'The air all around it') }
        ],
        answer: 2,
        reveal: q('Không khí ở quanh nó. Trọng lực chỉ kéo xuống. Cái chân thì đã ở lại phía sau. Ngoài hai thứ đó, thứ duy nhất chạm vào quả bóng là không khí. Nhờ bóng xoáy, không khí hai bên không còn đẩy đều nhau nữa.', 'The air all around it. Gravity pulls down, not sideways. The foot has been left behind. Apart from those, the one thing touching the ball is air. And since the ball spins, the air no longer pushes evenly on both sides.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-curveball/kick-lab',
        tasks: [
          { id: 'p10mg-t1', auto: true, text: q('Mở Cong nhiều hay ít. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Curves more or less. Get 4 cases right on the first guess.') },
          { id: 'p10mg-t2', auto: true, text: q('Mở Đá bóng an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Playing safely. Get 4 cases right on the first guess.') },
          { id: 'p10mg-t3', auto: false, text: q('Thả một ống giấy vệ sinh rỗng lăn khỏi mép bàn dốc. Nó rơi thẳng hay cong vào phía dưới bàn? Làm ba lần. Rồi đánh dấu.', 'Let an empty toilet-roll tube roll off a sloping table. Does it drop straight or curve back under the table? Try three times. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bóng xoáy và không khí', 'A spinning ball and the air'), items: [
              { svg: figOff, alt: q('Mũi tên cam chạm dưới tâm quả bóng.', 'An orange arrow hitting below the ball’s centre.'), text: q('Chạm **lệch tâm** thì bóng vừa **bay** vừa **xoáy**. Chạm càng lệch, xoáy càng nhiều.', 'A touch **off centre** makes the ball **fly** and **spin**. The further off, the more spin.') },
              { svg: figLayer, alt: q('Quả bóng có mũi tên đỏ xoáy và nét xanh sát mặt.', 'A ball with a red spin arrow and blue lines at its skin.'), text: q('Mặt bóng hơi ráp. Nó **kéo theo** một **lớp không khí mỏng** quay cùng.', 'The ball’s skin is slightly rough. It **drags along** a **thin layer of air** as it turns.') },
              { svg: figSides, alt: q('Trên luồng xanh dày dài, dưới luồng mỏng ngắn.', 'A long thick stream above, a short thin one below.'), text: q('Một bên, mặt bóng quay **cùng chiều** luồng gió: khí đi **nhanh**. Bên kia **ngược chiều**: khí **chậm lại**.', 'On one side the skin moves **with** the wind: air goes **fast**. On the other it moves **against**: air is **slowed**.') }
          ] },
          { type: 'check', question: mc('p10mg-c1', 'predict',
            q('Một quả bóng nhựa rất nhẹ và một quả bóng da to bằng nhau, bay cùng tốc độ, xoáy như nhau. Quả nào cong hơn?', 'A very light plastic ball and a leather ball are the same size, fly at the same speed and spin alike. Which curves more?'),
            [
              [q('Quả da', 'The leather one'), q('Cùng một lực thì vật nặng đổi hướng dễ hay khó?', 'With one force, do heavy things turn easily?')],
              [q('Quả nhựa', 'The plastic one'), q('Lực gần như nhau mà khối lượng nhỏ, nên gia tốc lớn.', 'The force is about the same but the mass is small, so it accelerates more.'), true],
              [q('Bằng nhau', 'They tie'), q('Lực bằng nhau thì gia tốc có bằng nhau không?', 'Do equal forces mean equal acceleration?')],
              [q('Quả nào được khen nhiều hơn thì mắc cỡ quay đi chỗ khác, cho nên phải hỏi khán giả trước đã', 'The one that gets more praise blushes and turns away, so you need to ask the crowd first'), q('Bóng có biết mắc cỡ không?', 'Can a ball blush?')]
            ],
            q('Bóng nhựa ở bãi biển vì vậy bay loạn hết cả lên.', 'That is why beach balls fly all over the place.'),
            { svg: figC1, alt: q('Hai quả bóng cam và nâu bằng cỡ.', 'An orange and a brown ball of equal size.') }) },
          { type: 'chain', title: q('Lực đẩy ngang', 'The sideways push'), items: [
              { svg: figPush, alt: q('Luồng xanh bẻ xuống sau bóng, mũi tên đỏ đi lên.', 'A blue stream bending down behind, a red arrow up.'), text: q('Luồng khí sau bóng bị **bẻ lệch sang một bên**. Theo định luật III, không khí **đẩy bóng sang bên kia**.', 'The stream behind is **bent to one side**. By the third law, the air **pushes the ball the other way**.') },
              { svg: figArc, alt: q('Đường cong xanh nối hai quả bóng.', 'A green curve joining two balls.'), text: q('Lực này **vuông góc** với đường bay, nên nó **đổi hướng** bóng. Đó là **hiệu ứng Magnus**.', 'The push is at **right angles** to the path, so it **turns** the ball. This is the **Magnus effect**.') },
              { svg: figSlow, alt: q('Quả bóng xoáy và đường xanh cong gắt.', 'A spinning ball and a sharply curved green path.'), text: q('**Xoáy nhiều** thì lực ngang **lớn hơn**. Muốn bóng cong đẹp, cầu thủ tập **quệt**, không chỉ tập **mạnh**.', '**More spin** means a **bigger** side push. For a lovely curve, players practise **brushing**, not just **power**.') }
          ] },
          { type: 'check', question: mc('p10mg-c2', 'explain',
            q('Nhiều cú sút xa lúc đầu bay gần như thẳng, tới gần cuối mới bẻ gắt làm thủ môn chới với. Vì sao?', 'Many long shots fly almost straight at first, then hook sharply near the end and fool the keeper. Why?'),
            [
              [q('Gió ở gôn mạnh hơn', 'It is windier by the goal'), q('Sân nào cũng có gió đúng chỗ đó sao?', 'Is every pitch windy right there?')],
              [q('Thủ môn hút bóng lại', 'The keeper attracts it'), q('Thủ môn có lực hút nào kéo được bóng?', 'What pull could a keeper have?')],
              [q('Bóng chậm mà còn xoáy', 'It slows but still spins'), q('Đi chậm lại thì cùng một lực ngang bẻ hướng được nhiều hơn.', 'At lower speed the side push turns it more sharply.'), true],
              [q('Quả bóng chợt nhớ ra mình để quên chìa khoá bên cột trái nên vội vàng quẹo lại lấy', 'The ball suddenly remembers leaving its keys by the left post and hurriedly swerves back for them'), q('Bóng có chìa khoá không?', 'Does a ball own keys?')]
            ],
            q('Thủ môn giỏi nhìn chiều xoáy ngay lúc bóng rời chân.', 'Good keepers read the spin the moment the ball leaves the foot.'),
            { svg: figC2, alt: q('Đường xanh thẳng rồi bẻ lên ở cuối.', 'A green path, straight and then bending up.') }) },
          { type: 'chain', title: q('Ở chỗ khác', 'Elsewhere'), items: [
              { svg: figSport, alt: q('Bóng trắng, bóng xanh nõn và vợt đỏ.', 'A white ball, a lime ball and a red bat.'), text: q('**Bóng bàn, quần vợt, bóng chuyền** đều dùng xoáy. Xoáy tới thì bóng **chúi**, xoáy lùi thì bóng **lơ lửng lâu**.', '**Table tennis, tennis, volleyball** all use spin. Topspin makes a ball **dive**, backspin makes it **float**.') },
              { svg: figShip, alt: q('Con tàu xanh có hai ống trụ trắng quay.', 'A blue ship with two spinning white cylinders.'), text: q('Có con tàu dựng **ống trụ quay** thay buồm. Gió thổi ngang ống tạo lực **đẩy tàu đi tới**.', 'Some ships carry **spinning cylinders** as sails. Wind across them makes a force that **drives the ship on**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi lực ngang không đổi. Thật ra nó đổi theo tốc độ, độ xoáy và cả đường may trên bóng.', 'We treat the side force as constant. In truth it changes with speed, spin and even the seams.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: vật này đi cong, vậy cái gì đang chạm vào nó và đẩy ngang?', 'Ask: this thing curves, so what is touching it and pushing sideways?') },
        keyPoints: [
          { svg: figOff, alt: q('Chạm lệch tâm thì bóng xoáy.', 'An off-centre touch makes spin.'), text: q('Trúng tâm thì hầu như không.', 'Dead centre gives almost none.') },
          { svg: figPush, alt: q('Hất khí một bên, bóng đi bên kia.', 'Air goes one way, ball the other.'), text: q('Định luật III Newton.', 'Newton’s third law.') },
          { svg: figArc, alt: q('Đi cong là có lực ngang.', 'A curved path needs a side force.'), text: q('Không lực thì đi thẳng.', 'With no force it goes straight.') }
        ],
        links: [
          { lesson: 'p10-action-reaction', note: q('Con đã biết lực luôn đi thành cặp. Quả bóng đẩy không khí sang một bên, không khí đẩy lại quả bóng.', 'You know forces come in pairs. The ball pushes air one way and the air pushes the ball back.') }
        ]
      },
      practice: {
        questions: [
          mc('p10mg-p1', 'find-error',
            q('Bạn nói: “Cầu thủ vung chân theo đường cong nên bóng cứ thế bay theo đường cong của chân.” Nhầm ở đâu?', 'A friend says, “The player swings the leg in a curve, so the ball simply follows the curve of the leg.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Bóng rời chân rồi thì chân còn chạm vào nó không?', 'Once it leaves, does the foot still touch it?')],
              [q('Chân luôn vung thẳng', 'Legs swing straight'), q('Con quay chậm một cú sút xem có thẳng không?', 'Watch one in slow motion. Is it straight?')],
              [q('Bóng không hề cong', 'Balls never curve'), q('Con đã thấy bóng vòng qua hàng rào chưa?', 'Ever seen one go round a wall of players?')],
              [q('Rời chân là hết lực của chân; từ đó thứ bẻ hướng bóng là không khí mà quả bóng đang xoáy hất đi', 'Once it leaves, the foot does nothing more; what turns the ball is the air that its spinning skin throws aside'), q('Theo quán tính thì nó phải đi thẳng. Cong là vì có lực ngang.', 'By inertia it should go straight. A curve needs a side force.'), true]
            ],
            q('Vật nào đi cong cũng vậy: phải tìm cho ra ai đang đẩy ngang nó.', 'It is so for anything that curves: find what is pushing it sideways.'),
            { svg: figP1, alt: q('Bàn chân đã duỗi và quả bóng ở xa.', 'A stretched foot with the ball already away.') }),
          mc('p10mg-p2', 'what-if',
            q('Đánh bóng bàn, Lan miết vợt cho phần TRÊN của bóng xoáy tới phía trước. So với quả không xoáy cùng tốc độ thì sao?', 'In table tennis Lan brushes the ball so that its TOP spins forwards. Compared with a ball at the same speed without spin, what happens?'),
            [
              [q('Bay xa hơn', 'It flies further'), q('Không khí bị hất lên hay hất xuống?', 'Is the air thrown up or down?')],
              [q('Lệch sang trái', 'It drifts left'), q('Trục xoáy đang nằm ngang hay thẳng đứng?', 'Is the spin axis level or upright?')],
              [q('Cắm xuống sớm', 'It dips down early'), q('Không khí bị hất lên, nên bóng bị đẩy xuống bàn.', 'Air is thrown upwards, so the ball is pushed down.'), true],
              [q('Chóng mặt quá nên xin nghỉ giữa trận, ngồi xuống mép bàn uống một ly nước cam rồi mới đánh tiếp', 'So dizzy that it asks for a break, sits on the table edge and drinks orange juice before playing on'), q('Bóng bàn có uống nước cam không?', 'Do balls drink juice?')]
            ],
            q('Nhờ vậy người chơi dám đánh rất mạnh mà bóng vẫn vào bàn.', 'This lets players hit very hard and still land it on the table.'),
            { svg: figP2, alt: q('Bàn xanh, bóng cam có mũi tên xoáy.', 'A green table and an orange ball with a spin arrow.') }),
          mc('p10mg-p3', 'explain',
            q('Có kiểu sút làm bóng gần như không xoáy, vậy mà nó lắc qua lắc lại, thủ môn rất khó đoán. Vì sao?', 'One kind of shot leaves the ball with hardly any spin, yet it wobbles from side to side and is very hard to read. Why?'),
            [
              [q('Bóng bị xì hơi', 'It is losing air'), q('Sao đá quả khác vẫn y như vậy?', 'Why does another ball do it too?')],
              [q('Không có chiều xoáy cố định, luồng khí sau lưng bóng tách lúc bên này lúc bên kia, đẩy nó đổi hướng', 'With no steady spin, the air behind the ball breaks away now on one side, now on the other, and keeps nudging it'), q('Xoáy đều thì lực ngang giữ một phía; không xoáy thì lực đổi phía.', 'Steady spin keeps the push on one side; no spin lets it swap.'), true],
              [q('Trái Đất rung', 'The Earth shakes'), q('Khán giả có thấy rung không?', 'Does the crowd feel it?')],
              [q('Thủ môn nhìn nhầm', 'The keeper imagines it'), q('Máy quay có thấy bóng lắc không?', 'Does the camera see it wobble?')]
            ],
            q('Kiểu sút này khó tập, vì lệch tâm một chút là bóng xoáy ngay.', 'It is hard to learn, as the slightest off-centre touch adds spin.'),
            { svg: figP3, alt: q('Đường xám lắc lư dẫn tới quả bóng.', 'A grey wobbling path leading to a ball.') }),
          {
            id: 'p10mg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Quả bóng nặng 0,45 kg đang bay thì chịu lực ngang 3,6 N từ không khí. Gia tốc ngang của nó là bao nhiêu?', 'A 0.45 kg ball in flight gets a sideways push of 3.6 N from the air. What is its sideways acceleration?'),
            figure: { svg: figP4, alt: q('Quả bóng và mũi tên đỏ sang ngang.', 'A ball with a red arrow to the side.') },
            answer: 8, tolerance: 0, unit: q('m/s²', 'm/s²'),
            commonErrors: [
              { value: 1.62, feedback: q('Con nhân rồi. Khối lượng lớn thì gia tốc phải nhỏ.', 'You multiplied. More mass must mean less acceleration.') },
              { value: 80, feedback: q('Dư một số không. Kiểm lại dấu phẩy.', 'One zero too many. Check the decimal point.') }
            ],
            wrongFeedback: q('Định luật II Newton nối lực với gia tốc.', 'Newton’s second law links force and acceleration.'),
            hint: q('a = F : m.', 'a = F ÷ m.'),
            explain: q('So với gia tốc rơi tự do thì cũng gần bằng. Lực này không nhỏ đâu!', 'That is close to free-fall acceleration. Not a small push at all!')
          },
          {
            id: 'p10mg-p5', type: 'order', kind: 'predict',
            prompt: q('Từ cú chạm tới đường cong: xếp thứ tự.', 'From touch to curve: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chân chạm lệch khỏi tâm bóng', 'The foot hits off centre') },
              { text: q('Bóng vừa bay vừa xoáy', 'The ball flies and spins') },
              { text: q('Không khí bị hất sang một phía', 'Air is thrown to one side') },
              { text: q('Bóng bị đẩy về phía ngược lại', 'The ball is pushed the other way') }
            ],
            wrongFeedback: q('Lúc nào bóng có được độ xoáy?', 'When does the ball gain its spin?'),
            hint: q('Chạm, xoáy, hất, đẩy.', 'Touch, spin, throw, push.'),
            explain: q('Hai bước cuối xảy ra cùng lúc, suốt đường bay.', 'The last two happen together, all through the flight.')
          },
          mc('p10mg-p6', 'compute',
            q('Bóng có gia tốc ngang 5 m/s² trong suốt 0,8 giây bay. Lúc rời chân nó chưa có vận tốc ngang. Nó lệch ngang bao nhiêu?', 'The ball has a sideways acceleration of 5 m/s² for its whole 0.8 second flight. It leaves the foot with no sideways speed. How far does it drift?'),
            [
              [q('1,6 m', '1.6 m'), q('Một nửa gia tốc nhân bình phương thời gian.', 'Half the acceleration times time squared.'), true],
              [q('3,2 m', '3.2 m'), q('Con quên một nửa.', 'You left out the half.')],
              [q('2,0 m', '2.0 m'), q('Con quên bình phương thời gian.', 'You did not square the time.')],
              [q('4,0 m', '4.0 m'), q('Đó là vận tốc ngang lúc cuối, chưa phải quãng đường.', 'That is the final sideways speed, not a distance.')]
            ],
            q('Đủ để vòng qua hàng rào ba người.', 'Enough to go round a wall of three players.'),
            { svg: figP6, alt: q('Đường xanh lệch khỏi vạch thẳng xám.', 'A green path leaving a straight grey line.') })
        ]
      },
      apply: {
        intro: q('Cú va đầu, chiếc xuồng ba lá, và quả phạt đền sút hỏng.', 'A clash of heads, a small boat and a missed penalty.'),
        questions: [
          mc('p10mg-a1', 'real-world',
            q('Nam đánh đầu trúng đầu bạn khác, ngồi thụp xuống. Một lát sau Nam nói nhức đầu, buồn nôn, mà vẫn đòi đá tiếp. Đội nên làm gì?', 'Nam bumps heads with another player and drops down. Soon Nam has a headache and feels sick, but still wants to play on. What should the team do?'),
            [
              [q('Cho Nam nghỉ hẳn trận này, báo người lớn đưa đi khám ngay', 'Take Nam off for good, and tell an adult to get medical help right away'), q('Nhức đầu và buồn nôn sau va đập có thể là chấn thương não.', 'Headache and sickness after a blow can mean a brain injury.'), true],
              [q('Cho đá tiếp thêm mười phút', 'Let Nam play ten more minutes'), q('Nếu bị va thêm lần nữa thì sao?', 'What if there is a second blow?')],
              [q('Để Nam đi ngủ một mình', 'Let Nam sleep alone'), q('Nặng lên thì ai thấy mà gọi 115?', 'If it gets worse, who will call 115?')],
              [q('Bầu Nam làm cầu thủ dũng cảm nhất, khiêng đi một vòng quanh sân cho mọi người vỗ tay', 'Vote Nam the bravest player and carry Nam around the pitch while everybody claps'), q('Vỗ tay có làm não hết sưng không?', 'Does clapping heal a brain?')]
            ],
            q('Lơ mơ, nói lộn xộn, ói nhiều hoặc co giật thì gọi 115.', 'Drowsiness, muddled speech, repeated vomiting or a fit: call 115.'),
            { svg: figA1, alt: q('Cầu thủ áo xanh bị choáng.', 'A dazed player in a blue shirt.') }),
          mc('p10mg-a2', 'connect',
            q('Ngồi xuồng ba lá, Lan gạt mái dầm đẩy nước sang phải. Mũi xuồng quay sang trái. Giống điều gì trong bài?', 'In a small wooden boat Lan sweeps the paddle and pushes water to the right. The bow swings left. What in the lesson is this like?'),
            [
              [q('Bóng nhẹ cong hơn', 'Light balls curving more'), q('Ở đây có so hai chiếc xuồng không?', 'Are two boats compared?')],
              [q('Bóng chậm dần', 'A ball slowing down'), q('Xuồng có đang chậm lại không?', 'Is the boat slowing?')],
              [q('Sút trúng tâm', 'Hitting dead centre'), q('Có ai đá cái gì không?', 'Is anyone kicking?')],
              [q('Hất chất lỏng hay chất khí quanh mình sang một bên thì chính mình bị đẩy về bên kia', 'Throw the fluid around you to one side and you yourself get pushed towards the other'), q('Định luật III Newton: đẩy ai thì bị người ấy đẩy lại.', 'Newton’s third law: push something and it pushes back.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: Lan dùng sức để gạt nước, còn quả bóng hất không khí bằng độ xoáy có sẵn.', 'The picture breaks at one point: Lan uses muscle on the water, while the ball uses spin it already has.'),
            { svg: figA2, alt: q('Chiếc xuồng cam và mái dầm.', 'An orange boat with a paddle.') }),
          {
            id: 'p10mg-a3', type: 'open', kind: 'explain',
            prompt: q('Trận chung kết, bạn con sút hỏng quả phạt đền, cả đội thua. Vài bạn nói: “Tại nó hết.” Bạn ngồi một mình ở góc sân. Con làm gì, nói gì?', 'In the final your friend misses the penalty and the team loses. Some say, “It is all their fault.” Your friend sits alone in a corner. What do you do and say?'),
            figure: { svg: figA3, alt: q('Hai bạn áo xanh và quả bóng nằm giữa.', 'Two in blue shirts with the ball between them.') },
            points: [
              q('Tới ngồi cạnh, không cần nói ngay.', 'Go and sit close by; words can wait.'),
              q('Nhắc cả đội: thua là chuyện của mười một người.', 'Remind the team: eleven people lost, not one.'),
              q('Hẹn bạn cùng tập lại, khi bạn sẵn sàng.', 'Offer to practise together when they feel ready.')
            ],
            model: q('Con ngồi xuống kế bên, đưa bạn chai nước. Rồi con quay ra nói với mấy đứa kia: “Cả trận mình cũng bỏ lỡ bốn, năm trái chứ đâu riêng gì nó.” Lát sau con hỏi bạn: “Chiều thứ Bảy ra sân không? Tao bắt gôn cho mày sút.”', 'I sit down next to my friend and hand over a bottle of water. Then I turn to the others: “We all missed chances today, not just one of us.” A little later I ask, “Fancy the pitch on Saturday afternoon? I will keep goal and you shoot.”'),
            explain: q('Dám nhận sút quả đó đã là can đảm rồi.', 'Stepping up to take it was already brave.')
          }
        ],
        mission: q('Ra sân, tập quệt lòng bàn chân vào một bên quả bóng nhẹ. Nhờ bạn quay phim từ phía sau. Bóng cong về bên nào so với chỗ con chạm?', 'On a pitch, practise brushing one side of a light ball with the inside of your foot. Have a friend film from behind. Which way does it curve from where you touched it?')
      },
      review: {
        cards: [
          { id: 'p10mg-r1', front: q('Vì sao bóng xoáy bay cong?', 'Why does a spinning ball curve?'), back: q('Nó hất không khí sang một bên và bị đẩy lại.', 'It throws air aside and is pushed back.') },
          { id: 'p10mg-r2', front: q('Bóng nhẹ hay nặng cong hơn?', 'Do light or heavy balls curve more?'), back: q('Nhẹ, vì gia tốc lớn hơn.', 'Light, as they accelerate more.') },
          { id: 'p10mg-r3', front: q('Vì sao cuối đường bay cong gắt hơn?', 'Why is the curve sharper at the end?'), back: q('Bóng chậm lại mà vẫn còn xoáy.', 'It has slowed yet still spins.') },
          { id: 'p10mg-r4', front: q('Xoáy tới trong bóng bàn làm gì?', 'What does topspin do?'), back: q('Đẩy bóng cắm xuống bàn.', 'It pushes the ball down.') },
          { id: 'p10mg-r5', front: q('Va đầu rồi buồn nôn thì sao?', 'Sick after a knock on the head?'), back: q('Nghỉ hẳn, báo người lớn, đi khám.', 'Stop, tell an adult, get seen.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
