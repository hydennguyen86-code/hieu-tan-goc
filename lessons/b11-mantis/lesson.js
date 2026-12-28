/* Lesson: b11-mantis — Cú đấm của tôm tít: cơ co chậm, chốt, lò xo ở vỏ, bọt hơi (Sinh học 11, cơ và vận động, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-mantis/punch-lab'].model, D = M.draw;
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
  function spring(x1, x2, y) { var d = 'M' + x1 + ',' + y, n = 6, s = (x2 - x1) / n; for (var i = 1; i < n; i++) { d += ' L' + (x1 + s * i) + ',' + (y + (i % 2 ? -11 : 11)); } return path(d + ' L' + x2 + ',' + y, RD, 4); }
  function club(x, y) { return ball(x, y, 13, OR); }
  function shrimp() { return '<path d="M56,66 Q60,38 92,40 L124,48 Q136,62 122,74 L88,82 Q62,84 56,66 Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="4"/>' + ball(118, 42, 6, WH) + path('M120,66 L132,82', INK, 5) + ball(140, 88, 9, OR); }
  var figHook = q2(shrimp());

  /* learning part 1 */
  var figMuscle = mid('<path d="M58,62 Q104,22 150,62 Q104,102 58,62 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="4"/>' + path('M78,62 H130 M88,50 H120 M88,74 H120', RD, 3));
  var figLatch = mid(path('M58,82 H112 V62', INK, 6) + path('M150,42 H120 V66', BL, 6) + ball(150, 42, 6, BL));
  var figSpring = mid(path('M58,24 V100', INK, 6) + spring(62, 116, 62) + path('M120,34 V92', INK, 6) + path('M152,62 H132 M139,54 L131,62 L139,70', BL, 4));

  /* learning part 2 */
  var figSwing = mid(path('M66,94 L100,62', INK, 7) + ball(66, 94, 6, DG) + club(110, 52) + path('M66,34 Q80,26 92,32 M58,50 Q66,42 76,46', BL, 4));
  var figBubble = mid(club(72, 62) + rect(126, 26, 24, 76, GY, 4) + ball(106, 44, 7, SB) + ball(110, 64, 9, SB) + ball(106, 84, 6, SB));
  var figBurst = mid(ball(104, 62, 9, SB) + path('M104,40 V22 M104,84 V102 M82,62 H64 M126,62 H144 M88,46 L76,34 M120,46 L132,34 M88,78 L76,90 M120,78 L132,90', RD, 4));

  /* learning part 3 */
  var figLayer = mid([28, 46, 64, 82].map(function (y, i) { return rect(62, y, 84, 15, i === 0 ? WH : OR, 2, INK, 3); }).join('') + path('M70,53 H138', INK, 2) + path('M72,75 L84,68 M96,75 L108,68 M120,75 L132,68', INK, 2) + path('M80,85 V94 M104,85 V94 M128,85 V94', INK, 2));
  var figMoult = mid(ball(76, 62, 17, GY) + path('M98,62 H112 M106,55 L113,62 L106,69', INK, 4) + ball(136, 62, 17, OR));

  /* questions */
  var figC1 = q2(path('M58,86 H112 V64', INK, 6) + path('M150,46 H120 V70', BL, 6) + rect(96, 20, 44, 18, RD, 4));
  var figC2 = q2(club(74, 34) + '<path d="M96,96 Q92,58 122,56 Q150,58 148,96 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + path('M122,82 Q112,80 114,72 Q124,66 132,74', INK, 3));
  var figP1 = q2(shrimp());
  var figP2 = q2(path('M58,86 Q70,78 82,86 Q94,94 106,86 Q118,78 130,86 Q142,94 150,86', BL, 5) + club(104, 40));
  var figP3 = q2('<ellipse cx="104" cy="58" rx="28" ry="18" fill="' + DG + '" stroke="' + INK + '" stroke-width="4"/>' + ball(76, 50, 9, DG) + path('M112,76 L130,86 L116,100 M96,76 L88,94', INK, 5));
  var figP4 = q2(ball(104, 62, 34, WH) + path('M104,62 V38 M104,62 L122,72', INK, 5));
  var figP5 = ABC;
  var figP6 = q2(path('M104,24 V92 M66,40 H142 M84,98 H124', INK, 5) + path('M66,40 V58 M142,40 V58', INK, 3) + rect(56, 58, 20, 14, GN, 3) + rect(132, 58, 20, 14, GY, 2));
  var figA1 = q2('<path d="M58,50 H150 L138,98 H70 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="4"/>' + '<ellipse cx="104" cy="74" rx="24" ry="9" fill="' + GN + '" stroke="' + INK + '" stroke-width="3"/>' + path('M104,14 V34 M96,27 L104,36 L112,27', RD, 4));
  var figA2 = q2(rect(62, 52, 68, 20, SB, 6) + rect(50, 57, 12, 10, RD, 2) + '<path d="M130,54 L148,62 L130,70 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>');
  var figA3 = q2(rect(58, 26, 92, 72, SB, 3) + '<ellipse cx="92" cy="54" rx="13" ry="8" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M105,54 L116,46 V62 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + '<ellipse cx="122" cy="84" rx="16" ry="6" fill="' + GN + '" stroke="' + INK + '" stroke-width="3"/>');
  var figSummary = figSpring;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-mantis',
    version: 1,
    minutes: 45,
    summary: q('Tôm tít nạp sức chậm vào phần vỏ đàn hồi, cài chốt rồi nhả ra trong nháy mắt. Chuỳ vung nhanh đến mức nước hoá thành bọt.', 'A mantis shrimp loads energy slowly into springy shell, latches it, then lets go in a blink. The club is so fast that water turns to bubbles.'),
    terms: [q('cơ co', 'muscle contraction'), q('đàn hồi', 'elastic'), q('chốt', 'latch'), q('bọt hơi', 'vapour bubble')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa Học 1 Phút', verified: '2026-12-27', title: q('Tôm tít đấm: sức đó từ đâu ra?', 'Where does its punch come from? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=FFfSWZ7WAa4' },
      { kind: 'video', lang: 'en', source: 'Physics Girl', verified: '2026-12-27', title: q('Cú đấm của tôm tít quay chậm (tiếng Anh)', 'A mantis shrimp punch in slow motion'), url: 'https://www.youtube.com/watch?v=m78_sOEadC8' }
    ],
    steps: {
      hook: {
        scenario: q('Nam áp mặt vào bể kính ở thuỷ cung. Một con tôm sặc sỡ dài bằng bàn tay bò tới con ốc. “Cốc!” Nam chưa kịp chớp mắt thì vỏ ốc đã vỡ một mảng. Cái chân của nó gập lại như cũ, y như chưa có gì xảy ra.', 'Nam presses close to an aquarium tank. A bright shrimp as long as a hand creeps up to a snail. “Tock!” Before Nam can blink, a piece of the shell is broken off. The shrimp’s limb is folded again as if nothing had happened.'),
        prompt: q('Sao cái chân nhỏ đấm mạnh dữ vậy?', 'How can a small limb hit so hard?'),
        figure: { svg: figHook, alt: q('Con tôm tít có cái chuỳ màu cam.', 'A mantis shrimp with an orange club.') },
        options: [
          { text: q('Nó nặng hơn mình tưởng nhiều', 'It is far heavier than it looks') },
          { text: q('Nó hút nước rồi phun ra', 'It sucks in water and squirts it') },
          { text: q('Nó nạp sức trước rồi mới nhả', 'It loads up first, then lets go') }
        ],
        answer: 2,
        reveal: q('Nó nạp sức trước rồi mới nhả. Bắp cơ co chậm, uốn cong một phần vỏ cứng như người kéo cung. Một cái chốt giữ lại. Khi chốt mở, toàn bộ sức đó tuôn ra trong nháy mắt.', 'It loads up first, then lets go. A slow muscle bends a stiff part of the shell, like an archer drawing a bow. A latch holds it. When the latch opens, all that energy pours out in a blink.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-mantis/punch-lab',
        tasks: [
          { id: 'b11mt-t1', auto: true, text: q('Mở Cú đấm mạnh hay yếu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stronger or weaker punch. Get 4 cases right on the first guess.') },
          { id: 'b11mt-t2', auto: true, text: q('Mở Đi biển an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Safe by the sea. Get 4 cases right on the first guess.') },
          { id: 'b11mt-t3', auto: false, text: q('Bóp cái kẹp phơi đồ thật chậm rồi thả ra. Lúc bóp hay lúc nhả nhanh hơn? Nhớ đừng kẹp vào tay. Rồi đánh dấu.', 'Squeeze a clothes peg very slowly, then let go. Which is faster, squeezing or release? Keep fingers clear. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nạp sức', 'Loading up'), items: [
              { svg: figMuscle, alt: q('Bắp cơ hình thoi có các sợi.', 'A spindle-shaped muscle with fibres.'), text: q('Trong đốt chân to có **bắp cơ khoẻ** nhưng **co chậm**. Một mình nó không thể đấm nhanh.', 'The thick part of the limb holds a **strong** but **slow muscle**. Alone it could not punch fast.') },
              { svg: figLatch, alt: q('Hai cái móc cài vào nhau.', 'Two hooks caught together.'), text: q('Trước khi đấm, một **cái chốt** cài lại, giữ cho cái chân **chưa bung ra**.', 'Before a strike a **latch** catches and keeps the limb **from flying out**.') },
              { svg: figSpring, alt: q('Lò xo bị ép vào tường.', 'A spring pressed against a wall.'), text: q('Cơ cứ co, **uốn cong** một phần **vỏ cứng**. Phần vỏ đó tích năng lượng như **lò xo**.', 'The muscle keeps pulling and **bends** a stiff part of the **shell**. It stores energy like a **spring**.') }
          ] },
          { type: 'check', question: mc('b11mt-c1', 'predict',
            q('Con tôm tít đã nạp sức đầy. Giả sử cái chốt bị kẹt, không mở được. Cái chân sẽ ra sao?', 'A mantis shrimp is fully loaded. Suppose the catch jams and cannot open. What will the limb do?'),
            [
              [q('Bật ra như thường', 'It fires as usual'), q('Lúc này cái gì đang giữ chân lại?', 'What is holding the limb now?')],
              [q('Đứng im', 'It stays still'), q('Sức vẫn nằm trong phần vỏ bị uốn cong.', 'The energy stays in the bent shell.'), true],
              [q('Rụng ra', 'It falls off'), q('Mắc kẹt có làm đứt chân không?', 'Does jamming cut the limb?')],
              [q('Con tôm bực mình gọi thợ sửa khoá tới, trả công bằng hai con cua rồi mới đi ăn sáng được', 'The cross shrimp phones a locksmith, pays with two crabs and can at last go out for breakfast'), q('Dưới biển có thợ sửa khoá không?', 'Are there locksmiths under the sea?')]
            ],
            q('Chưa nhả thì chưa có chuyển động, dù đã tích rất nhiều sức.', 'Until release there is no motion, however much is stored.'),
            { svg: figC1, alt: q('Cái chốt bị một thanh đỏ chặn.', 'A catch blocked by a red bar.') }) },
          { type: 'chain', title: q('Nhả ra', 'Letting go'), items: [
              { svg: figSwing, alt: q('Cái chuỳ vung theo vòng cung.', 'A club swinging in an arc.'), text: q('Chốt mở, chuỳ vung tới với tốc độ **12–23 m/s** ngay trong nước. Có loài nhanh, loài chậm hơn.', 'The latch opens. The club swings at **12–23 m/s**, in water. Some are faster than others.') },
              { svg: figBubble, alt: q('Bọt nước giữa cái chuỳ và tấm vỏ.', 'Bubbles between a club and a shell.'), text: q('Nhanh quá thì áp suất nước **tụt xuống**. Nước hoá hơi thành **bọt**, dù không hề nóng lên.', 'At that speed water pressure **drops**. Water turns to vapour **bubbles**, though it was never heated.') },
              { svg: figBurst, alt: q('Bọt nước và các tia đỏ quanh nó.', 'A bubble with red rays around it.'), text: q('Bọt **xẹp xuống** rất nhanh, tạo thêm **một cú đập nữa** ngay sau cú đấm.', 'The bubbles **collapse** in an instant and give **a second blow** right after the punch.') }
          ] },
          { type: 'check', question: mc('b11mt-c2', 'explain',
            q('Cú đấm chỉ sượt sát vỏ ốc, không chạm vào. Vậy mà con ốc vẫn bị một cú rung mạnh. Vì sao?', 'A strike just misses a snail’s shell and never touches it. Yet the snail gets a hard jolt. Why?'),
            [
              [q('Nó sợ quá', 'It was scared'), q('Sợ có làm vỏ rung lên không?', 'Does fear shake a shell?')],
              [q('Ánh sáng đẩy nó', 'Light pushed it'), q('Ánh sáng có mạnh đến vậy không?', 'Is light that strong?')],
              [q('Bọt nổ sát bên', 'Bubbles burst close by'), q('Bọt xẹp xuống tạo sóng va vào vỏ.', 'Collapsing bubbles send a shock into the shell.'), true],
              [q('Tiếng hét “trúng nè” của con tôm to đến nỗi con ốc tưởng mình bị đấm thiệt nên tự lăn ra', 'The shrimp yells “got you” so loudly that the snail believes it was hit and rolls over by itself'), q('Con tôm có biết hét không?', 'Can a shrimp yell?')]
            ],
            q('Cánh quạt tàu thuỷ cũng bị loại bọt này ăn mòn.', 'Bubbles like these also wear away ship propellers.'),
            { svg: figC2, alt: q('Cái chuỳ ở gần con ốc.', 'A club near a snail.') }) },
          { type: 'chain', title: q('Sao chuỳ không vỡ?', 'Why the club survives'), items: [
              { svg: figLayer, alt: q('Lớp ngoài trắng, bên dưới là các lớp sợi theo hướng khác nhau.', 'A white outer layer over fibre layers running in different directions.'), text: q('Mặt ngoài **rất cứng**. Bên dưới là nhiều **lớp sợi xoay dần**, làm vết nứt phải đi vòng.', 'The outside is **very hard**. Beneath, **fibre layers turn** step by step, so a crack must wind around.') },
              { svg: figMoult, alt: q('Chuỳ xám cũ, chuỳ cam mới.', 'An old grey club and a new orange one.'), text: q('Chuỳ mòn dần sau nhiều cú đấm. **Lột xác** xong, con tôm có **chuỳ mới**.', 'The club wears down after many strikes. After **moulting**, the shrimp has **a new one**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Lò xo thật gồm vài phần vỏ cùng cong. Mỗi loài tôm tít mạnh nhanh khác nhau, có loài đâm chứ không đấm.', 'The real spring is several shell parts bending together. Species differ, and some spear rather than punch.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: năng lượng nạp vào trong bao lâu, và được nhả ra trong bao lâu?', 'Ask: how long does the energy take to go in, and how long to come out?') },
        keyPoints: [
          { svg: figSpring, alt: q('Cơ nạp sức chậm vào phần vỏ.', 'Muscle loads the shell slowly.'), text: q('Cái chốt giữ sức lại.', 'A latch holds the energy.') },
          { svg: figSwing, alt: q('Chốt mở thì chuỳ vung rất nhanh.', 'Open the latch and the club flies.'), text: q('Thời gian ngắn, công suất lớn.', 'Short time, high power.') },
          { svg: figBurst, alt: q('Bọt xẹp tạo cú đập thứ hai.', 'Collapsing bubbles hit again.'), text: q('Chỉ có trong chất lỏng.', 'This happens in liquids.') }
        ],
        links: [
          { lesson: 'b11-muscle', note: q('Con đã biết cơ co khi có tín hiệu thần kinh. Ở đây cơ không kéo thẳng cái chuỳ mà uốn phần vỏ, rồi phần vỏ mới đẩy chuỳ đi.', 'You know muscles contract on a nerve signal. Here the muscle does not pull the club directly. It bends the shell, and the shell drives the club.') }
        ]
      },
      practice: {
        questions: [
          mc('b11mt-p1', 'find-error',
            q('Bạn nói: “Tôm tít đấm nhanh vì bắp cơ của nó co nhanh nhất thế giới.” Nhầm ở đâu?', 'A friend says, “It punches fast because its muscle contracts faster than any other in the world.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Lúc nạp, cơ co nhanh hay chậm?', 'While loading, is the muscle fast or slow?')],
              [q('Phải nói là nó không có cơ', 'It should say it has no muscle'), q('Vậy cái gì uốn cong phần vỏ?', 'Then what bends the shell?')],
              [q('Phải nói là nước đẩy nó', 'It should say water pushes it'), q('Nước giúp hay cản cái chân?', 'Does water help or slow the limb?')],
              [q('Cơ của nó làm việc chậm mà khoẻ; tốc độ đến từ phần vỏ đàn hồi nhả sức ra', 'Its muscle is slow but strong; the speed comes from an elastic part of the shell letting go'), q('Giống người kéo cung: tay chậm, tên nhanh.', 'Like an archer: slow arm, fast arrow.'), true]
            ],
            q('Kiến hàm bẫy cũng dùng cách này với cặp hàm của nó.', 'Trap-jaw ants do this with their jaws.'),
            { svg: figP1, alt: q('Con tôm tít.', 'A mantis shrimp.') }),
          mc('b11mt-p2', 'what-if',
            q('Giả sử con tôm tít đấm trong không khí thay vì trong nước. Điều gì sẽ mất?', 'Suppose a mantis shrimp punched in air instead of water. What would be missing?'),
            [
              [q('Cái chân', 'Its limb'), q('Lên khỏi nước thì chân có biến mất không?', 'Does the limb vanish out of water?')],
              [q('Lực đàn hồi', 'The spring force'), q('Phần vỏ có cần nước mới cong được không?', 'Does the shell need water to bend?')],
              [q('Cú nổ của bọt', 'The bubble blast'), q('Không có nước thì không có bọt hơi nào để xẹp.', 'With no water there are no vapour bubbles to collapse.'), true],
              [q('Sự tự tin, vì ở trên bờ không có bạn bè nào đứng cổ vũ, chỉ có mấy con cua lạ mặt khoanh tay nhìn', 'Its confidence, as no friends cheer on land and there are just some strange crabs watching with folded arms'), q('Sự tự tin có tạo ra bọt không?', 'Does confidence make bubbles?')]
            ],
            q('Bù lại, không khí cản ít hơn nước nên chân có thể vung nhanh hơn.', 'On the other hand, air resists less than water, so the limb could swing faster.'),
            { svg: figP2, alt: q('Cái chuỳ ở trên mặt nước.', 'A club above the water.') }),
          mc('b11mt-p3', 'explain',
            q('Bọ chét, kiến hàm bẫy và tôm tít đều nhỏ và đều dùng lò xo. Vì sao con vật nhỏ hay cần lò xo?', 'Fleas, trap-jaw ants and mantis shrimps are all small, and all use springs. Why do small animals often need one?'),
            [
              [q('Vì chúng lười', 'They are lazy'), q('Lười thì có cần đấm nhanh không?', 'Would a lazy animal need speed?')],
              [q('Chân ngắn nên quãng tăng tốc rất ngắn, cơ co không kịp; lò xo thì kịp', 'Short limbs leave little distance to speed up; muscle is too slow, a spring is not'), q('Lò xo bung ra trong thời gian rất ngắn.', 'A spring lets go in a very short time.'), true],
              [q('Vì chúng không có não', 'They have no brain'), q('Không có não thì ai ra lệnh?', 'Then what gives the order?')],
              [q('Vì lò xo ngon', 'Springs taste nice'), q('Lò xo này để ăn hay để bật?', 'Is it for eating or for launching?')]
            ],
            q('Con báo thì chân dài, có đủ đường và đủ thời gian cho cơ làm việc.', 'A cheetah has long legs, so its muscles get enough distance and time to work.'),
            { svg: figP3, alt: q('Con bọ chét.', 'A flea.') }),
          {
            id: 'b11mt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử con tôm nạp năng lượng trong 800 mili giây rồi nhả hết trong 2 mili giây. Công suất lúc nhả gấp mấy lần lúc nạp?', 'Suppose a shrimp stores energy over 800 milliseconds and releases it all in 2 milliseconds. How many times greater is the power on release?'),
            figure: { svg: figP4, alt: q('Đồng hồ bấm giờ.', 'A stopwatch.') },
            answer: 400, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 1600, feedback: q('Con đã nhân. Thời gian ngắn đi thì công suất tăng theo cách nào?', 'You multiplied. How does power change as time shrinks?') },
              { value: 798, feedback: q('Con đã trừ. Hỏi gấp mấy lần thì làm phép gì?', 'You subtracted. Which operation answers “how many times”?') }
            ],
            wrongFeedback: q('Năng lượng hai lần bằng nhau. Công suất là năng lượng chia cho gì?', 'The energy is the same. Power is energy divided by what?'),
            hint: q('So hai khoảng thời gian bằng phép chia.', 'Compare the two times by dividing.'),
            explain: q('Không có thêm năng lượng nào, chỉ là trả ra gấp hơn.', 'No extra energy appears. It is just paid out faster.')
          },
          {
            id: 'b11mt-p5', type: 'order', kind: 'predict',
            prompt: q('Một cú đấm diễn ra thế nào? Xếp thứ tự.', 'How does one strike happen? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chốt cài lại, giữ chặt chân', 'The catch closes and holds the limb') },
              { text: q('Cơ co, uốn cong phần vỏ', 'Muscle contracts and bends the shell') },
              { text: q('Chốt mở ra', 'The catch opens') },
              { text: q('Chuỳ văng tới con mồi', 'The club flies at the prey') }
            ],
            wrongFeedback: q('Muốn nạp được sức thì phải giữ cái gì trước?', 'To load up, what must be held first?'),
            hint: q('Cài, nạp, mở, văng.', 'Lock, load, open, fly.'),
            explain: q('Không cài chốt trước thì chân nhúc nhích theo cơ, chẳng tích được gì.', 'Without the catch first, the limb would creep along with the muscle and store nothing.')
          },
          mc('b11mt-p6', 'compute',
            q('Một con tôm tít nặng 50 g đấm với lực 1 000 N. Lấy g = 10 m/s². Lực đó gấp mấy lần trọng lượng của nó?', 'A 50 g mantis shrimp strikes with a force of 1 000 N. Take g = 10 m/s². How many times its own weight is that?'),
            [
              [q('2 000 lần', '2 000 times'), q('Đổi gam ra kilôgam, tìm trọng lượng rồi chia.', 'Turn grams into kilograms, find the weight, then divide.'), true],
              [q('2 lần', '2 times'), q('Con đã đổi gam ra kilôgam chưa?', 'Did you turn grams into kilograms?')],
              [q('20 000 lần', '20 000 times'), q('Con đang chia cho khối lượng hay trọng lượng?', 'Are you dividing by mass or by weight?')],
              [q('500 lần', '500 times'), q('Con mới nhân, còn phải so với lực đấm.', 'You just multiplied; now compare with the punch.')]
            ],
            q('Lực đó chỉ kéo dài trong một thoáng cực ngắn.', 'That force lasts just the briefest moment.'),
            { svg: figP6, alt: q('Cái cân hai đĩa.', 'A two-pan balance.') })
        ]
      },
      apply: {
        intro: q('Thau tôm sống ngoài chợ, cây bút bấm, và người bạn mê tôm tít.', 'A tub at the market, a click pen and a friend who loves mantis shrimps.'),
        questions: [
          mc('b11mt-a1', 'real-world',
            q('Ở chợ hải sản có thau tôm tít còn sống. Em của Lan định thò tay bắt một con. Lan nên làm gì?', 'A seafood stall has a tub of live mantis shrimps. Lan’s little brother is about to grab one. What should Lan do?'),
            [
              [q('Giữ tay em lại, đứng xem thôi, muốn mua thì nhờ người bán gắp', 'Hold his hand back, just watch, and let the seller pick one up'), q('Con này đập hoặc kẹp có thể làm rách da tay.', 'A blow or a slash from it can cut the skin.'), true],
              [q('Để em thử cho biết', 'Let him try'), q('Lỡ bị đấm vào tay thì sao?', 'What if it hits his fingers?')],
              [q('Bắt nhanh hơn nó', 'Grab it faster'), q('Tay con có nhanh bằng nó không?', 'Is your hand as quick as that?')],
              [q('Đeo găng đấm bốc cho em, mời cô bán cá làm trọng tài và rung chuông mở màn hiệp một', 'Put boxing gloves on him, ask the fishmonger to referee and ring the bell for the first round'), q('Ai sẽ thua trong trận này?', 'Who would lose this match?')]
            ],
            q('Lỡ bị rách tay thì rửa nước sạch, ép gạc cầm máu. Vết thương sưng đỏ lan nhanh, đau nhiều hoặc sốt thì đi khám ngay.', 'If skin is cut, rinse with clean water and press with gauze. If it swells and reddens fast, hurts badly or brings fever, see a doctor at once.'),
            { svg: figA1, alt: q('Thau nước có con tôm tít.', 'A tub of water with a mantis shrimp.') }),
          mc('b11mt-a2', 'connect',
            q('Cây bút bấm: con ấn cái nút xuống từ từ, bấm thêm cái nữa thì ngòi bật về cái tách. Giống điều gì trong bài?', 'A click pen: you press the button slowly, then one more click and the tip snaps back. What in the lesson is this like?'),
            [
              [q('Lớp vỏ thay mới', 'A new shell'), q('Cây bút có lột vỏ không?', 'Does a pen moult?')],
              [q('Bọt nước xẹp', 'Bubbles collapsing'), q('Trong bút có nước sôi không?', 'Is there boiling water in the pen?')],
              [q('Lớp sợi xếp xoắn', 'Twisted fibre layers'), q('Có lớp sợi nào ở đây không?', 'Are there fibre layers here?')],
              [q('Tích sức chậm rãi vào chỗ đàn hồi, giữ lại, rồi trả ra trong nháy mắt', 'Energy goes slowly into something elastic, is held, then is given back in a blink'), q('Bút có lò xo và cũng có cái ngàm giữ.', 'A pen has a spring and a holder too.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: lò xo của bút bằng kim loại, còn của con tôm là phần vỏ của chính nó.', 'The picture breaks at one point: a pen’s spring is metal, while the shrimp’s is part of its own shell.'),
            { svg: figA2, alt: q('Cây bút bấm.', 'A click pen.') }),
          {
            id: 'b11mt-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn mê tôm tít, định mua một con thả chung vào bể cá cảnh nước ngọt ở nhà. Con nói gì?', 'Your friend loves mantis shrimps and plans to put one in the family’s freshwater fish tank. What do you say?'),
            figure: { svg: figA3, alt: q('Bể kính có con cá và con tôm tít.', 'A glass tank with a fish and a mantis shrimp.') },
            points: [
              q('Nó sống ở biển, thả vào nước ngọt là chết.', 'It lives in the sea; fresh water would kill it.'),
              q('Nó săn cá, cua, ốc nên không ở chung được.', 'It hunts fish, crabs and snails, so they cannot share.'),
              q('Thích thì xem ở thuỷ cung, hỏi người nuôi rành.', 'See one at an aquarium and ask people who know.')
            ],
            model: q('Con nói: “Khoan mua nha. Con này ở biển, thả vô nước ngọt là nó chết. Mà lỡ sống được thì mấy con cá của mày thành bữa trưa hết. Cuối tuần rủ ba mẹ đi thuỷ cung coi đi, rồi hỏi mấy cô chú nuôi nó xem cực cỡ nào.”', 'I say, “Hold on. It lives in the sea, so fresh water would kill it. And if it did live, your fish would be lunch. Let us ask our parents about the aquarium this weekend. Then we can ask the keepers how hard it is to look after.”'),
            explain: q('Thương một con vật thì trước hết hỏi nó cần gì để sống.', 'If you love an animal, first ask what it needs to live.')
          }
        ],
        mission: q('Búng một hạt đậu trên bàn. Lần đầu dùng ngón cái giữ ngón giữa rồi mới búng, lần sau không giữ. Lần nào đậu lăn xa hơn?', 'Flick a bean across a table. First hold the middle finger back with the thumb, then try without holding. Which sends the bean further?')
      },
      review: {
        cards: [
          { id: 'b11mt-r1', front: q('Cơ của tôm tít co nhanh hay chậm?', 'Is its muscle fast or slow?'), back: q('Chậm, nhưng khoẻ.', 'Slow, but strong.') },
          { id: 'b11mt-r2', front: q('Cái chốt để làm gì?', 'What is the latch for?'), back: q('Giữ chân lại trong lúc nạp sức.', 'It holds the limb while energy is stored.') },
          { id: 'b11mt-r3', front: q('Lò xo của nó là gì?', 'What is its spring?'), back: q('Một phần vỏ cứng bị uốn cong.', 'A stiff part of the shell that bends.') },
          { id: 'b11mt-r4', front: q('Vì sao có bọt dù nước không nóng?', 'Why bubbles in cool water?'), back: q('Chuỳ quá nhanh làm áp suất tụt.', 'The club is so fast that pressure drops.') },
          { id: 'b11mt-r5', front: q('Thấy tôm tít sống thì nên làm gì?', 'What if you see a live one?'), back: q('Chỉ nhìn, đừng thò tay bắt.', 'Look, and do not reach for it.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
