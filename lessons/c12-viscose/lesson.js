/* Lesson: c12-viscose — Viscose: cellulose từ gỗ hoà tan rồi tái sinh thành sợi, lyocell (Hoá học 12, cellulose, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-viscose/fibre-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bae6fd', GY = '#cbd5e1', DG = '#475569', SK = '#fed7aa', WH = '#ffffff', YL = '#fde047', OR = '#fdba74', BR = '#92400e', PU = '#a855f7';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function shirt(x, y, c) { return '<path d="M' + (x - 14) + ',' + (y - 32) + ' Q' + x + ',' + (y - 22) + ' ' + (x + 14) + ',' + (y - 32) + ' L' + (x + 40) + ',' + (y - 14) + ' L' + (x + 28) + ',' + (y + 2) + ' L' + (x + 21) + ',' + (y - 4) + ' V' + (y + 36) + ' H' + (x - 21) + ' V' + (y - 4) + ' L' + (x - 28) + ',' + (y + 2) + ' L' + (x - 40) + ',' + (y - 14) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function beads(y) { var s = path('M60,' + y + ' H148', INK, 3), i; for (i = 0; i < 6; i++) s += ball(64 + 16 * i, y, 6, '#86efac'); return s; }
  function vat(c) { return path('M62,34 V104 H146 V34', INK, 5) + rect(65, 52, 78, 49, c, 1, c, 1); }
  function log() { return rect(60, 46, 74, 34, BR, 6) + '<ellipse cx="134" cy="63" rx="11" ry="17" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/><ellipse cx="134" cy="63" rx="5" ry="8" fill="none" stroke="' + BR + '" stroke-width="2"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(shirt(104, 62, '#c4b5fd') + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figChain = centred(beads(38) + beads(63) + beads(88), 96);
  var figWood = centred(beads(44) + beads(82) + path('M60,60 Q72,68 84,60 Q96,52 108,60 Q120,68 132,60 Q142,54 150,60', BR, 9), 95);
  var figHold = centred(beads(40) + beads(84) + path('M72,50 V56 M72,62 V68 M72,74 V76 M104,50 V56 M104,62 V68 M104,74 V76 M136,50 V56 M136,62 V68 M136,74 V76', RD, 4), 96);

  /* learning part 2 */
  var figSyrup = centred(vat('#fb923c') + path('M104,14 V74 M92,74 H116', DG, 6), 96);
  var figSpin = centred(rect(80, 14, 48, 20, GY, 3) + path('M62,48 V110 H146 V48', INK, 5) + rect(65, 62, 78, 45, LB, 1, LB, 1) + path('M88,36 V98 M99,36 V98 M110,36 V98 M121,36 V98', PU, 3), 96);
  var figBack = centred(rect(72, 26, 64, 74, WH, 4) + path('M72,38 H136 M72,48 H136 M72,58 H136 M72,68 H136 M72,78 H136 M72,88 H136', PU, 5) + rect(64, 18, 80, 10, BR, 2) + rect(64, 98, 80, 10, BR, 2), 96);

  /* learning part 3 */
  var figToxic = centred(rect(74, 46, 60, 60, YL, 4) + rect(92, 32, 24, 14, DG, 2) + path('M104,60 V80 M104,91 V95', INK, 8) + path('M126,30 Q136,22 128,12 M140,34 Q150,26 142,16', GY, 5), 90);
  var figLoop = centred(path('M70,54 Q104,8 138,54 M128,46 L139,56 L144,42 M138,74 Q104,118 70,74 M80,82 L69,72 L64,86', GN, 7) + beads(63), 96);

  /* questions */
  var figC1 = card(rect(66, 66, 76, 14, GY, 3) + rect(84, 46, 40, 20, '#fef3c7', 4) + '<path d="M104,84 Q86,102 104,110 Q122,102 104,84 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figC2 = card(shirt(104, 58, '#c4b5fd') + '<path d="M82,98 Q92,108 82,114 Q72,108 82,98 Z M126,98 Q136,108 126,114 Q116,108 126,98 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="2"/>' + sep(172) + ques(286, 84), 126);
  var figP1 = card(path('M82,110 V16', '#15803d', 12) + path('M74,44 H90 M74,76 H90', INK, 3) + rect(108, 40, 42, 50, WH, 3) + path('M116,54 H142 M116,66 H142 M116,78 H132', DG, 4) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(80, 14, 48, 20, GY, 3) + path('M62,48 V110 H146 V48', INK, 5) + rect(65, 62, 78, 45, '#e0f2fe', 1, '#e0f2fe', 1) + path('M104,36 V58', '#fb923c', 5) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(128, 30, 14, YL) + shirt(92, 72, '#c4b5fd') + sep(172) + ques(286, 84), 126);
  var figP4 = card(beads(63) + path('M56,84 H152', DG, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(log() + sep(172) + ques(286, 84), 126);
  var figA1 = card(shirt(96, 62, '#c4b5fd') + '<circle cx="100" cy="72" r="8" fill="' + BR + '"/>' + rect(138, 60, 18, 44, LB, 3) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(60, 88, 16, 12, YL, 2) + rect(82, 92, 12, 9, YL, 2) + rect(66, 74, 11, 9, YL, 2) + path('M100,72 H116 M109,65 L117,72 L109,79', DG, 4) + rect(130, 36, 16, 66, YL, 2) + path('M138,34 V24', INK, 3) + sep(172) + ques(286, 84), 126);
  var figA3 = card(shirt(84, 66, '#c4b5fd') + '<path d="M138,30 L154,66 H122 Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="3"/>' + path('M138,68 V88', BR, 7) + sep(172) + ques(286, 84), 126);
  var figSummary = figSpin;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-viscose',
    version: 1,
    minutes: 45,
    summary: q('Gỗ có cellulose nhưng không kéo sợi thẳng được. Người ta biến nó thành chất tan, phun qua lỗ nhỏ vào acid, và cellulose trở lại thành sợi.', 'Wood holds cellulose but not in spinnable form. It is made soluble, squirted through tiny holes into acid, and returns as cellulose thread.'),
    terms: [q('cellulose', 'cellulose'), q('tơ bán tổng hợp', 'semi-synthetic fibre'), q('viscose', 'viscose'), q('liên kết hydrogen', 'hydrogen bond')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lịch Sử Ngành Dệt May', verified: '2026-12-27', title: q('Rayon, viscose làm từ gỗ thế nào?', 'How are rayon and viscose made from wood? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=yyo41EZ22xQ' },
      { kind: 'video', lang: 'en', source: 'Textile Vlog', verified: '2026-12-27', title: q('Quy trình làm viscose (tiếng Anh)', 'Viscose rayon manufacturing process'), url: 'https://www.youtube.com/watch?v=gDSD7ZkIUWo' }
    ],
    steps: {
      hook: {
        scenario: q('Áo mới của Lan mềm, mát, rủ như lụa mà giá rẻ. Lật cái nhãn bên trong ra coi thì thấy một chữ lạ: viscose. Lan hỏi cả nhà, không ai biết.', 'Lan’s new shirt is soft, cool and drapes like silk, yet it was cheap. The label inside shows a strange word: viscose. Lan asks the whole family. Nobody knows.'),
        prompt: q('Viscose làm từ gì?', 'What is viscose made from?'),
        figure: { svg: figHook, alt: q('Một cái áo mềm rủ.', 'A soft, flowing shirt.') },
        options: [
          { text: q('Dầu mỏ', 'Oil') },
          { text: q('Kén tằm', 'Silk cocoons') },
          { text: q('Gỗ', 'Wood') }
        ],
        answer: 2,
        reveal: q('Từ gỗ. Trong gỗ có cellulose, cũng là chất làm nên bông vải. Người ta nghiền gỗ, lấy cellulose ra, biến nó thành chất lỏng sền sệt, rồi ép qua những lỗ nhỏ cho đông lại thành sợi. Chất thì của cây, hình dạng thì do người làm, nên gọi là tơ bán tổng hợp.', 'From wood. Wood contains cellulose, the same stuff cotton is made of. The wood is ground up, its cellulose taken out, turned into a syrup and pressed through tiny holes to set as thread. The substance is the tree’s, the shape is ours, so it is called semi-synthetic.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-viscose/fibre-lab',
        tasks: [
          { id: 'c12vi-t1', auto: true, text: q('Mở Sợi từ đâu ra. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where fibres come from. Get 4 cases right on the first guess.') },
          { id: 'c12vi-t2', auto: true, text: q('Mở Giữ áo viscose. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Caring for viscose. Get 4 cases right on the first guess.') },
          { id: 'c12vi-t3', auto: false, text: q('Lật nhãn năm cái áo trong nhà. Ghi lại tên sợi: cotton, polyester, viscose, rayon… rồi đánh dấu.', 'Check the labels of five shirts at home. Note the fibres: cotton, polyester, viscose, rayon… then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Sợi giấu trong gỗ', 'Thread hidden in wood'), items: [
              { svg: figChain, alt: q('Các mạch cellulose nằm song song.', 'Cellulose chains side by side.'), text: q('**Cellulose** là hàng nghìn mắt xích **glucose** nối thẳng hàng. Bông vải gần như toàn là nó.', '**Cellulose** is thousands of **glucose** units in a straight line. Cotton is almost all cellulose.') },
              { svg: figWood, alt: q('Lignin dán các mạch lại.', 'Lignin gluing the chains.'), text: q('Trong **gỗ**, cellulose bị **lignin** dán cứng. Nấu gỗ với hoá chất thì lignin tan, còn lại **bột trắng**.', 'In **wood**, **lignin** glues cellulose stiff. Cooking with chemicals dissolves the lignin and leaves **white pulp**.') },
              { svg: figHold, alt: q('Các mạch nắm nhau bằng liên kết hydrogen.', 'Chains held by hydrogen bonds.'), text: q('Bột đó **không tan trong nước**: các mạch nắm nhau quá chặt bằng **liên kết hydrogen**.', 'That pulp **will not dissolve in water**: its chains grip one another by **hydrogen bonds**.') }
          ] },
          { type: 'check', question: mc('c12vi-c1', 'predict',
            q('Nam tính: đun khô bột cellulose cho thật nóng, nó chảy ra như nhựa thì mình kéo thành sợi. Chuyện gì sẽ xảy ra?', 'Nam’s plan: heat dry cellulose powder until it melts like plastic, then pull it into threads. What will happen?'),
            [
              [q('Nó chảy ra trong veo', 'It melts into a clear liquid'), q('Khúc củi trong bếp có chảy ra không?', 'Do logs in a stove melt?')],
              [q('Nó cháy sém thành than, chưa kịp chảy', 'It chars before it can melt'), q('Mạch bị phá trước khi kịp trượt qua nhau.', 'The chains break before they can slide apart.'), true],
              [q('Nó đông cứng như đá', 'It freezes hard as ice'), q('Đun nóng hay làm lạnh?', 'Is this heating or cooling?')],
              [q('Nó nở thành một cái gối êm rồi rủ mình đi ngủ', 'It puffs into a soft pillow and invites you to nap'), q('Bột gỗ có biết rủ rê không?', 'Can wood powder invite anyone?')]
            ],
            q('Nylon, polyester chảy được nên kéo sợi lúc nóng. Cellulose thì phải tìm đường khác.', 'Nylon and polyester melt, so they are spun hot. Cellulose needs another way.'),
            { svg: figC1, alt: q('Bột trên chảo nóng.', 'Powder on a hot pan.') }) },
          { type: 'chain', title: q('Cho tan, rồi gọi về', 'Dissolve it, then call it back'), items: [
              { svg: figSyrup, alt: q('Bồn chất lỏng màu cam.', 'A vat of orange syrup.'), text: q('Ngâm **NaOH**, rồi cho **CS₂**. Mạch được gắn thêm nhóm mới nên **tan ra**, sền sệt màu cam.', 'Soak in **NaOH**, then add **CS₂**. New groups attach to the chains, so they **dissolve** into an orange syrup.') },
              { svg: figSpin, alt: q('Sợi chui qua đầu phun vào bể acid.', 'Threads leaving a nozzle into acid.'), text: q('Ép chất sền sệt qua **đầu phun** nhiều lỗ li ti, thẳng vào **bể acid loãng**.', 'The syrup is pressed through a **nozzle** full of tiny holes, straight into a **dilute acid bath**.') },
              { svg: figBack, alt: q('Cuộn sợi bóng mượt.', 'A reel of shiny thread.'), text: q('Acid **gỡ nhóm mới** ra. **Cellulose trở lại**, lần này là sợi dài, bóng và mịn.', 'The acid **strips the new groups off**. **Cellulose is back**, now as long, smooth, shiny thread.') }
          ] },
          { type: 'check', question: mc('c12vi-c2', 'explain',
            q('Áo bông và áo viscose đều là cellulose. Vậy mà nhúng nước thì áo viscose dễ rách hơn hẳn. Vì sao?', 'Cotton and viscose shirts are both cellulose. Yet when soaked, viscose tears far more easily. Why?'),
            [
              [q('Viscose có keo dán', 'Viscose is held by glue'), q('Hai áo có khác chất không?', 'Are they different substances?')],
              [q('Nước máy có chất độc', 'Tap water is poisonous'), q('Áo bông cũng gặp nước đó mà?', 'Does cotton not meet the same water?')],
              [q('Mạch của viscose ngắn hơn, xếp lỏng hơn nên nước len vào', 'Viscose chains are shorter and looser, so water slips in'), q('Lúc nấu, mạch dài đã bị cắt bớt.', 'Cooking cut the long chains.'), true],
              [q('Áo viscose sợ nước từ nhỏ vì chưa ai dạy nó tập bơi bao giờ', 'The viscose shirt has feared water since nobody taught it to swim'), q('Áo có đi học bơi không?', 'Do shirts take swimming lessons?')]
            ],
            q('Cùng một chất, nhưng mạch dài ngắn và cách sắp xếp quyết định sợi bền hay yếu.', 'Same substance, but chain length and order decide how strong a fibre is.'),
            { svg: figC2, alt: q('Áo đang nhỏ nước.', 'A dripping shirt.') }) },
          { type: 'chain', title: q('Cái giá phải tính', 'The cost to count'), items: [
              { svg: figToxic, alt: q('Bình hoá chất bốc hơi.', 'A chemical can giving off vapour.'), text: q('**CS₂ độc cho thần kinh**. Nhà máy phải hút hơi, thu lại, và bảo vệ người thợ.', '**CS₂ harms the nerves**. Plants must draw off and recapture the vapour and protect workers.') },
              { svg: figLoop, alt: q('Vòng dùng lại dung môi.', 'A loop reusing the solvent.'), text: q('**Lyocell** là cách mới hơn: một dung môi khác hoà tan thẳng cellulose và được **thu lại gần hết**.', '**Lyocell** is newer: another solvent dissolves cellulose directly and is **almost all recovered**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gộp nhiều bước làm một. Ở nhà máy còn có ủ, lọc, kéo giãn, và mỗi loại viscose làm hơi khác nhau.', 'We merge several steps. Real plants also age, filter and stretch, and each kind of viscose differs a little.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất này có sẵn, hay do người làm ra? Còn hình dạng thì sao?', 'Ask: is the substance natural or made? And its shape?') },
        keyPoints: [
          { svg: figChain, alt: q('Gỗ và bông đều có cellulose.', 'Wood and cotton both hold cellulose.'), text: q('Bông có sẵn sợi, gỗ thì chưa.', 'Cotton comes as fibre, wood does not.') },
          { svg: figSpin, alt: q('Hoà tan, phun qua lỗ, đông thành sợi.', 'Dissolve, squirt, set into thread.'), text: q('Chất cũ, hình dạng mới.', 'Old substance, new shape.') },
          { svg: figToxic, alt: q('CS₂ độc, phải thu lại.', 'CS₂ is toxic and must be recaptured.'), text: q('“Từ cây” chưa chắc là sạch.', '“From trees” need not mean clean.') }
        ],
        links: [
          { lesson: 'c12-starch', note: q('Con đã biết tinh bột và cellulose đều do glucose nối thành. Cách nối khác nhau, nên cái ăn được, cái mặc được.', 'You know starch and cellulose are both glucose chains. Joined differently, one feeds us and the other clothes us.') }
        ]
      },
      practice: {
        questions: [
          mc('c12vi-p1', 'find-error',
            q('Quảng cáo ghi: “Vải sợi tre mềm mượt, giữ nguyên xơ tre tự nhiên, không đụng tới hoá chất.” Nhầm ở đâu?', 'An advert says, “Silky bamboo fabric, natural bamboo fibre, untouched by chemicals.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Thân tre cứng mà vải thì mềm mượt, vì sao?', 'A bamboo pole is hard. Why is the cloth silky?')],
              [q('Phải nói là vải làm từ lá tre', 'It should say made from the leaves'), q('Lá hay thân thì có hết cứng không?', 'Would leaves be any silkier?')],
              [q('Phải nói là do gấu trúc dệt vào những đêm trăng sáng', 'It should say woven by pandas on quiet moonlit forest nights'), q('Gấu trúc có khung dệt không?', 'Have pandas got looms?')],
              [q('Phần lớn là tre đã hoà tan rồi kéo sợi, tức là viscose', 'Most is bamboo dissolved and respun, that is, viscose'), q('Bên Mỹ, nhãn phải ghi rõ là rayon.', 'In the US the label must say rayon.'), true]
            ],
            q('Áo đó vẫn mặc tốt. Cái sai là lời quảng cáo.', 'The shirt is still fine to wear. The claim is what is wrong.'),
            { svg: figP1, alt: q('Thân tre và cái nhãn.', 'A bamboo stem and a label.') }),
          mc('c12vi-p2', 'what-if',
            q('Giả sử thợ quên pha acid, phun thẳng chất lỏng sền sệt vào nước lã. Sẽ ra sao?', 'Suppose a worker forgets the acid and squirts the syrupy liquid into plain water. What happens?'),
            [
              [q('Sợi bền gấp đôi', 'Threads twice as strong'), q('Cái gì làm nó đông lại?', 'What makes it set?')],
              [q('Sợi có màu tím', 'Purple threads'), q('Nước lã có nhuộm được không?', 'Can plain water dye?')],
              [q('Nó loang ra, gần như không thành sợi', 'It spreads out and hardly forms threads'), q('Chưa gỡ nhóm gắn thêm thì nó vẫn thích nước.', 'With the added groups still on, it still likes water.'), true],
              [q('Sợi tự đan thành cái áo rồi chạy đi tìm người mặc', 'The threads knit a shirt that runs off to find a wearer'), q('Sợi có chân không?', 'Have threads got legs?')]
            ],
            q('Bể acid là chỗ cellulose “tỉnh lại”. Thiếu nó thì hỏng cả mẻ.', 'The acid bath is where cellulose returns. Without it the batch is ruined.'),
            { svg: figP2, alt: q('Đầu phun và bể nước lã.', 'A nozzle and plain water.') }),
          mc('c12vi-p3', 'explain',
            q('Trưa nắng, Lan mặc áo viscose thấy dễ chịu. Mặc áo polyester thì mồ hôi dính nhớp. Vì sao?', 'On a hot noon Lan feels fine in viscose, but sticky in polyester. Why?'),
            [
              [q('Áo viscose có gắn quạt', 'Viscose has a fan inside'), q('Con có thấy cái quạt nào không?', 'Can you see any fan?')],
              [q('Cellulose nhiều nhóm OH nên hút được mồ hôi', 'Cellulose has many OH groups, so it soaks up sweat'), q('Nhóm OH nắm nước bằng liên kết hydrogen.', 'OH groups hold water by hydrogen bonds.'), true],
              [q('Polyester nặng hơn', 'Polyester is heavier'), q('Áo nhẹ mà không hút thì sao?', 'And a light shirt that does not absorb?')],
              [q('Viscose lạnh sẵn', 'Viscose is cold by nature'), q('Để trong phòng thì hai áo nhiệt độ khác nhau không?', 'In one room, do the shirts differ in temperature?')]
            ],
            q('Đổi lại, áo viscose ướt thì lâu khô hơn. Đồ thể thao hay chọn polyester vì mau khô.', 'In return, wet viscose dries slowly. Sportswear often uses polyester, which dries fast.'),
            { svg: figP3, alt: q('Áo dưới nắng.', 'A shirt in the sun.') }),
          {
            id: 'c12vi-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi mắt xích C₆H₁₀O₅ có khối lượng 162. Một mạch cellulose trong viscose nặng 64 800. Mạch đó có mấy mắt xích?', 'Each C₆H₁₀O₅ unit has mass 162. A cellulose chain in viscose has mass 64 800. How many units are in it?'),
            figure: { svg: figP4, alt: q('Một mạch gồm nhiều mắt xích.', 'A chain of many units.') },
            answer: 400, tolerance: 0, unit: q('mắt xích', 'units'),
            commonErrors: [
              { value: 360, feedback: q('Con lấy khối lượng của glucose rồi. Khi nối lại, mỗi chỗ mất một phân tử gì?', 'You used the mass of glucose. When units join, which molecule is lost each time?') },
              { value: 40, feedback: q('Kiểm tra lại số chữ số không.', 'Check the number of zeros.') }
            ],
            wrongFeedback: q('Cả mạch nặng gấp mấy lần một mắt xích?', 'How many times heavier is the chain than one unit?'),
            hint: q('Lấy khối lượng mạch chia khối lượng mắt xích.', 'Divide chain mass by unit mass.'),
            explain: q('Mạch trong bông dài hơn nhiều, có khi cả chục nghìn mắt xích.', 'Chains in cotton are much longer, sometimes ten thousand units.')
          },
          {
            id: 'c12vi-p5', type: 'order', kind: 'predict',
            prompt: q('Từ khúc gỗ tới cuộn sợi. Xếp thứ tự.', 'From log to reel of thread. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nấu gỗ, lấy ra bột cellulose trắng', 'Cook the wood to get white cellulose pulp') },
              { text: q('Cho NaOH rồi CS₂, bột tan thành chất sền sệt', 'Add NaOH, then CS₂; the pulp becomes a syrup') },
              { text: q('Ép qua lỗ li ti vào bể acid', 'Press it through tiny holes into acid') },
              { text: q('Rửa sạch, sấy khô, cuộn sợi lại', 'Wash, dry and wind the thread') }
            ],
            wrongFeedback: q('Muốn ép qua lỗ thì trước đó nó phải ở dạng gì?', 'To go through holes, what form must it be in first?'),
            hint: q('Bột, tan, phun, cuộn.', 'Pulp, dissolve, squirt, wind.'),
            explain: q('Đầu phun bắt chước con tằm: đẩy chất lỏng qua lỗ nhỏ rồi cho đông lại.', 'The nozzle copies a silkworm: push liquid through a tiny hole and let it set.')
          },
          mc('c12vi-p6', 'compute',
            q('Có 900 kg gỗ khô, trong đó cellulose chiếm 45%. Lấy ra được hết thì có bao nhiêu cellulose?', 'There are 900 kg of dry wood, 45% of it cellulose. If all of it came out, how much would there be?'),
            [
              [q('405 kg', '405 kg'), q('Gần một nửa khúc gỗ, hợp lý.', 'Nearly half the wood, which makes sense.'), true],
              [q('495 kg', '495 kg'), q('Đó là phần còn lại: lignin và mấy chất khác.', 'That is the rest: lignin and other stuff.')],
              [q('40,5 kg', '40.5 kg'), q('Con chia dư một lần cho mười.', 'You divided by ten once too often.')],
              [q('2000 kg', '2000 kg'), q('Nhiều hơn cả khúc gỗ ban đầu sao?', 'More than the wood you began with?')]
            ],
            q('Phần lignin còn lại thường được đốt để chạy nhà máy.', 'The leftover lignin is often burned to run the plant.'),
            { svg: figP6, alt: q('Một khúc gỗ.', 'A log.') })
        ]
      },
      apply: {
        intro: q('Vết nước mắm trên áo má, cây nến nấu lại, và lời khoe của Lan.', 'A stained shirt, a remade candle, and Lan’s boast.'),
        questions: [
          mc('c12vi-a1', 'real-world',
            q('Áo viscose mới của má dính nước mắm. Nam tính ngâm nước tẩy Javel rồi lấy bàn chải chà. Con nói gì?', 'Mum’s new viscose shirt has a fish sauce stain. Nam plans to soak it in bleach and scrub with a brush. What do you say?'),
            [
              [q('Khoan, coi nhãn đã; xà bông dịu, nước mát, vò thật nhẹ tay', 'Wait, check the label; mild soap, cool water, very gentle hands'), q('Tẩy mạnh cắt thêm mạch, vải mục ra.', 'Strong bleach cuts more chains and the cloth rots.'), true],
              [q('Chà cho lẹ rồi xả', 'Scrub fast, then rinse'), q('Lúc ướt thì sợi này ra sao?', 'What is this fibre like when wet?')],
              [q('Pha Javel với giấm cho mạnh', 'Mix the bleach with vinegar'), q('Hai thứ đó gặp nhau sinh ra khí gì?', 'What gas do those two make?')],
              [q('Đổ thêm nước mắm cho cả cái áo cùng một màu', 'Pour on more fish sauce so the whole shirt matches'), q('Má có muốn mặc áo mùi nước mắm không?', 'Would Mum like a fish sauce shirt?')]
            ],
            q('Nhớ: đừng bao giờ trộn Javel với giấm hay chất tẩy khác, vì sinh ra khí độc.', 'Remember: never mix bleach with vinegar or other cleaners, as it makes toxic gas.'),
            { svg: figA1, alt: q('Áo có vết bẩn và chai nước tẩy.', 'A stained shirt and a bottle of bleach.') }),
          mc('c12vi-a2', 'connect',
            q('Má gom mấy mẩu nến vụn, nấu chảy, đổ khuôn thành một cây nến dài. Sáp vẫn là sáp. Giống điều gì trong bài?', 'Mum melts candle stubs and pours them into a mould to make one long candle. Wax is still wax. What in the lesson is this like?'),
            [
              [q('Lignin dán cứng thân cây', 'Lignin stiffening a trunk'), q('Ở đây có gì bị dán cứng không?', 'Is anything being glued stiff here?')],
              [q('Mồ hôi thấm vào áo', 'Sweat soaking into cloth'), q('Cây nến có hút nước không?', 'Does a candle soak up water?')],
              [q('Khí độc phải được hút đi trong các nhà máy viscose', 'Toxic gas drawn off in a viscose plant'), q('Ở đây có chất nào phải thu lại không?', 'Is anything being recaptured here?')],
              [q('Cellulose tan ra rồi hiện lại thành sợi dài', 'Cellulose dissolves and comes back as long thread'), q('Đổi hình dạng, giữ nguyên chất.', 'The shape changes, the substance stays.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: sáp chỉ cần nóng, còn cellulose phải đổi thành chất khác rồi đổi trở lại.', 'The picture breaks at one point: wax just needs heat, but cellulose must become another substance and change back.'),
            { svg: figA2, alt: q('Nến vụn thành cây nến dài.', 'Candle stubs becoming a long candle.') }),
          {
            id: 'c12vi-a3', type: 'open', kind: 'explain',
            prompt: q('Lan khoe: “Áo mình làm từ cây, nên chắc chắn tốt cho môi trường.” Con nói gì với Lan?', 'Lan boasts, “My shirt is made from trees, so it must be good for the environment.” What do you say?'),
            figure: { svg: figA3, alt: q('Cái áo và cái cây.', 'A shirt and a tree.') },
            points: [
              q('Đúng một phần: từ cây, và phân huỷ dễ hơn polyester.', 'Partly true: it comes from trees and breaks down more easily.'),
              q('Nhưng làm ra nó tốn hoá chất độc, nước, và có nơi chặt rừng.', 'But making it takes toxic chemicals, water and, in places, forests.'),
              q('Coi nhãn nguồn gỗ, và mặc cho thật lâu.', 'Check the label for the wood source, and wear it for years.')
            ],
            model: q('Con nói: “Bạn đúng một nửa. Nó từ cây thật, bỏ đi cũng mau mục hơn polyester. Nhưng muốn gỗ thành vải phải dùng chất độc, nhà máy nào làm ẩu thì khổ người thợ và con sông. Mình coi nhãn xem gỗ từ đâu. Mà tốt nhất là mặc áo này thật lâu.”', 'I say, “You are half right. It does come from trees and rots sooner than polyester. But turning wood into cloth takes toxic chemicals, and a careless factory harms workers and rivers. Let us check where the wood is from. Best of all, wear the shirt for years.”'),
            explain: q('Từ thiên nhiên chưa chắc đã sạch. Phải hỏi nó được làm ra sao.', 'From nature need not mean clean. Ask how it was made.')
          }
        ],
        mission: q('Lấy hai áo cũ: một áo bông hay viscose, một áo gió. Nhỏ lên mỗi áo một giọt nước, đếm giây tới khi giọt nước thấm hết. Áo nào hút nhanh hơn? Đoán trước rồi hãy nhỏ nha.', 'Take two old garments: cotton or viscose, and a windbreaker. Put one drop of water on each and count seconds until it soaks in. Which is faster? Guess before you drip.')
      },
      review: {
        cards: [
          { id: 'c12vi-r1', front: q('Viscose làm từ gì?', 'What is viscose made from?'), back: q('Cellulose, thường lấy từ gỗ.', 'Cellulose, usually from wood.') },
          { id: 'c12vi-r2', front: q('Vì sao phải hoà tan cellulose?', 'Why dissolve the cellulose?'), back: q('Nó không chảy ra khi đun nóng.', 'It does not melt when heated.') },
          { id: 'c12vi-r3', front: q('Bể acid làm gì?', 'What does the acid bath do?'), back: q('Trả cellulose lại, dưới dạng sợi.', 'Brings cellulose back, as thread.') },
          { id: 'c12vi-r4', front: q('Áo viscose ướt thì phải làm sao?', 'How do you treat wet viscose?'), back: q('Nhẹ tay, đừng vắt mạnh.', 'Gently, with no hard wringing.') },
          { id: 'c12vi-r5', front: q('Chất nào trong nhà máy viscose độc?', 'Which chemical in viscose plants is toxic?'), back: q('CS₂.', 'CS₂.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
