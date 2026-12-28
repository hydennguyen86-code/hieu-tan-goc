/* Lesson: b11-bamboo — Tre trổ hoa: thân ngầm, sinh sản vô tính, trổ hoa đồng loạt rồi chết, thú ăn không hết hạt (Sinh học 11, sinh trưởng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-bamboo/grove-lab'].model, D = M.draw;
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
  function culm(x, top, bottom) { var s = path('M' + x + ',' + bottom + ' V' + top, '#65a30d', 10), y; for (y = bottom - 18; y > top + 4; y -= 20) { s += path('M' + (x - 7) + ',' + y + ' H' + (x + 7), INK, 3); } return s; }
  function bloom(x, y) { return ball(x - 7, y, 5, YL) + ball(x + 7, y, 5, YL) + ball(x, y - 8, 5, YL); }
  function rat(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="10" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x + 17, y - 5, 7, GY) + path('M' + (x - 17) + ',' + y + ' Q' + (x - 28) + ',' + (y - 2) + ' ' + (x - 28) + ',' + (y - 14), INK, 3); }
  var figHook = q2(culm(70, 34, 104) + culm(92, 28, 104) + culm(114, 34, 104) + culm(136, 28, 104) + bloom(70, 28) + bloom(92, 22) + bloom(114, 28) + bloom(136, 22));

  /* learning part 1 */
  var figRhizome = mid(culm(72, 24, 84) + culm(104, 18, 84) + '<path d="M128,84 L136,62 L144,84 Z" fill="#ca8a04" stroke="' + INK + '" stroke-width="3"/>' + path('M58,92 H150', '#92400e', 9));
  var figGrow = mid(culm(74, 60, 102) + culm(104, 40, 102) + culm(134, 20, 102));
  var figClock = mid(ball(104, 62, 38, WH) + path('M104,62 V36 M104,62 L124,72', INK, 5) + bloom(104, 92));

  /* learning part 2 */
  var figSpend = mid(culm(76, 44, 102) + bloom(76, 36) + path('M92,72 H112 M105,65 L113,72 L105,79', INK, 4) + path('M134,102 L134,66 L148,50', '#92400e', 10));
  var figSeeds = mid(path('M56,98 H152', '#92400e', 8) + [62, 74, 86, 98, 110, 122, 134, 146].map(function (x, i) { return ball(x, 84 - (i % 2) * 14, 6, YL) + ball(x, 54 - (i % 2) * 14, 5, YL); }).join(''));
  var figFull = mid(rat(86, 70) + path('M56,98 H152', '#92400e', 8) + ball(120, 86, 6, YL) + ball(136, 86, 6, YL) + ball(150, 86, 6, YL) + path('M132,60 V40 M132,50 Q142,46 144,36', GN, 5));

  /* learning part 3 */
  var figRats = mid(rat(88, 40) + rat(126, 66) + rat(88, 92));
  var figGene = mid(path('M72,20 Q104,40 72,62 Q40,84 72,104', BL, 5).replace('M72,20 Q104,40 72,62 Q40,84 72,104', 'M80,20 Q120,40 80,62 Q120,84 80,104') + path('M112,20 Q72,40 112,62 Q72,84 112,104', RD, 5) + ball(140, 62, 11, WH) + path('M148,70 L156,80', INK, 5));

  /* questions */
  var figC1 = q2(culm(72, 26, 100) + culm(88, 34, 100) + path('M104,18 V106', INK, 3) + culm(132, 40, 84) + '<path d="M116,84 H148 L142,106 H122 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>');
  var figC2 = q2(culm(76, 40, 102) + bloom(76, 32) + culm(116, 34, 102) + culm(138, 28, 102));
  var figP1 = q2(culm(78, 38, 102) + bloom(78, 30) + '<path d="M106,62 L128,40 L150,62 V100 H106 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>');
  var figP2 = q2(rect(60, 26, 88, 74, WH, 4) + rect(60, 26, 88, 18, RD, 4) + bloom(104, 78));
  var figP3 = q2(rect(66, 44, 34, 58, GY, 6) + rect(62, 36, 42, 12, DG, 3) + rat(126, 88));
  var figP4 = q2(rat(80, 48) + rat(130, 48) + rat(104, 86));
  var figP5 = ABC;
  var figP6 = q2(rect(60, 30, 88, 68, '#ca8a04', 2) + [72, 92, 112, 134].map(function (x) { return ball(x, 46, 5, YL) + ball(x, 64, 5, YL) + ball(x, 82, 5, YL); }).join(''));
  var figA1 = q2(rat(82, 86) + path('M56,100 H152', INK, 5) + rect(116, 58, 30, 38, OR, 4));
  var figA2 = q2(path('M56,102 H152', '#ca8a04', 8) + [[72, 84], [96, 74], [118, 86], [138, 72], [84, 56], [110, 52]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="9" ry="6" fill="' + GN + '" stroke="' + INK + '" stroke-width="2"/>'; }).join('') + path('M60,30 Q72,18 82,30 Q92,18 104,30', INK, 4));
  var figA3 = q2(culm(72, 32, 102) + bloom(72, 26) + ball(124, 48, 13, SK) + rect(110, 66, 28, 36, BL, 6));
  var figSummary = figSeeds;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-bamboo',
    version: 1,
    minutes: 45,
    summary: q('Nhiều loài tre sống hàng chục năm, trổ hoa đồng loạt một lần rồi chết. Hạt rụng dày đến mức thú ăn không hết, nên cây con mọc được.', 'Many bamboos live for decades, flower all together once, then die. So many seeds fall that animals cannot eat them all, and seedlings survive.'),
    terms: [q('thân ngầm', 'rhizome'), q('sinh sản vô tính', 'asexual reproduction'), q('chu kỳ', 'cycle'), q('cây con', 'seedling')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'GIẢI MÃ TỰ NHIÊN', verified: '2026-12-27', title: q('Vì sao tre mấy chục năm mới ra hoa một lần?', 'Why does bamboo flower once in decades? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=xsDGtfaLb7Q' },
      { kind: 'video', lang: 'en', source: '60-Second Science', verified: '2026-12-27', title: q('Vì sao tre ra hoa rồi chết? (tiếng Anh)', 'Why do bamboos flower then die?'), url: 'https://www.youtube.com/watch?v=aNoelPTV3tY' }
    ],
    steps: {
      hook: {
        scenario: q('Ông ngoại bảy mươi tuổi, sống cạnh rừng tre từ nhỏ. Sáng nay ông đứng sững: cả triền đồi lốm đốm vàng. “Hồi ông mười mấy tuổi có thấy một lần. Từ đó tới giờ mới thấy lại!” Không phải một bụi. Mà là hết thảy, cùng một mùa.', 'Grandad is seventy and has lived beside a bamboo forest all his life. This morning he stops dead: the whole hillside is dotted with yellow. “I saw this once, in my teens. Never again until now!” It is not one clump. It is all of them, in the same season.'),
        prompt: q('Sao cả rừng trổ hoa cùng lúc?', 'Why did the whole forest flower at once?'),
        figure: { svg: figHook, alt: q('Bốn thân tre có hoa vàng ở ngọn.', 'Four bamboo stems with yellow flowers on top.') },
        options: [
          { text: q('Năm nay mưa nhiều hơn mọi năm', 'It rained more this year') },
          { text: q('Bụi này bắt chước bụi kia', 'One clump copies the next') },
          { text: q('Chúng cùng tuổi, đếm cùng một nhịp', 'They are the same age and keep the same count') }
        ],
        answer: 2,
        reveal: q('Chúng cùng tuổi, đếm cùng một nhịp. Cả rừng mọc lên từ cùng một đợt hạt ngày xưa. Trong mỗi cây có một cách đếm thời gian mà khoa học chưa hiểu hết. Đủ năm, tất cả cùng trổ hoa.', 'They are the same age and keep the same count. The forest grew from a single fall of seeds long ago. Each plant has some way of counting time that science does not fully understand. When the years are up, all of them flower.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-bamboo/grove-lab',
        tasks: [
          { id: 'b11tr-t1', auto: true, text: q('Mở Cây con nhiều hay ít. Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer seedlings. Get 4 cases right on the first guess.') },
          { id: 'b11tr-t2', auto: true, text: q('Mở Đi trong rừng tre. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Walking in a grove. Get 4 cases right on the first guess.') },
          { id: 'b11tr-t3', auto: false, text: q('Tìm một món đồ bằng tre trong nhà. Đếm xem có mấy cái mắt tre. Rồi đánh dấu.', 'Find something made of bamboo at home. Count the joints on it. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đời cây tre', 'The life of bamboo'), items: [
              { svg: figRhizome, alt: q('Hai thân tre và một mụt măng nối bằng thân ngầm.', 'Two stems and a shoot joined underground.'), text: q('Tre là **họ hàng của lúa**. Cả bụi nối nhau bằng **thân ngầm**, từ đó **măng** mọc lên.', 'Bamboo is a **cousin of rice**. A clump is joined by **underground stems**, which send up **shoots**.') },
              { svg: figGrow, alt: q('Ba thân tre cao dần.', 'Three stems, each taller.'), text: q('Suốt nhiều năm nó chỉ **sinh sản vô tính**: thêm măng, thêm thân, **không hoa, không hạt**.', 'For many years it **reproduces asexually**: more shoots, more stems, **no flowers, no seeds**.') },
              { svg: figClock, alt: q('Đồng hồ và bông hoa.', 'A clock and a flower.'), text: q('Mỗi loài có **chu kỳ** riêng. Một loài ở đông bắc Ấn Độ cứ khoảng **48 năm** mới trổ hoa.', 'Each species has its own **cycle**. One in north-east India flowers about once in **48 years**.') }
          ] },
          { type: 'check', question: mc('b11tr-c1', 'predict',
            q('Người ta đào một nhánh thân ngầm từ một rừng tre, đem trồng ở tỉnh khác. Hai mươi năm sau, rừng cũ trổ hoa. Bụi tre ở xa kia sẽ ra sao?', 'Someone digs up a piece of underground stem and plants it in another province. Twenty years later the old grove flowers. What does the faraway clump do?'),
            [
              [q('Chờ thêm hai mươi năm', 'It waits twenty more years'), q('Nhánh đó sinh ra năm nào: lúc trồng hay trước đó lâu rồi?', 'When was that piece born: at planting or long before?')],
              [q('Cũng trổ hoa', 'It flowers too'), q('Nó là một phần của cây cũ, cùng một tuổi.', 'It is part of the old plant and just as old.'), true],
              [q('Biến thành cây lúa', 'It turns into rice'), q('Tre với lúa là họ hàng, nhưng có đổi loài được không?', 'They are cousins, but can one become the other?')],
              [q('Nó gọi điện hỏi thăm rừng cũ, nghe tin vui thì xin nghỉ một ngày để về quê ăn mừng', 'It phones the old grove, hears the happy news and asks for a day off to go home and celebrate'), q('Bụi tre có xài điện thoại không?', 'Does bamboo use a phone?')]
            ],
            q('Người trồng tre ở nhiều nơi từng ghi lại chuyện này.', 'Growers in many places have recorded this.'),
            { svg: figC1, alt: q('Bụi tre cũ và một khúc trồng trong chậu.', 'An old clump and a piece planted in a pot.') }) },
          { type: 'chain', title: q('Trổ hoa rồi chết', 'Flower, then die'), items: [
              { svg: figSpend, alt: q('Cây có hoa, rồi thân khô nâu.', 'A plant in flower, then a dry brown stem.'), text: q('Cây dồn **toàn bộ chất dự trữ** vào hoa và hạt. Xong thì cạn kiệt, lá rụng, **thân chết khô**.', 'The plant pours **all its reserves** into flowers and seeds. Drained, it drops its leaves and **dies**.') },
              { svg: figSeeds, alt: q('Hạt vàng rụng dày đặc.', 'Yellow seeds falling thickly.'), text: q('Hàng triệu cây cùng thả hạt. Mặt đất phủ **một lớp hạt dày**.', 'Millions of plants drop seeds together. The ground is covered in **a thick layer of seeds**.') },
              { svg: figFull, alt: q('Con chuột no, vài hạt còn lại và một mầm cây.', 'A full rat, leftover seeds and a sprout.'), text: q('Chuột, chim, heo rừng ăn tới **no căng** vẫn **không hết**. Phần dư **nảy mầm**.', 'Rats, birds and wild pigs eat until they are **stuffed**, and there is still **some left**. That **sprouts**.') }
          ] },
          { type: 'check', question: mc('b11tr-c2', 'explain',
            q('Có một bụi tre trổ hoa lệch năm, chỉ một mình nó giữa rừng. Nó cũng rụng nhiều hạt, vậy mà hầu như không có cây con. Vì sao?', 'One clump flowers in the wrong year, alone in the whole forest. It drops plenty of seeds, yet almost no seedlings appear. Why?'),
            [
              [q('Hạt của nó giả', 'Its seeds are fake'), q('Hạt có hình thành như mọi bụi khác không?', 'Did they form like any other seeds?')],
              [q('Đất không ưa nó', 'The soil dislikes it'), q('Đất có biết ưa hay ghét không?', 'Can soil dislike anything?')],
              [q('Bị ăn sạch hạt', 'Its seeds are all eaten'), q('Ít hạt thì đàn chuột ăn hết trong vài bữa.', 'With so few, the rats clear them in a few meals.'), true],
              [q('Mấy bụi khác giận vì nó khoe hoa trước nên rủ nhau im lặng, làm hạt buồn quá không nảy mầm nữa', 'The others sulk because it showed off first, and their silence makes the seeds too sad to sprout'), q('Hạt có biết buồn không?', 'Can seeds feel sad?')]
            ],
            q('Đi lệch đoàn thì mất phần bảo vệ của số đông.', 'Out of step, it loses the protection of the crowd.'),
            { svg: figC2, alt: q('Một bụi có hoa giữa các bụi không hoa.', 'One flowering clump among bare ones.') }) },
          { type: 'chain', title: q('Chuyện của người', 'The human side'), items: [
              { svg: figRats, alt: q('Ba con chuột.', 'Three rats.'), text: q('Nhiều đồ ăn thì **chuột sinh sôi**. Hết hạt tre, chúng tràn ra **ruộng lúa và kho thóc**.', 'With so much food, **rats multiply**. When the seeds are gone, they pour into **fields and grain stores**.') },
              { svg: figGene, alt: q('Hai mạch xoắn và kính lúp.', 'Two twisted strands and a magnifying glass.'), text: q('Tre đếm năm bằng cách nào? **Chưa ai biết chắc**. Các nhà khoa học đang tìm trong **gen** của nó.', 'How does bamboo count years? **Nobody knows for sure**. Scientists are looking in its **genes**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Không phải loài tre nào cũng vậy. Có loài nở lẻ tẻ, có loài nở xong vẫn sống.', 'Not all bamboos do this. Some flower here and there, and some live on afterwards.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cây dồn sức vào thân hay vào hạt, và ai đang chờ ăn hạt?', 'Ask: is the plant spending on stems or on seeds, and who is waiting to eat the seeds?') },
        keyPoints: [
          { svg: figGrow, alt: q('Nhiều chục năm tre chỉ mọc măng.', 'For decades bamboo just sends up shoots.'), text: q('Đó là sinh sản vô tính.', 'That is asexual reproduction.') },
          { svg: figSpend, alt: q('Trổ hoa xong, cây cạn sức và chết.', 'After flowering it is drained and dies.'), text: q('Cả đời chỉ có một lần.', 'It happens once in a lifetime.') },
          { svg: figFull, alt: q('Nhiều hạt quá, thú ăn không hết.', 'Too many seeds for animals to finish.'), text: q('Nhờ vậy có cây con.', 'So there are seedlings.') }
        ],
        links: [
          { lesson: 'b11-plant-growth', note: q('Con đã biết cây sinh trưởng rồi mới ra hoa khi đủ điều kiện. Ở tre, giai đoạn chờ đó dài hàng chục năm.', 'You know plants grow first and flower when conditions are right. In bamboo that wait lasts for decades.') }
        ]
      },
      practice: {
        questions: [
          mc('b11tr-p1', 'find-error',
            q('Có người nói: “Tre trổ hoa là điềm xui, hoa đó mang nạn đói tới.” Nhầm ở đâu?', 'Someone says, “Bamboo flowers are a curse. The blossom itself brings famine.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Hoa có lấy gạo của ai không?', 'Do flowers take anyone’s rice?')],
              [q('Phải nói là điềm hên', 'It brings good luck'), q('Hên hay xui có giải thích được gì không?', 'Does luck explain anything?')],
              [q('Phải nói là hoa có độc', 'The flowers are toxic'), q('Có ai ăn hoa tre đâu?', 'Does anyone eat the flowers?')],
              [q('Đã từng có nạn đói thật, nhưng do chuột sinh sôi rồi phá mùa màng, và mình có thể chuẩn bị trước', 'Famines did happen, but because rats multiplied and wrecked the crops, and people can prepare for that'), q('Biết nguyên nhân thì có cách phòng.', 'Know the cause and you can prevent it.'), true]
            ],
            q('Ông bà mình quan sát đúng: hoa tre và đói hay đi cùng nhau. Chỉ thiếu mắt xích ở giữa.', 'Our elders observed well: blossom and hunger often came together. Just the link in between was missing.'),
            { svg: figP1, alt: q('Bụi tre có hoa cạnh ngôi nhà.', 'Flowering bamboo by a house.') }),
          mc('b11tr-p2', 'what-if',
            q('Giả sử một giống tre đổi tính, năm nào cũng dồn sức làm thật nhiều hoa và hạt. Bụi tre đó có lẽ sẽ thế nào?', 'Suppose one kind of bamboo changed and put its energy into masses of flowers and seeds each year. What would it probably be like?'),
            [
              [q('Cao gấp đôi', 'Twice as tall'), q('Năng lượng cho hoa lấy từ đâu ra?', 'Where would the energy for flowers come from?')],
              [q('Không cần lá nữa', 'It needs no leaves'), q('Không có lá thì ai làm ra đường?', 'Without leaves, who makes sugar?')],
              [q('Thân thấp và yếu hơn', 'Shorter, weaker stems'), q('Sức đã chia cho hạt thì còn ít cho thân.', 'Energy spent on seeds is not there for stems.'), true],
              [q('Năm nào cũng đoạt vương miện hoa hậu khu rừng, bận ký tặng đến mức quên cả uống nước', 'It wins the forest beauty crown yearly and is so busy signing autographs that it forgets to drink'), q('Cây có biết ký tên không?', 'Can a plant sign its name?')]
            ],
            q('Cây lúa, họ hàng của tre, chọn cách đó: thấp, sống ngắn, nhiều hạt.', 'Rice, a cousin of bamboo, does it that way: short, brief-lived and full of grain.'),
            { svg: figP2, alt: q('Tờ lịch có hoa.', 'A calendar with a flower.') }),
          mc('b11tr-p3', 'explain',
            q('Ở vùng có rừng tre lớn, cán bộ nông nghiệp nhắc dân đóng kho thật kín và gặt sớm trước năm tre trổ hoa. Vì sao họ biết mà nhắc?', 'Near a big bamboo forest, farm officers tell people to seal their grain stores and harvest early before the flowering year. How can they know to warn them?'),
            [
              [q('Họ xem bói', 'They tell fortunes'), q('Bói có lần đúng lần sai. Có cách nào chắc hơn?', 'Fortune-telling is hit and miss. Is there a surer way?')],
              [q('Tre trổ hoa theo chu kỳ, nên tính được năm nào hạt nhiều rồi chuột sẽ đông', 'Flowering follows a cycle, so they can work out which year brings many seeds and then many rats'), q('Lần trước ghi năm nào, cộng thêm chu kỳ là ra.', 'Take the last recorded year and add the cycle.'), true],
              [q('Chuột báo trước', 'The rats tell them'), q('Chuột có gửi thư không?', 'Do rats send letters?')],
              [q('Họ thích gặt sớm', 'They like early harvests'), q('Gặt sớm có làm lúa ngon hơn không?', 'Is early rice any tastier?')]
            ],
            q('Ghi chép của người đời trước cứu được mùa màng của người đời sau.', 'Notes kept by one generation save the crops of another.'),
            { svg: figP3, alt: q('Kho lúa và con chuột.', 'A grain store and a rat.') }),
          {
            id: 'b11tr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một khu rừng có 200 con chuột. Nhờ hạt tre, cứ 2 tháng số chuột tăng gấp 3. Sau 8 tháng có bao nhiêu con?', 'A forest has 200 rats. With bamboo seeds to eat, their number grows 3 times as large each 2 months. How many are there after 8 months?'),
            figure: { svg: figP4, alt: q('Ba con chuột.', 'Three rats.') },
            answer: 16200, tolerance: 0, unit: q('con', 'rats'),
            commonErrors: [
              { value: 2400, feedback: q('Con nhân 3 với số lần. Mỗi lần gấp 3 của lần trước cơ mà.', 'You multiplied 3 by the number of rounds. Each round triples the last one.') },
              { value: 600, feedback: q('Mới có một lần tăng. Tám tháng có mấy lần?', 'That is one round. How many rounds in eight months?') }
            ],
            wrongFeedback: q('Trong tám tháng, số chuột tăng gấp ba mấy lần?', 'How many times does it triple in eight months?'),
            hint: q('Đếm số lần tăng, rồi nhân 3 liên tiếp bấy nhiêu lần.', 'Count the rounds, then multiply by 3 that many times.'),
            explain: q('Tăng kiểu này không kéo dài mãi, vì hạt rồi cũng hết.', 'It cannot go on for ever, because the seeds run out.')
          },
          {
            id: 'b11tr-p5', type: 'order', kind: 'predict',
            prompt: q('Một vòng đời của rừng tre: xếp thứ tự, bắt đầu từ lúc còn non.', 'The life of a bamboo grove: put it in order, starting when it is young.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nhiều chục năm chỉ mọc măng', 'For decades it just sends up shoots') },
              { text: q('Cả rừng cùng trổ hoa', 'The whole grove flowers together') },
              { text: q('Hạt chín, rụng dày mặt đất', 'Ripe seeds fall and cover the ground') },
              { text: q('Cây con mọc giữa thân mẹ khô', 'Seedlings grow among dry parent stems') }
            ],
            wrongFeedback: q('Chưa trổ hoa thì có hạt không?', 'Can there be seeds before flowers?'),
            hint: q('Măng, hoa, hạt, cây con.', 'Shoots, flowers, seeds, seedlings.'),
            explain: q('Cây con lại bắt đầu đếm từ đầu, thêm mấy chục năm nữa.', 'The seedlings start counting from scratch, for decades more.')
          },
          mc('b11tr-p6', 'compute',
            q('Mỗi mét vuông rừng rụng 160 hạt. Thú rừng ăn 120 hạt trong số đó. Hạt còn lại nảy mầm 5%. Một khoảnh 250 m² có bao nhiêu cây con?', 'Each square metre of forest gets 160 seeds. Animals eat 120 of them. Of the rest, 5% sprout. How many seedlings grow on a 250 m² patch?'),
            [
              [q('500 cây', '500 plants'), q('Tìm số hạt thoát được trên mỗi mét vuông trước.', 'First find how many seeds escape on each square metre.'), true],
              [q('2 000 cây', '2 000 plants'), q('Con đã trừ phần bị ăn chưa?', 'Did you take away the eaten ones?')],
              [q('1 500 cây', '1 500 plants'), q('Con đang tính trên số hạt bị ăn.', 'You are working with the seeds that were eaten.')],
              [q('10 000 cây', '10 000 plants'), q('Có phải hạt nào cũng nảy mầm không?', 'Does each seed sprout?')]
            ],
            q('Nếu chỉ rụng 120 hạt mỗi mét vuông thì chẳng còn cây con nào.', 'If just 120 fell on each square metre, there would be no seedlings at all.'),
            { svg: figP6, alt: q('Ô đất có nhiều hạt.', 'A patch of soil with many seeds.') })
        ]
      },
      apply: {
        intro: q('Sân đầy chuột, đêm rùa con ra biển, và nỗi lo của bà.', 'A yard full of rats, a night of baby turtles and a gran’s worry.'),
        questions: [
          mc('b11tr-a1', 'real-world',
            q('Năm nay rừng tre sau nhà ngoại trổ hoa, chuột chạy đầy sân. Em họ định rượt bắt một con bằng tay không. Lan nên làm gì?', 'This year the bamboo behind Gran’s house is in flower and rats run all over the yard. Lan’s little cousin wants to catch one bare-handed. What should Lan do?'),
            [
              [q('Kéo em vào nhà, đậy kín đồ ăn, nhờ người lớn lo bẫy', 'Take the child inside, cover all food and let adults handle the traps'), q('Chuột có thể cắn và mang mầm bệnh trong nước tiểu.', 'Rats bite and can carry germs in their urine.'), true],
              [q('Bắt chung với em', 'Help with the catch'), q('Hai người thì chuột có hết cắn không?', 'Would two people stop it biting?')],
              [q('Rải bả khắp sân', 'Scatter poison about'), q('Em nhỏ, chó, gà có thể nhặt ăn thì sao?', 'What if a child, a dog or a hen eats it?')],
              [q('Mở trường dạy chuột xếp hàng, phát đồng phục và mời ông ngoại làm hiệu trưởng danh dự', 'Open a school to teach the rats to queue, hand out uniforms and make Grandad the honorary head'), q('Chuột có chịu xếp hàng không?', 'Would rats queue?')]
            ],
            q('Bị chuột cắn thì rửa kĩ bằng xà phòng và nước rồi đi khám. Ai lỡ nuốt bả chuột thì gọi 115 ngay, dù chưa thấy gì.', 'If bitten, wash well with soap and water, then see a doctor. If anyone swallows rat poison, call 115 at once, even if they seem fine.'),
            { svg: figA1, alt: q('Con chuột cạnh thùng thức ăn.', 'A rat near a food bin.') }),
          mc('b11tr-a2', 'connect',
            q('Cả bãi biển, hàng nghìn rùa con chui lên trong cùng một đêm và ùa xuống nước. Cua với chim bắt không xuể. Giống điều gì trong bài?', 'On one beach thousands of baby turtles hatch in a single night and rush to the water. Crabs and birds cannot catch them all. What in the lesson is this like?'),
            [
              [q('Măng mọc từ thân ngầm', 'Shoots from stems'), q('Rùa con có mọc ra từ thân ngầm không?', 'Do turtles grow from stems?')],
              [q('Cây mẹ khô đi', 'Parents drying up'), q('Rùa mẹ có chết khi đẻ xong không?', 'Do mother turtles die after laying?')],
              [q('Tre là họ hàng của lúa', 'Bamboo is kin to rice'), q('Đây có phải chuyện họ hàng không?', 'Is this about family?')],
              [q('Xuất hiện thật đông cùng lúc làm kẻ săn no trước, phần còn lại thoát được', 'Turning up in huge numbers at once fills the hunters first, and the rest get away'), q('Đi lẻ từng con thì con nào cũng dễ bị bắt.', 'One at a time, each would be easy to catch.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: rùa mẹ còn sống và đẻ nhiều mùa nữa, còn tre chỉ có một lần.', 'The picture breaks at one point: mother turtles live to lay again for many seasons, while bamboo has a single go.'),
            { svg: figA2, alt: q('Nhiều rùa con trên cát, chim bay phía trên.', 'Many baby turtles on sand with birds above.') }),
          {
            id: 'b11tr-a3', type: 'open', kind: 'explain',
            prompt: q('Bụi tre trước nhà bạn con trổ hoa. Bà của bạn lo là điềm gở, bạn con cũng sợ theo. Con nói gì với bạn?', 'The bamboo by your friend’s house is in flower. Their gran fears a bad omen, and now your friend is scared too. What do you say?'),
            figure: { svg: figA3, alt: q('Bụi tre có hoa và một bạn nhỏ.', 'Flowering bamboo and a child.') },
            points: [
              q('Tre tới tuổi thì trổ hoa, chuyện bình thường của cây.', 'Bamboo flowers when it is old enough. That is normal.'),
              q('Bà lo có lý: ngày xưa chuột phá lúa sau năm tre nở.', 'Gran has a point: rats once ruined crops after such years.'),
              q('Giữ hạt gieo cây mới, dọn chỗ chuột hay trốn.', 'Save seeds to sow and clear places where rats hide.')
            ],
            model: q('Con nói: “Nó già rồi thì ra hoa thôi, không phải tại nhà mày đâu. Mà bà mày nói cũng có lý, hồi xưa sau năm tre nở là chuột nhiều lắm. Mình hốt hạt đem gieo đi, rồi phụ bà dọn đống củi cho chuột khỏi làm ổ.”', 'I say, “It is old, so it flowers. It is nothing your family did. Your gran has a point though: in the old days there were loads of rats after a bamboo year. Let us collect the seeds and sow them, then help her tidy the woodpile so rats cannot nest there.”'),
            explain: q('Tôn trọng nỗi lo của người lớn, rồi cùng nhau tìm việc làm được.', 'Respect an elder’s worry, then find something useful to do together.')
          }
        ],
        mission: q('Hỏi ông bà hoặc người lớn tuổi: đã ai từng thấy tre trổ hoa chưa? Năm nào, ở đâu? Ghi lại câu chuyện đó.', 'Ask grandparents or older people: has anyone seen bamboo in flower? Which year, and where? Write the story down.')
      },
      review: {
        cards: [
          { id: 'b11tr-r1', front: q('Bình thường tre sinh sản bằng cách nào?', 'How does bamboo usually reproduce?'), back: q('Mọc măng từ thân ngầm.', 'By shoots from underground stems.') },
          { id: 'b11tr-r2', front: q('Vì sao cả rừng nở cùng lúc?', 'Why does a forest flower at once?'), back: q('Chúng cùng tuổi và cùng chu kỳ.', 'They share an age and a cycle.') },
          { id: 'b11tr-r3', front: q('Vì sao nở xong thì chết?', 'Why does it die afterwards?'), back: q('Đã dồn hết chất dự trữ vào hạt.', 'All its reserves went into seeds.') },
          { id: 'b11tr-r4', front: q('Nhiều hạt một lúc có lợi gì?', 'What is the use of so many seeds at once?'), back: q('Thú ăn không hết, còn hạt nảy mầm.', 'Animals cannot finish them, so some sprout.') },
          { id: 'b11tr-r5', front: q('Măng tươi nên ăn thế nào?', 'How should fresh shoots be eaten?'), back: q('Luộc kĩ, bỏ nước luộc.', 'Boil well and throw the water away.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
