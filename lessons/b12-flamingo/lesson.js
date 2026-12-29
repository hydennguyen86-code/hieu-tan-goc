/* Lesson: b12-flamingo — Hồng hạc: màu hồng từ carotenoid trong thức ăn, kiểu gene và môi trường, vàng da do cà rốt và vàng mắt (Sinh học 12, thường biến, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-flamingo/pink-lab'].model, D = M.draw;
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
  var PI = '#f472b6', PA = '#fce7f3', GR = '#cbd5e1';
  function bird(x, y, k, c) { function p(a, b) { return (x + a * k) + ',' + (y + b * k); }
    return path('M' + p(-2, 18) + ' L' + p(-2, 46) + ' M' + p(8, 18) + ' L' + p(8, 46), INK, 3) + path('M' + p(-14, 4) + ' Q' + p(-30, -10) + ' ' + p(-18, -22) + ' Q' + p(-8, -32) + ' ' + p(-20, -38), INK, 11 * k) + path('M' + p(-14, 4) + ' Q' + p(-30, -10) + ' ' + p(-18, -22) + ' Q' + p(-8, -32) + ' ' + p(-20, -38), c, 6 * k) + '<path d="M' + p(-20, 6) + ' Q' + p(-12, -10) + ' ' + p(8, -8) + ' Q' + p(26, -6) + ' ' + p(28, 8) + ' Q' + p(14, 22) + ' ' + p(-4, 20) + ' Q' + p(-18, 18) + ' ' + p(-20, 6) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x - 21 * k, y - 38 * k, 6 * k, c) + path('M' + p(-27, -37) + ' L' + p(-34, -30), INK, 4); }
  function shrimp(x, y, c) { return path('M' + (x - 10) + ',' + (y - 4) + ' Q' + x + ',' + (y - 14) + ' ' + (x + 9) + ',' + (y - 2) + ' Q' + (x + 10) + ',' + (y + 8) + ' ' + (x + 1) + ',' + (y + 9), c, 6) + path('M' + (x - 10) + ',' + (y - 4) + ' L' + (x - 18) + ',' + (y - 10), c, 2); }
  function feather(x, y, c) { return '<path d="M' + x + ',' + (y - 28) + ' Q' + (x + 14) + ',' + (y - 6) + ' ' + x + ',' + (y + 18) + ' Q' + (x - 14) + ',' + (y - 6) + ' ' + x + ',' + (y - 28) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + x + ',' + (y - 14) + ' V' + (y + 30), INK, 3); }
  function arrow(x, y, w) { return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 7) + ',' + (y - 6) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 7) + ',' + (y + 6), DG, 4); }
  var figHook = q2(bird(94, 60, 0.95, PI) + bird(140, 78, 0.5, GR));

  /* learning part 1 */
  var figFood = mid(ball(68, 40, 6, RD) + ball(82, 52, 6, RD) + ball(68, 64, 6, RD) + ball(84, 76, 6, RD) + arrow(98, 60, 18) + shrimp(140, 60, OR));
  var figLiver = mid('<path d="M60,50 Q74,30 104,40 Q116,46 104,62 Q88,82 68,76 Q56,68 60,50 Z" fill="#9f1239" stroke="' + INK + '" stroke-width="4"/>' + arrow(114, 58, 14) + ball(140, 44, 6, PI) + ball(148, 58, 6, PI) + ball(140, 72, 6, PI));
  var figPlume = mid(feather(78, 60, WH) + arrow(96, 60, 18) + feather(134, 60, PI));

  /* learning part 2 */
  var figGene = mid(path('M66,24 Q94,42 66,60 Q38,78 66,96', BL, 5) + path('M66,24 Q38,42 66,60 Q94,78 66,96', RD, 5) + path('M58,34 H74 M58,86 H74 M56,44 H76 M56,76 H76', DG, 3) + bird(132, 58, 0.72, PI));
  var figSum = mid(rect(56, 44, 26, 32, BL, 4) + path('M90,60 H102 M96,54 V66', INK, 4) + shrimp(122, 60, OR) + path('M138,54 H150 M138,66 H150', INK, 4));
  var figMilk = mid(bird(88, 58, 0.9, PA) + bird(136, 78, 0.48, GR) + ball(112, 34, 4, RD) + ball(118, 46, 4, RD));

  /* learning part 3 */
  var figYolk = mid('<ellipse cx="78" cy="62" rx="24" ry="18" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + ball(78, 62, 9, YL) + '<ellipse cx="132" cy="62" rx="24" ry="18" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + ball(132, 62, 9, OR));
  var figEyes = mid('<path d="M54,60 Q76,36 98,60 Q76,84 54,60 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + ball(76, 60, 8, INK) + '<path d="M110,60 Q132,36 154,60 Q132,84 110,60 Z" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + ball(132, 60, 8, INK));

  /* questions */
  var figC1 = q2(bird(84, 58, 0.9, PI) + '<path d="M118,72 H150 L144,94 H124 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M122,72 Q134,60 146,72', '#e7e5e4', 6));
  var figC2 = q2(bird(94, 58, 0.95, WH) + shrimp(138, 88, OR));
  var figP1 = q2('<ellipse cx="82" cy="66" rx="20" ry="27" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M66,60 L76,68 L84,58 L92,68 L99,60', INK, 3) + feather(132, 58, PI));
  var figP2 = q2(bird(82, 66, 0.62, GR) + bird(134, 66, 0.62, GR));
  var figP3 = q2(bird(88, 58, 0.9, PI) + rect(116, 34, 34, 46, WH, 3) + path('M124,48 H142 M124,58 H142 M124,68 H136', INK, 3));
  var figP4 = q2(rect(62, 40, 40, 54, '#d6d3d1', 5) + path('M70,40 Q82,28 94,40', INK, 4) + ball(126, 54, 7, RD) + ball(140, 66, 7, RD) + ball(124, 78, 7, RD));
  var figP5 = ABC;
  var figP6 = q2(bird(86, 60, 0.72, PI) + bird(134, 66, 0.6, GR));
  var figA1 = q2('<path d="M80,96 V62 Q76,40 84,40 Q90,40 90,58 V34 Q92,26 98,34 V56 V30 Q102,22 108,30 V56 V36 Q112,28 117,36 V66 L126,56 Q134,54 130,64 L116,96 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="4"/>');
  var figA2 = q2(rect(66, 46, 76, 32, GY, 5) + rect(80, 24, 48, 24, WH, 1) + rect(80, 72, 48, 28, WH, 1) + path('M88,82 H120 M88,91 H112', '#fbcfe8', 5));
  var figA3 = q2(rect(66, 36, 36, 60, WH, 6) + rect(72, 24, 24, 12, PI, 2) + path('M76,58 H92 M84,50 V66', PI, 4) + ball(124, 80, 7, PI) + ball(142, 86, 7, PI));
  var figSummary = figSum;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-flamingo',
    version: 1,
    minutes: 45,
    summary: q('Hồng hạc nở ra màu xám. Gene cho cơ thể khả năng đưa sắc tố vào lông, còn sắc tố đến từ tảo và tôm. Kiểu hình cần cả gene lẫn môi trường.', 'Flamingos hatch grey. Genes let the body put pigment into feathers; the pigment comes from algae and shrimp. The look needs both.'),
    terms: [q('hồng hạc', 'flamingo'), q('carotenoid', 'carotenoid'), q('kiểu hình', 'phenotype'), q('mức phản ứng', 'norm of reaction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'ZooZoom Channel', verified: '2026-12-27', title: q('Vì sao hồng hạc có màu hồng?', 'Why are flamingos pink? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=-8I1OR0AO-w' },
      { kind: 'video', lang: 'en', source: 'What Is That?', verified: '2026-12-27', title: q('Vì sao hồng hạc màu hồng? Carotenoid (tiếng Anh)', 'Why are flamingos pink? Carotenoids'), url: 'https://www.youtube.com/watch?v=QKkGXh0wzpA' }
    ],
    steps: {
      hook: {
        scenario: q('Lan đi sở thú. Đàn hồng hạc đứng rực cả hồ. Giữa đám chân dài có một con chim non lông xám xịt, đang được mẹ mớm mồi. Lan thắc mắc: mẹ hồng, cha hồng, sao con lại xám? Lớn lên nó lấy màu hồng ở đâu?', 'Lan visits the zoo. A flock of flamingos sets the pond aglow. Among the long legs stands a dull grey chick being fed by its mother. Lan wonders: mother pink, father pink, so why a grey chick? And where will it get its pink when it grows up?'),
        prompt: q('Chim non lớn lên lấy màu hồng từ đâu?', 'Where will the chick get its pink from?'),
        figure: { svg: figHook, alt: q('Hồng hạc lớn màu hồng và chim non màu xám.', 'A big pink flamingo and a small grey chick.') },
        options: [
          { text: q('Từ ánh nắng buổi trưa', 'From the midday sun') },
          { text: q('Từ máu lộ qua lông', 'From blood showing through') },
          { text: q('Từ những thứ nó ăn', 'From the things it eats') }
        ],
        answer: 2,
        reveal: q('Từ những thứ nó ăn. Tảo và tôm nhỏ trong hồ có sắc tố đỏ cam. Chim ăn vào, cơ thể biến đổi rồi gửi sắc tố tới lông đang mọc. Chim non mới nở chưa ăn được bao nhiêu nên còn xám. Vài năm sau, nó mới hồng như mẹ.', 'From the things it eats. Algae and tiny shrimps in the water hold orange-red pigments. The bird eats them, and its body alters the pigment and sends it to growing feathers. A new chick has eaten very little, so it is grey. In a few years it will be as pink as its mother.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-flamingo/pink-lab',
        tasks: [
          { id: 'b12fl-t1', auto: true, text: q('Mở Đàn chim hồng hay nhạt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pinker or paler. Get 4 cases right on the first guess.') },
          { id: 'b12fl-t2', auto: true, text: q('Mở Thăm thú tử tế. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Kind visitors. Get 4 cases right on the first guess.') },
          { id: 'b12fl-t3', auto: false, text: q('Lần tới nhà ăn trứng, xem lòng đỏ của hai loại trứng khác nhau. Quả nào đậm hơn? Đoán xem gà ăn gì. Rồi đánh dấu.', 'Next time you have eggs, compare the yolks of two kinds. Which is deeper? Guess what the hens ate. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Màu đi vào từ miệng', 'Colour comes in by mouth'), items: [
              { svg: figFood, alt: q('Các đốm tảo đỏ, mũi tên tới con tôm.', 'Red specks of algae with an arrow to a shrimp.'), text: q('**Tảo** làm ra **carotenoid**, sắc tố đỏ cam. **Tôm nhỏ** ăn tảo, hồng hạc ăn **cả hai**.', '**Algae** make **carotenoids**, orange-red pigments. **Tiny shrimps** eat algae, and flamingos eat **both**.') },
              { svg: figLiver, alt: q('Lá gan đỏ thẫm, mũi tên tới các hạt hồng.', 'A dark red liver with an arrow to pink beads.'), text: q('**Gan** đổi carotenoid sang dạng **hồng đỏ**. **Máu** chở nó đi khắp cơ thể.', 'The **liver** turns carotenoids into **pinkish red** forms. **Blood** carries them round the body.') },
              { svg: figPlume, alt: q('Chiếc lông trắng thành lông hồng.', 'A white feather becoming a pink one.'), text: q('Sắc tố **lắng vào lông đang mọc**. Lông mọc xong thì **giữ màu** đó tới khi **rụng**.', 'Pigment **settles in growing feathers**. A finished feather **keeps its colour** until it is **shed**.') }
          ] },
          { type: 'check', question: mc('b12fl-c1', 'predict',
            q('Sở thú đổi sang loại thức ăn không có carotenoid. Một năm sau, chim đã thay lông. Đàn hồng hạc trông thế nào?', 'A zoo switches to feed with no carotenoids. A year later the birds have moulted. How does the flock look?'),
            [
              [q('Hồng y như cũ', 'Just as pink'), q('Lông mới lấy màu ở đâu?', 'Where would new feathers get colour?')],
              [q('Nhạt màu dần', 'Paler and paler'), q('Lông cũ rụng mang màu đi, lông mới không có gì để nhuộm.', 'Old feathers fall with their colour, and new ones have none to take up.'), true],
              [q('Chuyển sang xanh', 'Turning blue'), q('Sắc tố xanh từ đâu mà có?', 'Where would blue pigment come from?')],
              [q('Cả đàn giận dỗi, rủ nhau đi nhuộm tóc tím rồi chụp ảnh tập thể gửi giám đốc sở thú', 'The whole flock sulks, dyes its hair purple and sends a group photo to the zoo director'), q('Chim có tóc để nhuộm không?', 'Do birds have hair to dye?')]
            ],
            q('Vì vậy sở thú trộn sắc tố hoặc tôm vào thức ăn của chúng.', 'That is why zoos mix pigment or shrimp into their feed.'),
            { svg: figC1, alt: q('Hồng hạc và máng thức ăn trắng.', 'A flamingo and a trough of white feed.') }) },
          { type: 'chain', title: q('Gene và môi trường', 'Genes and surroundings'), items: [
              { svg: figGene, alt: q('Chuỗi DNA cạnh con hồng hạc.', 'A strand of DNA beside a flamingo.'), text: q('**Gene** quyết định cơ thể **có đưa được** sắc tố vào lông hay không.', '**Genes** decide whether the body **can send** pigment into its feathers.') },
              { svg: figSum, alt: q('Thẻ xanh cộng con tôm, dấu bằng.', 'A blue card plus a shrimp, then an equals sign.'), text: q('**Kiểu hình = kiểu gene + môi trường**. Thiếu một bên, màu hồng **không hiện ra**.', '**Phenotype = genotype + surroundings**. Take away either and the pink **does not show**.') },
              { svg: figMilk, alt: q('Chim lớn nhạt màu mớm giọt đỏ cho chim non xám.', 'A pale adult giving red drops to a grey chick.'), text: q('Chim bố mẹ nuôi con bằng **“sữa diều”**, nhường cả thức ăn. Mùa đó **lông bố mẹ nhạt đi**.', 'Parents feed the chick **“crop milk”** and give up much of their food. That season **their own feathers fade**.') }
          ] },
          { type: 'check', question: mc('b12fl-c2', 'explain',
            q('Con cò trắng sống cùng đầm, cũng ăn tôm suốt đời. Lông nó vẫn trắng tinh. Vì sao?', 'A white egret shares the lagoon and eats shrimp all its life. Its feathers stay snow white. Why?'),
            [
              [q('Cò tắm sạch hơn', 'Egrets wash better'), q('Màu nằm bên ngoài hay bên trong lông?', 'Is the colour on or in the feather?')],
              [q('Cò ăn chưa đủ no', 'It eats too little'), q('Ăn thêm có làm cò hồng lên không?', 'Would more shrimp turn it pink?')],
              [q('Gene của cò khác', 'Its genes differ'), q('Cơ thể cò không đưa sắc tố ấy vào lông.', 'An egret’s body does not send that pigment to its feathers.'), true],
              [q('Cò từng mua nhầm bột giặt tẩy trắng loại mạnh nên giờ có muốn hồng cũng không được nữa', 'It once bought extra-strong bleaching powder by mistake and now cannot be pink even if it tries'), q('Cò có đi chợ không?', 'Do egrets go shopping?')]
            ],
            q('Cùng một môi trường mà gene khác nhau thì ra kiểu hình khác nhau.', 'Same surroundings, different genes, different looks.'),
            { svg: figC2, alt: q('Con cò trắng và con tôm.', 'A white egret and a shrimp.') }) },
          { type: 'chain', title: q('Ở nơi khác', 'Elsewhere'), items: [
              { svg: figYolk, alt: q('Hai quả trứng, lòng vàng và lòng cam.', 'Two eggs, one yellow yolk and one orange.'), text: q('**Lòng đỏ trứng**, thịt **cá hồi nuôi** cũng đậm nhạt theo **thức ăn**. Màu đậm **chưa chắc** bổ hơn.', '**Egg yolks** and **farmed salmon** also take their shade from **feed**. Deeper is **not always** more nourishing.') },
              { svg: figEyes, alt: q('Một mắt trắng, một mắt vàng.', 'One white eye and one yellow eye.'), text: q('Ăn rất nhiều cà rốt, **lòng bàn tay** có thể vàng, thường **vô hại**. **Tròng trắng mắt vàng** thì **đi khám ngay**.', 'Many carrots may yellow your **palms**, usually **harmless**. If the **whites of the eyes** are yellow, **see a doctor at once**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta nói gọn là “gene và thức ăn”. Thật ra tuổi, mùa sinh sản, sức khoẻ và nắng cũng làm màu lông đổi.', 'We say “genes and food” for short. Age, breeding season, health and sunlight also change the colour.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: phần nào do gene cho phép, phần nào do môi trường cung cấp?', 'Ask: what do the genes allow, and what do the surroundings supply?') },
        keyPoints: [
          { svg: figPlume, alt: q('Màu hồng đến từ thức ăn.', 'The pink comes from food.'), text: q('Tảo và tôm mang carotenoid.', 'Algae and shrimp hold carotenoids.') },
          { svg: figSum, alt: q('Kiểu hình cần gene và môi trường.', 'A phenotype needs genes and surroundings.'), text: q('Thiếu một bên là không ra.', 'Without either it does not appear.') },
          { svg: figEyes, alt: q('Tròng trắng mắt vàng thì đi khám.', 'Yellow whites of the eyes: see a doctor.'), text: q('Cà rốt không làm vàng mắt.', 'Carrots do not yellow the eyes.') }
        ],
        links: [
          { lesson: 'b12-environment', note: q('Con đã biết cùng kiểu gene mà môi trường khác thì kiểu hình khác. Hồng hạc là ví dụ nhìn thấy được bằng mắt.', 'You know one genotype can look different in different surroundings. The flamingo is an example you can see.') }
        ]
      },
      practice: {
        questions: [
          mc('b12fl-p1', 'find-error',
            q('Bạn nói: “Bố mẹ hồng rực thì trứng nở ra chim con hồng sẵn.” Nhầm ở đâu?', 'A friend says, “If the parents are bright pink, the chick hatches pink.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Con non trong sở thú màu gì?', 'What colour are chicks at the zoo?')],
              [q('Chỉ con đực mới hồng', 'Just males are pink'), q('Chim mẹ có ăn tảo không?', 'Does the mother eat algae?')],
              [q('Trứng phải ấp lâu hơn', 'The egg needs longer'), q('Ấp lâu có thêm sắc tố không?', 'Does warmth add pigment?')],
              [q('Con nhận gene, tức khả năng biến thức ăn thành màu; còn màu thì phải tự ăn mà có dần', 'A chick gets genes, meaning the ability to turn food into colour; the colour itself has to be eaten bit by bit'), q('Tính trạng có được nhờ ăn uống không ghi vào gene.', 'What is gained by eating is not written into genes.'), true]
            ],
            q('Phải mất vài năm chim con mới có bộ lông như bố mẹ.', 'It takes a few years for a chick to look like its parents.'),
            { svg: figP1, alt: q('Quả trứng nứt và chiếc lông hồng.', 'A cracked egg and a pink feather.') }),
          mc('b12fl-p2', 'what-if',
            q('Hai chim non anh em, gene gần giống nhau. Một con lớn lên với tảo và tôm, một con chỉ ăn ngũ cốc trơn. Vài năm sau?', 'Two sibling chicks have nearly the same genes. One grows up on algae and shrimp, the other on plain grain. A few years later?'),
            [
              [q('Cả hai đều hồng', 'Both are pink'), q('Ngũ cốc trơn có đủ sắc tố không?', 'Does plain grain have the pigment?')],
              [q('Cả hai đều xám', 'Both are grey'), q('Vậy tảo và tôm mang theo gì?', 'What do algae and shrimp carry?')],
              [q('Một hồng, một nhạt', 'One pink, one pale'), q('Gene gần giống, nguyên liệu khác thì màu khác.', 'Near-equal genes, other raw material, other colour.'), true],
              [q('Con ăn ngũ cốc hoá thành cái bánh mì biết đi, sáng nào cũng thơm lừng cả sở thú', 'The grain eater becomes a walking loaf of bread and fills the zoo with a lovely smell each morning'), q('Ăn gì có biến thành món đó không?', 'Do you turn into what you eat?')]
            ],
            q('Khoảng thay đổi mà một kiểu gene cho phép gọi là mức phản ứng.', 'The range that one genotype allows is called its norm of reaction.'),
            { svg: figP2, alt: q('Hai chim non xám bằng nhau.', 'Two equal grey chicks.') }),
          mc('b12fl-p3', 'explain',
            q('Người chăm sóc nhìn màu lông để đoán sức khoẻ của đàn hồng hạc. Vì sao đoán được?', 'Keepers glance at the feathers to judge how healthy a flamingo flock is. Why does that work?'),
            [
              [q('Chim ốm tự nhuộm lông', 'Sick birds dye themselves'), q('Chúng lấy thuốc nhuộm ở đâu?', 'Where would they get dye?')],
              [q('Chim đói hoặc bệnh ăn vào ít sắc tố, nên lông mọc trong thời gian đó nhạt hơn, như một cuốn nhật kí ăn uống', 'A hungry or sick bird takes in little pigment, so feathers grown in that time come out paler, like a food diary'), q('Màu kể lại chuyện nhiều tuần trước, không phải chuyện hôm nay.', 'Colour tells of weeks gone by, not of today.'), true],
              [q('Lông hồng nặng hơn', 'Pink feathers weigh more'), q('Có ai cân từng chiếc lông không?', 'Is anyone weighing feathers?')],
              [q('Màu hồng xua được bệnh', 'Pink drives off disease'), q('Đâu là nguyên nhân, đâu là dấu hiệu?', 'Which is the cause and which is the sign?')]
            ],
            q('Nhưng màu nhạt cũng có thể vì đang nuôi con, nên vẫn phải khám kĩ.', 'Yet pale may just mean raising a chick, so a proper check is still needed.'),
            { svg: figP3, alt: q('Hồng hạc và tờ phiếu.', 'A flamingo and a check sheet.') }),
          {
            id: 'b12fl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi kg thức ăn trộn 60 mg sắc tố. Một con chim ăn 0,25 kg mỗi ngày. Đàn 40 con cần bao nhiêu mg sắc tố một ngày?', 'Each kg of feed holds 60 mg of pigment. One bird eats 0.25 kg a day. How many mg of pigment do 40 birds need per day?'),
            figure: { svg: figP4, alt: q('Bao thức ăn và hạt màu đỏ.', 'A feed sack and red pigment beads.') },
            answer: 600, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 15, feedback: q('Đó là phần của một con.', 'That is one bird’s share.') },
              { value: 2400, feedback: q('Mỗi con có ăn hết một kg không?', 'Does each bird eat a whole kg?') }
            ],
            wrongFeedback: q('Tính cả đàn ăn bao nhiêu kg trước.', 'First find how many kg the flock eats.'),
            hint: q('Số kg nhân với lượng sắc tố trong một kg.', 'Those kg times the pigment in one kg.'),
            explain: q('Cả đàn ăn 10 kg mỗi ngày. Lượng sắc tố chỉ cỡ một nhúm muối.', 'The flock eats 10 kg a day. The pigment is no more than a pinch of salt.')
          },
          {
            id: 'b12fl-p5', type: 'order', kind: 'predict',
            prompt: q('Đường đi của màu hồng: xếp thứ tự.', 'The journey of the pink: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tảo tạo ra sắc tố', 'Algae make the pigment') },
              { text: q('Tôm nhỏ ăn tảo', 'Small shrimps eat the algae') },
              { text: q('Hồng hạc lọc tôm để ăn', 'A flamingo filters out the shrimps') },
              { text: q('Lông mới mọc ra có màu', 'New feathers grow in coloured') }
            ],
            wrongFeedback: q('Ai là người làm ra màu đầu tiên?', 'Who makes the colour in the first place?'),
            hint: q('Tảo, tôm, chim, lông.', 'Algae, shrimp, bird, feather.'),
            explain: q('Chim không tự tổng hợp được carotenoid, phải lấy từ chuỗi thức ăn.', 'Birds cannot make carotenoids; they get them through the food chain.')
          },
          mc('b12fl-p6', 'compute',
            q('Trong đầm có 180 con hồng hạc, 45 con còn lông xám. Chim non chiếm bao nhiêu phần trăm?', 'A lagoon holds 180 flamingos, of which 45 are still grey. What percentage are young birds?'),
            [
              [q('25%', '25%'), q('Lấy phần chia cho cả đàn.', 'The part divided by the whole flock.'), true],
              [q('33%', '33%'), q('Con so với số chim hồng, chưa so với cả đàn.', 'You compared with the pink ones, not the whole flock.')],
              [q('75%', '75%'), q('Đó là phần chim đã hồng.', 'That is the share that are pink.')],
              [q('4%', '4%'), q('Con chia ngược rồi.', 'You divided the wrong way round.')]
            ],
            q('Nhờ vậy, đếm từ ảnh chụp trên cao cũng biết năm nay sinh sản tốt hay không.', 'So counting from an aerial photo shows how well they bred.'),
            { svg: figP6, alt: q('Một hồng hạc hồng và một con xám.', 'A pink flamingo and a grey one.') })
        ]
      },
      apply: {
        intro: q('Bàn tay vàng cam, máy in cạn mực, và viên uống lạ.', 'Orange palms, a printer low on ink and strange pills.'),
        questions: [
          mc('b12fl-a1', 'real-world',
            q('Em họ ba tuổi mê cà rốt, bí đỏ, lòng bàn tay vàng cam. Hôm nay con thấy tròng trắng mắt em cũng vàng, nước tiểu sẫm. Làm gì?', 'A three-year-old cousin loves carrots and pumpkin and has orange-yellow palms. Today you notice the whites of the eyes are yellow too, and the urine is dark. What do you do?'),
            [
              [q('Báo người lớn đưa em đi khám ngay hôm nay', 'Tell an adult to take the child to a doctor today'), q('Ăn cà rốt không làm vàng tròng trắng. Vàng mắt có thể là bệnh gan, mật hoặc máu.', 'Carrots do not yellow the whites. Yellow eyes can mean liver, bile or blood trouble.'), true],
              [q('Bớt cà rốt rồi chờ', 'Fewer carrots, then wait'), q('Cà rốt có làm vàng mắt không?', 'Do carrots turn eyes yellow?')],
              [q('Phơi nắng cho hết vàng', 'Sunbathe it away'), q('Nắng có chữa được gan không?', 'Does sunshine mend a liver?')],
              [q('Chúc mừng em sắp hoá thành hồng hạc và tập cho em đứng một chân bên hồ cá trước nhà', 'Congratulate the child on becoming a flamingo and give lessons in standing on one leg by the fish pond'), q('Em bé có mọc lông vũ không?', 'Is the child growing feathers?')]
            ],
            q('Trẻ sơ sinh vàng da thì càng phải cho bác sĩ xem sớm, dù mắt chưa vàng.', 'A newborn with yellow skin needs a doctor early on, even if the eyes are not yellow.'),
            { svg: figA1, alt: q('Bàn tay có màu vàng cam.', 'An orange-yellow hand.') }),
          mc('b12fl-a2', 'connect',
            q('Máy in nhận đúng tệp ảnh, mà hộp mực đỏ gần cạn. Bức ảnh in ra nhợt nhạt. Giống điều gì trong bài?', 'A printer gets the right photo file, but its red ink is nearly out. The print comes out washed out. What in the lesson is this like?'),
            [
              [q('Chim bố mẹ mớm cho con', 'Parents feeding a chick'), q('Máy in có đang nuôi ai không?', 'Is the printer raising anyone?')],
              [q('Cò với hồng hạc khác nhau', 'Egrets versus flamingos'), q('Tệp ảnh có bị sai không?', 'Was the file wrong?')],
              [q('Lòng đỏ trứng đậm hơn', 'A deeper egg yolk'), q('Có thêm màu hay thiếu màu?', 'Is colour added or missing?')],
              [q('Bản hướng dẫn thì đủ, nhưng thiếu nguyên liệu đầu vào nên kết quả không hiện ra trọn vẹn', 'The instructions are complete, but raw material is short, so the outcome does not fully appear'), q('Cần cả hai: lệnh đúng và đủ mực.', 'Both are needed: the right orders and enough ink.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: thay mực là in lại được liền, còn chim phải đợi tới lúc mọc lông mới.', 'The picture breaks at one point: new ink works at once, while a bird has to wait until new feathers grow.'),
            { svg: figA2, alt: q('Máy in và tờ giấy có nét hồng nhạt.', 'A printer and a sheet with faint pink lines.') }),
          {
            id: 'b12fl-a3', type: 'open', kind: 'explain',
            prompt: q('Chị họ khoe viên uống “đổi màu da từ bên trong như hồng hạc”, mua trên mạng, vỏ hộp không ghi thành phần. Chị rủ con uống chung. Con nói gì?', 'An older cousin shows off pills bought online that “change skin colour from within, like a flamingo”. The box lists no ingredients. You are offered some. What do you say?'),
            figure: { svg: figA3, alt: q('Lọ thuốc và hai viên màu hồng.', 'A pill bottle and two pink pills.') },
            points: [
              q('Không uống: không biết trong đó có gì, liều bao nhiêu.', 'Refuse: no one knows what is in it or how much.'),
              q('Khuyên chị ngưng, hỏi bác sĩ hoặc dược sĩ.', 'Urge your cousin to stop and ask a doctor or pharmacist.'),
              q('Da màu nào cũng là da khoẻ, không cần sửa.', 'Skin of any colour can be healthy; nothing to fix.')
            ],
            model: q('Con nói: “Em không uống đâu. Hộp không ghi gì hết, lỡ hại gan hại mắt thì sao chị? Hồng hạc ăn tôm cả đời mới hồng, mình đâu phải chim. Da chị vậy là đẹp rồi. Mai chị em mình cầm hộp này ra hỏi cô dược sĩ nha.”', 'I say, “No thanks. The box says nothing, and what if it harms the liver or eyes? Flamingos eat shrimp all their lives to turn pink, and we are not birds. Your skin is lovely as it is. Let us take this box to the pharmacist tomorrow.”'),
            explain: q('Đã lỡ uống mà đau bụng, vàng mắt, nhìn mờ thì đi khám ngay, nhớ mang theo hộp.', 'If someone has taken them and has belly pain, yellow eyes or blurred sight, see a doctor at once and bring the box.')
          }
        ],
        mission: q('Bào một ít cà rốt, chia vào hai ly: một ly nước, một ly dầu ăn. Để nửa ngày. Ly nào ngả cam hơn? Xong thì đổ bỏ, đừng uống.', 'Grate some carrot into two glasses: one of water, one of cooking oil. Leave for half a day. Which turns more orange? Then throw them away; do not drink.')
      },
      review: {
        cards: [
          { id: 'b12fl-r1', front: q('Hồng hạc mới nở màu gì?', 'What colour is a new flamingo chick?'), back: q('Xám.', 'Grey.') },
          { id: 'b12fl-r2', front: q('Màu hồng từ đâu ra?', 'Where does the pink come from?'), back: q('Carotenoid trong tảo và tôm.', 'Carotenoids in algae and shrimp.') },
          { id: 'b12fl-r3', front: q('Vì sao cò ăn tôm mà vẫn trắng?', 'Why do shrimp-eating egrets stay white?'), back: q('Gene của cò không đưa sắc tố vào lông.', 'Their genes do not send pigment to feathers.') },
          { id: 'b12fl-r4', front: q('Kiểu hình phụ thuộc vào gì?', 'What does a phenotype depend on?'), back: q('Kiểu gene và môi trường.', 'Genotype and surroundings.') },
          { id: 'b12fl-r5', front: q('Tròng trắng mắt vàng thì sao?', 'What if the whites of the eyes are yellow?'), back: q('Đi khám ngay, không phải do cà rốt.', 'See a doctor at once; it is not carrots.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
