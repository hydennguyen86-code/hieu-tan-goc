/* Lesson: p12-induction — Từ thông, hiện tượng cảm ứng điện từ, quy tắc Lenz, định luật Faraday (Vật lí 12, Chương III, Bài 16). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-induction/flux-lab'].model, D = M.draw;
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
  function bar(x, y, flip) { return tile(x - 40, y - 18, 40, 36, flip ? '#2563eb' : RED) + tile(x, y - 18, 40, 36, flip ? RED : '#2563eb') + big(x - 20, y + 8, flip ? 'S' : 'N', '#fff', 22) + big(x + 20, y + 8, flip ? 'N' : 'S', '#fff', 22); }
  function loop(x, y, rx, ry) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="#b45309" stroke-width="6"/>'; }
  function coil(x, y) { return [0, 1, 2, 3].map(function (i) { return loop(x - 24 + i * 16, y, 9, 32); }).join(''); }
  function meter(x, y, a) { return dot(x, y, 28, '#fff') + path('M' + x + ',' + (y + 10) + ' L' + (x + a) + ',' + (y - 16), RED, 6); }
  function pipe(x) { return tile(x - 30, 10, 60, 104, '#d97706') + tile(x - 16, 10, 32, 104, '#fff7ed'); }
  function plate(x, y) { return tile(x - 40, y, 80, 14, '#334155'); }

  var figHook = card(pipe(84) + tile(74, 48, 20, 20, RED) + go(140, 40, 140, 74, INK) + sep(182) + tile(222, 44, 20, 20, '#94a3b8') + go(264, 24, 264, 106, INK) + big(336, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figFlux = card(loop(108, 62, 22, 46) + go(24, 40, 196, 40, '#0f766e') + go(24, 62, 196, 62, '#0f766e') + go(24, 84, 196, 84, '#0f766e') + sep(224) + big(312, 74, 'Φ = B·S', INK, 34), 124);
  var figAngle = card(path('M66,18 V106', '#b45309', 9) + go(20, 40, 118, 40, '#0f766e') + go(20, 84, 118, 84, '#0f766e') + sep(142) + path('M166,62 H254', '#b45309', 9) + go(166, 34, 254, 34, '#0f766e') + go(166, 90, 254, 90, '#0f766e') + sep(278) + big(336, 76, '0', RED, 44), 124);
  var figWays = card(bar(56, 62, true) + go(104, 62, 128, 62, INK) + sep(144) + loop(180, 62, 13, 18) + go(200, 62, 220, 62, INK) + loop(244, 62, 17, 40) + sep(276) + loop(326, 62, 14, 40) + path('M352,36 Q378,62 352,88 M352,88 L370,84 M352,88 L352,70', INK, 5), 124);

  /* learning part 2 */
  var figInduce = card(bar(62, 62, true) + go(110, 62, 142, 62, INK) + coil(186, 62) + path('M218,62 H262', '#b45309', 5) + meter(292, 62, 16) + go(362, 92, 362, 32, RED), 124);
  var figLenz = card(bar(56, 38, true) + go(30, 82, 78, 82, INK) + go(78, 106, 30, 106, RED) + coil(158, 62) + sep(200) + bar(258, 38, true) + go(280, 82, 232, 82, INK) + go(232, 106, 280, 106, RED) + coil(360, 62), 124);
  var figFaraday = card(big(200, 78, 'e = N·ΔΦ/Δt', INK, 46), 124);

  /* learning part 3 */
  var figBrake = card(path('M20,40 Q80,20 120,84 H226', '#64748b', 7) + tile(132, 48, 48, 24, '#ef4444') + dot(142, 76, 6, INK) + dot(170, 76, 6, INK) + sep(248) + go(326, 48, 280, 48, RED) + go(280, 80, 340, 80, INK), 124);
  var figCard = card(tile(36, 24, 92, 60, '#dbeafe') + tile(48, 36, 68, 36, '#eff6ff') + go(142, 54, 170, 54, INK) + tile(186, 20, 66, 88, '#334155') + tile(198, 32, 42, 26, '#bbf7d0') + sep(280) + coil(340, 62), 124);

  /* questions */
  var figC1 = card(bar(70, 62, true) + coil(138, 62) + path('M170,62 H196', '#b45309', 5) + dot(226, 62, 28, '#fff') + big(326, 84, '?', RED, 54), 126);
  var figC2 = card(bar(62, 38, true) + go(110, 38, 134, 38, INK) + meter(196, 38, 6) + bar(62, 92, true) + go(110, 92, 162, 92, RED) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(go(20, 30, 220, 30, '#0f766e') + go(20, 94, 220, 94, '#0f766e') + path('M92,24 L148,100', '#b45309', 10) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(pipe(70) + sep(130) + pipe(190) + path('M190,8 V116', INK, 7) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(bar(62, 62, true) + go(110, 62, 142, 62, INK) + coil(186, 62) + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(coil(66, 62) + sep(116) + path('M144,104 H258 M144,104 V16', INK, 4) + path('M144,104 L240,28', '#0f766e', 7) + big(330, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(tile(56, 22, 100, 78, '#fff7ed') + big(106, 71, '20×30', INK, 24) + go(178, 62, 236, 62, '#0f766e') + big(326, 84, '?', RED, 54), 126);
  var figA1 = card(plate(90, 92) + tile(52, 40, 76, 24, '#1e293b') + '<ellipse cx="90" cy="78" rx="20" ry="7" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/>' + sep(152) + coil(206, 62) + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(kid(58, 40, 1) + kid(116, 40, 1) + go(140, 38, 190, 38, INK) + go(190, 86, 140, 86, RED) + big(326, 84, '?', RED, 54), 126);
  var figA3 = card(tile(36, 24, 110, 78, '#e2e8f0') + bar(91, 62) + path('M160,38 Q196,62 160,86 M160,86 L180,84 M160,86 L164,66', INK, 6) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(bar(56, 62, true) + go(104, 62, 128, 62, INK) + coil(164, 62) + big(300, 72, 'e = N·ΔΦ/Δt', INK, 26), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-induction',
    version: 1,
    minutes: 45,
    summary: q('Từ trường đổi thì sinh ra điện. Con học cách đếm từ trường xuyên qua một vòng dây, rồi tính xem nó cho bao nhiêu vôn.', 'A changing magnetic field makes electricity. Learn to count the field passing through a loop, then work out how many volts it gives.'),
    terms: [q('từ thông (vêbe)', 'magnetic flux (weber)'), q('cảm ứng điện từ', 'electromagnetic induction'), q('quy tắc Lenz', 'Lenz’s rule')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Vũ Tuấn Anh - Vật Lý', verified: '2026-12-27', title: q('Vật lí 12, Bài 16: Từ thông, cảm ứng điện từ', 'Grade 12 physics: flux and induction (Vietnamese)'), url: 'https://www.youtube.com/watch?v=kw9hX_bu5TY' },
      { kind: 'video', lang: 'en', source: 'Iken Edu', verified: '2026-12-27', title: q('Cảm ứng điện từ là gì? (tiếng Anh)', 'What is Electromagnetic Induction?'), url: 'https://www.youtube.com/watch?v=3HyORmBip-w' }
    ],
    steps: {
      hook: {
        scenario: q('Thầy thả viên bi sắt qua ống đồng, nó rơi vèo ra ngay. Thầy thả viên nam châm cùng cỡ, nó trôi xuống từ từ mấy giây mới ra, dù không chạm thành ống.', 'The teacher drops a steel ball through a copper pipe and it shoots out. A magnet of the same size drifts down for several seconds, though it never touches the sides.'),
        prompt: q('Cái gì giữ viên nam châm lại?', 'What holds the magnet back?'),
        figure: { svg: figHook, alt: q('Nam châm trong ống đồng, viên bi rơi bên ngoài.', 'A magnet in a copper pipe, a ball falling outside.') },
        options: [
          { text: q('Đồng hút nam châm về phía thành ống', 'The copper pulls it towards the walls') },
          { text: q('Ống đồng sinh ra dòng điện cản nó', 'Currents in the pipe hold it back') },
          { text: q('Không khí trong ống bị nén lại', 'The air in the pipe gets squashed') }
        ],
        answer: 2,
        reveal: q('Đồng không hút nam châm. Nhưng khi nam châm rơi, từ trường qua mỗi đoạn ống thay đổi, nên trong thành ống sinh ra dòng điện chạy vòng. Dòng điện này tạo từ trường chống lại sự rơi, như một cái phanh không chạm. Viên bi sắt không có từ trường mạnh nên không bị vậy.', 'Copper does not attract magnets. But as the magnet falls, the field through each bit of pipe changes, so currents run round inside the walls. They make a field that fights the fall, like a brake that never touches. The steel ball has no strong field, so nothing slows it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-induction/flux-lab',
        tasks: [
          { id: 'p12id-t1', auto: true, text: q('Mở Đẩy hay kéo. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Push or pull. Get 4 cases right on the first guess.') },
          { id: 'p12id-t2', auto: true, text: q('Mở Bao nhiêu vôn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How many volts. Get 4 cases right on the first guess.') },
          { id: 'p12id-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong nhà con, món đồ nào sạc hay hoạt động mà không cần dây nối?', 'Answer for yourself, then tick: what at home charges or works without a wire joining it?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ thông', 'Magnetic flux'), items: [
              { svg: figFlux, alt: q('Đường sức xuyên qua vòng dây.', 'Field lines passing through a loop.'), text: q('**Từ thông Φ** đo từ trường xuyên qua vòng dây. Xuyên thẳng góc thì **Φ = B·S**, đơn vị vêbe (Wb).', '**Flux Φ** measures the field passing through a loop. Straight through, **Φ = B·S**, in webers (Wb).') },
              { svg: figAngle, alt: q('Khung đứng: nhiều đường xuyên; khung nằm dọc: 0.', 'Loop across the field: many lines; loop along it: 0.'), text: q('Nghiêng khung thì từ thông giảm: **Φ = B·S·cos α**, α là góc giữa từ trường và đường vuông góc với mặt khung.', 'Tilting cuts the flux: **Φ = B·S·cos α**, where α is between the field and the line square to the loop.') },
              { svg: figWays, alt: q('Đưa nam châm tới; vòng dây to ra; xoay vòng dây.', 'Bringing a magnet; a growing loop; a turning loop.'), text: q('Có ba cách làm từ thông đổi: đổi **từ trường**, đổi **diện tích**, đổi **góc**.', 'Three ways to change the flux: change the **field**, the **area** or the **angle**.') }
          ] },
          { type: 'check', question: mc('p12id-c1', 'predict',
            q('Con cắm một nam châm rất mạnh vào giữa cuộn dây nối với đồng hồ đo điện, rồi để yên đó từ sáng tới chiều. Kim đồng hồ chỉ thế nào lúc chiều?', 'You slide a very strong magnet into a coil joined to an electric meter and leave it there from morning till afternoon. What does the meter show in the afternoon?'),
            [
              [q('Lệch hết cỡ, vì nam châm rất mạnh', 'Full swing, as the magnet is strong'), q('Mạnh, nhưng từ thông có đang thay đổi không?', 'Strong, yes, but is the flux changing?')],
              [q('Đứng ở số 0, dù nam châm mạnh', 'It sits at 0, strong magnet or not'), q('Từ thông lớn mà không đổi thì không sinh ra dòng điện.', 'A large but steady flux makes no current.'), true],
              [q('Lệch một nửa, vì từ tính đã mòn bớt', 'Half way, as the magnet has worn down'), q('Nam châm có mòn đi chỉ sau một buổi không?', 'Does a magnet wear out in an afternoon?')],
              [q('Quay tròn liên tục như quạt máy', 'It turns round and round like a fan'), q('Lấy đâu ra năng lượng để kim quay mãi?', 'Where would the energy for that come from?')]
            ],
            q('Faraday từng mắc nhầm chỗ này. Ông để nam châm yên và chờ mãi, tới khi rút ra thì kim mới giật.', 'Faraday tripped over this too. He left magnets still and waited, and saw the needle jump just as he pulled them away.'),
            { svg: figC1, alt: q('Nam châm nằm yên trong cuộn dây và đồng hồ.', 'A magnet at rest in a coil, and a meter.') }) },
          { type: 'chain', title: q('Từ thông đổi thì có điện', 'Changing flux makes electricity'), items: [
              { svg: figInduce, alt: q('Đưa nam châm vào cuộn dây, kim đồng hồ lệch.', 'A magnet enters a coil; the meter swings.'), text: q('Từ thông qua mạch kín **đang thay đổi** thì có **dòng điện cảm ứng**. Hết thay đổi là hết dòng.', 'While flux through a closed circuit **is changing**, there is an **induced current**. The change ends, and so does the current.') },
              { svg: figLenz, alt: q('Tới gần thì bị đẩy; đi xa thì bị kéo.', 'Approaching gets pushed; leaving gets pulled.'), text: q('**Quy tắc Lenz**: dòng cảm ứng có chiều **chống lại** sự thay đổi đã sinh ra nó.', '**Lenz’s rule**: the induced current runs so as to **oppose** the change that made it.') },
              { svg: figFaraday, alt: q('Công thức e = N·ΔΦ/Δt.', 'The formula e = N·ΔΦ/Δt.'), text: q('**Định luật Faraday**: độ lớn **e = N·ΔΦ/Δt**. Đổi càng nhanh, càng nhiều vòng thì điện áp càng lớn.', '**Faraday’s law**: the size is **e = N·ΔΦ/Δt**. Faster change or more turns means more volts.') }
          ] },
          { type: 'check', question: mc('p12id-c2', 'explain',
            q('Cùng một nam châm và cuộn dây. Đưa vào từ từ thì kim nhích nhẹ, đưa vào thật nhanh thì kim lệch mạnh. Vì sao?', 'Same magnet, same coil. Slide it in slowly and the needle barely moves; push it in fast and it swings hard. Why?'),
            [
              [q('Đưa nhanh thì nam châm mạnh hơn', 'Moving fast makes the magnet stronger'), q('Bản thân nam châm có gì khác đi không?', 'Has the magnet itself changed?')],
              [q('Đưa nhanh thì cuộn dây thêm vòng', 'Moving fast gives the coil more turns'), q('Con đếm lại số vòng dây thử xem?', 'Try counting the turns again.')],
              [q('Từ thông đổi y vậy nhưng nhanh hơn', 'The same change, in far less time'), q('Suất điện động bằng phần thay đổi chia cho thời gian.', 'The voltage is the change divided by the time.'), true],
              [q('Ma sát với không khí sinh ra điện', 'Rubbing against the air makes charge'), q('Làm trong chân không kim có còn lệch không?', 'Would it still swing in a vacuum?')]
            ],
            q('Vì vậy đèn xe đạp gắn đi-na-mô sáng hơn khi con đạp nhanh, và tắt khi con dừng.', 'That is why a bike lamp on a dynamo glows brighter as you pedal faster, and goes out when you stop.'),
            { svg: figC2, alt: q('Đưa nam châm chậm và nhanh.', 'Moving a magnet slowly and fast.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figBrake, alt: q('Tàu lượn hãm lại ở cuối đường.', 'A roller coaster slowing at the end.'), text: q('**Phanh từ**: tàu lượn chạy qua dãy nam châm thì bị hãm êm, không cần má phanh, mất điện vẫn hãm.', '**Magnetic brakes**: a coaster passing magnets slows smoothly, with no pads, even in a power cut.') },
              { svg: figCard, alt: q('Thẻ chạm và máy đọc; cuộn dây.', 'A tap card and its reader; a coil.'), text: q('**Thẻ chạm** không có pin: từ trường của máy đọc sinh dòng điện trong cuộn dây giấu trong thẻ.', '**Tap cards** have no battery: the reader’s field drives a current in a coil hidden in the card.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Công thức Faraday ở đây cho giá trị trung bình khi từ thông đổi đều. Dấu trừ trong sách nhắc tới quy tắc Lenz.', 'Faraday’s formula here gives the average for a steady change. The minus sign in books stands for Lenz’s rule.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nam châm tới gần cuộn dây; công thức Faraday.', 'A magnet nearing a coil; Faraday’s formula.') },
        keyPoints: [
          { svg: figAngle, alt: q('Góc làm đổi từ thông.', 'The angle changes flux.'), text: q('Φ = B·S·cos α: từ trường xuyên qua vòng dây.', 'Φ = B·S·cos α: the field through a loop.') },
          { svg: figInduce, alt: q('Phải thay đổi mới có điện.', 'No change, no current.'), text: q('Chỉ khi từ thông thay đổi mới có dòng cảm ứng.', 'Just a changing flux makes a current.') },
          { svg: figLenz, alt: q('Luôn chống lại.', 'Always opposing.'), text: q('Dòng cảm ứng chống lại sự thay đổi.', 'The induced current opposes the change.') }
        ],
        links: [
          { lesson: 'p12-magnetic-field', note: q('Đường sức từ dày là từ trường mạnh.', 'Dense field lines mean a strong field.') },
          { lesson: 'p12-magnetic-force', note: q('Từ trường đẩy dây có dòng điện.', 'A field pushes a wire that carries current.') }
        ]
      },
      practice: {
        questions: [
          mc('p12id-p1', 'find-error',
            q('Hân nói: “Từ trường không đổi, khung dây không đổi, vậy xoay khung kiểu nào từ thông cũng như nhau.” Hân quên gì?', 'Han says: “The field is the same and the loop is the same, so however I turn it the flux is the same.” What did Han forget?'),
            [
              [q('Xoay thì khung dây to ra', 'Turning makes the loop larger'), q('Đo lại các cạnh khung, có dài thêm không?', 'Measure the sides again: any longer?')],
              [q('Xoay thì từ trường mất đi', 'Turning makes the field vanish'), q('Nam châm bên ngoài có thay đổi gì không?', 'Has the magnet outside changed?')],
              [q('Khung dây kín không có từ thông', 'A closed loop has no flux at all'), q('Đường sức có đi xuyên qua khung được không?', 'Can field lines pass through the loop?')],
              [q('Góc giữa khung và từ trường', 'The angle of the loop in the field'), q('Quay ngang ra thì đường sức chỉ lướt qua, không xuyên qua.', 'Turned edge-on, the lines slip past, not through.'), true]
            ],
            q('Máy phát điện chạy nhờ đúng điều này: khung cứ quay thì từ thông cứ đổi.', 'Generators run on exactly this: as the loop keeps turning, the flux keeps changing.'),
            { svg: figP1, alt: q('Khung dây nằm chéo trong từ trường.', 'A slanted loop in a field.') }),
          mc('p12id-p2', 'what-if',
            q('Nam châm rơi rất chậm trong ống đồng. Con cưa một khe hở chạy dọc suốt chiều dài ống, rồi thả lại. Nam châm rơi thế nào?', 'A magnet falls very slowly down a copper pipe. You saw a slit along its whole length and drop it again. How does it fall now?'),
            [
              [q('Đứng hẳn lại giữa ống', 'It stops dead halfway down'), q('Đứng yên thì từ thông còn đổi để có lực giữ không?', 'At rest, is the flux still changing to hold it?')],
              [q('Rơi chậm hơn lúc trước', 'Even more slowly than before'), q('Dòng điện chạy vòng quanh ống có còn đường đi không?', 'Does the current round the pipe still have a path?')],
              [q('Rơi nhanh hơn lúc trước', 'Faster than it did before'), q('Khe hở cắt đứt đường chạy vòng, lực cản yếu hẳn.', 'The slit cuts the round path, so the drag weakens.'), true],
              [q('Bay ngược lên miệng ống', 'It flies back up the pipe'), q('Dòng cảm ứng chống chuyển động hay đảo ngược nó?', 'Does the current resist motion or reverse it?')]
            ],
            q('Lõi máy biến áp được ghép từ nhiều lá thép mỏng cũng để cắt đường các dòng điện như vậy, cho đỡ nóng.', 'Transformer cores are stacked from thin steel sheets for the same reason: to cut off such currents and stay cool.'),
            { svg: figP2, alt: q('Ống đồng liền và ống đồng có khe.', 'A whole pipe and a slit one.') }),
          mc('p12id-p3', 'explain',
            q('Thử tưởng tượng dòng điện cảm ứng lại hút nam châm đang tới gần. Vì sao thế giới không thể như vậy?', 'Imagine an induced current that pulled an approaching magnet in. Why can the world not work like that?'),
            [
              [q('Vì nam châm sẽ dính chặt vào dây', 'The magnet would get stuck to the wire'), q('Dính vào dây thì có gì vô lí không?', 'Would sticking break any law?')],
              [q('Vì sẽ có năng lượng từ hư không', 'Energy would come from nothing at all'), q('Nam châm tự nhanh lên, điện tự mạnh lên, không ai trả công.', 'The magnet speeds up and the current grows, with no one paying.'), true],
              [q('Vì dây đồng không chịu nổi lực kéo', 'Copper is too weak for such a pull'), q('Đổi sang dây thép dày thì có hết vô lí không?', 'Would thick steel wire make it reasonable?')],
              [q('Vì hai cực cùng tên luôn hút nhau', 'Like poles always attract each other'), q('Hai cực Bắc gặp nhau thì hút hay đẩy?', 'Do two north poles pull or push?')]
            ],
            q('Quy tắc Lenz chính là định luật bảo toàn năng lượng: muốn có điện thì tay con phải đẩy, và thấy nặng tay.', 'Lenz’s rule is energy conservation: to get electricity your hand must push, and you feel it.'),
            { svg: figP3, alt: q('Nam châm tiến về cuộn dây.', 'A magnet moving towards a coil.') }),
          {
            id: 'p12id-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cuộn dây có 500 vòng. Từ thông qua mỗi vòng tăng đều từ 0 tới 4 mWb trong 50 ms. Suất điện động cảm ứng là bao nhiêu vôn?', 'A coil has 500 turns. The flux through each turn rises steadily from 0 to 4 mWb in 50 ms. What voltage is induced?'),
            figure: { svg: figP4, alt: q('Cuộn dây và từ thông tăng dần.', 'A coil and a rising flux.') },
            answer: 40, tolerance: 0, unit: q('V', 'V'),
            commonErrors: [
              { value: 2000, feedback: q('Con đã chia cho thời gian chưa?', 'Did you divide by the time?') },
              { value: 0.08, feedback: q('Đó là một vòng. Cuộn dây có bao nhiêu vòng?', 'That is one turn. How many does the coil have?') }
            ],
            wrongFeedback: q('Tính cho một vòng trước, rồi nhân số vòng.', 'Work out one turn, then multiply by the turns.'),
            hint: q('e = N × phần thay đổi : thời gian.', 'e = N × change : time.'),
            explain: q('500 × 4 : 50 = 40 V. Quấn nhiều vòng là cách rẻ nhất để có điện áp lớn.', '500 × 4 : 50 = 40 V. Winding more turns is the cheapest way to a high voltage.')
          },
          {
            id: 'p12id-p5', type: 'order', kind: 'predict',
            prompt: q('Đèn pin lắc tay không cần thay pin. Xếp thứ tự những việc xảy ra từ lúc con bắt đầu lắc.', 'A shake torch needs no new batteries. Put in order what happens from the moment you start to shake.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nam châm trong đèn chạy qua chạy lại', 'The magnet inside slides to and fro') },
              { text: q('Số đường sức xuyên qua cuộn dây thay đổi', 'The number of lines through the coil changes') },
              { text: q('Cuộn dây sinh ra dòng điện', 'The coil makes a current') },
              { text: q('Tụ điện tích lại, rồi bóng đèn sáng', 'A capacitor stores it, then the lamp lights') }
            ],
            wrongFeedback: q('Tay con làm chuyển động thứ gì đầu tiên?', 'What does your hand set moving first?'),
            hint: q('Nam châm, từ thông, dòng điện, ánh sáng.', 'Magnet, flux, current, light.'),
            explain: q('Năng lượng của ánh sáng là do cánh tay con bỏ ra. Lắc chừng nửa phút thì đèn sáng được vài phút.', 'The light’s energy came from your arm. About half a minute of shaking gives a few minutes of light.')
          },
          mc('p12id-p6', 'compute',
            q('Khung dây 20 cm × 30 cm nằm trong từ trường 100 mT. Đường vuông góc với mặt khung lệch 60° so với từ trường (cos 60° bằng một nửa). Từ thông qua khung là bao nhiêu?', 'A 20 cm × 30 cm loop sits in a 100 mT field. The line at right angles to the loop is 60° from the field (cos 60° is one half). What flux passes through it?'),
            [
              [q('3 mWb', '3 mWb'), q('Diện tích 600 cm², rồi lấy một nửa vì nghiêng.', 'An area of 600 cm², then half for the tilt.'), true],
              [q('6 mWb', '6 mWb'), q('Đó là khi từ trường xuyên thẳng góc. Còn góc 60°?', 'That is with the field straight through. And the 60°?')],
              [q('12 mWb', '12 mWb'), q('Nghiêng đi thì từ thông nhiều hơn hay ít hơn?', 'Does tilting give more flux or less?')],
              [q('60 mWb', '60 mWb'), q('Đổi lại 600 cm² ra mét vuông thử xem.', 'Try changing 600 cm² to square metres again.')]
            ],
            q('600 cm² là 6 phần trăm mét vuông. 100 × 6 : 100 = 6, rồi lấy một nửa được 3 mWb.', '600 cm² is 6 hundredths of a square metre. 100 × 6 : 100 = 6, and half of that is 3 mWb.'),
            { svg: figP6, alt: q('Khung dây hình chữ nhật và từ trường.', 'A rectangular loop and a field.') })
        ]
      },
      apply: {
        intro: q('Đồng xu trên đế sạc, em nhỏ níu áo, và chiếc máy “tự quay mãi”.', 'A coin on a charger, a clingy sibling, and a machine that “turns forever”.'),
        questions: [
          mc('p12id-a1', 'real-world',
            q('Con đặt điện thoại lên đế sạc không dây, chợt thấy một đồng xu kẹt ở giữa. Con làm gì?', 'You put your phone on a wireless charger and notice a coin trapped in between. What do you do?'),
            [
              [q('Nhấc máy ra, lấy đồng xu rồi mới sạc', 'Lift the phone, take the coin, then charge'), q('Từ trường đổi liên tục sinh dòng điện trong đồng xu, làm nó nóng.', 'The changing field drives currents in the coin and heats it.'), true],
              [q('Cứ để vậy, xu mỏng nên không sao đâu', 'Leave it, as such a thin coin is harmless'), q('Mỏng thì có sinh ra dòng điện bên trong được không?', 'Can currents still flow in something thin?')],
              [q('Thêm vài đồng xu nữa cho sạc mau đầy', 'Add a few more coins to charge it faster'), q('Đồng xu nhận mất năng lượng của ai?', 'Whose energy is the coin taking?')],
              [q('Nhỏ ít nước vào cho đồng xu nguội bớt', 'Drip some water on to keep the coin cool'), q('Nước và đế sạc đang cắm điện có hợp nhau không?', 'Do water and a plugged-in charger mix?')]
            ],
            q('Nhiều đế sạc tự ngắt khi thấy có kim loại lạ, nhưng đừng trông chờ. Thẻ từ, chìa khoá cũng để ra ngoài.', 'Many chargers cut out when they sense stray metal, but do not count on it. Keep keys and swipe cards off too.'),
            { svg: figA1, alt: q('Đồng xu nằm giữa điện thoại và đế sạc.', 'A coin between a phone and a charger.') }),
          mc('p12id-a2', 'connect',
            q('Em nhỏ ngồi cạnh con. Con nhích lại gần thì em đẩy ra, con đứng dậy đi thì em níu áo. Em chỉ muốn mọi thứ y như cũ. Giống điều gì trong bài?', 'A small sibling sits by you. You shift closer and they push you off; you get up to go and they tug your shirt. They just want nothing to change. What here is like that?'),
            [
              [q('Dây có dòng điện thì nóng lên', 'A wire with current warms up'), q('Nóng lên có phải là chống lại sự thay đổi không?', 'Is warming up a way of resisting change?')],
              [q('Cuộn nhiều vòng thì điện áp lớn', 'More turns give more volts'), q('Ví dụ có nói về số lượng không?', 'Does the example speak of numbers?')],
              [q('Từ thông tính bằng B nhân S', 'Flux is worked out as B times S'), q('Ví dụ có phép tính nào không?', 'Is there any sum in the example?')],
              [q('Dòng điện cảm ứng luôn cản trở', 'Induced currents always resist'), q('Tới gần thì đẩy, đi xa thì kéo: đó là quy tắc Lenz.', 'Closer, it pushes; farther, it pulls: Lenz’s rule.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: em bé có ý muốn, còn cuộn dây thì không; nó chỉ tuân theo bảo toàn năng lượng.', 'The picture breaks at one point: a child has wishes, a coil has none; it just obeys energy conservation.'),
            { svg: figA2, alt: q('Hai anh em, một mũi tên tới, một mũi tên lui.', 'Two siblings, one arrow forward and one back.') }),
          {
            id: 'p12id-a3', type: 'open', kind: 'explain',
            prompt: q('Ba thấy quảng cáo “máy phát điện nam châm vĩnh cửu: tự quay mãi, không cần nhiên liệu, không cần nắng gió”, giá 3 triệu. Con nói gì với ba, và vì sao?', 'Dad sees an ad: “permanent-magnet generator: turns forever, no fuel, no sun or wind needed”, for 3 million dong. What do you tell him, and why?'),
            figure: { svg: figA3, alt: q('Chiếc máy quảng cáo tự quay.', 'The advertised self-turning machine.') },
            points: [
              q('Khi phát điện, dòng cảm ứng cản lại chuyển động.', 'While generating, the induced current resists motion.'),
              q('Muốn quay tiếp phải có thứ bỏ công ra đẩy.', 'To keep turning, something must do work.'),
              q('Không máy nào tạo năng lượng từ hư không: đừng mua.', 'No machine makes energy from nothing: do not buy.')
            ],
            model: q('Ba đừng mua. Máy phát ra điện thì dòng điện cảm ứng luôn cản nam châm quay, nên nó phải chậm dần rồi dừng. Muốn quay tiếp thì cần nước, gió, xăng hay tay người đẩy. Máy tự quay mãi trái với bảo toàn năng lượng, trong video chắc có pin giấu.', 'Do not buy it, Dad. When it makes electricity, the induced current always resists the turning, so it must slow and stop. To go on it needs water, wind, petrol or a hand. A machine that turns forever breaks energy conservation; the video likely hides a battery.'),
            explain: q('Muốn có điện dự phòng thật thì so sánh pin mặt trời, bộ lưu điện hoặc máy phát chạy xăng.', 'For real back-up power, compare solar panels, battery units or a petrol generator.')
          }
        ],
        mission: q('Dựng nghiêng một khay hoặc chảo nhôm dày. Thả một nam châm nhỏ trượt xuống, rồi thả một đồng xu cùng cỡ. Cái nào trượt chậm hơn?', 'Tilt a thick aluminium tray or pan. Let a small magnet slide down it, then a coin of the same size. Which one slides more slowly?')
      },
      review: {
        cards: [
          { id: 'p12id-r1', front: q('Từ thông tính thế nào?', 'How is flux worked out?'), back: q('Φ = B·S·cos α.', 'Φ = B·S·cos α.') },
          { id: 'p12id-r2', front: q('Khi nào có dòng điện cảm ứng?', 'When is there an induced current?'), back: q('Khi từ thông qua mạch kín đang thay đổi.', 'While flux through a closed circuit is changing.') },
          { id: 'p12id-r3', front: q('Quy tắc Lenz nói gì?', 'What does Lenz’s rule say?'), back: q('Dòng cảm ứng chống lại sự thay đổi sinh ra nó.', 'The induced current opposes the change that made it.') },
          { id: 'p12id-r4', front: q('Muốn điện áp cảm ứng lớn hơn thì làm gì?', 'How do you get a larger induced voltage?'), back: q('Đổi từ thông nhanh hơn, hoặc quấn thêm vòng.', 'Change the flux faster, or wind more turns.') },
          { id: 'p12id-r5', front: q('Có máy nào tự quay phát điện mãi không?', 'Can a machine generate forever by itself?'), back: q('Không, vì dòng cảm ứng luôn cản nó.', 'No, as the induced current always resists it.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
