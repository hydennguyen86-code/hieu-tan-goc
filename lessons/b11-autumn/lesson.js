/* Lesson: b11-autumn — Lá đổi màu và rụng: ngừng làm diệp lục, vàng lộ ra, đỏ làm mới, thu nitrogen, tầng rời (Sinh học 11, quang hợp, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-autumn/leaf-lab'].model, D = M.draw;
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
  function leaf(x, y, k, c, v) { function p(a, b) { return (x + a * k) + ',' + (y + b * k); }
    return '<path d="M' + p(0, -30) + ' Q' + p(28, -14) + ' ' + p(20, 10) + ' Q' + p(14, 24) + ' ' + p(0, 28) + ' Q' + p(-14, 24) + ' ' + p(-20, 10) + ' Q' + p(-28, -14) + ' ' + p(0, -30) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>' + path('M' + p(0, -20) + ' V' + (y + 38 * k) + ' M' + p(0, -4) + ' L' + p(11, -11) + ' M' + p(0, -4) + ' L' + p(-11, -11) + ' M' + p(0, 10) + ' L' + p(11, 3) + ' M' + p(0, 10) + ' L' + p(-11, 3), v || INK, 2); }
  function arrR(x, y, w, c) { var s = w < 0 ? -1 : 1; return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 8 * s) + ',' + (y - 6) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 8 * s) + ',' + (y + 6), c, 4); }
  function twig() { return path('M60,20 V104', '#92400e', 10); }
  var figHook = q2(path('M60,24 H148', '#92400e', 8) + leaf(82, 64, 0.8, RD, YL) + leaf(126, 64, 0.8, RD, YL));

  /* learning part 1 */
  var figGreen = mid(leaf(112, 64, 1, GN) + path('M58,30 L78,44 M70,45 L79,45 L76,36', RD, 4) + path('M58,50 L78,58 M69,61 L79,58 L73,50', BL, 4) + arrR(136, 40, 18, GN));
  var figRenew = mid(ball(104, 62, 13, GN) + path('M80,42 Q104,18 128,42 M118,41 L129,43 L129,32', GN, 5) + path('M128,82 Q104,106 80,82 M90,83 L79,81 L79,92', DG, 5));
  var figNight = mid(rect(56, 34, 58, 18, YL, 2) + rect(114, 34, 38, 18, '#1e1b4b', 2) + rect(56, 74, 38, 18, YL, 2) + rect(94, 74, 58, 18, '#1e1b4b', 2));

  /* learning part 2 */
  var figRed = mid(leaf(124, 64, 0.95, RD, YL) + rect(58, 52, 18, 18, WH, 2) + arrR(82, 61, 14, INK) + ball(66, 28, 8, YL));
  var figBack = mid(twig() + leaf(122, 60, 0.9, YL) + arrR(98, 60, -22, GN) + ball(110, 48, 3, GN) + ball(112, 70, 3, GN) + ball(128, 58, 3, GN));
  var figGate = mid(twig() + path('M66,62 H86', GN, 8) + rect(88, 48, 7, 28, OR, 1) + path('M98,62 H112', YL, 7) + leaf(134, 58, 0.7, YL));

  /* learning part 3 */
  var figSave = mid('<path d="M80,24 Q62,54 64,68 Q68,86 80,86 Q92,86 96,68 Q98,54 80,24 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="4"/>' + path('M130,102 V52 M130,68 L114,50 M130,62 L146,44 M130,82 L148,68', '#92400e', 6));
  var figSoil = mid(rect(56, 82, 96, 20, '#92400e', 2) + leaf(82, 62, 0.45, OR) + leaf(118, 62, 0.45, YL) + path('M140,82 V58 M140,66 Q150,62 150,52 M140,72 Q130,68 130,58', GN, 4));

  /* questions */
  var figC1 = q2(rect(92, 20, 24, 78, WH, 1) + path('M92,88 H116', GN, 5) + rect(74, 84, 60, 22, SB, 3) + leaf(66, 46, 0.55, GN));
  var figC2 = q2(path('M72,102 V28 Q72,20 88,20 H98', INK, 5) + ball(100, 28, 9, YL) + path('M130,102 V70', '#92400e', 7) + ball(130, 58, 20, GN));
  var figP1 = q2(leaf(104, 62, 1.05, YL));
  var figP2 = q2(twig() + path('M66,62 H100', '#92400e', 5) + leaf(122, 60, 0.85, OR));
  var figP3 = q2(path('M104,102 V84', '#92400e', 7) + '<path d="M104,20 L130,54 H118 L136,84 H72 L90,54 H78 Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="4"/>');
  var figP4 = q2(leaf(78, 58, 0.7, YL) + leaf(130, 58, 0.7, YL));
  var figP5 = ABC;
  var figP6 = q2(rect(80, 18, 48, 86, WH, 1) + path('M84,92 H124 M84,26 H124', DG, 3) + path('M92,46 H116', YL, 6));
  var figA1 = q2(path('M68,96 H140', INK, 6) + rect(82, 52, 44, 30, SB, 3) + path('M90,94 Q86,88 92,84 M104,94 Q100,88 106,84 M118,94 Q114,88 120,84', OR, 4) + path('M92,44 Q88,36 94,28 M112,44 Q108,36 114,28', GY, 4));
  var figA2 = q2(rect(60, 48, 54, 48, OR, 2) + path('M56,48 L87,26 L118,48', INK, 5) + rect(126, 74, 24, 22, YL, 2) + path('M126,84 H150', INK, 2) + rect(80, 68, 14, 28, INK, 1));
  var figA3 = q2(path('M104,102 V56', '#92400e', 10) + ball(104, 42, 24, OR) + leaf(68, 88, 0.35, RD) + leaf(140, 88, 0.35, YL));
  var figSummary = figGate;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-autumn',
    version: 1,
    minutes: 45,
    summary: q('Đêm dài ra, lá ngừng làm diệp lục. Màu vàng có sẵn lộ ra, màu đỏ được làm mới từ đường. Cây thu chất quý về, bít cuống lá, rồi lá rụng.', 'As nights lengthen, leaves stop making chlorophyll. Yellow that was already there shows, and red is newly made from sugar. The tree takes back what it needs.'),
    terms: [q('diệp lục', 'chlorophyll'), q('carotenoid', 'carotenoid'), q('anthocyanin', 'anthocyanin'), q('tầng rời', 'abscission layer')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'H&T Khám Phá Khoa Học', verified: '2026-12-27', title: q('Vì sao lá cây đổi màu vào mùa thu?', 'Why do leaves change colour in autumn? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=AmvYbzB0YXA' },
      { kind: 'video', lang: 'en', source: 'MinuteEarth', verified: '2026-12-27', title: q('Lí do thật sự khiến lá đổi màu (tiếng Anh)', 'The real reason leaves change colour in the fall'), url: 'https://www.youtube.com/watch?v=JWva5AaDkXw' }
    ],
    steps: {
      hook: {
        scenario: q('Tháng Chạp, gió bấc về. Cây bàng trong sân trường ở Hà Nội mới tuần trước còn xanh, nay đỏ rực như đốt đuốc. Một chiếc lá rơi ngay vai Lan. Lan lật qua lật lại: hồi hè lá này xanh lè, đâu có chút đỏ nào.', 'It is December and the north wind is back. The sea almond tree in a Hanoi school yard, green last week, is now as red as a torch. A leaf lands on Lan’s shoulder. Lan turns it over and over: in summer it was bright green without a trace of red.'),
        prompt: q('Màu đỏ của lá bàng từ đâu ra?', 'Where did the red in the leaf come from?'),
        figure: { svg: figHook, alt: q('Hai chiếc lá đỏ trên cành.', 'Two red leaves on a twig.') },
        options: [
          { text: q('Sương lạnh nhuộm lên lá', 'Cold dew dyed the leaf') },
          { text: q('Rễ hút đất đỏ đưa lên', 'Roots drew up red soil') },
          { text: q('Chiếc lá tự làm ra nó', 'The leaf made it by itself') }
        ],
        answer: 2,
        reveal: q('Chiếc lá tự làm ra nó. Vào những ngày cuối đời, lá lấy đường còn lại để làm sắc tố đỏ, tên là anthocyanin. Bắp cải tím, vỏ nho cũng có chất này. Tự nhiên không nhuộm lá. Lá tự pha màu, ngay trước khi rụng.', 'The leaf made it by itself. In its last days it uses leftover sugar to make a red pigment called anthocyanin. Purple cabbage and grape skins have it too. Nothing dyes the leaf from outside. It mixes its own colour, just before it falls.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-autumn/leaf-lab',
        tasks: [
          { id: 'b11au-t1', auto: true, text: q('Mở Đỏ đậm hay nhạt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Deeper or paler. Get 4 cases right on the first guess.') },
          { id: 'b11au-t2', auto: true, text: q('Mở Chơi với lá rụng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fun with fallen leaves. Get 4 cases right on the first guess.') },
          { id: 'b11au-t3', auto: false, text: q('Nhặt năm chiếc lá rụng khác màu. Xếp từ xanh nhất tới nâu nhất. Đoán xem chiếc nào rụng lâu nhất. Rồi đánh dấu.', 'Collect five fallen leaves of different colours. Line them up from greenest to brownest. Guess which fell first. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Màu xanh và tín hiệu đêm', 'Green and the signal of night'), items: [
              { svg: figGreen, alt: q('Mũi tên đỏ và xanh dương vào lá, xanh lá bật ra.', 'Red and blue arrows go in, a green one comes out.'), text: q('**Diệp lục** hấp thụ mạnh ánh sáng **đỏ và xanh dương**. Phần **xanh lục** bật ra nhiều hơn, tới mắt con.', '**Chlorophyll** absorbs **red and blue** light strongly. More of the **green** bounces off and reaches your eyes.') },
              { svg: figRenew, alt: q('Hai mũi tên thành vòng quanh chấm xanh.', 'Two arrows circling a green dot.'), text: q('Diệp lục **hỏng dần** dưới nắng. Suốt mùa hè lá phải **làm mới liên tục**.', 'Chlorophyll **wears out** in sunlight. All summer the leaf must **keep making more**.') },
              { svg: figNight, alt: q('Hai thanh ngày và đêm, thanh dưới đêm dài hơn.', 'Two day-night bars, the lower with a longer night.'), text: q('Cuối năm, **đêm dài ra**. Cây xứ lạnh nhận tín hiệu đó và **ngừng làm** diệp lục.', 'Late in the year **nights grow longer**. Trees of cool lands take the hint and **stop making** chlorophyll.') }
          ] },
          { type: 'check', question: mc('b11au-c1', 'predict',
            q('Giữa mùa hè, Lan giã một chiếc lá xanh mướt, lấy nước lá cho chạy lên tờ giấy lọc để các màu tách ra. Trên giấy có gì?', 'In midsummer Lan crushes a deep green leaf and lets its juice climb a strip of filter paper so the colours separate. What is on the paper?'),
            [
              [q('Toàn màu xanh', 'Nothing but green'), q('Mắt thấy xanh thì trong lá có chắc là một chất không?', 'If it looks green, must it be one substance?')],
              [q('Có cả vạch vàng', 'A yellow band as well'), q('Sắc tố vàng có sẵn từ đầu, bị màu xanh lấn át.', 'The yellow pigment was there all along, outshone by green.'), true],
              [q('Một vạch đỏ to', 'One big red band'), q('Màu đỏ có cần lúc giữa hè chưa?', 'Is red needed in midsummer?')],
              [q('Hiện ra lời nhắn của cái cây xin được tưới thêm nước và bớt treo dây phơi lên cành', 'A note from the tree asking for more water and fewer washing lines tied to its branches'), q('Cây có viết lên giấy lọc được không?', 'Can a tree write on filter paper?')]
            ],
            q('Vì vậy lá vàng không phải mới được sơn. Màu xanh rút đi thì màu vàng lộ ra.', 'So a yellow leaf was not newly painted. The green withdraws and the yellow shows.'),
            { svg: figC1, alt: q('Chiếc lá xanh và dải giấy lọc.', 'A green leaf and a strip of filter paper.') }) },
          { type: 'chain', title: q('Dọn nhà trước khi đi', 'Packing before leaving'), items: [
              { svg: figRed, alt: q('Mặt Trời, viên đường, mũi tên và lá đỏ.', 'A sun, a sugar cube, an arrow and a red leaf.'), text: q('Đường **kẹt lại trong lá** được dùng để làm **anthocyanin đỏ**. **Nắng to, đêm mát** thì đỏ đậm.', 'Sugar **trapped in the leaf** goes into red **anthocyanin**. **Bright days and cool nights** deepen the red.') },
              { svg: figBack, alt: q('Chấm xanh đi từ lá vàng về cành.', 'Green dots moving from a yellow leaf to the twig.'), text: q('Cây **rút nitrogen** và nhiều chất khác từ lá **về cành, rễ** để dành cho **mùa sau**.', 'The tree **draws nitrogen** and more from the leaf **back to twigs and roots** for **next season**.') },
              { svg: figGate, alt: q('Vạch cam chắn giữa cành và cuống lá.', 'An orange bar between twig and leaf stalk.'), text: q('Ở cuống hình thành **tầng rời**. Lá **tách ra** đúng chỗ đó, phía cành được **bít kín** như vết thương lành.', 'An **abscission layer** forms at the stalk. The leaf **splits off** there, and the twig side is **sealed** like a healed cut.') }
          ] },
          { type: 'check', question: mc('b11au-c2', 'explain',
            q('Hai cây cùng loại trồng ở xứ lạnh. Cây đứng sát đèn đường giữ lá xanh lâu hơn cây ở góc tối. Vì sao?', 'Two trees of one kind grow in a cold country. The one beside a street lamp stays green longer than the one in a dark corner. Why?'),
            [
              [q('Đèn sưởi ấm rễ', 'The lamp warms its roots'), q('Đèn trên cao có làm ấm đất không?', 'Does a high lamp warm the soil?')],
              [q('Đèn cho thêm đường', 'The lamp feeds it sugar'), q('Đèn đường sáng bằng Mặt Trời không?', 'Is a street lamp as bright as the Sun?')],
              [q('Đèn làm đêm ngắn lại', 'The lamp shortens its night'), q('Cây đo bóng tối. Có đèn, nó tưởng chưa tới mùa.', 'Trees measure darkness. With a lamp, the season seems not to have come.'), true],
              [q('Cây đó sợ bóng tối nên cố thức canh chừng, không dám thay áo ngủ khi có người qua lại', 'It is afraid of the dark, so it stays up on guard and will not change into pyjamas with people about'), q('Cây có mặc áo ngủ không?', 'Do trees wear pyjamas?')]
            ],
            q('Giữ lá quá lâu có hại: sương giá tới mà lá chưa kịp dọn đồ.', 'Keeping leaves too long can hurt: frost arrives before the leaf has packed up.'),
            { svg: figC2, alt: q('Đèn đường cạnh cái cây xanh.', 'A street lamp beside a green tree.') }) },
          { type: 'chain', title: q('Vì sao chịu bỏ lá', 'Why give up leaves'), items: [
              { svg: figSave, alt: q('Giọt nước xanh và cây trụi lá.', 'A blue drop and a bare tree.'), text: q('Lá rộng **mất nhiều nước**. Mùa **lạnh** hoặc mùa **khô**, rễ hút không đủ, nên **bỏ lá là tiết kiệm**.', 'Broad leaves **lose much water**. In the **cold** or the **dry** season roots cannot keep up, so **shedding saves**.') },
              { svg: figSoil, alt: q('Lá trên đất nâu, cây con mọc lên.', 'Leaves on brown soil and a seedling.'), text: q('Lá rụng được **nấm và vi khuẩn phân giải** thành **mùn**. Chất dinh dưỡng **quay về rễ**.', '**Fungi and bacteria break down** fallen leaves into **humus**. The nutrients **return to the roots**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta nói về cây rụng lá theo mùa. Cây bàng ở xứ nóng còn nghe theo khô hạn và nhiệt độ, chứ không riêng độ dài đêm.', 'We speak of seasonal trees. In warm lands the sea almond also heeds drought and temperature, not night length alone.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: màu này có sẵn từ trước hay mới được làm ra, và cây được lợi gì?', 'Ask: was this colour there before or newly made, and what does the tree gain?') },
        keyPoints: [
          { svg: figNight, alt: q('Đêm dài ra, lá ngừng làm diệp lục.', 'Longer nights stop chlorophyll making.'), text: q('Màu xanh nhạt dần.', 'The green fades.') },
          { svg: figRed, alt: q('Vàng có sẵn, đỏ thì mới làm.', 'Yellow was there; red is new.'), text: q('Đỏ được làm từ đường.', 'Red is made from sugar.') },
          { svg: figGate, alt: q('Cây thu chất quý rồi mới bỏ lá.', 'The tree saves first, then sheds.'), text: q('Cuống được bít lại.', 'The stalk is sealed.') }
        ],
        links: [
          { lesson: 'b11-photosynthesis', note: q('Con đã biết diệp lục bắt ánh sáng để làm đường. Bài này kể chuyện gì xảy ra khi cây đóng cửa nhà máy đó.', 'You know chlorophyll catches light to make sugar. This lesson tells what happens when the tree shuts that factory.') }
        ]
      },
      practice: {
        questions: [
          mc('b11au-p1', 'find-error',
            q('Bạn nói: “Lá vàng là lá chết rồi, nó chẳng làm gì nữa.” Nhầm ở đâu?', 'A friend says, “A yellow leaf is dead. It does nothing any more.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Nếu chết rồi thì ai tháo màu xanh ra?', 'If it were dead, who took the green apart?')],
              [q('Lá vàng là lá non', 'Yellow means young'), q('Lá non mọc ở đầu cành có màu gì?', 'What colour are new leaves at the tip?')],
              [q('Lá bị sâu ăn', 'Insects ate it'), q('Lá vàng có luôn bị thủng lỗ không?', 'Do yellow leaves always have holes?')],
              [q('Tế bào lá vẫn sống và đang bận: chúng tháo dỡ từng phần rồi gửi đồ quý về cho cây trước ngày rụng', 'Its cells are alive and busy: they take things apart and send the valuables home before the day it falls'), q('Già đi ở lá là một công việc có trật tự.', 'Ageing in a leaf is orderly work.'), true]
            ],
            q('Lá nâu, giòn rụm mới là lá đã chết.', 'A brown, crisp leaf is the dead one.'),
            { svg: figP1, alt: q('Một chiếc lá vàng.', 'A yellow leaf.') }),
          mc('b11au-p2', 'what-if',
            q('Giả sử một cây không làm nổi lớp ngăn ở cuống lá. Mùa đông tới, lá của nó sẽ ra sao?', 'Suppose a tree cannot build the barrier at the leaf stalk. Winter comes. What becomes of its leaves?'),
            [
              [q('Xanh suốt đông', 'Green all winter'), q('Lớp ngăn có giữ màu xanh không?', 'Does the barrier keep leaves green?')],
              [q('Rụng sớm hơn', 'They fall sooner'), q('Không có chỗ cắt thì rụng dễ hay khó?', 'With no cutting line, is falling easier?')],
              [q('Khô mà vẫn treo', 'Dry but still hanging'), q('Không có chỗ tách sẵn, lá nâu bám tới khi gió giật ra.', 'With no line to split on, brown leaves hang on until wind tears them off.'), true],
              [q('Lá xếp hàng làm đơn xin ở lại, có chữ kí của gió, của sương và của ông tổ trưởng dân phố', 'The leaves queue up to apply for leave to stay, signed by the wind, the frost and the head of the street'), q('Lá có biết làm đơn không?', 'Can leaves fill in forms?')]
            ],
            q('Vài loài sồi ngoài đời đúng như vậy: lá nâu treo tới tận mùa xuân.', 'Some real oaks do this: brown leaves hang on until spring.'),
            { svg: figP2, alt: q('Chiếc lá cam còn dính cành.', 'An orange leaf still on its twig.') }),
          mc('b11au-p3', 'explain',
            q('Ở cùng xứ lạnh đó, cây thông không rụng hết lá, vẫn xanh giữa tuyết. Vì sao nó làm được?', 'In the same cold land the pine does not drop all its needles and stays green in the snow. How can it?'),
            [
              [q('Thông không cần nước', 'Pines need no water'), q('Có cây nào sống không cần nước không?', 'Does any tree live with no water?')],
              [q('Lá nhỏ như kim, phủ sáp dày nên mất rất ít nước, giữ lại thì có lợi hơn là làm mới mỗi năm', 'Its thin needles have thick wax and lose very little water, so keeping them beats growing new ones each year'), q('Hai cách sống khác nhau cho cùng một mùa đông.', 'Two different ways to face one winter.'), true],
              [q('Tuyết sưởi ấm lá', 'Snow warms the needles'), q('Tuyết ấm hay lạnh hơn lá?', 'Is snow warmer than the needles?')],
              [q('Lá thông làm bằng nhựa', 'Its needles are plastic'), q('Cây thông Noel nhựa có lớn lên không?', 'Does a plastic Christmas tree grow?')]
            ],
            q('Thật ra thông vẫn thay lá, mỗi năm một ít, nên con khó để ý.', 'Pines do shed needles, a few each year, so you hardly notice.'),
            { svg: figP3, alt: q('Cây thông xanh.', 'A green pine tree.') }),
          {
            id: 'b11au-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi lá có 4 mg nitrogen. Trước khi rụng, cây lấy lại 65%. Có 2000 lá rụng xuống. Chúng mang theo tổng cộng bao nhiêu gam nitrogen?', 'Each leaf holds 4 mg of nitrogen. Before it falls, the tree takes back 65%. If 2000 leaves fall, how many grams of nitrogen go with them?'),
            figure: { svg: figP4, alt: q('Hai chiếc lá vàng.', 'Two yellow leaves.') },
            answer: 2.8, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 5.2, feedback: q('Đó là phần cây giữ được. Đề hỏi phần nào?', 'That is what the tree kept. Which part is asked?') },
              { value: 2800, feedback: q('Đúng số, sai đơn vị: đây là miligam.', 'The digits are right, but these are milligrams.') }
            ],
            wrongFeedback: q('Còn lại bao nhiêu phần trăm trong lá?', 'What per cent stays in the leaf?'),
            hint: q('Số mg còn trong một lá, nhân số lá, chia 1000.', 'Milligrams left in one leaf, times the leaves, divided by 1000.'),
            explain: q('Phần mất đi này không phí: nó nằm trong đất dưới gốc.', 'What is lost is not wasted: it ends up in the soil below.')
          },
          {
            id: 'b11au-p5', type: 'order', kind: 'predict',
            prompt: q('Từ cuối hè tới lúc rụng: xếp thứ tự.', 'From late summer to the fall: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đêm dài dần ra', 'Nights grow longer') },
              { text: q('Lá ngừng làm diệp lục mới', 'The leaf stops making chlorophyll') },
              { text: q('Màu vàng, màu đỏ hiện lên', 'Yellow and red appear') },
              { text: q('Cuống lá tách khỏi cành', 'The stalk parts from the twig') }
            ],
            wrongFeedback: q('Tín hiệu đầu tiên đến từ đâu?', 'Where does the first signal come from?'),
            hint: q('Đêm, ngừng, màu, tách.', 'Night, stop, colour, part.'),
            explain: q('Nhiệt độ và mưa làm mọi thứ sớm hay trễ vài tuần.', 'Temperature and rain shift it all by a few weeks.')
          },
          mc('b11au-p6', 'compute',
            q('Trên giấy sắc kí, vạch vàng đi được 6 cm, còn dung môi đi được 8 cm. Hệ số Rf bằng quãng đường của chất chia cho của dung môi. Rf là bao nhiêu?', 'On the paper the yellow band travels 6 cm and the solvent 8 cm. Rf is the distance of the substance divided by that of the solvent. What is Rf?'),
            [
              [q('0,75', '0.75'), q('Rf luôn nhỏ hơn hoặc bằng một.', 'Rf is never more than one.'), true],
              [q('1,33', '1.33'), q('Chất có chạy nhanh hơn dung môi được không?', 'Can a substance outrun the solvent?')],
              [q('2,00', '2.00'), q('Đó là hiệu, không phải thương.', 'That is the difference, not the ratio.')],
              [q('48,0', '48.0'), q('Đó là tích, không phải thương.', 'That is the product, not the ratio.')]
            ],
            q('So Rf với bảng tra, người ta biết vạch đó là chất gì.', 'Comparing Rf with a table tells people which substance it is.'),
            { svg: figP6, alt: q('Tờ giấy có vạch vàng.', 'Paper with a yellow band.') })
        ]
      },
      apply: {
        intro: q('Nồi cồn trên bếp, quán nước đóng cửa, và cây bàng ở sân trường.', 'A pan of alcohol on the stove, a stall closing and the tree at school.'),
        questions: [
          mc('b11au-a1', 'real-world',
            q('Nam đọc trên mạng cách tách màu lá bằng cồn. Để nhanh, Nam bỏ lá và cồn vào nồi, bật bếp ga đun. Lan nhìn thấy. Lan nên làm gì?', 'Nam read online how to pull colour out of leaves with alcohol. To speed it up, Nam puts leaves and alcohol in a pan on the gas stove. Lan sees this. What should Lan do?'),
            [
              [q('Bảo tắt bếp ngay, cùng tránh ra xa và gọi người lớn', 'Say to turn off the gas now, move well back together and call an adult'), q('Hơi cồn bốc lên là bắt lửa, cháy bùng trong chớp mắt.', 'Alcohol vapour catches fire and flares in an instant.'), true],
              [q('Đậy nắp nồi lại cho khỏi bay hơi', 'Put a lid on to keep it in'), q('Bếp còn lửa thì hơi rò ra gặp gì?', 'With the flame on, what meets the leaking vapour?')],
              [q('Mở quạt cho mát', 'Turn on a fan'), q('Quạt thổi hơi cồn đi đâu?', 'Where does a fan blow the vapour?')],
              [q('Lấy muỗng nêm thử, thấy nhạt thì cho thêm hành lá, tiêu và gọi món này là canh mùa thu', 'Taste it with a spoon, add spring onion and pepper if it is bland and call it autumn soup'), q('Nồi cồn có ăn được không?', 'Is a pan of alcohol food?')]
            ],
            q('Có người lớn thì làm thế này: lá giã nát ngâm cồn trong ly, để ở chỗ thoáng, không lửa, chờ lâu hơn.', 'With an adult: soak crushed leaves in alcohol in a glass, somewhere airy with no flame, and just wait longer.'),
            { svg: figA1, alt: q('Cái nồi trên bếp đang có lửa.', 'A pan on a lit stove.') }),
          mc('b11au-a2', 'connect',
            q('Quán nước mùa hè đóng cửa. Chủ quán chở tủ lạnh, ghế tốt về nhà, bỏ lại mấy tấm bạt rách, rồi khoá chặt cửa. Giống điều gì trong bài?', 'A summer drinks stall closes. The owner takes the fridge and good chairs home, leaves some torn sheets behind and locks up tight. What in the lesson is this like?'),
            [
              [q('Cây đo độ dài đêm', 'Measuring the night'), q('Chủ quán có đang đo giờ không?', 'Is the owner timing anything?')],
              [q('Lá xanh bắt ánh sáng', 'Green leaves catching light'), q('Có gì đang quang hợp ở quán không?', 'Is anything photosynthesising?')],
              [q('Màu đỏ được làm mới', 'Fresh red being made'), q('Quán có sơn lại màu nào không?', 'Was anything repainted?')],
              [q('Thu hồi những thứ còn giá trị, bỏ phần rẻ tiền lại, rồi bít chỗ nối để khỏi thất thoát', 'Recover what still has value, abandon the cheap parts and seal the join so nothing leaks away'), q('Tới mùa sau thì dựng lại từ đầu bằng đồ đã cất.', 'Next season it is rebuilt from what was stored.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chủ quán quyết định, còn cây phản ứng theo tín hiệu và hormone.', 'The picture breaks at one point: the owner decides, while a tree responds to signals and hormones.'),
            { svg: figA2, alt: q('Quán nhỏ mái đen và thùng đồ vàng.', 'A small stall with a dark roof and a yellow box.') }),
          {
            id: 'b11au-a3', type: 'open', kind: 'explain',
            prompt: q('Cây bàng trong sân trường rụng lá đầy đất. Các bạn trực nhật mệt quá, đòi gom lá lại đốt hoặc xin cưa cây. Con góp ý gì?', 'The sea almond tree in the school yard covers the ground with leaves. The tired cleaning team wants to burn them or have the tree cut down. What do you suggest?'),
            figure: { svg: figA3, alt: q('Cây tán cam, lá rơi dưới gốc.', 'An orange-crowned tree with leaves below.') },
            points: [
              q('Đốt lá sinh khói độc, dễ cháy lan.', 'Burning leaves makes harmful smoke and can spread.'),
              q('Ủ lá thành phân bón cho vườn trường.', 'Compost the leaves for the school garden.'),
              q('Chia ca quét, cả lớp cùng làm; mùa hè cần bóng cây.', 'Share the sweeping; in summer we need the shade.')
            ],
            model: q('Con nói: “Đốt thì khói bay vô lớp, bạn bị hen chịu sao nổi. Cưa thì tháng Năm tụi mình đứng đâu? Hay là xin cô một góc làm thùng ủ, mỗi tổ quét một ngày. Cây rụng có vài tuần thôi mà. Sang năm lấy phân đó trồng rau.”', 'I say, “The smoke would drift into class, and what about anyone with asthma? Cut it down and where do we stand in May? Let us ask for a corner for a compost bin and take turns by group. It sheds for just a few weeks. Next year we can grow greens with it.”'),
            explain: q('Việc nặng chia ra thì hoá nhẹ.', 'A heavy job shared turns light.')
          }
        ],
        mission: q('Chọn một cây gần nhà, chụp cùng một cành mỗi tuần trong hai tháng. Xếp ảnh lại xem màu đổi từ mép lá hay từ gân lá trước.', 'Pick a tree near home and photograph the same twig weekly for two months. Line up the photos: does colour change first at the edge or by the veins?')
      },
      review: {
        cards: [
          { id: 'b11au-r1', front: q('Màu vàng của lá có từ khi nào?', 'When did the yellow get into the leaf?'), back: q('Có sẵn, bị màu xanh che.', 'It was there, hidden by green.') },
          { id: 'b11au-r2', front: q('Màu đỏ được làm từ gì?', 'What is the red made from?'), back: q('Từ đường còn lại trong lá.', 'From sugar left in the leaf.') },
          { id: 'b11au-r3', front: q('Tín hiệu nào báo cây ngừng làm diệp lục?', 'What tells the tree to stop?'), back: q('Đêm dài ra.', 'Longer nights.') },
          { id: 'b11au-r4', front: q('Cây lấy gì về trước khi bỏ lá?', 'What does the tree take back?'), back: q('Nitrogen và nhiều chất khác.', 'Nitrogen and other substances.') },
          { id: 'b11au-r5', front: q('Tầng rời ở đâu?', 'Where is the abscission layer?'), back: q('Ở cuống lá, chỗ nối với cành.', 'At the stalk, where it joins the twig.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
