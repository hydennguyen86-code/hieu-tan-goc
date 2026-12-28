/* Lesson: b12-crispr — Chỉnh sửa gene bằng CRISPR-Cas9 (Sinh học 12, công nghệ gene, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-crispr/scissors-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', PK = '#f472b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function dna(x, y, n, c) { var s = path('M' + x + ',' + y + ' H' + (x + n * 11) + ' M' + x + ',' + (y + 20) + ' H' + (x + n * 11), c || BL, 4); for (var i = 0; i < n; i++) s += path('M' + (x + 5 + i * 11) + ',' + (y + 3) + ' V' + (y + 17), GY, 3); return s; }
  function snip(x, y) { return path('M' + (x - 9) + ',' + (y - 16) + ' L' + (x + 7) + ',' + (y + 8) + ' M' + (x + 9) + ',' + (y - 16) + ' L' + (x - 7) + ',' + (y + 8), INK, 4) + '<circle cx="' + (x - 9) + '" cy="' + (y + 14) + '" r="6" fill="none" stroke="' + RD + '" stroke-width="4"/><circle cx="' + (x + 9) + '" cy="' + (y + 14) + '" r="6" fill="none" stroke="' + RD + '" stroke-width="4"/>'; }
  function phage(x) { return '<path d="M' + x + ',36 L' + (x + 13) + ',44 V58 L' + x + ',66 L' + (x - 13) + ',58 V44 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + x + ',68 V82 M' + x + ',82 L' + (x - 13) + ',92 M' + x + ',82 L' + (x + 13) + ',92', INK, 3); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card('<rect x="58" y="44" width="92" height="42" rx="21" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + path('M74,65 H88', BL, 6) + path('M90,65 H102', PK, 6) + path('M104,65 H134', BL, 6) + sep(170) + big(285, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figBact = centred(phage(72) + '<rect x="98" y="44" width="72" height="40" rx="20" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + path('M112,64 H122', BL, 5) + path('M124,64 H134', PK, 5) + path('M136,64 H154', BL, 5), 86);
  var figCas = centred(dna(56, 66, 9) + path('M66,54 H132', OR, 5) + snip(176, 58), 77);
  var figWrite = centred(path('M60,48 H104', OR, 5) + path('M60,64 H104', GN, 5) + path('M60,80 H104', PK, 5) + '<path d="M126,82 L130,68 L154,44 L164,54 L140,78 Z" fill="' + YE + '" stroke="' + INK + '" stroke-width="3"/>', 89);

  /* learning part 2 */
  var figHaste = centred(dna(56, 54, 4) + dna(110, 54, 4) + path('M102,46 V52 M102,76 V82', RD, 4), 95);
  var figCopy = centred(dna(56, 40, 9, GN) + path('M105,64 V70 M100,66 L105,72 L110,66', INK, 3) + dna(56, 76, 9), 95);
  var figOff = centred(dna(56, 40, 9) + dna(56, 74, 9) + snip(182, 60), 74);

  /* learning part 3 */
  var figMed = centred('<path d="M64,46 Q87,36 110,46 Q120,64 110,82 Q87,92 64,82 Q54,64 64,46 Z" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/>' + ball(76, 58, 8, RD) + ball(98, 58, 8, RD) + ball(87, 74, 8, RD), 113);
  var figLine = centred(ball(76, 52, 12, '#fde68a') + path('M76,66 V90', INK, 4) + path('M108,38 V92', RD, 5) + ball(136, 52, 9, '#fde68a') + path('M136,63 V80', INK, 4) + ball(160, 52, 9, '#fde68a') + path('M160,63 V80', INK, 4), 84);

  /* questions */
  var figC1 = card(path('M60,56 H138', OR, 6) + path('M60,78 H80', GN, 6) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figC2 = card(rect(64, 42, 26, 46, '#fecaca', 6) + path('M112,42 V88', INK, 4) + rect(100, 48, 24, 24, '#fecaca', 6) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP1 = card(ball(80, 50, 12, '#fde68a') + path('M80,64 V92', INK, 4) + ball(118, 62, 9, '#fde68a') + path('M118,73 V92', INK, 4) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP2 = card(rect(66, 40, 16, 48, '#86efac', 8) + rect(96, 40, 16, 48, '#fca5a5', 8) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP3 = card('<rect x="58" y="44" width="92" height="42" rx="21" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + path('M74,65 H88', BL, 6) + path('M90,65 H102', PK, 6) + path('M104,65 H134', BL, 6) + sep(170) + big(285, 84, '?', RED, 54), 126);
  var figP4 = card([66, 90, 114].map(function (x) { return ball(x, 50, 9, '#fecaca') + ball(x, 78, 9, '#fecaca'); }).join('') + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card([0, 1, 2, 3].map(function (i) { return rect(58 + i * 24, 52, 20, 26, [OR, GN, BL, PK][i], 3); }).join('') + sep(170) + big(285, 84, '?', RED, 54), 126);
  var figA1 = card(rect(60, 48, 60, 40, '#d6b98c', 3) + path('M60,60 H120', INK, 3) + path('M132,84 L152,48', INK, 5) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figA2 = card('<circle cx="86" cy="58" r="17" fill="#e0f2fe" stroke="' + INK + '" stroke-width="5"/>' + path('M99,71 L116,88', INK, 8) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M88,38 Q112,68 108,78 Q102,92 88,92 Q74,92 68,78 Q64,68 88,38 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>' + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figSummary = centred(dna(56, 66, 9) + path('M66,54 H132', OR, 5) + snip(176, 58), 77);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-crispr',
    version: 1,
    minutes: 45,
    summary: q('RNA dẫn chỉ chỗ, Cas9 cắt cả hai mạch DNA, rồi tế bào tự vá. Vá vội thì gene thường hỏng, vá theo mẫu thì gene được sửa.', 'A guide RNA shows the place, Cas9 cuts both strands, then the cell mends it. Hasty mending breaks the gene; a template corrects it.'),
    terms: [q('CRISPR-Cas9', 'CRISPR-Cas9'), q('RNA dẫn', 'guide RNA'), q('chỉnh sửa gene', 'gene editing'), q('cắt nhầm đích', 'off-target cut')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'ihope', verified: '2026-12-27', title: q('Kĩ thuật CRISPR: công cụ chỉnh sửa gene', 'CRISPR: a gene-editing tool (Vietnamese)'), url: 'https://www.youtube.com/watch?v=OyJw8NULpFg' },
      { kind: 'video', lang: 'en', source: 'Mayo Clinic', verified: '2026-12-27', title: q('CRISPR là gì (tiếng Anh)', 'CRISPR explained'), url: 'https://www.youtube.com/watch?v=UKbrwPL3wXE' }
    ],
    steps: {
      hook: {
        scenario: q('Đọc bộ gene của vi khuẩn, người ta thấy một dãy lạ: xen giữa các đoạn lặp là nhiều mẩu DNA y hệt DNA của virus.', 'Reading a bacterium’s genome, people found something odd: between repeated stretches sat many pieces identical to virus DNA.'),
        prompt: q('Vi khuẩn giữ mấy mẩu ấy để làm gì?', 'Why does the bacterium keep them?'),
        figure: { svg: figHook, alt: q('Vi khuẩn có một mẩu DNA lạ.', 'A bacterium with a strange piece of DNA.') },
        options: [
          { text: q('Rác sót lại, chưa kịp dọn', 'Leftover rubbish') },
          { text: q('Để dành làm thức ăn', 'Food put aside') },
          { text: q('Để nhận ra virus lần sau', 'To recognise the virus next time') }
        ],
        answer: 2,
        reveal: q('Đó là sổ ghi những kẻ từng tấn công. Virus cũ quay lại, vi khuẩn lấy mẩu ấy ra dò. Khớp là cắt đứt DNA của virus ngay. Người ta mượn đúng bộ đồ nghề đó, chỉ thay dòng chữ cần dò, để sửa gene của lúa, của chuột, và của người bệnh.', 'It is a record of past attackers. When an old virus returns, the bacterium uses the piece to search. A match, and the virus DNA is cut at once. People borrowed that very toolkit, changing just the text to search for, to edit genes in rice, mice and patients.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-crispr/scissors-lab',
        tasks: [
          { id: 'b12cp-t1', auto: true, text: q('Mở Kéo có cắt không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will it cut. Get 4 cases right on the first guess.') },
          { id: 'b12cp-t2', auto: true, text: q('Mở Tế bào vá lại. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The cell mends it. Get 4 cases right on the first guess.') },
          { id: 'b12cp-t3', auto: false, text: q('Viết một dãy 20 chữ A, T, G, C. Nhờ người nhà viết dãy bắt cặp. Sai một chữ thì có nhận ra không? Kể rồi đánh dấu.', 'Write 20 letters using A, T, G, C. Ask someone at home to write the pairing row. Can you spot one wrong letter? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cây kéo và tờ chỉ đường', 'Scissors and directions'), items: [
              { svg: figBact, alt: q('Virus và vi khuẩn giữ một mẩu DNA.', 'A virus, and a bacterium holding a piece of DNA.'), text: q('Vi khuẩn **chép mẩu DNA virus** đã lưu thành **RNA**. RNA ấy đi **dò** xem có virus cũ quay lại không.', 'A bacterium **copies its stored virus pieces** into **RNA**. That RNA goes **searching** for the old virus.') },
              { svg: figCas, alt: q('Đoạn RNA nằm trên DNA, bên cạnh cây kéo.', 'RNA lying on DNA beside scissors.'), text: q('**Cas9** là protein cắt **cả hai mạch** DNA. Nó cắt khi **RNA dẫn** khớp chữ và cạnh đó có **GG**.', '**Cas9** is a protein that cuts **both strands** of DNA. It cuts when the **guide RNA** fits and **GG** is beside it.') },
              { svg: figWrite, alt: q('Ba dòng chữ và cây bút.', 'Three lines of text and a pencil.'), text: q('Người ta **tự viết** RNA dẫn. Muốn cắt gene khác thì **viết dòng khác**, kéo vẫn giữ nguyên.', 'People **write** the guide RNA themselves. For another gene, **write another line** and keep the same scissors.') }
          ] },
          { type: 'check', question: mc('b12cp-c1', 'predict',
            q('RNA dẫn dài 20 chữ. Có bạn đề nghị viết 5 chữ thôi cho rẻ. Chuyện gì sẽ xảy ra?', 'A guide RNA is 20 letters long. Somebody suggests writing just 5 to save money. What would happen?'),
            [
              [q('Vẫn cắt đúng chỗ như thường, mà còn nhanh hơn, vì đoạn ngắn thì đi tìm chỗ khớp sẽ dễ hơn', 'It still cuts the right place, and faster too, since a short piece finds its match more easily'), q('Dễ tìm thấy, nhưng tìm thấy mấy chỗ?', 'Easy to find, but how many places?')],
              [q('Năm chữ ấy có mặt ở vô số nơi, không biết đâu là chỗ cần cắt', 'Those five letters occur in countless places, so nothing marks the right one'), q('Càng dài càng khó trùng.', 'The longer, the harder to match by chance.'), true],
              [q('Cas9 cắt ra 5 mảnh', 'Cas9 cuts out 5 pieces'), q('Số chữ có phải là số nhát cắt không?', 'Is letter count the number of cuts?')],
              [q('RNA dẫn hoá thành DNA', 'The guide turns into DNA'), q('Ngắn đi thì có đổi loại phân tử không?', 'Does getting shorter change its kind?')]
            ],
            q('Giống như tìm người: chỉ biết tên “Nam” thì cả tỉnh có hàng nghìn. Biết đủ họ tên, ngày sinh, địa chỉ thì còn một.', 'Like looking for a person: with just “Nam” a province has thousands. With full name, birthday and address there is one.'),
            { svg: figC1, alt: q('Một đoạn dài và một đoạn ngắn.', 'A long piece and a short one.') }) },
          { type: 'chain', title: q('Cắt xong, tế bào tự vá', 'After the cut, the cell mends'), items: [
              { svg: figHaste, alt: q('Hai đầu DNA được dán lại.', 'Two DNA ends being joined.'), text: q('**Vá vội**: dán hai đầu lại, hay **rớt hoặc dư** vài chữ. Gene thường **hỏng**: đó là cách **tắt gene**.', '**In haste**: the ends are glued, often **losing or gaining** letters. The gene usually **breaks**: a way to **switch it off**.') },
              { svg: figCopy, alt: q('DNA mẫu ở trên, DNA cần vá ở dưới.', 'A template above, the DNA to mend below.'), text: q('**Vá theo mẫu**: đưa kèm một đoạn DNA lành, tế bào **chép theo**. Cách này đúng hơn nhưng **khó hơn**.', '**By template**: supply healthy DNA and the cell **copies it**. This is more exact but **harder**.') },
              { svg: figOff, alt: q('Hai đoạn DNA gần giống nhau và cây kéo.', 'Two similar DNA stretches and scissors.'), text: q('Chỗ nào **gần giống** cũng có thể bị **cắt nhầm**. Vì vậy sửa xong phải **đọc lại** bộ gene.', 'A place that is **nearly the same** may be **cut by mistake**. So the genome must be **read again** afterwards.') }
          ] },
          { type: 'check', question: mc('b12cp-c2', 'explain',
            q('Chữa bệnh hồng cầu hình liềm, người ta lấy tế bào gốc máu ra ngoài, sửa gene rồi mới truyền lại. Sao không tiêm thẳng kéo vào người?', 'For sickle cell disease, blood stem cells are taken out, edited, then returned. Why not inject the scissors straight in?'),
            [
              [q('Vì kim tiêm quá to', 'The needle is too big'), q('Kéo này to cỡ nào so với đầu kim?', 'How big is this tool beside a needle?')],
              [q('Vì kéo sợ ánh sáng', 'The tool hates light'), q('Bên trong cơ thể thì sáng hay tối?', 'Is it light or dark inside the body?')],
              [q('Vì ở ngoài thì kiểm tra được trước khi trả về, và khỏi đụng cơ quan khác', 'Because outside they can be checked first, and other organs are left alone'), q('Cắt nhầm thì bỏ mẻ tế bào ấy đi.', 'A bad batch can simply be thrown away.'), true],
              [q('Vì tế bào gốc của máu nằm trong cơ thể thì hoàn toàn không có chứa DNA để cho kéo cắt', 'Because blood stem cells have no DNA in them at all while they are still inside the body'), q('Ra ngoài thì DNA từ đâu mà có?', 'Then where does DNA come from outside?')]
            ],
            q('Người ta cũng đang thử tiêm thẳng, đưa kéo tới gan bằng hạt mỡ tí hon. Muốn vậy phải chắc kéo tới đúng cơ quan.', 'Direct injection is being tried too, carrying the tool to the liver in tiny fat droplets. It must then be sure to reach the right organ.'),
            { svg: figC2, alt: q('Ống máu và ống tiêm.', 'A blood tube and a syringe.') }) },
          { type: 'chain', title: q('Đã tới đâu, dừng ở đâu', 'How far, and where to stop'), items: [
              { svg: figMed, alt: q('Túi tế bào máu.', 'A bag of blood cells.'), text: q('Cuối năm **2023**, thuốc CRISPR đầu tiên được duyệt, chữa bệnh **hồng cầu hình liềm** bằng **tế bào của chính người bệnh**.', 'In late **2023** the first CRISPR medicine was approved. It treats **sickle cell disease** using **the patient’s own cells**.') },
              { svg: figLine, alt: q('Một người, một vạch đỏ, và đời sau.', 'One person, a red line, and the next generation.'), text: q('Sửa tế bào máu thì **dừng ở người đó**. Sửa **phôi** thì truyền cho **đời sau**, nên rất nhiều nước **cấm**.', 'Editing blood cells **stops with that person**. Editing an **embryo** reaches **later generations**, so very many countries **forbid** it.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gọi Cas9 là cây kéo cho dễ nhớ. Nay còn loại đổi thẳng từng chữ mà không cắt đứt cả hai mạch.', 'We call Cas9 scissors to make it easy. Newer tools change single letters without cutting both strands.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: kéo cắt ở đâu, và ai vá lại?', 'Ask: where do the scissors cut, and who mends it?') },
        keyPoints: [
          { svg: figCas, alt: q('RNA dẫn và Cas9.', 'Guide RNA and Cas9.'), text: q('RNA dẫn chỉ chỗ, Cas9 cắt.', 'Guide RNA points, Cas9 cuts.') },
          { svg: figHaste, alt: q('Vá vội.', 'Mended in haste.'), text: q('Vá vội thì gene thường hỏng.', 'Hasty mending usually breaks the gene.') },
          { svg: figCopy, alt: q('Vá theo mẫu.', 'Mended by template.'), text: q('Có mẫu thì gene được sửa theo mẫu.', 'With a template, the gene follows it.') }
        ],
        links: [
          { lesson: 'b12-gene', note: q('Con đã biết gene là dãy chữ, đọc theo bộ ba. Rớt một chữ là lệch cả câu.', 'You know a gene is letters read in threes. Lose one and the whole line shifts.') },
          { lesson: 'b12-mutation', note: q('Con đã biết đột biến là đổi chữ một cách tình cờ. Ở đây người ta đổi chữ có chủ ý.', 'You know mutations change letters by chance. Here people change them on purpose.') }
        ]
      },
      practice: {
        questions: [
          mc('b12cp-p1', 'find-error',
            q('Bạn nói: “Sửa gene trong tế bào máu của chú thì con chú sinh ra cũng khỏi bệnh luôn.” Nhầm ở đâu?', 'A friend says, “Fix the gene in my uncle’s blood cells and his future children will be free of it too.” Where is the slip?'),
            [
              [q('Con không nhận gene nào từ ba hết, tất cả gene của con đều lấy từ mẹ trong lúc còn ở trong bụng', 'Children get no genes at all from their father, they all come from the mother during pregnancy'), q('Vậy con giống ba ở điểm nào?', 'Then how can they look like Dad?')],
              [q('Không nhầm', 'There is no slip'), q('Tế bào máu có góp phần tạo ra em bé không?', 'Do blood cells go into making a baby?')],
              [q('Phải sửa cả da nữa', 'Skin must be fixed too'), q('Da có truyền gene cho con không?', 'Does skin pass genes on?')],
              [q('Con nhận gene qua tinh trùng, mà tinh trùng của chú chưa được sửa', 'Children get genes through sperm, and his sperm were not edited'), q('Sửa ở đâu thì dừng ở đó.', 'The change stays where it was made.'), true]
            ],
            q('Vì vậy trước khi sinh con, hai vợ chồng vẫn nên đi tư vấn di truyền, dù người bệnh đã được chữa khoẻ.', 'So the couple should still see a genetic counsellor before having children, even when the patient is well.'),
            { svg: figP1, alt: q('Ba và con.', 'A father and child.') }),
          mc('b12cp-p2', 'what-if',
            q('Một bệnh lặn: phải hỏng cả hai bản gene mới bệnh. Kéo chỉ sửa được một bản trong mỗi tế bào. Tế bào ấy thế nào?', 'A recessive disease needs both copies of a gene broken. The tool fixes just one copy in each cell. How does that cell fare?'),
            [
              [q('Vẫn bệnh y như cũ', 'Just as ill as before'), q('Người mang một bản hỏng có bệnh không?', 'Are carriers of one faulty copy ill?')],
              [q('Bệnh nặng gấp đôi', 'Twice as ill'), q('Thêm một bản lành thì tốt lên hay xấu đi?', 'Does a healthy copy help or harm?')],
              [q('Thường chạy ổn, vì một bản lành đã đủ dùng', 'Usually fine, since one healthy copy is enough'), q('Giống người lành mang gene bệnh.', 'Like a healthy carrier.'), true],
              [q('Chết ngay, vì hai bản gene bắt buộc phải giống hệt nhau từng chữ thì tế bào mới sống được', 'It dies at once, because the two copies must be identical letter by letter for a cell to live'), q('Người có nhóm máu AB thì hai bản có giống nhau không?', 'Are both copies alike in someone with blood group AB?')]
            ],
            q('Bệnh trội thì ngược lại: phải tắt đúng bản hỏng mà chừa bản lành, khó hơn nhiều.', 'With a dominant disease it is the reverse: the faulty copy must be shut off and the good one spared, which is much harder.'),
            { svg: figP2, alt: q('Hai bản gene.', 'Two copies of a gene.') }),
          mc('b12cp-p3', 'explain',
            q('Vi khuẩn lưu mẩu DNA virus ngay trong bộ gene của mình. Kéo Cas9 của nó sao không cắt luôn mẩu lưu ấy?', 'A bacterium keeps pieces of virus DNA in its own genome. Why does its Cas9 not cut those stored pieces?'),
            [
              [q('Vì kéo biết đó là nhà mình', 'It knows its own home'), q('Protein có biết suy nghĩ không?', 'Can a protein think?')],
              [q('Vì bên cạnh mẩu lưu không có hai chữ GG', 'Because there is no GG beside the stored piece'), q('Còn trên DNA virus thì có.', 'On the virus DNA there is.'), true],
              [q('Vì mẩu lưu ấy nằm quá sâu ở bên trong nhân tế bào nên kéo không cách nào chui vào tới nơi được', 'Because the stored piece lies so deep in the cell nucleus that the scissors cannot get in to it'), q('Vi khuẩn có nhân tế bào không?', 'Do bacteria have a nucleus?')],
              [q('Vì mẩu ấy bằng RNA', 'The piece is RNA'), q('Đề nói mẩu lưu làm bằng gì?', 'What does the question say it is made of?')]
            ],
            q('Hai chữ ấy là cách vi khuẩn phân biệt “của mình” và “của kẻ lạ”. Người dùng CRISPR cũng phải chịu luật này.', 'Those two letters are how the bacterium tells “mine” from “stranger”. People who use CRISPR are bound by the same rule.'),
            { svg: figP3, alt: q('Mẩu DNA lưu trong vi khuẩn.', 'A stored piece in a bacterium.') }),
          {
            id: 'b12cp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đưa CRISPR vào 500 tế bào. Có 80% bị cắt. Trong số bị cắt, 25% chép đúng theo mẫu. Bao nhiêu tế bào được sửa đúng?', 'CRISPR goes into 500 cells. 80% get cut. Of those cut, 25% copy the template correctly. How many cells are properly fixed?'),
            figure: { svg: figP4, alt: q('Sáu tế bào.', 'Six cells.') },
            answer: 100, tolerance: 0, unit: q('tế bào', 'cells'),
            commonErrors: [
              { value: 400, feedback: q('Đó là số tế bào bị cắt. Bao nhiêu trong đó chép đúng?', 'That is how many were cut. How many of them copied right?') },
              { value: 125, feedback: q('Con lấy 25% của cả 500. Có phải tế bào nào cũng bị cắt không?', 'You took 25% of all 500. Were they all cut?') }
            ],
            wrongFeedback: q('Làm từng bước: bị cắt trước, chép đúng sau.', 'One step at a time: cut first, then copied.'),
            hint: q('500 × 0,8 = 400. Rồi lấy một phần tư.', '500 × 0.8 = 400. Then take a quarter.'),
            explain: q('Cứ năm tế bào mới được một. Vì vậy phải lọc: giữ tế bào đúng, bỏ tế bào sai, trước khi dùng.', 'Just one in five. So the cells are sorted, keeping the good and dropping the bad, before use.')
          },
          {
            id: 'b12cp-p5', type: 'order', kind: 'predict',
            prompt: q('Các bước sửa một gene. Xếp thứ tự.', 'The steps of editing a gene. Put them in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Viết RNA dẫn khớp với gene cần sửa', 'Write a guide RNA that fits the gene') },
              { text: q('Đưa Cas9 và RNA dẫn vào tế bào', 'Put Cas9 and the guide into cells') },
              { text: q('Cas9 cắt cả hai mạch DNA', 'Cas9 cuts both DNA strands') },
              { text: q('Tế bào vá lại chỗ đứt', 'The cell mends the break') }
            ],
            wrongFeedback: q('Kéo cắt, còn vá là việc của ai?', 'The scissors cut. Who does the mending?'),
            hint: q('Viết, đưa, cắt, vá.', 'Write, deliver, cut, mend.'),
            explain: q('Còn bước thứ năm dễ quên: đọc lại DNA để biết đã sửa đúng chưa và có cắt nhầm nơi khác không.', 'There is an easily forgotten fifth step: read the DNA again to see whether it worked and whether anything else was cut.')
          },
          mc('b12cp-p6', 'compute',
            q('DNA có 4 loại chữ. Một đoạn dài 8 chữ có thể xếp được bao nhiêu kiểu khác nhau?', 'DNA has 4 kinds of letter. How many different arrangements can a stretch of 8 letters have?'),
            [
              [q('65 536 kiểu', '65 536'), q('Nhân 4 với chính nó, đủ tám lần.', 'Eight fours multiplied together.'), true],
              [q('32 kiểu', '32'), q('Con nhân hai số. Chữ thứ hai có mấy cách chọn cho mỗi chữ đầu?', 'You multiplied the two. For each first letter, how many second letters?')],
              [q('4 096 kiểu', '4 096'), q('Con tính 8 mũ 4. Cái nào là số chỗ, cái nào là số cách chọn?', 'You did 8 to the 4th. Which is the number of places, which of choices?')],
              [q('12 kiểu', '12'), q('Con cộng hai số.', 'You added them.')]
            ],
            q('Bộ gene người dài chừng 3 tỉ chữ, nên một đoạn ngắn như vậy gặp lại tới hàng chục nghìn chỗ.', 'The human genome is about 3 billion letters, so such a short stretch turns up in tens of thousands of places.'),
            { svg: figP6, alt: q('Bốn ô chữ.', 'Four letter tiles.') })
        ]
      },
      apply: {
        intro: q('Bộ đồ nghề rao trên mạng, ô Tìm trong máy tính, và một người cô.', 'A kit sold online, a Find box, and an aunt.'),
        questions: [
          mc('b12cp-a1', 'real-world',
            q('Trên mạng rao: “Bộ CRISPR tại nhà, tự tiêm vào tay, cơ bắp to gấp đôi.” Anh họ con định mua. Con khuyên gì?', 'An online advert: “Home CRISPR kit. Inject your arm and double your muscle.” Your cousin wants to buy it. What do you advise?'),
            [
              [q('Đừng mua: chưa có bằng chứng, dễ nhiễm trùng, cắt nhầm thì không lấy lại được', 'Do not: no proof, risk of infection, and a wrong cut cannot be undone'), q('Nhà nghiên cứu thật không bán kiểu đó.', 'Real researchers do not sell it like that.'), true],
              [q('Cứ mua một bộ tiêm thử một bên tay trước, thấy ổn sau vài ngày rồi hãy tiêm nốt bên còn lại', 'Buy one and try it on one arm first, and if all is well in a few days inject the other arm'), q('Cắt nhầm gene thì vài ngày có lộ ra không?', 'Would a wrong cut show in a few days?')],
              [q('Mua loại đắt hơn cho chắc', 'Buy a dearer one'), q('Giá có nói lên đã thử nghiệm chưa?', 'Does price tell you it was tested?')],
              [q('Uống thay vì tiêm', 'Drink it instead'), q('Protein vào dạ dày thì ra sao?', 'What does the stomach do to protein?')]
            ],
            q('Lỡ tiêm rồi thì giữ lại vỏ hộp và đi bệnh viện, nhất là khi sưng đỏ, sốt. Muốn cơ khoẻ thì tập và ăn đủ.', 'If it has already been injected, keep the box and go to hospital, above all with swelling or fever. For stronger muscles, train and eat well.'),
            { svg: figA1, alt: q('Hộp hàng và ống tiêm.', 'A parcel and a syringe.') }),
          mc('b12cp-a2', 'connect',
            q('Trong máy tính, con gõ một câu vào ô Tìm. Máy nhảy tới đúng dòng có câu ấy giữa cả nghìn trang. Giống điều gì trong bài?', 'On a computer you type a sentence into Find. It jumps to the very line among a thousand pages. What in the lesson is this like?'),
            [
              [q('Tế bào dán vội hai đầu', 'The cell gluing ends in haste'), q('Ở đây có chỗ nào bị đứt không?', 'Is anything broken here?')],
              [q('Truyền máu cho người bệnh', 'A blood transfusion'), q('Có gì được cho thêm vào không?', 'Is anything being added?')],
              [q('Gene bệnh truyền sang con', 'A disease gene passed to a child'), q('Có ai nhận lại gì từ ai không?', 'Is anyone inheriting anything?')],
              [q('RNA dẫn dò dọc DNA cho tới khi gặp đúng dãy chữ bắt cặp với nó', 'A guide RNA scanning DNA until it meets the letters that pair with it'), q('Câu cần tìm chính là RNA dẫn.', 'The search text is the guide RNA.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: máy tính tìm rồi thay đúng y lệnh. Còn trong tế bào, thay thành gì là do tế bào vá.', 'The picture breaks at one point: a computer replaces exactly as told. In a cell, the outcome depends on how the cell mends it.'),
            { svg: figA2, alt: q('Kính lúp tìm kiếm.', 'A search magnifier.') }),
          {
            id: 'b12cp-a3', type: 'open', kind: 'explain',
            prompt: q('Em họ bị tan máu bẩm sinh, tháng nào cũng truyền máu. Cô nói: “Nghe nói sửa gene là khỏi. Chắc cô bán nhà, ngưng truyền máu, đi chữa.” Con nói gì?', 'Your little cousin has thalassaemia and needs blood every month. Your aunt says, “They say gene editing cures it. I may sell the house, stop the transfusions and go.” What do you say?'),
            figure: { svg: figA3, alt: q('Một giọt máu.', 'A drop of blood.') },
            points: [
              q('Hiểu cô thương em, và nói thuốc ấy có thật.', 'Show you see how much she cares, and say the treatment is real.'),
              q('Nói: mới có ở ít nơi, rất đắt, không phải ai cũng hợp, và có rủi ro.', 'Say it exists in few places, costs a fortune, does not suit all, and has risks.'),
              q('Đừng ngưng truyền máu, hỏi bác sĩ huyết học trước khi bán gì.', 'Do not stop the transfusions; ask the blood doctor before selling anything.')
            ],
            model: q('Con biết cô thương em lắm. Thuốc sửa gene có thật cô ạ, nhưng mới vài nước làm, giá rất cao, mà em còn phải đủ điều kiện. Mình đừng ngưng truyền máu, ngưng là em nguy hiểm. Cô con mình hỏi bác sĩ huyết học trước, xem có cách nào hợp với em.', 'I know how much you love your child. The treatment is real, but few countries offer it, it costs a fortune, and not every patient qualifies. Please do not stop the transfusions; that is dangerous. Let us ask the blood doctor first what would suit.'),
            explain: q('Ghép tế bào gốc từ người thân hợp cũng có thể chữa bệnh này. Ai rao “sửa gene bao khỏi” rồi đòi tiền trước là lừa.', 'A stem cell transplant from a matching relative can also treat this disease. Anyone promising a sure gene cure for money up front is a cheat.')
          }
        ],
        mission: q('Hỏi cả nhà ba câu: có nên sửa gene để chữa bệnh? Để con cao hơn? Để đổi màu mắt? Ghi lại ai đồng ý câu nào và lý do. Vạch ranh giới của nhà mình nằm ở đâu?', 'Ask your family three questions: should we edit genes to cure disease? To make children taller? To change eye colour? Note who agrees with which, and why. Where does your family draw the line?')
      },
      review: {
        cards: [
          { id: 'b12cp-r1', front: q('Cái gì chỉ chỗ cho Cas9 cắt?', 'What tells Cas9 where to cut?'), back: q('RNA dẫn.', 'The guide RNA.') },
          { id: 'b12cp-r2', front: q('Bên cạnh chỗ cắt phải có gì?', 'What must be beside the cutting site?'), back: q('Hai chữ GG.', 'The letters GG.') },
          { id: 'b12cp-r3', front: q('Muốn tắt một gene thì làm sao?', 'How do you switch a gene off?'), back: q('Cắt rồi để tế bào vá vội.', 'Cut it and let the cell mend in haste.') },
          { id: 'b12cp-r4', front: q('Muốn sửa đúng ý thì cần thêm gì?', 'What more is needed for an exact fix?'), back: q('Một đoạn DNA mẫu.', 'A template piece of DNA.') },
          { id: 'b12cp-r5', front: q('Vì sao sửa phôi bị cấm ở nhiều nước?', 'Why do many countries forbid editing embryos?'), back: q('Vì thay đổi truyền sang đời sau.', 'Because the change passes to later generations.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
