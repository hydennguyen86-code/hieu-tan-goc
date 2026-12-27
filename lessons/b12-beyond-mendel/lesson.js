/* Lesson: b12-beyond-mendel — Mở rộng học thuyết Mendel (Sinh học 12, Bài 9). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-beyond-mendel/trait-lab'].model, D = M.draw;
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
  var RD = '#ef4444', PK = '#f9a8d4', WH = '#ffffff', PU = '#a855f7';
  function fl(x, y, r, c) { var s = '', i, a; for (i = 0; i < 5; i += 1) { a = i * 1.2566 - 1.5708; s += '<circle cx="' + (x + r * 0.62 * Math.cos(a)).toFixed(1) + '" cy="' + (y + r * 0.62 * Math.sin(a)).toFixed(1) + '" r="' + (r * 0.5).toFixed(1) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; } return s + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.3).toFixed(1) + '" fill="#facc15"/>'; }
  function cell(x, k) { var s = dot(x, 62, 24, RD), i, a, b; for (i = 0; i < 6; i += 1) { a = (x + 33 * Math.cos(i * 1.0472)).toFixed(1); b = (62 + 33 * Math.sin(i * 1.0472)).toFixed(1); if (k === 'A' || (k === 'AB' && i % 2)) s += dot(a, b, 6, '#facc15'); if (k === 'B' || (k === 'AB' && !(i % 2))) s += tile(a - 6, b - 6, 12, 12, '#3b82f6'); } return s; }
  function bag(x, c) { return '<path d="M' + (x - 20) + ',28 H' + (x + 20) + ' V74 Q' + x + ',94 ' + (x - 20) + ',74 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + x + ',86 V106', RED, 4); }
  function bell(x) { var s = '', i, h; for (i = 0; i < 7; i += 1) { h = [14, 34, 58, 74, 58, 34, 14][i]; s += '<rect x="' + (x + i * 20) + '" y="' + (102 - h) + '" width="20" height="' + h + '" fill="#a78bfa" stroke="' + INK + '" stroke-width="2.5"/>'; } return s; }

  function OR() { return '#ea580c'; }
  function lungs2(x, y) { return '<path d="M' + (x - 3) + ',' + (y - 12) + ' Q' + (x - 22) + ',' + y + ' ' + (x - 14) + ',' + (y + 12) + ' L' + (x - 3) + ',' + (y + 8) + ' Z M' + (x + 3) + ',' + (y - 12) + ' Q' + (x + 22) + ',' + y + ' ' + (x + 14) + ',' + (y + 12) + ' L' + (x + 3) + ',' + (y + 8) + ' Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function ppl(x, h) { var t = 106 - h; return path('M' + x + ',' + (t + 16) + ' V' + (106 - h * 0.36) + ' L' + (x - 11) + ',106 M' + x + ',' + (106 - h * 0.36) + ' L' + (x + 11) + ',106 M' + (x - 14) + ',' + (t + h * 0.4) + ' H' + (x + 14), INK, 4) + dot(x, t + 9, 9, '#fcd9b6'); }
  function ear(x, k) { var t = 104 - 66 * k; return path('M' + x + ',104 V' + t + ' M' + x + ',' + (t + 14) + ' L' + (x + 12) + ',' + (t - 2) + ' M' + x + ',' + (t + 14) + ' L' + (x - 12) + ',' + (t - 2) + ' M' + x + ',' + (t + 32) + ' L' + (x + 12) + ',' + (t + 16) + ' M' + x + ',' + (t + 32) + ' L' + (x - 12) + ',' + (t + 16), '#ca8a04', 5); }

  var figHook = card(man(44, 40) + big(82, 74, 'A', INK, 30) + sep(108) + man(144, 40) + big(182, 74, 'B', INK, 30) + sep(208) + kid(240, 36, 0.95) + big(278, 74, 'O', INK, 30) + big(346, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPink = card(fl(56, 62, 26, RD) + big(104, 72, '×', INK, 30) + fl(152, 62, 26, WH) + go(196, 62, 240, 62, INK) + fl(286, 62, 26, PK) + fl(346, 62, 26, PK), 126);
  var figBoth = card(cell(62, 'A') + sep(116) + cell(170, 'B') + sep(224) + cell(278, 'AB') + big(350, 74, 'AB', INK, 32), 126);
  var figThree = card(big(56, 78, 'A', INK, 44) + sep(104) + big(154, 78, 'B', INK, 44) + sep(202) + big(250, 78, 'O', INK, 44) + sep(298) + man(348, 40), 126);

  /* learning part 2 */
  var figInter = card(dot(44, 62, 18, WH) + go(72, 62, 112, 62, INK) + dot(142, 62, 18, WH) + go(170, 62, 210, 62, INK) + dot(240, 62, 18, PU) + sep(278) + fl(334, 62, 28, PU), 126);
  var figMany = card(bell(36) + sep(200) + ppl(244, 52) + ppl(296, 68) + ppl(348, 84), 126);
  var figOne = card(big(60, 74, 'GUG', OR(), 30) + sep(110) + go(136, 50, 176, 30, INK) + go(136, 62, 176, 62, INK) + go(136, 74, 176, 94, INK) + drop(214, 30) + lungs2(214, 64) + dot(214, 98, 9, RD) + sep(256) + man(316, 40), 126);

  /* where you meet it */
  var figBag = card(bag(58, RD) + big(110, 74, 'A', INK, 32) + sep(140) + man(186, 40) + big(234, 74, 'A', INK, 32) + sep(268) + path('M296,64 L322,90 L366,36', '#16a34a', 9), 126);
  var figRice = card(ear(56, 1) + ear(96, 0.75) + ear(136, 0.9) + sep(176) + bell(214), 126);

  /* questions */
  var figC1 = card(fl(48, 62, 22, PK) + big(88, 72, '×', INK, 28) + fl(128, 62, 22, PK) + sep(164) + fl(196, 62, 17, RD) + fl(238, 62, 17, PK) + fl(280, 62, 17, WH) + big(346, 84, '?', RED, 54), 126);
  var figC2 = card(man(48, 40) + big(98, 74, 'AB', INK, 30) + sep(134) + man(178, 40) + big(220, 74, 'O', INK, 30) + sep(252) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(fl(48, 62, 22, RD) + big(88, 72, '×', INK, 28) + fl(128, 62, 22, WH) + go(162, 62, 196, 62, INK) + fl(232, 62, 22, PK) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(dot(44, 62, 18, WH) + go(72, 62, 112, 62, INK) + dot(142, 62, 18, WH) + go(170, 62, 210, 62, INK) + path('M178,40 L202,84 M202,40 L178,84', RED, 6) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(ppl(50, 52) + ppl(96, 67) + ppl(142, 69) + ppl(188, 71) + ppl(234, 86) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(big(64, 74, 'AaBb', INK, 30) + big(122, 72, '×', INK, 28) + big(182, 74, 'AaBb', INK, 30) + sep(244) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(fl(56, 62, 26, PK) + big(104, 72, '×', INK, 30) + fl(152, 62, 26, PK) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(tile(36, 24, 60, 82, '#1e293b') + big(66, 74, 'B', '#fff', 32) + sep(128) + man(178, 40) + man(228, 40) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(36, 28, 34, 34, RD) + tile(74, 28, 34, 34, WH) + tile(112, 28, 34, 34, RD) + tile(36, 66, 34, 34, WH) + tile(74, 66, 34, 34, RD) + tile(112, 66, 34, 34, WH) + sep(178) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(fl(64, 62, 28, PK) + sep(122) + cell(188, 'AB') + sep(250) + bell(256), 126);
  var figA3 = card(sun(60, 62) + sep(112) + kid(162, 36, 0.95) + kid(216, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-beyond-mendel',
    version: 1,
    minutes: 45,
    summary: q('Không phải tính trạng nào cũng trội lặn rõ ràng. Có khi ra màu ở giữa, có khi cả hai cùng hiện, có khi nhiều gene cùng góp vào.', 'Not every trait is simply dominant or recessive. Sometimes a colour in between appears, sometimes both show, sometimes many genes add up.'),
    terms: [q('trội không hoàn toàn', 'incomplete dominance'), q('đồng trội', 'codominance'), q('gene đa allele', 'multiple alleles'), q('tương tác gene', 'gene interaction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyên Sinh', verified: '2026-12-27', title: q('Sinh học 12, Bài 9: Mở rộng học thuyết Mendel', 'Grade 12 biology: beyond Mendel (Vietnamese)'), url: 'https://www.youtube.com/watch?v=cjW0vHPvXec' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Trội không hoàn toàn, đồng trội, nhiều gene (tiếng Anh)', 'Incomplete Dominance, Codominance, Polygenic Traits, and Epistasis!'), url: 'https://www.youtube.com/watch?v=YJHGfbW55l0' }
    ],
    steps: {
      hook: {
        scenario: q('Bố nhóm máu A, mẹ nhóm máu B. Em bé vừa sinh, bệnh viện ghi nhóm máu O. Cả nhà ngạc nhiên nhìn nhau.', 'Dad is blood type A and Mum type B. A baby is born and the hospital writes type O. The family look at each other in surprise.'),
        prompt: q('Chuyện này giải thích sao?', 'How can this be explained?'),
        figure: { svg: figHook, alt: q('Bố A, mẹ B, bé O.', 'Dad A, Mum B, baby O.') },
        options: [
          { text: q('Máu bé đổi theo sữa uống vào', 'The milk changed the baby’s blood') },
          { text: q('Máu A trộn máu B thì thành O', 'A mixed with B turns into O') },
          { text: q('Bố và mẹ đều giấu một chữ O', 'Both parents hide an O') }
        ],
        answer: 2,
        reveal: q('Bố nhóm A nhưng có thể mang chữ A và chữ O. Mẹ nhóm B cũng có thể mang B và O. Chữ O không gắn gì lên hồng cầu nên không ai thấy. Bé nhận O từ cả hai, vậy là nhóm O. Hai anh chị của bé có thể nhóm A, B hoặc AB.', 'Dad is type A but may carry A and O. Mum is type B and may carry B and O. The O letter adds nothing to red cells, so nobody notices it. The baby got O from both, and so is type O. Brothers and sisters could be A, B or AB.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-beyond-mendel/trait-lab',
        tasks: [
          { id: 'b12mx-t1', auto: true, text: q('Mở Bé máu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Baby’s blood type. Get 4 cases right on the first guess.') },
          { id: 'b12mx-t2', auto: true, text: q('Mở Kiểu nào đây. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which pattern. Get 4 cases right on the first guess.') },
          { id: 'b12mx-t3', auto: false, text: q('Đo chiều cao mọi người trong nhà, hoặc 10 bạn trong lớp. Xếp từ thấp tới cao. Có mấy mức khác nhau? Làm xong thì đánh dấu.', 'Measure everyone at home, or 10 classmates. Line up the heights. How many different levels are there? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai allele, nhiều cách hiện', 'Two alleles, several ways to show'), items: [
              { svg: figPink, alt: q('Đỏ lai trắng ra hồng.', 'Red by white gives pink.'), text: q('**Trội không hoàn toàn**: hoa đỏ lai hoa trắng ra hoa **hồng**, một màu ở **giữa**.', '**Incomplete dominance**: red by white gives **pink**, a colour **in between**.') },
              { svg: figBoth, alt: q('Hồng cầu có dấu A, dấu B, cả hai.', 'Red cells with mark A, mark B, and both.'), text: q('**Đồng trội**: người nhóm máu **AB** có cả dấu A lẫn dấu B trên hồng cầu.', '**Codominance**: people of type **AB** have both the A mark and the B mark on their red cells.') },
              { svg: figThree, alt: q('Ba chữ A, B, O.', 'Three letters A, B and O.'), text: q('Gene nhóm máu có **ba allele** A, B, O trong cộng đồng, nhưng mỗi người chỉ mang **hai**.', 'The blood type gene has **three alleles**, A, B and O, among people, but each person carries just **two**.') }
          ] },
          { type: 'check', question: mc('b12mx-c1', 'explain',
            q('Cho hai cây hoa mõm chó màu hồng lai nhau, được 80 cây con: 21 đỏ, 39 hồng, 20 trắng. Vì sao ra ba màu chứ không phải hai?', 'Two pink snapdragons are crossed and give 80 young: 21 red, 39 pink, 20 white. Why three colours and not two?'),
            [
              [q('Vì hoa mõm chó có tới ba bản của mỗi gene', 'Snapdragons have three copies of each gene'), q('Mỗi bên góp một bản thì cây con có mấy bản?', 'If each parent gives one, how many has the young?')],
              [q('Vì cây mang hai allele khác nhau có màu riêng', 'A plant with two different alleles has its own colour'), q('Nhìn là phân biệt được nó với cây đỏ thuần.', 'You can tell it from the pure red just by looking.'), true],
              [q('Vì ở loài này hai allele không chịu tách nhau', 'In this species the two alleles just refuse to separate'), q('Nếu không tách thì hoa trắng ở đâu ra?', 'If they did not separate, how would white appear?')],
              [q('Vì người ta đếm sót mất nhiều cây hoa đỏ', 'People missed many of the red plants when counting'), q('Trồng lại nhiều lần vẫn ra vậy thì có phải đếm sót?', 'If it comes out so every time, is it a miscount?')]
            ],
            q('Hai allele vẫn tách nhau y như Mendel nói. Chỉ có cách chúng hiện ra là khác.', 'The alleles still separate just as Mendel said. What differs is how they show.'),
            { svg: figC1, alt: q('Hồng lai hồng ra ba màu.', 'Pink by pink gives three colours.') }) },
          { type: 'chain', title: q('Nhiều gene, một tính trạng', 'Several genes, one trait'), items: [
              { svg: figInter, alt: q('Hai khâu nối nhau mới ra màu.', 'Two stages in a row give the colour.'), text: q('**Tương tác gene**: hai enzyme của hai gene làm việc **nối tiếp** thì cánh hoa mới có màu.', '**Gene interaction**: enzymes from two genes work **one after the other** to colour a petal.') },
              { svg: figMany, alt: q('Hình chuông và người cao thấp.', 'A bell shape and people of different heights.'), text: q('**Nhiều gene** cùng góp vào chiều cao, màu da, nên người ta có **rất nhiều mức** khác nhau.', '**Many genes** add up to height or skin colour, so people come in **very many levels**.') },
              { svg: figOne, alt: q('Một gene hỏng, nhiều nơi bị ảnh hưởng.', 'One faulty gene, many places affected.'), text: q('Ngược lại, **một gene** có thể ảnh hưởng **nhiều tính trạng**: gene hồng cầu hình liềm hại cả máu, phổi, khớp.', 'The other way round, **one gene** can affect **many traits**: the sickle cell gene harms blood, lungs and joints.') }
          ] },
          { type: 'check', question: mc('b12mx-c2', 'predict',
            q('Bố nhóm máu AB, mẹ nhóm máu O. Con ruột của họ có thể mang nhóm máu nào?', 'Dad is type AB and Mum is type O. Which blood types can their own children have?'),
            [
              [q('Chỉ AB, giống bố', 'Just AB, like Dad'), q('Bố góp cả hai chữ hay chỉ một chữ?', 'Does Dad give both letters or just one?')],
              [q('Chỉ O, giống mẹ', 'Just O, like Mum'), q('Bố có chữ O nào để góp không?', 'Has Dad any O to give?')],
              [q('A hoặc B, không giống ai', 'A or B, unlike either'), q('Bố góp A hoặc B, mẹ luôn góp O.', 'Dad gives A or B; Mum always gives O.'), true],
              [q('Cả bốn nhóm đều được', 'All four types'), q('Muốn có AB thì mẹ phải góp chữ gì?', 'What would Mum have to give for AB?')]
            ],
            q('Con khác nhóm máu cả bố lẫn mẹ là chuyện thường. Có vài trường hợp rất hiếm lệch quy tắc này, nên nhóm máu không đủ để kết luận về cha con.', 'A child unlike both parents is quite usual. Very rare exceptions to the rule exist, so blood type cannot settle who the parents are.'),
            { svg: figC2, alt: q('Bố AB, mẹ O.', 'Dad AB, Mum O.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figBag, alt: q('Máu A cho người nhóm A.', 'Type A blood for a type A person.'), text: q('**Truyền máu** phải hợp nhóm. Bệnh viện luôn thử lại máu của **cả hai** trước khi truyền.', '**Blood transfusions** must match. Hospitals always test the blood of **both** before giving it.') },
              { svg: figRice, alt: q('Lúa cao thấp, năng suất trải đều.', 'Rice of different heights; yields spread out.'), text: q('**Năng suất** lúa do nhiều gene nên chọn giống mất **nhiều năm**, không lai một lần là xong.', 'Rice **yield** comes from many genes, so breeding takes **many years**, not one cross.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Dấu A, B thật ra là các gốc đường gắn trên màng hồng cầu. Ngoài hệ ABO còn hệ Rh và nhiều hệ khác.', 'The A and B marks are really sugars on the red cell surface. Besides ABO there is Rh and many other systems.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Màu ở giữa, hai dấu cùng hiện, nhiều mức.', 'A colour in between, both marks, many levels.') },
        keyPoints: [
          { svg: figPink, alt: q('Ở giữa.', 'In between.'), text: q('Trội không hoàn toàn cho màu ở giữa.', 'Incomplete dominance gives a colour in between.') },
          { svg: figBoth, alt: q('Cùng hiện.', 'Both show.'), text: q('Đồng trội: cả hai allele cùng hiện ra.', 'Codominance: both alleles show.') },
          { svg: figMany, alt: q('Nhiều gene.', 'Many genes.'), text: q('Nhiều gene góp thì có nhiều mức.', 'Many genes together give many levels.') }
        ],
        links: [
          { lesson: 'b12-mendel', note: q('Allele vẫn tách nhau như Mendel nói, chỉ khác cách hiện ra.', 'Alleles still separate as Mendel said; just how they show differs.') },
          { lesson: 'b12-gene', note: q('Mỗi gene làm một enzyme, vài enzyme nối nhau tạo ra màu.', 'Each gene makes an enzyme, and several in a row make a colour.') },
          { lesson: 'b12-mutation', note: q('Một gene đột biến có thể làm đổi nhiều tính trạng cùng lúc.', 'One mutated gene can change many traits at once.') }
        ]
      },
      practice: {
        questions: [
          mc('b12mx-p1', 'find-error',
            q('Một bạn viết: “Hoa đỏ lai hoa trắng ra toàn hoa hồng. Vậy hai gene đã trộn làm một, Mendel sai rồi.” Bạn nhầm ở đâu?', 'A classmate writes: “Red by white gives all pink flowers. So the two genes have blended into one, and Mendel was wrong.” Where is the slip?'),
            [
              [q('Hoa hồng ấy là do tưới nước màu', 'The pink came from coloured water'), q('Hạt gieo ở nơi khác có ra hoa hồng không?', 'Would seeds sown elsewhere give pink?')],
              [q('Mendel chưa bao giờ trồng cây nào', 'Mendel never grew a single plant'), q('Ông đếm hàng nghìn hạt gì?', 'What did he count thousands of?')],
              [q('Hoa trắng vốn không có gene màu', 'White flowers have no colour gene'), q('Hoa trắng có nhận bản gene nào từ bố mẹ không?', 'Do white flowers get a copy from each parent?')],
              [q('Đời sau đỏ và trắng lại hiện ra', 'Red and white come back next time'), q('Nếu đã trộn làm một thì không thể tách lại.', 'If they had blended, they could not come apart.'), true]
            ],
            q('Sắc tố thì pha loãng, còn gene vẫn nguyên từng bản. Đó là hai chuyện khác nhau.', 'The pigment is diluted, but each gene copy is whole. Those are two different things.'),
            { svg: figP1, alt: q('Đỏ lai trắng ra hồng.', 'Red by white gives pink.') }),
          mc('b12mx-p2', 'what-if',
            q('Muốn hoa tím, tế bào cần enzyme A rồi enzyme B làm việc nối tiếp. Một cây làm được enzyme A nhưng gene B hỏng cả hai bản. Hoa màu gì?', 'For purple, a petal needs enzyme A and then enzyme B, working in turn. A plant makes enzyme A, but both copies of gene B are broken. What colour are its flowers?'),
            [
              [q('Tím nhạt đi một nửa', 'A half-strength purple'), q('Khâu cuối không có ai làm thì có ra chút tím nào không?', 'With nobody at the last stage, is any purple made?')],
              [q('Tím đậm hơn bình thường', 'A deeper purple than usual'), q('Thiếu một thợ thì làm được nhiều hơn à?', 'Does losing a worker get more done?')],
              [q('Trắng, vì dây chuyền đứt', 'White, as the chain is broken'), q('Chất ở giữa không màu, không ai đổi tiếp nó.', 'The middle substance is colourless and nothing changes it.'), true],
              [q('Lúc trắng, lúc tím theo ngày', 'White or purple by the day'), q('Gene hỏng có tự lành qua một đêm không?', 'Does a broken gene heal overnight?')]
            ],
            q('Vì vậy hai cây hoa trắng, mỗi cây hỏng một khâu khác nhau, lai nhau lại ra toàn hoa tím.', 'That is why two white plants, each broken at a different stage, can give all purple young when crossed.'),
            { svg: figP2, alt: q('Hai khâu, khâu sau bị hỏng.', 'Two stages, the second one broken.') }),
          mc('b12mx-p3', 'explain',
            q('Đo chiều cao cả trường: rất nhiều bạn cỡ trung bình, ít bạn rất cao hay rất thấp. Vì sao chiều cao trải đều như vậy?', 'Measure a whole school: many are of middle height, few are very tall or very short. Why does height spread out like this?'),
            [
              [q('Vì chiều cao có đúng một gene với hai allele thôi', 'Height has exactly one gene with just two alleles'), q('Một gene hai allele thì có tối đa mấy mức?', 'How many levels can one gene with two alleles give?')],
              [q('Vì nhiều gene cùng góp, mỗi gene thêm một chút', 'Many genes add up, each giving a little'), q('Gom được toàn chữ “cao” cũng khó như tung toàn mặt ngửa.', 'Getting all “tall” letters is as rare as tossing all heads.'), true],
              [q('Vì các bạn rất cao thường ngồi học ở trường khác', 'Very tall students mostly go to some other school'), q('Trường nào đo cũng ra hình như vậy thì sao?', 'What if every school gives the same shape?')],
              [q('Vì chiều cao không liên quan gì tới gene của bố mẹ', 'Height has nothing to do with the parents’ genes'), q('Bố mẹ cao thì con thường thế nào?', 'What are children of tall parents usually like?')]
            ],
            q('Ăn uống, giấc ngủ, vận động và bệnh tật cũng góp phần. Gene cho một khoảng, cách sống quyết định con đứng ở đâu trong khoảng ấy.', 'Food, sleep, exercise and illness play a part too. Genes give a range; the way you live sets where you stand in it.'),
            { svg: figP3, alt: q('Người thấp, vừa, cao.', 'Short, middle and tall people.') }),
          {
            id: 'b12mx-p4', type: 'numeric', kind: 'compute',
            prompt: q('Hoa đậu thơm chỉ tím khi có cả A lẫn B, còn lại đều trắng. Lai AaBb với AaBb, hai cặp phân li độc lập, thu 160 cây. Chờ đợi bao nhiêu cây hoa trắng?', 'Sweet peas are purple just when they have both A and B; the rest are white. AaBb is crossed with AaBb, the pairs being independent, and gives 160 plants. How many white ones do you expect?'),
            figure: { svg: figP4, alt: q('Hai cây AaBb lai nhau.', 'Two AaBb plants crossed.') },
            answer: 70, tolerance: 0, unit: q('cây', 'plants'),
            commonErrors: [
              { value: 90, feedback: q('Đó là số cây có cả A lẫn B.', 'Those are the ones with both A and B.') },
              { value: 10, feedback: q('Cây có A mà không có B thì hoa màu gì?', 'What colour is a plant with A but no B?') }
            ],
            wrongFeedback: q('Tính phần có cả A lẫn B trước.', 'Work out the share with both A and B first.'),
            hint: q('Có A là 3/4, có B là 3/4, nhân lại. Phần còn lại là trắng.', 'With A is 3/4, with B is 3/4; multiply. The rest is white.'),
            explain: q('Tím: 3/4 × 3/4 = 9/16. Trắng: 7/16. 160 × 7/16 = 70.', 'Purple: 3/4 × 3/4 = 9/16. White: 7/16. 160 × 7/16 = 70.')
          },
          {
            id: 'b12mx-p5', type: 'order', kind: 'predict',
            prompt: q('Từ gene tới cánh hoa tím phải qua nhiều khâu. Xếp theo thứ tự.', 'There are several stages from gene to purple petal. Put them in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Gene A, gene B được đọc, ra hai enzyme', 'Genes A and B are read, giving two enzymes') },
              { text: q('Enzyme A đổi chất đầu thành chất giữa', 'Enzyme A turns the first substance into a middle one') },
              { text: q('Enzyme B đổi chất giữa thành chất tím', 'Enzyme B turns the middle one into purple') },
              { text: q('Chất tím gom trong cánh hoa', 'Purple gathers in the petals') }
            ],
            wrongFeedback: q('Chưa có enzyme thì đổi chất được không?', 'Can anything be changed before there are enzymes?'),
            hint: q('Đọc gene, khâu một, khâu hai, có màu.', 'Read genes, stage one, stage two, colour.'),
            explain: q('Một tính trạng thường là đích của cả dây chuyền. Hỏng khâu nào cũng thấy ở cuối, nên nhiều gene khác nhau có thể gây cùng một bệnh.', 'A trait is often the end of a whole chain. A fault at any stage shows at the end, so different genes can cause the same illness.')
          },
          mc('b12mx-p6', 'compute',
            q('Hoa mõm chó hồng lai hồng cho tỉ lệ 1 đỏ : 2 hồng : 1 trắng. Gieo 200 hạt, chờ đợi khoảng bao nhiêu cây hoa hồng?', 'Pink by pink snapdragons give 1 red : 2 pink : 1 white. Of 200 seeds, about how many pink plants do you expect?'),
            [
              [q('100 cây', '100 plants'), q('Hồng chiếm 2 trong 4 phần.', 'Pink is 2 parts out of 4.'), true],
              [q('50 cây', '50 plants'), q('Đó là số cây đỏ. Hồng có mấy phần?', 'That is the red. How many parts are pink?')],
              [q('150 cây', '150 plants'), q('Con có gộp thêm màu nào vào không?', 'Did you add another colour in?')],
              [q('200 cây', '200 plants'), q('Đời con có mấy màu?', 'How many colours do the young have?')]
            ],
            q('Người bán hoa muốn cả luống toàn màu hồng thì phải lai đỏ thuần với trắng thuần, chứ không lấy hạt từ cây hồng.', 'A grower who wants a bed of all pink must cross pure red with pure white, not save seed from pink plants.'),
            { svg: figP6, alt: q('Hồng lai hồng.', 'Pink by pink.') })
        ]
      },
      apply: {
        intro: q('Bài đăng về nhóm máu, sàn gạch hai màu, và lời trêu giờ ra chơi.', 'A post about blood types, a two-coloured floor, and teasing at break.'),
        questions: [
          mc('b12mx-a1', 'real-world',
            q('Trên mạng có bài: “Nhóm máu B lười và ích kỉ.” Nhóm con định không cho một bạn máu B vào làm chung dự án. Con làm gì?', 'A post says: “Type B people are lazy and selfish.” Your group wants to leave a type B classmate out of the project. What do you do?'),
            [
              [q('Cứ mời bạn vào, nói rằng nhóm máu không quyết định tính nết', 'Invite them and say that blood type does not set character'), q('Nhóm máu chỉ là dấu trên hồng cầu.', 'Blood type is just a mark on red cells.'), true],
              [q('Hỏi nhóm máu cả lớp trước rồi chỉ chọn các bạn nhóm máu A', 'Ask the class for their blood types and choose just type A'), q('Nhóm máu có cho con biết ai làm việc chăm không?', 'Does blood type tell you who works hard?')],
              [q('Cho bạn vào nhưng nhắc cả nhóm canh chừng bạn ấy cho kĩ', 'Let them in but tell the group to keep a close watch on them'), q('Con sẽ thấy sao nếu bị canh chừng vì nhóm máu?', 'How would you feel being watched for your blood type?')],
              [q('Chia sẻ bài ấy cho cả lớp đọc để ai cũng biết mà đề phòng', 'Share the post with the class so that everyone can beware'), q('Bài ấy có dẫn nghiên cứu nào không?', 'Does the post point to any study?')]
            ],
            q('Các nghiên cứu lớn không thấy nhóm máu liên quan tới tính cách. Nhóm máu có ích khi truyền máu.', 'Large studies find no link between blood type and personality. Blood type matters when blood is given.'),
            { svg: figA1, alt: q('Bài đăng về nhóm máu và hai bạn.', 'A post about blood type and two friends.') }),
          mc('b12mx-a2', 'connect',
            q('Hai bạn lát sàn: một bạn đặt gạch đỏ, một bạn đặt gạch trắng. Nhìn sàn thấy rõ cả ô đỏ lẫn ô trắng. Giống ý nào trong bài?', 'Two friends tile a floor: one lays red tiles, the other white. You can clearly see both red and white squares. Which idea here is like that?'),
            [
              [q('Hoa đỏ lai trắng ra hồng', 'Red by white gives pink'), q('Trên sàn có viên gạch nào màu hồng không?', 'Is any tile on the floor pink?')],
              [q('Chiều cao do nhiều gene góp', 'Many genes add up to give height'), q('Ở đây có nhiều bạn cùng góp, hay chỉ hai?', 'Are there many helpers here, or two?')],
              [q('Thiếu một enzyme thì trắng', 'A missing enzyme gives white'), q('Có bạn nào bỏ việc trong ví dụ không?', 'Did either friend stop working?')],
              [q('Máu AB có cả dấu A và dấu B', 'AB blood has both A and B marks'), q('Hai bên cùng hiện, không pha, không che.', 'Both show, with no mixing and no hiding.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hai bạn chia nhau từng ô, còn ở máu AB mỗi hồng cầu đều có đủ cả hai loại dấu.', 'The picture breaks at one point: the friends share out the squares, while in AB blood every red cell carries both kinds of mark.'),
            { svg: figA2, alt: q('Sàn gạch đỏ và trắng.', 'A floor of red and white tiles.') }),
          {
            id: 'b12mx-a3', type: 'open', kind: 'explain',
            prompt: q('Giờ ra chơi, có bạn trêu một em lớp dưới: “Da đen thui!” Em cúi mặt. Con biết gì về màu da và con nói gì?', 'At break someone teases a younger child: “Your skin is so dark!” The child looks down. What do you know about skin colour, and what do you say?'),
            figure: { svg: figA3, alt: q('Mặt trời và hai bạn nhỏ.', 'The sun and two children.') },
            points: [
              q('Màu da do rất nhiều gene cùng góp.', 'Skin colour comes from a great many genes.'),
              q('Da đậm có nhiều melanin, che nắng tốt hơn.', 'Darker skin has more melanin and shields better from sun.'),
              q('Không màu da nào hơn; con đứng về phía em.', 'No skin colour is better, and I stand by the child.')
            ],
            model: q('Đừng trêu em như vậy. Màu da là do cả trăm gene góp lại, thêm nắng nữa, nên ai cũng có một màu riêng. Da em có nhiều melanin, chất che nắng rất giỏi. Không có màu nào đẹp hơn màu nào. Em ơi, ra chơi với anh chị nhé! Bạn xin lỗi em đi.', 'Do not tease like that. Skin colour comes from a hundred or more genes, plus the sun, so everyone has their own shade. This skin has plenty of melanin, a very good sun shield. No shade is nicer than another. Come and play with us! And you, please say sorry.'),
            explain: q('Da nào cũng cần tránh nắng gắt. Kem “làm trắng cấp tốc” có thể chứa thuỷ ngân hoặc corticoid, rất hại, không nên dùng.', 'All skin needs shelter from strong sun. “Fast whitening” creams may contain mercury or steroids, which do real harm, so do not use them.')
          }
        ],
        mission: q('Hỏi nhóm máu của bố mẹ nếu nhà có ghi trong sổ khám bệnh. Viết ra: con của họ có thể nhóm máu nào? So với con. Không biết thì thôi, đừng tự chích máu.', 'If it is written in the family health records, ask for your parents’ blood types. Which types could their children have? Compare with yours. If not known, leave it; never prick yourself for blood.')
      },
      review: {
        cards: [
          { id: 'b12mx-r1', front: q('Trội không hoàn toàn là gì?', 'What is incomplete dominance?'), back: q('Cây mang hai allele khác nhau có dạng ở giữa.', 'A plant with two different alleles looks in between.') },
          { id: 'b12mx-r2', front: q('Đồng trội là gì?', 'What is codominance?'), back: q('Cả hai allele cùng hiện, như máu AB.', 'Both alleles show, as in type AB blood.') },
          { id: 'b12mx-r3', front: q('Gene nhóm máu có mấy allele chính?', 'How many main alleles has the blood type gene?'), back: q('Ba: A, B và O.', 'Three: A, B and O.') },
          { id: 'b12mx-r4', front: q('Tương tác gene là gì?', 'What is gene interaction?'), back: q('Sản phẩm của nhiều gene cùng tạo một tính trạng.', 'Products of several genes together make one trait.') },
          { id: 'b12mx-r5', front: q('Vì sao chiều cao có nhiều mức?', 'Why does height have many levels?'), back: q('Nhiều gene góp, thêm ảnh hưởng của môi trường.', 'Many genes add up, and surroundings matter too.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
