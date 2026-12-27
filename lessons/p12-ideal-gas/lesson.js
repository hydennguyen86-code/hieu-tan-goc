/* Lesson: p12-ideal-gas — Phương trình trạng thái khí lí tưởng, áp suất và động năng phân tử (Vật lí 12, Chương II, Bài 11–12). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-ideal-gas/state-lab'].model, D = M.draw;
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
  function can(x, y, c) { return tile(x - 20, y - 28, 40, 70, c || '#38bdf8') + tile(x - 12, y - 40, 24, 12, '#94a3b8') + tile(x - 6, y - 50, 12, 10, '#f8fafc'); }
  function tyre(x, y) { return dot(x, y, 36, '#334155') + dot(x, y, 20, '#cbd5e1') + dot(x, y, 5, INK); }
  function gauge(x, y, a) { return dot(x, y, 32, '#fff') + path('M' + x + ',' + y + ' L' + (x + a) + ',' + (y - 20), RED, 6) + dot(x, y, 5, INK); }
  function box(x, w, c) { return tile(x, 16, w, 92, c); }

  var figHook = card(can(58, 66) + go(100, 62, 132, 62, INK) + fire(176, 96, 1.7) + go(218, 62, 250, 62, INK) + path('M296,28 L308,50 L334,42 L322,64 L340,82 L314,82 L304,106 L292,84 L266,90 L280,68 L262,50 L286,50 Z', '#f97316', 6) + big(366, 84, '?', RED, 44), 126);

  /* learning part 1 */
  var figRule = card(big(200, 74, 'p₁V₁/T₁ = p₂V₂/T₂', INK, 34), 124);
  var figMole = card(balls([[44, 34], [86, 28], [64, 62], [106, 66], [40, 92], [88, 98]], '#a78bfa', 10) + sep(140) + big(264, 74, 'pV = nRT', INK, 40), 124);
  var figRigid = card(can(56, 66, '#bae6fd') + gauge(126, 62, -14) + go(172, 62, 204, 62, INK) + can(246, 66, '#fca5a5') + gauge(316, 62, 16) + go(372, 96, 372, 28, RED), 124);

  /* learning part 2 */
  var figHits = card(path('M176,14 V110', '#475569', 12) + balls([[36, 30], [30, 62], [40, 94]], '#ef4444', 9) + go(56, 30, 162, 30, RED) + go(50, 62, 162, 62, RED) + go(60, 94, 162, 94, RED) + sep(222) + gauge(304, 62, 16), 124);
  var figMean = card(thermo(48, 32) + go(82, 62, 114, 62, INK) + big(254, 74, 'E = 3kT/2', RED, 40), 124);
  var figPair = card(dot(48, 36, 9, '#f8fafc') + go(70, 36, 180, 36, BLUE) + dot(48, 90, 20, '#ef4444') + go(82, 90, 116, 90, BLUE) + sep(214) + thermo(262, 48) + path('M294,54 H320 M294,70 H320', INK, 6) + thermo(352, 48), 124);

  /* learning part 3 */
  var figEngine = card(piston(62, '#bae6fd') + go(112, 62, 144, 62, INK) + piston(192, '#ef4444', true) + go(242, 62, 274, 62, INK) + fire(326, 100, 1.7), 124);
  var figBag = card(kid(66, 34, 1.05) + path('M168,16 L150,110', '#475569', 9) + dot(116, 56, 24, '#f8fafc') + sep(204) + balls([[238, 38], [262, 80]], '#a78bfa', 9) + go(284, 62, 312, 62, INK) + balls([[330, 30], [354, 26], [378, 38], [336, 56], [362, 60], [334, 86], [358, 94], [380, 80]], '#a78bfa', 9), 124);

  /* questions */
  var figC1 = card(tyre(70, 62) + sun(170, 62) + gauge(244, 62, 0) + big(336, 84, '?', RED, 54), 126);
  var figC2 = card(box(28, 82, '#eff6ff') + balls([[50, 40], [88, 34], [62, 78], [92, 88]], '#f8fafc', 7) + box(142, 82, '#eff6ff') + balls([[166, 40], [202, 46], [172, 88], [204, 88]], '#ef4444', 13) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(tile(40, 26, 46, 84, '#38bdf8') + tile(53, 12, 20, 14, '#64748b') + go(100, 62, 132, 62, INK) + tile(152, 26, 46, 84, '#e0f2fe') + tile(165, 12, 20, 14, '#64748b') + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(big(62, 74, '300 K', BLUE, 28) + go(118, 63, 146, 63, INK) + big(212, 74, '1200 K', RED, 28) + big(336, 84, '?', RED, 54), 126);
  var figP3 = card(dot(50, 88, 13, '#f8fafc') + go(78, 78, 122, 54, INK) + dot(184, 56, 42, '#f8fafc') + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(piston(66, '#bae6fd') + go(116, 62, 148, 62, INK) + piston(200, '#ef4444', true) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(tyre(66, 62) + go(116, 62, 148, 62, INK) + thermo(186, 34) + big(326, 84, '?', RED, 54), 126);
  var figA1 = card(path('M24,86 V62 H52 L70,38 H132 L152,62 H182 V86 Z', '#2563eb', 7) + dot(62, 90, 14, '#334155') + dot(146, 90, 14, '#334155') + sun(240, 46) + big(336, 84, '?', RED, 54), 126);
  var figA2 = card(big(52, 48, '5', BLUE, 34) + big(114, 48, '9', BLUE, 34) + big(176, 48, '10', BLUE, 34) + path('M30,62 H204', INK, 4) + big(114, 102, '8', RED, 34) + big(326, 84, '?', RED, 54), 126);
  var figA3 = card(tyre(66, 62) + gauge(160, 62, 18) + thermo(226, 34) + big(332, 84, '?', RED, 54), 126);
  var figSummary = card(big(200, 48, 'p₁V₁/T₁ = p₂V₂/T₂', INK, 30) + big(116, 104, 'pV = nRT', BLUE, 28) + big(286, 104, 'E = 3kT/2', RED, 28), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-ideal-gas',
    version: 1,
    minutes: 45,
    summary: q('Ba đại lượng áp suất, thể tích, nhiệt độ của khí buộc với nhau trong một công thức. Con dùng nó, rồi xem nhiệt độ thật ra đo điều gì ở phân tử.', 'Pressure, volume and temperature of a gas are tied together in one formula. Use it, then see what temperature really measures in molecules.'),
    terms: [q('phương trình trạng thái', 'equation of state'), q('quá trình đẳng tích', 'constant-volume process'), q('động năng phân tử', 'molecular kinetic energy')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 12, Bài 11: Phương trình trạng thái của khí lí tưởng', 'Grade 12 physics: equation of state of an ideal gas (Vietnamese)'), url: 'https://www.youtube.com/watch?v=EmVktF5aX6Y' },
      { kind: 'video', lang: 'en', source: 'CrashCourse', verified: '2026-12-27', title: q('Phương trình khí lí tưởng (tiếng Anh)', 'The Ideal Gas Law'), url: 'https://www.youtube.com/watch?v=BxUS1K7xu30' }
    ],
    steps: {
      hook: {
        scenario: q('Trên vỏ bình xịt có dòng chữ: “Không đốt, kể cả khi đã dùng hết.” Con lắc thử, bình nhẹ tênh, bấm không ra gì nữa.', 'A spray can carries the words: “Do not burn, even when empty.” You shake it: it is light as a feather, and pressing the button gives nothing.'),
        prompt: q('Hết rồi, sao đốt vẫn nguy hiểm?', 'It is empty, so why the danger?'),
        figure: { svg: figHook, alt: q('Bình xịt gần lửa và tiếng nổ.', 'A spray can near fire and a burst.') },
        options: [
          { text: q('Vỏ sắt cháy lên như củi khô', 'The metal shell burns like dry wood') },
          { text: q('Khí còn lại nóng lên, ép vỡ vỏ', 'Leftover gas heats up and splits it') },
          { text: q('Lửa bị hút vào bình rồi phụt ra', 'Flames get sucked in, then shoot out') }
        ],
        answer: 2,
        reveal: q('Bình “hết” vẫn còn đầy khí, chỉ là áp suất bằng bên ngoài nên không phun ra nữa. Vỏ thép không cho khí nở. Trong lửa, nhiệt độ tuyệt đối tăng ba, bốn lần thì áp suất cũng tăng bấy nhiêu, tới khi vỏ vỡ tung.', 'An “empty” can is still full of gas, just at the same pressure as outside, so nothing sprays. The steel gives it no room to expand. In a fire its absolute temperature grows three or four times, and so does its pressure, until the shell splits.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-ideal-gas/state-lab',
        tasks: [
          { id: 'p12ig-t1', auto: true, text: q('Mở Cái gì giữ nguyên. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is held. Get 4 cases right on the first guess.') },
          { id: 'p12ig-t2', auto: true, text: q('Mở Áp suất mới. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The new pressure. Get 4 cases right on the first guess.') },
          { id: 'p12ig-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong nhà con có đồ vật nào chứa khí kín, và nó sợ nóng không?', 'Answer for yourself, then tick: what at home holds sealed gas, and does heat threaten it?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một công thức cho cả ba', 'One formula for all three'), items: [
              { svg: figRule, alt: q('Công thức nối hai trạng thái.', 'A formula joining two states.'), text: q('Với một lượng khí nhất định, **p·V : T không đổi**. Biết năm số thì tính được số thứ sáu.', 'For a fixed amount of gas, **p·V : T is constant**. Know five of the numbers and you can find the sixth.') },
              { svg: figMole, alt: q('Các hạt khí và công thức pV = nRT.', 'Gas particles and the formula pV = nRT.'), text: q('Có n mol khí thì **pV = nRT**, với R = 8,31 J/(mol·K), giống nhau cho mọi chất khí.', 'For n moles of gas, **pV = nRT**, where R = 8.31 J/(mol·K) is the same for every gas.') },
              { svg: figRigid, alt: q('Bình cứng nóng lên, kim đồng hồ tăng.', 'A rigid can heats up and its gauge rises.'), text: q('Bình cứng thì **V không đổi**: áp suất tỉ lệ thuận với T. Đó là quá trình **đẳng tích**.', 'In a rigid can **V is fixed**: pressure is proportional to T. This is a **constant-volume** process.') }
          ] },
          { type: 'check', question: mc('p12ig-c1', 'predict',
            q('Sáng sớm trời mát, ba bơm lốp xe rồi chạy đường dài. Tới trưa, mặt đường nóng bỏng. Kim đo áp suất lốp chỉ thế nào?', 'On a cool morning Dad pumps the tyres and sets off on a long drive. By noon the road is scorching. What does the tyre gauge show?'),
            [
              [q('Thấp hơn, vì khí nóng nhẹ đi', 'Lower, since hot air is lighter'), q('Khí nóng đập vào thành mạnh hay yếu hơn?', 'Does hot air hit the walls harder or softer?')],
              [q('Cao hơn, dù không bơm thêm', 'Higher, though no one pumped'), q('Vỏ lốp gần như không giãn, khí nóng lên thì ép mạnh hơn.', 'The tyre barely stretches, so hotter air presses harder.'), true],
              [q('Y như cũ, vì lốp vẫn kín', 'The same, as it is still sealed'), q('Lốp kín giữ nguyên lượng khí. Còn nhiệt độ thì sao?', 'Sealing fixes the amount. What about temperature?')],
              [q('Tụt hết, vì cao su nóng bị rỗng', 'Nothing, as hot rubber goes hollow'), q('Lốp có xẹp xuống đường không?', 'Has the tyre gone flat on the road?')]
            ],
            q('Vì vậy thợ luôn dặn đo lốp lúc nguội. Số ghi trên khung cửa xe cũng là số cho lốp nguội.', 'That is why mechanics say to check tyres cold. The figure on the car’s door frame is for cold tyres too.'),
            { svg: figC1, alt: q('Lốp xe, mặt trời và đồng hồ đo.', 'A tyre, the sun and a gauge.') }) },
          { type: 'chain', title: q('Nhiệt độ đo cái gì?', 'What does temperature measure?'), items: [
              { svg: figHits, alt: q('Hạt bay nhanh đập vào thành, kim tăng.', 'Fast particles hit a wall; the gauge rises.'), text: q('Phân tử **càng dày đặc** và **động năng càng lớn** thì áp suất càng cao.', 'The **more crowded** the molecules and the **greater their kinetic energy**, the higher the pressure.') },
              { svg: figMean, alt: q('Nhiệt độ gắn với động năng.', 'Temperature linked to kinetic energy.'), text: q('Động năng trung bình của phân tử: **E = 3kT/2**, với k là hằng số Boltzmann. T gấp đôi thì E gấp đôi.', 'Average kinetic energy per molecule: **E = 3kT/2**, with k the Boltzmann constant. Double T and E doubles.') },
              { svg: figPair, alt: q('Hạt nhẹ bay nhanh, hạt nặng bay chậm, cùng nhiệt độ.', 'A light one is fast, a heavy one slow, at one temperature.'), text: q('Cùng nhiệt độ, **hạt nhẹ bay nhanh**, **hạt nặng bay chậm**.', 'At one temperature, **light molecules fly fast** and **heavy ones fly slowly**.') }
          ] },
          { type: 'check', question: mc('p12ig-c2', 'explain',
            q('Một bình chứa hydrogen rất nhẹ, một bình chứa oxygen nặng gấp 16 lần. Cả hai ở 300 K. Phân tử hai bình giống nhau ở điểm nào?', 'One tank holds very light hydrogen, another holds oxygen, 16 times heavier. Both are at 300 K. What do their molecules share?'),
            [
              [q('Tốc độ bay trung bình', 'Their average flying speed'), q('Hạt nhẹ và hạt nặng, cùng năng lượng thì hạt nào nhanh hơn?', 'With equal energy, which is faster: light or heavy?')],
              [q('Khối lượng của mỗi hạt', 'The mass of every particle'), q('Đề bài nói oxygen nặng gấp mấy lần?', 'How many times heavier is oxygen here?')],
              [q('Động năng, xét trung bình', 'Kinetic energy, on average'), q('Hạt nặng bay chậm hơn, vừa đủ để bù lại.', 'The heavy ones fly slower, just enough to make up.'), true],
              [q('Số hạt có trong mỗi bình', 'The count in each tank'), q('Đề bài có cho biết lượng khí không?', 'Does the question give the amount of gas?')]
            ],
            q('Phân tử hydrogen bay nhanh gấp 4 lần oxygen. Nhiều hạt đủ nhanh để thoát hẳn khỏi Trái Đất.', 'Hydrogen molecules fly 4 times as fast as oxygen. Many are quick enough to escape Earth for good.'),
            { svg: figC2, alt: q('Bình hạt nhỏ và bình hạt lớn.', 'A tank of small particles and one of large ones.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figEngine, alt: q('Khí bị nén, nóng lên, rồi bốc cháy.', 'Gas squeezed, heated, then burning.'), text: q('**Động cơ diesel**: nén khí thật nhanh, khí nóng tới mức dầu phun vào tự cháy.', '**Diesel engine**: air is squeezed so fast and gets so hot that the sprayed fuel lights by itself.') },
              { svg: figBag, alt: q('Túi khí ô tô và số hạt tăng vọt.', 'A car airbag and a jump in particle count.'), text: q('**Túi khí ô tô**: khí được sinh ra hoặc xả vào cực nhanh, n tăng vọt nên túi căng trong chớp mắt.', '**Car airbag**: gas is made or released very fast, n shoots up and the bag fills in a blink.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Khí lí tưởng coi phân tử như chất điểm, không hút nhau. Khí thường quanh ta gần đúng như vậy; nén rất mạnh hoặc rất lạnh thì lệch.', 'An ideal gas treats molecules as points that do not attract. Everyday gases come close; very high pressure or deep cold breaks this.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ba công thức của bài.', 'The three formulas of the lesson.') },
        keyPoints: [
          { svg: figRule, alt: q('Nối hai trạng thái.', 'Joining two states.'), text: q('p·V : T không đổi khi lượng khí không đổi.', 'p·V : T is constant for a fixed amount of gas.') },
          { svg: figMole, alt: q('Có số mol.', 'With moles.'), text: q('Lượng khí thay đổi thì dùng pV = nRT.', 'If the amount changes, use pV = nRT.') },
          { svg: figMean, alt: q('Nhiệt độ và động năng.', 'Temperature and kinetic energy.'), text: q('Nhiệt độ cho biết động năng trung bình của phân tử.', 'Temperature tells the average kinetic energy.') }
        ],
        links: [
          { lesson: 'p12-boyle', note: q('Khi nhiệt độ không đổi: p·V không đổi.', 'With temperature fixed: p·V is constant.') },
          { lesson: 'p12-charles', note: q('Khi áp suất không đổi: V : T không đổi.', 'With pressure fixed: V : T is constant.') }
        ]
      },
      practice: {
        questions: [
          mc('p12ig-p1', 'find-error',
            q('Quân nói: “Bình oxygen dùng hết một nửa mà vỏ thép và nhiệt độ vẫn vậy, nên p·V : T không đổi, áp suất như cũ.” Quân nhầm ở đâu?', 'Quan says: “Half the oxygen is used, but the steel shell and temperature are the same, so p·V : T is fixed and so is pressure.” Where is the slip?'),
            [
              [q('Vỏ thép đã tự co nhỏ lại một nửa', 'The steel shell has shrunk to half'), q('Bình thép dùng dở có nhỏ đi không?', 'Does a part-used steel tank get smaller?')],
              [q('Khí oxygen không có áp suất gì cả', 'Oxygen gas has no pressure at all'), q('Mở van thì khí có phụt ra không?', 'Does gas rush out when you open the valve?')],
              [q('Nhiệt độ đã tăng gấp đôi mà không hay', 'The temperature doubled unnoticed'), q('Nóng gấp đôi, tới khoảng 600 K, thì tay chạm vào được không?', 'Twice as hot, about 600 K: could you touch it?')],
              [q('Lượng khí trong bình đã ít đi', 'There is less gas in the tank now'), q('Còn nửa số mol thì áp suất cũng còn một nửa.', 'With half the moles, the pressure is halved too.'), true]
            ],
            q('Nhờ vậy, y tá chỉ cần nhìn đồng hồ áp suất là biết bình còn bao nhiêu oxygen.', 'This is how a nurse can tell from the pressure gauge alone how much oxygen is left.'),
            { svg: figP1, alt: q('Bình đầy và bình đã dùng một phần.', 'A full tank and a part-used one.') }),
          mc('p12ig-p2', 'what-if',
            q('Nung khí từ 300 K lên 1200 K. Tốc độ bay của phân tử, tính trung bình, thay đổi khoảng mấy lần?', 'A gas is heated from 300 K to 1200 K. By about what factor does the typical speed of its molecules change?'),
            [
              [q('Gấp 4 lần', '4 times'), q('Thứ tăng gấp bốn là động năng hay tốc độ?', 'What grows four times: energy or speed?')],
              [q('Gấp 16 lần', '16 times'), q('Con bình phương thêm một lần nữa rồi.', 'You squared once too often.')],
              [q('Gấp 2 lần', '2 times'), q('Động năng theo bình phương tốc độ, mà 2 × 2 = 4.', 'Energy goes with speed squared, and 2 × 2 = 4.'), true],
              [q('Không đổi', 'No change'), q('Nóng lên mà phân tử không nhanh hơn sao?', 'Hotter, yet no faster?')]
            ],
            q('Không khí trong phòng có tốc độ cỡ 500 m/s. Trong ngọn lửa, con số này khoảng gấp đôi.', 'Air in a room moves at some 500 m/s. In a flame the figure is about twice that.'),
            { svg: figP2, alt: q('Khí từ 300 K lên 1200 K.', 'Gas going from 300 K to 1200 K.') }),
          mc('p12ig-p3', 'explain',
            q('Bóng thám không lúc thả còn mềm. Lên cao 30 km, lạnh khoảng −45 °C, bóng lại phình to gấp nhiều lần. Vì sao cái lạnh không làm nó co?', 'A weather balloon is slack at launch. At 30 km up, near −45 °C, it has swollen many times over. Why does the cold not shrink it?'),
            [
              [q('Trên đó gần Mặt Trời nên nóng', 'It is hot there, nearer the Sun'), q('Đề bài cho nhiệt độ bao nhiêu?', 'What temperature does the question give?')],
              [q('Áp suất ngoài giảm mạnh hơn nhiều', 'Outside pressure falls far more'), q('Áp suất còn khoảng một phần trăm, nhiệt độ chỉ giảm chừng một phần tư.', 'Pressure drops to about a hundredth, temperature by just a quarter.'), true],
              [q('Khí trong bóng tự sinh thêm ra', 'The gas inside keeps making more'), q('Bóng đã buộc kín thì khí mới từ đâu tới?', 'The balloon is tied: where would new gas come from?')],
              [q('Khí lạnh thì luôn luôn nở ra', 'Cold gas always swells, that is why'), q('Quả bóng trong ngăn đá đã to lên hay nhỏ đi?', 'Did the balloon in the freezer grow or shrink?')]
            ],
            q('Vì vậy lúc thả người ta chỉ bơm vơi. Bóng phình tới khi vỡ, rồi máy đo rơi xuống bằng dù.', 'So it is part-filled at launch. It swells until it bursts, and the instruments come down by parachute.'),
            { svg: figP3, alt: q('Quả bóng nhỏ bay lên thành bóng lớn.', 'A small balloon rising and becoming large.') }),
          {
            id: 'p12ig-p4', type: 'numeric', kind: 'compute',
            prompt: q('Xi lanh động cơ chứa 500 mL khí ở 100 kPa, 300 K. Pít-tông nén khí còn 50 mL và khí nóng tới 600 K. Áp suất lúc này là bao nhiêu kPa?', 'An engine cylinder holds 500 mL of gas at 100 kPa and 300 K. The piston squeezes it to 50 mL and it heats up to 600 K. What is the pressure now, in kPa?'),
            figure: { svg: figP4, alt: q('Xi lanh trước và sau khi nén.', 'A cylinder before and after squeezing.') },
            answer: 2000, tolerance: 0, unit: q('kPa', 'kPa'),
            commonErrors: [
              { value: 1000, feedback: q('Con đã tính phần khí nóng lên chưa?', 'Did you count the heating?') },
              { value: 500, feedback: q('Khí nóng lên thì áp suất tăng hay giảm?', 'Does heating raise or lower pressure?') }
            ],
            wrongFeedback: q('Xét từng việc: chỗ hẹp đi mấy lần, nóng lên mấy lần.', 'Take it in turn: how many times less room, how many times hotter?'),
            hint: q('p₂ = p₁ × V₁ : V₂ × T₂ : T₁.', 'p₂ = p₁ × V₁ : V₂ × T₂ : T₁.'),
            explain: q('Hẹp đi 10 lần, nóng gấp 2 lần: 100 × 10 × 2 = 2000 kPa, bằng khoảng 20 lần áp suất không khí.', '10 times less room, 2 times hotter: 100 × 10 × 2 = 2000 kPa, about 20 times the air around us.')
          },
          {
            id: 'p12ig-p5', type: 'order', kind: 'predict',
            prompt: q('Một bài toán cho trạng thái khí lúc đầu và lúc sau, nhiệt độ ghi bằng độ C. Xếp các bước giải.', 'A problem gives a gas before and after a change, with temperatures in Celsius. Put the solving steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lập bảng p, V, t cho lúc đầu và lúc sau', 'Make a table of p, V and t, before and after') },
              { text: q('Cộng 273 để có nhiệt độ tuyệt đối', 'Add 273 to get absolute temperatures') },
              { text: q('Xem đại lượng nào không đổi, chọn công thức', 'See which quantity is fixed and choose the formula') },
              { text: q('Thay số, tính, rồi xem kết quả có hợp lí', 'Put in the numbers, work it out, see if it makes sense') }
            ],
            wrongFeedback: q('Muốn đổi nhiệt độ thì phải có gì trước mặt?', 'What must you have in front of you before converting?'),
            hint: q('Bảng, kelvin, công thức, tính.', 'Table, kelvin, formula, work out.'),
            explain: q('Bước cuối hay bị bỏ quên: khí bị nén và nóng lên thì áp suất phải tăng. Ra số nhỏ hơn là sai ở đâu đó.', 'The last check is often skipped: gas squeezed and heated must gain pressure. A smaller number means a slip somewhere.')
          },
          mc('p12ig-p6', 'compute',
            q('Lốp xe ở 27 °C có áp suất 200 kPa. Chạy đường dài, khí trong lốp nóng tới 57 °C, thể tích coi như không đổi. Áp suất mới?', 'A tyre at 27 °C is at 200 kPa. After a long drive its air reaches 57 °C; take its volume as fixed. What is the new pressure?'),
            [
              [q('220 kPa', '220 kPa'), q('300 K lên 330 K là thêm một phần mười.', '300 K to 330 K is one tenth more.'), true],
              [q('422 kPa', '422 kPa'), q('Con đã dùng thẳng độ C. Phải đổi sang gì trước?', 'You used Celsius directly. What should come first?')],
              [q('230 kPa', '230 kPa'), q('Con cộng 30 vào áp suất. Hai đại lượng này tỉ lệ hay cộng?', 'You added 30. Are these two in proportion, or added?')],
              [q('182 kPa', '182 kPa'), q('Nóng lên mà áp suất lại giảm sao?', 'Hotter, yet lower pressure?')]
            ],
            q('200 × 330 : 300 = 220 kPa. Mức tăng này là bình thường, nhà sản xuất đã tính trước.', '200 × 330 : 300 = 220 kPa. This rise is normal, and tyre makers allow for it.'),
            { svg: figP6, alt: q('Lốp xe nóng lên.', 'A tyre heating up.') })
        ]
      },
      apply: {
        intro: q('Bình xịt trong xe nóng, điểm trung bình của lớp, và lốp xe vừa chạy.', 'Spray cans in a hot car, a class average, and tyres just ridden.'),
        questions: [
          mc('p12ig-a1', 'real-world',
            q('Mẹ mua hai bình xịt muỗi rồi để quên trong xe, đỗ ngoài nắng. Trong xe có thể nóng trên 60 °C. Con làm gì?', 'Mum bought two cans of mosquito spray and left them in the car, parked in the sun. It can pass 60 °C inside. What do you do?'),
            [
              [q('Nhắc mẹ đem vào nhà, cất chỗ mát, thoáng', 'Tell Mum to bring them in to a cool, airy spot'), q('Vỏ bình thường ghi: không để nơi trên 50 °C.', 'Such cans usually say: keep below 50 °C.'), true],
              [q('Chuyển xuống cốp xe cho khỏi thấy nắng', 'Move them to the boot, out of the sunlight'), q('Cốp xe có mát hơn nhiều không?', 'Is the boot really much cooler?')],
              [q('Chọc thủng bình cho khí xì hết ra ngoài', 'Pierce the cans so all the gas hisses out'), q('Khí đang nén bật ra cạnh mặt con thì sao?', 'What if packed gas bursts out near your face?')],
              [q('Để yên, vì bình còn mới thì không sao', 'Leave them, since new cans are always fine'), q('Bình đầy có áp suất thấp hơn bình đã dùng không?', 'Is a full can at lower pressure than a used one?')]
            ],
            q('Bình đã xịt hết cũng không được đốt hay chọc thủng. Bật lửa gas và pin dự phòng cũng đừng để trong xe nóng.', 'Never burn or pierce even an empty can. Do not leave gas lighters or power banks in a hot car either.'),
            { svg: figA1, alt: q('Xe đỗ dưới nắng.', 'A car parked in the sun.') }),
          mc('p12ig-a2', 'connect',
            q('Lớp con có bạn 5 điểm, bạn 9, bạn 10, trung bình cả lớp là 8. Số 8 nói về cả lớp, không nói riêng bạn nào. Giống đại lượng nào của khí?', 'In your class one pupil scores 5, one 9, one 10; the class average is 8. The 8 describes the class, not any one pupil. Which gas quantity is like this?'),
            [
              [q('Thể tích của bình chứa', 'The volume of its tank'), q('Thể tích có được tính từ từng phân tử không?', 'Is volume worked out from each molecule?')],
              [q('Số mol khí trong bình', 'The moles in its tank'), q('Số mol giống sĩ số lớp hay điểm trung bình?', 'Is that like class size, or class average?')],
              [q('Khối lượng của lượng khí', 'The mass of that gas'), q('Khối lượng là cộng lại hay lấy trung bình?', 'Is mass a total or an average?')],
              [q('Nhiệt độ của lượng khí', 'How hot that gas is'), q('Phân tử có hạt nhanh hạt chậm; nhiệt độ theo mức trung bình.', 'Some are fast, some slow; temperature follows the average.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: lớp chỉ vài chục bạn, còn một hơi thở có nhiều phân tử hơn số cát trên mọi bãi biển.', 'The picture breaks at one point: a class has dozens, while one breath holds more molecules than all beaches have sand grains.'),
            { svg: figA2, alt: q('Ba điểm số và số trung bình.', 'Three scores and their average.') }),
          {
            id: 'p12ig-a3', type: 'open', kind: 'explain',
            prompt: q('Vừa chạy xe đường dài về, chị con đo lốp thấy cao hơn mức ghi trên xe một chút, liền định xả bớt khí. Con khuyên chị thế nào, và vì sao?', 'Just back from a long ride, your sister finds the tyres slightly above the figure on the bike and is about to let some air out. What do you advise, and why?'),
            figure: { svg: figA3, alt: q('Lốp nóng và đồng hồ đo.', 'A hot tyre and a gauge.') },
            points: [
              q('Lốp vừa chạy còn nóng nên áp suất cao hơn.', 'Tyres just ridden are hot, so pressure is higher.'),
              q('Xả bây giờ, lúc nguội lốp sẽ bị non.', 'Let air out now and they will be soft when cold.'),
              q('Đợi lốp nguội vài giờ rồi mới đo và chỉnh.', 'Wait a few hours, then measure and adjust.')
            ],
            model: q('Chị khoan xả. Lốp vừa chạy đường dài nên khí bên trong nóng, áp suất cao hơn lúc nguội khoảng một phần mười là bình thường. Nếu xả bây giờ, sáng mai lốp nguội sẽ bị non: tốn xăng, mau mòn, khó lái. Đợi vài giờ cho nguội rồi đo lại.', 'Do not let any out yet. After a long ride the air is hot, and being about a tenth above the cold figure is normal. Let some out now and tomorrow the cold tyres will be soft: more fuel, more wear, poor handling. Wait a few hours, then measure.'),
            explain: q('Nếu áp suất cao hơn hẳn mức ghi ngay cả khi lốp nguội thì mới cần xả.', 'Let air out just if the pressure is clearly too high even when the tyre is cold.')
          }
        ],
        mission: q('Nhờ người lớn đo áp suất lốp xe hai lần: sáng sớm khi xe chưa chạy, và ngay sau một chuyến đi. Ghi lại hai số. Số nào lớn hơn, hơn khoảng bao nhiêu phần trăm?', 'Ask an adult to measure the tyre pressure twice: early, before any ride, and right after a trip. Note both. Which is larger, and by about what percentage?')
      },
      review: {
        cards: [
          { id: 'p12ig-r1', front: q('Công thức nối hai trạng thái của khí?', 'Which formula joins two states of a gas?'), back: q('p₁V₁/T₁ = p₂V₂/T₂.', 'p₁V₁/T₁ = p₂V₂/T₂.') },
          { id: 'p12ig-r2', front: q('Có n mol khí thì viết thế nào?', 'How do you write it for n moles?'), back: q('pV = nRT.', 'pV = nRT.') },
          { id: 'p12ig-r3', front: q('Bình cứng nóng lên thì áp suất ra sao?', 'What happens to pressure when a rigid can heats up?'), back: q('Tăng theo nhiệt độ tuyệt đối.', 'It grows with absolute temperature.') },
          { id: 'p12ig-r4', front: q('Nhiệt độ cho biết điều gì ở phân tử?', 'What does temperature tell about molecules?'), back: q('Động năng trung bình của chúng.', 'Their average kinetic energy.') },
          { id: 'p12ig-r5', front: q('Vì sao không đốt bình xịt đã hết?', 'Why never burn an empty spray can?'), back: q('Khí còn lại nóng lên, áp suất tăng, vỏ vỡ.', 'Leftover gas heats, pressure climbs, the shell splits.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
