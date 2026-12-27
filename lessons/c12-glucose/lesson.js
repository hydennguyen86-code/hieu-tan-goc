/* Lesson: c12-glucose — Carbohydrate, glucose và fructose (Hoá học 12, Chương 2, Bài 4). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-glucose/sugar-lab'].model, D = M.draw;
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
  function ring(x, y, r, n, fill) { var p = []; for (var i = 0; i < n; i += 1) { var a = (n === 5 ? -90 : 0) + i * 360 / n; p.push(Math.round(x + r * Math.cos(a * Math.PI / 180)) + ',' + Math.round(y + r * Math.sin(a * Math.PI / 180))); } return '<path d="M' + p.join(' L') + ' Z" fill="' + (fill || '#fff') + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function open6(x, y, k) { var s = '', i; for (i = 0; i < 6; i += 1) s += dot(x + i * 22, y, 9, '#475569'); return s + path('M' + (x + k * 22 - 3) + ',' + (y - 11) + ' V' + (y - 24) + ' M' + (x + k * 22 + 3) + ',' + (y - 11) + ' V' + (y - 24), INK, 3) + dot(x + k * 22, y - 33, 8, '#dc2626'); }
  function honey(x, y, set) { return tile(x - 26, y - 44, 52, 14, '#b45309') + tile(x - 32, y - 30, 64, 72, '#f59e0b') + (set ? tile(x - 29, y + 8, 58, 31, '#fef3c7') : ''); }
  function vial(x, c) { return '<path d="M' + (x - 18) + ',18 V82 Q' + x + ',112 ' + (x + 18) + ',82 V18 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bottle(x, y, c) { return tile(x - 8, y - 48, 16, 20, '#e2e8f0') + tile(x - 20, y - 30, 40, 74, '#fff') + tile(x - 17, y - 10, 34, 51, c); }

  var figHook = card(honey(70, 62, false) + go(120, 62, 166, 62, INK) + honey(216, 62, true) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPair = card(ring(60, 62, 34, 6, '#fde68a') + ring(150, 64, 34, 5, '#fed7aa') + sep(206) + big(302, 74, 'C₆H₁₂O₆', INK, 32), 126);
  var figOpen = card(open6(34, 76, 0) + sep(200) + open6(242, 76, 1), 126);
  var figRing = card(open6(28, 76, 0) + path('M172,56 H230 M218,46 L230,56 L218,66 M230,84 H172 M184,74 L172,84 L184,94', INK, 5) + ring(310, 64, 40, 6, '#fde68a'), 126);

  /* learning part 2 */
  var figCu = card(vial(60, '#1d4ed8') + sep(110) + big(186, 74, 'Cu(OH)₂', INK, 28) + sep(262) + big(326, 74, 'OH', '#1d4ed8', 34), 126);
  var figAg = card(vial(60, '#cbd5e1') + path('M50,40 V80 Q60,94 70,80 V40', '#94a3b8', 7) + sep(110) + big(170, 74, 'CHO', RED, 32) + sep(230) + vial(276, '#fde68a') + vial(342, '#f8fafc'), 126);
  var figYeast = card(ring(56, 62, 32, 6, '#fde68a') + go(104, 62, 150, 62, INK) + big(216, 74, 'C₂H₅OH', INK, 28) + sep(284) + big(338, 74, 'CO₂', INK, 30), 126);

  /* where you meet it */
  var figHoney = card(honey(66, 62, false) + sep(124) + flower(188, 62) + sep(250) + bee(320, 62), 126);
  var figBlood = card('<path d="M60,28 Q92,70 84,84 Q60,112 36,84 Q28,70 60,28 Z" fill="#dc2626" stroke="' + INK + '" stroke-width="3"/>' + sep(120) + bottle(180, 60, '#e0f2fe') + path('M180,104 V114 H284 V58 H304', '#64748b', 4) + man(320), 126);

  /* questions */
  var figC1 = card(open6(28, 76, 0) + sep(168) + ring(222, 64, 38, 6, '#fde68a') + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(ring(60, 64, 36, 5, '#fed7aa') + sep(118) + vial(158, '#fde68a') + sep(200) + vial(240, '#cbd5e1') + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(dot(64, 66, 32, '#fb923c') + path('M64,34 Q70,20 84,18', '#16a34a', 6) + sep(124) + bottle(184, 66, '#fb923c') + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(vial(60, '#1d4ed8') + go(100, 62, 152, 62, INK) + fire(196, 80, 1) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(ring(62, 62, 32, 6, '#fde68a') + sep(120) + '<path d="M150,62 H242 Q236,104 196,104 Q156,104 150,62 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M158,58 Q196,28 234,58', '#cbd5e1', 10) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(ring(60, 62, 34, 6, '#fde68a') + go(108, 62, 160, 62, INK) + big(212, 76, 'Ag', '#475569', 40) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(big(48, 84, '?', RED, 50) + ring(124, 62, 32, 6, '#fde68a') + go(172, 62, 222, 62, INK) + big(306, 74, 'C₂H₅OH', INK, 30), 126);
  var figA1 = card(honey(66, 62, false) + sep(124) + dot(196, 44, 22, '#fcd9b6') + tile(172, 68, 48, 38, '#a5f3fc') + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(man(38) + man(74) + sep(106) + man(140, '#2563eb') + go(166, 62, 206, 62, INK) + tile(218, 24, 50, 78, '#e2e8f0') + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(bottle(62, 66, '#fde047') + sep(114) + tile(144, 36, 44, 60, '#bfdbfe') + tile(188, 36, 44, 60, '#bfdbfe') + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ring(54, 62, 32, 6, '#fde68a') + big(126, 74, 'CHO', RED, 28) + sep(184) + ring(236, 64, 32, 5, '#fed7aa') + big(324, 74, 'C=O', RED, 30), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-glucose',
    version: 1,
    minutes: 45,
    summary: q('Glucose và fructose cùng công thức, chỉ khác chỗ đặt nhóm C=O. Khác một chút mà khác cả độ ngọt lẫn cách phản ứng.', 'Glucose and fructose share one formula and differ just in where C=O sits. That small shift changes both sweetness and reactions.'),
    terms: [q('carbohydrate', 'carbohydrate'), q('glucose', 'glucose'), q('fructose', 'fructose'), q('tráng bạc', 'silver mirror test')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 4: Giới thiệu về carbohydrate. Glucose và fructose', 'Grade 12 chemistry: glucose and fructose (Vietnamese)'), url: 'https://www.youtube.com/watch?v=G_N2AfqUsuw' },
      { kind: 'video', lang: 'en', source: 'Professor Dave Explains', verified: '2026-12-27', title: q('Carbohydrate phần 1: đường đơn (tiếng Anh)', 'Carbohydrates Part 1: Simple Sugars and Fischer Projections'), url: 'https://www.youtube.com/watch?v=wFYsufJ9XMM' }
    ],
    steps: {
      hook: {
        scenario: q('Hũ mật ong bà để từ năm ngoái giờ đục lại, dưới đáy đóng một lớp hạt trắng. Cô bán hàng nói: “Mật thật không bao giờ đóng hạt.”', 'Grandma’s jar of honey from last year has gone cloudy, with white grains at the bottom. A shopkeeper says: “Real honey never forms grains.”'),
        prompt: q('Lớp hạt trắng ấy là gì?', 'What are those white grains?'),
        figure: { svg: figHook, alt: q('Hũ mật ong trong và hũ đã đóng hạt.', 'A clear jar of honey and one with grains.') },
        options: [
          { text: q('Đường mía người ta pha vào', 'Cane sugar someone mixed in') },
          { text: q('Glucose có sẵn trong mật', 'Glucose that was in the honey') },
          { text: q('Nấm mốc mọc dưới đáy', 'Mould growing at the bottom') }
        ],
        answer: 2,
        reveal: q('Mật ong thật cũng đóng hạt. Trong mật có hai loại đường: fructose rất dễ tan nên ở lại dạng lỏng, còn glucose khó tan hơn nên từ từ kết tinh. Ngâm hũ vào nước ấm là tan. Nhìn hạt không đủ để biết mật thật hay giả.', 'Real honey forms grains too. It holds two sugars: fructose dissolves very well and stays liquid, while glucose dissolves less and slowly crystallises. Stand the jar in warm water and they melt. Grains alone cannot tell real honey from fake.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-glucose/sugar-lab',
        tasks: [
          { id: 'c12gl-t1', auto: true, text: q('Mở Nhỏ thuốc thử. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Add the reagent. Get 4 cases right on the first guess.') },
          { id: 'c12gl-t2', auto: true, text: q('Mở Của đường nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Whose is it. Get 4 cases right on the first guess.') },
          { id: 'c12gl-t3', auto: false, text: q('Tìm trên nhãn đồ ăn ở nhà những chữ glucose, dextrose, fructose, syrup. Có mấy món? Làm xong thì đánh dấu.', 'Look on food labels at home for glucose, dextrose, fructose, syrup. How many foods have them? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cùng công thức, khác cấu tạo', 'One formula, two structures'), items: [
              { svg: figPair, alt: q('Vòng sáu cạnh, vòng năm cạnh, C₆H₁₂O₆.', 'A six-sided ring, a five-sided ring, C₆H₁₂O₆.'), text: q('**Carbohydrate** là nhóm chất gồm đường, tinh bột, cellulose. **Glucose** và **fructose** cùng công thức **C₆H₁₂O₆**.', '**Carbohydrates** include sugars, starch and cellulose. **Glucose** and **fructose** share the formula **C₆H₁₂O₆**.') },
              { svg: figOpen, alt: q('Nhóm C=O ở đầu mạch và ở vị trí thứ hai.', 'C=O at the end, and at the second place.'), text: q('Mạch hở: glucose có **CHO** ở đầu, fructose có **C=O** ở carbon số 2. Cả hai có 5 nhóm **OH**.', 'Open chains: glucose has **CHO** at the end, fructose has **C=O** at carbon 2. Both have 5 **OH** groups.') },
              { svg: figRing, alt: q('Mạch hở và vòng đổi qua lại.', 'Open chain and ring swap to and fro.'), text: q('Trong nước, hầu hết phân tử **khép vòng**. Mạch hở và vòng **đổi qua lại** không ngừng.', 'In water nearly all molecules **close into rings**. Open chains and rings **swap to and fro** all the time.') }
          ] },
          { type: 'check', question: mc('c12gl-c1', 'explain',
            q('Trong dung dịch glucose, lúc nào cũng chỉ có rất ít phân tử mở vòng để lộ nhóm CHO. Vậy sao thuốc thử tráng bạc vẫn dùng hết được glucose?', 'In a glucose solution, very few molecules at any moment are open with a bare CHO group. So how can the silver mirror test use up all the glucose?'),
            [
              [q('Vì dạng vòng cũng có sẵn nhóm CHO ở đầu', 'Because the ring form has a CHO group as well'), q('Khi khép vòng, nhóm CHO còn nguyên không?', 'When the ring closes, is the CHO group still whole?')],
              [q('Vì mạch hở vơi đi thì vòng mở ra bù vào', 'As open ones are used, more rings open'), q('Cân bằng cứ dịch về phía đang bị thiếu.', 'The balance keeps shifting to the side that runs short.'), true],
              [q('Vì bạc tự bám vào mọi loại đường trong cốc', 'Because silver sticks to any sugar in the beaker'), q('Chất phản ứng là đường, hay là nhóm nguyên tử trên đó?', 'What reacts: the sugar as a whole, or one group on it?')],
              [q('Vì đun nóng làm cho glucose cháy hết sạch', 'Because heating burns the glucose away'), q('Ngâm trong nước nóng thì có cháy được không?', 'Can anything burn in a hot water bath?')]
            ],
            q('Đây là nguyên lí Le Chatelier con đã gặp ở lớp 11: lấy bớt một chất ra thì phản ứng chạy bù lại.', 'This is Le Chatelier’s principle from grade 11: take one substance away and the reaction runs to replace it.'),
            { svg: figC1, alt: q('Glucose mạch hở và glucose dạng vòng.', 'Open-chain glucose and ring glucose.') }) },
          { type: 'chain', title: q('Nhận ra bằng phản ứng', 'Telling them by reactions'), items: [
              { svg: figCu, alt: q('Dung dịch xanh lam nhờ nhóm OH.', 'A deep blue solution, thanks to OH.'), text: q('Nhiều nhóm **OH** cạnh nhau hoà tan **Cu(OH)₂** ở nhiệt độ thường, cho dung dịch **xanh lam**.', 'Several **OH** groups side by side dissolve cold **Cu(OH)₂** into a **deep blue** solution.') },
              { svg: figAg, alt: q('Ống tráng bạc; nước bromine mất màu.', 'A silvered tube; bromine water fading.'), text: q('Nhóm **CHO** khử ion bạc trong thuốc thử **Tollens** và làm **nước bromine** mất màu.', 'The **CHO** group reduces silver ions in **Tollens’ reagent** and fades **bromine water**.') },
              { svg: figYeast, alt: q('Glucose thành ethanol và CO₂.', 'Glucose into ethanol and CO₂.'), text: q('**Men** đổi glucose thành **ethanol** và **CO₂**. Nhờ vậy có rượu vang và bánh mì nở.', '**Yeast** turns glucose into **ethanol** and **CO₂**. That gives us wine and risen bread.') }
          ] },
          { type: 'check', question: mc('c12gl-c2', 'explain',
            q('Fructose không làm mất màu nước bromine, vì không có CHO. Vậy mà nó lại tráng bạc được. Vì sao?', 'Fructose does not fade bromine water, as it has no CHO. Yet it gives a silver mirror. Why?'),
            [
              [q('Vì nước bromine đã làm hỏng fructose', 'Because bromine water spoilt the fructose'), q('Hai thử nghiệm làm ở hai ống riêng. Ống này ảnh hưởng ống kia không?', 'The two tests used separate tubes. Does one affect the other?')],
              [q('Vì ion bạc phản ứng được với nhóm OH', 'Because silver ions react with OH groups'), q('Glycerol nhiều OH có tráng bạc được không?', 'Glycerol is full of OH. Does it give a mirror?')],
              [q('Vì trong kiềm nó đổi thành glucose', 'In alkali it changes into glucose'), q('Thuốc thử Tollens có NH₃ nên có tính kiềm.', 'Tollens’ reagent holds NH₃, so it is alkaline.'), true],
              [q('Vì fructose luôn lẫn sẵn đường mía', 'Because it always comes with cane sugar'), q('Đường mía nguyên chất có tráng bạc không?', 'Does pure cane sugar give a mirror?')]
            ],
            q('Nước bromine không có kiềm nên fructose giữ nguyên. Vì vậy muốn phân biệt hai đường thì chọn nước bromine.', 'Bromine water is not alkaline, so fructose stays as it is. To tell the two sugars apart, choose bromine water.'),
            { svg: figC2, alt: q('Fructose, nước bromine, ống tráng bạc.', 'Fructose, bromine water, a silvered tube.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figHoney, alt: q('Mật ong, bông hoa, con ong.', 'Honey, a flower, a bee.'), text: q('**Mật ong** có khoảng 40% fructose và 30% glucose. **Nho chín** cũng giàu hai loại này.', '**Honey** is about 40% fructose and 30% glucose. **Ripe grapes** are rich in both as well.') },
              { svg: figBlood, alt: q('Giọt máu, chai dịch truyền, người bệnh.', 'A drop of blood, a drip bottle, a patient.'), text: q('**Máu** lúc đói có khoảng 1 g glucose trong mỗi lít. Cao hơn nhiều, kéo dài, là **tiểu đường**.', 'Fasting **blood** has about 1 g of glucose per litre. Far more, for long, means **diabetes**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Vòng được vẽ phẳng cho dễ nhìn. Vòng thật gấp khúc, và mỗi loại còn có hai dạng alpha, beta.', 'Rings are drawn flat for clarity. Real ones are puckered, and each has an alpha and a beta form.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Glucose có CHO, fructose có C=O bên trong.', 'Glucose with CHO, fructose with C=O further in.') },
        keyPoints: [
          { svg: figOpen, alt: q('Hai vị trí của C=O.', 'Two places for C=O.'), text: q('Glucose có CHO ở đầu mạch, fructose có C=O bên trong.', 'Glucose has CHO at the end; fructose has C=O further in.') },
          { svg: figCu, alt: q('Dung dịch xanh lam.', 'A deep blue solution.'), text: q('Cả hai hoà tan Cu(OH)₂ vì có nhiều nhóm OH.', 'Both dissolve Cu(OH)₂, having many OH groups.') },
          { svg: figAg, alt: q('Tráng bạc và nước bromine.', 'Silver mirror and bromine water.'), text: q('Cả hai tráng bạc, chỉ glucose làm mất màu bromine.', 'Both give a silver mirror; just glucose fades bromine.') }
        ],
        links: [
          { lesson: 'c11-carbonyl', note: q('Nhóm CHO khử được ion bạc.', 'The CHO group can reduce silver ions.') }
        ]
      },
      practice: {
        questions: [
          mc('c12gl-p1', 'find-error',
            q('Chai nước cam ép ghi “không thêm đường”. Nam nói: “Vậy uống bao nhiêu cũng được, có đường đâu.” Nam nhầm ở đâu?', 'A bottle of orange juice says “no added sugar”. Nam says: “So I can drink any amount, there is no sugar.” Where is the slip?'),
            [
              [q('Nhãn ấy nghĩa là đã thêm rất nhiều muối', 'That label means a lot of salt was added'), q('Nhãn nói về đường hay về muối?', 'Is the label about sugar or salt?')],
              [q('Chỉ cây mía mới tạo ra được đường', 'Sugar can be made by sugar cane alone'), q('Trái nho chín có vị gì?', 'What does a ripe grape taste like?')],
              [q('Nước cam ép vốn không có vị ngọt', 'Orange juice has no sweetness at all'), q('Con uống nước cam thấy vị gì?', 'What do you taste in orange juice?')],
              [q('Trái cam vốn đã có sẵn đường ở trong', 'Oranges already hold sugar of their own'), q('Không thêm vào không có nghĩa là không có.', 'Not added does not mean not there.'), true]
            ],
            q('Một ly 250 mL nước cam ép có khoảng 20 g đường. Ăn nguyên trái thì ít đường hơn, lại có chất xơ nên no lâu.', 'A 250 mL glass of orange juice holds about 20 g of sugar. A whole orange has less, plus fibre that keeps you full.'),
            { svg: figP1, alt: q('Quả cam và chai nước cam.', 'An orange and a bottle of juice.') }),
          mc('c12gl-p2', 'what-if',
            q('Trộn glucose với Cu(OH)₂ trong kiềm, để nguội, được dung dịch xanh lam. Nếu đem đun nóng dung dịch ấy thì sao?', 'Mix glucose with Cu(OH)₂ in alkali, keep it cold, and you get a deep blue solution. What if you now heat it?'),
            [
              [q('Màu xanh lam đậm thêm', 'The blue grows even deeper'), q('Khi nóng, nhóm CHO có ngồi yên không?', 'When hot, does the CHO group sit still?')],
              [q('Có lớp bạc bám vào ống', 'Silver coats the tube'), q('Trong ống có bạc không?', 'Is there any silver in the tube?')],
              [q('Hiện chất rắn đỏ gạch', 'A brick-red solid appears'), q('CHO khử Cu²⁺ xuống thành Cu₂O.', 'CHO reduces Cu²⁺ to Cu₂O.'), true],
              [q('Dung dịch hoá thành than', 'The liquid turns to charcoal'), q('Đun nước sôi có đủ nóng để hoá than không?', 'Is boiling water hot enough to char sugar?')]
            ],
            q('Ngày trước, bệnh viện nhìn màu này để biết trong nước tiểu có đường. Bây giờ có que thử nhanh hơn.', 'Hospitals once used this colour to spot sugar in urine. Test strips are quicker today.'),
            { svg: figP2, alt: q('Ống xanh lam và ngọn lửa.', 'A blue tube and a flame.') }),
          mc('c12gl-p3', 'explain',
            q('Bác bị hạ đường huyết, run tay, vã mồ hôi nhưng còn tỉnh. Nên cho ngậm viên glucose chứ không đợi ăn cơm. Vì sao?', 'Uncle’s blood sugar has dropped: shaky, sweating, but awake. Give glucose tablets and do not wait for a bowl of rice. Why?'),
            [
              [q('Vì cơm không hề tạo ra đường trong cơ thể', 'Because rice makes no sugar in the body at all'), q('Nhai cơm thật lâu, con thấy vị gì?', 'Chew rice for a long time. What do you taste?')],
              [q('Vì glucose vào máu ngay, khỏi cần cắt nhỏ', 'Glucose enters the blood with no cutting'), q('Tinh bột trong cơm phải tiêu hoá một lúc mới ra đường.', 'Starch in rice takes a while to digest into sugar.'), true],
              [q('Vì viên glucose lạnh nên làm bác tỉnh táo', 'Because the cold tablet wakes a person up'), q('Viên đường có lạnh hơn không khí trong phòng không?', 'Is a sugar tablet colder than the room?')],
              [q('Vì cơm làm đường trong máu tụt thêm nữa', 'Because rice makes blood sugar fall further'), q('Sau bữa cơm, đường trong máu tăng hay giảm?', 'After a meal of rice, does blood sugar rise or fall?')]
            ],
            q('Khoảng 15 phút sau đo lại, ổn rồi thì ăn bữa nhẹ. Nếu người bệnh đã lơ mơ hay ngất thì đừng cho ăn uống, gọi 115 ngay.', 'Check again after about 15 minutes, then have a snack once it is better. If the person is drowsy or has fainted, give nothing by mouth and call 115 at once.'),
            { svg: figP3, alt: q('Viên glucose và chén cơm.', 'A glucose tablet and a bowl of rice.') }),
          {
            id: 'c12gl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Tráng ruột phích bằng 36 g glucose (M = 180). Mỗi glucose cho 2 Ag (M = 108), hiệu suất 75%. Được bao nhiêu gam bạc?', 'A flask is silvered with 36 g of glucose (M = 180). Each glucose gives 2 Ag (M = 108), with a 75% yield. How many grams of silver form?'),
            figure: { svg: figP4, alt: q('Glucose và bạc.', 'Glucose and silver.') },
            answer: 32.4, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 43.2, feedback: q('Đó là khi phản ứng trọn vẹn. Đề cho hiệu suất mấy?', 'That is for a perfect reaction. What yield is given?') },
              { value: 16.2, feedback: q('Mỗi phân tử glucose cho mấy nguyên tử bạc?', 'How many silver atoms does one glucose give?') }
            ],
            wrongFeedback: q('36 : 180 là bao nhiêu mol glucose?', 'How many moles of glucose is 36 : 180?'),
            hint: q('Nhân 2, nhân 108, rồi mới lấy 75%.', 'Times 2, times 108, and then take 75%.'),
            explain: q('36 : 180 = 0,2 mol. 0,2 × 2 × 108 = 43,2 g. Lấy 75% được 32,4 g bạc.', '36 : 180 = 0.2 mol. 0.2 × 2 × 108 = 43.2 g. Taking 75% gives 32.4 g of silver.')
          },
          {
            id: 'c12gl-p5', type: 'order', kind: 'predict',
            prompt: q('Xưởng tráng bạc mặt sau tấm kính làm gương. Xếp thứ tự các bước.', 'A workshop silvers the back of a glass sheet to make a mirror. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Rửa mặt kính cho sạch hết dầu', 'Wash the glass free of all grease') },
              { text: q('Rót dung dịch bạc có NH₃ lên kính', 'Pour on the silver solution with NH₃') },
              { text: q('Thêm glucose, giữ ấm cho bạc bám', 'Add glucose and keep warm as silver settles') },
              { text: q('Rửa, sấy khô, sơn phủ lưng gương', 'Rinse, dry and paint over the back') }
            ],
            wrongFeedback: q('Kính còn dầu thì bạc có bám được không?', 'Will silver stick to greasy glass?'),
            hint: q('Sạch, bạc, đường, sơn.', 'Clean, silver, sugar, paint.'),
            explain: q('Lớp bạc rất mỏng, mỏng hơn sợi tóc cả nghìn lần. Lớp sơn che cho nó khỏi xỉn vì không khí.', 'The silver is very thin, about a thousand times thinner than a hair. Paint keeps the air from tarnishing it.')
          },
          mc('c12gl-p6', 'compute',
            q('C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Muốn có 46 kg ethanol (M = 46) với hiệu suất 80% thì cần bao nhiêu kg glucose (M = 180)?', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. To get 46 kg of ethanol (M = 46) at an 80% yield, how many kg of glucose (M = 180) are needed?'),
            [
              [q('112,5 kg', '112.5 kg'), q('Hao hụt thì phải bỏ vào nhiều hơn 90 kg.', 'With losses, more than 90 kg must go in.'), true],
              [q('72 kg', '72 kg'), q('Có hao hụt mà lại cần ít nguyên liệu hơn sao?', 'With losses, would you need less to start with?')],
              [q('90 kg', '90 kg'), q('Đó là khi không hao chút nào.', 'That is with no loss at all.')],
              [q('225 kg', '225 kg'), q('Một phân tử glucose cho mấy phân tử ethanol?', 'How many ethanol molecules come from one glucose?')]
            ],
            q('46 : 46 = 1 kmol ethanol, cần 0,5 kmol glucose là 90 kg. 90 : 0,8 = 112,5 kg.', '46 : 46 = 1 kmol of ethanol needs 0.5 kmol of glucose, 90 kg. 90 : 0.8 = 112.5 kg.'),
            { svg: figP6, alt: q('Glucose thành ethanol.', 'Glucose into ethanol.') })
        ]
      },
      apply: {
        intro: q('Em bé ho, phòng khám đông, và chai nước tăng lực.', 'A coughing baby, a busy clinic, and an energy drink.'),
        questions: [
          mc('c12gl-a1', 'real-world',
            q('Em bé nhà hàng xóm mới 8 tháng, đang ho. Có người mách cho uống một muỗng mật ong. Con nói sao?', 'The baby next door is just 8 months old and has a cough. Someone suggests a spoon of honey. What do you say?'),
            [
              [q('Đừng cho, em bé dưới 1 tuổi không ăn mật ong', 'Do not; babies under 1 year must not have honey'), q('Mật ong có thể mang bào tử vi khuẩn rất độc.', 'Honey can carry spores of a very toxic germ.'), true],
              [q('Cho được, vì mật ong là đồ hoàn toàn tự nhiên', 'Fine, as honey is a completely natural food'), q('Thứ tự nhiên nào cũng an toàn cho em bé sao?', 'Is all that is natural safe for a baby?')],
              [q('Cho được, miễn là đem pha với nước ấm trước', 'Fine, as long as it is mixed in warm water'), q('Nước ấm có giết nổi bào tử vi khuẩn không?', 'Does warm water kill bacterial spores?')],
              [q('Cho được, nhưng phải lựa đúng mật ong rừng', 'Fine, but it must be wild forest honey'), q('Mật rừng có được kiểm nghiệm kĩ hơn không?', 'Is wild honey tested more carefully?')]
            ],
            q('Bào tử ấy có thể nảy mầm trong ruột em bé và sinh chất độc botulinum làm liệt cơ. Bé ho thì nên đưa đi khám.', 'The spores can grow in a baby’s gut and make botulinum toxin, which paralyses muscles. A baby with a cough should see a doctor.'),
            { svg: figA1, alt: q('Hũ mật ong và em bé.', 'A jar of honey and a baby.') }),
          mc('c12gl-a2', 'connect',
            q('Phòng khám chỉ có một ghế chờ ngoài cửa. Ai ngồi ghế thì được gọi vào, người khác ra ngồi thế. Cuối buổi cả phòng đều được khám. Giống ý nào?', 'A clinic has one chair by the door. Whoever sits there is called in, and another person takes the seat. By the end all have been seen. Which idea is like that?'),
            [
              [q('Fructose ngọt hơn glucose', 'Fructose is the sweeter one'), q('Ví dụ có so sánh vị nào không?', 'Is any taste being compared?')],
              [q('Men đổi đường thành rượu', 'Yeast turns sugar to alcohol'), q('Có ai biến thành người khác không?', 'Does anyone turn into someone else?')],
              [q('Đồng cho dung dịch xanh', 'Copper gives a blue solution'), q('Ví dụ có gì đổi màu không?', 'Does anything change colour?')],
              [q('Ít mạch hở mà vẫn dùng hết', 'Few are open, yet all get used'), q('Chỗ ngồi luôn ít, nhưng luôn có người thế vào.', 'There is just one seat, but it is always refilled.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người khám xong thì về, còn phân tử chưa phản ứng có thể khép vòng trở lại.', 'The picture breaks at one point: people leave once seen, while a molecule that has not reacted can close its ring again.'),
            { svg: figA2, alt: q('Người chờ, một ghế ngoài cửa, cánh cửa.', 'People waiting, one by the door, the door.') }),
          {
            id: 'c12gl-a3', type: 'open', kind: 'explain',
            prompt: q('Em con xin mua nước tăng lực “giàu glucose” để uống trước mỗi buổi học, vì “não chạy bằng glucose”. Con nói gì?', 'Your sibling wants a “glucose-rich” energy drink before every study session, since “the brain runs on glucose”. What do you say?'),
            figure: { svg: figA3, alt: q('Chai nước tăng lực và quyển sách.', 'An energy drink and a book.') },
            points: [
              q('Não đúng là dùng glucose.', 'The brain does use glucose.'),
              q('Bữa ăn thường đã đủ cho cơ thể giữ mức đường ổn định.', 'Ordinary meals already keep blood sugar steady.'),
              q('Uống nhiều đường nhanh thì hại răng, dễ mệt lại, có khi mất ngủ.', 'Fast sugar harms teeth, fades soon and may spoil sleep.')
            ],
            model: q('Em nói đúng một nửa: não có dùng glucose. Nhưng cơm, bánh mì, trái cây đã đủ để cơ thể giữ mức đường ổn định suốt buổi học. Nước tăng lực làm đường tăng vọt rồi tụt, hại răng, lại có caffeine gây mất ngủ. Em ăn sáng đủ, uống nước lọc và ngủ sớm nhé.', 'You are half right: the brain does use glucose. But rice, bread and fruit already keep your blood sugar steady all through a lesson. Energy drinks send it up and then down, harm teeth, and their caffeine spoils sleep. Have a proper breakfast, drink water and go to bed early.'),
            explain: q('Quảng cáo hay lấy một câu đúng để bán một kết luận sai. Hãy hỏi: mình có đang thiếu thứ đó không?', 'Adverts often use one true line to sell a false conclusion. Ask: am I really short of it?')
          }
        ],
        mission: q('Nhai một miếng cơm trắng hoặc bánh mì thật chậm, đếm tới 60 mới nuốt. Vị đổi thế nào? Con đang tự tạo ra đường đấy.', 'Chew a bite of plain rice or bread slowly, counting to 60 before you swallow. How does the taste change? You are making sugar.')
      },
      review: {
        cards: [
          { id: 'c12gl-r1', front: q('Glucose và fructose giống nhau ở đâu?', 'What do glucose and fructose share?'), back: q('Công thức C₆H₁₂O₆ và nhiều nhóm OH.', 'The formula C₆H₁₂O₆ and many OH groups.') },
          { id: 'c12gl-r2', front: q('Chúng khác nhau ở đâu?', 'Where do they differ?'), back: q('Glucose có CHO, fructose có C=O bên trong mạch.', 'Glucose has CHO; fructose has C=O inside the chain.') },
          { id: 'c12gl-r3', front: q('Chất nào phân biệt được hai đường này?', 'What tells the two sugars apart?'), back: q('Nước bromine: glucose làm mất màu.', 'Bromine water: glucose fades it.') },
          { id: 'c12gl-r4', front: q('Đun nóng glucose với Cu(OH)₂ trong kiềm thì thấy gì?', 'What does hot glucose do with alkaline Cu(OH)₂?'), back: q('Chất rắn đỏ gạch Cu₂O.', 'A brick-red solid, Cu₂O.') },
          { id: 'c12gl-r5', front: q('Men biến glucose thành gì?', 'What does yeast turn glucose into?'), back: q('Ethanol và CO₂.', 'Ethanol and CO₂.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
