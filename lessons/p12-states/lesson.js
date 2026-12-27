/* Lesson: p12-states — Cấu trúc của chất, sự chuyển thể (Vật lí 12, Chương I, Bài 1). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-states/particle-lab'].model, D = M.draw;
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

  var figHook = card(pot(76, 48) + fire(76, 112, 1.2) + go(136, 62, 170, 62, INK) + pot(232, 48) + fire(204, 112, 1.2) + fire(232, 112, 1.2) + fire(260, 112, 1.2) + big(340, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSolid = card(jar(96) + grid(70, 60, '#60a5fa') + sep(172) + ice(236, 62) + path('M290,46 L278,62 L290,78 M316,46 L328,62 L316,78', '#64748b', 4), 124);
  var figLiquid = card(jar(96) + balls([[64, 94], [81, 90], [98, 94], [115, 90], [130, 94], [72, 75], [89, 73], [106, 76], [124, 73]], '#38bdf8') + sep(172) + glass(232, 62, '#38bdf8') + '<ellipse cx="318" cy="88" rx="44" ry="12" fill="#38bdf8" stroke="' + INK + '" stroke-width="3"/>', 124);
  var figGas = card(jar(96) + balls([[68, 34], [112, 28], [92, 58], [124, 66], [66, 88], [108, 92]], '#fdba74') + sep(172) + dot(236, 58, 32, '#fdba74') + path('M236,90 V112', INK, 3) + go(290, 62, 340, 34, INK) + go(290, 72, 340, 96, INK), 124);

  /* learning part 2 */
  var figMelt = card(path('M30,106 H376 M30,106 V14', INK, 4) + path('M36,98 L100,66', BLUE, 6) + path('M100,66 H232', RED, 8) + path('M232,66 L300,24', BLUE, 6) + ice(166, 34).replace(/width="44" height="44"/, 'width="36" height="36"') + drop(336, 60), 124);
  var figEvap = card('<path d="M28,64 H212 V108 H28 Z" fill="#7dd3fc"/>' + path('M26,34 V110 H214 V34', INK, 5) + balls([[60, 88], [96, 92], [134, 86], [176, 92]], '#38bdf8') + balls([[78, 42], [160, 38]], '#ef4444') + path('M78,28 V12 M160,24 V10', RED, 4) + go(238, 62, 282, 62, INK) + thermo(330, 66), 124);
  var figBoil = card('<path d="M28,40 H212 V108 H28 Z" fill="#7dd3fc"/>' + path('M26,16 V110 H214 V16', INK, 5) + balls([[60, 90], [94, 66], [130, 92], [150, 60], [184, 84]], '#fff', 10) + go(262, 14, 262, 52, INK) + go(300, 14, 300, 52, INK) + path('M240,64 H322', '#7dd3fc', 9) + balls([[260, 90], [300, 90]], '#fff', 10), 124);

  /* learning part 3 */
  var figBrown = card(path('M40,34 L76,82 L104,30 L142,88 L170,44 L204,92', '#64748b', 4) + dot(204, 92, 11, '#7c2d12') + sep(238) + glass(306, 62, '#7dd3fc') + dots([[296, 60], [306, 72], [316, 62]], '#1e3a8a'), 124);
  var figHeat = card(fire(44, 82, 1.7) + go(78, 46, 116, 30, INK) + go(78, 78, 116, 94, INK) + balls([[150, 30], [214, 30]], '#ef4444') + path('M164,24 H190 M164,36 H190', RED, 4) + balls([[150, 94], [214, 94]], '#60a5fa') + path('M164,94 H174 M190,94 H200', INK, 4) + sep(250) + thermo(290, 40) + ice(346, 74), 124);

  /* questions */
  var figC1 = card(glass(60, 62, '#fca5a5') + drop(60, 14).replace(/#38bdf8|#0ea5e9/g, '#1e3a8a') + sep(114) + glass(168, 62, '#93c5fd') + drop(168, 14).replace(/#38bdf8|#0ea5e9/g, '#1e3a8a') + big(326, 84, '?', RED, 54), 126);
  var figC2 = card(ice(54, 44) + fire(54, 112, 1.3) + thermo(150, 72) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(tile(24, 36, 120, 68, '#7dd3fc') + balls([[50, 86], [84, 62], [116, 84]], '#fff', 11) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(path('M20,106 L92,24 L164,106 Z', '#64748b', 6) + pot(224, 72) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(man(50) + dots([[24, 40], [76, 34], [26, 76], [78, 70]], '#38bdf8') + path('M120,40 H190 M108,62 H204 M120,84 H190', '#94a3b8', 6) + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(balls([[44, 54], [60, 54], [44, 70], [60, 70]], '#38bdf8') + go(86, 62, 124, 62, INK) + tile(140, 14, 100, 98, '#fff') + balls([[158, 32], [222, 32], [158, 94], [222, 94]], '#fdba74') + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(steam(48, 62) + sep(130) + ice(196, 62) + sep(262) + glass(326, 62, '#38bdf8'), 124);
  var figP6 = card(path('M26,108 H232 M26,108 V16', INK, 4) + path('M32,100 L88,66 H172 L222,26', RED, 6) + path('M88,74 V108 M172,74 V108', '#64748b', 3) + big(326, 84, '?', RED, 54), 126);
  var figA1 = card(gas(84, 40) + tile(20, 76, 200, 12, '#475569') + fire(176, 112, 0.9) + fire(200, 112, 0.9) + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(grid(28, 40, '#fcd9b6') + sep(98) + balls([[120, 88], [138, 84], [156, 90], [130, 66], [148, 68]], '#fcd9b6') + sep(174) + balls([[196, 32], [240, 52], [204, 92], [256, 98]], '#fcd9b6') + big(332, 84, '?', RED, 54), 126);
  var figA3 = card(path('M34,30 L58,20 H92 L116,30 L106,52 L94,46 V84 H56 V46 L44,52 Z', '#2563eb', 6) + fire(75, 118, 0.9) + sep(148) + steam(172, 62) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(grid(28, 45, '#60a5fa') + go(94, 62, 126, 62, RED) + balls([[146, 88], [164, 84], [182, 89], [154, 68], [173, 67]], '#38bdf8') + go(204, 62, 236, 62, RED) + balls([[262, 32], [318, 28], [288, 62], [350, 66], [264, 94], [324, 98]], '#fdba74'), 124);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-states',
    version: 1,
    minutes: 45,
    summary: q('Mọi chất làm từ những hạt nhỏ xíu luôn chuyển động. Con dùng ý đó để giải thích rắn, lỏng, khí, và nhiệt đi đâu khi chất đổi thể.', 'All matter is made of tiny particles that never stop moving. Use this to explain solids, liquids and gases, and where heat goes when matter changes state.'),
    terms: [q('mô hình động học phân tử', 'kinetic particle model'), q('nóng chảy', 'melting'), q('sự sôi', 'boiling'), q('sự bay hơi', 'evaporation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 12, Bài 1: Cấu trúc của chất. Sự chuyển thể', 'Grade 12 physics: structure of matter and changes of state (Vietnamese)'), url: 'https://www.youtube.com/watch?v=VjP_NYwg5h4' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-12-27', title: q('Các thể của chất và sự chuyển thể (tiếng Anh)', 'States of Matter & Changing State'), url: 'https://www.youtube.com/watch?v=hkBrw2fG75U' }
    ],
    steps: {
      hook: {
        scenario: q('Nồi canh đang sôi sùng sục, không đậy nắp. Con đói quá nên vặn lửa to hết cỡ cho khoai mau mềm. Bọt trào mạnh hơn hẳn.', 'A pot of soup is at a rolling boil with no lid. You are starving, so you turn the flame right up to soften the potatoes. It bubbles far harder.'),
        prompt: q('Khoai có mềm nhanh hơn nhiều không?', 'Do the potatoes soften much faster?'),
        figure: { svg: figHook, alt: q('Nồi canh lửa nhỏ và lửa to.', 'A soup pot on a low and a high flame.') },
        options: [
          { text: q('Có, nước nóng thêm mấy chục độ', 'Yes, the water gets tens of degrees hotter') },
          { text: q('Có, bọt mạnh làm khoai vỡ ra', 'Yes, strong bubbles break them up') },
          { text: q('Không, nước chỉ cạn nhanh hơn', 'No, the water just boils away faster') }
        ],
        answer: 2,
        reveal: q('Nước đang sôi thì giữ nguyên khoảng 100 °C. Nhiệt thêm vào dùng để kéo hạt nước rời nhau thành hơi, nên canh chỉ mau cạn. Muốn mềm nhanh hơn thì cắt khoai nhỏ lại, hoặc dùng nồi áp suất.', 'Boiling water stays near 100 °C. The extra heat pulls water particles apart into vapour, so the soup just dries up sooner. To soften potatoes faster, cut them smaller or use a pressure cooker.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-states/particle-lab',
        tasks: [
          { id: 'p12st-t1', auto: true, text: q('Mở Đang ở thể nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which state. Get 4 cases right on the first guess.') },
          { id: 'p12st-t2', auto: true, text: q('Mở Chuyện gì xảy ra. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is happening. Get 4 cases right on the first guess.') },
          { id: 'p12st-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao tủ lạnh không đóng tuyết lại làm khô cục đá để lâu?', 'Answer for yourself, then tick: why do old ice cubes shrink in a frost-free freezer?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ba thể, cùng một loại hạt', 'Three states, the same particles'), items: [
              { svg: figSolid, alt: q('Hạt xếp hàng, rung tại chỗ; cục đá.', 'Particles in rows, shaking in place; an ice cube.'), text: q('**Rắn**: hạt sát nhau, lực hút mạnh, chỉ **rung tại chỗ**. Vì vậy có hình dạng riêng.', '**Solid**: particles are close, pull strongly and just **shake in place**. So it keeps its own shape.') },
              { svg: figLiquid, alt: q('Hạt sát nhau mà lộn xộn; ly nước, vũng nước.', 'Close but jumbled particles; a glass and a puddle.'), text: q('**Lỏng**: hạt vẫn sát nhau nhưng **trượt qua nhau** được. Có thể tích riêng, hình dạng theo bình chứa.', '**Liquid**: particles stay close but **slide past one another**. It has its own volume and takes the container’s shape.') },
              { svg: figGas, alt: q('Hạt xa nhau; quả bóng bay.', 'Particles far apart; a balloon.'), text: q('**Khí**: hạt ở **rất xa nhau**, lực hút rất yếu, bay mọi hướng. Vì vậy nó chiếm hết bình và dễ nén.', '**Gas**: particles are **very far apart**, barely pull, and fly every way. So it fills any container and is easy to squeeze.') }
          ] },
          { type: 'check', question: mc('p12st-c1', 'predict',
            q('Con nhỏ một giọt mực vào ly nước nóng và một giọt vào ly nước lạnh, không khuấy. Mực ở ly nào lan nhanh hơn?', 'You put one ink drop in hot water and one in cold water, with no stirring. In which glass does ink spread faster?'),
            [
              [q('Ly lạnh, vì nước lạnh đặc hơn', 'The cold one, as cold water is thicker'), q('Đặc hơn thì mực dễ chen vào hay khó chen vào?', 'If it were thicker, would ink slip in easily?')],
              [q('Ly nóng, vì hạt nước chạy nhanh', 'The hot one, as its particles move fast'), q('Hạt nước xô đẩy hạt mực liên tục, càng nóng càng xô mạnh.', 'Water keeps jostling the ink, harder when hot.'), true],
              [q('Bằng nhau, vì không ly nào bị khuấy', 'Equal, since neither glass is stirred'), q('Không ai khuấy thì các hạt có đứng yên không?', 'With no stirring, do the particles stand still?')],
              [q('Không ly nào, mực nằm yên dưới đáy', 'Neither; the ink just stays at the bottom'), q('Để qua đêm thì ly nước có màu gì?', 'Left overnight, what colour is the water?')]
            ],
            q('Pha trà bằng nước nóng cũng vậy: màu và vị ra nhanh hơn hẳn nước nguội.', 'Tea is the same: in hot water, colour and taste come out much faster than in cool water.'),
            { svg: figC1, alt: q('Hai ly nước và hai giọt mực.', 'Two glasses of water and two ink drops.') }) },
          { type: 'chain', title: q('Đổi từ thể này sang thể kia', 'From one state to another'), items: [
              { svg: figMelt, alt: q('Đồ thị đi lên, nằm ngang, rồi đi lên.', 'A graph that rises, goes flat, then rises.'), text: q('Chất rắn kết tinh **nóng chảy** ở một nhiệt độ xác định. Suốt lúc chảy, nhiệt độ **không đổi**.', 'A crystalline solid **melts** at one definite temperature. All the while it melts, the temperature **does not change**.') },
              { svg: figEvap, alt: q('Hạt nhanh rời mặt nước, nhiệt kế tụt.', 'Fast particles leave the surface; the reading falls.'), text: q('**Bay hơi**: những hạt nhanh nhất ở **mặt thoáng** thoát đi, ở mọi nhiệt độ. Phần ở lại nguội bớt.', '**Evaporation**: the fastest particles at the **open surface** escape, at any temperature. What stays behind gets cooler.') },
              { svg: figBoil, alt: q('Bọt trong nồi; không khí đè xuống mặt nước.', 'Bubbles in a pot; air pressing on the water.'), text: q('**Sôi**: hơi sinh ra **cả trong lòng** chất lỏng, ở một nhiệt độ. Không khí đè càng mạnh, nhiệt độ sôi càng cao.', '**Boiling**: vapour also forms **inside** the liquid, at one temperature. The harder the air presses, the higher that temperature.') }
          ] },
          { type: 'check', question: mc('p12st-c2', 'explain',
            q('Bếp vẫn đun đều, nước đá trong nồi đang tan. Nhiệt kế đứng yên ở 0 °C. Nhiệt từ bếp đi đâu?', 'The stove heats steadily and ice in the pot is melting. The thermometer stays at 0 °C. Where does the heat go?'),
            [
              [q('Bay hết ra ngoài, đá không nhận', 'It all escapes; the ice takes none'), q('Không nhận nhiệt thì đá có tan nhanh lên không?', 'With no heat taken, would it melt faster?')],
              [q('Biến thành khối lượng của nước', 'It becomes extra mass of water'), q('Cân trước và sau khi tan, con thấy sao?', 'Weigh it before and after: what do you see?')],
              [q('Dùng để gỡ hạt khỏi chỗ cố định', 'It frees particles from fixed places'), q('Hạt chưa chạy nhanh hơn, chỉ mới rời hàng.', 'They are not faster yet, just out of line.'), true],
              [q('Bị nhiệt kế giữ lại ở trong ống', 'The thermometer keeps it in its tube'), q('Rút nhiệt kế ra thì đá có ngừng tan không?', 'Take it out: does the ice stop melting?')]
            ],
            q('Nhờ vậy thùng đá giữ cá lạnh cả ngày: đá còn thì trong thùng vẫn quanh 0 °C.', 'That is why an ice box keeps fish cold all day: while ice remains, it stays near 0 °C.'),
            { svg: figC2, alt: q('Nước đá trên bếp, nhiệt kế.', 'Ice over a flame and a thermometer.') }) },
          { type: 'chain', title: q('Mô hình giải thích được gì', 'What the model explains'), items: [
              { svg: figBrown, alt: q('Đường đi gấp khúc của hạt phấn; mực lan trong nước.', 'A zigzag path of a pollen speck; ink spreading.'), text: q('Hạt phấn hoa trong nước chạy **gấp khúc** không ngừng, vì các phân tử nước **va đập** từ mọi phía.', 'Pollen specks in water **zigzag** without end, since water molecules **strike** them from every side.') },
              { svg: figHeat, alt: q('Nhiệt đi hai ngả: hạt nhanh hơn, hoặc hạt xa nhau.', 'Heat goes two ways: faster, or farther apart.'), text: q('Nhiệt làm một trong hai việc: cho hạt **chạy nhanh hơn** (nóng lên), hoặc **kéo hạt xa nhau** (đổi thể).', 'Heat does one of two jobs: make particles **move faster** (warmer) or **pull them apart** (change of state).') }
          ] },
          { type: 'callout', kind: 'model', text: q('Vẽ hạt thành viên bi tròn cho dễ. Hạt thật không có màu, không cứng, và khoảng cách trong thể khí lớn hơn hình vẽ nhiều.', 'We draw particles as round balls. Real ones have no colour, are not hard, and in a gas lie much farther apart than drawn.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ba cách xếp hạt.', 'Three arrangements of particles.') },
        keyPoints: [
          { svg: figSummary, alt: q('Rắn, lỏng, khí.', 'Solid, liquid, gas.'), text: q('Ba thể khác nhau ở khoảng cách và chuyển động của hạt.', 'The states differ in particle spacing and motion.') },
          { svg: figMelt, alt: q('Đoạn nằm ngang.', 'The flat part.'), text: q('Đang chảy hay đang sôi, nhiệt độ đứng yên.', 'While melting or boiling, the temperature holds.') },
          { svg: figEvap, alt: q('Hạt nhanh thoát đi.', 'Fast particles leave.'), text: q('Bay hơi ở mặt thoáng, làm phần còn lại nguội đi.', 'Evaporation at the surface cools what is left.') }
        ],
        links: [
          { lesson: 'p8-thermal-energy', note: q('Lớp dưới đã học: vật càng nóng, hạt chạy càng nhanh.', 'Learned earlier: the hotter, the faster the particles.') },
          { lesson: 'c6-states', note: q('Ba thể của chất, nhìn bằng mắt.', 'The three states, seen with the eye.') }
        ]
      },
      practice: {
        questions: [
          mc('p12st-p1', 'find-error',
            q('Nồi nước đã sôi nửa tiếng. Lan nói: “Bong bóng to kia là không khí bị nhốt trong nước.” Lan sai ở đâu?', 'A pot has boiled for half an hour. Lan says: “Those big bubbles are air trapped in the water.” What is wrong?'),
            [
              [q('Bong bóng là khói từ bếp chui vào', 'Bubbles are smoke coming from the stove'), q('Khói đi xuyên đáy nồi bằng cách nào?', 'How would smoke pass through the pot?')],
              [q('Bong bóng là oxygen tách khỏi nước', 'Bubbles are oxygen split out of the water'), q('Đun ở nhà có đủ sức xé phân tử nước không?', 'Can a home stove tear water molecules apart?')],
              [q('Bong bóng rỗng, không có gì bên trong', 'Bubbles are empty with nothing inside'), q('Rỗng thật thì nước xung quanh có ép bẹp nó không?', 'If empty, would the water not crush it?')],
              [q('Đó là hơi nước sinh ra trong lòng nước', 'They are water vapour made inside it'), q('Không khí hoà tan đã thoát hết từ lúc nước mới ấm.', 'Dissolved air left long ago, when it was just warm.'), true]
            ],
            q('Vì là hơi nước nên bong bóng gặp nước nguội thì xẹp. Tiếng reo trước khi sôi là do vậy.', 'Being vapour, bubbles collapse on meeting cooler water. That makes the singing sound before a boil.'),
            { svg: figP1, alt: q('Nồi nước có bong bóng.', 'A pot of water with bubbles.') }),
          mc('p12st-p2', 'what-if',
            q('Đi cắm trại trên núi cao, nước sôi ở khoảng 90 °C. Con vẫn nấu cơm nồi thường, đúng số phút như ở nhà. Cơm sẽ thế nào?', 'Camping on a high mountain, water boils near 90 °C. You cook rice in a plain pot for the usual minutes. How is it?'),
            [
              [q('Cháy khét, vì nước sôi sớm hơn', 'Burnt, because water boils sooner'), q('Sôi sớm có làm nước nóng hơn không?', 'Does an early boil make water hotter?')],
              [q('Ngon y như ở nhà, vì nước đã sôi', 'Just like home, since the water did boil'), q('Gạo chín nhờ bọt hay nhờ độ nóng?', 'Is rice cooked by bubbles or by heat?')],
              [q('Còn sượng, vì nước không đủ nóng', 'Half raw, as the water is not hot enough'), q('Không khí loãng đè nhẹ nên hơi thoát ra sớm.', 'Thin air presses less, so vapour forms early.'), true],
              [q('Nhão ra, vì trên núi nhiều hơi nước', 'Mushy, as mountains hold more vapour'), q('Hơi nước ngoài trời có chui vào nồi đang sôi không?', 'Does outside vapour enter a boiling pot?')]
            ],
            q('Nồi áp suất làm ngược lại: ép mạnh hơn nên nước tới khoảng 120 °C mới sôi, đồ ăn mềm nhanh.', 'A pressure cooker does the reverse: it presses harder, so water boils near 120 °C and food softens fast.'),
            { svg: figP2, alt: q('Ngọn núi và nồi cơm.', 'A mountain and a rice pot.') }),
          mc('p12st-p3', 'explain',
            q('Con vừa ở hồ bơi lên, gió thổi qua là run, dù trời nóng. Lau khô thì hết. Vì sao?', 'You climb out of a pool and a breeze makes you shiver, though the day is hot. Dry off and it stops. Why?'),
            [
              [q('Gió mang hơi lạnh từ nơi khác tới', 'The wind brings cold from elsewhere'), q('Lau khô rồi, vẫn gió đó, sao hết run?', 'Dry, in the same wind, why no shiver?')],
              [q('Hạt nhanh bay đi, lớp nước còn lại nguội', 'Fast particles leave; the film left is cooler'), q('Lớp nước nguội ấy lấy tiếp nhiệt từ da con.', 'That cooler film then draws heat from your skin.'), true],
              [q('Nước hồ ngấm vào làm máu bị loãng', 'Pool water soaks in and thins your blood'), q('Da con có thấm nước vào máu nhanh vậy không?', 'Does skin let water into blood that fast?')],
              [q('Nước trên da lạnh hơn nước dưới hồ sẵn rồi', 'Water on skin was colder than the pool all along'), q('Hai thứ nước ấy từ một chỗ mà ra, đúng không?', 'Did both not come from the same pool?')]
            ],
            q('Vì vậy tắm xong nhớ lau khô ngay, nhất là em bé và người già.', 'So dry off right after a bath, above all babies and older people.'),
            { svg: figP3, alt: q('Người còn ướt đứng trước gió.', 'A wet person in the wind.') }),
          {
            id: 'p12st-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một chất hoá hơi thì chiếm chỗ gấp 1000 lần lúc lỏng. Số hạt không đổi. Theo mỗi chiều dài, rộng, cao, khoảng cách giữa các hạt tăng gấp mấy lần?', 'A substance turns to vapour and fills 1000 times the space it had as a liquid. The number of particles is the same. Along each of length, width and height, how many times wider is the gap?'),
            figure: { svg: figP4, alt: q('Vài hạt sát nhau, rồi cách xa nhau.', 'A few particles close together, then far apart.') },
            answer: 10, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 1000, feedback: q('Đó là cả thể tích. Một chiều thôi thì sao?', 'That is the whole volume. What about one direction?') },
              { value: 500, feedback: q('Có phải chia đôi không? Thể tích là tích của mấy chiều?', 'Is it a halving? Volume is a product of how many lengths?') }
            ],
            wrongFeedback: q('Tìm số nhân với chính nó ba lần thì ra số đề cho.', 'Find a number that, used three times in a product, gives the number in the problem.'),
            hint: q('Dài × rộng × cao.', 'Length × width × height.'),
            explain: q('10 × 10 × 10 = 1000. Hạt cách xa cỡ đó nên lực hút gần như không còn. Vì vậy hơi tự toả ra khắp phòng.', '10 × 10 × 10 = 1000. That far apart, the pull between particles almost vanishes, so vapour spreads through a room by itself.')
          },
          {
            id: 'p12st-p5', type: 'order', kind: 'predict',
            prompt: q('Lấy một khay đá −18 °C ra đun đều tới khi cạn. Xếp thứ tự các việc xảy ra.', 'Take a tray of ice at −18 °C and heat it steadily until none is left. Put the events in order.'),
            figure: { svg: figP5, alt: q('Hơi nước, cục đá, ly nước.', 'Steam, an ice cube, a glass of water.') },
            items: [
              { text: q('Đá ấm dần, hạt rung mạnh hơn tại chỗ', 'The ice warms; particles shake harder in place') },
              { text: q('Đá tan, nhiệt kế đứng yên lần đầu', 'Ice melts; the thermometer stops a first time') },
              { text: q('Nước nóng dần, hạt chạy nhanh hơn', 'Water warms; particles run faster') },
              { text: q('Nước cạn dần, nhiệt kế lại đứng yên', 'Water boils away; the thermometer stops again') }
            ],
            wrongFeedback: q('Lúc mới lấy ra, đá đã đủ ấm để tan chưa?', 'Fresh from the freezer, is the ice warm enough to melt?'),
            hint: q('Ấm, chảy, ấm, sôi.', 'Warm, melt, warm, boil.'),
            explain: q('Hai đoạn đứng yên là hai lần đổi thể. Đoạn sau lâu hơn nhiều, vì phải kéo các hạt rời hẳn nhau.', 'The two flat parts are the two changes of state. The later one lasts much longer, as particles must be pulled fully apart.')
          },
          mc('p12st-p6', 'compute',
            q('Bếp cấp đều 3 kJ mỗi phút. Đá bắt đầu tan ở phút 8 và tan hết ở phút 20. Riêng việc làm tan đá cần bao nhiêu nhiệt?', 'A stove gives a steady 3 kJ a minute. Ice starts melting at minute 8 and is all melted at minute 20. How much heat did the melting alone take?'),
            [
              [q('36 kJ', '36 kJ'), q('Chỉ tính đoạn nằm ngang trên đồ thị.', 'Count just the flat part of the graph.'), true],
              [q('60 kJ', '60 kJ'), q('Tám phút đầu, đá đã tan chưa?', 'In the first eight minutes, was it melting?')],
              [q('24 kJ', '24 kJ'), q('Phần đó làm đá ấm lên hay làm đá tan?', 'Did that part warm the ice or melt it?')],
              [q('84 kJ', '84 kJ'), q('Con có cộng hai mốc thời gian lại không?', 'Did you add the two times together?')]
            ],
            q('(20 − 8) × 3 = 36 kJ. Người ta đo được nhiệt làm tan một chất theo cách này.', '(20 − 8) × 3 = 36 kJ. This is how the heat needed to melt a substance is measured.'),
            { svg: figP6, alt: q('Đồ thị có đoạn nằm ngang.', 'A graph with a flat part.') })
        ]
      },
      apply: {
        intro: q('Bếp gas mini, sân trường giờ tan học, chiếc áo ngày nồm.', 'A small gas stove, a school yard at home time, a shirt on a damp day.'),
        questions: [
          mc('p12st-a1', 'real-world',
            q('Cả nhà nướng thịt bằng bếp gas mini. Vỉ nướng to trùm qua cả chỗ đặt bình gas. Con làm gì?', 'Your family grills on a small gas stove. The big grill plate also covers the gas can. What do you do?'),
            [
              [q('Tắt bếp, thay vỉ nhỏ để bình khỏi nóng', 'Turn it off and use a small plate'), q('Gas lỏng trong bình gặp nóng thì hoá hơi, ép vỏ bình dữ dội.', 'Heated, the liquid gas turns to vapour and pushes hard on the can.'), true],
              [q('Phủ khăn ướt lên thịt cho bớt khói', 'Lay a wet cloth on the meat to cut the smoke'), q('Khăn trên thịt có làm bình gas nguội đi không?', 'Does a cloth on meat cool the gas can?')],
              [q('Lắc bình vài cái cho gas ra đều hơn', 'Shake the can a little so the gas flows evenly'), q('Lắc bình khi lửa đang cháy thì có gì nguy hiểm?', 'What is the danger of shaking it over a flame?')],
              [q('Cứ nướng tiếp, vỏ thép không sao đâu', 'Carry on; the steel can will be fine'), q('Vỏ thép mỏng chịu được lực ép tăng mãi không?', 'Can thin steel take ever-growing pressure?')]
            ],
            q('Bình gas mini nổ vì bị nung nóng đã làm nhiều người bỏng nặng. Không đặt hai bếp sát nhau, không hơ bình đã hết.', 'Heated gas cans have burst and burned many people badly. Do not set two stoves side by side or warm an empty can.'),
            { svg: figA1, alt: q('Bình gas, vỉ nướng, ngọn lửa.', 'A gas can, a grill plate and flames.') }),
          mc('p12st-a2', 'connect',
            q('Trong giờ, học sinh ngồi yên từng hàng, chỉ nhúc nhích. Ra chơi, các bạn chen nhau ở cửa. Tan trường, mỗi bạn chạy một hướng. Giống điều gì?', 'In class, pupils sit in rows and just fidget. At break they squeeze past one another at the door. After school, each runs a different way. What is this like?'),
            [
              [q('Hạt lớn dần lên', 'Particles growing bigger'), q('Các bạn có to ra khi tan trường không?', 'Do pupils grow when school ends?')],
              [q('Ba loại hạt khác nhau', 'Three kinds of particle'), q('Vẫn lớp đó hay đổi sang người khác?', 'Is it the same class or other people?')],
              [q('Hạt tự sinh ra thêm', 'New particles appearing'), q('Sĩ số có tăng giữa buổi không?', 'Does the class get larger during the day?')],
              [q('Rắn, lỏng, rồi khí', 'Solid, liquid, then gas'), q('Vẫn những hạt ấy, chỉ khác cách sắp xếp và chuyển động.', 'The same particles, arranged and moving differently.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: học sinh mệt thì nghỉ, còn hạt không bao giờ ngừng chuyển động.', 'The picture breaks at one point: pupils rest when tired, while particles never stop moving.'),
            { svg: figA2, alt: q('Các bạn xếp hàng, chen nhau, toả ra.', 'Pupils in rows, crowding, then scattered.') }),
          {
            id: 'p12st-a3', type: 'open', kind: 'explain',
            prompt: q('Trời nồm, áo đồng phục mãi không khô. Em họ định hơ áo sát bếp gas. Con nói gì và chỉ cách nào an toàn hơn?', 'The air is damp and the school shirt will not dry. Your cousin plans to hold it over the gas stove. What do you say, and what is a safer way?'),
            figure: { svg: figA3, alt: q('Chiếc áo trên ngọn lửa, hơi nước.', 'A shirt over a flame, and vapour.') },
            points: [
              q('Nước bay hơi ở mọi nhiệt độ, không cần tới lúc sôi.', 'Water evaporates at any temperature; it need not boil.'),
              q('Gió và trải rộng áo giúp hạt nước thoát nhanh hơn.', 'Wind and spreading the shirt out let water escape faster.'),
              q('Vải sát lửa dễ cháy; dùng quạt, máy sấy hoặc máy hút ẩm.', 'Cloth near a flame catches fire; use a fan, dryer or dehumidifier.')
            ],
            model: q('Đừng hơ, vải bắt lửa nhanh lắm. Nước không cần sôi mới bay hơi. Vắt kĩ, giũ phẳng, treo trên móc rồi bật quạt thổi vào. Nhà có máy hút ẩm hay máy điều hoà chế độ khô thì để chung phòng, không khí khô hơn nên nước thoát nhanh hơn.', 'Please do not; cloth catches fire fast. Water need not boil to leave. Wring it well, shake it flat, hang it up and point a fan at it. If you have a dehumidifier or an air conditioner on dry mode, use that room: drier air takes water faster.'),
            explain: q('Trời nồm, không khí đã chứa nhiều hơi nước nên hạt bay ra rồi lại quay về, vì vậy áo lâu khô.', 'In damp air there is already much vapour, so particles leave and come back, and the shirt dries slowly.')
          }
        ],
        mission: q('Nhờ người lớn đứng cùng. Bỏ đá vào ly, cắm nhiệt kế phòng bếp, ghi số mỗi hai phút tới khi đá tan hết rồi thêm mười phút nữa. Số đứng yên ở đoạn nào?', 'Ask an adult to join you. Put ice in a glass with a kitchen thermometer and note the reading every two minutes until it has all melted, then ten minutes more. Where does the reading stand still?')
      },
      review: {
        cards: [
          { id: 'p12st-r1', front: q('Ba thể khác nhau ở điều gì của hạt?', 'What about particles differs in the three states?'), back: q('Khoảng cách, lực hút và cách chuyển động.', 'Spacing, pull and way of moving.') },
          { id: 'p12st-r2', front: q('Vì sao nhiệt độ đứng yên khi đá đang tan?', 'Why does the temperature hold while ice melts?'), back: q('Nhiệt dùng để phá trật tự của hạt, chưa làm hạt nhanh hơn.', 'Heat breaks up the order; it does not yet speed them up.') },
          { id: 'p12st-r3', front: q('Bay hơi khác sôi ở đâu?', 'How does evaporation differ from boiling?'), back: q('Bay hơi: ở mặt thoáng, mọi nhiệt độ. Sôi: cả trong lòng, một nhiệt độ.', 'Evaporation: at the surface, any temperature. Boiling: inside too, one temperature.') },
          { id: 'p12st-r4', front: q('Lên núi cao, nước sôi sớm hay muộn hơn?', 'High on a mountain, does water boil sooner or later?'), back: q('Sớm hơn, dưới 100 °C, vì không khí đè nhẹ.', 'Sooner, below 100 °C, as the air presses less.') },
          { id: 'p12st-r5', front: q('Chuyển động gấp khúc của hạt phấn cho biết gì?', 'What does the zigzag of pollen specks tell us?'), back: q('Phân tử nước chuyển động không ngừng.', 'Water molecules never stop moving.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
