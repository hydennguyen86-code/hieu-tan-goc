/* Lesson: b12-population — Di truyền quần thể (Sinh học 12, Bài 18). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-population/pool-lab'].model, D = M.draw;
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
  var BL = '#60a5fa', OR = '#fb923c', GN = '#16a34a', RD = '#dc2626';
  function bd(x, y, c, r) { return dot(x, y, r || 11, c); }
  function pr(x, y, a, b) { return bd(x - 11, y, a ? OR : BL) + bd(x + 12, y, b ? OR : BL); }
  function corn(x, k) { return path('M' + x + ',104 V' + (104 - 72 * k), GN, 6) + path('M' + x + ',' + (104 - 34 * k) + ' Q' + (x + 14 * k) + ',' + (104 - 58 * k) + ' ' + (x + 22 * k) + ',' + (104 - 40 * k) + ' M' + x + ',' + (104 - 20 * k) + ' Q' + (x - 14 * k) + ',' + (104 - 44 * k) + ' ' + (x - 22 * k) + ',' + (104 - 26 * k), GN, 5) + (k > 0.7 ? '<rect x="' + (x + 5) + '" y="' + (104 - 56 * k) + '" width="12" height="24" rx="6" fill="#facc15" stroke="' + INK + '" stroke-width="2.5"/>' : ''); }
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function isle(x, w) { return '<path d="M' + (x - w) + ',92 Q' + x + ',58 ' + (x + w) + ',92 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - w - 6) + ',100 H' + (x + w + 6), '#38bdf8', 6); }
  function bird(x, y, c) { return path('M' + (x - 3) + ',' + (y + 9) + ' V' + (y + 17) + ' M' + (x + 4) + ',' + (y + 9) + ' V' + (y + 17), '#f59e0b', 3) + '<path d="M' + (x - 24) + ',' + (y - 8) + ' L' + (x - 10) + ',' + (y - 5) + ' Q' + x + ',' + (y - 10) + ' ' + (x + 8) + ',' + (y - 4) + ' Q' + (x + 14) + ',' + (y + 8) + ' ' + x + ',' + (y + 11) + ' Q' + (x - 14) + ',' + (y + 10) + ' ' + (x - 24) + ',' + (y - 8) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>' + '<path d="M' + (x + 17) + ',' + (y - 12) + ' L' + (x + 25) + ',' + (y - 8) + ' L' + (x + 17) + ',' + (y - 5) + ' Z" fill="#f59e0b"/>' + dot(x + 10, y - 9, 8, c) + '<circle cx="' + (x + 12) + '" cy="' + (y - 11) + '" r="2" fill="' + INK + '"/>'; }
  function cow(x, k) { return '<path d="M' + (x - 26 * k) + ',' + (100 - 48 * k) + ' H' + (x + 18 * k) + ' Q' + (x + 23 * k) + ',' + (100 - 36 * k) + ' ' + (x + 18 * k) + ',' + (100 - 22 * k) + ' H' + (x - 26 * k) + ' Z" fill="#d6a55c" stroke="' + INK + '" stroke-width="3"/>' + dot(x + 27 * k, 100 - 50 * k, 9 * k, '#d6a55c') + path('M' + (x - 20 * k) + ',' + (101 - 20 * k) + ' V102 M' + (x + 12 * k) + ',' + (101 - 20 * k) + ' V102', INK, 5); }
  function sack(x) { return '<path d="M' + (x - 26) + ',38 H' + (x + 26) + ' Q' + (x + 36) + ',74 ' + (x + 28) + ',102 H' + (x - 28) + ' Q' + (x - 36) + ',74 ' + (x - 26) + ',38 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + dot(x - 12, 60, 4, RD) + dot(x + 10, 74, 4, RD) + dot(x - 6, 88, 4, RD); }

  var figHook = card(pr(50, 62, 1, 1) + path('M84,50 L108,74 M108,50 L84,74', RD, 6) + sep(134) + go(156, 62, 236, 62, INK) + sep(256) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPool = card(pr(50, 36, 0, 0) + pr(104, 36, 0, 1) + pr(158, 36, 0, 0) + pr(50, 88, 0, 1) + pr(104, 88, 1, 1) + pr(158, 88, 0, 0) + go(190, 62, 224, 62, INK) + '<path d="M248,40 H352 L340,102 H260 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + bd(274, 60, BL, 8) + bd(296, 60, OR, 8) + bd(318, 60, BL, 8) + bd(284, 84, BL, 8) + bd(308, 84, OR, 8), 126);
  var figCount = card(pr(50, 62, 0, 0) + pr(106, 62, 0, 1) + pr(162, 62, 1, 1) + sep(196) + bd(224, 62, OR) + bd(250, 62, OR) + bd(276, 62, OR) + sep(302) + big(334, 52, '3', INK, 28) + path('M318,62 H350', INK, 4) + big(334, 94, '6', INK, 28), 126);
  var figSelf = card(pr(50, 62, 0, 1) + go(80, 62, 112, 62, INK) + pr(144, 28, 0, 0) + pr(144, 62, 0, 1) + pr(144, 96, 1, 1) + go(176, 62, 208, 62, INK) + sep(224) + pr(258, 40, 0, 0) + pr(312, 40, 0, 0) + pr(258, 86, 1, 1) + pr(312, 86, 1, 1), 126);

  /* learning part 2 */
  var figSquare = card(box(46, 20, 60, 60, '#93c5fd') + box(106, 20, 26, 60, '#c4b5fd') + box(46, 80, 60, 26, '#c4b5fd') + box(106, 80, 26, 26, OR) + sep(166) + box(194, 34, 22, 22, '#93c5fd') + big(250, 53, 'A A', INK, 24) + box(194, 74, 22, 22, '#c4b5fd') + big(250, 93, 'A a', INK, 24) + box(292, 54, 22, 22, OR) + big(350, 73, 'a a', INK, 24), 126);
  var figHide = card(man(48, 40) + pr(92, 62, 0, 1) + man(148, 40) + pr(192, 62, 0, 1) + sep(228) + kid(262, 36, 0.95) + pr(312, 62, 1, 1), 126);
  var figForce = card(bird(50, 40, '#475569') + bird(50, 84, '#e2e8f0') + path('M80,72 L100,96 M100,72 L80,96', RD, 6) + sep(126) + isle(174, 34) + bird(174, 52, OR) + sep(222) + bird(248, 44, BL) + go(278, 44, 300, 44, INK) + bird(330, 44, BL) + path('M250,88 H340', GREY, 5), 126);

  /* where you meet it */
  var figHealth = card(tile(36, 28, 70, 68, '#dcfce7') + big(71, 72, '%', INK, 34) + sep(134) + man(172, 40) + drop(204, 62) + sep(232) + path('M260,64 L282,88 L324,36', GN, 9), 126);
  var figZoo = card(tile(34, 26, 64, 72, '#fff') + path('M48,44 H84 M48,60 H84 M48,76 H72', GREY, 4) + sep(126) + bird(162, 62, OR) + go(188, 62, 236, 62, INK) + bird(266, 62, BL) + sep(300) + bird(336, 62, '#c4b5fd'), 126);

  /* questions */
  var figC1 = card(corn(52, 1) + go(84, 62, 114, 62, INK) + corn(144, 0.75) + go(170, 62, 196, 62, INK) + corn(222, 0.5) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(bird(48, 40, BL) + bird(96, 40, BL) + bird(144, 40, OR) + bird(48, 84, BL) + bird(96, 84, OR) + bird(144, 84, BL) + sep(186) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(flower(50, 62) + flower(104, 62) + flower(158, 62) + sep(198) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(bird(46, 48, BL) + bird(84, 34, BL) + bird(84, 66, OR) + go(112, 52, 146, 52, INK) + isle(204, 38) + sep(256) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(man(44, 40) + man(80, 40) + man(116, 40) + man(152, 40) + sep(186) + drop(218, 62) + sep(248) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(pr(52, 62, 0, 0) + pr(112, 62, 0, 1) + pr(172, 62, 1, 1) + sep(210) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(bird(50, 40, BL) + bird(100, 40, BL) + bird(50, 84, BL) + bird(100, 84, BL) + sep(142) + pr(186, 62, 1, 1) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(cow(66, 1.1) + sep(120) + cow(156, 0.6) + cow(206, 0.6) + sep(244) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(sack(76) + go(122, 70, 160, 70, INK) + sack(208) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(bird(56, 44, '#fff') + bird(100, 44, '#fff') + bird(78, 84, '#fff') + sep(144) + man(182, 40) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(pr(50, 36, 0, 1) + pr(50, 88, 0, 0) + sep(92) + box(118, 28, 48, 48, '#93c5fd') + box(166, 28, 20, 48, '#c4b5fd') + box(118, 76, 48, 20, '#c4b5fd') + box(166, 76, 20, 20, OR) + sep(214) + isle(272, 32) + bird(272, 52, OR) + bird(340, 62, BL), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-population',
    version: 1,
    minutes: 45,
    summary: q('Quần thể có một vốn gene chung. Đông con và kết đôi tự do thì tỉ lệ các allele giữ nguyên. Tự thụ phấn, chọn lọc hay số con quá ít thì mới có thay đổi.', 'A population shares one gene pool. With large numbers and free pairing, allele shares stay the same. Selfing, selection or very small numbers bring change.'),
    terms: [q('vốn gene', 'gene pool'), q('tần số allele', 'allele frequency'), q('cân bằng Hardy–Weinberg', 'Hardy–Weinberg equilibrium'), q('giao phối gần', 'inbreeding')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 18: Di truyền quần thể', 'Grade 12 biology: population genetics (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9q1EvwSUhvE' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Cân bằng Hardy–Weinberg (tiếng Anh)', 'Hardy-Weinberg Equilibrium'), url: 'https://www.youtube.com/watch?v=7S4WMwesMts' }
    ],
    steps: {
      hook: {
        scenario: q('Có những bệnh do gene lặn rất nặng, trẻ bệnh ngày xưa thường mất sớm và không có con. Vậy mà hàng nghìn năm rồi gene ấy vẫn còn.', 'Some recessive illnesses are very serious; in the past the children often died young and had no children. Yet after thousands of years the genes are still here.'),
        prompt: q('Sao gene ấy không biến mất?', 'Why has the gene not vanished?'),
        figure: { svg: figHook, alt: q('Cặp gene bệnh mất đi, mà đời sau vẫn có.', 'A pair of illness genes is lost, yet it is there later.') },
        options: [
          { text: q('Vì bệnh lây từ người này sang người kia', 'It spreads from person to person') },
          { text: q('Vì ai cũng quên không để ý', 'Nobody noticed it') },
          { text: q('Vì nó nấp trong người khoẻ', 'It hides in healthy people') }
        ],
        answer: 2,
        reveal: q('Người có một bản gene bệnh vẫn khoẻ, vẫn sinh con và truyền nó đi. Với gene hiếm, hầu hết bản gene nằm ở những người ấy, không nằm ở người bệnh. Trẻ bệnh mất đi chỉ lấy đi một phần rất nhỏ, lại thêm đột biến mới bù vào, nên gene ấy giảm vô cùng chậm.', 'People with one such copy are well, have children and pass it on. When a gene is rare, nearly all its copies sit in them, not in those who are ill. Losing ill children removes just a tiny part, and new mutations add a few, so the gene fades extremely slowly.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-population/pool-lab',
        tasks: [
          { id: 'b12po-t1', auto: true, text: q('Mở Đếm allele. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Count alleles. Get 4 cases right on the first guess.') },
          { id: 'b12po-t2', auto: true, text: q('Mở Có đổi không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does it change. Get 4 cases right on the first guess.') },
          { id: 'b12po-t3', auto: false, text: q('Bốc 10 hạt đậu trắng, 10 hạt đậu đen vào túi. Nhắm mắt bốc từng cặp, đếm số cặp trắng, đen, lẫn. Bỏ lại, xóc, bốc lần nữa. Làm xong thì đánh dấu.', 'Put 10 white and 10 black beans in a bag. Eyes shut, draw pairs and count white, black and mixed ones. Put back, shake, repeat. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vốn gene chung', 'A shared gene pool'), items: [
              { svg: figPool, alt: q('Gene của mọi con gộp vào một chậu.', 'Everyone’s genes in one tub.'), text: q('**Vốn gene** là tất cả allele của mọi con trong **quần thể**, gộp lại như một chậu chung.', 'The **gene pool** is every allele of every member of a **population**, as if in one tub.') },
              { svg: figCount, alt: q('Ba con, sáu bản, ba bản cam.', 'Three members, six copies, three orange.'), text: q('**Tần số allele**: đếm số bản của allele ấy rồi chia cho **tổng số bản**. Mỗi con có hai bản.', '**Allele frequency**: count copies of that allele and divide by **all copies**. Each member has two.') },
              { svg: figSelf, alt: q('Cặp lẫn tách dần thành hai cặp thuần.', 'Mixed pairs turn into two pure kinds.'), text: q('Tự thụ phấn hoặc **giao phối gần**: cặp **Aa** ít dần, cặp **AA** và **aa** nhiều lên.', 'With selfing or **inbreeding**, **Aa** pairs dwindle while **AA** and **aa** grow.') }
          ] },
          { type: 'check', question: mc('b12po-c1', 'explain',
            q('Người ta bắt ngô tự thụ phấn đời này sang đời khác. Cây thấp dần, bắp nhỏ đi, hay bệnh. Vì sao?', 'Maize is made to pollinate itself generation after generation. Plants get shorter, cobs smaller, and illness more common. Why?'),
            [
              [q('Vì ngô nhớ phấn của cây khác nên buồn mà chậm lớn', 'The maize misses other pollen and grows slowly out of sorrow'), q('Cây ngô có hệ thần kinh để buồn không?', 'Has a maize plant nerves to feel sad with?')],
              [q('Vì nhiều allele lặn có hại gặp nhau thành cặp nên lộ ra', 'Many harmful recessive alleles end up in pairs and show'), q('Trước đó chúng nấp sau bản trội.', 'Until then they hid behind dominant copies.'), true],
              [q('Vì tự thụ phấn làm đất trong ruộng mất hết chất bổ', 'Selfing takes all the goodness out of the field’s soil'), q('Bón đủ phân mà vẫn thấp thì sao?', 'What if it stays short with plenty of fertiliser?')],
              [q('Vì mỗi lần tự thụ thì cây lại rơi mất một nhiễm sắc thể', 'Each time it selfs, the plant drops one chromosome'), q('Giảm phân bình thường thì số chiếc có đổi không?', 'Does normal meiosis change the number?')]
            ],
            q('Khi lai hai dòng như vậy với nhau, con lai khoẻ vọt lên. Phần lớn hạt ngô giống bán ngoài tiệm làm theo cách đó.', 'Cross two such lines and the hybrid is suddenly strong. Most maize seed on sale is made that way.'),
            { svg: figC1, alt: q('Ba đời ngô thấp dần.', 'Three generations of maize, each shorter.') }) },
          { type: 'chain', title: q('Khi kết đôi tự do', 'When pairing is free'), items: [
              { svg: figSquare, alt: q('Hình vuông chia bốn ô lớn nhỏ.', 'A square split into four unequal parts.'), text: q('**Kết đôi tự do**: phần **aa** bằng tỉ lệ a **nhân với chính nó**. Phần **AA** cũng tính như vậy.', 'With **free pairing**, the **aa** share is the share of a **times itself**. **AA** is found the same way.') },
              { svg: figHide, alt: q('Hai người khoẻ mang gene, một bé bệnh.', 'Two healthy carriers and an ill child.'), text: q('Allele lặn hiếm nằm hầu hết ở con **Aa**. Chúng khoẻ nên **khó thấy**.', 'A rare recessive allele sits mostly in **Aa** members. They are healthy, so it is **hard to see**.') },
              { svg: figForce, alt: q('Chọn lọc; đảo nhỏ; bay sang đàn khác.', 'Selection; a small island; moving flocks.'), text: q('**Chọn lọc**, đàn **quá nhỏ**, con **di cư** và **đột biến** làm tần số allele thay đổi. Đó là tiến hoá.', '**Selection**, **tiny numbers**, **migration** and **mutation** shift allele frequencies. That is evolution.') }
          ] },
          { type: 'check', question: mc('b12po-c2', 'predict',
            q('Một đàn chim rất đông, kết đôi tự do, không con nào có lợi hơn. Allele A là trội, a là lặn. Nhiều đời sau, A có lấn hết a không?', 'A huge flock pairs freely and no bird is better off. Allele A is dominant, a is recessive. After many generations, will A drive out a?'),
            [
              [q('Có, trội nghĩa là mạnh hơn nên thắng', 'Yes, dominant is stronger and wins'), q('“Trội” nói về lộ ra hay về sinh sôi?', 'Is “dominant” about showing or about multiplying?')],
              [q('Có, vì con mang a sẽ chết hết', 'Yes, as birds with a will all die'), q('Đề nói có con nào bất lợi không?', 'Does the question say any are worse off?')],
              [q('Không, hai allele giữ nguyên tỉ lệ', 'No, both keep their shares'), q('Trội chỉ là lộ ra, không phải đông lên.', 'Dominant means it shows, not that it multiplies.'), true],
              [q('Không, a sẽ lấn hết A vì nó nấp giỏi', 'No, a wins because it hides well'), q('Nấp kĩ thì có sinh thêm bản sao không?', 'Does hiding make extra copies?')]
            ],
            q('Hai người tìm ra điều này cùng năm 1908 là nhà toán học Hardy và bác sĩ Weinberg. Người ta gọi là cân bằng Hardy–Weinberg.', 'Two people found this in the same year, 1908: the mathematician Hardy and the doctor Weinberg. It is called Hardy–Weinberg equilibrium.'),
            { svg: figC2, alt: q('Đàn chim xanh và cam.', 'A flock of blue and orange birds.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figHealth, alt: q('Biết tỉ lệ, xét nghiệm, yên tâm.', 'Know the share, test, feel safer.'), text: q('Biết tần số gene bệnh ở **từng vùng**, ngành y chọn được nơi cần **xét nghiệm trước**.', 'Knowing the frequency in **each region**, health workers choose where to **test first**.') },
              { svg: figZoo, alt: q('Sổ ghi, ghép con xa nhau, con non khoẻ.', 'Records, distant pairs, a healthy chick.'), text: q('**Vườn thú** ghi sổ họ hàng và **đổi con giống cho nhau** để tránh giao phối gần.', '**Zoos** keep family records and **swap animals** to avoid inbreeding.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Cân bằng Hardy–Weinberg là mốc để so. Ngoài đời không quần thể nào hoàn toàn như vậy, nên chỗ lệch cho biết điều gì đang xảy ra.', 'Hardy–Weinberg is a yardstick. No real population fits it fully, so any gap tells us what is going on.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đếm bản gene; hình vuông; đảo nhỏ.', 'Count copies; the square; a small island.') },
        keyPoints: [
          { svg: figCount, alt: q('Đếm bản.', 'Count copies.'), text: q('Tần số allele: số bản chia tổng số bản.', 'Allele frequency: its copies over all copies.') },
          { svg: figSquare, alt: q('Tự do.', 'Free.'), text: q('Kết đôi tự do: aa bằng tỉ lệ a nhân chính nó.', 'Free pairing: aa is the share of a times itself.') },
          { svg: figForce, alt: q('Đổi.', 'Change.'), text: q('Chọn lọc, đàn nhỏ, di cư, đột biến làm đổi.', 'Selection, small numbers, migration and mutation shift it.') }
        ],
        links: [
          { lesson: 'b12-mendel', note: q('Mỗi con có hai allele, giao tử nhận một.', 'Each member has two alleles; a gamete gets one.') },
          { lesson: 'b12-mutation', note: q('Đột biến là nơi allele mới sinh ra.', 'Mutation is where new alleles come from.') },
          { lesson: 'b12-human-genetics', note: q('Biết tần số trong dân thì tính được nguy cơ cho một nhà.', 'Knowing the frequency in a people helps work out one family’s risk.') }
        ]
      },
      practice: {
        questions: [
          mc('b12po-p1', 'find-error',
            q('Trong vườn, 90% số cây có hoa đỏ (trội), còn lại hoa trắng. Một bạn kết luận: “Vậy allele đỏ chiếm 90%.” Bạn nhầm ở đâu?', 'In a garden 90% of plants have red flowers (dominant) and the rest white. A classmate concludes: “So the red allele makes up 90%.” Where is the slip?'),
            [
              [q('Hoa trắng không mang allele nào', 'White flowers have no alleles'), q('Cây hoa trắng có mấy bản gene màu hoa?', 'How many copies has a white plant?')],
              [q('Cây hoa đỏ chỉ có một bản gene', 'Red plants have just one copy'), q('Mỗi cây nhận gene từ mấy phía?', 'From how many parents does a plant get genes?')],
              [q('Allele đỏ phải luôn bằng 50%', 'The red allele must always be 50%'), q('Có luật nào bắt hai allele phải bằng nhau không?', 'Is there a rule that alleles must be equal?')],
              [q('Trong hoa đỏ còn allele trắng ẩn', 'Red plants may hide a white allele'), q('Cây Aa cũng hoa đỏ mà mang một bản trắng.', 'Aa plants are red too, with one white copy.'), true]
            ],
            q('Đếm hoa là đếm kiểu hình. Muốn biết tỉ lệ allele thì phải đếm từng bản gene.', 'Counting flowers counts phenotypes. To know allele shares, you must count copies.'),
            { svg: figP1, alt: q('Ba cây hoa đỏ.', 'Three red flowers.') }),
          mc('b12po-p2', 'what-if',
            q('Năm con chim bay lạc tới đảo hoang, một con mang allele rất hiếm ở đất liền. Chúng sinh sôi thành đàn lớn. Allele ấy trên đảo sẽ thế nào?', 'Five birds are blown to an empty island. One carries an allele very rare on the mainland. They grow into a large flock. What about that allele on the island?'),
            [
              [q('Chắc chắn vẫn hiếm như ở đất liền', 'Surely as rare as on the mainland'), q('Một con trong năm con là tỉ lệ bao nhiêu?', 'What share is one bird in five?')],
              [q('Chắc chắn mất ngay sau một đời', 'Surely gone after one generation'), q('Con chim ấy có sinh con không?', 'Does that bird have young?')],
              [q('Có thể trở nên rất hay gặp', 'It may become quite common'), q('Đàn ban đầu quá nhỏ, may rủi quyết định nhiều.', 'With so few founders, chance has a big say.'), true],
              [q('Biến thành allele trội', 'It turns into a dominant one'), q('Đông lên thì cách thể hiện có đổi không?', 'Does being common change how it shows?')]
            ],
            q('Ở đảo Pingelap, sau một cơn bão thế kỉ 18 chỉ còn khoảng hai mươi người. Nay cứ một, hai chục người dân lại có một người mù màu hoàn toàn.', 'On Pingelap island a storm in the 18th century left some twenty people. Today about one in every ten to twenty islanders sees no colour at all.'),
            { svg: figP2, alt: q('Chim bay tới đảo.', 'Birds flying to an island.') }),
          mc('b12po-p3', 'explain',
            q('Ở nước ta hơn một phần mười dân số mang gene tan máu bẩm sinh, vậy mà người bệnh nặng ít hơn rất nhiều. Vì sao?', 'In Viet Nam more than one person in ten carries a gene for thalassaemia, yet far fewer are seriously ill. Why?'),
            [
              [q('Vì hầu hết gene ấy tự khỏi khi người ta tới tuổi đi học', 'Most of those genes heal by themselves at school age'), q('Gene có thay đổi theo tuổi không?', 'Do genes change with age?')],
              [q('Vì phải nhận hai bản mới bệnh, mà hai người mang ít khi gặp', 'It takes two copies, and two carriers seldom pair up'), q('Mang một bản thì gần như khoẻ.', 'With one copy people are nearly always well.'), true],
              [q('Vì người mang gene không bao giờ sinh con được', 'People who carry the gene can never have children'), q('Vậy gene ấy sang đời sau bằng cách nào?', 'Then how does the gene reach the next generation?')],
              [q('Vì bệnh này chỉ xảy ra vào những năm có dịch lớn', 'The illness comes just in years with a big epidemic'), q('Đây là bệnh do gene hay do vi khuẩn?', 'Is it caused by genes or by germs?')]
            ],
            q('Vì vậy bác sĩ khuyên xét nghiệm máu trước khi cưới. Hai người cùng mang gene vẫn có nhiều cách để có con khoẻ.', 'That is why doctors advise a blood test before marriage. Two carriers still have several ways to have healthy children.'),
            { svg: figP3, alt: q('Nhiều người và giọt máu.', 'Several people and a drop of blood.') }),
          {
            id: 'b12po-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một đồi có 200 cây: 120 cây AA, 60 cây Aa, 20 cây aa. Allele a chiếm bao nhiêu phần trăm?', 'A hill has 200 plants: 120 AA, 60 Aa and 20 aa. What per cent of the alleles are a?'),
            figure: { svg: figP4, alt: q('Ba kiểu cây.', 'Three kinds of plant.') },
            answer: 25, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 10, feedback: q('Đó là phần cây aa. Cây Aa có bản a nào không?', 'That is the share of aa plants. Do Aa plants have an a?') },
              { value: 40, feedback: q('Con đang đếm cây. Mỗi cây có mấy bản?', 'You are counting plants. How many copies has each?') }
            ],
            wrongFeedback: q('Có tất cả bao nhiêu bản gene trong 200 cây?', 'How many gene copies are there in 200 plants?'),
            hint: q('Cây Aa góp một bản a, cây aa góp hai bản.', 'An Aa plant adds one a, an aa plant adds two.'),
            explain: q('Bản a: 60 + 20 × 2 = 100. Tổng: 200 × 2 = 400. 100 : 400 = 25%.', 'Copies of a: 60 + 20 × 2 = 100. Total: 200 × 2 = 400. 100 : 400 = 25%.')
          },
          {
            id: 'b12po-p5', type: 'order', kind: 'predict',
            prompt: q('Biết tỉ lệ người bệnh do gene lặn, người ta tính ra số người mang gene thế nào? Xếp các bước.', 'Knowing how many are ill from a recessive gene, how do people work out the number of carriers? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đếm phần người bệnh, tức phần aa', 'Count the share who are ill, that is aa') },
              { text: q('Lấy căn bậc hai, ra tỉ lệ allele a', 'Take the square root: the share of allele a') },
              { text: q('Lấy 1 trừ đi, ra tỉ lệ allele A', 'Take it from 1: the share of allele A') },
              { text: q('Nhân hai tỉ lệ ấy rồi nhân 2, ra Aa', 'Multiply the two shares, then by 2: Aa') }
            ],
            wrongFeedback: q('Nhìn bằng mắt thì biết chắc kiểu gene của nhóm nào?', 'Which group’s genotype can you be sure of by looking?'),
            hint: q('Phần bệnh, căn, trừ, nhân đôi.', 'The ill, root, subtract, double.'),
            explain: q('Cách này chỉ gần đúng, vì người ta không kết đôi hoàn toàn ngẫu nhiên. Muốn chắc thì phải xét nghiệm.', 'This is just an estimate, as people do not pair up fully at random. To be sure you need tests.')
          },
          mc('b12po-p6', 'compute',
            q('Trong đàn 10 000 con vật kết đôi tự do, allele lặn a chiếm một phần mười. Chờ đợi khoảng bao nhiêu con có kiểu gene aa?', 'In a herd of 10 000 animals that pair freely, the recessive allele a makes up one tenth. About how many would you expect to be aa?'),
            [
              [q('100 con', '100 animals'), q('Một phần mười của một phần mười: 10 000 : 10 : 10 = 100.', 'A tenth of a tenth: 10 000 : 10 : 10 = 100.'), true],
              [q('1 000 con', '1 000 animals'), q('Một con aa phải nhận mấy bản a?', 'How many copies of a does an aa animal need?')],
              [q('10 con', '10 animals'), q('Con chia cho mười mấy lần rồi?', 'How many times have you divided by ten?')],
              [q('5 000 con', '5 000 animals'), q('Đề có nói tới một nửa không?', 'Does the question mention a half?')]
            ],
            q('Số con Aa thì nhiều hơn hẳn: khoảng 1 800 con. Allele lặn hiếm nằm chủ yếu trong những con trông bình thường.', 'There are far more Aa animals: about 1 800. A rare recessive allele sits mostly in animals that look normal.'),
            { svg: figP6, alt: q('Cả đàn và một cặp aa.', 'The herd and one aa pair.') })
        ]
      },
      apply: {
        intro: q('Con bò đực của làng, bao gạo, và ba mươi con chim cuối cùng.', 'The village bull, a sack of rice, and the last thirty birds.'),
        questions: [
          mc('b12po-a1', 'real-world',
            q('Cả làng dùng chung một con bò đực giống suốt mười năm, rồi cho nó phối cả với con, cháu nó. Bê sinh ra ngày càng yếu, có con dị tật. Con khuyên gì?', 'A whole village has used one bull for ten years, even with his own daughters and granddaughters. The calves are weaker and some are malformed. What do you advise?'),
            [
              [q('Đổi bò đực từ vùng khác về và ghi sổ con nào là con của ai', 'Bring in a bull from elsewhere and note who is whose calf'), q('Bò không cùng họ thì allele lặn xấu ít gặp nhau.', 'With unrelated cattle, bad recessives seldom meet.'), true],
              [q('Giữ con bò ấy, chỉ cần cho bê uống thêm nhiều thuốc bổ', 'Keep that bull and just give the calves plenty of tonics'), q('Thuốc bổ có tách được hai allele lặn đang đi cặp không?', 'Can a tonic split a pair of recessive alleles?')],
              [q('Cho bò đực nghỉ một năm, gene của nó sẽ tự tốt trở lại', 'Rest the bull for one year and his genes will recover'), q('Nghỉ ngơi có viết lại được gene không?', 'Does rest rewrite genes?')],
              [q('Bán hết bò cái đi, vì bê yếu thì chỉ có thể là do bò mẹ', 'Sell all the cows, as weak calves can just be their fault'), q('Bê nhận gene từ mấy phía?', 'From how many sides does a calf get genes?')]
            ],
            q('Nhiều nơi dùng tinh đông lạnh của nhiều bò đực khác nhau. Người gieo tinh ghi mã số để tránh trùng dòng.', 'Many places use frozen semen from many different bulls. The technician notes the code to avoid close relatives.'),
            { svg: figA1, alt: q('Bò đực và mấy con bê.', 'A bull and some calves.') }),
          mc('b12po-a2', 'connect',
            q('Bao gạo trắng lẫn vài hạt gạo đỏ. Xóc mười lần, trăm lần, số hạt đỏ vẫn vậy. Chỉ khi có người nhặt ra thì mới khác. Giống ý nào trong bài?', 'A sack of white rice has a few red grains. Shake it ten or a hundred times: the red ones are just as many. It changes when someone picks them out. Which idea here is like that?'),
            [
              [q('Tự thụ phấn thì cây Aa ít đi', 'Selfing leaves fewer Aa plants'), q('Xóc bao gạo có làm hạt nào tự ghép với chính nó không?', 'Does shaking pair a grain with itself?')],
              [q('Allele lặn nấp sau allele trội', 'A recessive hides behind a dominant'), q('Hạt đỏ có bị che mất không?', 'Are the red grains hidden?')],
              [q('Một đảo nhỏ có gene khác đất liền', 'A small island differs from the mainland'), q('Có ai xúc riêng một nhúm đi chỗ khác không?', 'Did anyone take a pinch elsewhere?')],
              [q('Kết đôi tự do không đổi vốn gene', 'Free pairing leaves the gene pool alone'), q('Xáo thì chỉ đổi chỗ, chọn lọc mới đổi tỉ lệ.', 'Shuffling moves things; selection changes shares.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hạt gạo nằm riêng lẻ, còn allele trong cơ thể đi thành từng cặp và được chép lại mỗi đời.', 'The picture breaks at one point: rice grains are single, while alleles go in pairs and are copied each generation.'),
            { svg: figA2, alt: q('Bao gạo trước và sau khi xóc.', 'A rice sack before and after shaking.') }),
          {
            id: 'b12po-a3', type: 'open', kind: 'explain',
            prompt: q('Một loài chim quý chỉ còn ba mươi con. Có người nói: “Cứ để đó, ba mươi con là dư sức đẻ lại rồi.” Con nghĩ sao?', 'Just thirty birds of a rare kind are left. Someone says: “Leave them be, thirty is plenty to breed back.” What do you think?'),
            figure: { svg: figA3, alt: q('Mấy con chim quý và một người.', 'A few rare birds and a person.') },
            points: [
              q('Ít con thì dễ kết đôi với họ hàng, bệnh lặn lộ ra.', 'With so few, relatives pair up and recessive illness shows.'),
              q('Nhiều allele đã mất, gặp dịch mới thì khó chống.', 'Many alleles are gone, so a new disease hits harder.'),
              q('Phải giữ nơi sống, ghép đôi con ở xa nhau, ghi sổ.', 'Protect the home, pair distant birds, keep records.')
            ],
            model: q('Mình nghĩ chưa đủ. Ba mươi con thì vài đời là toàn họ hàng, bệnh lặn dễ lộ ra. Nhiều gene đã mất, lỡ có dịch thì cả đàn cùng bị. Phải giữ rừng cho chúng, chống săn bắt, rồi người nuôi ghi sổ con nào con ai để ghép những con xa nhau. Có loài nhờ làm vậy mà đông lại được.', 'I do not think it is enough. With thirty, after a few generations they are all cousins, and recessive illness shows. Many genes are lost too, so one disease could hit them all. We must keep their forest, stop hunting, and have keepers record who is whose chick so distant birds are paired. Some species have come back that way.'),
            explain: q('Con gặp chim, thú hoang bị nhốt hay bị thương thì đừng tự nuôi: báo kiểm lâm để họ cứu hộ.', 'If you find a wild bird or animal caged or hurt, do not keep it: tell the forest rangers, who can rescue it.')
          }
        ],
        mission: q('Hỏi mười người quen: ai cuộn được lưỡi, ai không? Ghi tỉ lệ. Hỏi thêm mười người nữa ở chỗ khác rồi so hai con số. Nhóm nhỏ có lệch nhau nhiều không?', 'Ask ten people you know whether they can roll their tongue. Note the share. Ask ten more elsewhere and compare. Do small groups differ a lot?')
      },
      review: {
        cards: [
          { id: 'b12po-r1', front: q('Vốn gene là gì?', 'What is a gene pool?'), back: q('Mọi allele của cả quần thể.', 'Every allele in the population.') },
          { id: 'b12po-r2', front: q('Tính tần số allele thế nào?', 'How do you find an allele frequency?'), back: q('Số bản của nó chia tổng số bản.', 'Its copies divided by all copies.') },
          { id: 'b12po-r3', front: q('Tự thụ phấn làm gì với cặp Aa?', 'What does selfing do to Aa pairs?'), back: q('Giảm một nửa sau mỗi đời.', 'Halves them each generation.') },
          { id: 'b12po-r4', front: q('Khi nào tần số allele giữ nguyên?', 'When do allele frequencies stay the same?'), back: q('Đàn rất lớn, kết đôi tự do, không gì tác động.', 'A huge group, free pairing, nothing acting on it.') },
          { id: 'b12po-r5', front: q('Kể ba thứ làm đổi tần số allele.', 'Name three things that shift allele frequencies.'), back: q('Chọn lọc, đàn quá nhỏ, di cư.', 'Selection, tiny numbers, migration.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
