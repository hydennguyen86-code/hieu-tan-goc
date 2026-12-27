/* Lesson: c12-corrosion — Hợp kim và sự ăn mòn kim loại (Hoá học 12, Chương 6, Bài 21 và 22). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-corrosion/rust-lab'].model, D = M.draw;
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
  function rod(x, y, c, h) { return tile(x - 8, y, 16, h || 62, c); }
  function ship(x) { return path('M' + x + ',56 H' + (x + 110) + ' L' + (x + 92) + ',92 H' + (x + 16) + ' Z', INK, 4) + tile(x + 34, 32, 40, 22, '#e2e8f0'); }
  function spots(x, y) { return dot(x, y, 6, '#b45309') + dot(x + 18, y + 8, 5, '#b45309') + dot(x + 34, y - 2, 6, '#b45309'); }
  function atoms(x, y, odd) { var s = '', i, j; for (j = 0; j < 3; j += 1) for (i = 0; i < 4; i += 1) s += dot(x + i * 28, y + j * 28, (odd && (i + j * 2) % 5 === 1) ? 7 : 11, (odd && (i + j * 2) % 5 === 1) ? '#334155' : '#cbd5e1'); return s; }

  var figHook = card(ship(36) + tile(62, 72, 16, 12, '#fde047') + tile(100, 72, 16, 12, '#fde047') + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figDry = card(tile(30, 48, 70, 40, '#94a3b8') + fire(65, 40, 1) + sep(130) + big(180, 74, 'O₂', RED, 32) + go(212, 62, 252, 62, INK) + big(316, 74, 'Fe₃O₄', INK, 30), 126);
  var figCell = card('<rect x="24" y="24" width="166" height="80" rx="10" fill="#bae6fd"/>' + tile(44, 46, 60, 40, '#94a3b8') + tile(104, 46, 60, 40, '#f59e0b') + big(74, 75, 'Fe', INK, 24) + big(134, 75, 'Cu', INK, 24) + sep(212) + path('M240,50 H340 M328,40 L340,50 L328,60', RED, 5) + big(290, 98, 'e⁻', RED, 30), 126);
  var figNeed = card(tile(28, 44, 36, 40, '#94a3b8') + tile(64, 44, 36, 40, '#f59e0b') + sep(130) + path('M160,50 H220 M160,76 H220', INK, 5) + sep(250) + drop(290, 62) + big(338, 74, 'O₂', RED, 30), 126);

  /* learning part 2 */
  var figCover = card(tile(30, 40, 80, 50, '#94a3b8') + path('M22,32 H118 V98 H22 Z', '#2563eb', 6) + sep(146) + drop(186, 62) + path('M212,40 L250,84 M250,40 L212,84', RED, 6) + sep(280) + big(334, 74, 'Fe', INK, 34), 126);
  var figGiveUp = card(ship(26) + tile(70, 72, 20, 14, '#fde047') + sep(160) + big(204, 74, 'Zn', INK, 34) + go(238, 62, 284, 62, RED) + big(332, 74, 'Fe', INK, 34), 126);
  var figInox = card(big(72, 73, 'Fe + Cr', INK, 25) + go(136, 62, 180, 62, INK) + tile(206, 42, 90, 42, '#e2e8f0') + drop(330, 62), 126);

  /* where you meet it */
  var figHard = card(atoms(46, 34, 0) + sep(166) + atoms(202, 34, 1) + sep(320) + path('M340,64 L354,78 L380,46', '#16a34a', 6), 126);
  var figKinds = card(pot(66, 74, '#475569') + sep(124) + path('M146,72 L226,46 V58 L160,84 Z', INK, 3) + sep(250) + dot(304, 62, 28, '#eab308') + dot(304, 62, 10, '#fef9c3'), 126);

  /* questions */
  var figC1 = card(tile(40, 28, 26, 76, '#64748b') + tile(66, 28, 14, 76, '#34d399') + sep(110) + drop(148, 62) + path('M176,76 Q192,60 208,76 Q224,92 240,76', '#0284c7', 5) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(tile(34, 60, 170, 36, '#94a3b8') + tile(34, 46, 74, 14, '#e2e8f0') + tile(130, 46, 74, 14, '#e2e8f0') + drop(119, 30) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(tile(44, 26, 60, 78, '#fff') + tile(44, 46, 60, 58, '#bae6fd') + tile(44, 38, 60, 14, '#facc15') + rod(74, 62, '#94a3b8', 36) + sep(134) + big(184, 74, 'Fe', INK, 34) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(tile(34, 60, 170, 14, '#e2e8f0') + tile(108, 36, 22, 60, '#c2410c') + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(atoms(46, 34, 0) + sep(160) + big(214, 74, 'Fe', INK, 36) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(dot(70, 62, 34, '#facc15') + dot(70, 62, 20, '#f8fafc') + sep(136) + big(200, 74, '18K', INK, 38) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ship(30) + sep(168) + tile(188, 36, 78, 52, '#e2e8f0') + big(227, 71, 'Zn', INK, 24) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(path('M60,30 V96 M46,30 H74', '#92400e', 8) + sep(110) + kid(166, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(34, 46, 80, 32, '#fff') + path('M34,62 H56 L66,52 L82,72 L92,62 H114', '#64748b', 4) + sep(142) + tile(166, 34, 76, 50, '#1e293b') + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(tile(36, 24, 60, 80, '#2563eb') + spots(50, 60) + sep(122) + path('M146,76 Q162,60 178,76 Q194,92 210,76 Q226,60 242,76', '#0284c7', 5) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ship(24) + tile(68, 72, 20, 14, '#fde047') + sep(156) + tile(180, 44, 70, 36, '#94a3b8') + path('M172,36 H258 V88 H172 Z', '#2563eb', 6) + sep(280) + big(338, 74, 'Cr', INK, 34), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-corrosion',
    version: 1,
    minutes: 45,
    summary: q('Kim loại gặp nước và oxygen thì dễ mòn. Hiểu vì sao nó mòn, ta biết cách giữ: phủ kín, cho kim loại khác mòn thay, hoặc pha hợp kim.', 'Metals wear away in water and oxygen. Know why, and you know how to protect them: cover them, let another metal wear instead, or make an alloy.'),
    terms: [q('ăn mòn kim loại', 'corrosion'), q('ăn mòn điện hoá', 'electrochemical corrosion'), q('hợp kim', 'alloy'), q('thép không gỉ', 'stainless steel')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 22: Sự ăn mòn kim loại', 'Grade 12 chemistry: corrosion of metals (Vietnamese)'), url: 'https://www.youtube.com/watch?v=a0p1rzZYwoY' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-12-27', title: q('Ăn mòn là gì và cách ngăn lại (tiếng Anh)', 'What is Corrosion and How to Stop it'), url: 'https://www.youtube.com/watch?v=q0CAfXV-YdY' }
    ],
    steps: {
      hook: {
        scenario: q('Dưới vỏ những con tàu thép, người ta gắn nhiều miếng kẽm sáng bóng. Vài năm sau, miếng kẽm rỗ nát như bị gặm. Thợ gỡ ra, gắn miếng mới, và rất hài lòng.', 'Under steel ships, workers fix shiny plates of zinc. Some years later the plates are pitted as if chewed. The workers take them off, fit new ones, and are quite pleased.'),
        prompt: q('Gắn kẽm vào đó để làm gì?', 'What is the zinc for?'),
        figure: { svg: figHook, alt: q('Con tàu có gắn hai miếng kim loại.', 'A ship with two metal plates.') },
        options: [
          { text: q('Cho tàu nặng thêm, đỡ lắc', 'To make the ship heavy and steady') },
          { text: q('Để kẽm mòn thay cho vỏ tàu', 'To wear away in place of the hull') },
          { text: q('Để đuổi hà và cá mập', 'To scare off barnacles and sharks') }
        ],
        answer: 2,
        reveal: q('Thép, kẽm và nước biển hợp thành một viên pin khổng lồ. Kẽm có thế thấp hơn nên làm cực âm, nhường electron và tan dần. Chừng nào còn kẽm thì thép còn được giữ. Miếng kẽm rỗ nát nghĩa là nó đã làm xong việc. Thay kẽm rẻ hơn thay vỏ tàu rất nhiều.', 'Steel, zinc and sea water make one giant battery. Zinc has the lower potential, so it is the minus pole: it gives electrons and slowly dissolves. While zinc remains, the steel is safe. A pitted plate means it has done its job, and new zinc costs far less than a new hull.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-corrosion/rust-lab',
        tasks: [
          { id: 'c12co-t1', auto: true, text: q('Mở Ai mòn trước. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who wears first. Get 4 cases right on the first guess.') },
          { id: 'c12co-t2', auto: true, text: q('Mở Chọn cách giữ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pick a guard. Get 4 cases right on the first guess.') },
          { id: 'c12co-t3', auto: false, text: q('Đi quanh nhà tìm ba chỗ gỉ. Chỗ ấy có hay ướt không? Có hai kim loại khác nhau chạm nhau không? Làm xong thì đánh dấu.', 'Walk round your home and find three rusty spots. Are they often wet? Do two different metals touch there? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Kim loại mòn ra sao', 'How metals wear away'), items: [
              { svg: figDry, alt: q('Sắt nóng gặp oxygen.', 'Hot iron meeting oxygen.'), text: q('**Ăn mòn hoá học**: kim loại phản ứng thẳng với chất chung quanh. Thanh ghi lò, ống xả nóng mòn kiểu này.', '**Chemical corrosion**: a metal reacts straight with what is around it, as in furnace bars and hot exhaust pipes.') },
              { svg: figCell, alt: q('Sắt và đồng chạm nhau trong nước.', 'Iron and copper touching in water.'), text: q('**Ăn mòn điện hoá**: hai kim loại thành một viên **pin nhỏ**. Kim loại có thế **thấp hơn** bị mòn.', '**Electrochemical corrosion**: two metals make a tiny **cell**. The one with the **lower** potential wears away.') },
              { svg: figNeed, alt: q('Hai chất khác nhau, chạm nhau, trong nước.', 'Two materials, touching, in water.'), text: q('Cần đủ ba điều: hai điện cực **khác nhau**, **chạm nhau**, và cùng nằm trong **dung dịch điện li**.', 'It needs three things: two **different** electrodes, in **contact**, both in an **electrolyte solution**.') }
          ] },
          { type: 'check', question: mc('c12co-c1', 'explain',
            q('Tượng Nữ thần Tự do có vỏ đồng, đỡ bằng khung sắt, đứng giữa cảng biển. Sau gần 100 năm, khung sắt gỉ rất nặng, vỏ đồng vẫn tốt. Vì sao?', 'The Statue of Liberty has a copper skin on an iron frame and stands in a sea harbour. After nearly 100 years the frame was badly rusted, the skin fine. Why?'),
            [
              [q('Vì vỏ đồng nặng quá, ép khung sắt vỡ vụn ra', 'The copper is so heavy that it crushed the iron'), q('Bị ép thì sắt cong đi hay hoá thành gỉ?', 'Does squeezing bend iron or turn it to rust?')],
              [q('Vì sắt chạm đồng trong hơi mặn, sắt nhường electron', 'Iron touches copper in salty damp and loses electrons'), q('Sắt có thế thấp hơn nên thành cực âm.', 'Iron has the lower potential, so it is the minus pole.'), true],
              [q('Vì đồng không bao giờ phản ứng với thứ gì cả', 'Copper never reacts with anything at all'), q('Màu xanh trên tượng từ đâu mà có?', 'Where does the statue’s green colour come from?')],
              [q('Vì khung sắt nằm bên trong nên nóng hơn vỏ đồng', 'The frame is inside, so it is hotter than the skin'), q('Nóng hơn mà thật khô thì có gỉ nhanh không?', 'If hotter but very dry, would it rust fast?')]
            ],
            q('Người xưa có lót lớp cách điện giữa hai kim loại, nhưng lớp ấy mục dần. Đợt sửa những năm 1980 đã thay khung bằng thép không gỉ.', 'The builders put insulation between the two metals, but it rotted away. Repairs in the 1980s replaced the bars with stainless steel.'),
            { svg: figC1, alt: q('Khung sắt, vỏ đồng và hơi biển.', 'Iron frame, copper skin and sea air.') }) },
          { type: 'chain', title: q('Ba cách giữ kim loại', 'Three ways to protect metal'), items: [
              { svg: figCover, alt: q('Lớp phủ chặn nước.', 'A coat keeping water out.'), text: q('**Phủ bề mặt**: sơn, dầu mỡ, men, mạ. Lớp phủ kín thì nước và oxygen không chạm tới sắt.', '**Cover the surface**: paint, grease, enamel, plating. If it is sealed, water and oxygen cannot reach the iron.') },
              { svg: figGiveUp, alt: q('Kẽm đưa electron cho sắt.', 'Zinc handing electrons to iron.'), text: q('**Phương pháp điện hoá**: nối với kim loại **hoạt động hơn** như Zn, Mg để nó mòn thay.', '**Electrochemical protection**: join a **more active** metal such as Zn or Mg, and it wears instead.') },
              { svg: figInox, alt: q('Sắt thêm chromium.', 'Iron with chromium added.'), text: q('**Thép không gỉ (inox)**: sắt pha hơn 10% **chromium**, tự có lớp oxide mỏng, xước rồi lành lại.', '**Stainless steel**: iron with over 10% **chromium** grows a thin oxide skin that heals when scratched.') }
          ] },
          { type: 'check', question: mc('c12co-c2', 'predict',
            q('Tôn lợp nhà là thép phủ kẽm. Một vết xước sâu làm lộ thép ra, mưa rơi vào. Vài tháng đầu, chỗ xước sẽ thế nào?', 'Roofing sheet is steel coated with zinc. A deep scratch bares the steel and rain gets in. What happens there in the first months?'),
            [
              [q('Thép gỉ thủng ngay vì đã mất lớp phủ', 'The steel rusts through at once, its coat gone'), q('Quanh vết xước còn kim loại nào nằm sát thép?', 'Which metal still lies next to the steel?')],
              [q('Cả hai không mòn vì nước mưa rất sạch', 'Neither wears, as rain water is very clean'), q('Nước mưa có hoà tan khí nào trong không khí không?', 'Does rain dissolve any gas from the air?')],
              [q('Kẽm bên cạnh mòn, thép vẫn còn nguyên', 'Zinc beside it wears; the steel stays whole'), q('Kẽm nhường electron thay cho thép.', 'Zinc gives electrons in place of the steel.'), true],
              [q('Kẽm tự mọc dài ra lấp kín vết xước', 'Zinc grows across and seals the scratch'), q('Kim loại có tự lớn lên như da không?', 'Does metal grow back like skin?')]
            ],
            q('Hộp thiếc thì ngược lại: thiếc cao hơn sắt, chỉ cần một vết xước là sắt bên dưới gỉ rất nhanh.', 'A tin can is the opposite: tin is higher than iron, so one scratch and the iron below rusts fast.'),
            { svg: figC2, alt: q('Tấm tôn có vết xước.', 'A zinc-coated sheet with a scratch.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figHard, alt: q('Mạng đều và mạng có nguyên tử lạ.', 'A regular lattice and one with odd atoms.'), text: q('**Hợp kim** là kim loại trộn thêm nguyên tố khác. Nó thường **cứng hơn** nhưng dẫn điện **kém hơn** kim loại gốc.', 'An **alloy** is a metal mixed with other elements. It is mostly **harder** but conducts **less well** than the base metal.') },
              { svg: figKinds, alt: q('Nồi gang, cánh máy bay, kèn đồng thau.', 'A cast iron pot, a plane wing, brass.'), text: q('**Gang** đúc nồi, **thép** làm cầu, **duralumin** nhẹ làm máy bay, **đồng thau** làm kèn, vòi nước.', '**Cast iron** for pots, **steel** for bridges, light **duralumin** for planes, **brass** for trumpets and taps.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi mỗi chỗ gỉ là một viên pin hai kim loại. Sắt đứng một mình vẫn gỉ, vì trong nó có hạt carbon làm cực kia.', 'This lesson treats each rust spot as a cell of two metals. Iron alone rusts too, as carbon specks in it act as the other pole.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tàu gắn kẽm, lớp phủ, và chromium.', 'A ship with zinc, a coating, and chromium.') },
        keyPoints: [
          { svg: figCell, alt: q('Pin nhỏ.', 'A tiny cell.'), text: q('Hai kim loại chạm nhau trong nước: thế thấp hơn thì mòn.', 'Two metals touching in water: the lower one wears.') },
          { svg: figGiveUp, alt: q('Mòn thay.', 'Wearing instead.'), text: q('Gắn kẽm hoặc magnesium để chúng mòn thay cho sắt.', 'Attach zinc or magnesium to wear in place of iron.') },
          { svg: figHard, alt: q('Hợp kim.', 'An alloy.'), text: q('Nguyên tử lạ chen vào làm hợp kim cứng hơn.', 'Odd atoms wedge in and make an alloy harder.') }
        ],
        links: [
          { lesson: 'c12-metals', note: q('Các lớp ion trượt được nên kim loại nguyên chất mềm.', 'Ion layers slide, so pure metals are soft.') },
          { lesson: 'c12-battery', note: q('Kim loại có thế thấp hơn làm cực âm và mòn dần.', 'The metal with the lower potential is the minus pole and wears.') }
        ]
      },
      practice: {
        questions: [
          mc('c12co-p1', 'find-error',
            q('Một bạn viết: “Chỉ cần chạm nước là sắt gỉ. Ngâm đinh trong nước đã đun sôi, đổ lớp dầu đậy kín bên trên thì vẫn gỉ như thường.” Bạn quên gì?', 'A classmate writes: “Water alone rusts iron. A nail in boiled water sealed under oil still rusts as usual.” What did they forget?'),
            [
              [q('Nước sôi làm đinh cứng hơn', 'Boiled water makes nails harder'), q('Độ cứng có ngăn được phản ứng không?', 'Does hardness stop a reaction?')],
              [q('Dầu hoà tan hết đinh sắt', 'Oil dissolves the iron nail'), q('Bôi dầu vào xích xe thì xích có tan không?', 'Does an oiled chain dissolve?')],
              [q('Đinh sắt nhẹ quá nên không chìm được', 'Iron nails are too light to sink in water'), q('Thả đinh vào ly nước thì sao?', 'What does a nail do in a glass of water?')],
              [q('Gỉ còn cần oxygen hoà trong nước', 'Rust also needs oxygen in the water'), q('Đun sôi đuổi khí ra, lớp dầu chặn khí vào lại.', 'Boiling drives the gas out and the oil keeps it out.'), true]
            ],
            q('Xác tàu nằm sâu ở vùng biển thiếu oxygen có thể còn gần như nguyên vẹn sau hàng trăm năm.', 'Wrecks in deep water poor in oxygen can stay almost whole for hundreds of years.'),
            { svg: figP1, alt: q('Đinh trong nước đậy lớp dầu.', 'A nail in water under oil.') }),
          mc('c12co-p2', 'what-if',
            q('Thợ lợp mái tôn mạ kẽm hết đinh, dùng tạm đinh đồng. Sau vài mùa mưa, chỗ quanh đinh sẽ ra sao?', 'A roofer runs out of nails for a zinc-coated roof and uses copper ones. After some rainy seasons, what happens around the nails?'),
            [
              [q('Đinh đồng mòn hết trước', 'The copper nails go first'), q('Đồng cao hơn hay thấp hơn kẽm trên thang?', 'Is copper above or below zinc on the ladder?')],
              [q('Mái bền hơn trước nhiều', 'The roof lasts far longer'), q('Hai kim loại chạm nhau trong mưa thì thành gì?', 'Two metals touching in rain form what?')],
              [q('Tôn quanh đinh thủng nhanh', 'Holes soon form there'), q('Kẽm rồi thép nhường electron cho phía đồng.', 'Zinc, then steel, gives electrons to the copper side.'), true],
              [q('Không có gì khác trước', 'Nothing is different'), q('Kẽm chạm kẽm và kẽm chạm đồng có như nhau không?', 'Is zinc on zinc the same as zinc on copper?')]
            ],
            q('Vì vậy thợ giỏi dùng đinh, ốc cùng loại với tấm lợp, hoặc lót vòng cao su ở giữa.', 'So good roofers match nails and screws to the sheet, or put a rubber washer between.'),
            { svg: figP2, alt: q('Đinh đồng trên tấm tôn.', 'A copper nail in a roofing sheet.') }),
          mc('c12co-p3', 'explain',
            q('Sắt nguyên chất khá mềm. Thêm chưa tới 2% carbon thì thành thép, cứng hơn hẳn. Vì sao một chút carbon lại đổi được nhiều vậy?', 'Pure iron is rather soft. Add under 2% carbon and you get steel, far harder. Why does so little carbon change so much?'),
            [
              [q('Vì carbon là kim cương nên làm cho sắt cứng', 'Carbon is diamond, which makes the iron hard'), q('Than chì cũng là carbon. Nó cứng hay mềm?', 'Graphite is carbon too. Is it hard or soft?')],
              [q('Vì nguyên tử nhỏ chen vào, các lớp khó trượt', 'Small atoms wedge in, so layers slide less'), q('Lớp khó trượt thì khó bẻ cong.', 'If layers cannot slide, it is hard to bend.'), true],
              [q('Vì carbon hút hết nước nằm ở bên trong sắt ra', 'Carbon soaks up all the water inside the iron'), q('Trong khối sắt đặc có nước không?', 'Is there water inside solid iron?')],
              [q('Vì carbon dán các hạt sắt lại giống như keo dán', 'Carbon glues grains of iron together like paste'), q('Trong sắt nguyên chất, thứ gì đã giữ các ion rồi?', 'In pure iron, what already holds the ions?')]
            ],
            q('Vàng, bạc, nhôm nguyên chất cũng mềm. Vì vậy đồ dùng hằng ngày hầu hết làm từ hợp kim.', 'Pure gold, silver and aluminium are soft too. So nearly all everyday items are alloys.'),
            { svg: figP3, alt: q('Mạng nguyên tử sắt.', 'A lattice of iron atoms.') }),
          {
            id: 'c12co-p4', type: 'numeric', kind: 'compute',
            prompt: q('Vàng 18K có 18 phần vàng trong 24 phần khối lượng, còn lại là bạc và đồng cho cứng. Chiếc nhẫn 18K nặng 6 g chứa bao nhiêu gam vàng?', '18K gold is 18 parts gold in 24 by mass; the rest is silver and copper for hardness. How many grams of gold are in a 6 g ring of 18K gold?'),
            figure: { svg: figP4, alt: q('Chiếc nhẫn vàng 18K.', 'An 18K gold ring.') },
            answer: 4.5, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 1.5, feedback: q('Đó là phần bạc và đồng. Đề hỏi phần nào?', 'That is the silver and copper. Which part is asked for?') },
              { value: 8, feedback: q('Vàng trong nhẫn có thể nặng hơn cả chiếc nhẫn không?', 'Can the gold weigh more than the whole ring?') }
            ],
            wrongFeedback: q('18 phần trong 24 phần là mấy phần tư?', '18 parts in 24 is how many quarters?'),
            hint: q('Lấy phân số ấy nhân với khối lượng nhẫn.', 'Multiply that fraction by the ring’s mass.'),
            explain: q('18/24 = 3/4. Lấy 6 × 3/4 = 4,5 g vàng.', '18/24 = 3/4. Then 6 × 3/4 = 4.5 g of gold.')
          },
          {
            id: 'c12co-p5', type: 'order', kind: 'predict',
            prompt: q('Cổng sắt nhà con gỉ lốm đốm. Xếp các bước sơn lại cho bền.', 'Your iron gate has rust spots. Put the repainting steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chà bong hết gỉ và sơn cũ', 'Scrape off all rust and old paint') },
              { text: q('Lau sạch bụi dầu, để thật khô', 'Wipe off dust and grease; let it dry fully') },
              { text: q('Quét một lớp sơn lót chống gỉ', 'Brush on a coat of anti-rust primer') },
              { text: q('Lót khô rồi thì phủ hai lớp sơn màu', 'When that is dry, add two coats of colour') }
            ],
            wrongFeedback: q('Sơn lên trên gỉ thì lớp sơn bám vào thứ gì?', 'If you paint over rust, what is the paint holding on to?'),
            hint: q('Chà, lau khô, lót, phủ màu.', 'Scrape, dry, prime, colour.'),
            explain: q('Gỉ xốp và giữ nước. Để sót lại thì nó ăn tiếp dưới lớp sơn. Khi chà nên đeo khẩu trang và kính.', 'Rust is spongy and holds water. Leave some and it keeps eating under the paint. Wear a mask and goggles when scraping.')
          },
          mc('c12co-p6', 'compute',
            q('Một tàu cá gắn 8 tấm kẽm, mỗi tấm 5 kg. Mỗi năm mất tổng cộng 2,6 kg kẽm. Khi đã dùng hết 65% lượng kẽm thì phải thay. Bao lâu thay một lần?', 'A fishing boat carries 8 zinc plates of 5 kg each. It loses 2.6 kg of zinc a year in all. Plates are replaced once 65% is used. How long do they last?'),
            [
              [q('10 năm', '10 years'), q('40 × 65% = 26 kg, rồi 26 : 2,6.', '40 × 65% = 26 kg, then 26 : 2.6.'), true],
              [q('15 năm', '15 years'), q('Con dùng tới hết sạch kẽm chưa? Đề dặn thay lúc nào?', 'Did you use up all the zinc? When must it be replaced?')],
              [q('26 năm', '26 years'), q('Đó là số kg được dùng. Còn chia cho lượng mất mỗi năm?', 'That is the kg used. What about dividing by the yearly loss?')],
              [q('14 năm', '14 years'), q('Đó là số kg còn lại sau khi thay, phải không?', 'Is that the number of kg left over?')]
            ],
            q('Chờ kẽm mòn hết mới thay thì vỏ tàu đã bắt đầu gỉ. Trên thực tế, nhiều tàu thay sớm hơn mỗi lần lên đà.', 'Wait until the zinc is gone and the hull has begun to rust. In practice many boats change it sooner, each time they are hauled out.'),
            { svg: figP6, alt: q('Con tàu và tấm kẽm.', 'A boat and a zinc plate.') })
        ]
      },
      apply: {
        intro: q('Cây đinh gỉ trong vườn, cái cầu chì, và cánh cửa gần biển.', 'A rusty nail in the garden, a fuse, and a door by the sea.'),
        questions: [
          mc('c12co-a1', 'real-world',
            q('Đi chân đất ngoài vườn, em con giẫm phải cây đinh gỉ, chảy chút máu. Em bảo hết đau rồi. Con làm gì?', 'Barefoot in the garden, your sibling steps on a rusty nail and bleeds a little. They say it no longer hurts. What do you do?'),
            [
              [q('Rửa kỹ bằng nước sạch và xà phòng, nói bố mẹ đưa đi khám', 'Wash it well with soap and water; get parents to see a doctor'), q('Vết đâm sâu có thể cần tiêm ngừa uốn ván.', 'A deep puncture may need a tetanus shot.'), true],
              [q('Dán băng thật kín cho khỏi nhìn thấy, khỏi kể với bố mẹ', 'Tape it up tightly out of sight and do not tell anyone at home'), q('Vi khuẩn uốn ván thích chỗ kín hay chỗ thoáng khí?', 'Do tetanus germs like sealed or airy places?')],
              [q('Đắp thuốc lá hoặc đất sét lên cho máu ngừng chảy', 'Put tobacco or clay on the wound so that the bleeding stops'), q('Trong đất, trong lá có gì sống sẵn?', 'What already lives in soil and leaves?')],
              [q('Hết đau rồi thì thôi, vài hôm nữa vết thương tự lành', 'If it does not hurt, leave it; it will heal in a few days'), q('Bệnh uốn ván phát ra ngay hay sau nhiều ngày?', 'Does tetanus show at once or after many days?')]
            ],
            q('Gỉ sắt không gây uốn ván. Vi khuẩn sống trong đất bụi mới gây bệnh, và đinh nhọn đưa nó vào sâu. Đinh sáng bóng cũng nguy hiểm như vậy.', 'Rust does not cause tetanus. Germs living in soil and dust do, and a sharp nail carries them deep. A shiny nail is just as risky.'),
            { svg: figA1, alt: q('Cây đinh gỉ và em nhỏ.', 'A rusty nail and a child.') }),
          mc('c12co-a2', 'connect',
            q('Điện tăng vọt, cầu chì cháy đứt trước, cái ti vi phía sau không sao. Thay cầu chì mới là dùng tiếp. Giống ý nào trong bài?', 'The current surges, the fuse burns out first and the TV behind it is safe. Fit a new fuse and carry on. Which idea here is like that?'),
            [
              [q('Thép cứng hơn sắt nguyên chất', 'Steel is harder than pure iron'), q('Cầu chì cứng hay mềm hơn ti vi thì có quan trọng không?', 'Does it matter how hard the fuse is?')],
              [q('Sơn che không cho nước chạm sắt', 'Paint keeps water off iron'), q('Cầu chì che chắn, hay chịu hỏng thay?', 'Does a fuse shield, or break instead?')],
              [q('Sắt nung đỏ thì hoá oxide', 'Red-hot iron turns to oxide'), q('Ý chính của ví dụ có phải là nóng không?', 'Is heat the main point of the example?')],
              [q('Kẽm mòn trước để giữ vỏ tàu', 'Zinc wears first to save the hull'), q('Thứ rẻ, dễ thay chịu thiệt cho thứ đắt.', 'The cheap, easy part suffers for the costly one.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cầu chì đứt một lần là xong, còn kẽm mòn từ từ, ngày nào cũng làm việc.', 'The picture breaks at one point: a fuse goes once and is done, while zinc wears slowly, working every day.'),
            { svg: figA2, alt: q('Cầu chì và ti vi.', 'A fuse and a TV.') }),
          {
            id: 'c12co-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà gần biển, cánh cửa sắt lốm đốm gỉ. Ba định sơn đè lên cho nhanh. Con góp ý với ba thế nào?', 'Your home is by the sea and the iron door has rust spots. Dad plans to paint straight over them to save time. What do you suggest?'),
            figure: { svg: figA3, alt: q('Cửa sắt lốm đốm gỉ và biển.', 'A rust-spotted iron door and the sea.') },
            points: [
              q('Gỉ xốp, giữ nước, sơn đè lên thì vẫn ăn tiếp bên dưới.', 'Rust is spongy and holds water, so it keeps eating under the paint.'),
              q('Hơi biển có muối, dẫn điện tốt nên sắt mòn nhanh hơn.', 'Sea air carries salt, which conducts well and speeds up rusting.'),
              q('Chà sạch, quét lót chống gỉ, hoặc thay bằng nhôm, inox.', 'Scrape it clean, use a primer, or switch to aluminium or stainless.')
            ],
            model: q('Ba ơi, gỉ xốp như bọt biển, giữ nước bên trong. Sơn đè lên thì vài tháng là phồng. Nhà mình gần biển, hơi mặn làm sắt mòn nhanh nữa. Mình chà hết gỉ, lau khô, quét lót rồi mới sơn. Mất thêm một buổi mà bền mấy năm. Con phụ ba chà.', 'Dad, rust is like a sponge and holds water. Paint over it and it will blister in months. We live by the sea, and salty air makes it worse. Let us scrape it off, dry it, prime it, then paint. One more afternoon, and it lasts for years. I will help you scrape.'),
            explain: q('Góp ý mà nói được lí do và xin phụ một tay thì người lớn dễ nghe hơn.', 'Advice with a reason and an offer of help is easier to accept.')
          }
        ],
        mission: q('Ba cái ly: đinh trong nước, đinh trong nước muối, đinh bôi dầu ăn rồi ngâm nước. Để ba ngày, chụp ảnh mỗi ngày. Ly nào gỉ trước?', 'Three glasses: a nail in water, one in salt water, one coated in cooking oil then put in water. Leave three days and take a photo daily. Which rusts first?')
      },
      review: {
        cards: [
          { id: 'c12co-r1', front: q('Ăn mòn điện hoá cần gì?', 'What does electrochemical corrosion need?'), back: q('Hai điện cực khác nhau, chạm nhau, trong dung dịch điện li.', 'Two different electrodes, touching, in an electrolyte.') },
          { id: 'c12co-r2', front: q('Kim loại nào bị mòn trong cặp?', 'Which metal of a pair wears?'), back: q('Kim loại có thế điện cực thấp hơn.', 'The one with the lower electrode potential.') },
          { id: 'c12co-r3', front: q('Vì sao gắn kẽm vào vỏ tàu?', 'Why fix zinc to a hull?'), back: q('Để kẽm mòn thay cho thép.', 'So the zinc wears in place of the steel.') },
          { id: 'c12co-r4', front: q('Vì sao inox không gỉ?', 'Why does stainless steel not rust?'), back: q('Chromium tạo lớp oxide mỏng, kín.', 'Chromium forms a thin, tight oxide skin.') },
          { id: 'c12co-r5', front: q('Hợp kim khác kim loại gốc thế nào?', 'How does an alloy differ from its base metal?'), back: q('Thường cứng hơn, dẫn điện kém hơn.', 'Mostly harder, and it conducts less well.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
