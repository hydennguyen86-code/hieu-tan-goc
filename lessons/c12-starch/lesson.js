/* Lesson: c12-starch — Tinh bột và cellulose (Hoá học 12, Chương 2, Bài 6). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-starch/chain-lab'].model, D = M.draw;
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
  function vial(x, c) { return '<path d="M' + (x - 18) + ',18 V82 Q' + x + ',112 ' + (x + 18) + ',82 V18 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bottle(x, y, c) { return tile(x - 8, y - 48, 16, 20, '#e2e8f0') + tile(x - 20, y - 30, 40, 74, '#fff') + tile(x - 17, y - 10, 34, 51, c); }

  function coil(x, y, n) { var s = '', i; for (i = 0; i < n; i += 1) s += dot(x + i * 15, Math.round(y + 20 * Math.sin(i * Math.PI / 3)), 8, '#fde68a'); return s; }
  function rod(x, y, n) { var s = '', i; for (i = 0; i < n; i += 1) s += dot(x + i * 17, y, 8, i % 2 ? '#86efac' : '#bbf7d0'); return s; }
  function branch(x, y) { return path('M' + x + ',' + y + ' H' + (x + 90) + ' M' + (x + 24) + ',' + y + ' L' + (x + 50) + ',' + (y - 32) + ' H' + (x + 90) + ' M' + (x + 40) + ',' + y + ' L' + (x + 62) + ',' + (y + 32) + ' H' + (x + 94), '#eab308', 7); }
  function cow(x, y) { return tile(x - 34, y - 18, 60, 36, '#a16207') + dot(x + 36, y - 20, 13, '#a16207') + path('M' + (x - 22) + ',' + (y + 18) + ' V' + (y + 40) + ' M' + (x + 14) + ',' + (y + 18) + ' V' + (y + 40), INK, 5); }
  function straw(x, y) { return path('M' + (x - 20) + ',' + (y + 36) + ' L' + (x - 8) + ',' + (y - 34) + ' M' + x + ',' + (y + 36) + ' V' + (y - 38) + ' M' + (x + 20) + ',' + (y + 36) + ' L' + (x + 8) + ',' + (y - 34), '#ca8a04', 7); }
  function cloud(x, y) { return dot(x - 18, y + 6, 17, '#fff') + dot(x + 18, y + 6, 17, '#fff') + dot(x, y - 10, 20, '#fff'); }
  function bowl(x) { return '<path d="M' + (x - 44) + ',62 H' + (x + 44) + ' Q' + (x + 38) + ',104 ' + x + ',104 Q' + (x - 38) + ',104 ' + (x - 44) + ',62 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 36) + ',56 Q' + x + ',26 ' + (x + 36) + ',56', '#cbd5e1', 10); }

  var figHook = card(cow(64, 60) + sep(124) + straw(166, 62) + sep(208) + kid(246, 34, 1) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPoly = card(ring(42, 62, 26, 6, '#fde68a') + go(78, 62, 116, 62, INK) + rod(134, 62, 6) + sep(238) + big(320, 70, '(C₆H₁₀O₅)ₙ', INK, 21), 126);
  var figStarch = card(coil(30, 62, 9) + sep(180) + branch(214, 62) + sep(330) + tile(346, 40, 34, 44, '#a16207'), 126);
  var figCell = card(rod(30, 34, 9) + rod(30, 62, 9) + rod(30, 90, 9) + sep(190) + cloud(240, 62) + sep(290) + tree(346, 62), 126);

  /* learning part 2 */
  var figIod = card(coil(30, 62, 9) + dot(74, 62, 5, '#7c2d12') + dot(120, 62, 5, '#7c2d12') + go(168, 62, 214, 62, INK) + vial(256, '#312e81') + sep(296) + big(344, 74, 'I₂', '#7c2d12', 36), 126);
  var figHyd = card(rod(24, 62, 7) + go(152, 62, 200, 62, INK) + ring(238, 44, 20, 6, '#86efac') + ring(286, 80, 20, 6, '#86efac') + ring(334, 44, 20, 6, '#86efac'), 126);
  var figNit = card(cloud(66, 62) + sep(120) + big(196, 74, 'HNO₃', INK, 32) + sep(270) + fire(330, 80, 1), 126);

  /* where you meet it */
  var figPhoto = card(sun(56, 56) + sep(110) + leaf(158, 62) + sep(206) + bowl(280) + sep(346) + dot(370, 62, 9, '#eab308'), 126);
  var figUse = card(cloud(62, 62) + sep(116) + tile(144, 24, 56, 78, '#fff') + path('M156,44 H188 M156,60 H188 M156,76 H180', '#64748b', 4) + sep(228) + tile(256, 30, 110, 22, '#b45309') + tile(256, 56, 110, 22, '#d97706') + tile(256, 82, 110, 22, '#b45309'), 126);

  /* questions */
  var figC1 = card(coil(30, 62, 7) + sep(148) + rod(176, 62, 7) + big(340, 84, '?', RED, 54), 126);
  var figC2 = card(bowl(66) + go(126, 62, 176, 62, INK) + kid(214, 30, 1.05) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(coil(30, 62, 6) + sep(134) + rod(160, 62, 6) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(banana(64, 62, '#4ade80') + go(118, 62, 164, 62, INK) + banana(220, 62, '#facc15') + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(cloud(62, 62) + sep(118) + drop(156, 62) + drop(190, 46) + drop(196, 80) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(bowl(66) + go(126, 62, 176, 62, INK) + ring(222, 62, 32, 6, '#86efac') + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rod(30, 62, 10) + sep(214) + big(266, 74, '162', INK, 34) + big(346, 84, '?', RED, 54), 126);
  var figA1 = card(bowl(66) + sep(128) + tile(152, 26, 76, 78, '#e0f2fe') + path('M190,40 V90 M168,52 L212,78 M212,52 L168,78', '#0284c7', 5) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(path('M30,48 Q42,24 54,48 T78,48 T102,48 T126,48'.replace(/ T(\d+),48/g, function (_, x) { return ' Q' + (x - 12) + ',' + ((x - 30) / 24 % 2 ? 24 : 72) + ' ' + x + ',48'; }), '#dc2626', 7) + path('M30,96 H126', '#dc2626', 7) + sep(154) + path('M176,40 H270 M176,62 H270 M176,84 H270', '#64748b', 7) + big(340, 84, '?', RED, 54), 126);
  var figA3 = card(leaf(64, 62) + sep(116) + bowl(182) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(coil(30, 62, 9) + sep(182) + rod(212, 40, 10) + rod(212, 64, 10) + rod(212, 88, 10), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-starch',
    version: 1,
    minutes: 45,
    summary: q('Hạt gạo và cọng rơm đều làm từ glucose nối nhau. Chỉ khác cách nối: một bên cuộn lại thành kho lương, một bên thẳng ra thành khung nhà.', 'A grain of rice and a stalk of straw are both glucose joined up. Just the link differs: one coils into a food store, the other runs straight into a frame.'),
    terms: [q('tinh bột', 'starch'), q('cellulose', 'cellulose'), q('polysaccharide', 'polysaccharide'), q('mắt xích', 'repeating unit')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 6: Tinh bột và cellulose', 'Grade 12 chemistry: starch and cellulose (Vietnamese)'), url: 'https://www.youtube.com/watch?v=CvmsIMtekkc' },
      { kind: 'video', lang: 'en', source: 'The Organic Chemistry Tutor', verified: '2026-12-27', title: q('Polysaccharide: tinh bột, glycogen, cellulose (tiếng Anh)', 'Polysaccharides - Starch, Amylose, Amylopectin, Glycogen, & Cellulose'), url: 'https://www.youtube.com/watch?v=1HMMYCqZonU' }
    ],
    steps: {
      hook: {
        scenario: q('Cùng một cây lúa: người ăn hạt, bò ăn rơm. Cả hạt lẫn rơm đều làm từ glucose. Vậy mà con ăn rơm thì vẫn đói, còn bò thì béo lên.', 'From one rice plant, people eat the grain and cows eat the straw. Both grain and straw are made of glucose. Yet you would stay hungry on straw, while a cow grows fat.'),
        prompt: q('Vì sao người không sống bằng rơm được?', 'Why can people not live on straw?'),
        figure: { svg: figHook, alt: q('Con bò, cọng rơm và một bạn nhỏ.', 'A cow, some straw and a child.') },
        options: [
          { text: q('Rơm không có năng lượng', 'Straw holds no energy') },
          { text: q('Người thiếu enzyme cắt rơm', 'We lack the enzyme to cut it') },
          { text: q('Rơm có chất độc với người', 'Straw is poisonous to us') }
        ],
        answer: 2,
        reveal: q('Rơm đốt cháy rất nóng, nghĩa là có nhiều năng lượng. Nhưng glucose trong rơm nối theo kiểu khác, enzyme của người không cắt được. Bò cũng không tự cắt: vi khuẩn trong dạ cỏ làm giúp.', 'Straw burns hot, so it holds plenty of energy. But its glucose is linked in another way, and human enzymes cannot cut it. Cows cannot either: germs in the rumen do it for them.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-starch/chain-lab',
        tasks: [
          { id: 'c12sc-t1', auto: true, text: q('Mở Nhỏ iodine. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Drip iodine. Get 4 cases right on the first guess.') },
          { id: 'c12sc-t2', auto: true, text: q('Mở Ai ăn được. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who can eat it. Get 4 cases right on the first guess.') },
          { id: 'c12sc-t3', auto: false, text: q('Nhờ người lớn nhỏ cồn iodine loãng lên cơm, giấy, chuối, táo. Cái nào hoá xanh? Đừng ăn những miếng đã thử. Làm xong thì đánh dấu.', 'Ask an adult to drip dilute iodine on rice, paper, banana, apple. Which turn blue? Do not eat what you tested. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một viên gạch, hai công trình', 'One brick, two buildings'), items: [
              { svg: figPoly, alt: q('Glucose nối thành mạch (C₆H₁₀O₅)ₙ.', 'Glucose joined into a chain (C₆H₁₀O₅)ₙ.'), text: q('Rất nhiều glucose nối nhau thành **polysaccharide**, công thức **(C₆H₁₀O₅)ₙ**. Mỗi chỗ nối mất một H₂O.', 'A great many glucose join into a **polysaccharide**, **(C₆H₁₀O₅)ₙ**. Each link loses one H₂O.') },
              { svg: figStarch, alt: q('Mạch xoắn, mạch nhánh, củ khoai.', 'A coil, a branched chain, a potato.'), text: q('**Tinh bột** nối kiểu **alpha**: **amylose** xoắn lại, **amylopectin** phân nhánh. Cây cất nó trong hạt, củ.', '**Starch** has **alpha** links: **amylose** coils, **amylopectin** branches. Plants store it in grains and tubers.') },
              { svg: figCell, alt: q('Các mạch thẳng xếp sát; bông và cây.', 'Straight chains side by side; cotton and a tree.'), text: q('**Cellulose** nối kiểu **beta**: mạch **thẳng**, không nhánh. Nó làm thành tế bào của cây, có nhiều trong bông và gỗ.', '**Cellulose** has **beta** links: **straight** chains with no branches. It builds plant cell walls, as in cotton and wood.') }
          ] },
          { type: 'check', question: mc('c12sc-c1', 'explain',
            q('Tinh bột và cellulose đều là những chuỗi glucose dài. Vậy mà bột gạo mềm bở, còn sợi bông kéo mãi không đứt. Vì sao?', 'Starch and cellulose are both long chains of glucose. Yet rice flour crumbles, while a cotton fibre is hard to snap. Why?'),
            [
              [q('Vì trong bông có lẫn những sợi kim loại', 'Because cotton has fine metal threads in it'), q('Đốt bông có còn sợi kim loại nào không?', 'Burn cotton: are any metal threads left?')],
              [q('Vì mạch của bông thẳng, xếp sát, níu nhau', 'Cotton chains lie straight and cling'), q('Rất nhiều liên kết hydrogen cùng giữ các mạch lại.', 'A great many hydrogen bonds hold the chains together.'), true],
              [q('Vì glucose trong bông cứng hơn trong gạo', 'Because glucose in cotton is a harder kind'), q('Thuỷ phân cả hai thì được glucose khác nhau hay giống nhau?', 'Hydrolyse both: is the glucose different or the same?')],
              [q('Vì hạt gạo đã bị xay nên mạch đứt hết', 'Because milling rice broke all its chains'), q('Cắt vụn bông ra thì nó có thành bột mềm như gạo không?', 'Does chopped cotton become a soft flour like rice?')]
            ],
            q('Giống bó đũa: từng chiếc thì dễ gãy, cả bó xếp thẳng thì rất chắc. Gỗ đứng vững nhờ vậy.', 'It is like a bundle of chopsticks: one snaps easily, a straight bundle is very strong. That is how wood stands up.'),
            { svg: figC1, alt: q('Mạch xoắn và mạch thẳng.', 'A coiled chain and a straight chain.') }) },
          { type: 'chain', title: q('Nhận biết và biến đổi', 'Testing and changing'), items: [
              { svg: figIod, alt: q('Iodine nằm trong vòng xoắn, hiện xanh tím.', 'Iodine sits in the coil and shows blue-black.'), text: q('**Iodine** chui vào lòng vòng xoắn của tinh bột, hiện màu **xanh tím**.', '**Iodine** slips inside the starch coil and shows a **blue-black** colour.') },
              { svg: figHyd, alt: q('Mạch dài cắt thành glucose.', 'A long chain cut into glucose.'), text: q('**Thuỷ phân** bằng acid nóng: cả hai đều cho **glucose**. Enzyme thì kén: mỗi loại chỉ cắt một kiểu nối.', '**Hydrolysis** by hot acid turns both into **glucose**. Enzymes are choosy: each cuts one kind of link.') },
              { svg: figNit, alt: q('Bông với HNO₃ cháy rất nhanh.', 'Cotton with HNO₃ burns very fast.'), text: q('Cellulose tác dụng với **HNO₃ đặc** thành **cellulose trinitrate**, cháy cực nhanh, làm thuốc súng không khói.', 'Cellulose with strong **HNO₃** gives **cellulose trinitrate**, which burns in a flash and makes smokeless powder.') }
          ] },
          { type: 'check', question: mc('c12sc-c2', 'predict',
            q('Nhai cơm thật kĩ rồi nhỏ iodine vào phần đã nhai. So với cơm chưa nhai, màu xanh tím thế nào?', 'Chew rice very well, then drip iodine on the chewed part. Compared with rice not chewed, how is the blue-black colour?'),
            [
              [q('Đậm hơn, vì nước bọt làm iodine mạnh thêm', 'Deeper, as saliva makes iodine stronger'), q('Nhỏ iodine vào riêng nước bọt thì có xanh không?', 'Would iodine turn blue in saliva alone?')],
              [q('Y như cũ, vì tinh bột chưa vào dạ dày', 'The same, as starch has not reached the stomach'), q('Vì sao cơm nhai lâu lại thấy ngọt?', 'Why does rice taste sweet when chewed for long?')],
              [q('Nhạt hơn, vì tinh bột đã bị cắt bớt', 'Paler, as some starch has been cut up'), q('Amylase trong nước bọt cắt nó thành mạch ngắn.', 'Amylase in saliva cuts it into short chains.'), true],
              [q('Chuyển sang đỏ, vì có đường mới sinh', 'It turns red, as new sugar has formed'), q('Iodine với đường thì có đổi màu không?', 'Does iodine change colour with sugar?')]
            ],
            q('Vì vậy nhai kĩ giúp dạ dày đỡ việc, và cơm nguội nhai lâu vẫn thấy ngọt.', 'So chewing well spares your stomach, and even cold rice turns sweet if you chew for long.'),
            { svg: figC2, alt: q('Chén cơm và người nhai.', 'A bowl of rice and a person chewing.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figPhoto, alt: q('Nắng, lá cây, chén cơm.', 'The Sun, a leaf, a bowl of rice.'), text: q('Cây dùng **ánh nắng**, CO₂ và nước làm ra glucose, rồi nối lại. **Nếp dẻo** vì gần như toàn amylopectin.', 'Plants use **sunlight**, CO₂ and water to make glucose, then link it. **Sticky rice** sticks as it is nearly all amylopectin.') },
              { svg: figUse, alt: q('Bông, giấy, gỗ.', 'Cotton, paper, timber.'), text: q('**Vải bông**, **giấy**, **gỗ** đều là cellulose. Tái chế giấy là dùng lại những mạch glucose ấy.', '**Cotton cloth**, **paper** and **timber** are all cellulose. Recycling paper reuses those glucose chains.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Mỗi chấm tròn trong hình là một gốc glucose. Mạch thật dài hàng trăm tới hàng nghìn gốc.', 'Each dot in the drawing is one glucose unit. Real chains run to hundreds or thousands of units.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Mạch tinh bột xoắn và mạch cellulose thẳng.', 'A coiled starch chain and straight cellulose chains.') },
        keyPoints: [
          { svg: figStarch, alt: q('Xoắn và phân nhánh.', 'Coiled and branched.'), text: q('Tinh bột nối alpha, xoắn hoặc phân nhánh, để dự trữ.', 'Starch has alpha links, coils or branches, and stores food.') },
          { svg: figCell, alt: q('Thẳng và xếp sát.', 'Straight and close.'), text: q('Cellulose nối beta, mạch thẳng xếp sát, làm khung cây.', 'Cellulose has beta links and straight chains, and builds plants.') },
          { svg: figIod, alt: q('Xanh tím với iodine.', 'Blue-black with iodine.'), text: q('Iodine nhận ra tinh bột; acid nóng cắt cả hai thành glucose.', 'Iodine reveals starch; hot acid cuts both to glucose.') }
        ],
        links: [
          { lesson: 'c12-sucrose', note: q('Cầu O nối hai đường, thuỷ phân thì cắt ra.', 'An O bridge joins two sugars; hydrolysis cuts it.') }
        ]
      },
      practice: {
        questions: [
          mc('c12sc-p1', 'find-error',
            q('Một bạn viết: “Tinh bột và cellulose cùng công thức (C₆H₁₀O₅)ₙ nên chúng là đồng phân của nhau.” Sai ở đâu?', 'A classmate writes: “Starch and cellulose share the formula (C₆H₁₀O₅)ₙ, so they are isomers.” Where is the slip?'),
            [
              [q('Cellulose không hề có oxygen', 'Cellulose has no oxygen in it'), q('Trong công thức có chữ O không?', 'Is there an O in the formula?')],
              [q('Tinh bột không phải carbohydrate', 'Starch is not a carbohydrate'), q('Tinh bột được ghép từ những đường nào?', 'Which sugar is starch built from?')],
              [q('Hai chất này thật ra là một', 'The two are in fact one substance'), q('Bông và bột gạo có tính chất giống nhau không?', 'Do cotton and rice flour behave the same?')],
              [q('Số n của hai chất khác nhau', 'The n of the two is different'), q('Khác n thì công thức phân tử cũng khác.', 'With a different n, the molecular formula differs.'), true]
            ],
            q('Đồng phân phải có cùng số nguyên tử từng loại. Mạch cellulose trong bông có thể dài hơn mười nghìn gốc glucose.', 'Isomers need the same number of each atom. A cellulose chain in cotton can run past ten thousand glucose units.'),
            { svg: figP1, alt: q('Mạch tinh bột và mạch cellulose.', 'A starch chain and a cellulose chain.') }),
          mc('c12sc-p2', 'what-if',
            q('Nải chuối xanh nhỏ iodine thì xanh đậm. Để một tuần cho chín vàng rồi thử lại, màu gần như không hiện. Tinh bột đã đi đâu?', 'A green banana turns dark blue with iodine. A week later, ripe and yellow, it hardly colours. Where did the starch go?'),
            [
              [q('Bay ra theo mùi thơm của chuối', 'It left with the smell of the banana'), q('Phân tử khổng lồ có bay hơi được không?', 'Can a giant molecule evaporate?')],
              [q('Dồn hết ra vỏ thành màu vàng', 'It moved to the peel as yellow colour'), q('Tinh bột có màu vàng không?', 'Is starch yellow?')],
              [q('Bị enzyme cắt thành đường', 'Enzymes cut it into sugars'), q('Vì thế chuối chín ngọt và mềm hơn.', 'That is why ripe bananas are sweeter and softer.'), true],
              [q('Nối dài ra thành cellulose', 'It joined up into cellulose'), q('Chuối chín mềm đi hay dai thêm?', 'Does a banana get softer or tougher?')]
            ],
            q('Người cần giữ đường huyết ổn định nên chọn chuối vừa chín tới, và ăn vừa phải.', 'People who need steady blood sugar do better with a just-ripe banana, and in moderation.'),
            { svg: figP2, alt: q('Chuối xanh và chuối chín.', 'A green banana and a ripe one.') }),
          mc('c12sc-p3', 'explain',
            q('Khăn bông hút nước rất nhanh, nhưng giặt trăm lần vẫn không tan mất. Mạch cellulose có nhiều nhóm OH, sao nó không tan?', 'A cotton towel soaks up water fast, yet a hundred washes do not dissolve it. Cellulose has many OH groups, so why does it not dissolve?'),
            [
              [q('Vì xà phòng phủ lên khăn một lớp chống nước', 'Because soap leaves a waterproof film on it'), q('Có lớp chống nước thì khăn còn hút nước không?', 'With a waterproof film, would it still soak up water?')],
              [q('Vì các mạch níu nhau chặt, nước không tách nổi', 'Chains grip one another too tightly for water'), q('Nước chỉ len vào được giữa các sợi.', 'Water can just creep in between the fibres.'), true],
              [q('Vì nhóm OH của cellulose vốn không thích nước', 'Because OH in cellulose does not like water'), q('Nếu vậy thì khăn có thấm nước không?', 'If so, would the towel get wet?')],
              [q('Vì nước máy quá lạnh, nước sôi thì khăn tan', 'Because tap water is cold; boiling dissolves it'), q('Luộc khăn để khử trùng, khăn có tan không?', 'Boil a towel to sterilise it: does it dissolve?')]
            ],
            q('Áo polyester không có nhiều nhóm OH nên ít thấm mồ hôi, bù lại mau khô.', 'Polyester has few OH groups, so it takes up little sweat, but it dries fast.'),
            { svg: figP3, alt: q('Bông và những giọt nước.', 'Cotton and drops of water.') }),
          {
            id: 'c12sc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Thuỷ phân 81 kg tinh bột, mỗi mắt xích C₆H₁₀O₅ có M = 162, thành glucose (M = 180) với hiệu suất 75%. Được bao nhiêu kg glucose?', '81 kg of starch, each C₆H₁₀O₅ unit with M = 162, is hydrolysed to glucose (M = 180) at a 75% yield. How many kg of glucose form?'),
            figure: { svg: figP4, alt: q('Chén cơm và glucose.', 'A bowl of rice and glucose.') },
            answer: 67.5, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 90, feedback: q('Đó là khi phản ứng trọn vẹn. Hiệu suất đề cho là mấy?', 'That is for a full reaction. What yield is given?') },
              { value: 60.75, feedback: q('Mỗi mắt xích nhận thêm một H₂O, nên glucose nặng hơn mắt xích.', 'Each unit takes on one H₂O, so glucose is heavier than the unit.') }
            ],
            wrongFeedback: q('81 : 162 là bao nhiêu kmol mắt xích?', 'How many kmol of units is 81 : 162?'),
            hint: q('Nhân 180, rồi lấy 75%.', 'Times 180, then take 75%.'),
            explain: q('81 : 162 = 0,5 kmol. 0,5 × 180 = 90 kg. Lấy 75% được 67,5 kg.', '81 : 162 = 0.5 kmol. 0.5 × 180 = 90 kg. Taking 75% gives 67.5 kg.')
          },
          {
            id: 'c12sc-p5', type: 'order', kind: 'predict',
            prompt: q('Từ nắng trên ruộng tới sức chạy của con. Xếp chặng đường của tinh bột.', 'From sunshine on a rice field to your legs running. Put the journey of starch in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lá lúa dùng nắng ghép CO₂ và nước thành đường', 'Rice leaves use sunlight to turn CO₂ and water into sugar') },
              { text: q('Cây nối đường lại, cất trong hạt', 'The plant links the sugar and stores it in grains') },
              { text: q('Miệng và ruột non cắt hạt cơm thành glucose', 'Mouth and gut cut the rice into glucose') },
              { text: q('Cơ bắp dùng glucose để co lại', 'Muscles use the glucose to contract') }
            ],
            wrongFeedback: q('Cây cất năng lượng ở đâu cho hạt nảy mầm?', 'Where does the plant store energy for its seed?'),
            hint: q('Lá, hạt, bụng, cơ.', 'Leaf, grain, gut, muscle.'),
            explain: q('Cuối cùng glucose trở lại thành CO₂ và nước, rồi cây lại dùng tiếp.', 'In the end glucose turns back into CO₂ and water, and plants use them again.')
          },
          mc('c12sc-p6', 'compute',
            q('Một mạch cellulose trong sợi bông có khối lượng phân tử 1 620 000. Mỗi mắt xích nặng 162. Mạch ấy có bao nhiêu mắt xích?', 'A cellulose chain in cotton has a molecular mass of 1 620 000. Each unit weighs 162. How many units are in the chain?'),
            [
              [q('10 000', '10 000'), q('Chừng ấy vòng glucose nối thành một sợi.', 'That many glucose rings make up one thread.'), true],
              [q('1 000', '1 000'), q('Con đếm lại số chữ số 0 nhé.', 'Count the zeros again.')],
              [q('9 000', '9 000'), q('Con chia cho 180. Khi nối nhau, mỗi glucose mất gì?', 'You divided by 180. What does each glucose lose on joining?')],
              [q('100 000', '100 000'), q('Nhân ngược lại với 162 xem có ra đề bài không.', 'Multiply back by 162. Do you get the given mass?')]
            ],
            q('1 620 000 : 162 = 10 000. Mỗi mắt xích dài khoảng nửa nanomet, nên cả mạch dài chừng 5 micromet.', '1 620 000 : 162 = 10 000. Each unit is about half a nanometre long, so the chain is some 5 micrometres.'),
            { svg: figP6, alt: q('Mạch cellulose và số 162.', 'A cellulose chain and the number 162.') })
        ]
      },
      apply: {
        intro: q('Nồi cơm để quên, dây điện thoại, và dĩa rau bị bỏ lại.', 'A forgotten pot of rice, a phone cord, and greens left on the plate.'),
        questions: [
          mc('c12sc-a1', 'real-world',
            q('Nồi cơm nấu từ trưa, để trên bàn ngoài trời nóng tới tối, chưa thấy mùi thiu. Mai định rang ăn. Nên làm sao?', 'Rice cooked at noon sat on the table in hot weather until night. It does not smell off yet. You plan to fry it tomorrow. What is best?'),
            [
              [q('Bỏ đi, lần sau để nguội rồi cất tủ lạnh sớm', 'Throw it out; next time chill it soon after cooking'), q('Vi khuẩn có thể đã sinh chất độc mà chưa có mùi.', 'Germs may have made toxins with no smell yet.'), true],
              [q('Rang thật nóng, vì lửa lớn diệt hết chất độc', 'Fry it very hot, as fierce heat destroys toxins'), q('Chất độc của loại vi khuẩn này có chịu được nóng không?', 'Can this germ’s toxin stand up to heat?')],
              [q('Vo lại bằng nước sạch cho trôi hết vi khuẩn', 'Rinse it in clean water to wash the germs off'), q('Chất độc đã ngấm vào hạt cơm thì rửa có ra không?', 'Will rinsing remove a toxin soaked into the grains?')],
              [q('Cất ngay vào tủ lạnh, vì lạnh giết vi khuẩn', 'Chill it right now, as cold kills germs'), q('Tủ lạnh giết vi khuẩn, hay chỉ làm chúng chậm lại?', 'Does a fridge kill germs or just slow them?')]
            ],
            q('Vi khuẩn Bacillus cereus thích cơm nguội. Cơm thừa nên cất tủ lạnh trong vòng 1 tới 2 giờ, ăn trong một ngày.', 'The germ Bacillus cereus loves leftover rice. Chill leftovers within 1 to 2 hours and eat them within a day.'),
            { svg: figA1, alt: q('Chén cơm và tủ lạnh.', 'A bowl of rice and a fridge.') }),
          mc('c12sc-a2', 'connect',
            q('Dây điện thoại bàn xoắn lò xo thì mềm và kéo giãn được. Cùng loại dây ấy căng thẳng, bó nhiều sợi song song thì cứng và chắc. Giống ý nào trong bài?', 'A coiled phone cord is soft and stretchy. The same wire pulled straight, with many strands side by side, is stiff and strong. Which idea here is like that?'),
            [
              [q('Iodine làm tinh bột hoá xanh', 'Iodine turns starch blue'), q('Ví dụ có gì đổi màu không?', 'Does anything change colour?')],
              [q('Enzyme cắt mạch thành đường', 'Enzymes cut chains to sugar'), q('Trong ví dụ dây có bị cắt không?', 'Is the wire being cut?')],
              [q('Cây nối đường để dành', 'Plants link sugar to store it'), q('Ví dụ có nói về cất trữ không?', 'Is anything being stored?')],
              [q('Cùng mắt xích, khác cách xếp', 'Same units, laid out differently'), q('Vật liệu giống nhau, hình dạng quyết định tính chất.', 'With one material, shape decides how it behaves.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: kéo thẳng dây là được, còn tinh bột kéo thẳng ra cũng không thành cellulose, vì kiểu nối khác nhau.', 'The picture breaks at one point: a cord can be pulled straight, but starch pulled straight is no cellulose, as the links differ.'),
            { svg: figA2, alt: q('Dây xoắn, dây thẳng và bó dây.', 'A coiled cord, a straight cord and a bundle.') }),
          {
            id: 'c12sc-a3', type: 'open', kind: 'explain',
            prompt: q('Em con gắp hết rau ra: “Người không tiêu hoá được cellulose, ăn rau làm gì cho mệt?” Con nói gì với em?', 'Your sibling pushes the vegetables aside: “People cannot digest cellulose, so why bother with greens?” What do you say?'),
            figure: { svg: figA3, alt: q('Rau xanh và chén cơm.', 'Greens and a bowl of rice.') },
            points: [
              q('Đúng là cellulose không cho mình năng lượng.', 'It is true that cellulose gives us no energy.'),
              q('Chất xơ giúp ruột co bóp, đỡ táo bón và nuôi vi khuẩn có lợi.', 'Fibre keeps the gut moving and feeds good germs.'),
              q('Rau còn cho vitamin và làm đường vào máu chậm hơn.', 'Greens also give vitamins and slow sugar entering the blood.')
            ],
            model: q('Em nói đúng một ý: cellulose không cho năng lượng. Nhưng chất xơ như cây chổi, giúp ruột đẩy thức ăn đi nên đỡ táo bón, lại nuôi vi khuẩn có lợi. Rau còn cho vitamin và làm đường vào máu từ từ. Em ăn thử một nửa chén rau trước, rồi ăn cơm nhé.', 'You have one thing right: cellulose gives no energy. But fibre is like a broom that helps the gut push food along, so there is less constipation, and it feeds good germs. Greens also give vitamins and let sugar in slowly. Try half a bowl of greens first, then your rice.'),
            explain: q('“Không tiêu hoá được” khác với “không có ích”.', '“Cannot be digested” is not the same as “no use”.')
          }
        ],
        mission: q('Xé một miếng giấy vụn, nhìn mép rách dưới kính lúp hoặc camera phóng to. Con thấy những sợi nhỏ không? Đó là những bó mạch cellulose.', 'Tear a scrap of paper and look at the torn edge through a magnifier or phone zoom. Can you see tiny fibres? They are bundles of cellulose chains.')
      },
      review: {
        cards: [
          { id: 'c12sc-r1', front: q('Mắt xích của tinh bột và cellulose là gì?', 'What is the unit of starch and cellulose?'), back: q('Gốc glucose, C₆H₁₀O₅.', 'A glucose unit, C₆H₁₀O₅.') },
          { id: 'c12sc-r2', front: q('Hai loại mạch trong tinh bột?', 'Which two chains are in starch?'), back: q('Amylose xoắn và amylopectin phân nhánh.', 'Coiled amylose and branched amylopectin.') },
          { id: 'c12sc-r3', front: q('Mạch cellulose có hình dạng gì?', 'What shape is a cellulose chain?'), back: q('Thẳng, không nhánh, xếp sát nhau.', 'Straight, with no branches, packed close.') },
          { id: 'c12sc-r4', front: q('Nhận ra tinh bột bằng gì?', 'What reveals starch?'), back: q('Iodine, cho màu xanh tím.', 'Iodine, which turns blue-black.') },
          { id: 'c12sc-r5', front: q('Vì sao người không tiêu hoá được cellulose?', 'Why can people not digest cellulose?'), back: q('Thiếu enzyme cắt kiểu nối beta.', 'We lack an enzyme for beta links.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
