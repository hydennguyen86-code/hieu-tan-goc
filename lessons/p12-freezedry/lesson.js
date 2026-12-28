/* Lesson: p12-freezedry — Thăng hoa, điểm ba và sấy thăng hoa (Vật lí 12, vật lí nhiệt, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-freezedry/pressure-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#7dd3fc';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function berry(x, c, seed) { return '<path d="M' + (x - 24) + ',50 Q' + x + ',36 ' + (x + 24) + ',50 Q' + (x + 22) + ',76 ' + x + ',94 Q' + (x - 22) + ',76 ' + (x - 24) + ',50 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 12) + ',44 L' + x + ',34 L' + (x + 12) + ',44', GN, 5) + [[-10, 58], [8, 56], [-2, 70], [10, 70], [0, 82]].map(function (d) { return '<circle cx="' + (x + d[0]) + '" cy="' + d[1] + '" r="' + (seed === 'hole' ? 3.6 : 2) + '" fill="' + (seed === 'ice' ? SK : seed === 'hole' ? '#fff' : '#fde68a') + '"/>'; }).join(''); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(berry(84, '#ef4444') + sep(130) + big(265, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSub = centred(rect(60, 66, 44, 24, SK) + ball(68, 48, 5, SK) + ball(90, 40, 5, SK) + ball(104, 52, 5, SK) + path('M82,62 V50', INK, 3), 116);
  var figTriple = centred(path('M58,92 H132 M58,92 V34', INK, 4) + path('M60,88 Q82,82 90,70 Q108,58 128,38', BL, 4) + path('M90,70 V36', BL, 4) + ball(90, 70, 6, RD), 105);
  var figCo = centred(rect(64, 58, 40, 32, '#f8fafc', 5) + path('M58,92 H112', INK, 4) + path('M74,50 Q68,44 74,38 M88,50 Q82,44 88,38 M102,50 Q96,44 102,38', GY, 4), 115);

  /* learning part 2 */
  var figFreeze = centred(berry(84, '#fca5a5', 'ice'), 116);
  var figPump = centred(rect(58, 38, 60, 52, '#fff', 6) + ball(78, 72, 9, '#ef4444') + ball(100, 72, 9, '#ef4444') + path('M66,86 H110', OR, 4) + path('M118,52 H146 M138,44 L148,52 L138,60', BL, 4), 97);
  var figHoles = centred(berry(84, '#ef4444', 'hole'), 116);

  /* learning part 3 */
  var figKeep = centred(rect(60, 42, 40, 50, '#fef3c7', 4) + path('M60,52 H100', INK, 3) + ball(80, 72, 9, '#ef4444'), 120);
  var figCost = centred(ball(84, 64, 25, '#fff') + path('M84,64 V48 M84,64 L96,70', INK, 4), 116);

  /* questions */
  var figC1 = card(path('M64,42 L70,92 H104 L110,42', INK, 4) + rect(78, 72, 18, 16, '#f8fafc', 3) + path('M68,58 H106', BL, 4) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figC2 = card(rect(58, 38, 60, 52, '#fff', 6) + ball(88, 58, 10, '#ef4444') + path('M66,82 H110', OR, 5) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP1 = card(rect(62, 40, 44, 52, '#fef3c7', 4) + path('M62,50 H106', INK, 3) + '<ellipse cx="76" cy="66" rx="7" ry="4" fill="' + GN + '"/><ellipse cx="92" cy="78" rx="7" ry="4" fill="' + GN + '"/>' + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP2 = card(rect(58, 38, 60, 52, '#fff', 6) + ball(88, 66, 10, '#ef4444') + path('M118,52 H148', GY, 4) + path('M126,42 L142,62 M142,42 L126,62', RD, 5) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figP3 = card(rect(60, 46, 42, 42, SK, 5) + path('M112,67 H130 M123,60 L131,67 L123,74', INK, 4) + rect(142, 58, 20, 20, SK, 3) + sep(182) + big(291, 84, '?', RED, 54), 126);
  var figP4 = card(path('M60,60 H124 L116,90 H68 Z', '#475569', 4) + ball(76, 50, 9, '#ef4444') + ball(94, 46, 9, '#ef4444') + ball(110, 50, 9, '#ef4444') + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 40, 26, 26, SK, 3) + rect(90, 40, 26, 26, SK, 3) + path('M58,84 L68,76 L78,90 L88,76 L98,90 L108,76 L118,84', OR, 4) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M56,80 V62 H72 L84,42 H118 L132,62 H146 V80 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(76, 82, 9, '#475569') + ball(126, 82, 9, '#475569') + rect(92, 52, 20, 14, '#e2e8f0', 2) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figA2 = card(rect(60, 46, 20, 20, '#ef4444') + rect(86, 46, 20, 20, '#ef4444') + rect(112, 46, 20, 20, '#ef4444') + rect(60, 72, 20, 20, '#ef4444') + rect(86, 72, 20, 20, '#ef4444') + rect(112, 72, 20, 20, '#ef4444') + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figA3 = card(rect(70, 54, 32, 38, '#bbf7d0', 6) + rect(78, 34, 16, 14, RD, 2) + rect(78, 70, 14, 14, '#f8fafc', 2) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figSummary = centred(rect(60, 66, 44, 24, SK) + ball(68, 48, 5, SK) + ball(90, 40, 5, SK) + ball(104, 52, 5, SK) + path('M82,62 V50', INK, 3), 116);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-freezedry',
    version: 1,
    minutes: 45,
    summary: q('Dưới khoảng 6 mbar, nước đá ấm lên thì thành thẳng hơi. Sấy thăng hoa lấy nước ra kiểu đó nên món ăn giữ nguyên hình.', 'Below about 6 mbar, warming ice turns straight to vapour. Freeze-drying takes water out that way, so food keeps its shape.'),
    terms: [q('thăng hoa', 'sublimation'), q('điểm ba', 'triple point'), q('sấy thăng hoa', 'freeze-drying'), q('đá khô', 'dry ice')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'ĂN KHỎE SỐNG LÂU', verified: '2026-12-27', title: q('Sấy thăng hoa: vì sao đồ sấy vẫn giữ chất như tươi?', 'Freeze-drying: why it keeps food like fresh (Vietnamese)'), url: 'https://www.youtube.com/watch?v=-nGC1xV9Itw' },
      { kind: 'video', lang: 'en', source: 'Blue Alpine Freeze Dryers', verified: '2026-12-27', title: q('Sấy thăng hoa là gì, máy chạy thế nào (tiếng Anh)', 'What is freeze-drying and how does it work?'), url: 'https://www.youtube.com/watch?v=3Imvv5IJUvY' }
    ],
    steps: {
      hook: {
        scenario: q('Mở gói dâu sấy: trái nào cũng đỏ, tròn y như mới hái, mà nhẹ bẫng và giòn rụm. Nho khô thì lại nhăn nheo.', 'You open a packet of dried strawberries: each is red and round as if just picked, yet weightless and crisp. Raisins are all wrinkles.'),
        prompt: q('Nước đã rời trái dâu bằng cách nào?', 'How did the water leave the berry?'),
        figure: { svg: figHook, alt: q('Trái dâu.', 'A strawberry.') },
        options: [
          { text: q('Người ta ép cho nước chảy ra', 'It was squeezed out') },
          { text: q('Phơi nắng thật lâu', 'It sat in the sun for ages') },
          { text: q('Đông thành đá rồi bay thẳng thành hơi', 'It froze, then flew off as vapour') }
        ],
        answer: 2,
        reveal: q('Trái dâu được đông cứng, rồi đặt trong buồng hút gần hết không khí. Ở đó nước đá thành thẳng hơi, không qua thể lỏng. Không có nước chảy kéo thịt quả co lại nên trái dâu giữ nguyên hình. Nho phơi nắng thì nước lỏng rút dần, vỏ co theo và nhăn.', 'The berry is frozen, then put in a chamber with most air pumped out. There ice turns straight to vapour, skipping liquid. With no liquid pulling the flesh inward, it keeps its shape. In sun-dried grapes liquid water draws out slowly and the skin shrinks and wrinkles.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-freezedry/pressure-lab',
        tasks: [
          { id: 'p12fd-t1', auto: true, text: q('Mở Đổi thể kiểu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which change of state. Get 4 cases right on the first guess.') },
          { id: 'p12fd-t2', auto: true, text: q('Mở Buồng áp suất. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The pressure chamber. Get 4 cases right on the first guess.') },
          { id: 'p12fd-t3', auto: false, text: q('Tìm trong bếp hay siêu thị một món ghi “sấy thăng hoa” hoặc “sấy lạnh”. Nó nhẹ, xốp hay dai? Kể rồi đánh dấu.', 'Find something in the kitchen or shop marked “freeze-dried”. Is it light, airy or chewy? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bỏ qua thể lỏng', 'Skipping the liquid'), items: [
              { svg: figSub, alt: q('Hạt bay lên từ cục đá.', 'Particles rising off ice.'), text: q('**Thăng hoa**: chất rắn **thành thẳng hơi**, không qua thể lỏng. Các hạt ở mặt ngoài **bứt ra** dần.', '**Sublimation**: a solid turns **straight to gas** with no liquid stage. Particles at the surface **break away** bit by bit.') },
              { svg: figTriple, alt: q('Đồ thị có một điểm đỏ.', 'A graph with a red point.'), text: q('Với nước, mốc là khoảng **6 mbar**, chưa tới một phần trăm khí trời. Thấp hơn mốc đó, **không có nước lỏng**.', 'For water the mark is about **6 mbar**, under a hundredth of normal air. Below it there is **no liquid water**.') },
              { svg: figCo, alt: q('Cục đá khô bốc hơi.', 'Dry ice giving off gas.'), text: q('Mốc của CO₂ **cao gấp năm lần** khí trời. Vì vậy **đá khô** ngoài phòng không chảy mà **thành khí luôn**.', 'For CO₂ the mark is **five times normal air pressure**. So **dry ice** in a room never melts; it **goes straight to gas**.') }
          ] },
          { type: 'check', question: mc('p12fd-c1', 'predict',
            q('Trên sân khấu, người ta thả đá khô vào thau nước ấm. Một làn khói trắng tràn ra sàn. Khói trắng ấy là gì?', 'On stage, dry ice goes into a tub of warm water. White fog spills over the floor. What is that white fog?'),
            [
              [q('Khí CO₂: chất khí này có màu trắng đục nên cứ thoát ra khỏi cục đá là mắt thấy ngay', 'It is CO₂: the gas is milky white, so you can see it as soon as it leaves the lump'), q('Con thở ra CO₂. Con có thấy nó trắng không?', 'You breathe out CO₂. Do you see it as white?')],
              [q('Giọt nước li ti, do hơi nước gặp lạnh mà đọng lại', 'Tiny water droplets, formed as vapour meets the cold'), q('Giống đám sương lúc con mở ngăn đông.', 'Just like the mist when you open a freezer.'), true],
              [q('Bột đá khô vỡ vụn', 'Crumbs of dry ice'), q('Hứng tay vào, tay ướt hay dính bột?', 'Hold out a hand: is it wet or powdery?')],
              [q('Khói thật sự: nước ấm làm cục đá khô cháy âm ỉ từ bên trong nên khói bay ra', 'It is real smoke: warm water makes the lump smoulder inside, so smoke pours out'), q('Có ngọn lửa hay mùi khét nào không?', 'Is there any flame or burnt smell?')]
            ],
            q('CO₂ trong suốt, nặng hơn không khí nên chìm xuống sàn và kéo làn sương đi theo.', 'CO₂ is clear and heavier than air, so it sinks to the floor and drags the mist along.'),
            { svg: figC1, alt: q('Cục đá khô trong ly nước.', 'Dry ice in a glass of water.') }) },
          { type: 'chain', title: q('Bên trong máy sấy', 'Inside the dryer'), items: [
              { svg: figFreeze, alt: q('Trái dâu có tinh thể đá.', 'A berry with ice crystals.'), text: q('**Đông cứng** trước. Nước thành tinh thể đá, **nằm yên** trong thịt quả.', '**Freeze** first. Water becomes ice crystals that **stay put** in the flesh.') },
              { svg: figPump, alt: q('Buồng sấy nối với bơm.', 'A chamber joined to a pump.'), text: q('**Hút không khí** xuống dưới mốc, rồi **sưởi thật nhẹ**. Đá bay ra, đọng lại trên một **ống rất lạnh**.', '**Pump air out** to below the mark, then **warm very gently**. Ice flies off and settles on a **very cold pipe**.') },
              { svg: figHoles, alt: q('Trái dâu có các lỗ nhỏ.', 'A berry with tiny holes.'), text: q('Chỗ đá từng nằm thành **lỗ rỗng**. Trái dâu **giữ hình**, xốp, gặp nước là hút lại ngay.', 'Where ice lay there are now **tiny holes**. The berry **keeps its form**, light, and soaks water back up at once.') }
          ] },
          { type: 'check', question: mc('p12fd-c2', 'explain',
            q('Máy sấy cố giữ trái dâu đông cứng. Vậy mà bên dưới khay lại có dây sưởi. Vì sao?', 'The dryer works to keep the berries frozen. Yet there is a heater under the tray. Why?'),
            [
              [q('Để dâu chín ngọt hơn', 'To ripen the berries'), q('Trái đang đông cứng có chín thêm được không?', 'Can a frozen berry ripen?')],
              [q('Để diệt vi khuẩn', 'To kill germs'), q('Vẫn dưới 0 °C thì diệt được gì?', 'What could that kill below 0 °C?')],
              [q('Vì đá lấy nhiệt khi thành hơi, không sưởi thì nó càng lạnh và bay rất chậm', 'Because ice takes in heat as it turns to vapour; unheated, it grows colder and slows down'), q('Sưởi vừa đủ bù phần nhiệt bị lấy đi.', 'The heater just makes up for the heat taken.'), true],
              [q('Vì người ta muốn đá tan ra thành nước trước đã rồi sau đó mới cho nước ấy sôi lên', 'Because they want the ice to melt into water first and then to boil that water away'), q('Nếu có nước lỏng thì trái dâu còn giữ dáng không?', 'With liquid water, would the berry keep its shape?')]
            ],
            q('Tan ra 334 kJ, rồi thành hơi chừng 2 500 kJ: mỗi ki-lô-gam đá phải trả cả hai khoản cùng lúc.', '334 kJ to melt plus about 2 500 kJ to vaporise: each kilogram of ice pays both bills at once.'),
            { svg: figC2, alt: q('Trái dâu trong buồng có dây sưởi.', 'A berry in a chamber with a heater.') }) },
          { type: 'chain', title: q('Được gì, mất gì', 'What you gain, what you pay'), items: [
              { svg: figKeep, alt: q('Gói dâu sấy kín.', 'A sealed packet of berries.'), text: q('Không bị nấu nóng nên **mùi vị, vitamin** còn nhiều. Khô nên vi khuẩn **không lớn được**.', 'Never cooked, so much **flavour and vitamins** stay. Dry, so germs **cannot grow**.') },
              { svg: figCost, alt: q('Cái đồng hồ.', 'A clock.'), text: q('Đổi lại, một mẻ mất **cả ngày** và **tốn nhiều điện**. Hở bao là đồ **hút ẩm**, ỉu ngay.', 'In return a batch takes **about a day** and **much power**. Left open, a packet **draws damp** and goes limp.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Mốc 6 mbar tính cho riêng hơi nước. Ngăn đông rất khô nên phần hơi nước còn thấp hơn mốc, dù khí trời vẫn đủ.', 'The 6 mbar counts water vapour alone. Freezer air is so dry that its vapour is below the mark, though total pressure is normal.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất này đang ở nhiệt độ nào, áp suất nào?', 'Ask: what temperature and what pressure is this substance at?') },
        keyPoints: [
          { svg: figSub, alt: q('Đá thành hơi.', 'Ice to vapour.'), text: q('Thăng hoa: rắn thành hơi, không qua lỏng.', 'Sublimation: solid to gas with no liquid.') },
          { svg: figTriple, alt: q('Mốc áp suất.', 'The pressure mark.'), text: q('Dưới khoảng 6 mbar, nước không ở thể lỏng.', 'Below about 6 mbar water is never liquid.') },
          { svg: figHoles, alt: q('Trái dâu xốp.', 'An airy berry.'), text: q('Đá đi, lỗ rỗng ở lại, hình không đổi.', 'Ice goes, holes stay, shape is kept.') }
        ],
        links: [
          { lesson: 'p12-latent', note: q('Con đã tính nhiệt nóng chảy và nhiệt hoá hơi. Thăng hoa trả cả hai khoản cùng một lúc.', 'You worked out heats of melting and vaporising. Sublimation pays both at once.') },
          { lesson: 'p12-states', note: q('Con đã biết áp suất đổi thì điểm sôi đổi. Bài này hạ áp suất tới mức thể lỏng biến mất.', 'You know pressure shifts the boiling point. Here we lower it until the liquid disappears.') }
        ]
      },
      practice: {
        questions: [
          mc('p12fd-p1', 'find-error',
            q('Bạn nói: “Đồ sấy thăng hoa khô queo, vi khuẩn chết sạch. Pha nước vào rồi để tới mai ăn cũng được.” Nhầm ở đâu?', 'A friend says, “Freeze-dried food is bone dry, so its germs are all dead. Add water today and eat it tomorrow.” Where is the slip?'),
            [
              [q('Đồ sấy thăng hoa vẫn còn nhiều nước bên trong lắm, chỉ là mắt mình không nhìn ra thôi', 'Freeze-dried food is still full of water inside; it is just that our eyes cannot see it'), q('Sao nó nhẹ bẫng và giòn?', 'Then why is it so light and crisp?')],
              [q('Không nhầm gì cả', 'There is no slip'), q('Phòng thí nghiệm cất vi khuẩn sống bằng cách nào?', 'How do labs store live bacteria?')],
              [q('Pha nước thì mất ngon', 'Water spoils the taste'), q('Có phải lúc nào cũng dở không?', 'Is it always worse?')],
              [q('Nhiều vi khuẩn chỉ nằm chờ, có nước là lớn tiếp', 'Many germs are just waiting, and grow once wet'), q('Khô làm chúng ngừng lớn, chưa chắc đã chết.', 'Dryness stops growth; it may not kill.'), true]
            ],
            q('Người ta còn dùng chính cách này để cất vi khuẩn sống và vắc-xin. Đã pha nước thì ăn liền, hoặc cất ngăn mát.', 'This very method stores live bacteria and vaccines. Once wetted, eat it soon or keep it in the fridge.'),
            { svg: figP1, alt: q('Gói đồ khô có vi khuẩn.', 'A packet with germs.') }),
          mc('p12fd-p2', 'what-if',
            q('Đang sấy nửa chừng thì bơm hỏng, không khí tràn vào buồng. Dây sưởi vẫn chạy. Mẻ dâu sẽ ra sao?', 'Halfway through, the pump fails and air rushes in. The heater keeps running. What happens to the berries?'),
            [
              [q('Khô nhanh hơn', 'They dry faster'), q('Không khí ùa vào có giúp hạt nước bứt ra không?', 'Does the inrushing air help particles escape?')],
              [q('Đông cứng hơn', 'They freeze harder'), q('Dây sưởi đang làm gì?', 'What is the heater doing?')],
              [q('Đá tan thành nước, trái dâu xẹp và nhũn', 'The ice melts and the berries sag into mush'), q('Áp suất cao trở lại thì thể lỏng cũng quay lại.', 'With pressure back up, liquid is possible again.'), true],
              [q('Không có gì khác, vì nước đã đông thành đá một lần rồi thì cứ ở mãi thể rắn như vậy', 'Nothing changes, because once water has frozen it stays solid like that for good'), q('Đá trong ly của con có rắn mãi không?', 'Does the ice in your glass stay solid for good?')]
            ],
            q('Vì vậy máy sấy lớn thường có bơm dự phòng. Mẻ vắc-xin hỏng kiểu này là phải bỏ hết.', 'So large dryers often have a spare pump. A batch of vaccine ruined this way is thrown out.'),
            { svg: figP2, alt: q('Buồng sấy bị hỏng bơm.', 'A dryer with a broken pump.') }),
          mc('p12fd-p3', 'explain',
            q('Viên đá bỏ quên trong ngăn đông ba tháng thì nhỏ hẳn lại. Suốt thời gian ấy tủ chưa hề mất điện. Vì sao?', 'An ice cube forgotten in the freezer for three months has shrunk a lot. The power never went off. Why?'),
            [
              [q('Vì đá bị nén', 'Because it was squashed'), q('Có gì đè lên nó không?', 'Was anything pressing on it?')],
              [q('Vì hạt nước cứ bứt dần khỏi mặt đá vào không khí khô', 'Because water particles kept leaving its surface into the dry air'), q('Chậm, nhưng ba tháng là đủ thấy.', 'Slow, but three months is enough to notice.'), true],
              [q('Vì mỗi đêm nó lén tan ra một ít rồi chảy xuống đáy tủ mà không ai trong nhà để ý thấy', 'Because each night a little of it secretly melted and ran to the bottom without anyone noticing'), q('Ở −18 °C thì nước có lỏng được không?', 'Can water be liquid at −18 °C?')],
              [q('Vì tủ hút nước đá', 'The freezer eats ice'), q('Cơ chế nào làm được việc đó?', 'What could do that?')]
            ],
            q('Miếng thịt gói hở bị khô trắng từng mảng cũng do vậy, gọi là cháy lạnh. Gói kín thì đỡ hẳn.', 'Loosely wrapped meat gets dry white patches the same way, called freezer burn. Tight wrapping helps a lot.'),
            { svg: figP3, alt: q('Viên đá nhỏ dần.', 'An ice cube shrinking.') }),
          {
            id: 'p12fd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Rổ dâu tươi 250 g, trong đó 88% là nước. Sấy tới khi hết sạch nước thì còn mấy gam?', 'A basket holds 250 g of fresh strawberries, 88% of it water. Dried until all the water is gone, how many grams are left?'),
            figure: { svg: figP4, alt: q('Rổ dâu.', 'A basket of strawberries.') },
            answer: 30, tolerance: 0, unit: q('gam', 'grams'),
            commonErrors: [
              { value: 220, feedback: q('Đó là phần nước đã bay đi.', 'That is the water that left.') },
              { value: 162, feedback: q('Con trừ số phần trăm khỏi số gam. Tính 88% của 250 trước đã.', 'You took a percentage away from grams. Find 88% of 250 first.') }
            ],
            wrongFeedback: q('Phần không phải nước chiếm bao nhiêu phần trăm?', 'What percentage is not water?'),
            hint: q('100% − 88% = 12%. Lấy 12% của 250.', '100% − 88% = 12%. Take 12% of 250.'),
            explain: q('12% của 250 là 30. Vì vậy gói dâu sấy bé xíu mà giá bằng cả rổ dâu.', '12% of 250 is 30. That is why a tiny packet costs as much as a whole basket.')
          },
          {
            id: 'p12fd-p5', type: 'order', kind: 'predict',
            prompt: q('Làm dâu sấy thăng hoa. Xếp các bước.', 'Making freeze-dried strawberries. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Làm trái dâu đông cứng', 'Freeze the berries solid') },
              { text: q('Hút không khí ra khỏi buồng', 'Pump the air out of the chamber') },
              { text: q('Sưởi nhẹ cho đá thành hơi', 'Warm gently so ice turns to vapour') },
              { text: q('Đóng gói kín kèm gói hút ẩm', 'Seal in packets with a drying sachet') }
            ],
            wrongFeedback: q('Có đá rồi mới có gì để bay thẳng.', 'There must be ice before it can skip the liquid.'),
            hint: q('Đông, hút, sưởi, gói.', 'Freeze, pump, warm, pack.'),
            explain: q('Hút trước khi đông thì nước trong trái sôi lên, trái dâu phồng rồi xẹp.', 'Pump before freezing and the water inside boils: the berry swells, then collapses.')
          },
          mc('p12fd-p6', 'compute',
            q('Mỗi ki-lô-gam đá cần chừng 0,8 kWh nhiệt để thành hơi. Trong buồng có 9 kg đá, dây sưởi 600 W. Mất ít nhất mấy giờ?', 'Each kilogram of ice needs about 0.8 kWh of heat to turn to vapour. The chamber holds 9 kg of ice and a 600 W heater. At least how many hours does it take?'),
            [
              [q('12 giờ', '12 hours'), q('7,2 kWh chia cho 0,6 kW.', '7.2 kWh divided by 0.6 kW.'), true],
              [q('7,2 giờ', '7.2 hours'), q('Đó là số kWh nhiệt cần dùng. Chia cho công suất nữa.', 'That is the heat in kWh. Now divide by the power.')],
              [q('15 giờ', '15 hours'), q('Con quên nhân với 0,8 kWh.', 'You left out the 0.8 kWh.')],
              [q('1,2 giờ', '1.2 hours'), q('Đổi 600 W ra kilôoát lại xem.', 'Check how you changed 600 W to kilowatts.')]
            ],
            q('Thật ra còn lâu hơn, vì hơi phải len qua những lỗ rất nhỏ. Thêm điện cho bơm và máy lạnh nên đồ sấy kiểu này đắt.', 'In truth it takes longer, as vapour must squeeze through tiny pores. Add power for the pump and chiller and you see why this food is dear.'),
            { svg: figP6, alt: q('Đá trên dây sưởi.', 'Ice above a heater.') })
        ]
      },
      apply: {
        intro: q('Hộp đá khô trong xe, rạp phim lúc tan, và một cái chai nguy hiểm.', 'Dry ice in a car, a cinema emptying, and a dangerous bottle.'),
        questions: [
          mc('p12fd-a1', 'real-world',
            q('Tiệm gửi bánh kem kèm một hộp đá khô. Nhà con đi xe hơi về, mất một tiếng. Con nhắc cả nhà điều gì?', 'The shop packs your ice-cream cake with a box of dry ice. The drive home takes an hour. What do you remind everyone?'),
            [
              [q('Mở hé cửa kính, hộp đừng đậy kín, đừng sờ tay trần', 'Keep a window open, leave the box vented, no bare hands'), q('Khí thoát ra được thì không ai bị ngạt.', 'With gas free to leave, nobody is smothered.'), true],
              [q('Dán băng keo thật kín quanh hộp để hơi lạnh không thoát ra chút nào trên đường về', 'Tape the box up tight all round so that none of the cold can leak out on the way'), q('Hơi sinh ra liên tục thì hộp kín sẽ ra sao?', 'Gas keeps forming. What happens to a sealed box?')],
              [q('Đóng cửa, ngủ một giấc', 'Shut the windows and nap'), q('CO₂ dồn lại trong xe thì sao?', 'What if CO₂ builds up in the car?')],
              [q('Ngậm thử một mẩu', 'Suck a small piece'), q('Nó lạnh −78 °C đó.', 'It is at −78 °C.')]
            ],
            q('Thấy nhức đầu, thở gấp thì dừng xe, ra ngoài ngay. Về nhà để đá khô tan hết ở chỗ thoáng, xa trẻ nhỏ và vật nuôi, đừng đổ vào bồn rửa.', 'If anyone gets a headache or breathes fast, stop and get out at once. At home let it vanish somewhere airy, away from small children and pets, not in the sink.'),
            { svg: figA1, alt: q('Xe hơi chở hộp đá khô.', 'A car carrying dry ice.') }),
          mc('p12fd-a2', 'connect',
            q('Hết phim, khán giả đứng dậy ra về. Ghế vẫn đứng nguyên từng hàng, chỉ là trống. Giống điều gì trong bài?', 'The film ends and the audience walks out. The seats still stand in their rows, just empty. What in the lesson is this like?'),
            [
              [q('Đá khô trong thau nước', 'Dry ice in a tub'), q('Trong thau có cái khung nào ở lại không?', 'Does the tub keep any framework?')],
              [q('Vi khuẩn nằm chờ', 'Germs lying in wait'), q('Ở đây ai rời đi, ai ở lại?', 'Who leaves here, and who stays?')],
              [q('Cây kem chảy', 'A melting lolly'), q('Kem chảy rồi có còn dáng cũ không?', 'Does a melted lolly keep its form?')],
              [q('Nước rời trái dâu mà khung trái dâu không sập', 'Water leaves the berry and its frame does not collapse'), q('Người là nước, dãy ghế là khung.', 'The people are water; the seats are the frame.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: khán giả đi ra vài phút là xong, còn nước phải mất cả ngày vì lối ra rất hẹp.', 'The picture breaks at one point: a cinema empties in minutes, but water needs a whole day because its way out is so narrow.'),
            { svg: figA2, alt: q('Dãy ghế trống.', 'Rows of empty seats.') }),
          {
            id: 'p12fd-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con định bỏ đá khô vào chai nước ngọt, vặn chặt nắp rồi quay clip “bom khói”. Con nói gì?', 'A friend plans to drop dry ice into a soda bottle, screw the cap on tight and film a “smoke bomb”. What do you say?'),
            figure: { svg: figA3, alt: q('Chai nhựa có đá khô.', 'A bottle with dry ice.') },
            points: [
              q('Ngăn lại ngay, đừng để ai vặn nắp.', 'Stop it at once; nobody closes the cap.'),
              q('Nói rõ: khí sinh ra không có lối thoát, chai nổ văng mảnh vào mặt.', 'Explain: trapped gas bursts the bottle and throws bits at faces.'),
              q('Bày cách khác: tô mở, ngoài sân, có người lớn.', 'Offer another way: open bowl, outdoors, with an adult.')
            ],
            model: q('Khoan, đừng vặn nắp! Đá khô thành khí nhiều gấp mấy trăm lần, chai chịu không nổi đâu, nổ là mảnh nhựa bay vô mắt đó. Muốn quay khói thì mình bỏ vô tô nước ấm ngoài sân, nhờ ba gắp giùm bằng kẹp. Khói tràn ra bàn lên hình còn đẹp hơn nhiều.', 'Wait, leave that cap off! Dry ice turns into hundreds of times more gas and the bottle cannot take it. Bits of plastic could hit our eyes. For smoke, let us use an open bowl of warm water in the yard, and ask Dad to handle it with tongs. It looks better on film too.'),
            explain: q('Nếu chai đã lỡ vặn nắp thì đừng cầm lên mở. Tránh xa ngay, gọi người lớn, không cho ai lại gần.', 'If the cap is already on, do not pick it up to open it. Get away at once, call an adult and keep everyone back.')
          }
        ],
        mission: q('Đặt hai viên đá bằng nhau vào ngăn đông: một viên để hở trên đĩa, một viên gói kín. Cân mỗi tuần, trong bốn tuần. Viên nào nhẹ đi, mỗi tuần mấy gam?', 'Put two equal ice cubes in the freezer: one bare on a plate, one tightly wrapped. Weigh them weekly for four weeks. Which loses weight, and how many grams a week?')
      },
      review: {
        cards: [
          { id: 'p12fd-r1', front: q('Thăng hoa là gì?', 'What is sublimation?'), back: q('Chất rắn thành thẳng hơi.', 'A solid turning straight to gas.') },
          { id: 'p12fd-r2', front: q('Dưới áp suất nào thì không có nước lỏng?', 'Below what pressure is there no liquid water?'), back: q('Khoảng 6 mbar.', 'About 6 mbar.') },
          { id: 'p12fd-r3', front: q('Vì sao đá khô không chảy trong phòng?', 'Why does dry ice not melt in a room?'), back: q('Khí trời thấp hơn mốc áp suất của CO₂.', 'Room pressure is below the mark for CO₂.') },
          { id: 'p12fd-r4', front: q('Vì sao trái dâu sấy giữ được hình?', 'Why does a freeze-dried berry keep its shape?'), back: q('Đá thành hơi, để lại lỗ rỗng.', 'Ice turns to vapour and leaves holes.') },
          { id: 'p12fd-r5', front: q('Vì sao không đậy kín hộp đá khô?', 'Why never seal a box of dry ice?'), back: q('Khí sinh ra làm nổ hộp.', 'The gas it gives off can burst it.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
