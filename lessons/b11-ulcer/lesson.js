/* Lesson: b11-ulcer — Loét dạ dày và vi khuẩn HP (Sinh học 11, tiêu hoá). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-ulcer/lining'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }
  function stomach(x, c) { return '<path d="M' + (x - 6) + ',34 V48 Q' + (x + 30) + ',38 ' + (x + 28) + ',66 Q' + (x + 24) + ',94 ' + (x - 6) + ',90 Q' + (x - 24) + ',88 ' + (x - 26) + ',76 H' + (x - 14) + ' Q' + (x - 6) + ',78 ' + (x - 8) + ',64 L' + (x - 16) + ',34 Z" fill="' + (c || '#fda4af') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function glass(x, c) { return '<path d="M' + (x - 17) + ',38 H' + (x + 17) + ' L' + (x + 13) + ',94 H' + (x - 13) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x - 13) + ',54 H' + (x + 13) + ' L' + (x + 10) + ',90 H' + (x - 10) + ' Z" fill="' + c + '"/>'; }
  function wall(hole) { return '<rect x="56" y="36" width="96" height="22" fill="#bef264"/><rect x="56" y="58" width="' + (hole ? 34 : 96) + '" height="14" fill="#7dd3fc"/>' + (hole ? '<rect x="118" y="58" width="34" height="14" fill="#7dd3fc"/><rect x="90" y="58" width="28" height="14" fill="#bef264"/>' : '') + '<rect x="56" y="72" width="96" height="22" fill="#fda4af"/>' + (hole ? '<path d="M90,72 H118 L104,86 Z" fill="#bef264"/>' : ''); }
  function worm(x, y) { return path('M' + x + ',' + y + ' Q' + (x + 5) + ',' + (y - 9) + ' ' + (x + 10) + ',' + y + ' Q' + (x + 15) + ',' + (y + 9) + ' ' + (x + 20) + ',' + y + ' Q' + (x + 25) + ',' + (y - 9) + ' ' + (x + 30) + ',' + y, '#7c3aed', 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(person(72, '#fff') + sep(98) + glass(126, '#d9f99d') + sep(156) + big(276, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figAcid = centred(stomach(84), 115);
  var figCoat = centred(wall(false), 96);
  var figNew = centred(rect(56, 50, 26, 28, '#fda4af', 4) + rect(84, 50, 26, 28, '#fda4af', 4) + rect(112, 50, 26, 28, '#fecdd3', 4) + path('M125,44 V34 M118,40 L125,33 L132,40', GN, 4), 103);

  /* learning part 2 */
  var figHide = centred(wall(false) + worm(90, 65), 96);
  var figShield = centred(ball(86, 64, 28, '#e0f2fe') + worm(71, 64), 114);
  var figHole = centred(wall(true), 96);

  /* learning part 3 */
  var figPills = centred(ball(68, 64, 11, '#fff') + ball(96, 64, 11, '#fca5a5') + ball(124, 64, 11, '#93c5fd'), 104);
  var figHands = centred(rect(60, 58, 40, 24, '#fdba74', 9) + path('M66,36 V48 M80,36 V48 M94,36 V48', BL, 4), 120);

  /* questions */
  var figC1 = card(ball(76, 64, 15, '#fff') + sep(108) + big(254, 84, '?', RED, 54), 126);
  var figC2 = card(ball(74, 64, 20, '#fed7aa') + path('M100,58 H118 M100,70 H118', GY, 4) + rect(126, 44, 26, 40, '#e0f2fe', 9) + sep(170) + big(284, 84, '?', RED, 54), 126);
  var figP1 = card(rect(56, 38, 54, 52, '#fff', 4) + rect(56, 38, 54, 12, '#ef4444', 4) + path('M64,66 L68,70 L76,61 M84,62 L98,76 M98,62 L84,76', INK, 3) + sep(126) + big(262, 84, '?', RED, 54), 126);
  var figP2 = card(stomach(84, '#e2e8f0') + sep(130) + big(266, 84, '?', RED, 54), 126);
  var figP3 = card(person(72, '#fcd34d') + sep(98) + big(248, 84, '?', RED, 54), 126);
  var figP4 = card(person(66, '#93c5fd') + person(94, '#93c5fd') + person(122, '#93c5fd') + sep(150) + big(274, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(58, 40, 56, 48, '#e2e8f0', 4) + ball(74, 54, 6, '#fff') + ball(98, 54, 6, '#fff') + ball(74, 75, 6, '#fff') + ball(98, 75, 6, '#fff') + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figA1 = card(person(72, '#d8b4fe') + path('M90,64 L100,58 M92,74 H104', RD, 4) + sep(120) + big(260, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M56,46 H68 V80 H92 L104,94 L116,80 H132 V46 H144 V94 H56 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figA3 = card(ball(80, 60, 20, '#fed7aa') + path('M104,80 L122,70', GY, 6) + ball(126, 66, 7, '#fff') + sep(148) + big(272, 84, '?', RED, 54), 126);
  var figSummary = centred(wall(false) + sep(168) + worm(184, 64), 64);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-ulcer',
    version: 1,
    minutes: 45,
    summary: q('Dạ dày có lớp nhầy che khỏi acid của chính nó. Vi khuẩn HP và thuốc giảm đau làm hỏng lớp che, acid khoét thành loét.', 'Mucus shields the stomach from its own acid. H. pylori and painkillers spoil the shield, and acid digs an ulcer.'),
    terms: [q('loét dạ dày', 'stomach ulcer'), q('chất nhầy', 'mucus'), q('vi khuẩn HP', 'H. pylori'), q('kháng thuốc', 'resistance')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'TCI Hospital', verified: '2026-12-27', title: q('Vi khuẩn HP dạ dày là gì?', 'What is H. pylori? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=YYaPKz2nDVE' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Nguyên nhân bất ngờ của loét dạ dày (tiếng Anh)', 'The surprising cause of stomach ulcers'), url: 'https://www.youtube.com/watch?v=V_U6czbDHLE' }
    ],
    steps: {
      hook: {
        scenario: q('Nhiều chục năm, ai loét dạ dày cũng được bảo: tại lo nghĩ, tại ăn cay. Chữa rồi lại đau. Một bác sĩ người Úc không tin, bèn tự uống một cốc nước để chứng minh.', 'For decades people with ulcers were told: it is worry, it is spicy food. The pain kept coming back. One Australian doctor disagreed, so he drank a glass of something to prove it.'),
        prompt: q('Trong cốc ấy có gì?', 'What was in the glass?'),
        figure: { svg: figHook, alt: q('Bác sĩ và một cốc nước.', 'A doctor and a glass.') },
        options: [
          { text: q('Nước ớt thật cay', 'Very hot chilli water') },
          { text: q('Acid mạnh', 'Strong acid') },
          { text: q('Vi khuẩn nuôi từ dạ dày người bệnh', 'Bacteria grown from a patient’s stomach') }
        ],
        answer: 2,
        reveal: q('Bác sĩ ấy là Barry Marshall. Uống xong, dạ dày ông bị viêm thật. Trước đó người ta tin không vi khuẩn nào sống nổi trong acid. Ông cùng Robin Warren nhận giải Nobel năm 2005. Con đừng bao giờ tự thử kiểu này: ông là bác sĩ, và vẫn rất liều.', 'He was Barry Marshall. His stomach did become inflamed. Until then people believed no bacteria could live in acid. He and Robin Warren won the Nobel Prize in 2005. Never try such a thing yourself: he was a doctor, and it was still a great risk.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-ulcer/lining',
        tasks: [
          { id: 'b11hp-t1', auto: true, text: q('Mở Có làm dễ loét hơn không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does it raise the risk. Get 4 cases right on the first guess.') },
          { id: 'b11hp-t2', auto: true, text: q('Mở Nên đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where to go. Get 4 cases right on the first guess.') },
          { id: 'b11hp-t3', auto: false, text: q('Hỏi hai người lớn: “Vì sao người ta bị loét dạ dày?” Ghi lại câu trả lời, để học xong thì so. Kể rồi đánh dấu.', 'Ask two adults: “Why do people get stomach ulcers?” Write down the answers to compare after the lesson. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Sao dạ dày không tự tiêu hoá mình?', 'Why does the stomach not digest itself?'), items: [
              { svg: figAcid, alt: q('Hình dạ dày.', 'A stomach.'), text: q('Dạ dày tiết **acid mạnh** và enzyme **cắt đạm**. Miếng thịt vào đó thì tan nát.', 'The stomach releases **strong acid** and an enzyme that **cuts protein**. A piece of meat falls apart in there.') },
              { svg: figCoat, alt: q('Acid ở trên, lớp nhầy xanh ở giữa, thành dạ dày ở dưới.', 'Acid on top, blue mucus between, the wall below.'), text: q('Thành dạ dày cũng là thịt, nhưng có **lớp nhầy** hơi kiềm che kín, **ngăn acid** lại.', 'The wall is meat too, but a slightly alkaline layer of **mucus** covers it and **holds off the acid**.') },
              { svg: figNew, alt: q('Ba tế bào, một cái mới mọc lên.', 'Three cells, one newly grown.'), text: q('Tế bào mặt trong **thay mới sau vài ngày**, nên xước nhẹ thì tự liền.', 'The inner cells are **replaced within days**, so small scratches mend themselves.') }
          ] },
          { type: 'check', question: mc('b11hp-c1', 'predict',
            q('Ibuprofen làm dạ dày tiết ít chất nhầy đi. Uống nhiều ngày liền lúc bụng đói thì sao?', 'Ibuprofen makes the stomach release less mucus. What if you take it for many days on an empty stomach?'),
            [
              [q('Dạ dày quen dần rồi khoẻ hơn', 'The stomach gets used to it and grows stronger'), q('Mất bớt áo mưa thì có đỡ ướt không?', 'With less of a raincoat, do you stay drier?')],
              [q('Lớp che mỏng đi, acid ăn vào thành dạ dày', 'The cover thins and acid eats into the wall'), q('Nhóm thuốc này là một trong hai nguyên nhân gây loét hay gặp nhất.', 'This group of medicines is one of the two commonest causes of ulcers.'), true],
              [q('Thuốc tan ngay trong acid nên không đụng gì tới dạ dày cả', 'The tablet dissolves in acid at once and so never touches the stomach at all'), q('Thuốc vào máu rồi có quay lại dạ dày được không?', 'Once in the blood, can it come back to the stomach?')],
              [q('Acid sẽ hết sạch', 'The acid would run out'), q('Thuốc này nhắm vào acid hay vào lớp nhầy?', 'Does it act on acid or on mucus?')]
            ],
            q('Cần thì uống sau khi ăn, liều nhỏ nhất, ít ngày nhất. Đau kéo dài thì đi khám, đừng uống hoài.', 'If needed, take it after food, the smallest dose, for the fewest days. If pain goes on, see a doctor and do not keep taking it.'),
            { svg: figC1, alt: q('Một viên thuốc.', 'A tablet.') }) },
          { type: 'chain', title: q('Vi khuẩn sống trong biển acid', 'Living in a sea of acid'), items: [
              { svg: figHide, alt: q('Con vi khuẩn xoắn nằm trong lớp nhầy.', 'A spiral bacterium inside the mucus.'), text: q('**HP** có hình xoắn, bơi **chui vào lớp nhầy**, nơi acid ít hơn hẳn.', '**H. pylori** is spiral. It swims **into the mucus**, where there is far less acid.') },
              { svg: figShield, alt: q('Vi khuẩn có đám mây bao quanh.', 'A bacterium inside a small cloud.'), text: q('Nó có enzyme cắt **urea** thành **ammonia**, chất kiềm. Đám mây ấy **trung hoà acid** quanh nó.', 'Its enzyme splits **urea** to make **ammonia**, an alkali. That cloud **neutralises the acid** around it.') },
              { svg: figHole, alt: q('Lớp nhầy bị thủng, acid ăn xuống thành.', 'A gap in the mucus, acid eating the wall.'), text: q('Viêm lâu ngày, **lớp che hỏng**, acid **khoét thành loét**. Nhưng **phần lớn** người mang HP không bị loét.', 'After long inflammation the **cover fails** and acid **digs an ulcer**. Yet **most** carriers never get one.') }
          ] },
          { type: 'check', question: mc('b11hp-c2', 'explain',
            q('Người bệnh uống chút urea có đánh dấu, lát sau thổi hơi vào túi. Sao hơi thở lại cho biết trong bụng có vi khuẩn này?', 'A patient swallows a little tagged urea and later blows into a bag. How can breath show that these bacteria are in the stomach?'),
            [
              [q('Vì vi khuẩn theo hơi bay lên miệng', 'Because bacteria float up into the mouth with the air'), q('Chúng sống trong lớp nhầy hay bay lơ lửng?', 'Do they live in mucus, or float about?')],
              [q('Vì người có vi khuẩn thở mạnh hơn', 'Because people with it breathe harder'), q('Người ta đo sức thổi hay đo chất trong hơi?', 'Is it the force that is measured, or what is in the breath?')],
              [q('Vì enzyme của nó cắt urea, sinh ra CO₂ có đánh dấu, vào máu rồi ra theo hơi thở', 'Because its enzyme splits urea, making tagged CO₂ that enters the blood and leaves in the breath'), q('Không có vi khuẩn thì urea đánh dấu còn nguyên.', 'Without the bacteria the tagged urea stays whole.'), true],
              [q('Vì urea có mùi nên ngửi là biết', 'Because urea smells, so a sniff will tell'), q('Vậy người ta cần đánh dấu để làm gì?', 'Then why tag it?')]
            ],
            q('Cách này không phải nuốt ống soi. Trước khi thổi phải ngừng kháng sinh và thuốc giảm acid theo lời bác sĩ, kẻo kết quả sai.', 'This needs no tube down the throat. Antibiotics and acid reducers must be stopped beforehand as the doctor says, or the result may be wrong.'),
            { svg: figC2, alt: q('Người thổi hơi vào túi.', 'Someone blowing into a bag.') }) },
          { type: 'chain', title: q('Chữa và phòng', 'Cure and prevention'), items: [
              { svg: figPills, alt: q('Ba viên thuốc khác màu.', 'Three tablets of different colours.'), text: q('Chữa bằng **vài loại kháng sinh cùng lúc** với **thuốc giảm acid**, uống **đủ ngày**, theo đơn.', 'It is treated with **several antibiotics at once** plus an **acid reducer**, for the **full course**, on prescription.') },
              { svg: figHands, alt: q('Rửa tay dưới vòi nước.', 'Hands under running water.'), text: q('HP lây qua **nước bọt, chất nôn, phân, nước bẩn**, hay lây trong nhà. **Rửa tay**, dùng muỗng riêng.', 'It spreads by **saliva, vomit, stool, dirty water**, often at home. **Wash hands** and use a serving spoon.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta nói tới hai nguyên nhân chính. Lo âu không tự khoét ra loét, nhưng có thể làm người đang loét thấy đau hơn.', 'We named the two main causes. Worry does not dig an ulcer by itself, but it can make one feel worse.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lớp che đang dày lên hay mỏng đi, và vì ai?', 'Ask: is the cover thickening or thinning, and who did it?') },
        keyPoints: [
          { svg: figCoat, alt: q('Lớp nhầy che thành dạ dày.', 'Mucus covering the wall.'), text: q('Chất nhầy che dạ dày khỏi acid của nó.', 'Mucus shields the stomach from its own acid.') },
          { svg: figHole, alt: q('Lớp nhầy bị thủng.', 'A gap in the mucus.'), text: q('HP và thuốc giảm đau làm hỏng lớp che.', 'H. pylori and painkillers spoil the cover.') },
          { svg: figPills, alt: q('Ba viên thuốc.', 'Three tablets.'), text: q('Uống thuốc đủ ngày rồi kiểm tra lại.', 'Finish the course, then test again.') }
        ],
        links: [
          { lesson: 'b11-digestion', note: q('Con đã biết dạ dày là đoạn acid của ống tiêu hoá. Bài này hỏi vì sao đoạn ấy chịu được acid, và lúc nào thì không.', 'You know the stomach is the acid stretch of the gut. This lesson asks how it stands that acid, and when it fails.') }
        ]
      },
      practice: {
        questions: [
          mc('b11hp-p1', 'find-error',
            q('Bạn con kể: “Ba tớ uống kháng sinh ba ngày là hết đau, nên ngừng luôn cho đỡ hại người.” Nhầm ở đâu?', 'Your friend says: “Dad’s pain went after three days of antibiotics, so he stopped, to spare his body.” Where is the slip?'),
            [
              [q('Kháng sinh thì phải uống suốt đời, ngừng ngày nào là đau lại ngày ấy', 'Antibiotics have to be taken for life, or the pain is back the very same day'), q('Đơn thuốc có ghi số ngày không?', 'Does the prescription give a number of days?')],
              [q('Đau dạ dày thì không bao giờ cần tới kháng sinh cả', 'A stomach ulcer never calls for antibiotics at all'), q('Nếu vi khuẩn gây ra thì thuốc nào diệt được nó?', 'If bacteria cause it, what kills them?')],
              [q('Ba ngày là quá nhiều, một ngày thôi là đủ rồi', 'Three days is too many; one is quite enough'), q('Uống ít hơn thì vi khuẩn chết nhiều hơn à?', 'Do more bacteria die with less medicine?')],
              [q('Hết đau chưa phải hết vi khuẩn, con sót lại dễ lờn thuốc', 'No pain does not mean no bacteria, and survivors may resist'), q('Những con lì nhất sống sót rồi sinh sôi.', 'The toughest survive and multiply.'), true]
            ],
            q('Ở Việt Nam, vi khuẩn này đã kháng nhiều loại kháng sinh quen dùng. Vì vậy phải uống đủ ngày, rồi kiểm tra lại xem sạch chưa.', 'In Viet Nam it already resists several common antibiotics. So finish the course, then be tested again to see that it is gone.'),
            { svg: figP1, alt: q('Tờ lịch có dấu đúng và dấu gạch.', 'A calendar with a tick and a cross.') }),
          mc('b11hp-p2', 'what-if',
            q('Nếu dạ dày không tiết acid nữa thì sao?', 'What if the stomach no longer made any acid?'),
            [
              [q('Khoẻ hẳn, vì acid chỉ gây hại', 'Perfect health, as acid does nothing but harm'), q('Cơ thể tốn năng lượng làm ra acid để làm gì?', 'Why would the body spend energy making it?')],
              [q('Không ăn được nữa', 'You could no longer eat'), q('Miệng và ruột non có còn làm việc không?', 'Do the mouth and small intestine still work?')],
              [q('Vi khuẩn trong thức ăn dễ lọt xuống ruột, thịt cũng khó tiêu hơn', 'Germs in food slip through to the gut more easily, and meat is harder to digest'), q('Acid vừa là người gác cổng, vừa giúp enzyme cắt đạm.', 'Acid is a gatekeeper and helps the enzyme that cuts protein.'), true],
              [q('Dạ dày sẽ tự tan ra', 'The stomach would dissolve'), q('Thứ gì mới có thể làm hại thành dạ dày?', 'What is it that can harm the wall?')]
            ],
            q('Vì vậy thuốc giảm acid chỉ nên dùng theo đơn, có ngày bắt đầu và ngày kết thúc.', 'That is why acid reducers should follow a prescription, with a start date and an end date.'),
            { svg: figP2, alt: q('Dạ dày màu xám.', 'A grey stomach.') }),
          mc('b11hp-p3', 'explain',
            q('Trẻ mang vi khuẩn này mà khoẻ mạnh thì bác sĩ thường chưa cho kháng sinh ngay. Vì sao?', 'A child who carries these bacteria but is well is often not given antibiotics straight away. Why?'),
            [
              [q('Vì bác sĩ cho rằng dạ dày trẻ em chưa có acid, nên có vi khuẩn cũng không sao hết', 'Because doctors think a child’s stomach has no acid yet, so the bacteria can do no harm there at all'), q('Em bé ọc sữa ra có mùi chua không?', 'Does a baby’s spit-up smell sour?')],
              [q('Vì đa số không bị loét, mà thuốc có tác dụng phụ và dễ sinh kháng thuốc', 'Because most never get an ulcer, while the drugs have side effects and breed resistance'), q('Bác sĩ cân cái lợi với cái hại rồi mới quyết.', 'Doctors weigh the good against the harm.'), true],
              [q('Vì vi khuẩn này có ích cho mọi trẻ em', 'Because the bacteria are good for all children'), q('Có ai bị loét vì nó không?', 'Does anyone get ulcers from it?')],
              [q('Vì thuốc quá đắt', 'Because the drugs cost too much'), q('Nếu thuốc miễn phí thì ai cũng nên uống à?', 'If they were free, should all take them?')]
            ],
            q('Trẻ hay đau bụng, nôn, thiếu máu hoặc sụt cân thì khác: phải khám kĩ, và bác sĩ nhi quyết định.', 'A child with frequent pain, vomiting, anaemia or weight loss is another matter: it needs a full check, and a children’s doctor decides.'),
            { svg: figP3, alt: q('Một em nhỏ.', 'A small child.') }),
          {
            id: 'b11hp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử 240 người mang vi khuẩn này, 15% bị loét. Bao nhiêu người không bị?', 'Suppose 240 people carry these bacteria and 15% get an ulcer. How many do not?'),
            figure: { svg: figP4, alt: q('Nhiều người đứng cạnh nhau.', 'Several people side by side.') },
            answer: 204, tolerance: 0, unit: q('người', 'people'),
            commonErrors: [
              { value: 36, feedback: q('Đó là số người bị loét. Đề hỏi ngược lại.', 'That is how many do get one. The question is the reverse.') },
              { value: 225, feedback: q('Con trừ 15 người. 15% của 240 là bao nhiêu?', 'You took away 15 people. What is 15% of 240?') }
            ],
            wrongFeedback: q('Tìm phần trăm người không bị trước.', 'First find the percentage who do not.'),
            hint: q('100% − 15% = 85%.', '100% − 15% = 85%.'),
            explain: q('240 × 0,85 = 204 người. Phần đông mang vi khuẩn cả đời mà không hay biết.', '240 × 0.85 = 204 people. Most carry it for life and never know.')
          },
          {
            id: 'b11hp-p5', type: 'order', kind: 'predict',
            prompt: q('Làm sao chứng minh một vi khuẩn gây bệnh? Xếp thứ tự.', 'How do you prove that a bacterium causes a disease? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lấy mẫu từ người bệnh', 'Take a sample from a patient') },
              { text: q('Nuôi riêng được vi khuẩn từ mẫu ấy', 'Grow the bacterium by itself from it') },
              { text: q('Đưa nó vào một cơ thể đang khoẻ', 'Put it into a healthy body') },
              { text: q('Cơ thể ấy phát bệnh, và tìm lại được đúng nó', 'That body falls ill, and the same one is found again') }
            ],
            wrongFeedback: q('Phải có vi khuẩn riêng ra rồi mới thử được.', 'You need it on its own before you can test it.'),
            hint: q('Lấy, nuôi, đưa vào, tìm lại.', 'Take, grow, give, find again.'),
            explain: q('Ngày nay không ai được đem người khoẻ ra thử tuỳ tiện. Mỗi thử nghiệm phải có hội đồng đạo đức duyệt và người tham gia tự nguyện.', 'Today nobody may simply try it on a healthy person. An ethics board must approve each trial, and those who take part must agree freely.')
          },
          mc('b11hp-p6', 'compute',
            q('Đơn thuốc ghi: mỗi ngày 2 lần, mỗi lần 3 viên, trong 14 ngày. Tất cả bao nhiêu viên?', 'A prescription says: 2 times a day, 3 tablets each time, for 14 days. How many tablets in all?'),
            [
              [q('84 viên', '84 tablets'), q('2 × 3 = 6 viên mỗi ngày, 6 × 14 = 84.', '2 × 3 = 6 a day, 6 × 14 = 84.'), true],
              [q('42 viên', '42 tablets'), q('Con tính một lần mỗi ngày. Đơn ghi mấy lần?', 'You counted once a day. How many times does it say?')],
              [q('28 viên', '28 tablets'), q('Đó là số lần uống. Mỗi lần mấy viên?', 'That is how many times. How many tablets each time?')],
              [q('19 viên', '19 tablets'), q('Con cộng ba số lại. Có hợp lí không?', 'You added the three numbers. Does that make sense?')]
            ],
            q('Nhiều thuốc như vậy nên dễ quên. Chia sẵn vào hộp theo ngày, và đánh dấu lên lịch mỗi lần uống xong.', 'So many are easy to forget. Sort them into a box by day and tick a calendar after each dose.'),
            { svg: figP6, alt: q('Vỉ thuốc.', 'A pack of tablets.') })
        ]
      },
      apply: {
        intro: q('Cô hàng xóm bị choáng, con mương bong xi măng, và chén cơm mớm.', 'A dizzy neighbour, a broken ditch, and a baby’s rice.'),
        questions: [
          mc('b11hp-a1', 'real-world',
            q('Cô hàng xóm hay đau trên rốn, tự mua thuốc giảm đau uống. Hôm nay cô đi ngoài phân đen như nhựa đường, đứng lên thì choáng. Con khuyên gì?', 'A neighbour often has pain above the navel and buys painkillers. Today her stool is black as tar and she is dizzy on standing. What do you say?'),
            [
              [q('Đi cấp cứu ngay, gọi 115 nếu cô xỉu', 'Go to emergency now, and call 115 if she faints'), q('Phân đen như vậy có thể là máu từ dạ dày.', 'Stool like that may be blood from the stomach.'), true],
              [q('Uống thêm một viên giảm đau cho qua cơn đã', 'Take one more painkiller first and see if she gets over it'), q('Thuốc ấy làm lớp nhầy dày lên hay mỏng đi?', 'Do those thicken the mucus or thin it?')],
              [q('Uống sữa rồi ngủ một giấc', 'Have some milk and sleep it off'), q('Sữa có cầm được máu không?', 'Can milk stop bleeding?')],
              [q('Mai rảnh thì đi khám', 'See a doctor tomorrow if she is free'), q('Choáng khi đứng lên nghĩa là mất gì?', 'Dizzy on standing: what is she losing?')]
            ],
            q('Trong lúc chờ: cho cô nằm nghỉ, không ăn uống gì. Mang theo vỏ các thuốc đã uống. Uống viên sắt cũng làm phân đen, nhưng không gây choáng.', 'While waiting: let her lie down, with no food or drink. Bring the packs of what she took. Iron tablets blacken stool too, but do not make you dizzy.'),
            { svg: figA1, alt: q('Người ôm bụng.', 'A person with belly pain.') }),
          mc('b11hp-a2', 'connect',
            q('Con mương lát xi măng bị bong một mảng. Nước chảy qua khoét đất chỗ ấy thành hố, còn chỗ xi măng nguyên thì không sao. Giống điều gì trong bài?', 'A ditch lined with cement loses one patch. Water digs a pit there, while the sound cement is untouched. What in the lesson is this like?'),
            [
              [q('Bụng sôi lúc đói', 'A belly rumbling with hunger'), q('Lúc bụng sôi thì có lớp nào bị mất không?', 'Is any layer lost when the belly rumbles?')],
              [q('Thổi hơi vào túi để tìm vi khuẩn', 'Blowing into a bag to look for bacteria'), q('Đó là cách tìm. Ở đây chuyện gì đang hỏng?', 'That is a way to look. What is failing here?')],
              [q('Kháng sinh diệt vi khuẩn', 'Antibiotics killing bacteria'), q('Thuốc làm hỏng hay làm lành?', 'Does the medicine harm or heal?')],
              [q('Acid khoét chỗ mất chất nhầy', 'Acid digging where mucus is gone'), q('Lớp che còn thì nước hay acid đều vô hại.', 'While the cover holds, water or acid does no harm.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: mương không tự vá được. Dạ dày thay lớp tế bào mặt trong liên tục, nên hết nguyên nhân là lành.', 'The picture breaks at one point: a ditch cannot mend itself. The stomach keeps replacing its inner cells, so once the cause is gone it heals.'),
            { svg: figA2, alt: q('Con mương có một hố.', 'A ditch with a pit.') }),
          {
            id: 'b11hp-a3', type: 'open', kind: 'explain',
            prompt: q('Bà hay nhai cơm rồi mớm cho em: “Hồi xưa bà nuôi mẹ con vậy, có sao đâu.” Con nói sao cho bà không buồn?', 'Grandma chews rice and feeds it to the baby: “I raised your mother this way and she is fine.” How do you say it without hurting her?'),
            figure: { svg: figA3, alt: q('Bà đút cơm cho em.', 'Grandma feeding a baby.') },
            points: [
              q('Cảm ơn bà đã thương và chăm em.', 'Thank her for her love and care.'),
              q('Vi khuẩn dạ dày lây qua nước bọt.', 'Stomach bacteria spread through saliva.'),
              q('Đề nghị cách khác: tán nhuyễn bằng muỗng.', 'Offer another way: mash it with a spoon.')
            ],
            model: q('Bà ơi, em thích bà đút nhất nhà luôn. Mà cô con nói có loại vi khuẩn đau dạ dày lây qua nước bọt, người lớn mang mà không biết. Hồi xưa chưa ai biết chuyện này. Để con tán cơm thật nhuyễn bằng muỗng, rồi bà đút cho em, được không bà?', 'Grandma, the baby loves it most when you feed her. But my teacher says some stomach bacteria spread through saliva, and adults carry them unawares. Nobody knew that in the old days. Let me mash the rice with a spoon, and then you feed her. Would that be all right?'),
            explain: q('Cả nhà nên dùng muỗng riêng để múc món chung, và rửa tay bằng xà phòng trước bữa ăn.', 'Use a serving spoon for shared dishes, and wash hands with soap before meals.')
          }
        ],
        mission: q('Mở tủ thuốc nhà cùng ba mẹ, tìm những thuốc giảm đau có chữ ibuprofen, diclofenac hay aspirin. Đọc phần thận trọng xem có nhắc tới dạ dày không. Ghi lên hộp: “uống sau ăn, hỏi bác sĩ nếu quá ba ngày”.', 'With a parent, open the medicine box and look for painkillers marked ibuprofen, diclofenac or aspirin. Read whether the warnings mention the stomach. Write on the box: “after food; ask a doctor beyond three days”.')
      },
      review: {
        cards: [
          { id: 'b11hp-r1', front: q('Vì sao dạ dày không tự tiêu hoá mình?', 'Why does the stomach not digest itself?'), back: q('Có lớp nhầy che và tế bào thay mới liên tục.', 'It has a mucus cover and keeps replacing cells.') },
          { id: 'b11hp-r2', front: q('Hai nguyên nhân gây loét hay gặp nhất?', 'The two commonest causes of ulcers?'), back: q('Vi khuẩn HP và thuốc giảm đau như ibuprofen.', 'H. pylori and painkillers such as ibuprofen.') },
          { id: 'b11hp-r3', front: q('HP chịu acid bằng cách nào?', 'How does H. pylori stand the acid?'), back: q('Tạo ammonia để trung hoà acid quanh nó.', 'It makes ammonia to neutralise acid around it.') },
          { id: 'b11hp-r4', front: q('Vì sao phải uống kháng sinh đủ ngày?', 'Why finish the antibiotics?'), back: q('Để không sót con nào rồi sinh kháng thuốc.', 'So none survive and breed resistance.') },
          { id: 'b11hp-r5', front: q('Dấu hiệu chảy máu dạ dày?', 'Signs of a bleeding stomach?'), back: q('Phân đen như nhựa đường, nôn ra máu, choáng.', 'Tar-black stool, vomiting blood, dizziness.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
