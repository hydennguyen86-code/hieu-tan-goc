/* Lesson: p12-internal — Nội năng, định luật I của nhiệt động lực học (Vật lí 12, Chương I, Bài 2). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-internal/energy-lab'].model, D = M.draw;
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
  function wheel(x, y, r) { return dot(x, y, r, '#334155') + dot(x, y, r * 0.45, '#e2e8f0'); }
  function wallet(x, y) { return tile(x - 34, y - 22, 68, 46, '#b45309') + dot(x + 20, y + 2, 6, '#fde047'); }

  var figHook = card(path('M20,40 L84,84 L148,40', '#94a3b8', 9) + go(40, 100, 40, 70, INK) + go(128, 100, 128, 70, INK) + thermo(204, 40) + big(326, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figKE = card(balls([[50, 40], [96, 84], [140, 40]], '#60a5fa', 11) + go(66, 40, 96, 40, INK) + go(112, 84, 142, 84, INK) + sep(184) + balls([[214, 40], [264, 84], [308, 40]], '#ef4444', 11) + go(230, 40, 288, 40, RED) + go(280, 84, 350, 84, RED), 124);
  var figPE = card(balls([[60, 62], [140, 62]], '#60a5fa', 16) + path('M78,62 L86,52 L96,72 L106,52 L116,72 L122,62', '#7c3aed', 5) + sep(184) + balls([[222, 62], [352, 62]], '#60a5fa', 16) + path('M240,62 L254,52 L272,72 L290,52 L308,72 L322,52 L334,62', '#7c3aed', 4), 124);
  var figBoth = card(glass(50, 62, '#93c5fd') + go(84, 62, 116, 62, RED) + glass(150, 62, '#ef4444') + sep(194) + ice(236, 62) + go(268, 62, 300, 62, RED) + drop(338, 62), 124);

  /* learning part 2 */
  var figWork = card(piston(66, '#fed7aa') + go(116, 62, 152, 62, INK) + piston(204, '#f97316', true) + sep(258) + tile(276, 76, 100, 22, '#d6a56b') + tile(300, 52, 50, 22, '#94a3b8') + go(288, 34, 362, 34, INK), 124);
  var figHeat = card(tile(30, 34, 90, 62, '#ef4444') + go(130, 64, 196, 64, RED) + tile(206, 34, 90, 62, '#60a5fa') + thermo(342, 60), 124);
  var figLaw = card(big(200, 56, 'ΔU = A + Q', INK, 40) + go(60, 104, 150, 104, GREEN) + big(180, 113, '+', GREEN, 34) + go(330, 104, 250, 104, RED).replace('M330', 'M330') + big(222, 113, '−', RED, 34), 126);

  /* learning part 3 */
  var figEngine = card(fire(40, 92, 1.7) + go(72, 62, 106, 62, RED) + piston(156, '#fdba74') + go(204, 40, 240, 40, BLUE) + wheel(282, 46, 26) + go(204, 88, 330, 88, '#94a3b8') + path('M342,100 Q354,86 344,76 Q360,68 370,84', '#94a3b8', 6), 124);
  var figPerp = card(wheel(84, 62, 38) + path('M84,12 Q132,14 134,56 L144,46 M134,56 L122,48', INK, 5) + path('M34,16 L138,110', RED, 9) + sep(178) + tile(206, 40, 74, 46, '#22c55e') + tile(280, 54, 9, 18, INK) + go(300, 62, 326, 62, INK) + wheel(356, 62, 18), 124);

  /* questions */
  var figC1 = card(tile(36, 18, 56, 88, '#94a3b8') + dots([[52, 86], [64, 92], [76, 86], [58, 74], [70, 76]], '#fbbf24') + path('M18,40 V84 M8,50 L18,38 L28,50 M8,74 L18,86 L28,74', INK, 4) + thermo(150, 62) + big(326, 84, '?', RED, 54), 126);
  var figC2 = card(glass(48, 70, '#fca5a5') + sep(92) + path('M112,46 H262 V84 Q262,104 240,104 H134 Q112,104 112,84 Z', INK, 5).replace('fill="none"', 'fill="#fca5a5"') + big(330, 84, '?', RED, 54), 126);
  var figP1 = card(tile(40, 44, 90, 52, '#ef4444') + steam(66, 22).replace(/stroke-width="5"/g, 'stroke-width="4"') + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(path('M20,108 L150,22 L206,108 Z', '#64748b', 6) + go(20, 84, 104, 28, BLUE) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(path('M16,34 L232,104', '#64748b', 7) + tile(84, 18, 66, 34, '#2563eb') + wheel(98, 56, 10) + wheel(138, 68, 10) + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(fire(36, 100, 1.4) + big(36, 48, '120', RED, 26) + piston(120, '#fdba74') + go(164, 62, 196, 62, BLUE) + big(228, 71, '75', BLUE, 28) + big(330, 84, '?', RED, 54), 126);
  var figP5 = card(piston(60, '#fdba74', true) + sep(124) + path('M152,62 H212 M212,50 H238 V74 H212 Z', INK, 7) + sep(264) + path('M322,12 L302,60 H330 L312,110', '#f59e0b', 8), 124);
  var figP6 = card(big(60, 73, '800', RED, 34) + go(100, 62, 128, 62, INK) + wheel(160, 62, 22) + go(190, 62, 214, 62, INK) + big(262, 73, '200', BLUE, 34) + big(350, 84, '?', RED, 54), 126);
  var figA1 = card(wheel(40, 84, 22) + wheel(150, 84, 22) + path('M40,84 L76,44 H122 L150,84 M122,44 L132,24', '#dc2626', 8) + tile(84, 76, 48, 13, '#94a3b8') + kid(214, 40, 1) + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(go(24, 62, 74, 62, GREEN) + wallet(124, 62) + go(172, 62, 222, 62, RED) + big(326, 84, '?', RED, 54), 126);
  var figA3 = card(path('M90,56 L62,22 M90,56 L134,48 M90,56 L74,100', '#0ea5e9', 15) + dot(90, 56, 12, INK) + path('M176,44 H216 M176,62 H228 M176,80 H216', '#94a3b8', 6) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(fire(44, 92, 1.7) + go(78, 62, 112, 62, RED) + balls([[150, 40], [186, 60], [156, 88], [196, 94], [208, 32]], '#fdba74', 11) + go(286, 62, 238, 62, BLUE) + man(336), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-internal',
    version: 1,
    minutes: 45,
    summary: q('Vật nào cũng giữ một phần năng lượng bên trong, gọi là nội năng. Con học hai cách làm nó thay đổi và cách tính phần thay đổi đó.', 'Every object keeps some energy inside, called internal energy. Learn the two ways to change it and how to work out the change.'),
    terms: [q('nội năng', 'internal energy'), q('nhiệt lượng', 'heat'), q('công', 'work'), q('định luật I nhiệt động lực học', 'first law of thermodynamics')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 12, Bài 2: Nội năng. Định luật I của nhiệt động lực học', 'Grade 12 physics: internal energy and the first law (Vietnamese)'), url: 'https://www.youtube.com/watch?v=a8ZJyKFYezA' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-12-27', title: q('Định luật I và nội năng (tiếng Anh)', 'First law of thermodynamics / internal energy'), url: 'https://www.youtube.com/watch?v=Xb05CaG7TsQ' }
    ],
    steps: {
      hook: {
        scenario: q('Con cầm sợi kẽm, bẻ gập qua gập lại chừng hai chục cái ở cùng một chỗ. Chạm ngón tay vào chỗ gập: nóng hổi! Không có lửa, không có nắng.', 'You hold a wire and bend it back and forth about twenty times at one spot. Touch the bend with a finger: hot! There was no flame and no sun.'),
        prompt: q('Cái nóng ấy từ đâu ra?', 'Where did that heat come from?'),
        figure: { svg: figHook, alt: q('Sợi kẽm bị bẻ, nhiệt kế.', 'A bent wire and a thermometer.') },
        options: [
          { text: q('Từ hơi ấm bàn tay truyền sang', 'From the warmth of your hand') },
          { text: q('Từ không khí nóng dồn vào', 'From hot air rushing in') },
          { text: q('Từ công của tay lúc bẻ', 'From the work of bending') }
        ],
        answer: 2,
        reveal: q('Tay ấm chừng 32 °C, đâu thể làm kẽm nóng hơn tay. Mỗi lần bẻ, con sinh công. Công ấy làm các nguyên tử kẽm rung mạnh hơn, tức là nội năng tăng. Bẻ nhanh thì nóng nhiều, vì nhiệt chưa kịp thoát.', 'Skin at about 32 °C cannot make a wire hotter than itself. Each bend does work, and that work makes the metal atoms shake harder: internal energy rises. Bend quickly and it gets hotter, as heat has no time to leave.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-internal/energy-lab',
        tasks: [
          { id: 'p12ie-t1', auto: true, text: q('Mở Công hay nhiệt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Work or heat. Get 4 cases right on the first guess.') },
          { id: 'p12ie-t2', auto: true, text: q('Mở Nội năng đổi sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How it changes. Get 4 cases right on the first guess.') },
          { id: 'p12ie-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao xoa hai tay thì ấm, và năng lượng đó lấy từ bữa ăn nào?', 'Answer for yourself, then tick: why does rubbing your hands warm them, and which meal did the energy come from?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nội năng là gì', 'What internal energy is'), items: [
              { svg: figKE, alt: q('Hạt chậm và hạt nhanh.', 'Slow particles and fast ones.'), text: q('Phân tử chuyển động nên có **động năng**. Vật càng nóng, chúng chạy càng nhanh.', 'Molecules move, so they have **kinetic energy**. The hotter the object, the faster they run.') },
              { svg: figPE, alt: q('Hai hạt nối bằng lò xo, gần và xa.', 'Two particles joined by a spring, near and far.'), text: q('Phân tử hút đẩy nhau nên có **thế năng**, phụ thuộc khoảng cách giữa chúng.', 'Molecules pull and push one another, so they have **potential energy**, which depends on their spacing.') },
              { svg: figBoth, alt: q('Nước nóng lên; đá tan ra.', 'Water warming; ice melting.'), text: q('**Nội năng** là tổng hai phần đó của mọi phân tử. Đổi nhiệt độ hay đổi thể thì nội năng đổi.', '**Internal energy** is the sum of both over all molecules. Change temperature or state and it changes.') }
          ] },
          { type: 'check', question: mc('p12ie-c1', 'predict',
            q('Con đổ cát vào bình giữ nhiệt, đậy kín rồi lắc thật mạnh mấy trăm cái. Mở ra đo, cát thế nào?', 'You pour sand into a vacuum flask, close it and shake it hard hundreds of times. You open it and measure. How is the sand?'),
            [
              [q('Lạnh hơn, vì lắc làm mát như quạt', 'Colder, as shaking cools like a fan'), q('Quạt mát nhờ mồ hôi bay hơi. Cát có mồ hôi không?', 'A fan works by drying sweat. Does sand sweat?')],
              [q('Ấm hơn một chút, nhờ công của tay', 'A bit warmer, thanks to your hand’s work'), q('Hạt cát va nhau, công biến thành nội năng.', 'Grains collide and work turns into internal energy.'), true],
              [q('Y như cũ, vì bình chặn hết nhiệt', 'The same, since the flask blocks heat'), q('Bình chặn nhiệt. Còn cái lắc thì có chặn được không?', 'It blocks heat. Does it block the shaking?')],
              [q('Nóng rực, vì vỏ bình tự sinh nhiệt', 'Red hot, as the flask makes its own heat'), q('Để yên trên bàn, bình có tự nóng lên không?', 'Left on a table, does the flask heat up?')]
            ],
            q('Thử thật nhé: lắc chừng năm phút thì cát ấm lên vài độ. Bình phải khô và đậy chặt.', 'Try it for real: about five minutes of shaking warms the sand a few degrees. Use a dry flask with a tight lid.'),
            { svg: figC1, alt: q('Bình cát bị lắc, nhiệt kế.', 'A shaken flask of sand and a thermometer.') }) },
          { type: 'chain', title: q('Hai cách làm nội năng đổi', 'Two ways to change it'), items: [
              { svg: figWork, alt: q('Khí bị ép; khúc gỗ bị cọ.', 'Squeezed gas; a rubbed block.'), text: q('**Thực hiện công**: ép, cọ xát, bẻ, đập. Năng lượng từ chuyển động có hướng chuyển thành nội năng.', '**Doing work**: squeeze, rub, bend, hit. Energy of orderly motion turns into internal energy.') },
              { svg: figHeat, alt: q('Vật nóng truyền sang vật lạnh.', 'A hot body passing heat to a cold one.'), text: q('**Truyền nhiệt**: năng lượng tự đi từ vật nóng sang vật lạnh hơn. Phần truyền đi gọi là **nhiệt lượng**.', '**Heating**: energy flows by itself from a hot body to a colder one. The amount passed is called **heat**.') },
              { svg: figLaw, alt: q('ΔU = A + Q, mũi tên cộng và trừ.', 'ΔU = A + Q, with plus and minus arrows.'), text: q('**Định luật I**: ΔU = A + Q. Vật nhận công hay nhận nhiệt thì dương; sinh công hay toả nhiệt thì âm.', '**First law**: ΔU = A + Q. Work or heat **received** is positive; work done or heat given out is negative.') }
          ] },
          { type: 'check', question: mc('p12ie-c2', 'explain',
            q('Một ly nước 50 °C và một bồn tắm nước cũng 50 °C. Nội năng của bồn lớn hơn rất nhiều. Vì sao?', 'A glass of water at 50 °C and a bathtub of water also at 50 °C. The tub has far more internal energy. Why?'),
            [
              [q('Phân tử trong bồn chạy nhanh hơn', 'Its molecules move faster'), q('Cùng nhiệt độ thì tốc độ trung bình có khác nhau không?', 'At one temperature, do average speeds differ?')],
              [q('Bồn đặt thấp hơn nên dồn lại', 'It sits lower, so it gathers'), q('Đặt ly xuống sàn, nước trong ly có nóng lên không?', 'Put the glass on the floor: does it warm up?')],
              [q('Trong bồn có nhiều phân tử hơn hẳn', 'The tub holds far more molecules'), q('Nội năng là tổng của tất cả các phân tử cộng lại.', 'Internal energy is the total over all molecules.'), true],
              [q('Thành bồn dày nên nước nóng hơn', 'Thick walls make its water hotter'), q('Đề cho nhiệt độ hai bên thế nào?', 'What temperatures does the problem give?')]
            ],
            q('Vì vậy bình nước nóng lớn tốn điện hơn ấm đun nhiều, dù cùng đun tới một nhiệt độ.', 'So a big water heater uses much more power than a kettle, even to reach the same temperature.'),
            { svg: figC2, alt: q('Ly nước và bồn tắm.', 'A glass of water and a bathtub.') }) },
          { type: 'chain', title: q('Dùng định luật để làm gì', 'What the law is good for'), items: [
              { svg: figEngine, alt: q('Lửa, pít-tông, bánh xe và khói.', 'Fire, a piston, a wheel and exhaust.'), text: q('**Động cơ nhiệt** nhận nhiệt, đổi một phần thành công, phần còn lại **buộc phải thải** ra chỗ lạnh hơn.', 'A **heat engine** takes in heat, turns part into work, and **must dump** the rest somewhere colder.') },
              { svg: figPerp, alt: q('Bánh xe tự quay bị gạch; pin nối với bánh xe.', 'A self-turning wheel crossed out; a battery and a wheel.'), text: q('Năng lượng **không tự sinh ra**, chỉ chuyển từ dạng này sang dạng khác. Không có máy chạy mãi mà khỏi nạp.', 'Energy is **never made from nothing**; it just changes form. No machine runs forever without a supply.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Vẽ lực giữa hai phân tử như lò xo cho dễ thấy. Lực thật do điện tích gây ra, và ở thể khí thì gần như bằng không.', 'We draw the force between molecules as a spring. The real one comes from electric charges and in a gas is almost zero.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nhiệt và công cùng đi vào.', 'Heat and work both going in.') },
        keyPoints: [
          { svg: figBoth, alt: q('Đổi nhiệt độ, đổi thể.', 'Temperature and state changing.'), text: q('Nội năng: tổng động năng và thế năng của mọi phân tử.', 'Internal energy: all molecules’ kinetic plus potential.') },
          { svg: figWork, alt: q('Ép và cọ.', 'Squeezing and rubbing.'), text: q('Đổi nội năng bằng hai cách: công và nhiệt.', 'Two ways to change it: work and heat.') },
          { svg: figLaw, alt: q('ΔU = A + Q.', 'ΔU = A + Q.'), text: q('ΔU = A + Q: vào là cộng, ra là trừ.', 'ΔU = A + Q: in is plus, out is minus.') }
        ],
        links: [
          { lesson: 'p12-states', note: q('Khi đang chảy, nhiệt làm thế năng tăng.', 'During melting, heat raises the potential part.') },
          { lesson: 'p8-heat-transfer', note: q('Ba cách truyền nhiệt đã học ở lớp dưới.', 'Three ways heat travels, learned earlier.') }
        ]
      },
      practice: {
        questions: [
          mc('p12ie-p1', 'find-error',
            q('Bảo chỉ vào thanh sắt nóng: “Trong này đang chứa rất nhiều nhiệt lượng.” Câu này sai ở đâu?', 'Bao points at a hot iron bar: “There is a lot of heat stored in here.” What is wrong with this?'),
            [
              [q('Sắt là kim loại nên không thể nóng', 'Iron is a metal, so it cannot get hot'), q('Con đã từng chạm chảo nóng chưa?', 'Have you ever touched a hot pan?')],
              [q('Thanh sắt chỉ chứa nhiệt độ mà thôi', 'The bar only stores temperature'), q('Nhiệt độ có phải là thứ đổ đầy vào vật được không?', 'Is temperature a stuff that fills things?')],
              [q('Phải nói là nó chứa nhiều công', 'You should say it stores much work'), q('Công có nằm sẵn trong vật, hay chỉ có khi có lực đẩy?', 'Is work stored, or does it need a push?')],
              [q('Nó chứa nội năng; nhiệt là phần truyền đi', 'It has internal energy; heat is what passes'), q('Nhiệt lượng chỉ có khi năng lượng đang đi từ vật này sang vật kia.', 'Heat exists just while energy moves from one body to another.'), true]
            ],
            q('Giống nước mưa: đang rơi thì gọi là mưa, vào hồ rồi thì gọi là nước hồ.', 'Think of rain: while it falls we call it rain; once in the lake it is lake water.'),
            { svg: figP1, alt: q('Thanh sắt nóng đỏ.', 'A hot iron bar.') }),
          mc('p12ie-p2', 'what-if',
            q('Gió ẩm bị đẩy lên sườn núi. Càng lên cao, không khí nở ra rất nhanh, gần như không nhận nhiệt từ đâu. Chuyện gì xảy ra?', 'Damp wind is pushed up a mountain. As it climbs, the air expands fast and takes in almost no heat. What happens?'),
            [
              [q('Nóng dần lên vì ở gần mặt trời hơn', 'It warms, being nearer the sun'), q('Đỉnh núi cao thường ấm hay lạnh hơn dưới chân?', 'Are high peaks warmer or colder than the foot?')],
              [q('Giữ nguyên độ ấm, vì không nhận nhiệt', 'It stays as warm, as no heat comes in'), q('Không nhận nhiệt, nhưng nó có phải đẩy gì không?', 'No heat, but does it have to push something?')],
              [q('Nguội đi, hơi nước đọng lại thành mây', 'It cools and its vapour forms cloud'), q('Nở ra là đẩy không khí chung quanh, tốn nội năng.', 'Expanding pushes the air around and spends internal energy.'), true],
              [q('Tan mất hết, không còn không khí nữa', 'It vanishes and no air is left'), q('Người leo núi thở bằng gì?', 'What do climbers breathe?')]
            ],
            q('Vì vậy sườn đón gió hay mưa. Qua bên kia, gió đi xuống bị nén nên khô và nóng, như gió Lào.', 'So the windward side is rainy. On the far side the air sinks, is squeezed, and turns dry and hot, like the Lao wind.'),
            { svg: figP2, alt: q('Gió đi lên sườn núi.', 'Wind going up a slope.') }),
          mc('p12ie-p3', 'explain',
            q('Xe tải đổ đèo dài, tài xế rà phanh suốt. Xuống tới chân đèo thì phanh bốc khói. Vì sao?', 'A truck goes down a long pass with its brakes held on all the way. At the bottom the brakes smoke. Why?'),
            [
              [q('Vì nắng chiếu thẳng vào bánh xe', 'The sun shines straight on the wheels'), q('Đi ban đêm thì phanh có bốc khói không?', 'At night, would the brakes still smoke?')],
              [q('Năng lượng của xe dồn vào má phanh', 'The truck’s energy ends up in the brakes'), q('Ma sát sinh công, nội năng má phanh tăng vọt.', 'Friction does work, and the pads’ internal energy shoots up.'), true],
              [q('Vì động cơ truyền nhiệt xuống bánh', 'The engine sends its heat to the wheels'), q('Đi đường bằng, máy vẫn nóng, phanh có khói không?', 'On flat road the engine is hot: do brakes smoke?')],
              [q('Vì gió thổi mạnh làm bụi đường bốc lên', 'Strong wind is lifting dust off the road'), q('Mùi khét ấy là mùi bụi hay mùi cháy?', 'Is that smell dust, or something burning?')]
            ],
            q('Phanh quá nóng thì mất tác dụng. Tài xế phải về số thấp để động cơ hãm xe, và dừng nghỉ khi ngửi mùi khét.', 'Overheated brakes stop working. Drivers should use a low gear so the engine holds the truck, and stop to rest at a burning smell.'),
            { svg: figP3, alt: q('Xe tải trên dốc.', 'A truck on a slope.') }),
          {
            id: 'p12ie-p4', type: 'numeric', kind: 'compute',
            prompt: q('Khí trong xi lanh nhận 120 J nhiệt rồi đẩy pít-tông, sinh công 75 J. Nội năng của khí tăng bao nhiêu?', 'Gas in a cylinder takes in 120 J of heat and pushes a piston, doing 75 J of work. By how much does its internal energy rise?'),
            figure: { svg: figP4, alt: q('Nhận 120, đẩy ra 75.', '120 in, 75 out.') },
            answer: 45, tolerance: 0, unit: q('J', 'J'),
            commonErrors: [
              { value: 195, feedback: q('Công đó khí nhận vào, hay khí bỏ ra?', 'Was that work done on the gas, or by it?') },
              { value: 120, feedback: q('Con tính phần nhận rồi. Khí có tiêu bớt không?', 'You have what came in. Did the gas spend some?') }
            ],
            wrongFeedback: q('Khí đẩy pít-tông thì nó được thêm hay mất bớt năng lượng?', 'When gas pushes a piston, does it gain or lose energy?'),
            hint: q('Nhận là cộng, cho là trừ.', 'In is plus, out is minus.'),
            explain: q('120 − 75 = 45 J. Phần còn giữ lại làm các phân tử khí chạy nhanh hơn, nên khí nóng lên.', '120 − 75 = 45 J. The part kept makes gas molecules run faster, so the gas gets hotter.')
          },
          {
            id: 'p12ie-p5', type: 'order', kind: 'predict',
            prompt: q('Một nhịp nổ của xe máy. Xếp thứ tự các việc trong xi lanh.', 'One firing stroke of a motorbike. Put what happens in the cylinder in order.'),
            figure: { svg: figP5, alt: q('Pít-tông, ống bô, tia lửa.', 'A piston, an exhaust pipe, a spark.') },
            items: [
              { text: q('Bugi bật tia lửa vào khí đã nén', 'The plug sparks into squeezed gas') },
              { text: q('Xăng cháy, khí nóng lên dữ dội', 'Petrol burns and the gas gets fiercely hot') },
              { text: q('Khí nở ra, đẩy mạnh pít-tông', 'Gas expands and pushes the piston hard') },
              { text: q('Khí đã nguội bớt bị đẩy ra ống bô', 'The cooler gas is pushed out of the exhaust') }
            ],
            wrongFeedback: q('Phải có gì thì xăng mới cháy?', 'What must happen before petrol can burn?'),
            hint: q('Lửa, cháy, đẩy, thải.', 'Spark, burn, push, exhaust.'),
            explain: q('Hoá năng của xăng thành nội năng của khí, rồi một phần thành công. Phần còn lại đi theo khói và làm nóng máy.', 'Petrol’s chemical energy becomes internal energy, then part becomes work. The rest leaves with the exhaust and warms the engine.')
          },
          mc('p12ie-p6', 'compute',
            q('Mỗi chu trình, một động cơ nhận 800 J nhiệt và sinh công 200 J. Hiệu suất của nó là bao nhiêu?', 'In each cycle an engine takes in 800 J of heat and does 200 J of work. What is its efficiency?'),
            [
              [q('25%', '25%'), q('Phần có ích chia cho phần nhận vào.', 'Useful part over the part taken in.'), true],
              [q('75%', '75%'), q('Đó là phần dùng được hay phần bỏ đi?', 'Is that the useful part or the wasted one?')],
              [q('20%', '20%'), q('Con có cộng cả hai số vào mẫu không?', 'Did you add both numbers for the divisor?')],
              [q('40%', '40%'), q('200 là mấy phần của 800?', 'What fraction of 800 is 200?')]
            ],
            q('200 : 800 = 25%. Còn 600 J toả ra ngoài, nên xe nào cũng cần két nước hay cánh tản nhiệt.', '200 : 800 = 25%. The other 600 J goes outside, so every vehicle needs a radiator or cooling fins.'),
            { svg: figP6, alt: q('Nhận 800, làm được 200.', '800 in, 200 of work.') })
        ]
      },
      apply: {
        intro: q('Ống bô xe máy, ví điện tử, và chiếc quạt “tự quay mãi”.', 'A motorbike exhaust, an e-wallet, and a fan that “spins forever”.'),
        questions: [
          mc('p12ie-a1', 'real-world',
            q('Ba vừa chạy xe máy đường dài về. Em bé lon ton lại đứng sát ống bô. Con làm gì?', 'Dad has just ridden a long way home. The toddler wanders up beside the exhaust pipe. What do you do?'),
            [
              [q('Kéo em ra, dựng xe quay bô vào tường', 'Pull the child away; turn the pipe to the wall'), q('Khí thải nóng đã truyền nhiệt cho ống bô suốt đường đi.', 'Hot exhaust has been heating the pipe the whole way.'), true],
              [q('Dội nước lạnh lên ống bô cho nguội liền', 'Pour cold water on the pipe to cool it fast'), q('Nước gặp ống mấy trăm độ thì thành gì, bắn vào ai?', 'On a pipe that hot, what does water become, and who gets hit?')],
              [q('Kệ, vì máy đã tắt thì ống bô nguội liền', 'Leave it; once the engine stops, the pipe is cool'), q('Tắt bếp rồi chảo có nguội ngay không?', 'Is a pan cool the moment the stove is off?')],
              [q('Lấy khăn mỏng che ống bô lại cho em khỏi thấy', 'Hang a thin cloth over the pipe to hide it'), q('Khăn mỏng gặp ống nóng thì có thể ra sao?', 'What may happen to thin cloth on a hot pipe?')]
            ],
            q('Lỡ bị bỏng: xả nước mát từ vòi khoảng 20 phút, đừng bôi kem đánh răng hay nước mắm. Bỏng rộng hoặc phồng lớn thì đi khám.', 'If burned, run cool tap water over it for about 20 minutes; no toothpaste or fish sauce. For a wide burn or big blisters, see a doctor.'),
            { svg: figA1, alt: q('Xe máy và em bé.', 'A motorbike and a toddler.') }),
          mc('p12ie-a2', 'connect',
            q('Mẹ nạp vào ví điện tử 100 nghìn, con mua đồ hết 30 nghìn. Số dư tăng 70 nghìn. Giống điều gì trong bài?', 'Mum puts 100 thousand into your e-wallet and you spend 30 thousand. The balance rises by 70 thousand. What is this like?'),
            [
              [q('Khí luôn nở ra', 'Gas always expanding'), q('Số dư có lúc nào cũng tăng không?', 'Does a balance always rise?')],
              [q('Mọi vật nóng như nhau', 'All things equally hot'), q('Ở đây có so hai vật với nhau không?', 'Are two bodies compared here?')],
              [q('Nhiệt đi từ lạnh sang nóng', 'Heat going from cold to hot'), q('Chiều này có tự xảy ra được không?', 'Can that direction happen by itself?')],
              [q('Độ biến thiên nội năng', 'Change in internal energy'), q('Nhận nhiệt là nạp, sinh công là tiêu.', 'Heat in is a deposit; work done is spending.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ví cho xem số dư, còn nội năng thì ta chỉ đo được phần thay đổi.', 'The picture breaks at one point: a wallet shows its balance, but we can measure just the change in internal energy.'),
            { svg: figA2, alt: q('Ví có tiền vào và tiền ra.', 'A wallet with money in and out.') }),
          {
            id: 'p12ie-a3', type: 'open', kind: 'explain',
            prompt: q('Trên mạng rao “quạt tự quay mãi, không cần điện, không cần pin”, giá 2 triệu. Ba định mua. Con nói gì với ba?', 'An online ad sells a “fan that spins forever with no power and no battery” for 2 million dong. Dad wants it. What do you tell Dad?'),
            figure: { svg: figA3, alt: q('Cánh quạt và luồng gió.', 'Fan blades and a stream of air.') },
            points: [
              q('Quạt đẩy gió là sinh công, phải lấy năng lượng từ đâu đó.', 'Pushing air is work, so energy must come from somewhere.'),
              q('Ma sát và không khí luôn lấy bớt, nên nó sẽ dừng.', 'Friction and air keep taking energy, so it will stop.'),
              q('Máy như vậy chưa ai làm được; đừng chuyển tiền.', 'Nobody has ever made one; do not send money.')
            ],
            model: q('Ba khoan mua. Quạt thổi gió là đang sinh công, mà theo định luật I thì công phải lấy từ đâu đó. Không điện, không pin thì nó chỉ quay bằng đà lúc đầu, ma sát sẽ làm nó dừng. Quảng cáo kiểu này thường giấu pin, hoặc lừa tiền. Nhà mình đừng đặt cọc.', 'Dad, please wait. A fan blowing air does work, and by the first law that must come from somewhere. With no power it has just its first push, and friction will stop it. Such ads often hide a battery or are scams. Let us not pay a deposit.'),
            explain: q('Nhiều cơ quan cấp bằng sáng chế thường từ chối xét máy chạy mãi nếu không có mẫu chạy thật.', 'Many patent offices usually refuse perpetual motion machines unless a working one is shown.')
          }
        ],
        mission: q('Lấy một sợi thun to. Chạm vào môi trên, kéo căng thật nhanh, thấy gì? Giữ căng vài giây rồi thả chùng lại, chạm lần nữa. Con đoán lúc nào thun nhận công?', 'Take a wide rubber band. Touch it to your upper lip and stretch it fast: what do you feel? Hold a few seconds, let it relax, touch again. When was work being done on it?')
      },
      review: {
        cards: [
          { id: 'p12ie-r1', front: q('Nội năng của một vật gồm những phần nào?', 'What makes up an object’s internal energy?'), back: q('Động năng và thế năng của mọi phân tử.', 'Kinetic and potential energy of all its molecules.') },
          { id: 'p12ie-r2', front: q('Có mấy cách làm nội năng đổi?', 'How many ways can internal energy change?'), back: q('Hai: thực hiện công và truyền nhiệt.', 'Two: doing work and heating.') },
          { id: 'p12ie-r3', front: q('Trong ΔU = A + Q, khí sinh công thì A mang dấu gì?', 'In ΔU = A + Q, what sign has A when gas does work?'), back: q('Dấu âm.', 'Negative.') },
          { id: 'p12ie-r4', front: q('Nhiệt lượng khác nội năng ở đâu?', 'How is heat different from internal energy?'), back: q('Nội năng ở trong vật; nhiệt lượng là phần đang truyền.', 'Internal energy is inside; heat is what is passing.') },
          { id: 'p12ie-r5', front: q('Khí nở nhanh trong bình cách nhiệt thì nóng hay lạnh đi?', 'Gas expands quickly in an insulated flask: warmer or colder?'), back: q('Lạnh đi, vì nó sinh công bằng nội năng của mình.', 'Colder, since it works at the cost of its own energy.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
