/* Lesson: c11-lighter — Bật lửa gas: butane hoá lỏng dưới áp suất, mở van sôi thành khí, cháy đủ và thiếu oxygen, an toàn (Hoá 11, alkane, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-lighter/valve-lab'].model, D = M.draw;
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
  function lt(x, y, f, c) { return rect(x - 15, y - 26, 30, 56, WH, 3) + rect(x - 12, y + 27 - 50 * f, 24, 50 * f, c || BL, 1) + rect(x - 15, y - 38, 14, 10, DG, 1) + rect(x + 3, y - 38, 14, 9, RD, 2); }
  function flame(x, y, k, c) { return '<path d="M' + x + ',' + (y - 24 * k) + ' Q' + (x + 14 * k) + ',' + (y - 4 * k) + ' ' + (x + 9 * k) + ',' + (y + 6 * k) + ' Q' + x + ',' + (y + 14 * k) + ' ' + (x - 9 * k) + ',' + (y + 6 * k) + ' Q' + (x - 14 * k) + ',' + (y - 4 * k) + ' ' + x + ',' + (y - 24 * k) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function up(x, y, h, c) { return path('M' + x + ',' + y + ' V' + (y - h) + ' M' + (x - 6) + ',' + (y - h + 7) + ' L' + x + ',' + (y - h) + ' L' + (x + 6) + ',' + (y - h + 7), c, 4); }
  var figHook = q2(lt(84, 68, 0.5) + ball(126, 46, 4, SB) + ball(138, 36, 4, SB) + ball(132, 60, 4, SB) + path('M104,42 H116', DG, 3));

  /* learning part 1 */
  var figBoil = mid('<path d="M66,34 H94 V92 H66 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="4"/>' + ball(75, 78, 4, WH) + ball(85, 66, 4, WH) + ball(76, 54, 4, WH) + up(80, 28, 16, SB) + rect(120, 26, 10, 60, WH, 5) + rect(122, 54, 6, 32, RD, 0) + ball(125, 92, 9, RD));
  var figPress = mid(rect(74, 22, 60, 80, WH, 4) + rect(77, 66, 54, 33, BL, 1) + ball(88, 36, 4, SB) + ball(104, 32, 4, SB) + ball(120, 38, 4, SB) + path('M92,46 V60 M87,55 L92,61 L97,55 M116,46 V60 M111,55 L116,61 L121,55', RD, 4));
  var figChain = mid(ball(76, 40, 9, DG) + ball(92, 50, 9, DG) + ball(108, 40, 9, DG) + ball(124, 50, 9, DG) + rect(66, 74, 70, 20, BL, 4));

  /* learning part 2 */
  var figOpen = mid(lt(84, 64, 0.5) + path('M92,20 V12', DG, 3) + ball(118, 42, 4, SB) + ball(130, 32, 4, SB) + ball(142, 24, 4, SB) + path('M104,46 L112,44', DG, 3));
  var figSpark = mid(ball(76, 64, 17, GY) + path('M76,52 V76 M64,64 H88', INK, 3) + path('M100,58 L112,50 M102,66 H118 M100,74 L112,82', OR, 4) + flame(136, 66, 1.1, YL));
  var figBlue = mid(flame(78, 64, 1.3, BL) + flame(130, 64, 1.3, YL) + ball(122, 24, 4, DG) + ball(134, 18, 4, DG) + ball(140, 28, 4, DG));

  /* learning part 3 */
  var figHot = mid(ball(72, 36, 12, YL) + path('M72,16 V10 M52,36 H46 M58,50 L53,55 M88,50 L94,56', OR, 3) + lt(122, 66, 0.4, RD) + path('M98,52 L90,48 M98,70 H89 M146,52 L154,48 M146,70 H155', RD, 4));
  var figHigh = mid(rect(94, 18, 54, 34, '#a16207', 3) + path('M121,20 V50', INK, 3) + ball(116, 36, 3, YL) + ball(74, 66, 10, SK) + rect(65, 78, 18, 24, GN, 4));

  /* questions */
  var figC1 = q2(lt(78, 68, 0.9) + lt(130, 68, 0.45));
  var figC2 = q2(lt(84, 68, 0.5) + path('M130,40 V84 M112,51 L148,73 M112,73 L148,51', SB, 5));
  var figP1 = q2('<path d="M58,98 Q70,70 88,82 Q104,62 122,82 Q140,72 150,98 Z" fill="#a8a29e" stroke="' + INK + '" stroke-width="4"/>' + lt(104, 50, 0.06));
  var figP2 = q2(ball(80, 60, 13, DG) + ball(80, 38, 6, WH) + ball(80, 82, 6, WH) + ball(58, 60, 6, WH) + ball(102, 60, 6, WH) + rect(118, 34, 30, 56, WH, 3));
  var figP3 = q2('<path d="M80,42 Q80,30 104,30 Q128,30 128,42 V94 Q128,100 120,100 H88 Q80,100 80,94 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + rect(97, 18, 14, 12, DG, 2) + ball(90, 78, 3, BL) + ball(104, 86, 3, BL) + ball(118, 76, 3, BL));
  var figP4 = q2(flame(82, 64, 1.4, YL) + ball(120, 48, 6, RD) + ball(130, 48, 8, DG) + ball(141, 48, 6, RD) + ball(116, 76, 6, RD) + ball(126, 76, 8, DG) + ball(137, 76, 6, RD));
  var figP5 = ABC;
  var figP6 = q2(rect(60, 80, 14, 14, BL, 2) + '<path d="M92,34 Q148,20 148,60 Q148,98 104,94 Q84,88 92,34 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="4"/>');
  var figA1 = q2(rect(62, 66, 60, 30, GY, 3) + path('M70,64 H88 M98,64 H116', INK, 5) + path('M76,50 Q70,42 76,34 M106,50 Q100,42 106,34 M134,60 Q128,50 134,42', OR, 4));
  var figA2 = q2(rect(62, 48, 74, 48, GY, 6) + path('M136,62 H154', INK, 7) + rect(92, 38, 14, 10, DG, 2) + path('M99,34 V18 M90,28 Q86,22 90,16 M108,28 Q112,22 108,16', SB, 4));
  var figA3 = q2(rect(56, 44, 94, 14, '#a16207', 2) + path('M62,58 V100 M146,58 V100', INK, 5) + ball(92, 74, 9, SK) + rect(82, 84, 20, 16, OR, 4) + rect(118, 84, 9, 15, RD, 2));
  var figSummary = figPress;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-lighter',
    version: 1,
    minutes: 45,
    summary: q('Butane sôi ở khoảng 0 độ. Trong vỏ kín, hơi của nó ép lại nên phần còn lại vẫn lỏng. Mở van, nó sôi thành khí, trộn với không khí rồi cháy.', 'Butane boils near 0 degrees. Sealed in, its own vapour presses and the rest stays liquid. Open the valve: it boils, mixes with air and burns.'),
    terms: [q('butane', 'butane'), q('hoá lỏng', 'liquefy'), q('áp suất hơi', 'vapour pressure'), q('nhiệt độ sôi', 'boiling point')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Quân Audio', verified: '2026-12-27', title: q('Nguyên lí hoạt động và cấu tạo của bật lửa', 'How a lighter is built and works (Vietnamese)'), url: 'https://www.youtube.com/watch?v=iqS0Fo-p54E' },
      { kind: 'video', lang: 'en', source: 'Everyday Enginuity', verified: '2026-12-27', title: q('Bật lửa hoạt động thế nào? (tiếng Anh)', 'How a lighter works: butane and a tiny spark'), url: 'https://www.youtube.com/watch?v=PEqXmxQ2bLA' }
    ],
    steps: {
      hook: {
        scenario: q('Trong tủ kính ở tiệm tạp hoá có mấy cái bật lửa vỏ trong suốt. Nam nhìn kĩ: bên trong có chất lỏng sóng sánh như nước. Vậy mà khi chú bán hàng bật lên, chẳng có giọt nào chảy ra, chỉ có khí và ngọn lửa.', 'In the glass case of the corner shop are some see-through lighters. Nam looks closely: a liquid sloshes inside like water. Yet when the shopkeeper lights one, not a drop runs out, just gas and a flame.'),
        prompt: q('Vì sao ở trong là chất lỏng mà ra ngoài lại thành khí?', 'Why is it liquid inside but gas outside?'),
        figure: { svg: figHook, alt: q('Bật lửa trong suốt có chất lỏng, bên ngoài là khí.', 'A see-through lighter with liquid; gas outside.') },
        options: [
          { text: q('Lửa nấu nó bốc hơi', 'The flame boils it off') },
          { text: q('Không khí làm nó tan', 'Air dissolves it') },
          { text: q('Ra ngoài thì hết bị ép', 'Outside it is not pressed') }
        ],
        answer: 2,
        reveal: q('Ra ngoài thì hết bị ép. Butane sôi ở khoảng 0 độ, nên phòng ấm là đủ làm nó thành khí. Trong vỏ kín, phần khí bay lên trước ép lại phần còn lại, giữ cho nó lỏng. Van vừa mở, sức ép giảm, chất lỏng sôi ngay.', 'Outside it is not pressed. Butane boils near 0 degrees, so a warm room is enough to make it gas. In the sealed case the first gas to form presses on the rest and keeps it liquid. Open the valve, the pressing drops and it boils at once.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-lighter/valve-lab',
        tasks: [
          { id: 'c11lt-t1', auto: true, text: q('Mở Áp suất bên trong. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The pressure inside. Get 4 cases right on the first guess.') },
          { id: 'c11lt-t2', auto: true, text: q('Mở Cất cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Keeping it safely. Get 4 cases right on the first guess.') },
          { id: 'c11lt-t3', auto: false, text: q('Cùng người lớn đi một vòng quanh nhà. Bật lửa, diêm đang để ở đâu? Em bé có với tới không? Nhờ người lớn cất lên cao. Rồi đánh dấu.', 'Walk round the home with an adult. Where are lighters and matches kept? Could a small child reach them? Ask the adult to move them up high. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Khí mà lại lỏng', 'A gas that is liquid'), items: [
              { svg: figBoil, alt: q('Ống chất lỏng sủi bọt và nhiệt kế.', 'A bubbling tube of liquid and a thermometer.'), text: q('**Butane** (C₄H₁₀) sôi ở khoảng **0 độ**. Ở trong phòng ấm, nó **muốn thành khí**.', '**Butane** (C₄H₁₀) boils near **0 degrees**. In a warm room it **tends to become gas**.') },
              { svg: figPress, alt: q('Vỏ kín: hơi ở trên ép xuống chất lỏng.', 'A sealed case: vapour above presses on liquid.'), text: q('Trong vỏ kín, hơi **tích lại và ép xuống**, mạnh cỡ **hai lần** khí quyển. Phần còn lại **đành ở thể lỏng**.', 'Sealed in, vapour **builds up and presses down**, about **twice** as hard as the air. The rest **stays liquid**.') },
              { svg: figChain, alt: q('Bốn nguyên tử carbon nối nhau và chất lỏng xanh.', 'Four linked carbon atoms and blue liquid.'), text: q('**Bốn carbon** là vừa tầm. Mạch **ngắn hơn** thì khó hoá lỏng, mạch **dài hơn** thì khó thành khí.', '**Four carbons** is about right. **Shorter** chains are hard to liquefy, **longer** ones hard to turn to gas.') }
          ] },
          { type: 'check', question: mc('c11lt-c1', 'predict',
            q('Hai bật lửa cùng loại, để cùng một phòng. Một cái còn đầy, một cái còn phân nửa. Khí bên trong cái nào đẩy mạnh hơn?', 'Two lighters of one kind sit in the same room. One is full, the other half full. In which does the gas push harder?'),
            [
              [q('Cái còn đầy', 'The full one'), q('Chất lỏng nhiều hơn thì hơi có nóng hơn không?', 'Does more liquid make warmer vapour?')],
              [q('Hai cái như nhau', 'They push alike'), q('Còn chất lỏng thì hơi đẩy bao nhiêu là do nhiệt độ.', 'While liquid remains, temperature sets the push.'), true],
              [q('Cái còn phân nửa', 'The half-full one'), q('Chỗ trống rộng hơn có đẩy mạnh hơn không?', 'Does more empty space push harder?')],
              [q('Cái nào được khen là đẹp trai hơn thì phồng mũi lên và đẩy mạnh hơn hẳn', 'Whichever is told it is handsome puffs itself up and pushes much harder'), q('Bật lửa có mũi không?', 'Do lighters have noses?')]
            ],
            q('Nên ngọn lửa cao gần như nhau từ lúc đầy tới lúc sắp cạn.', 'So the flame is nearly as tall from full until almost empty.'),
            { svg: figC1, alt: q('Hai bật lửa, một đầy, một nửa.', 'Two lighters, one full and one half full.') }) },
          { type: 'chain', title: q('Thành ngọn lửa', 'Becoming a flame'), items: [
              { svg: figOpen, alt: q('Bật lửa mở van, bọt khí bay ra.', 'A lighter with an open valve and gas coming out.'), text: q('**Mở van**: sức ép giảm, butane **sôi ngay** và phun ra thành **khí**.', '**Open the valve**: the pressing drops, butane **boils at once** and streams out as **gas**.') },
              { svg: figSpark, alt: q('Bánh xe đánh lửa, tia cam, ngọn lửa.', 'A spark wheel, orange sparks and a flame.'), text: q('Khí **trộn với oxygen**. Bánh xe hoặc nút bấm tạo **tia lửa**, đủ nóng để hỗn hợp **bắt cháy**.', 'The gas **mixes with oxygen**. A wheel or a button makes a **spark** hot enough to **light** the mixture.') },
              { svg: figBlue, alt: q('Lửa xanh bên trái, lửa vàng có muội bên phải.', 'A blue flame, and a yellow one with soot.'), text: q('**Đủ** oxygen: lửa **xanh**, ra CO₂ và nước. **Thiếu**: lửa **vàng**, có **muội** và khí độc **CO**.', '**Enough** oxygen: a **blue** flame, CO₂ and water. **Too little**: **yellow**, with **soot** and poisonous **CO**.') }
          ] },
          { type: 'check', question: mc('c11lt-c2', 'explain',
            q('Sáng mùa đông trên đỉnh núi lạnh đóng băng. Người dẫn đường bật mãi, có tia lửa mà không lên lửa. Vì sao?', 'On a freezing mountain top in winter the guide’s lighter sparks again and again but will not light. Why?'),
            [
              [q('Tia lửa quá lạnh', 'The spark is too cold'), q('Tia lửa có nóng không?', 'Is a spark hot?')],
              [q('Trên núi hết oxygen', 'No oxygen up there'), q('Vậy người dẫn đường thở bằng gì?', 'Then what is the guide breathing?')],
              [q('Butane hầu như không bốc hơi', 'Butane hardly evaporates'), q('Lạnh hơn nhiệt độ sôi thì hơi quá yếu để phun ra.', 'Below its boiling point, vapour is too weak to come out.'), true],
              [q('Ngọn lửa mắc cỡ vì chưa mặc áo ấm, đòi khoác khăn choàng rồi mới chịu ra chào', 'The flame is shy without a coat and wants a scarf before it will come out and say hello'), q('Lửa có cần khăn choàng không?', 'Does fire need a scarf?')]
            ],
            q('Người leo núi hay dùng gas trộn thêm propane, thứ sôi ở nhiệt độ thấp hơn nhiều.', 'Climbers often use gas mixed with propane, which boils at a far lower temperature.'),
            { svg: figC2, alt: q('Bật lửa và bông tuyết.', 'A lighter and a snowflake.') }) },
          { type: 'chain', title: q('Vật nhỏ, nguy hiểm lớn', 'Small thing, big danger'), items: [
              { svg: figHot, alt: q('Mặt trời nóng, bật lửa đỏ bị ép ra.', 'A hot sun and a red lighter straining outwards.'), text: q('Càng **nóng**, hơi ép càng **mạnh**. Bỏ quên trên **xe hơi phơi nắng**, vỏ có thể **nứt hoặc nổ**.', 'The **hotter** it is, the **harder** vapour pushes. Left in a **car in the sun**, the case may **crack or burst**.') },
              { svg: figHigh, alt: q('Tủ cao, em bé đứng dưới.', 'A high cupboard and a small child below.'), text: q('Bật lửa **không phải đồ chơi**. Người lớn cất **trên cao, có khoá**. Con thấy ở đâu thì **báo ngay**.', 'A lighter is **not a toy**. Adults lock it **up high**. If you find one, **tell someone at once**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Gas trong bật lửa thường là hỗn hợp butane, isobutane và propane, nên nhiệt độ sôi hơi khác con số trong bài.', 'Lighter gas is often a mix of butane, isobutane and propane, so its boiling point differs a little from the figure here.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất này đang bị ép bao nhiêu và đang nóng bao nhiêu?', 'Ask: how hard is this substance pressed, and how warm is it?') },
        keyPoints: [
          { svg: figPress, alt: q('Trong vỏ kín, hơi ép giữ butane lỏng.', 'Sealed in, vapour keeps butane liquid.'), text: q('Mở van là sôi.', 'Open the valve and it boils.') },
          { svg: figBlue, alt: q('Đủ oxygen lửa xanh, thiếu lửa vàng.', 'Enough oxygen: blue. Too little: yellow.'), text: q('Lửa vàng sinh muội và CO.', 'Yellow flames give soot and CO.') },
          { svg: figHigh, alt: q('Cất trên cao, xa nắng nóng.', 'Keep it high up, away from heat.'), text: q('Nhặt được thì đưa người lớn.', 'Hand any you find to an adult.') }
        ],
        links: [
          { lesson: 'c11-alkane', note: q('Con đã biết alkane mạch dài thì sôi ở nhiệt độ cao hơn. Bật lửa dùng đúng alkane có mạch vừa tầm.', 'You know that alkanes with longer chains boil at higher temperatures. A lighter uses the alkane of just the right length.') }
        ]
      },
      practice: {
        questions: [
          mc('c11lt-p1', 'find-error',
            q('Bạn nói: “Bật lửa hết lửa là rỗng rồi. Quăng vô đống rác đang đốt cho gọn.” Nhầm ở đâu?', 'A friend says, “A lighter that no longer lights is empty. Toss it in the burning rubbish.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Sao biết chắc là rỗng?', 'How do you know it is empty?')],
              [q('Phải quăng từ xa', 'Throw it from afar'), q('Mảnh vỡ có bay xa không?', 'Can fragments fly far?')],
              [q('Đốt trong nhà mới sai', 'It is wrong indoors'), q('Ngoài sân thì vỏ có bớt nổ không?', 'Does being outside stop it bursting?')],
              [q('Bên trong thường còn sót gas; gặp nóng, áp suất tăng vọt làm vỏ nổ, văng mảnh và lửa vào người', 'Some gas is usually left; heated, its pressure shoots up, the case bursts and flings pieces and fire at people'), q('Bình xịt muỗi, bình sơn cũng nguy hiểm y vậy.', 'Insect sprays and paint cans are just as dangerous.'), true]
            ],
            q('Bật lửa hỏng thì đưa người lớn xử lí, đừng tự tháo hay đập.', 'Give a broken lighter to an adult; never open or smash it.'),
            { svg: figP1, alt: q('Bật lửa trên đống tro.', 'A lighter on a heap of ash.') }),
          mc('c11lt-p2', 'what-if',
            q('Methane sôi ở −162 độ. Giả sử nạp methane vào vỏ bật lửa thường, ép cũng nhẹ như vậy. Chuyện gì xảy ra?', 'Methane boils at −162 degrees. Suppose you fill an ordinary lighter case with it, pressed just as gently. What happens?'),
            [
              [q('Dùng được lâu hơn', 'It lasts longer'), q('Khí chiếm chỗ nhiều hay ít hơn chất lỏng?', 'Does gas take more or less room than liquid?')],
              [q('Nó hoá thành nước', 'It turns into water'), q('Muốn ra nước thì phải làm gì với methane?', 'What must you do to methane to get water?')],
              [q('Toàn khí, mau hết sạch', 'All gas, soon used up'), q('Phòng ấm quá nên methane không chịu hoá lỏng.', 'A room is far too warm for methane to turn liquid.'), true],
              [q('Bật lửa bay lên trần nhà, làm quen với bóng bay rồi rủ nhau đi du lịch vòng quanh thế giới', 'The lighter floats to the ceiling, befriends a balloon and sets off with it on a trip round the world'), q('Vỏ bật lửa nặng hay nhẹ hơn không khí?', 'Is the case lighter than air?')]
            ],
            q('Vì vậy xe chạy khí thiên nhiên phải dùng bình thép dày, nén rất mạnh.', 'That is why natural-gas vehicles need thick steel tanks at very high pressure.'),
            { svg: figP2, alt: q('Phân tử methane và vỏ bật lửa trống.', 'A methane molecule and an empty case.') }),
          mc('c11lt-p3', 'explain',
            q('Nấu liên tục nồi bánh chưng, vỏ bình gas mát lạnh, đọng cả giọt nước. Vì sao?', 'After hours of boiling rice cakes, the gas cylinder feels cold and is beaded with water. Why?'),
            [
              [q('Bình bị xì nước', 'It is leaking water'), q('Trong bình có chứa nước không?', 'Is there water inside?')],
              [q('Chất lỏng trong bình phải lấy nhiệt để hoá hơi, nên vỏ mất nhiệt và hơi nước ngoài không khí ngưng lại trên đó', 'The liquid inside must take in heat to become vapour, so the wall cools and moisture from the air condenses on it'), q('Càng dùng nhiều gas, vỏ càng mất nhiều nhiệt.', 'The more gas you use, the more heat the wall loses.'), true],
              [q('Bếp hút hết hơi ấm', 'The cooker sucks up warmth'), q('Bếp hút hay toả nhiệt?', 'Does a cooker take or give heat?')],
              [q('Bình gas đổ mồ hôi', 'The cylinder is sweating'), q('Kim loại có tuyến mồ hôi không?', 'Does metal have sweat glands?')]
            ],
            q('Đừng dội nước sôi hay hơ lửa cho bình ấm lên. Rất nguy hiểm.', 'Never pour boiling water on it or warm it over a flame. That is very dangerous.'),
            { svg: figP3, alt: q('Bình gas xám có giọt nước.', 'A grey cylinder with drops of water.') }),
          {
            id: 'c11lt-p4', type: 'numeric', kind: 'compute',
            prompt: q('2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O. Đốt hết 5,8 g butane (58 g/mol) thì thải ra bao nhiêu gam CO₂ (44 g/mol)?', '2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O. Burning 5.8 g of butane (58 g/mol) gives off how many grams of CO₂ (44 g/mol)?'),
            figure: { svg: figP4, alt: q('Ngọn lửa và hai phân tử CO₂.', 'A flame and two CO₂ molecules.') },
            answer: 17.6, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 4.4, feedback: q('Mỗi phân tử butane có mấy nguyên tử carbon?', 'How many carbon atoms are in one butane?') },
              { value: 35.2, feedback: q('Số 8 ứng với mấy phân tử butane?', 'The 8 goes with how many butane molecules?') }
            ],
            wrongFeedback: q('Đổi khối lượng butane ra mol trước.', 'First turn the mass of butane into moles.'),
            hint: q('Một butane cho bốn CO₂.', 'One butane makes four CO₂.'),
            explain: q('CO₂ nặng hơn cả lượng butane đã đốt, vì có thêm oxygen từ không khí.', 'The CO₂ outweighs the butane, as oxygen from the air has joined in.')
          },
          {
            id: 'c11lt-p5', type: 'order', kind: 'predict',
            prompt: q('Từ chất lỏng tới ngọn lửa: xếp thứ tự.', 'From liquid to flame: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Van hé mở', 'The valve opens a little') },
              { text: q('Butane lỏng sôi thành khí', 'Liquid butane boils into gas') },
              { text: q('Khí trộn với không khí', 'The gas mixes with air') },
              { text: q('Hỗn hợp bắt cháy', 'The mixture catches fire') }
            ],
            wrongFeedback: q('Còn đóng kín thì butane có sôi được không?', 'Can butane boil while shut in?'),
            hint: q('Mở, sôi, trộn, cháy.', 'Open, boil, mix, burn.'),
            explain: q('Bỏ bước trộn thì không cháy được: lửa cần oxygen.', 'Without mixing nothing burns: fire needs oxygen.')
          },
          mc('c11lt-p6', 'compute',
            q('5 mL butane lỏng hoá hơi hết, thành khoảng 1,2 L khí. Thể tích tăng bao nhiêu lần?', '5 mL of liquid butane turns fully into about 1.2 L of gas. How many times bigger is its volume?'),
            [
              [q('240 lần', '240 times'), q('Đổi lít ra mililít rồi chia.', 'Turn litres into millilitres, then divide.'), true],
              [q('0,24 lần', '0.24 times'), q('Vậy là nhỏ đi. Hai số đã cùng đơn vị chưa?', 'That means it shrank. Are the units the same?')],
              [q('24 lần', '24 times'), q('Một lít có bao nhiêu mililít?', 'How many millilitres in a litre?')],
              [q('6 lần', '6 times'), q('Con nhân hai số rồi. Cần so sánh cơ mà.', 'You multiplied. We want to compare.')]
            ],
            q('Hoá lỏng giúp cất rất nhiều gas trong chiếc vỏ bé xíu.', 'Turning it to liquid packs a lot of gas into a tiny case.'),
            { svg: figP6, alt: q('Khối lỏng nhỏ và đám khí to.', 'A small block of liquid and a big cloud of gas.') })
        ]
      },
      apply: {
        intro: q('Mùi gas trong bếp, nồi áp suất, và em bé dưới gầm bàn.', 'A smell of gas, a pressure cooker and a child under the table.'),
        questions: [
          mc('c11lt-a1', 'real-world',
            q('Con đi học về, mở cửa thì mùi gas nồng nặc trong bếp. Nhà không có ai. Làm gì?', 'You get home from school and open the door to a strong smell of gas from the kitchen. No one is in. What do you do?'),
            [
              [q('Không đụng công tắc, để cửa mở, ra ngoài thật xa rồi gọi người lớn và 114', 'Touch no switches, leave the door open, get well away, then call an adult and 114'), q('Một tia lửa điện nhỏ ở công tắc cũng đủ làm gas nổ.', 'One tiny spark in a switch is enough to set gas off.'), true],
              [q('Bật quạt cho bay mùi', 'Turn on a fan'), q('Bật công tắc thì bên trong có gì loé lên?', 'What flashes inside a switch?')],
              [q('Vào bếp dò chỗ rò', 'Go in to find the leak'), q('Lỡ nổ lúc con đang đứng đó thì sao?', 'What if it blows while you stand there?')],
              [q('Đeo kẹp phơi đồ lên mũi, ngồi làm bài tập cho xong rồi nấu mì ăn mừng vì hết ngửi thấy mùi', 'Put a clothes peg on your nose, finish your homework and cook noodles to celebrate not smelling it'), q('Không ngửi thấy thì gas có biến mất không?', 'Does gas vanish when you cannot smell it?')]
            ],
            q('Gas bếp nặng hơn không khí nên đọng ở sàn. Đừng dùng điện thoại trong nhà lúc đó.', 'Cooking gas is heavier than air and pools on the floor. Do not use a phone inside.'),
            { svg: figA1, alt: q('Bếp gas có luồng mùi màu cam.', 'A gas cooker with orange wafts of smell.') }),
          mc('c11lt-a2', 'connect',
            q('Trong nồi áp suất đậy kín, nước nóng hơn 100 độ mà chưa sôi sùng sục. Van xì thì nó trào hơi ngay. Giống điều gì trong bài?', 'In a sealed pressure cooker, water is above 100 degrees and yet not at a rolling boil. Release the valve and steam gushes at once. What in the lesson is this like?'),
            [
              [q('Lửa vàng có muội', 'Yellow, sooty flames'), q('Trong nồi có gì đang cháy không?', 'Is anything burning in the pot?')],
              [q('Bánh xe đánh ra tia lửa', 'The wheel making sparks'), q('Trong nồi có gì cọ vào nhau không?', 'Is anything being struck?')],
              [q('Mạch carbon dài thì khó sôi', 'Long chains boiling less easily'), q('Phân tử nước có dài ra không?', 'Did water molecules get longer?')],
              [q('Bị ép đủ mạnh thì một chất vẫn ở thể lỏng dù đã nóng quá mức sôi bình thường của nó', 'Pressed hard enough, a substance stays liquid even when hotter than its usual boiling point'), q('Hạ sức ép xuống là nó sôi bùng lên.', 'Lower the pressing and it boils up.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nồi cần bếp đun nóng, còn butane thì chỉ cần hơi ấm của căn phòng.', 'The picture breaks at one point: the pot needs a stove, while butane needs no more than the warmth of a room.'),
            { svg: figA2, alt: q('Nồi áp suất xì hơi.', 'A pressure cooker letting off steam.') }),
          {
            id: 'c11lt-a3', type: 'open', kind: 'explain',
            prompt: q('Em con bốn tuổi trốn dưới gầm bàn, tay cầm cái bật lửa nhặt được. Thấy con, em sợ bị mắng, định chui sâu vào. Con nói gì, làm gì?', 'Your four-year-old sibling is hiding under the table, holding a lighter they found. Seeing you, they fear a scolding and start to crawl further in. What do you say and do?'),
            figure: { svg: figA3, alt: q('Em bé dưới gầm bàn, cạnh cái bật lửa đỏ.', 'A small child under a table by a red lighter.') },
            points: [
              q('Nói nhẹ nhàng để em đưa ra, không la.', 'Speak gently so they hand it over; no shouting.'),
              q('Báo người lớn để cất lại trên cao, có khoá.', 'Tell an adult, so it is locked up high.'),
              q('Dặn em: thấy lửa thì chạy ra ngoài, đừng trốn.', 'Teach them: if there is fire, run out, never hide.')
            ],
            model: q('Con ngồi xuống ngang tầm em: “Chị không la đâu. Đưa chị cái đó nha. Giỏi quá!” Rồi con đưa cho ba cất lên tủ cao. Con dặn em: “Lần sau thấy cái này thì đừng đụng, chạy đi kêu người lớn. Mà lỡ có lửa thì chạy ra ngoài nghe, đừng trốn.”', 'I sit down at eye level: “I will not shout. Can you give me that? Well done!” I hand it to Dad to lock away up high. Then I say, “Next time, do not touch it, run and call a grown-up. And if there is ever a fire, run outside. Do not hide.”'),
            explain: q('Trẻ nhỏ hay trốn vì sợ, nên lính cứu hoả rất khó tìm. Em nói ra là em giỏi.', 'Small children often hide in fear, and firefighters struggle to find them. Praise them for telling.')
          }
        ],
        mission: q('Nhúng một ngón tay vào nước rồi thổi nhẹ. Ngón nào mát hơn, ngón ướt hay ngón khô? Nước đã lấy nhiệt ở đâu để bay hơi?', 'Dip one finger in water and blow gently. Which feels cooler, the wet one or a dry one? Where did the water get the heat to evaporate?')
      },
      review: {
        cards: [
          { id: 'c11lt-r1', front: q('Vì sao butane trong bật lửa ở thể lỏng?', 'Why is butane liquid in a lighter?'), back: q('Hơi của nó ép lại trong vỏ kín.', 'Its own vapour presses on it.') },
          { id: 'c11lt-r2', front: q('Mở van thì sao?', 'What happens when the valve opens?'), back: q('Sức ép giảm, butane sôi thành khí.', 'Pressing drops and it boils into gas.') },
          { id: 'c11lt-r3', front: q('Lửa vàng, có muội nghĩa là gì?', 'What does a yellow, sooty flame mean?'), back: q('Thiếu oxygen, có thể sinh CO.', 'Too little oxygen; CO may form.') },
          { id: 'c11lt-r4', front: q('Vì sao đừng để bật lửa trong xe phơi nắng?', 'Why not leave a lighter in a hot car?'), back: q('Áp suất tăng, vỏ có thể nổ.', 'Pressure rises and it may burst.') },
          { id: 'c11lt-r5', front: q('Ngửi thấy mùi gas nồng thì làm gì?', 'What if you smell strong gas?'), back: q('Không đụng công tắc, ra ngoài, gọi 114.', 'Touch no switches, get out, call 114.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
