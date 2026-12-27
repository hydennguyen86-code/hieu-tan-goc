/* Lesson: p12-charles — Định luật Charles, quá trình đẳng áp (Vật lí 12, Chương II, Bài 10). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-charles/warm-lab'].model, D = M.draw;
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
  function loon(x, y, r, c) { return dot(x, y, r, c || '#f472b6') + path('M' + x + ',' + (y + r + 2) + ' V112', INK, 3); }
  function bottle(x) { return path('M' + (x - 8) + ',44 V58 Q' + (x - 26) + ',66 ' + (x - 26) + ',80 V108 H' + (x + 26) + ' V80 Q' + (x + 26) + ',66 ' + (x + 8) + ',58 V44', INK, 5); }
  function airship(x, y) { return '<path d="M' + (x - 32) + ',' + y + ' Q' + (x - 32) + ',' + (y - 36) + ' ' + x + ',' + (y - 36) + ' Q' + (x + 32) + ',' + (y - 36) + ' ' + (x + 32) + ',' + y + ' L' + (x + 11) + ',' + (y + 34) + ' H' + (x - 11) + ' Z" fill="#fb923c" stroke="' + INK + '" stroke-width="3"/>' + tile(x - 12, y + 46, 24, 16, '#a16207') + path('M' + (x - 11) + ',' + (y + 35) + ' V' + (y + 46) + ' M' + (x + 11) + ',' + (y + 35) + ' V' + (y + 46), INK, 3); }
  function ring(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="22"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#facc15" stroke-width="16"/>'; }
  function flake(x, y) { return path('M' + (x - 16) + ',' + y + ' H' + (x + 16) + ' M' + (x - 8) + ',' + (y - 14) + ' L' + (x + 8) + ',' + (y + 14) + ' M' + (x + 8) + ',' + (y - 14) + ' L' + (x - 8) + ',' + (y + 14), '#0ea5e9', 5); }

  var figHook = card(loon(58, 52, 36) + go(108, 62, 140, 62, INK) + tile(158, 14, 66, 96, '#e0f2fe') + flake(191, 62) + go(238, 62, 270, 62, INK) + loon(304, 60, 19) + big(362, 84, '?', RED, 48), 126);

  /* learning part 1 */
  var figHot = card(piston(62, '#bae6fd', true) + thermo(122, 72) + go(150, 62, 184, 62, INK) + piston(236, '#fca5a5') + go(286, 76, 286, 34, RED) + thermo(332, 34), 124);
  var figCold = card(piston(62, '#fca5a5') + thermo(122, 34) + go(150, 62, 184, 62, INK) + piston(236, '#bae6fd', true) + go(286, 34, 286, 76, BLUE) + thermo(332, 72), 124);
  var figSame = card(piston(86, '#fdba74') + tile(66, 2, 40, 14, '#475569') + sep(174) + piston(270, '#fdba74', true) + tile(250, 2, 40, 14, '#475569') + path('M330,54 H356 M330,70 H356', INK, 6), 124);

  /* learning part 2 */
  var figLaw = card(big(120, 48, 'T × 2', RED, 34) + big(286, 48, 'V × 2', BLUE, 34) + big(200, 104, 'V₁/T₁ = V₂/T₂', INK, 34), 126);
  var figKelvin = card(thermo(58, 44) + big(138, 74, '27 °C', RED, 28) + go(202, 63, 238, 63, INK) + big(304, 74, '300 K', BLUE, 32), 124);
  var figLine = card(path('M60,106 H372 M60,106 V14', INK, 4) + path('M60,106 L168,74', '#94a3b8', 5) + path('M168,74 L346,22', RED, 7) + big(38, 34, 'V', INK, 26) + big(354, 88, 'T', INK, 26) + big(34, 108, '0', INK, 26), 126);

  /* learning part 3 */
  var figFloat = card(airship(84, 46) + fire(150, 104, 0.8) + sep(192) + go(236, 98, 236, 26, RED) + balls([[290, 30], [344, 44], [312, 82], [362, 96]], '#fb923c', 8), 124);
  var figBreeze = card('<path d="M20,92 H200 V114 H20 Z" fill="#7dd3fc"/><path d="M200,82 H380 V114 H200 Z" fill="#facc15"/>' + sun(338, 38) + go(270, 72, 270, 24, RED) + go(100, 62, 212, 62, BLUE), 124);

  /* questions */
  var figC1 = card(bottle(76) + dot(76, 34, 10, '#f472b6') + go(118, 62, 148, 62, INK) + jar(212) + '<path d="M171,52 H253 V101 H171 Z" fill="#fca5a5"/>' + steam(196, 30) + big(332, 84, '?', RED, 54), 126);
  var figC2 = card(piston(62, '#fca5a5', true) + fire(62, 122, 0.4) + go(112, 62, 146, 62, INK) + piston(196, '#fca5a5') + big(326, 84, '?', RED, 54), 130);
  var figP1 = card(big(72, 52, '20', BLUE, 32) + big(72, 102, '1 L', INK, 26) + go(110, 62, 144, 62, INK) + big(186, 52, '40', RED, 32) + big(186, 102, '2 L', INK, 26) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(airship(84, 46) + fire(168, 84, 1) + path('M146,90 L190,46', RED, 7) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(path('M24,104 H250', INK, 4) + path('M40,104 L240,20 M40,104 L240,48 M40,104 L240,76', '#64748b', 5) + dot(40, 104, 9, RED) + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(piston(64, '#fdba74', true) + thermo(124, 72) + go(150, 62, 182, 62, INK) + thermo(214, 32) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(loon(62, 50, 34, '#4ade80') + go(112, 62, 146, 62, INK) + flake(190, 62) + big(326, 84, '?', RED, 54), 126);
  var figA1 = card(dot(72, 62, 38, '#fff') + path('M46,42 Q74,62 94,34', INK, 5) + sep(140) + glass(196, 66, '#7dd3fc') + big(326, 84, '?', RED, 54), 126);
  var figA2 = card('<ellipse cx="116" cy="62" rx="72" ry="42" fill="none" stroke="#a16207" stroke-width="6"/>' + balls([[80, 50], [116, 40], [152, 54], [96, 82], [136, 82]], '#fcd9b6', 9) + go(44, 62, 14, 62, INK) + go(188, 62, 220, 62, INK) + big(326, 84, '?', RED, 54), 126);
  var figA3 = card(ring(74, 62, 32) + sun(196, 62) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(piston(48, '#bae6fd', true) + go(92, 62, 120, 62, INK) + piston(164, '#fca5a5') + big(300, 71, 'V₁/T₁ = V₂/T₂', INK, 21), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-charles',
    version: 1,
    minutes: 45,
    summary: q('Khí nóng lên thì cần nhiều chỗ hơn. Con tìm xem nhiều hơn bao nhiêu, và vì sao phải đếm nhiệt độ từ độ không tuyệt đối.', 'Warmer gas needs more room. Find out how much more, and why temperature must be counted from absolute zero.'),
    terms: [q('quá trình đẳng áp', 'isobaric process'), q('định luật Charles', 'Charles’s law'), q('nhiệt độ tuyệt đối', 'absolute temperature')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 12, Bài 10: Định luật Charles', 'Grade 12 physics: Charles’s law (Vietnamese)'), url: 'https://www.youtube.com/watch?v=NzhfQ8SYqVM' },
      { kind: 'video', lang: 'en', source: 'EarthPen', verified: '2026-12-27', title: q('Định luật Charles, hoạt hình (tiếng Anh)', 'Charles’ Law, animation'), url: 'https://www.youtube.com/watch?v=twCcSsHmMgI' }
    ],
    steps: {
      hook: {
        scenario: q('Tối qua em con cất quả bóng bay vào ngăn đá. Sáng ra, nó teo nhỏ và nhăn nheo. Em tưởng bóng xì, nhưng để trên bàn một lúc nó lại căng như cũ.', 'Last night your sibling put a balloon in the freezer. By morning it was small and wrinkled. It seemed to have leaked, yet after a while on the table it was as full as before.'),
        prompt: q('Vì sao quả bóng teo lại?', 'Why did the balloon shrink?'),
        figure: { svg: figHook, alt: q('Quả bóng trước và sau khi vào ngăn đá.', 'A balloon before and after the freezer.') },
        options: [
          { text: q('Khí lọt ra ngoài, rồi tự chui vào', 'Air leaked out, then crept back in') },
          { text: q('Phân tử khí co nhỏ lại vì lạnh', 'The cold made its molecules smaller') },
          { text: q('Phân tử chậm lại, đẩy vỏ yếu hơn', 'Slower molecules push the skin less') }
        ],
        answer: 2,
        reveal: q('Trong ngăn đá, phân tử khí chậm lại và đập vào vỏ yếu hơn. Không khí bên ngoài vẫn ép như cũ, nên vỏ bóng bị ép nhỏ lại tới khi hai bên cân nhau. Ấm lên, phân tử nhanh trở lại và bóng căng ra.', 'In the freezer the gas molecules slow down and hit the skin more weakly. The outside air presses as before, so the balloon is squeezed until both sides balance. Once warm, the molecules speed up and it fills out.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-charles/warm-lab',
        tasks: [
          { id: 'p12ch-t1', auto: true, text: q('Mở Nở hay co. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Grow or shrink. Get 4 cases right on the first guess.') },
          { id: 'p12ch-t2', auto: true, text: q('Mở Chỗ chứa mới. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The new room. Get 4 cases right on the first guess.') },
          { id: 'p12ch-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: sáng lạnh, lốp xe đạp nhà con mềm hơn hay cứng hơn buổi trưa?', 'Answer for yourself, then tick: on a cold morning, is your bike tyre softer or harder than at noon?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Khí nóng lên, khí lạnh đi', 'Gas warming, gas cooling'), items: [
              { svg: figHot, alt: q('Khí nóng lên, pít-tông dâng cao.', 'Gas warms and the piston rises.'), text: q('**Nóng lên**, phân tử chạy nhanh, đập mạnh hơn và đẩy pít-tông: khí **nở ra**.', '**Heated**, molecules move faster, hit harder and push the piston: the gas **expands**.') },
              { svg: figCold, alt: q('Khí lạnh đi, pít-tông tụt xuống.', 'Gas cools and the piston sinks.'), text: q('**Lạnh đi**, phân tử chậm lại, đập yếu hơn; bên ngoài ép vào nên khí **co lại**.', '**Cooled**, molecules slow and hit more weakly; the outside presses in and the gas **shrinks**.') },
              { svg: figSame, alt: q('Hai pít-tông cùng vật nặng, khác độ cao.', 'Two pistons with one load, at different heights.'), text: q('Lượng khí và **áp suất giữ nguyên**, chỉ nhiệt độ và thể tích đổi: quá trình **đẳng áp**.', 'Amount and **pressure stay fixed**; just temperature and volume change: an **isobaric** process.') }
          ] },
          { type: 'check', question: mc('p12ch-c1', 'predict',
            q('Con chụp miệng quả bóng bay xẹp lên một chai thuỷ tinh rỗng, rồi đặt chai vào thau nước ấm. Quả bóng thế nào?', 'You stretch a limp balloon over the neck of an empty glass bottle, then stand the bottle in warm water. What does the balloon do?'),
            [
              [q('Bị hút tụt vào trong lòng chai', 'It gets sucked down into the bottle'), q('Khí trong chai đang nóng lên hay nguội đi?', 'Is the air in the bottle warming or cooling?')],
              [q('Từ từ đứng dậy và phồng ra', 'It slowly stands up and fills out'), q('Khí trong chai nóng lên, cần nhiều chỗ hơn.', 'The air in the bottle warms and needs more room.'), true],
              [q('Nằm yên, vì chai rỗng không có gì', 'Nothing, as an empty bottle holds nothing'), q('Chai “rỗng” thật ra đang chứa gì?', 'What does an “empty” bottle really hold?')],
              [q('Đầy nước ấm từ thau tràn vào', 'It fills with warm water from the bowl'), q('Nước có đường nào để vào chai không?', 'Is there any way in for the water?')]
            ],
            q('Nhấc chai sang thau nước đá, quả bóng xẹp lại. Không ai thêm hay bớt chút khí nào.', 'Move the bottle to iced water and the balloon goes limp again. Nobody added or removed any air.'),
            { svg: figC1, alt: q('Chai chụp bóng xẹp và thau nước ấm.', 'A bottle with a limp balloon and a warm bowl.') }) },
          { type: 'chain', title: q('Định luật Charles', 'Charles’s law'), items: [
              { svg: figLaw, alt: q('T nhân hai thì V nhân hai.', 'T doubles, V doubles.'), text: q('Thể tích **tỉ lệ thuận** với nhiệt độ tuyệt đối: **V₁/T₁ = V₂/T₂**.', 'Volume is **directly proportional** to absolute temperature: **V₁/T₁ = V₂/T₂**.') },
              { svg: figKelvin, alt: q('27 °C là 300 K.', '27 °C is 300 K.'), text: q('T phải tính bằng **kelvin**: lấy độ C cộng 273. Ví dụ 27 °C là 300 K.', 'T must be in **kelvin**: add 273 to degrees Celsius. For example, 27 °C is 300 K.') },
              { svg: figLine, alt: q('Đường thẳng của V theo T, kéo dài về 0.', 'A straight line of V against T, extended to 0.'), text: q('Vẽ V theo T được **đường thẳng**; kéo dài ra thì đi qua gốc toạ độ, tức 0 K.', 'Plotting V against T gives a **straight line**; extended, it passes through the origin, 0 K.') }
          ] },
          { type: 'check', question: mc('p12ch-c2', 'explain',
            q('Khí bị nhốt dưới một pít-tông nặng, trượt tự do. Đun nhẹ thì pít-tông đi lên rồi dừng. Vì sao nó dừng ở chỗ cao hơn?', 'Gas is trapped under a heavy, free-sliding piston. Warm it gently and the piston rises, then stops. Why does it stop higher up?'),
            [
              [q('Khí nóng nhẹ đi nên kéo pít-tông lên', 'Hot gas grows lighter and pulls it up'), q('Khí bị nhốt thì khối lượng có mất đi không?', 'Can trapped gas lose any mass?')],
              [q('Lửa sinh thêm phân tử khí ở dưới', 'The flame makes extra gas molecules'), q('Phân tử có chui qua đáy xi lanh được không?', 'Can molecules get through the cylinder base?')],
              [q('Đập mạnh hơn, nhưng thưa hơn', 'Hits get harder but also rarer'), q('Hai điều bù nhau, nên áp suất trở lại như cũ.', 'The two balance, so pressure is back where it was.'), true],
              [q('Pít-tông nóng lên nên tự nhẹ bớt', 'The piston gets hot and loses weight'), q('Nung nóng một cục sắt, cân có nhẹ đi không?', 'Does heating a lump of iron make it lighter?')]
            ],
            q('Vật nặng trên pít-tông không đổi, nên áp suất khí lúc cân bằng cũng không đổi. Chỉ có chỗ chứa thay đổi.', 'The load on the piston is the same, so the balanced gas pressure is the same too. Just the room changes.'),
            { svg: figC2, alt: q('Pít-tông thấp, rồi cao hơn khi được đun.', 'A low piston, then a higher one when heated.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figFloat, alt: q('Khinh khí cầu, ngọn lửa, các hạt thưa ra.', 'A hot-air balloon, a flame, spread-out particles.'), text: q('**Khinh khí cầu**: khí nóng nở ra, một phần thoát khỏi túi, phần còn lại nhẹ hơn nên cả khí cầu bay lên.', '**Hot-air balloon**: heated air expands and some spills out; what remains is lighter, so the balloon rises.') },
              { svg: figBreeze, alt: q('Khí trên đất nóng bay lên, gió từ biển thổi vào.', 'Air over hot land rises; wind blows in from the sea.'), text: q('**Gió biển**: trưa nắng, đất nóng nhanh hơn nước. Khí trên đất nở, bay lên, gió mát từ biển thổi vào.', '**Sea breeze**: at noon land heats faster than water. Its air expands and rises, and cool sea air blows in.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Đường thẳng này chỉ đúng với khí loãng, chưa quá lạnh. Khí thật hoá lỏng trước khi tới 0 K, nên không có khí nào co về thể tích 0.', 'The straight line holds for thin gases that are not too cold. Real gases turn liquid before 0 K, so none shrinks to zero volume.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Pít-tông dâng lên khi nóng; công thức Charles.', 'A piston rising when hot; Charles’s formula.') },
        keyPoints: [
          { svg: figHot, alt: q('Nóng lên thì nở.', 'Heated, it expands.'), text: q('Áp suất giữ nguyên: nóng thì nở, lạnh thì co.', 'At fixed pressure: hot expands, cold shrinks.') },
          { svg: figKelvin, alt: q('Đổi về kelvin.', 'Change to kelvin.'), text: q('Đổi nhiệt độ ra kelvin trước khi tính.', 'Change to kelvin before you calculate.') },
          { svg: figLaw, alt: q('V và T tỉ lệ thuận.', 'V and T in proportion.'), text: q('V₁/T₁ = V₂/T₂: T gấp đôi, V gấp đôi.', 'V₁/T₁ = V₂/T₂: double T, double V.') }
        ],
        links: [
          { lesson: 'p12-boyle', note: q('Áp suất khí là do phân tử đập vào thành.', 'Gas pressure comes from molecules hitting walls.') },
          { lesson: 'p12-temperature', note: q('Đổi độ C sang kelvin và độ không tuyệt đối.', 'Changing Celsius to kelvin, and absolute zero.') }
        ]
      },
      practice: {
        questions: [
          mc('p12ch-p1', 'find-error',
            q('Phúc nói: “Khí ở 20 °C chiếm 1 L. Đun tới 40 °C, áp suất như cũ, thì nó chiếm 2 L.” Phúc nhầm ở đâu?', 'Phuc says: “A gas at 20 °C fills 1 L. Heat it to 40 °C at the same pressure and it fills 2 L.” Where is the slip?'),
            [
              [q('Khí nóng lên phải co lại', 'Hot gas ought to shrink'), q('Quả bóng trên miệng chai ấm phồng ra hay xẹp đi?', 'Did the balloon on the warm bottle fill or sag?')],
              [q('Đun nóng thì thể tích giữ nguyên', 'Heating leaves volume unchanged'), q('Thứ được giữ nguyên ở đây là đại lượng nào?', 'Which quantity is being held here?')],
              [q('Phải tăng gấp bốn mới hợp lí', 'It should become four times as big'), q('Con lấy số bốn từ đâu ra?', 'Where would four come from?')],
              [q('40 °C không nóng gấp đôi 20 °C', '40 °C is not twice as hot as 20 °C'), q('Đổi ra: 293 K lên 313 K, chỉ thêm khoảng 7%.', 'In kelvin: 293 K to 313 K, about 7% more.'), true]
            ],
            q('Số 0 của thang Celsius chỉ là chỗ nước đông. Muốn so gấp mấy lần thì phải đếm từ độ không tuyệt đối.', 'Zero Celsius is just where water freezes. To compare “how many times”, count from absolute zero.'),
            { svg: figP1, alt: q('Hai cặp số của Phúc.', 'Phuc’s two pairs of numbers.') }),
          mc('p12ch-p2', 'what-if',
            q('Khinh khí cầu đang bay ngang trời. Người lái tắt bếp đốt và không bật lại. Điều gì xảy ra tiếp theo?', 'A hot-air balloon is drifting across the sky. The pilot turns the burner off and leaves it off. What happens next?'),
            [
              [q('Bay cao mãi, vì không còn nặng lửa', 'It climbs on, freed from the flame'), q('Ngọn lửa có làm khí cầu nặng thêm không?', 'Was the flame weighing it down?')],
              [q('Đứng yên tại chỗ cho tới sáng mai', 'It hangs still there until next morning'), q('Khí bên trong có giữ nóng mãi được không?', 'Can the air inside stay hot forever?')],
              [q('Khí bên trong nguội dần, nó hạ xuống', 'The air inside cools and it comes down'), q('Khí nguội đặc hơn, khí cầu nặng lên từng chút.', 'Cooler air is denser, so it gets heavier bit by bit.'), true],
              [q('Nổ tung, vì khí lạnh nở ra rất nhanh', 'It bursts, as cold air expands so fast'), q('Khí lạnh đi thì cần nhiều hay ít chỗ hơn?', 'Does cooling air need more room or less?')]
            ],
            q('Người lái bật bếp từng đợt ngắn để giữ độ cao, và để nguội từ từ khi muốn đáp.', 'Pilots fire the burner in short bursts to hold height, and let it cool slowly to land.'),
            { svg: figP2, alt: q('Khinh khí cầu và ngọn lửa đã tắt.', 'A hot-air balloon and a flame turned off.') }),
          mc('p12ch-p3', 'explain',
            q('Đo thể tích của ba chất khí khác nhau khi làm lạnh dần, vẽ ba đường thẳng. Kéo dài ra, cả ba gặp trục ở −273 °C. Điều đó gợi ý gì?', 'You cool three different gases, measure their volumes and draw three straight lines. Extended, all meet the axis at −273 °C. What does this suggest?'),
            [
              [q('Ba chất khí thật ra là một chất', 'The three gases are really one gas'), q('Nếu là một chất thì ba đường có tách nhau không?', 'Would one gas give three separate lines?')],
              [q('Có một mức lạnh không thể vượt qua', 'There is a cold no one can go below'), q('Thấp hơn nữa thì thể tích thành số âm, vô lí.', 'Any lower and the volume would be negative: absurd.'), true],
              [q('Máy đo hỏng khi trời quá lạnh', 'The meter breaks when it is too cold'), q('Con có đo tới tận đó không, hay chỉ kéo dài?', 'Did you measure that far, or just extend?')],
              [q('Mọi chất khí đông đặc ở đúng mức đó', 'All gases freeze at exactly that point'), q('Oxygen và nước hoá lỏng ở cùng nhiệt độ không?', 'Do oxygen and water turn liquid at the same point?')]
            ],
            q('Từ suy luận này, Kelvin đặt ra thang nhiệt độ bắt đầu ngay tại đó. Khí thật hoá lỏng trước khi tới nơi.', 'From this reasoning Kelvin built a scale that starts right there. Real gases turn liquid before reaching it.'),
            { svg: figP3, alt: q('Ba đường thẳng gặp nhau ở một điểm.', 'Three straight lines meeting at one point.') }),
          {
            id: 'p12ch-p4', type: 'numeric', kind: 'compute',
            prompt: q('Xi lanh có pít-tông trượt tự do chứa 12 L khí ở 27 °C. Nung khí tới 127 °C, áp suất như cũ. Thể tích mới là bao nhiêu lít?', 'A cylinder with a free-sliding piston holds 12 L of gas at 27 °C. It is heated to 127 °C at the same pressure. What is the new volume in litres?'),
            figure: { svg: figP4, alt: q('Pít-tông và hai nhiệt kế.', 'A piston and two thermometers.') },
            answer: 16, tolerance: 0, unit: q('L', 'L'),
            commonErrors: [
              { value: 9, feedback: q('Nóng lên thì khí nở hay co?', 'Does gas grow or shrink when heated?') },
              { value: 56.4, feedback: q('Con đã cộng 273 vào cả hai nhiệt độ chưa?', 'Did you add 273 to both temperatures?') }
            ],
            wrongFeedback: q('Cộng 273 vào mỗi nhiệt độ trước.', 'First add 273 to each temperature.'),
            hint: q('V₂ = V₁ × T₂ : T₁.', 'V₂ = V₁ × T₂ : T₁.'),
            explain: q('27 °C là 300 K, 127 °C là 400 K. 12 × 400 : 300 = 16 L.', '27 °C is 300 K and 127 °C is 400 K. 12 × 400 : 300 = 16 L.')
          },
          {
            id: 'p12ch-p5', type: 'order', kind: 'predict',
            prompt: q('Con kiểm tra định luật bằng một ống thuỷ tinh nhỏ, một giọt dầu và vài ly nước ấm. Xếp thứ tự các bước.', 'You test the law with a thin glass tube, a drop of oil and some cups of warm water. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Dùng giọt dầu nhốt một cột khí trong ống', 'Trap a column of air in the tube with the oil drop') },
              { text: q('Nhúng ống vào ly nước ấm, đợi giọt dầu đứng yên', 'Stand it in warm water until the drop stops moving') },
              { text: q('Ghi chiều dài cột khí và nhiệt độ nước', 'Note the length of the air column and the water temperature') },
              { text: q('Đổi nhiệt độ ra kelvin, chia từng cặp rồi so', 'Change to kelvin, divide each pair and compare') }
            ],
            wrongFeedback: q('Muốn chia thì trong sổ phải có sẵn gì?', 'What must be in your notes before you divide?'),
            hint: q('Nhốt khí, làm ấm, ghi, tính.', 'Trap, warm, note, work out.'),
            explain: q('Giọt dầu trượt được nên khí trong ống luôn chịu áp suất bằng không khí bên ngoài.', 'The drop can slide, so the trapped air always stays at the pressure of the air outside.')
          },
          mc('p12ch-p6', 'compute',
            q('Quả bóng thí nghiệm chứa 30 L khí ở 300 K. Làm lạnh xuống 100 K, áp suất như cũ, khí chưa hoá lỏng. Thể tích còn bao nhiêu?', 'A test balloon holds 30 L of gas at 300 K. It is cooled to 100 K at the same pressure and has not turned liquid. What volume is left?'),
            [
              [q('10 L', '10 L'), q('Nhiệt độ còn một phần ba thì thể tích cũng vậy.', 'A third of the temperature, a third of the volume.'), true],
              [q('90 L', '90 L'), q('Lạnh đi mà khí lại nở ra gấp ba sao?', 'Would cooling make it three times bigger?')],
              [q('20 L', '20 L'), q('Con trừ hay chia? Hai đại lượng này tỉ lệ thuận.', 'Did you subtract or divide? These two are proportional.')],
              [q('30 L', '30 L'), q('Đó là lúc đầu. Khí đã lạnh đi nhiều rồi.', 'That was at the start. The gas is far colder now.')]
            ],
            q('30 × 100 : 300 = 10 L. Số đã là kelvin sẵn nên không cần cộng gì thêm.', '30 × 100 : 300 = 10 L. The numbers are already in kelvin, so there is nothing to add.'),
            { svg: figP6, alt: q('Quả bóng được làm lạnh.', 'A balloon being cooled.') })
        ]
      },
      apply: {
        intro: q('Bóng bàn móp, vòng dây nhảy múa, và chiếc phao giữa trưa nắng.', 'A dented ball, a dancing rope loop, and a swim ring in the noon sun.'),
        questions: [
          mc('p12ch-a1', 'real-world',
            q('Quả bóng bàn của con bị dẫm móp một chỗ, nhưng chưa nứt. Muốn nó tròn lại, con làm gì?', 'Your table-tennis ball got stepped on and has a dent, but no crack. How do you make it round again?'),
            [
              [q('Nhờ người lớn rót ly nước nóng, thả bóng vào', 'Ask an adult for a cup of hot water, drop it in'), q('Khí bên trong nóng lên, đẩy chỗ móp bật ra.', 'The air inside warms and pushes the dent out.'), true],
              [q('Bỏ vào ngăn đá qua đêm cho vỏ bóng cứng lại', 'Leave it in the freezer all night to harden'), q('Khí bên trong lạnh đi thì đẩy mạnh hay yếu hơn?', 'Does colder air inside push harder or softer?')],
              [q('Hơ thẳng lên bếp lửa, xoay đều tay cho tròn', 'Hold it over a flame, turning it evenly'), q('Bóng nhựa gần lửa thì có thể xảy ra chuyện gì?', 'What can happen to plastic near a flame?')],
              [q('Chọc một lỗ nhỏ, thổi hơi vào rồi dán lại', 'Poke a small hole, blow in and tape it shut'), q('Bóng có lỗ và miếng dán thì nảy còn đều không?', 'Will a taped ball still bounce true?')]
            ],
            q('Dùng muỗng ấn bóng xuống và vớt ra, đừng thò tay. Bóng nứt thì khí thoát ra, cách này không dùng được.', 'Push it under and lift it out with a spoon, not your fingers. If the ball is cracked, air leaks out and this will not work.'),
            { svg: figA1, alt: q('Quả bóng móp và một ly nước.', 'A dented ball and a cup of water.') }),
          mc('p12ch-a2', 'connect',
            q('Các bạn nhảy trong một vòng dây, bên ngoài có người kéo giữ đều tay. Nhạc nhanh lên, các bạn va vào dây mạnh hơn, vòng dây nới rộng. Giống điều gì?', 'Pupils dance inside a rope loop that helpers hold with a steady pull. The music speeds up, they bump the rope harder and the loop widens. What is this like?'),
            [
              [q('Bịt đầu ống tiêm rồi ấn vào', 'Pushing in a blocked syringe'), q('Vòng dây đang hẹp lại hay rộng ra?', 'Is the loop narrowing or widening?')],
              [q('Bơm thêm khí vào bánh xe đạp', 'Pumping more air into a bike tyre'), q('Có thêm bạn nào bước vào vòng không?', 'Did any more pupils step in?')],
              [q('Nước đá tan dần thành nước lỏng', 'Ice slowly turning into water'), q('Lúc đầu các bạn có đứng yên thành hàng không?', 'Were they standing in rows at first?')],
              [q('Nung khí dưới pít-tông tự do', 'Heating gas under a free piston'), q('Số hạt như cũ, lực giữ như cũ, chỉ nhanh hơn.', 'Same number, same outside pull, just faster.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: các bạn nghe nhạc nên cùng nhịp, còn phân tử bay loạn, mỗi hạt một tốc độ.', 'The picture breaks at one point: dancers share a beat, while molecules fly wildly, each at its own speed.'),
            { svg: figA2, alt: q('Các bạn trong vòng dây được kéo giữ.', 'Pupils inside a held rope loop.') }),
          {
            id: 'p12ch-a3', type: 'open', kind: 'explain',
            prompt: q('Đi biển, sáng sớm anh con bơm phao thật căng rồi để giữa bãi cát tới trưa mới xuống tắm. Con khuyên anh thế nào, và vì sao?', 'At the beach your brother pumps a swim ring very tight early in the morning, then leaves it on the sand until a noon swim. What do you advise, and why?'),
            figure: { svg: figA3, alt: q('Phao bơi và mặt trời.', 'A swim ring and the sun.') },
            points: [
              q('Nắng làm khí trong phao nóng lên và nở ra.', 'Sun heats the air in the ring and it expands.'),
              q('Phao đang căng sẵn thì dễ bung đường dán.', 'A tight ring may split at its seams.'),
              q('Bơm vừa tay, để chỗ râm, xuống nước kiểm lại.', 'Fill it less, keep it shaded, check it in the water.')
            ],
            model: q('Anh đừng bơm căng quá. Phơi nắng, khí trong phao nóng lên và nở ra, phao dễ bung đường dán. Mình bơm vừa tay thôi rồi để trong bóng râm. Xuống nước mát khí lại co, phao mềm đi, nên trước khi bơi phải bóp thử và bơm bù.', 'Do not pump it so tight. In the sun the air inside heats up and expands, and the seams may split. Fill it a bit less and keep it in the shade. In cool water the air shrinks and the ring goes soft, so squeeze it and top it up before you swim.'),
            explain: q('Phao bơm hơi chỉ là đồ chơi, không thay được áo phao. Xuống biển luôn cần người lớn trông.', 'A blow-up ring is just a toy and cannot replace a life jacket. Always have an adult watching in the sea.')
          }
        ],
        mission: q('Chụp quả bóng bay lên miệng chai rỗng. Đặt chai vào thau nước ấm vài phút, rồi chuyển sang thau nước đá. Ghi lại quả bóng thay đổi thế nào mỗi lần.', 'Stretch a balloon over an empty bottle. Stand it in warm water for a few minutes, then move it to iced water. Note how the balloon changes each time.')
      },
      review: {
        cards: [
          { id: 'p12ch-r1', front: q('Định luật Charles viết thế nào?', 'How is Charles’s law written?'), back: q('V₁/T₁ = V₂/T₂.', 'V₁/T₁ = V₂/T₂.') },
          { id: 'p12ch-r2', front: q('Khi nào được dùng định luật Charles?', 'When may you use Charles’s law?'), back: q('Khi lượng khí và áp suất không đổi.', 'When amount and pressure are fixed.') },
          { id: 'p12ch-r3', front: q('Vì sao phải đổi ra kelvin?', 'Why change to kelvin?'), back: q('Vì chỉ kelvin mới đếm từ độ không tuyệt đối.', 'Because kelvin counts from absolute zero.') },
          { id: 'p12ch-r4', front: q('Vì sao khí nóng lên thì nở?', 'Why does gas expand when heated?'), back: q('Phân tử nhanh hơn, đập mạnh hơn, đẩy thành ra.', 'Molecules go faster, hit harder and push outward.') },
          { id: 'p12ch-r5', front: q('Khinh khí cầu bay lên nhờ đâu?', 'What lifts a hot-air balloon?'), back: q('Khí nóng bên trong loãng hơn khí bên ngoài.', 'The hot air inside is thinner than the air outside.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
