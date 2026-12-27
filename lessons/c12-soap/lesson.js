/* Lesson: c12-soap — Xà phòng, chất giặt rửa tổng hợp, nước cứng (Hoá học 12, Chương 1, Bài 2). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-soap/wash-lab'].model, D = M.draw;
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
  function soap(x, y, w, c) { return path('M' + (x + 12) + ',' + y + ' H' + (x + w), '#f97316', 7) + dot(x, y, 13, c || '#2563eb'); }
  function mic(x, y, r, k) { var s = dot(x, y, r, '#facc15'); for (var i = 0; i < 8; i += 1) { var a = i * Math.PI / 4, cx = Math.cos(a), sy = Math.sin(a); s += path('M' + Math.round(x + cx * (r - 9)) + ',' + Math.round(y + sy * (r - 9)) + ' L' + Math.round(x + cx * (r + 12)) + ',' + Math.round(y + sy * (r + 12)), '#f97316', 4) + dot(Math.round(x + cx * (r + 15)), Math.round(y + sy * (r + 15)), k || 7, '#2563eb'); } return s; }
  function bar(x, y) { return tile(x - 32, y - 18, 64, 38, '#f9a8d4') + path('M' + (x - 16) + ',' + y + ' H' + (x + 16), '#be185d', 5); }
  function bottle(x, y, c) { return tile(x - 8, y - 48, 16, 20, '#e2e8f0') + tile(x - 20, y - 30, 40, 74, '#fff') + tile(x - 17, y - 10, 34, 51, c); }
  function hand(x, y) { return tile(x - 24, y - 6, 48, 46, '#fcd9b6') + path('M' + (x - 17) + ',' + (y - 6) + ' V' + (y - 34) + ' M' + (x - 5) + ',' + (y - 6) + ' V' + (y - 42) + ' M' + (x + 7) + ',' + (y - 6) + ' V' + (y - 40) + ' M' + (x + 19) + ',' + (y - 6) + ' V' + (y - 30), '#fcd9b6', 10); }
  function foam(x, y) { return [[0, 0, 12], [22, -6, 10], [42, 2, 12], [12, -20, 9], [32, -22, 8]].map(function (p) { return dot(x + p[0], y + p[1], p[2], '#fff'); }).join(''); }

  var figHook = card(hand(62, 66) + dot(62, 84, 11, '#facc15') + sep(116) + bar(174, 62) + big(326, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figMol = card(bar(62, 62) + sep(116) + big(258, 74, 'C₁₇H₃₅COONa', INK, 32), 126);
  var figTwo = card(drop(40, 62) + soap(88, 62, 190) + dot(326, 62, 30, '#facc15'), 126);
  var figMicelle = card(tile(20, 16, 360, 92, '#e0f2fe') + mic(80, 62, 18, 6) + mic(200, 62, 18, 6) + mic(320, 62, 18, 6), 126);

  /* learning part 2 */
  var figBoil = card(pot(72, 74, '#facc15') + fire(72, 114, 0.5) + sep(140) + big(196, 74, 'NaOH', INK, 28) + go(250, 64, 286, 64, INK) + bar(334, 62), 130);
  var figHard = card('<path d="M20,104 L62,30 L104,104 Z" fill="#a8a29e" stroke="' + INK + '" stroke-width="3"/>' + sep(130) + big(192, 74, 'Ca²⁺', RED, 34) + sep(254) + big(318, 74, 'Mg²⁺', RED, 34), 126);
  var figSyn = card(soap(44, 62, 116, '#16a34a') + sep(188) + big(248, 74, 'SO₃⁻', '#15803d', 32) + sep(300) + foam(326, 76), 126);

  /* where you meet it */
  var figNat = card([[50, 44], [82, 58], [52, 82]].map(function (p) { return dot(p[0], p[1], 17, '#92400e'); }).join('') + sep(116) + path('M146,92 Q190,20 238,40', '#1c1917', 16) + sep(262) + foam(300, 74), 126);
  var figRiver = card(path('M24,44 Q50,30 76,44 Q102,58 128,44 M24,74 Q50,60 76,74 Q102,88 128,74', '#2563eb', 6) + sep(150) + fish(206, 62) + sep(268) + germ(324, 62, 24), 126);

  /* questions */
  var figC1 = card(tile(24, 16, 220, 92, '#e0f2fe') + mic(76, 62, 16, 6) + mic(188, 62, 16, 6) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M20,104 L62,30 L104,104 Z" fill="#a8a29e" stroke="' + INK + '" stroke-width="3"/>' + sep(126) + bar(186, 62) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(foam(44, 74) + sep(120) + foam(152, 88) + foam(158, 50) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(bar(62, 62) + path('M122,62 H146 M134,50 V74', INK, 6) + bottle(196, 66, '#fef9c3') + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(pot(76, 74, '#fde68a') + sep(148) + big(206, 74, 'NaCl', INK, 32) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(big(68, 74, '89', INK, 36) + go(110, 64, 160, 64, INK) + bar(214, 62) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(tile(24, 34, 80, 62, '#fef3c7') + sep(130) + big(204, 74, 'NaOH', INK, 32) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(bottle(56, 66, '#facc15') + sep(100) + big(166, 74, 'NaOH', RED, 32) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(man(44) + man(76) + sep(110) + man(146, '#2563eb') + sep(182) + man(216) + man(248) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(bar(68, 62) + sep(128) + bottle(186, 66, '#4ade80') + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(soap(40, 62, 110) + sep(180) + mic(250, 62, 20, 6) + go(306, 64, 372, 64, '#2563eb'), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-soap',
    version: 1,
    minutes: 45,
    summary: q('Dầu và nước không chịu trộn. Xà phòng là phân tử hai tính nết: một đầu theo nước, một đuôi theo dầu, nên kéo được dầu đi.', 'Oil and water refuse to mix. Soap is a molecule with two natures: a head that follows water and a tail that follows oil, so it can pull oil away.'),
    terms: [q('xà phòng', 'soap'), q('xà phòng hoá', 'saponification'), q('chất giặt rửa tổng hợp', 'synthetic detergent'), q('nước cứng', 'hard water')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 2: Xà phòng và chất giặt rửa', 'Grade 12 chemistry: soaps and detergents (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ZD8onrVXsbY' },
      { kind: 'video', lang: 'en', source: 'Brainy Bites...', verified: '2026-12-27', title: q('Xà phòng hoạt động ra sao: khoa học về micelle (tiếng Anh)', 'How Soap Actually Works: The Science of Micelles'), url: 'https://www.youtube.com/watch?v=Ui5UUcQ48_U' }
    ],
    steps: {
      hook: {
        scenario: q('Con ăn gà rán xong, tay bóng mỡ. Xối nước cả phút vẫn trơn. Xoa một chút xà phòng rồi xả, vài giây là sạch.', 'After fried chicken your hands shine with grease. A full minute under the tap and they are still slippery. Rub on a little soap, rinse, and in seconds they are clean.'),
        prompt: q('Xà phòng làm gì với mỡ?', 'What does soap do to the grease?'),
        figure: { svg: figHook, alt: q('Bàn tay dính mỡ và bánh xà phòng.', 'A greasy hand and a bar of soap.') },
        options: [
          { text: q('Đốt cháy lớp mỡ', 'It burns the grease away') },
          { text: q('Kéo mỡ đi theo nước', 'It drags it off with water') },
          { text: q('Biến mỡ thành nước', 'It turns it into water') }
        ],
        answer: 2,
        reveal: q('Mỡ vẫn là mỡ, chỉ bị chia thành những giọt li ti. Quanh mỗi giọt có một lớp xà phòng: đuôi cắm vào mỡ, đầu quay ra nước. Nước chảy đi thì kéo cả giọt theo.', 'The grease is still grease, just split into tiny drops. Round each one is a coat of soap: tails in the grease, heads out in the water. When the water runs off, it takes the drops along.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-soap/wash-lab',
        tasks: [
          { id: 'c12so-t1', auto: true, text: q('Mở Có bọt không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Foam or not. Get 4 cases right on the first guess.') },
          { id: 'c12so-t2', auto: true, text: q('Mở Nhận mặt chất. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Name that kind. Get 4 cases right on the first guess.') },
          { id: 'c12so-t3', auto: false, text: q('Đọc nhãn chai nước rửa chén ở nhà, tìm chữ “sulfate” hoặc “sulfonate”. Đó là xà phòng hay chất tổng hợp? Làm xong thì đánh dấu.', 'Read the label on your washing-up liquid and look for “sulfate” or “sulfonate”. Is it soap or synthetic? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Phân tử hai tính nết', 'A molecule with two natures'), items: [
              { svg: figMol, alt: q('Bánh xà phòng và công thức.', 'A bar of soap and its formula.'), text: q('**Xà phòng** là muối **sodium** hoặc **potassium** của acid béo, ví dụ C₁₇H₃₅COONa.', '**Soap** is a **sodium** or **potassium** salt of a fatty acid, such as C₁₇H₃₅COONa.') },
              { svg: figTwo, alt: q('Đầu ở phía nước, đuôi ở phía dầu.', 'The head on the water side, the tail on the oil side.'), text: q('Đầu **COO⁻** ưa nước. Đuôi carbon dài **kị nước**, chỉ thích dầu mỡ.', 'The **COO⁻** head loves water. The long carbon tail **shuns water** and prefers oil.') },
              { svg: figMicelle, alt: q('Các giọt dầu có vỏ xà phòng.', 'Oil droplets coated in soap.'), text: q('Đuôi cắm vào dầu, đầu quay ra nước. Dầu bị chia thành **giọt li ti** có vỏ bọc.', 'Tails dig into oil, heads face the water. The oil is split into **tiny coated droplets**.') }
          ] },
          { type: 'check', question: mc('c12so-c1', 'explain',
            q('Dầu lắc với nước, để yên một lát là nhập lại thành lớp. Lắc có xà phòng thì các giọt dầu cứ lơ lửng, không nhập lại. Vì sao?', 'Oil shaken with water soon merges back into a layer. With soap, the oil droplets keep floating apart. Why?'),
            [
              [q('Vì dầu đã tan hẳn vào nước như đường tan', 'Because the oil dissolved, just as sugar does'), q('Nếu đã tan thì còn thấy nước đục và những giọt nhỏ không?', 'If it had dissolved, would you still see cloudy droplets?')],
              [q('Vì vỏ các giọt cùng điện âm, đẩy nhau', 'Their coats are all negative and repel'), q('Không chạm được nhau thì không nhập thành lớp.', 'If they cannot touch, they cannot merge.'), true],
              [q('Vì dầu gặp xà phòng thì nặng bằng nước', 'Because soap makes oil as heavy as water'), q('Vài phân tử xà phòng có làm giọt dầu nặng thêm nhiều không?', 'Do a few soap molecules add much weight to a droplet?')],
              [q('Vì dầu biến thành xà phòng ngay khi lắc', 'Because oil turns to soap as you shake'), q('Muốn dầu thành xà phòng thì cần kiềm và đun nóng. Ở đây có không?', 'Oil needs alkali and heat to become soap. Are they here?')]
            ],
            q('Sữa và mayonnaise cũng giữ những giọt béo rời nhau bằng một lớp vỏ như thế.', 'Milk and mayonnaise also keep their fat droplets apart with a coat of this kind.'),
            { svg: figC1, alt: q('Hai giọt dầu có vỏ xà phòng trong nước.', 'Two oil droplets coated in soap, in water.') }) },
          { type: 'chain', title: q('Nấu và chọn', 'Making and choosing'), items: [
              { svg: figBoil, alt: q('Nồi chất béo với NaOH thành xà phòng.', 'A pot of fat with NaOH gives soap.'), text: q('**Xà phòng hoá**: đun **chất béo** với **NaOH**, được xà phòng và **glycerol**.', '**Saponification**: boil a **fat** with **NaOH** to get soap and **glycerol**.') },
              { svg: figHard, alt: q('Núi đá vôi, Ca²⁺ và Mg²⁺.', 'A limestone hill, Ca²⁺ and Mg²⁺.'), text: q('**Nước cứng** là nước có nhiều **Ca²⁺** và **Mg²⁺**, hay gặp ở vùng đá vôi.', '**Hard water** is water rich in **Ca²⁺** and **Mg²⁺**, common in limestone country.') },
              { svg: figSyn, alt: q('Đầu SO₃⁻, đuôi dài, có bọt.', 'An SO₃⁻ head, a long tail, and foam.'), text: q('**Chất giặt rửa tổng hợp** có đầu **OSO₃⁻** hoặc **SO₃⁻**. Nó giặt được cả trong nước cứng.', '**Synthetic detergents** have an **OSO₃⁻** or **SO₃⁻** head. They work even in hard water.') }
          ] },
          { type: 'check', question: mc('c12so-c2', 'predict',
            q('Giặt bằng xà phòng bánh với nước giếng vùng núi đá. Áo khô có những vệt trắng xám, sờ hơi dính. Vệt ấy là gì?', 'Clothes are washed with bar soap in well water from rocky hills. Once dry they have greyish, sticky marks. What are they?'),
            [
              [q('Vụn đá vôi từ giếng lọt vào trong thau', 'Bits of limestone that fell in from the well'), q('Vụn đá thì sờ thấy cứng hay thấy dính?', 'Would bits of rock feel hard or sticky?')],
              [q('Bánh xà phòng chưa kịp tan hết ở trong thau', 'Soap that had no time to dissolve in the tub'), q('Giặt y như vậy bằng nước mưa thì có vệt không?', 'Washed the same way in rain water, are there marks?')],
              [q('Muối calcium của acid béo, không tan', 'Calcium salts of fatty acids, insoluble'), q('Ion calcium đã giữ mất đầu ưa nước của xà phòng.', 'Calcium ions have tied up the water-loving heads.'), true],
              [q('Sợi vải trắng bị mòn rồi rơi ra khỏi áo', 'White threads worn off the cloth'), q('Vải mòn thì có dính tay không?', 'Would worn threads feel sticky?')]
            ],
            q('Cũng chất này bám thành vòng xám quanh thau và bồn tắm. Dùng bột giặt tổng hợp thì không có.', 'The same stuff makes the grey ring round tubs and baths. Synthetic detergent leaves none.'),
            { svg: figC2, alt: q('Núi đá vôi và bánh xà phòng.', 'A limestone hill and a bar of soap.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figNat, alt: q('Quả bồ hòn, quả bồ kết và bọt.', 'Soapberries, a honey locust pod and foam.'), text: q('**Bồ hòn**, **bồ kết** có saponin, cũng vừa bám nước vừa bám dầu. Ông bà dùng để giặt và gội đầu.', '**Soapberries** and **honey locust** hold saponins, which also cling to water and oil. Our grandparents washed with them.') },
              { svg: figRiver, alt: q('Sông, cá và vi khuẩn.', 'A river, a fish and a germ.'), text: q('Đuôi **không nhánh** thì vi khuẩn dưới sông phân huỷ được. Dùng vừa đủ để cá còn sống.', 'River bacteria can break down **unbranched** tails. Use just enough, so that fish survive.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình vẽ giọt dầu là lát cắt. Giọt thật hình cầu, có rất nhiều phân tử xà phòng bám khắp mặt ngoài.', 'The droplet is drawn as a slice. A real one is a ball with a great many soap molecules all over it.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Phân tử xà phòng và giọt dầu trôi đi.', 'A soap molecule and a droplet carried off.') },
        keyPoints: [
          { svg: figTwo, alt: q('Đầu ưa nước, đuôi kị nước.', 'A head for water, a tail for oil.'), text: q('Đầu ion bám nước, đuôi carbon dài bám dầu.', 'The ionic head grips water; the long tail grips oil.') },
          { svg: figBoil, alt: q('Chất béo và NaOH.', 'Fat and NaOH.'), text: q('Chất béo đun với kiềm cho xà phòng và glycerol.', 'Fat boiled with alkali gives soap and glycerol.') },
          { svg: figSyn, alt: q('Chất tổng hợp vẫn có bọt.', 'The synthetic one still foams.'), text: q('Nước cứng làm hỏng xà phòng, không hỏng chất tổng hợp.', 'Hard water spoils soap but not synthetic detergent.') }
        ],
        links: [
          { lesson: 'c12-ester', note: q('Kiềm cắt chất béo theo một chiều.', 'Alkali cuts fats in one direction.') }
        ]
      },
      practice: {
        questions: [
          mc('c12so-p1', 'find-error',
            q('Lan nói: “Bọt càng nhiều thì áo càng sạch, nên cứ đổ gấp ba bột giặt.” Lan nhầm ở đâu?', 'Lan says: “More foam means cleaner clothes, so pour in three times the powder.” Where is the slip?'),
            [
              [q('Bột giặt vốn không tạo ra bọt nào hết', 'Washing powder makes no foam at all'), q('Lắc bột giặt với nước, con thấy gì?', 'Shake washing powder with water. What do you see?')],
              [q('Bọt chỉ có khi nước nóng thôi', 'There is foam just in very hot water'), q('Giặt tay bằng nước lạnh có bọt không?', 'Is there foam when you wash by hand in cold water?')],
              [q('Bọt là do nước tạo ra, không do bột', 'Foam comes from water, not the powder'), q('Khuấy nước không thì bọt có giữ được lâu không?', 'Stir plain water: does any foam last?')],
              [q('Sạch là nhờ bọc dầu, không nhờ bọt', 'Wrapping the oil cleans, not the foam'), q('Bọt chỉ là không khí bị nhốt trong màng nước.', 'Foam is just air trapped in films of water.'), true]
            ],
            q('Viên rửa chén cho máy gần như không có bọt mà chén vẫn sạch. Dư bột giặt thì vải cứng, xả tốn nước, da dễ ngứa.', 'Dishwasher tablets hardly foam, yet dishes come out clean. Extra powder stiffens cloth, wastes rinse water and can make skin itch.'),
            { svg: figP1, alt: q('Ít bọt và nhiều bọt.', 'A little foam and a lot of foam.') }),
          mc('c12so-p2', 'what-if',
            q('Muốn tẩy mạnh hơn, Huy trộn giấm vào nước xà phòng bánh. Bọt xẹp hết, nổi những hạt trắng nhờn. Xà phòng đã thành gì?', 'For stronger cleaning, Huy mixes vinegar into bar-soap water. The foam dies and greasy white bits float up. What has the soap become?'),
            [
              [q('Hơi bay theo mùi giấm', 'Vapour that left with the smell'), q('Hạt trắng còn nổi đó. Vậy nó có bay đi không?', 'White bits still float there. Did it leave?')],
              [q('Chất béo như lúc đầu', 'The same fat as at the start'), q('Muốn thành chất béo thì phải có thêm chất nào?', 'What else is needed to make a fat again?')],
              [q('Acid béo không tan', 'A fatty acid that will not dissolve'), q('Đầu mất điện tích thì không còn bám nước được.', 'Once the head loses its charge, it cannot grip water.'), true],
              [q('Muối ăn kết tinh', 'Crystals of table salt'), q('Muối ăn có nhờn và nổi trên nước không?', 'Is table salt greasy, and does it float?')]
            ],
            q('Trộn hai thứ này thì cả hai cùng yếu đi. Nguy hiểm hơn: đừng bao giờ trộn giấm với nước tẩy Javel, vì sinh khí chlorine độc.', 'Mix these two and both grow weaker. Worse, never mix vinegar with bleach, as it gives off poisonous chlorine gas.'),
            { svg: figP2, alt: q('Bánh xà phòng và chai giấm.', 'A bar of soap and a bottle of vinegar.') }),
          mc('c12so-p3', 'explain',
            q('Nấu xà phòng gần xong, thợ đổ vào nồi nước muối ăn thật đặc. Để làm gì?', 'With the soap nearly done, the maker pours very strong salt water into the pot. What for?'),
            [
              [q('Để kiến không bò vào bánh xà phòng', 'To keep ants away from the soap bars'), q('Bánh xà phòng có vị ngọt để kiến tìm tới không?', 'Is soap sweet enough to draw ants?')],
              [q('Để xà phòng tách lớp, nổi lên trên', 'So the soap comes out and floats'), q('Nước đã quá nhiều muối thì xà phòng khó tan.', 'In water so full of salt, soap hardly dissolves.'), true],
              [q('Để trung hoà hết phần kiềm còn dư lại', 'To neutralise the alkali that is left'), q('Muối ăn có tính acid không?', 'Is table salt an acid?')],
              [q('Để chất béo sôi và cháy nhanh hơn', 'To make the fat boil and burn sooner'), q('Lúc này trong nồi còn nhiều chất béo không?', 'Is there much fat left in the pot by now?')]
            ],
            q('Phần nước bên dưới có glycerol. Người ta lấy ra làm kem dưỡng da và si-rô ho.', 'The liquid below holds glycerol. It is recovered for skin creams and cough syrups.'),
            { svg: figP3, alt: q('Nồi nấu xà phòng và NaCl.', 'A soap pot and NaCl.') }),
          {
            id: 'c12so-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nấu 89 kg tristearin (M = 890) với NaOH dư. Được tối đa bao nhiêu kg xà phòng C₁₇H₃₅COONa (M = 306)?', '89 kg of tristearin (M = 890) is boiled with extra NaOH. At most how many kg of the soap C₁₇H₃₅COONa (M = 306) form?'),
            figure: { svg: figP4, alt: q('Con số 89 và bánh xà phòng.', 'The number 89 and a bar of soap.') },
            answer: 91.8, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 30.6, feedback: q('Một phân tử chất béo có mấy đuôi? Mỗi đuôi cho một phân tử xà phòng.', 'How many tails has one fat molecule? Each gives one soap molecule.') },
              { value: 89, feedback: q('Ngoài xà phòng còn có glycerol, và có thêm NaOH đi vào nữa.', 'There is glycerol besides soap, and NaOH went in as well.') }
            ],
            wrongFeedback: q('89 : 890 là bao nhiêu kmol chất béo?', 'How many kmol of fat is 89 : 890?'),
            hint: q('Nhân 3 đuôi, rồi nhân 306.', 'Multiply by 3 tails, then by 306.'),
            explain: q('89 : 890 = 0,1 kmol. 0,1 × 3 × 306 = 91,8 kg xà phòng, kèm 9,2 kg glycerol.', '89 : 890 = 0.1 kmol. 0.1 × 3 × 306 = 91.8 kg of soap, along with 9.2 kg of glycerol.')
          },
          {
            id: 'c12so-p5', type: 'order', kind: 'predict',
            prompt: q('Áo dính mỡ được ngâm nước xà phòng rồi vò. Xếp thứ tự những gì xảy ra với vết mỡ.', 'A greasy shirt is soaked in soapy water and rubbed. Put what happens to the grease in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đuôi xà phòng cắm vào vết mỡ', 'Soap tails dig into the grease') },
              { text: q('Vò tay làm mỡ bong khỏi sợi vải', 'Rubbing lifts the grease off the threads') },
              { text: q('Mỡ vỡ thành giọt li ti có vỏ xà phòng', 'The grease breaks into tiny soap-coated drops') },
              { text: q('Xả nước, các giọt trôi đi hết', 'Rinsing carries the drops away') }
            ],
            wrongFeedback: q('Muốn kéo mỡ ra thì trước hết phải bám được vào nó.', 'To pull grease off, something must grip it first.'),
            hint: q('Cắm, bong, vỡ nhỏ, trôi.', 'Dig in, lift, break up, wash away.'),
            explain: q('Nước ấm giúp mỡ mềm ra nên giặt nhanh hơn. Vò và ngâm đỡ tốn hơn là đổ thêm bột giặt.', 'Warm water softens grease, so washing is quicker. Soaking and rubbing cost less than more powder.')
          },
          mc('c12so-p6', 'compute',
            q('Cần bao nhiêu kg NaOH (M = 40) để xà phòng hoá vừa hết 44,5 kg tristearin (M = 890)?', 'How many kg of NaOH (M = 40) will exactly saponify 44.5 kg of tristearin (M = 890)?'),
            [
              [q('6 kg', '6 kg'), q('Mỗi phân tử chất béo cần 3 NaOH.', 'Each fat molecule needs 3 NaOH.'), true],
              [q('2 kg', '2 kg'), q('Con tính một NaOH cho một phân tử chất béo. Có mấy nhóm COO?', 'You used one NaOH for each fat molecule. How many COO groups are there?')],
              [q('18 kg', '18 kg'), q('Con nhân 3 hai lần rồi.', 'You multiplied by 3 twice.')],
              [q('8,4 kg', '8.4 kg'), q('Con dùng M của KOH. Đề cho kiềm nào?', 'You used M of KOH. Which alkali is given?')]
            ],
            q('44,5 : 890 = 0,05 kmol. 0,05 × 3 × 40 = 6 kg. Thiếu thì còn mỡ, dư thì bánh xà phòng ăn da tay.', '44.5 : 890 = 0.05 kmol. 0.05 × 3 × 40 = 6 kg. Too little leaves grease; too much makes a bar that burns the skin.'),
            { svg: figP6, alt: q('Khối mỡ và NaOH.', 'A block of fat and NaOH.') })
        ]
      },
      apply: {
        intro: q('Nấu xà phòng ở bếp, người phiên dịch, và chai nước rửa tay.', 'Soap in the kitchen, an interpreter, and a bottle of hand wash.'),
        questions: [
          mc('c12so-a1', 'real-world',
            q('Con xem video nấu xà phòng từ dầu ăn thừa với xút (NaOH) và muốn tự làm một mình ở bếp. Nên thế nào?', 'You watch a video on making soap from old cooking oil with caustic soda (NaOH) and want to try it alone in the kitchen. What is best?'),
            [
              [q('Không làm một mình, nhờ thầy cô hướng dẫn ở lớp', 'Not alone; ask a teacher to run it in class'), q('Ở đó có kính, găng tay và người biết xử lí.', 'There you have goggles, gloves and someone who knows how.'), true],
              [q('Làm luôn, chỉ cần đeo khẩu trang vải là đủ rồi', 'Go ahead, since a cloth mask is enough'), q('Khẩu trang vải có che được mắt và tay không?', 'Does a cloth mask cover your eyes and hands?')],
              [q('Làm, nhưng đổ nước thẳng vào xút cho mau tan', 'Go ahead, but pour water onto the soda to speed it'), q('Xút gặp ít nước thì nóng tới mức nào?', 'How hot does caustic soda get with a little water?')],
              [q('Lấy bột thông cống trong nhà thay cho xút', 'Use the drain cleaner at home instead of the soda'), q('Trong bột thông cống có những gì nữa, con có biết không?', 'Do you know what else is in drain cleaner?')]
            ],
            q('Xút đặc ăn da và có thể làm mù mắt. Lỡ dính thì xối nước sạch liên tục ít nhất 15 phút, rồi đi bệnh viện.', 'Strong caustic soda eats skin and can blind. If it touches you, rinse with running water for at least 15 minutes, then go to hospital.'),
            { svg: figA1, alt: q('Chai dầu ăn cũ và NaOH.', 'A bottle of old oil and NaOH.') }),
          mc('c12so-a2', 'connect',
            q('Hai nhóm khách không hiểu tiếng nhau nên cứ đứng riêng. Có người biết cả hai thứ tiếng đứng giữa, họ đi chung một đoàn. Giống ý nào trong bài?', 'Two groups of visitors share no language and stay apart. With someone who speaks both in between, they travel as one party. Which idea here is like that?'),
            [
              [q('Nước cứng làm hao xà phòng', 'Hard water wastes soap'), q('Trong ví dụ có ai làm hao hụt người đứng giữa không?', 'Does anyone use up the person in the middle?')],
              [q('Muối làm xà phòng nổi lên', 'Salt makes soap float'), q('Ví dụ có gì bị đẩy ra ngoài không?', 'Is anything being pushed out?')],
              [q('Kiềm cắt rời chất béo', 'Alkali cuts fat apart'), q('Ở đây là cắt rời ra, hay nối lại với nhau?', 'Is this about cutting apart or joining?')],
              [q('Xà phòng bám cả nước lẫn dầu', 'Soap grips both water and oil'), q('Một phân tử hai tính nết nên làm được cầu nối.', 'One molecule with two natures can act as a bridge.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đoàn khách chỉ cần một người, còn quanh mỗi giọt dầu có rất nhiều phân tử xà phòng cùng bám.', 'The picture breaks at one point: one speaker is enough for a party, while a great many soap molecules cling round each droplet.'),
            { svg: figA2, alt: q('Hai nhóm người và một người đứng giữa.', 'Two groups with one person between them.') }),
          {
            id: 'c12so-a3', type: 'open', kind: 'explain',
            prompt: q('Mẹ định mua nước rửa tay “diệt khuẩn” đắt gấp ba xà phòng thường cho cả nhà. Con góp ý thế nào?', 'Mum plans to buy “antibacterial” hand wash for the family, at three times the price of plain soap. What do you suggest?'),
            figure: { svg: figA3, alt: q('Bánh xà phòng và chai nước rửa tay.', 'A bar of soap and a bottle of hand wash.') },
            points: [
              q('Xà phòng thường đã cuốn trôi dầu, bụi và vi khuẩn.', 'Plain soap already washes off oil, dirt and germs.'),
              q('Nó còn phá được lớp vỏ béo của nhiều virus.', 'It also breaks the fatty coat of many viruses.'),
              q('Quan trọng là xoa đủ khoảng 20 giây, cả kẽ tay.', 'What counts is rubbing for about 20 seconds, between fingers too.')
            ],
            model: q('Mẹ ơi, nhà mình dùng xà phòng thường là đủ. Nó phá lớp vỏ béo của nhiều virus và kéo vi khuẩn trôi theo nước. Điều quan trọng là xoa khoảng 20 giây, cả kẽ tay và móng, rồi lau khô. Khi bác sĩ dặn vì nhà có người bệnh thì mình mua loại riêng.', 'Mum, plain soap is enough for us. It breaks the fatty coat of many viruses and carries germs off with the water. What counts is rubbing for about 20 seconds, between fingers and round the nails, then drying. If a doctor asks for it because someone is ill, we can buy the special kind.'),
            explain: q('Trước khi trả thêm tiền, hãy hỏi: thứ rẻ hơn đã làm được việc đó chưa?', 'Before paying more, ask: does the cheaper one already do the job?')
          }
        ],
        mission: q('Rắc tiêu lên dĩa nước. Chạm đầu tăm có xà phòng vào giữa: tiêu chạy đi đâu? Rồi nhỏ dầu ăn vào ly nước, lắc hai lần: không có và có nước rửa chén.', 'Sprinkle pepper on a plate of water. Touch the middle with a soapy toothpick: where does it run? Then shake oil and water in a glass twice: without and with washing-up liquid.')
      },
      review: {
        cards: [
          { id: 'c12so-r1', front: q('Xà phòng là gì?', 'What is soap?'), back: q('Muối sodium hoặc potassium của acid béo.', 'A sodium or potassium salt of a fatty acid.') },
          { id: 'c12so-r2', front: q('Đầu và đuôi phân tử xà phòng khác nhau thế nào?', 'How do the head and tail of soap differ?'), back: q('Đầu ưa nước, đuôi kị nước và ưa dầu.', 'The head likes water; the tail shuns it and likes oil.') },
          { id: 'c12so-r3', front: q('Phản ứng xà phòng hoá cho ra gì?', 'What does saponification give?'), back: q('Xà phòng và glycerol.', 'Soap and glycerol.') },
          { id: 'c12so-r4', front: q('Vì sao xà phòng kém trong nước cứng?', 'Why is soap poor in hard water?'), back: q('Nó kết tủa với Ca²⁺ và Mg²⁺.', 'It forms solids with Ca²⁺ and Mg²⁺.') },
          { id: 'c12so-r5', front: q('Chất giặt rửa tổng hợp hơn xà phòng ở điểm nào?', 'How do synthetic detergents beat soap?'), back: q('Vẫn sạch và có bọt trong nước cứng.', 'They still foam and clean in hard water.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
