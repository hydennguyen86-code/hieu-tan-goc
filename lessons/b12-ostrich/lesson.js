/* Lesson: b12-ostrich — Đà điểu: tổ tiên biết bay, xương ức phẳng, chi phí của việc bay, tiến hoá hội tụ, chim đảo và loài xâm hại (Sinh học 12, tiến hoá, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-ostrich/wing-lab'].model, D = M.draw;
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
  function ost(x, y, k) { function p(a, b) { return (x + a * k).toFixed(1) + ',' + (y + b * k).toFixed(1); }
    return path('M' + p(-8, 10) + ' V' + (y + 40 * k).toFixed(1) + ' M' + p(8, 10) + ' V' + (y + 40 * k).toFixed(1) + ' M' + p(16, -6) + ' Q' + p(30, -16) + ' ' + p(24, -36), INK, 10 * k) + path('M' + p(-8, 10) + ' V' + (y + 38 * k).toFixed(1) + ' M' + p(8, 10) + ' V' + (y + 38 * k).toFixed(1) + ' M' + p(16, -6) + ' Q' + p(30, -16) + ' ' + p(24, -36), PK, 4.5 * k) + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 24 * k + '" ry="' + 16 * k + '" fill="#334155" stroke="' + INK + '" stroke-width="3"/><path d="M' + p(-18, -4) + ' Q' + p(-4, -10) + ' ' + p(4, 2) + ' Q' + p(-8, 10) + ' ' + p(-18, -4) + ' Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="2"/>' + ball(x + 24 * k, y - 38 * k, 6 * k, PK) + path('M' + p(29, -38) + ' L' + p(38, -35), OR, 4 * k); }
  function fly(x, y, k, c) { return path('M' + (x - 20 * k) + ',' + (y - 6 * k) + ' Q' + (x - 8 * k) + ',' + (y - 16 * k) + ' ' + x + ',' + y + ' Q' + (x + 8 * k) + ',' + (y - 16 * k) + ' ' + (x + 20 * k) + ',' + (y - 6 * k), c, 5); }
  function toes(x, y, n) { var i, s = 'M' + x + ',' + (y - 44) + ' V' + y; for (i = 0; i < n; i += 1) { s += ' M' + x + ',' + y + ' L' + (x + (i - (n - 1) / 2) * 13).toFixed(1) + ',' + (y + 20); } return path(s, OR, 6); }
  function isl(x, y, w) { return '<path d="M' + (x - w) + ',' + y + ' Q' + x + ',' + (y - 30) + ' ' + (x + w) + ',' + y + ' Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="4"/>' + path('M' + (x - w - 8) + ',' + (y + 6) + ' H' + (x + w + 8), BL, 5); }
  var figHook = q2(ost(84, 62, 0.85) + fly(132, 36, 0.8, INK) + fly(136, 58, 0.6, INK));

  /* learning part 1 */
  var figKeel = mid(path('M60,40 Q78,58 96,40', INK, 5) + path('M78,50 V88 Q70,72 78,50', RD, 5) + path('M112,48 Q130,62 148,48', INK, 5));
  var figHeavy = mid(path('M60,88 H148 M104,88 V60 M66,68 L142,50', INK, 4) + rect(58, 50, 22, 18, GY, 2) + ball(140, 42, 6, '#fde68a'));
  var figCost = mid(fly(76, 40, 0.8, INK) + fly(130, 40, 0.42, INK) + ball(64, 80, 7, OR) + ball(80, 80, 7, OR) + ball(96, 80, 7, OR) + ball(130, 80, 7, OR));

  /* learning part 2 */
  var figLegs = mid(ost(92, 60, 0.85) + path('M58,52 H66 M54,64 H64 M58,76 H70', RD, 4));
  var figApart = mid(isl(72, 56, 16) + isl(136, 56, 16) + isl(104, 98, 16) + ost(70, 26, 0.32) + ost(134, 26, 0.32) + ost(102, 68, 0.32));
  var figShade = mid(ost(94, 56, 0.85) + ball(120, 86, 6, '#a16207') + ball(136, 86, 6, '#a16207'));

  /* learning part 3 */
  var figFlatLie = mid('<ellipse cx="88" cy="78" rx="28" ry="13" fill="#334155" stroke="' + INK + '" stroke-width="4"/>' + path('M114,84 H142', PK, 7) + ball(146, 84, 6, PK) + path('M56,94 H154', '#a16207', 5));
  var figRat = mid(isl(104, 88, 40) + '<ellipse cx="96" cy="62" rx="12" ry="7" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + path('M84,62 Q76,62 74,54', INK, 3) + ball(128, 70, 6, WH));

  /* questions */
  var figC1 = q2(isl(110, 88, 34) + fly(72, 34, 0.7, INK) + fly(94, 46, 0.5, INK));
  var figC2 = q2(isl(82, 90, 26) + '<path d="M118,78 H150 L143,92 H125 Z" fill="#a16207" stroke="' + INK + '" stroke-width="4"/>' + path('M134,78 V40', INK, 4) + '<path d="M138,44 L150,70 H138 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>');
  var figP1 = q2(ost(100, 62, 0.9));
  var figP2 = q2(ost(100, 66, 0.72) + path('M60,40 Q78,24 96,60 M104,60 Q132,20 152,44', BL, 6));
  var figP3 = q2(toes(80, 68, 2) + toes(128, 68, 4));
  var figP4 = q2(ost(104, 58, 0.8) + path('M62,102 H146', INK, 4) + path('M62,102 V94 M90,102 V94 M118,102 V94 M146,102 V94', RD, 4));
  var figP5 = ABC;
  var figP6 = q2('<ellipse cx="88" cy="58" rx="25" ry="32" fill="#fef3c7" stroke="' + INK + '" stroke-width="4"/><ellipse cx="136" cy="80" rx="8" ry="11" fill="#fdba74" stroke="' + INK + '" stroke-width="4"/>');
  var figA1 = q2(ost(84, 56, 0.75) + path('M124,30 V98', GY, 26) + path('M124,36 V48 M124,60 V72 M124,84 V94', WH, 4));
  var figA2 = q2(rect(64, 26, 60, 72, WH, 4) + path('M74,42 H112 M74,58 H112 M74,74 H112', INK, 4) + path('M70,58 H118', RD, 5) + ball(142, 70, 9, YL));
  var figA3 = q2(path('M56,82 H152', '#a16207', 6) + ball(84, 52, 11, SK) + rect(74, 64, 20, 16, BL, 4) + rect(116, 44, 28, 34, WH, 2) + path('M122,54 H138 M122,64 H138', RD, 4));
  var figSummary = figApart;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-ostrich',
    version: 1,
    minutes: 45,
    summary: q('Tổ tiên đà điểu biết bay. Khi bay không còn đáng công, chọn lọc giữ những con cánh nhỏ, chân khoẻ. Nhiều nhóm chim mất khả năng bay riêng rẽ.', 'Ostrich ancestors could fly. Where flight no longer paid, selection kept small wings and strong legs. Many birds lost flight separately.'),
    terms: [q('chọn lọc tự nhiên', 'natural selection'), q('xương lưỡi hái', 'keel'), q('tiến hoá hội tụ', 'convergent evolution'), q('loài xâm hại', 'invasive species')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'La Cà Khám Phá', verified: '2026-12-27', title: q('Tại sao đà điểu là chim mà không bay?', 'Why is the ostrich a bird that cannot fly? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=afS3cty42no' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vì sao có loài chim không bay? (tiếng Anh)', 'Why can’t some birds fly?'), url: 'https://www.youtube.com/watch?v=hRzRjHzvOts' }
    ],
    steps: {
      hook: {
        scenario: q('Ở trang trại, con đà điểu xoè đôi cánh lông mềm, chạy vù qua mặt Nam. Có lông, có mỏ, đẻ trứng, có cả cánh, mà chẳng nhấc nổi mình khỏi mặt đất. Nam thắc mắc: không bay thì mang cánh làm gì?', 'At the farm an ostrich spreads its soft wings and races past Nam. It has feathers, a beak, eggs and even wings, yet it cannot leave the ground. Nam wonders: why carry wings if you do not fly?'),
        prompt: q('Đà điểu không bay, vậy cánh từ đâu ra?', 'Ostriches do not fly, so where did the wings come from?'),
        figure: { svg: figHook, alt: q('Đà điểu dưới đất, chim bay trên trời.', 'An ostrich on the ground and birds in the sky.') },
        options: [
          { text: q('Cánh đang mọc, sắp bay được', 'They are growing, soon to fly') },
          { text: q('Nó mượn dáng của chim khác', 'It copied other birds') },
          { text: q('Tổ tiên nó từng biết bay', 'Its ancestors once flew') }
        ],
        answer: 2,
        reveal: q('Tổ tiên nó từng biết bay. Cánh là của để lại. Khi chạy nhanh và thân to đã đủ để sống, bay trở nên tốn kém. Qua rất nhiều thế hệ, những con cánh nhỏ, chân khoẻ để lại nhiều con hơn. Đôi cánh còn lại được dùng vào việc khác.', 'Its ancestors once flew. The wings are an inheritance. Once speed and size were enough to survive, flying became a costly extra. Over very many generations, birds with smaller wings and stronger legs left more young. The wings that remain serve other jobs.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-ostrich/wing-lab',
        tasks: [
          { id: 'b12os-t1', auto: true, text: q('Mở Mất hay giữ khả năng bay. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Losing or keeping flight. Get 4 cases right on the first guess.') },
          { id: 'b12os-t2', auto: true, text: q('Mở Thăm trại đà điểu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Visiting an ostrich farm. Get 4 cases right on the first guess.') },
          { id: 'b12os-t3', auto: false, text: q('Lúc ăn gà luộc, tìm miếng xương dẹt nhô ra giữa ức gà: đó là chỗ cơ bay bám vào. Đà điểu không có nó. Rồi đánh dấu.', 'Next time you eat boiled chicken, find the flat ridge of bone in the middle of the breast: flight muscles attach there. An ostrich has none. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao không bay nổi', 'Why it cannot take off'), items: [
              { svg: figKeel, alt: q('Xương ức có sống nhô và xương ức phẳng.', 'A breastbone with a ridge and a flat one.'), text: q('Chim bay có **xương lưỡi hái** ở ức để **cơ bay** bám vào. Ức đà điểu **phẳng lì**.', 'Flying birds have a **keel** on the breastbone for **flight muscles**. An ostrich’s is **flat**.') },
              { svg: figHeavy, alt: q('Bập bênh nghiêng về bên nặng.', 'A seesaw tilting to the heavy side.'), text: q('Nó nặng **hơn 100 kg**, mà **cánh** thì **quá nhỏ** so với thân.', 'It weighs **over 100 kg**, with **wings far too small** for its body.') },
              { svg: figCost, alt: q('Cánh to cần ba phần ăn, cánh nhỏ cần một phần.', 'Big wings need three meals, small ones one.'), text: q('**Nuôi cơ bay** tốn nhiều **năng lượng**. Không cần bay thì đó là **phí tổn**.', '**Flight muscles** cost much **energy**. If flying is not needed, that is a **waste**.') }
          ] },
          { type: 'check', question: mc('b12os-c1', 'predict',
            q('Một đàn chim nhỏ bị bão thổi ra đảo hoang. Ở đó đầy thức ăn dưới đất, không có thú săn mồi. Qua hàng ngàn thế hệ, chuyện gì dễ xảy ra?', 'A storm carries a flock of small birds to a remote island. Food lies on the ground and nothing hunts them. What may well happen over thousands of generations?'),
            [
              [q('Chim mọc thêm một đôi cánh', 'They grow a second pair of wings'), q('Thêm cánh thì được lợi gì ở đó?', 'What good would it do there?')],
              [q('Con cháu dần không bay nữa', 'Their descendants stop flying'), q('Cánh nhỏ không còn thiệt, lại đỡ tốn sức nuôi.', 'Small wings no longer hurt, and cost less to keep.'), true],
              [q('Chim vẫn y như ngày đầu', 'They stay just as on day one'), q('Môi trường đã đổi, chọn lọc có đổi không?', 'The setting changed; does selection change?')],
              [q('Chim lập công ty du lịch, in vé, rồi mời các loài khác tới đảo nghỉ hè cuối tuần', 'The birds open a travel firm, print tickets and invite other species for weekend holidays'), q('Chim có in vé không?', 'Do birds print tickets?')]
            ],
            q('Chim đảo mất khả năng bay đã xảy ra rất nhiều lần, ở nhiều họ chim.', 'Island birds have lost flight many times over, in many bird families.'),
            { svg: figC1, alt: q('Hòn đảo và chim bay tới.', 'An island with birds arriving.') }) },
          { type: 'chain', title: q('Đổi cánh lấy chân', 'Trading wings for legs'), items: [
              { svg: figLegs, alt: q('Đà điểu chạy, có vệt gió.', 'A running ostrich with speed lines.'), text: q('Chân dài, bước **3 tới 5 mét**. Đà điểu là **loài chim chạy nhanh nhất**.', 'Long legs take strides of **3 to 5 metres**. It is the **fastest bird on foot**.') },
              { svg: figShade, alt: q('Đà điểu và hai chim con.', 'An ostrich with two chicks.'), text: q('**Đôi cánh** nay dùng để **múa tán tỉnh** và **che nắng** cho con.', 'The **wings** now serve to **dance for a mate** and **shade** the chicks.') },
              { svg: figApart, alt: q('Ba vùng đất tách rời, mỗi nơi có một chim không bay.', 'Three separate lands, each with a flightless bird.'), text: q('Đà điểu, emu, kiwi có lẽ **mất khả năng bay riêng rẽ**: đó là **tiến hoá hội tụ**.', 'Ostriches, emus and kiwis probably **lost flight separately**: **convergent evolution**.') }
          ] },
          { type: 'check', question: mc('b12os-c2', 'explain',
            q('Nhiều loài chim không bay trên đảo sống yên hàng triệu năm, rồi biến mất rất nhanh sau khi tàu người ghé vào. Vì sao?', 'Many flightless island birds lived in peace for ages, then vanished soon after people’s ships arrived. Why?'),
            [
              [q('Chim buồn vì có khách', 'Visitors made them sad'), q('Buồn có làm mất cả loài không?', 'Can sadness wipe out a species?')],
              [q('Tàu chở hết đảo đi', 'Ships took the island away'), q('Hòn đảo còn đó mà?', 'Is the island not still there?')],
              [q('Có kẻ săn mồi lạ tới', 'Strange hunters came along'), q('Chuột, mèo, chó và cả người. Chim chưa từng phải chạy trốn.', 'Rats, cats, dogs and people. The birds had never had to flee.'), true],
              [q('Chim mua hết vé tàu để đi xem thế giới và quên mất đường về nhà', 'The birds bought up every ticket to go and see the world and forgot their way home'), q('Chim có mua vé tàu không?', 'Do birds buy boat tickets?')]
            ],
            q('Loài dodo ở đảo Mauritius là ví dụ nổi tiếng nhất.', 'The dodo of Mauritius is the best-known example.'),
            { svg: figC2, alt: q('Con tàu ghé vào hòn đảo.', 'A ship arriving at an island.') }) },
          { type: 'chain', title: q('Tin đồn và sự thật', 'Rumour and fact'), items: [
              { svg: figFlatLie, alt: q('Đà điểu nằm rạp, cổ duỗi sát đất.', 'An ostrich lying flat with its neck along the ground.'), text: q('Đà điểu **không rúc đầu vào cát**. Bị đe doạ, nó **nằm rạp** hoặc **bỏ chạy**.', 'Ostriches **do not bury their heads**. When threatened they **lie flat** or **run**.') },
              { svg: figRat, alt: q('Chuột và quả trứng trên đảo.', 'A rat and an egg on an island.'), text: q('Với chim không bay trên đảo, **chuột và mèo** do người mang tới là **mối nguy lớn**.', 'For flightless island birds, **rats and cats** brought by people are a **great danger**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta kể như một câu chuyện thẳng. Cây họ hàng của đà điểu, emu, kiwi vẫn còn được các nhà khoa học bàn cãi.', 'We tell a simple story. Scientists still debate the family tree of ostriches, emus and kiwis.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: có con chim nào tự quyết định bỏ bay không? Vậy ai “chọn”?', 'Ask: did any bird decide to stop flying? Then what did the “choosing”?') },
        keyPoints: [
          { svg: figCost, alt: q('Bay rất tốn năng lượng.', 'Flight costs a lot of energy.'), text: q('Không cần thì thành gánh nặng.', 'Unneeded, it is a burden.') },
          { svg: figApart, alt: q('Nhiều nhóm chim mất khả năng bay riêng rẽ.', 'Many birds lost flight separately.'), text: q('Đó là tiến hoá hội tụ.', 'That is convergent evolution.') },
          { svg: figRat, alt: q('Chim đảo không bay rất dễ tuyệt chủng.', 'Flightless island birds die out easily.'), text: q('Khi thú lạ theo người tới.', 'When strange animals arrive with people.') }
        ],
        links: [
          { lesson: 'b12-evidence', note: q('Con đã biết cơ quan thoái hoá là dấu vết của tổ tiên. Cánh đà điểu cũng vậy, nhưng nó còn được dùng vào việc mới.', 'You know that vestigial organs are traces of ancestors. Ostrich wings are too, yet they have also taken on new jobs.') }
        ]
      },
      practice: {
        questions: [
          mc('b12os-p1', 'find-error',
            q('Bạn nói: “Đà điểu tổ tiên lười bay, cánh ít dùng nên teo lại, rồi truyền cái cánh teo đó cho con.” Nhầm ở đâu?', 'A friend says, “Ancient ostriches were too lazy to fly. Their unused wings shrank, and they passed the shrunken wings on.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Người tập gym có sinh ra em bé cơ bắp không?', 'Do weightlifters have muscular babies?')],
              [q('Tổ tiên đà điểu chăm bay', 'They were keen fliers'), q('Chăm hay lười có đổi gene không?', 'Does effort change genes?')],
              [q('Cánh đà điểu to lên', 'Ostrich wings got bigger'), q('So với thân thì cánh to hay nhỏ?', 'Are they big for its body?')],
              [q('Thay đổi do ít dùng không truyền lại; những con sinh ra đã có cánh nhỏ hơn để lại nhiều con hơn, qua rất nhiều đời', 'Changes from disuse are not inherited; birds that were born with smaller wings left more young, over very many generations'), q('Chọn lọc làm việc trên khác biệt có sẵn trong gene.', 'Selection works on differences already in the genes.'), true]
            ],
            q('Đó là chỗ Darwin khác với Lamarck.', 'That is where Darwin parts company with Lamarck.'),
            { svg: figP1, alt: q('Con đà điểu.', 'An ostrich.') }),
          mc('b12os-p2', 'what-if',
            q('Giả sử gắn cho đà điểu một đôi cánh to đúng tỉ lệ như chim ưng. Nó bay được không?', 'Suppose an ostrich were given wings as large, for its size, as a falcon’s. Could it fly?'),
            [
              [q('Bay ngay lập tức', 'It would fly at once'), q('Ai sẽ kéo đôi cánh ấy đập xuống?', 'What would pull those wings down?')],
              [q('Bay được, nhưng chỉ bay lùi', 'Yes, but just backwards'), q('Cánh to có tự quyết định hướng không?', 'Do big wings pick the direction?')],
              [q('Chưa, vì thiếu cơ ngực khoẻ', 'No, it lacks strong chest muscles'), q('Phải có cơ lớn bám vào xương ức thì cánh mới đập nổi.', 'Big muscles on the breastbone are needed to beat them.'), true],
              [q('Bay tới sân bay, xếp hàng làm thủ tục, rồi ngồi cạnh cửa sổ như hành khách', 'It would fly to the airport, queue for check-in and sit by the window like a passenger'), q('Đã bay rồi thì cần gì sân bay?', 'Why need an airport if it can fly?')]
            ],
            q('Bay là việc của cả cơ thể: xương nhẹ, cơ khoẻ, thân gọn.', 'Flying takes the whole body: light bones, strong muscles, a compact frame.'),
            { svg: figP2, alt: q('Đà điểu với đôi cánh xanh rất to.', 'An ostrich with huge blue wings.') }),
          mc('b12os-p3', 'explain',
            q('Phần lớn các loài chim có bốn ngón, còn đà điểu chỉ có hai. Vì sao bàn chân gọn như vậy hợp với việc chạy nhanh?', 'Most birds have four toes, but an ostrich has just two. Why does such a slim foot suit fast running?'),
            [
              [q('Hai ngón thì dễ sơn móng', 'Two are easier to paint'), q('Đà điểu có đi làm móng không?', 'Do ostriches visit a salon?')],
              [q('Bàn chân nhẹ thì mỗi bước vung chân đỡ tốn sức và nhanh hơn, giống như ngựa chạy trên một ngón', 'A light foot takes less effort to swing and moves faster at each step, rather like a horse running on a single toe'), q('Khối lượng ở xa khớp háng là phần khó vung nhất.', 'Mass far from the hip is the hardest to swing.'), true],
              [q('Để dấu chân đẹp hơn', 'For prettier footprints'), q('Dấu chân đẹp có giúp thoát sư tử không?', 'Do pretty prints fool a lion?')],
              [q('Vì hai ngón kia bị gãy', 'The other two broke off'), q('Gãy thì đời con có mất theo không?', 'Would a break be inherited?')]
            ],
            q('Ngón lớn có móng dày gần như cái guốc.', 'The big toe carries a thick nail, almost a hoof.'),
            { svg: figP3, alt: q('Bàn chân hai ngón và bàn chân bốn ngón.', 'A two-toed foot and a four-toed foot.') }),
          {
            id: 'b12os-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một con đà điểu chạy 50 bước trong 10 giây, mỗi bước dài 4 m. Vận tốc của nó là bao nhiêu km/h?', 'An ostrich takes 50 strides in 10 seconds, each 4 m long. What is its speed in km/h?'),
            figure: { svg: figP4, alt: q('Đà điểu chạy, bên dưới có vạch từng bước.', 'A running ostrich with stride marks below.') },
            answer: 72, tolerance: 0, unit: q('km/h', 'km/h'),
            commonErrors: [
              { value: 20, feedback: q('Đó mới là mét trên giây.', 'That is still in metres per second.') },
              { value: 1200, feedback: q('Đó là mét trên phút.', 'That is in metres per minute.') }
            ],
            wrongFeedback: q('Trước hết tính mét trên giây.', 'First find metres per second.'),
            hint: q('Đổi m/s ra km/h: nhân 3,6.', 'From m/s to km/h: multiply by 3.6.'),
            explain: q('Nhanh hơn người chạy 100 m giỏi nhất thế giới.', 'That beats the best human sprinter.')
          },
          {
            id: 'b12os-p5', type: 'order', kind: 'predict',
            prompt: q('Một loài chim mất khả năng bay: xếp thứ tự.', 'A bird species loses flight: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chim tới nơi không cần bay', 'Birds reach a place where flying is not needed') },
              { text: q('Vài con sinh ra có cánh nhỏ hơn', 'Some are born with smaller wings') },
              { text: q('Chúng đỡ tốn sức, nuôi được nhiều con', 'They save energy and raise more young') },
              { text: q('Cả loài dần có cánh nhỏ', 'In time the whole species has small wings') }
            ],
            wrongFeedback: q('Khác biệt có trước hay kết quả của chọn lọc có trước?', 'Which comes first, the variation or the result of selection?'),
            hint: q('Tới nơi, có khác biệt, nhiều con hơn, cả loài.', 'Arrival, variation, more young, whole species.'),
            explain: q('Không con nào tự quyết định bỏ bay cả.', 'No bird ever decided to give up flying.')
          },
          mc('b12os-p6', 'compute',
            q('Một quả trứng đà điểu nặng 1,4 kg, một quả trứng gà nặng 56 g. Trứng đà điểu nặng gấp mấy lần?', 'An ostrich egg weighs 1.4 kg and a hen’s egg 56 g. How many times heavier is the ostrich egg?'),
            [
              [q('25 lần', '25 times'), q('Đổi về cùng đơn vị rồi chia.', 'Same units first, then divide.'), true],
              [q('40 lần', '40 times'), q('Lấy cái nào chia cho cái nào?', 'Which is divided by which?')],
              [q('250 lần', '250 times'), q('Dư một số không khi đổi đơn vị.', 'One zero too many when converting.')],
              [q('14 lần', '14 times'), q('Quả trứng gà không nặng 100 g.', 'A hen’s egg does not weigh 100 g.')]
            ],
            q('Tính theo thân mình thì đó lại là quả trứng khá nhỏ so với mẹ.', 'For the size of the mother it is in fact a rather small egg.'),
            { svg: figP6, alt: q('Trứng đà điểu lớn và trứng gà nhỏ.', 'A big ostrich egg and a small hen’s egg.') })
        ]
      },
      apply: {
        intro: q('Con đà điểu sổng chuồng, thực đơn quán phở, và tờ bài kiểm tra bị giấu.', 'A runaway ostrich, a noodle-shop menu and a hidden test paper.'),
        questions: [
          mc('b12os-a1', 'real-world',
            q('Gần trang trại, một con đà điểu sổng chuồng chạy ra đường. Con đang đi bộ với em. Nên làm gì?', 'Near a farm, an ostrich has escaped and runs onto the road. You are walking with a younger child. What should you do?'),
            [
              [q('Dắt em vào nhà gần nhất, đóng cửa, nhờ người lớn gọi trang trại', 'Take the child into the nearest house, shut the door and have an adult call the farm'), q('Nó khoẻ và đang hoảng. Cánh cửa bảo vệ tốt hơn đôi chân.', 'It is strong and scared. A door protects better than your legs.'), true],
              [q('Chạy đua cho vui', 'Race it for fun'), q('Con chạy được bao nhiêu km/h?', 'How fast can you run?')],
              [q('Nắm cổ kéo nó về', 'Drag it back by the neck'), q('Chân nó đá mạnh cỡ nào?', 'How hard can its legs kick?')],
              [q('Đưa cho nó tờ giấy phạt vì chạy quá tốc độ, rồi bắt nó đứng úp mặt vào tường', 'Hand it a speeding ticket for running too fast and make it stand quietly facing the wall'), q('Đà điểu có biết đọc giấy phạt không?', 'Can an ostrich read a ticket?')]
            ],
            q('Đang ngồi trong xe thì cứ ở yên trong xe.', 'If you are in a car, just stay in it.'),
            { svg: figA1, alt: q('Đà điểu bên cạnh con đường.', 'An ostrich beside a road.') }),
          mc('b12os-a2', 'connect',
            q('Quán phở có món không ai gọi suốt mấy năm. Chủ quán bỏ món đó, dồn tiền làm món đông khách. Giống điều gì trong bài?', 'A noodle shop has a dish no one has ordered for years. The owner drops it and puts the money into the popular ones. What in the lesson is this like?'),
            [
              [q('Mèo chuột lên đảo', 'Cats and rats reaching islands'), q('Có kẻ lạ nào vào quán không?', 'Did any stranger come in?')],
              [q('Xoè cánh che nắng cho con', 'Wings shading the chicks'), q('Món cũ có được dùng vào việc mới không?', 'Did the old dish get a new use?')],
              [q('Nằm rạp xuống để trốn', 'Lying flat to hide'), q('Quán có đang trốn ai không?', 'Is the shop hiding from anyone?')],
              [q('Thứ tốn kém mà không còn ích thì bớt đi, phần dành ra được dùng cho việc khác có lợi hơn', 'What is costly and no longer useful gets cut, and what is saved goes to something that pays better'), q('Cơ ngực lớn rất tốn thức ăn để nuôi.', 'Big chest muscles take a lot of food to maintain.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chủ quán suy tính rồi mới quyết, còn chọn lọc tự nhiên không có ai tính toán.', 'The picture breaks at one point: the owner thinks and decides, while natural selection has no one planning it.'),
            { svg: figA2, alt: q('Thực đơn bị gạch một món và đồng tiền.', 'A menu with one dish crossed out and a coin.') }),
          {
            id: 'b12os-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn cùng bàn sợ bài kiểm tra điểm kém, giấu tờ giấy, không dám cho ai biết. Có bạn cười: “Đồ đà điểu rúc đầu trong cát!” Con nói gì?', 'The friend beside you is afraid of a poor test result, hides the paper and tells no one. Someone laughs, “You ostrich, head in the sand!” What do you say?'),
            figure: { svg: figA3, alt: q('Một bạn và tờ bài kiểm tra.', 'A pupil and a test paper.') },
            points: [
              q('Nói lại: đà điểu không hề rúc đầu trong cát.', 'Set it straight: ostriches do no such thing.'),
              q('Không hùa theo cười bạn.', 'Do not join in the laughter.'),
              q('Rủ bạn cùng xem lại bài, kể với người bạn tin.', 'Offer to look at it together and tell someone trusted.')
            ],
            model: q('Con nói với người cười: “Đà điểu có rúc đầu đâu, nó nằm rạp quan sát rồi mới chạy. Đừng chọc bạn nữa.” Rồi con nói nhỏ: “Mình cũng từng bị điểm vậy. Ra chơi hai đứa coi lại câu nào sai nha. Về bạn kể với mẹ, mình đi cùng nếu bạn muốn.”', 'To the one laughing I say, “Ostriches do not do that; they lie low, watch, then run. Leave them alone.” Then quietly: “I have had marks like that too. Let us look at the wrong answers at break. Tell your mum, and I will come along if you like.”'),
            explain: q('Bạn sợ về nhà bị đánh thì phải nói với thầy cô, hoặc gọi 111.', 'If a friend is afraid of being beaten at home, tell a teacher or call 111.')
          }
        ],
        mission: q('Hỏi cả nhà: đà điểu sợ thì làm gì? Đếm xem bao nhiêu người trả lời “rúc đầu vào cát”, rồi kể sự thật.', 'Ask the family what a frightened ostrich does. Count how many say “buries its head”, then tell them the truth.')
      },
      review: {
        cards: [
          { id: 'b12os-r1', front: q('Vì sao đà điểu còn cánh?', 'Why does an ostrich still have wings?'), back: q('Tổ tiên nó từng biết bay.', 'Its ancestors once flew.') },
          { id: 'b12os-r2', front: q('Xương lưỡi hái để làm gì?', 'What is the keel for?'), back: q('Cho cơ bay bám vào.', 'For flight muscles to attach.') },
          { id: 'b12os-r3', front: q('Vì sao chim đảo hay mất khả năng bay?', 'Why do island birds often lose flight?'), back: q('Bay tốn sức mà ở đó không cần.', 'Flying is costly and not needed there.') },
          { id: 'b12os-r4', front: q('Đà điểu có rúc đầu vào cát không?', 'Do ostriches bury their heads?'), back: q('Không, nó nằm rạp hoặc chạy.', 'No, they lie flat or run.') },
          { id: 'b12os-r5', front: q('Tiến hoá hội tụ là gì?', 'What is convergent evolution?'), back: q('Các nhóm khác nhau, giống nhau một cách riêng rẽ.', 'Different groups growing alike separately.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
