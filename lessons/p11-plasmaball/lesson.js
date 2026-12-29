/* Lesson: p11-plasmaball — Quả cầu plasma: điện trường mạnh, khí loãng bị ion hoá, màu theo loại khí, tay và vỏ kính như tụ điện (Vật lí 11, điện trường, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-plasmaball/globe-lab'].model, D = M.draw;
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
  var VI = '#c026d3';
  function globe(x, y, r) { return rect(x - 18, y + r - 5, 36, 14, DG, 3) + ball(x, y, r, '#1e1b4b') + ball(x, y, 6, YL); }
  function streaks(x, y) { return path('M' + x + ',' + y + ' L' + (x - 12) + ',' + (y - 10) + ' L' + (x - 13) + ',' + (y - 20) + ' M' + x + ',' + y + ' L' + (x + 11) + ',' + (y - 12) + ' L' + (x + 16) + ',' + (y - 21) + ' M' + x + ',' + y + ' L' + (x - 14) + ',' + (y + 6) + ' L' + (x - 24) + ',' + (y + 3) + ' M' + x + ',' + y + ' L' + (x + 14) + ',' + (y + 7) + ' L' + (x + 25) + ',' + (y + 4), '#e879f9', 3); }
  function finger(x, y) { return '<path d="M' + (x + 26) + ',' + (y - 7) + ' H' + (x + 6) + ' Q' + x + ',' + (y - 7) + ' ' + x + ',' + y + ' Q' + x + ',' + (y + 7) + ' ' + (x + 6) + ',' + (y + 7) + ' H' + (x + 26) + ' Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var figHook = q2(globe(100, 54, 32) + streaks(100, 54));

  /* learning part 1 */
  var figCore = mid(ball(104, 62, 12, YL) + path('M104,40 V22 M98,30 L104,21 L110,30 M104,84 V102 M98,94 L104,103 L110,94 M82,62 H64 M72,56 L63,62 L72,68 M126,62 H144 M136,56 L145,62 L136,68', RD, 4));
  var figKnock = mid(ball(72, 62, 6, BL) + path('M82,62 H96 M90,56 L97,62 L90,68', INK, 4) + ball(118, 62, 13, OR) + ball(146, 38, 6, BL) + path('M130,52 L138,45', INK, 3));
  var figLight = mid(ball(78, 40, 12, OR) + path('M94,40 L102,34 L110,46 L118,34 L126,46 L134,40', RD, 4) + ball(78, 86, 12, SB) + path('M94,86 L102,80 L110,92 L118,80 L126,92 L134,86', VI, 4));

  /* learning part 2 */
  var figTrack = mid(ball(64, 62, 8, YL) + path('M72,62 L88,54 L104,66 L120,56 L136,62', VI, 7) + path('M150,30 V94', SB, 7));
  var figGlass = mid(rect(62, 34, 16, 56, VI, 1) + rect(90, 24, 14, 76, SB, 1) + rect(116, 34, 34, 56, SK, 8));
  var figHand = mid(globe(90, 54, 32) + path('M90,54 L102,46 L112,56 L120,54 M90,54 L104,60 L112,52 L120,55', '#e879f9', 4) + finger(125, 54));

  /* learning part 3 */
  var figKin = mid(path('M66,20 L56,54 H70 L60,98', OR, 6) + rect(88, 30, 18, 66, RD, 8) + path('M120,34 Q130,24 140,34 Q148,42 154,34 M120,54 Q130,44 140,54 Q148,62 154,54 M120,74 Q130,64 140,74 Q148,82 154,74', GN, 5));
  var figNoMetal = mid(globe(88, 60, 30) + rect(76, 20, 24, 7, GY, 2) + path('M126,46 L148,74 M148,46 L126,74', RD, 6));

  /* questions */
  var figC1 = q2(globe(82, 56, 24) + rect(126, 18, 12, 80, WH, 5) + rect(128, 14, 8, 6, GY, 1) + rect(128, 98, 8, 6, GY, 1));
  var figC2 = q2(ball(104, 62, 40, '#1e1b4b') + ball(104, 62, 6, YL) + path('M98,60 Q82,58 74,40 M110,60 Q126,58 134,40', '#e879f9', 4));
  var figP1 = q2(rect(62, 56, 84, 10, SB, 1) + ball(104, 44, 11, YL) + path('M66,84 H142', VI, 6));
  var figP2 = q2(globe(98, 54, 32) + path('M150,54 H138 M144,48 L137,54 L144,60', SB, 4));
  var figP3 = q2(ball(80, 60, 20, '#fb7185') + ball(130, 60, 20, '#a78bfa'));
  var figP4 = q2(ball(70, 62, 9, YL) + path('M140,26 Q152,62 140,98', SB, 7) + path('M84,62 H134 M84,56 V68 M134,56 V68', DG, 3));
  var figP5 = ABC;
  var figP6 = q2(path('M58,62 Q68,22 78,62 Q88,102 98,62 Q108,22 118,62 Q128,102 138,62', BL, 5));
  var figA1 = q2(globe(86, 58, 30) + ball(86, 20, 7, GY) + path('M150,40 Q138,34 138,48 V60 H120', INK, 4));
  var figA2 = q2('<path d="M62,24 H146 V100 H62 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="4"/>' + path('M84,28 L80,48 L88,66 L84,96 M124,28 L128,50 L120,72 L126,96', BL, 5) + ball(104, 40, 3, BL) + ball(102, 64, 3, BL));
  var figA3 = q2('<path d="M104,98 Q58,66 66,42 Q76,22 104,42 Q132,22 142,42 Q150,66 104,98 Z" fill="#fecaca" stroke="' + INK + '" stroke-width="4"/>' + path('M72,62 H92 L98,48 L108,78 L114,62 H136', RD, 4));
  var figSummary = figHand;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-plasmaball',
    version: 1,
    minutes: 45,
    summary: q('Trong quả cầu plasma, điện trường mạnh làm electron va vào khí loãng. Khí bị ion hoá nên dẫn điện và phát sáng. Tay chạm vào thì tia dồn về tay.', 'In a plasma ball a strong field drives electrons into thin gas. The gas is ionised, so it conducts and glows. Touch the glass and the streaks gather there.'),
    terms: [q('điện trường', 'electric field'), q('ion hoá', 'ionisation'), q('plasma', 'plasma'), q('điện cực', 'electrode')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'MÊ KHOA HỌC', verified: '2026-12-27', title: q('Plasma và quả cầu plasma là gì?', 'What are plasma and a plasma ball? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=I7phrd6VCI4' },
      { kind: 'video', lang: 'en', source: 'WESN', verified: '2026-12-27', title: q('Bên trong quả cầu plasma có gì? (tiếng Anh)', 'What’s inside a plasma ball'), url: 'https://www.youtube.com/watch?v=OY9Udp5HwmA' }
    ],
    steps: {
      hook: {
        scenario: q('Ở bảo tàng khoa học có một quả cầu kính tối. Bên trong, những sợi sáng tím hồng nhảy nhót từ giữa ra ngoài. Lan rụt rè đặt ngón tay lên. Tức thì một sợi to phóng tới đúng chỗ đó. Lan dời tay, nó bò theo.', 'At the science museum there is a dark glass ball. Inside, pinkish purple threads of light dance from the middle outwards. Lan shyly puts a finger on it. At once a thick thread leaps to that very spot. Lan moves the finger, and it creeps along.'),
        prompt: q('Những sợi sáng đó làm bằng gì?', 'What are those threads of light made of?'),
        figure: { svg: figHook, alt: q('Quả cầu tối có các tia hồng tím.', 'A dark ball with pinkish purple streaks.') },
        options: [
          { text: q('Dây kim loại mảnh phát sáng', 'Thin glowing metal wires') },
          { text: q('Tia laser chiếu từ đế lên', 'Laser beams from the base') },
          { text: q('Chất khí đang cho điện chạy qua', 'Gas with electricity running through it') }
        ],
        answer: 2,
        reveal: q('Chất khí đang cho điện chạy qua. Bình thường khí không dẫn điện. Nhưng trong quả cầu, điện trường mạnh tới mức giật electron ra khỏi nguyên tử. Khí thành plasma, dẫn điện, phát sáng. Tắt công tắc là nó trong suốt trở lại.', 'Gas with electricity running through it. Gas normally does not conduct. In this ball the field is so strong that it tears electrons off atoms. The gas becomes plasma, conducts and glows. Switch it off and it is clear again.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-plasmaball/globe-lab',
        tasks: [
          { id: 'p11pb-t1', auto: true, text: q('Mở Sáng hay mờ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Brighter or dimmer. Get 4 cases right on the first guess.') },
          { id: 'p11pb-t2', auto: true, text: q('Mở Chơi cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Playing safely. Get 4 cases right on the first guess.') },
          { id: 'p11pb-t3', auto: false, text: q('Tìm trong nhà và ngoài phố ba thứ phát sáng nhờ khí, không nhờ dây nóng. Gợi ý: bảng hiệu. Rồi đánh dấu.', 'Find three things at home or in the street that glow by gas and not by a hot wire. Hint: shop signs. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Điện trường và chất khí', 'A field and a gas'), items: [
              { svg: figCore, alt: q('Quả cầu vàng nhỏ, bốn mũi tên đỏ toả ra.', 'A small yellow ball with four red arrows pointing out.'), text: q('Ở giữa là **điện cực** có điện áp **mấy ngàn vôn**, đổi chiều rất nhanh. Quanh nó có **điện trường mạnh**.', 'In the middle is an **electrode** at **thousands of volts**, reversing very fast. Around it is a **strong electric field**.') },
              { svg: figKnock, alt: q('Chấm xanh đâm vào quả cầu cam, một chấm xanh văng ra.', 'A blue dot hits an orange ball and a blue dot flies off.'), text: q('Khí trong cầu **rất loãng**. Electron lấy đủ đà, **đâm bật electron** của nguyên tử khác. Khí bị **ion hoá**.', 'The gas is **very thin**. Electrons gain enough speed to **knock electrons** off other atoms. The gas is **ionised**.') },
              { svg: figLight, alt: q('Quả cam toả sóng đỏ, quả xanh toả sóng tím.', 'An orange ball sends a red wave, a blue ball a purple one.'), text: q('Nguyên tử bị đâm nhận thêm năng lượng rồi **nhả ra thành ánh sáng**. **Loại khí** quyết định **màu**.', 'A struck atom takes in energy, then **gives it off as light**. The **kind of gas** sets the **colour**.') }
          ] },
          { type: 'check', question: mc('p11pb-c1', 'predict',
            q('Phòng tắt đèn. Nam cầm một bóng đèn ống không cắm điện, đưa lại gần quả cầu plasma đang bật mà chưa chạm vào. Bóng đèn thế nào?', 'In a dark room Nam holds a fluorescent tube, not plugged in, close to a running plasma ball without touching it. What does the tube do?'),
            [
              [q('Vẫn tối om', 'Stays dark'), q('Điện trường có dừng lại ở vỏ cầu không?', 'Does the field stop at the glass?')],
              [q('Tự phát sáng', 'Lights up'), q('Điện trường lan ra ngoài vỏ, làm khí trong ống sáng theo.', 'The field reaches outside and makes the gas in the tube glow.'), true],
              [q('Nổ ngay', 'Explodes'), q('Dòng điện qua đó lớn hay rất nhỏ?', 'Is the current through it big or tiny?')],
              [q('Giận dỗi vì ai cũng ngắm quả cầu mà không ngắm nó nên xin nghỉ việc về quê', 'Sulks since everyone admires the ball and nobody looks at it, then quits and goes home to its village'), q('Bóng đèn có biết ghen không?', 'Can a light tube be jealous?')]
            ],
            q('Chỗ tay con cầm chia ống ra: đoạn gần quả cầu sáng, đoạn bên kia thường tối.', 'Your hand splits the tube: the part by the ball shines and the far part usually stays dark.'),
            { svg: figC1, alt: q('Quả cầu và bóng đèn ống trắng.', 'A ball and a white tube.') }) },
          { type: 'chain', title: q('Vì sao thành sợi, vì sao theo tay', 'Why threads, why they follow you'), items: [
              { svg: figTrack, alt: q('Một sợi tím từ điện cực tới vỏ xanh.', 'A purple thread from the core to the blue glass.'), text: q('Chỗ khí **đã ion hoá** dẫn điện **tốt hơn** xung quanh. Dòng điện cứ đi lại chỗ đó, thành **sợi mảnh**.', 'Gas **already ionised** conducts **better** than the rest. Current keeps to that spot and makes a **thin thread**.') },
              { svg: figGlass, alt: q('Dải tím, tấm kính xanh và khối màu da.', 'A purple strip, a blue pane and a skin-coloured block.'), text: q('**Thuỷ tinh** không dẫn điện. Nhưng plasma và bàn tay ở hai bên thành một **tụ điện**, cho dòng **xoay chiều** nhỏ đi qua.', '**Glass** does not conduct. But plasma and hand on either side make a **capacitor**, which passes a small **alternating** current.') },
              { svg: figHand, alt: q('Các tia dồn về ngón tay chạm vỏ.', 'Streaks gathering at a finger on the glass.'), text: q('**Cơ thể dẫn điện** tốt hơn không khí. Vì vậy tia sáng **chọn lối qua tay** con.', 'Your **body conducts** better than air. So the streaks **take the way through your hand**.') }
          ] },
          { type: 'check', question: mc('p11pb-c2', 'explain',
            q('Không ai chạm vào, các sợi sáng vẫn cong lên và từ từ trườn về phía đỉnh cầu. Vì sao?', 'Nobody is touching the ball, yet the streaks bend upwards and slowly creep to the top. Why?'),
            [
              [q('Trên đỉnh có nam châm', 'A magnet on top'), q('Tháo đế ra soi có thấy nam châm nào trên đỉnh không?', 'Would you find a magnet up there?')],
              [q('Trái Đất đẩy chúng', 'The Earth pushes them'), q('Trọng lực kéo về phía nào?', 'Which way does gravity pull?')],
              [q('Khí nóng nổi lên', 'Hot gas rises'), q('Dọc theo tia, khí nóng hơn nên nhẹ hơn xung quanh.', 'Along a streak the gas is hotter and so lighter than its surroundings.'), true],
              [q('Chúng nghe nói trên đỉnh có tiệc sinh nhật với bánh kem nên rủ nhau trèo lên cho kịp giờ', 'They heard there is a birthday party with cake at the top and are all climbing up to be there on time'), q('Tia sáng có ăn bánh kem không?', 'Do streaks eat cake?')]
            ],
            q('Khói nhang bay lên cũng vì lẽ đó.', 'Incense smoke rises for the same reason.'),
            { svg: figC2, alt: q('Hai sợi sáng cong lên trong quả cầu.', 'Two streaks curving upwards in the ball.') }) },
          { type: 'chain', title: q('Họ hàng và an toàn', 'Relatives and safety'), items: [
              { svg: figKin, alt: q('Tia sét cam, ống đỏ và các dải xanh lá.', 'An orange bolt, a red tube and green bands.'), text: q('**Tia sét**, **đèn neon** và **cực quang** đều là khí bị ion hoá phát sáng. Chúng là **họ hàng**.', '**Lightning**, **neon signs** and **auroras** are all glowing ionised gas. They are **relatives**.') },
              { svg: figNoMetal, alt: q('Quả cầu có miếng kim loại, dấu gạch đỏ.', 'A ball with a metal piece and a red cross.'), text: q('**Không để kim loại** lên cầu, **không để gần** điện thoại, máy tính. **Người có máy tạo nhịp tim** nên đứng xa.', '**No metal** on the ball, and **keep it off** phones and computers. People with **heart pacemakers** should stay back.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta vẽ điện trường đều cho dễ tính. Thật ra nó mạnh nhất sát điện cực và đổi chiều liên tục.', 'We draw a uniform field to keep sums easy. In truth it is strongest by the core and keeps reversing.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: điện trường ở đâu mạnh, và dòng điện tìm được lối nào dễ nhất?', 'Ask: where is the field strong, and which way is easiest for the current?') },
        keyPoints: [
          { svg: figKnock, alt: q('Electron đâm mạnh làm khí bị ion hoá.', 'Fast electrons ionise the gas.'), text: q('Khí khi đó dẫn điện được.', 'Then the gas can conduct.') },
          { svg: figLight, alt: q('Loại khí quyết định màu ánh sáng.', 'The kind of gas sets the colour.'), text: q('Neon đỏ cam, argon tím.', 'Neon orange-red, argon purple.') },
          { svg: figHand, alt: q('Tia dồn về tay vì tay dẫn điện.', 'Streaks go to a hand, as it conducts.'), text: q('Vỏ kính giữ dòng điện nhỏ.', 'The glass keeps the current small.') }
        ],
        links: [
          { lesson: 'p11-efield', note: q('Con đã biết điện trường tác dụng lực lên điện tích. Ở đây lực đó đẩy electron nhanh tới mức đâm vỡ nguyên tử.', 'You know a field pushes on charges. Here the push makes electrons fast enough to break up atoms.') }
        ]
      },
      practice: {
        questions: [
          mc('p11pb-p1', 'find-error',
            q('Bạn nói: “Chạm vào có sao đâu, vậy điện trong này hiền lắm. Để đồng xu lên chơi cũng được.” Nhầm ở đâu?', 'A friend says, “Touching it is fine, so this electricity is gentle. We can put a coin on top.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Bên trong đang có bao nhiêu ngàn vôn?', 'How many thousand volts are inside?')],
              [q('Đồng xu quá nặng', 'The coin is too heavy'), q('Đồng xu có làm vỡ kính không?', 'Would a coin break the glass?')],
              [q('Chạm tay cũng chết', 'A touch is deadly'), q('Bao nhiêu người đã chạm ở bảo tàng rồi?', 'How many people have touched one in a museum?')],
              [q('Chính lớp thuỷ tinh giữ cho dòng điện rất nhỏ; kim loại gom điện lại một chỗ, có thể bật tia lửa gây phỏng, cháy giấy', 'It is the glass that keeps the current tiny; metal gathers it at one place and may spark, burn you or light paper'), q('Hiền là nhờ lớp vỏ, không phải nhờ nguồn điện.', 'The gentle part is the glass, not the supply.'), true]
            ],
            q('Có video thử để đồng xu lên rồi đưa kim loại lại gần: tia lửa nhảy ra thật. Đừng làm theo.', 'Some videos show a coin on top and metal brought near: real sparks jump. Do not copy them.'),
            { svg: figP1, alt: q('Đồng xu trên lớp kính, tia tím bên dưới.', 'A coin on glass with a purple streak below.') }),
          mc('p11pb-p2', 'what-if',
            q('Quả cầu bị nứt một khe nhỏ. Không khí bên ngoài từ từ tràn vào cho tới khi trong ngoài như nhau. Sau đó bật lên thì sao?', 'The ball gets a hairline crack. Outside air slowly leaks in until inside and outside are the same. What happens when it is switched on?'),
            [
              [q('Sáng gấp đôi', 'Twice as bright'), q('Khí đặc hơn thì electron chạy lấy đà có dễ không?', 'Is it easier to pick up speed in a crowd?')],
              [q('Tia dài ra ngoài', 'Streaks reach outside'), q('Khe nứt có kéo dài tia được không?', 'Can a crack stretch a streak?')],
              [q('Hầu như tối thui', 'It is all but dark'), q('Khí đặc quá, electron cứ va hoài, không đủ đà.', 'The gas is too dense: electrons keep bumping and never get up speed.'), true],
              [q('Nó hít được khí trời nên tỉnh táo hẳn, đòi chạy bộ mỗi sáng và ăn thêm rau xanh', 'With fresh air at last it feels wide awake, wants a jog every morning and starts eating greens'), q('Quả cầu có biết chạy bộ không?', 'Can a ball go jogging?')]
            ],
            q('Quả cầu nứt thì ngắt điện và bỏ đi, đừng cố dùng.', 'Unplug a cracked ball and throw it out; do not keep using it.'),
            { svg: figP2, alt: q('Quả cầu tối, mũi tên xanh đi vào.', 'A dark ball with a blue arrow going in.') }),
          mc('p11pb-p3', 'explain',
            q('Quả cầu này có tia đỏ cam, quả cầu kia tia tím, dù điện áp như nhau. Vì sao?', 'One ball has orange-red streaks and another purple ones, at the same voltage. Why?'),
            [
              [q('Vỏ kính được nhuộm', 'The glass is dyed'), q('Tắt đi thì vỏ có màu gì?', 'What colour is it when off?')],
              [q('Mỗi loại nguyên tử có những bậc năng lượng riêng, nên nhả ra ánh sáng mang màu riêng của mình', 'Each kind of atom has its own energy steps, so it gives off light in colours of its own'), q('Neon cho đỏ cam, argon cho tím xanh.', 'Neon gives orange-red, argon gives a bluish purple.'), true],
              [q('Tia tím nóng hơn', 'Purple streaks are hotter'), q('Màu ở đây do nhiệt hay do loại khí?', 'Is it heat or the kind of gas here?')],
              [q('Do cách ta nhìn', 'It depends on your eyes'), q('Hai người nhìn có thấy cùng màu không?', 'Do two people see the same colour?')]
            ],
            q('Nhà thiên văn cũng nhìn màu của khí mà biết trong ngôi sao có gì.', 'Astronomers read the colours of gas to learn what a star is made of.'),
            { svg: figP3, alt: q('Hai chấm tròn đỏ hồng và tím.', 'Two dots, rose red and purple.') }),
          {
            id: 'p11pb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giữa điện cực và vỏ cầu có lúc chênh nhau 3,5 kV, cách nhau 7 cm. Coi điện trường đều. Cường độ điện trường là bao nhiêu kV/m?', 'At one moment there are 3.5 kV between the core and the glass, 7 cm apart. Treat the field as uniform. How strong is it in kV/m?'),
            figure: { svg: figP4, alt: q('Điện cực vàng và vỏ cầu.', 'A yellow core and the glass.') },
            answer: 50, tolerance: 0, unit: q('kV/m', 'kV/m'),
            commonErrors: [
              { value: 0.5, feedback: q('Con chia cho xentimét. Đơn vị cần là mét.', 'You divided by centimetres. The unit asks for metres.') },
              { value: 24.5, feedback: q('Con nhân hai số. Điện trường là hiệu điện thế trên mỗi mét.', 'You multiplied. A field is volts per metre.') }
            ],
            wrongFeedback: q('Đổi khoảng cách sang mét trước.', 'Turn the distance into metres first.'),
            hint: q('E = U : d.', 'E = U ÷ d.'),
            explain: q('Thật ra gần điện cực nhỏ, điện trường còn mạnh hơn nhiều.', 'In truth, close to the small core the field is much stronger.')
          },
          {
            id: 'p11pb-p5', type: 'order', kind: 'predict',
            prompt: q('Từ công tắc tới ánh sáng: xếp thứ tự.', 'From switch to light: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Điện trường mạnh kéo electron chạy', 'A strong field makes electrons run') },
              { text: q('Electron đâm vào nguyên tử khí', 'Electrons crash into gas atoms') },
              { text: q('Nguyên tử nhận thêm năng lượng', 'The atoms take in extra energy') },
              { text: q('Nguyên tử nhả năng lượng thành ánh sáng', 'The atoms give it back as light') }
            ],
            wrongFeedback: q('Cái gì phải có trước để electron chạy?', 'What must come first for electrons to run?'),
            hint: q('Kéo, đâm, nhận, nhả.', 'Pull, crash, take, give.'),
            explain: q('Chuyện này xảy ra hàng tỉ tỉ lần trong mỗi sợi sáng.', 'This happens billions upon billions of times in each streak.')
          },
          mc('p11pb-p6', 'compute',
            q('Nguồn của quả cầu là điện xoay chiều có tần số 40 kHz. Mỗi chu kì dài bao nhiêu micrô giây?', 'The ball runs on alternating current at 40 kHz. How many microseconds long is one cycle?'),
            [
              [q('25 µs', '25 µs'), q('Lấy một chia cho tần số tính bằng héc.', 'Divide one by the frequency in hertz.'), true],
              [q('2,5 µs', '2.5 µs'), q('Kiểm lại số không khi đổi kilôhéc.', 'Check the zeros for kilohertz.')],
              [q('250 µs', '250 µs'), q('Dư một số không.', 'One zero too many.')],
              [q('400 µs', '400 µs'), q('Chu kì là nghịch đảo của tần số, không phải tỉ lệ thuận.', 'The period is one over the frequency, not a multiple of it.')]
            ],
            q('Điện nhà đổi chậm hơn nhiều: mỗi chu kì dài hai phần trăm giây.', 'Mains current is far slower: each cycle lasts two hundredths of a second.'),
            { svg: figP6, alt: q('Đường sóng màu xanh.', 'A blue wave.') })
        ]
      },
      apply: {
        intro: q('Cái móc sắt, vệt mưa trên kính xe, và ông ngoại có máy ở ngực.', 'An iron hook, rain on a car window and Grandpa’s chest device.'),
        questions: [
          mc('p11pb-a1', 'real-world',
            q('Em trai Nam để một miếng kim loại trên quả cầu đang bật, tay kia cầm cái móc sắt đưa lại gần để “bắt tia”. Nam nên làm gì?', 'Nam’s little brother has set a piece of metal on the running ball and is bringing an iron hook close to “catch a spark”. What should Nam do?'),
            [
              [q('Bảo em lùi ra, tắt ở ổ cắm, rồi kể người lớn', 'Tell him to step back, switch it off at the wall and tell an adult'), q('Tắt nguồn trước, đừng giật miếng kim loại khi còn điện.', 'Power off first; do not grab the metal while it is live.'), true],
              [q('Lấy tay hất miếng kim loại', 'Flick the metal off by hand'), q('Tay con sẽ thành đường đi của tia lửa thì sao?', 'What if your hand becomes the spark’s path?')],
              [q('Đổi móc sắt lớn hơn', 'Get him a bigger hook'), q('Móc lớn hơn thì tia yếu đi hay mạnh lên?', 'Would a bigger hook weaken the spark?')],
              [q('Phát cho em cái áo choàng và cây đũa phép, giới thiệu với cả nhà đây là phù thuỷ sấm sét', 'Give him a cape and a wand and present him to the family as the great wizard of thunder and lightning'), q('Áo choàng có cản được điện không?', 'Does a cape stop electricity?')]
            ],
            q('Muốn vui thì áp tay trần lên kính. Vậy là đủ thấy tia chạy theo rồi.', 'For fun, lay a bare hand on the glass. That is enough to see the streaks follow.'),
            { svg: figA1, alt: q('Quả cầu, chấm xám trên đỉnh, móc sắt.', 'A ball, a grey disc on top and an iron hook.') }),
          mc('p11pb-a2', 'connect',
            q('Trời mưa, giọt nước đầu tiên bò ngoằn ngoèo xuống kính xe để lại một vệt ướt. Các giọt sau cứ theo vệt đó mà chảy. Giống điều gì trong bài?', 'In the rain the first drop zigzags down a car window and leaves a wet trail. The next drops keep running down that trail. What in the lesson is this like?'),
            [
              [q('Neon có màu đỏ', 'Neon being red'), q('Giọt mưa có đổi màu không?', 'Do the drops change colour?')],
              [q('Khí nóng đi lên', 'Hot gas going up'), q('Giọt mưa đi lên hay đi xuống?', 'Do drops go up or down?')],
              [q('Kính ngăn dòng điện', 'Glass holding current back'), q('Ở đây có dòng điện nào không?', 'Is there any current here?')],
              [q('Lối đã mở sẵn thì dễ đi hơn, nên những gì tới sau dồn hết vào lối ấy thành sợi mảnh', 'A path once opened is easier, so whatever comes later crowds into it and forms a thin line'), q('Sét cũng đánh nhiều lần theo cùng một đường như vậy.', 'Lightning too strikes several times along one path.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: vệt nước nằm yên, còn sợi sáng thì trôi đi vì khí chuyển động.', 'The picture breaks at one point: a wet trail stays put, while a streak drifts as the gas moves.'),
            { svg: figA2, alt: q('Tấm kính có hai vệt nước xanh.', 'A pane with two blue water trails.') }),
          {
            id: 'p11pb-a3', type: 'open', kind: 'explain',
            prompt: q('Ông ngoại mới gắn máy tạo nhịp tim. Em họ con rủ: “Ông chạm quả cầu này đi, vui lắm!” Con làm gì, nói gì?', 'Grandpa has just had a heart pacemaker fitted. Your cousin says, “Touch this ball, Grandpa, it is great fun!” What do you do and say?'),
            figure: { svg: figA3, alt: q('Trái tim và đường nhịp đỏ.', 'A heart and a red pulse line.') },
            points: [
              q('Mời ông đứng xa; điện trường có thể làm nhiễu máy.', 'Ask him to stay back; the field may disturb the device.'),
              q('Tắt quả cầu, đừng bắt ông phải thử.', 'Switch the ball off and do not press him to try.'),
              q('Hỏi bác sĩ xem ông cần tránh những thiết bị nào.', 'Ask his doctor which devices he should avoid.')
            ],
            model: q('Con nói: “Khoan, ông có máy ở ngực mà. Con tắt cái này đã.” Rồi con kéo ghế cho ông ngồi đằng xa. “Để tụi con quay phim lại cho ông coi. Mai mốt đi khám, mình hỏi bác sĩ đồ nào ông nên né nha ông.”', 'I say, “Wait, Grandpa has a device in his chest. Let me turn this off first.” Then I fetch him a chair well away from it. “We will film it for you. At your next check-up, let us ask the doctor what you should keep away from.”'),
            explain: q('Người có máy tạo nhịp nên theo lời bác sĩ và tờ hướng dẫn.', 'People with pacemakers should follow their doctor and the leaflet.')
          }
        ],
        mission: q('Hỏi ba mẹ: bảng hiệu nào ở phố mình là đèn neon thật, bảng nào là LED? Nhìn gần thấy ống khí uốn cong hay hàng chấm sáng?', 'Ask your parents: which signs in your street are real neon and which are LED? Up close, do you see bent gas tubes or rows of dots?')
      },
      review: {
        cards: [
          { id: 'p11pb-r1', front: q('Plasma là gì?', 'What is plasma?'), back: q('Khí bị ion hoá, dẫn điện được.', 'Ionised gas that can conduct.') },
          { id: 'p11pb-r2', front: q('Vì sao khí trong cầu phải loãng?', 'Why must the gas be thin?'), back: q('Để electron đủ đường lấy đà.', 'So electrons have room to gain speed.') },
          { id: 'p11pb-r3', front: q('Vì sao tia dồn về ngón tay?', 'Why do streaks go to a finger?'), back: q('Cơ thể dẫn điện tốt hơn không khí.', 'A body conducts better than air.') },
          { id: 'p11pb-r4', front: q('Cái gì quyết định màu tia sáng?', 'What sets the colour?'), back: q('Loại khí trong cầu.', 'The kind of gas inside.') },
          { id: 'p11pb-r5', front: q('Có để kim loại lên quả cầu không?', 'May metal go on the ball?'), back: q('Không, có thể bật tia lửa.', 'No, it may spark.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
