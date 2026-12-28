/* Lesson: b11-altitude — Hô hấp trên núi cao (Sinh học 11, hô hấp). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-altitude/thin-air'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function dots(x, y, n, c) { var s = '', i; for (i = 0; i < n; i++) s += '<circle cx="' + (x + (i % 3) * 13) + '" cy="' + (y + Math.floor(i / 3) * 13) + '" r="4" fill="' + (c || BL) + '"/>'; return s; }
  function hill(x, w) { return '<path d="M' + x + ',94 L' + (x + w / 2) + ',36 L' + (x + w) + ',94 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>'; }
  function lungs(x) { return '<path d="M' + (x - 4) + ',48 Q' + (x - 28) + ',50 ' + (x - 26) + ',88 Q' + (x - 10) + ',92 ' + (x - 4) + ',80 Z M' + (x + 4) + ',48 Q' + (x + 28) + ',50 ' + (x + 26) + ',88 Q' + (x + 10) + ',92 ' + (x + 4) + ',80 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>' + path('M' + x + ',34 V56', INK, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(hill(56, 74) + path('M56,58 L92,40', INK, 2) + rect(66, 54, 14, 11, '#f87171', 2) + sep(148) + big(274, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figAir = centred(dots(60, 44, 12) + sep(104) + dots(120, 44, 6), 97);
  var figHalf = centred(hill(56, 74) + path('M56,68 H62 M124,68 H130', RD, 4), 107);
  var figPush = centred(rect(58, 42, 30, 44, '#dbeafe', 5) + path('M94,64 H112 M106,57 L114,64 L106,71', INK, 4) + rect(120, 42, 18, 44, '#fca5a5', 5), 102);

  /* learning part 2 */
  var figBreath = centred(lungs(86), 114);
  var figRed = centred(ball(66, 50, 9, '#ef4444') + ball(92, 50, 9, '#ef4444') + ball(118, 50, 9, '#ef4444') + ball(66, 78, 9, '#ef4444') + ball(92, 78, 9, '#ef4444') + ball(118, 78, 9, '#ef4444'), 108);
  var figSick = centred(ball(84, 66, 21, '#fed7aa') + path('M74,62 L80,66 M94,62 L88,66 M76,78 Q84,72 92,78', INK, 3) + path('M66,40 L72,46 M84,34 V41 M102,40 L96,46', RD, 4), 116);

  /* learning part 3 */
  var figSlow = centred(path('M58,92 H78 V76 H98 V60 H118 V44 H138', GN, 5), 102);
  var figDown = centred(hill(56, 74) + path('M136,46 V84 M127,75 L136,86 L145,75', RD, 5), 99);

  /* questions */
  var figC1 = card('<path d="M86,90 Q54,66 62,48 Q74,34 86,50 Q98,34 110,48 Q118,66 86,90 Z" fill="#f87171" stroke="' + INK + '" stroke-width="3"/>' + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figC2 = card(ball(86, 42, 8, '#fed7aa') + path('M84,52 L78,70 L90,80 L84,93 M78,70 L62,82 M83,56 L98,64 M82,56 L68,62', INK, 4) + sep(116) + big(258, 84, '?', RED, 54), 126);
  var figP1 = card(rect(60, 46, 28, 44, '#fff', 5) + rect(63, 36, 22, 9, '#f87171', 2) + ball(112, 80, 8, '#fff') + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M56,64 Q62,54 80,54 H126 Q136,60 136,66 Q134,74 120,74 H74 Q60,74 56,64 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + path('M92,74 L106,92 M124,54 L132,38', INK, 5) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figP3 = card(ball(82, 46, 10, '#d6a36e') + '<path d="M64,94 Q64,60 82,60 Q100,60 100,94 Z" fill="#b91c1c" stroke="' + INK + '" stroke-width="3"/>' + sep(118) + big(259, 84, '?', RED, 54), 126);
  var figP4 = card(lungs(86) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(84, 66, 24, '#fff') + rect(78, 34, 12, 7, INK, 1) + path('M84,66 V50 M84,66 L95,72', INK, 3) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M56,92 L88,44 L120,92 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/><path d="M78,92 L88,66 L98,92 Z" fill="#7c2d12"/>' + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figA2 = card(rect(58, 50, 40, 28, '#fde68a', 4) + rect(98, 58, 22, 20, '#93c5fd', 4) + ball(72, 84, 7, '#475569') + ball(108, 84, 7, '#475569') + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA3 = card(ball(76, 48, 10, '#fed7aa') + rect(65, 62, 22, 32, '#e2e8f0', 7) + path('M96,60 V94 M96,60 Q104,54 106,62', INK, 4) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figSummary = centred(dots(60, 44, 12) + sep(104) + dots(120, 44, 6), 97);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-altitude',
    version: 1,
    minutes: 45,
    summary: q('Lên cao, không khí loãng nên mỗi hơi thở được ít oxygen hơn. Cơ thể bù bằng thở nhanh, tim nhanh, rồi thêm hồng cầu.', 'Higher up the air is thin, so each breath brings less oxygen. The body makes up for it by faster breathing and heartbeat, then more red cells.'),
    terms: [q('say độ cao', 'altitude sickness'), q('áp suất khí quyển', 'atmospheric pressure'), q('hồng cầu', 'red blood cell'), q('thích nghi độ cao', 'acclimatisation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Giới Hạn Sinh Tồn', verified: '2026-12-27', title: q('Say độ cao là gì?', 'What is altitude sickness? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=fNZNvNkxWNU' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Cơ thể ra sao trên đỉnh Everest? (tiếng Anh)', 'What happens to your body at the top of Mount Everest?'), url: 'https://www.youtube.com/watch?v=daV-tMnZeIw' }
    ],
    steps: {
      hook: {
        scenario: q('Cáp treo đưa con lên gần đỉnh Fansipan trong chừng mười lăm phút. Con bước lên vài chục bậc thang mà đã thở dốc, tim đập thình thịch.', 'A cable car lifts you almost to the top of Fansipan in about fifteen minutes. You climb a few dozen steps and are already panting, heart thumping.'),
        prompt: q('Sao mới vài bước đã mệt vậy?', 'Why so tired after so few steps?'),
        figure: { svg: figHook, alt: q('Cáp treo lên núi.', 'A cable car going up a mountain.') },
        options: [
          { text: q('Trên núi, oxygen chiếm ít phần trăm hơn', 'Oxygen makes up a smaller percentage up there') },
          { text: q('Trời lạnh làm phổi co nhỏ lại, chứa được ít khí', 'Cold shrinks the lungs so they hold less air') },
          { text: q('Không khí loãng hơn, mỗi hơi được ít oxygen', 'The air is thinner, so each breath holds less oxygen') }
        ],
        answer: 2,
        reveal: q('Ở đâu thì oxygen cũng chiếm chừng một phần năm không khí. Nhưng trên cao, cả khối khí loãng ra. Phổi con vẫn hít đầy, mà trong ấy có ít phân tử oxygen hơn. Gần đỉnh Fansipan, mỗi hơi chỉ còn khoảng bảy phần mười so với ở biển.', 'Everywhere oxygen is about a fifth of the air. But high up the whole lot thins out. Your lungs still fill, yet with fewer oxygen molecules. Near the top of Fansipan each breath holds about seven tenths of what it does by the sea.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-altitude/thin-air',
        tasks: [
          { id: 'b11as-t1', auto: true, text: q('Mở Ở đây có sao không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How is it up here. Get 4 cases right on the first guess.') },
          { id: 'b11as-t2', auto: true, text: q('Mở Lên, nghỉ hay xuống. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Up, rest or down. Get 4 cases right on the first guess.') },
          { id: 'b11as-t3', auto: false, text: q('Ngồi yên, đếm nhịp thở trong một phút. Leo cầu thang hai tầng rồi đếm lại. Khác nhau bao nhiêu? Kể rồi đánh dấu.', 'Sit still and count your breaths for a minute. Climb two floors and count again. How different? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lên cao thì thiếu gì?', 'What runs short up high?'), items: [
              { svg: figAir, alt: q('Bên trái nhiều chấm, bên phải ít chấm.', 'Many dots on the left, few on the right.'), text: q('Oxygen vẫn chiếm **21 phần trăm**. Nhưng không khí **loãng**: cùng một hơi mà **ít phân tử** hơn.', 'Oxygen is still **21 percent**. But the air is **thin**: the same breath holds **fewer molecules**.') },
              { svg: figHalf, alt: q('Ngọn núi có vạch giữa.', 'A mountain marked halfway.'), text: q('Càng cao càng loãng. Ở khoảng **5500 mét**, áp suất chỉ còn **một nửa** so với mặt biển.', 'Higher means thinner. At about **5500 metres** the pressure is **half** that at sea level.') },
              { svg: figPush, alt: q('Mũi tên từ phổi sang máu.', 'An arrow from lung to blood.'), text: q('Oxygen vào máu nhờ **chênh lệch áp suất** giữa phổi và máu. Chênh ít thì **vào ít**.', 'Oxygen enters the blood because of a **pressure difference** between lung and blood. Less difference, **less gets in**.') }
          ] },
          { type: 'check', question: mc('b11as-c1', 'predict',
            q('Con vừa tới một nơi cao ba nghìn mét và ngồi yên. Tim con đập thế nào so với ở nhà?', 'You have just reached a place three thousand metres up and are sitting still. How does your heart beat, compared with home?'),
            [
              [q('Chậm hơn, vì trên núi mát mẻ nên người thấy thư thái', 'Slower, as the cool mountain air makes the body feel at ease'), q('Máu mang ít oxygen hơn mà tim chậm lại thì sao?', 'Blood carries less oxygen; what if the heart slowed too?')],
              [q('Nhanh hơn, để máu chạy nhiều vòng hơn', 'Faster, so the blood makes more trips'), q('Mỗi chuyến chở ít thì phải thêm chuyến.', 'Smaller loads call for more trips.'), true],
              [q('Như cũ, vì con ngồi yên', 'The same, since you are sitting still'), q('Ngồi yên thì tế bào có ngừng cần oxygen không?', 'Do cells stop needing oxygen when you sit?')],
              [q('Ngừng một lúc rồi đập lại khi đã quen với độ cao', 'It stops for a while and starts again once used to the height'), q('Tim ngừng thì chuyện gì xảy ra?', 'What happens if a heart stops?')]
            ],
            q('Vì vậy ngày đầu trên núi nên đi chậm, đừng chạy nhảy. Vài ngày sau tim dịu lại dần.', 'So take the first day in the mountains gently, with no running about. The heart settles over several days.'),
            { svg: figC1, alt: q('Trái tim.', 'A heart.') }) },
          { type: 'chain', title: q('Cơ thể xoay xở', 'How the body copes'), items: [
              { svg: figBreath, alt: q('Hai lá phổi.', 'A pair of lungs.'), text: q('**Vài phút**: thở **nhanh và sâu** hơn. Đêm đầu dễ ngủ chập chờn.', '**Minutes**: breathing gets **faster and deeper**. The first night’s sleep is often broken.') },
              { svg: figRed, alt: q('Nhiều hồng cầu.', 'Many red blood cells.'), text: q('**Vài tuần**: thận tiết hormone **EPO**, tuỷ xương làm **thêm hồng cầu**.', '**Weeks**: the kidneys release the hormone **EPO** and the marrow makes **more red cells**.') },
              { svg: figSick, alt: q('Gương mặt nhăn vì nhức đầu.', 'A face with a headache.'), text: q('**Lên quá nhanh** thì bù không kịp: **nhức đầu**, buồn nôn, mệt, khó ngủ. Đó là **say độ cao**.', '**Go up too fast** and it cannot keep up: **headache**, nausea, tiredness, poor sleep. That is **altitude sickness**.') }
          ] },
          { type: 'check', question: mc('b11as-c2', 'explain',
            q('Nhiều vận động viên chạy bền lên núi sống vài tuần rồi xuống thấp thi đấu. Vì sao?', 'Many distance runners live in the mountains for weeks, then come down to race. Why?'),
            [
              [q('Vì núi vắng, dễ ngủ', 'Because it is quiet and good for sleep'), q('Ngủ ngon ở nhà thì có cần lên núi không?', 'If they sleep well at home, why go?')],
              [q('Vì lên núi thì người nhẹ đi', 'Because bodies weigh less up there'), q('Lên ba cây số thì cân nặng có đổi đáng kể không?', 'Does weight change much three kilometres up?')],
              [q('Vì máu lúc ấy chở được nhiều oxygen hơn', 'Because their blood can then carry more oxygen'), q('Hồng cầu làm thêm trên núi còn dùng được một thời gian.', 'The extra red cells made up there last for a while.'), true],
              [q('Vì khi xuống thấp, phổi của họ đã to gấp đôi người bình thường', 'Because once down, their lungs are twice as big as those of other people'), q('Vài tuần có làm lồng ngực to gấp đôi được không?', 'Could a few weeks double a chest?')]
            ],
            q('Có người tiêm EPO để gian lận cho nhanh. Máu đặc quá thì dễ có cục đông, đã có người chết. Vì vậy bị cấm.', 'Some cheat by injecting EPO. Blood that is too thick clots easily, and people have died. That is why it is banned.'),
            { svg: figC2, alt: q('Người đang chạy.', 'A runner.') }) },
          { type: 'chain', title: q('Lên núi cho an toàn', 'Going up safely'), items: [
              { svg: figSlow, alt: q('Bậc thang đi lên từng nấc.', 'Steps going up one at a time.'), text: q('**Lên từng nấc**, nghỉ vài đêm, uống đủ nước. Còn **nhức đầu** thì **đừng lên cao thêm**.', '**Go up in steps**, with nights of rest and enough water. While you have a **headache**, **go no higher**.') },
              { svg: figDown, alt: q('Mũi tên đi xuống bên ngọn núi.', 'An arrow pointing down beside a mountain.'), text: q('**Lú lẫn, loạng choạng**, hay **nằm yên vẫn thở dốc**: **xuống ngay** và gọi cấp cứu. Đừng chờ sáng.', '**Confused, staggering**, or **gasping at rest**: **go down now** and call for help. Do not wait for morning.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta nói theo độ cao cho gọn. Thật ra mỗi người mỗi khác: có người khoẻ, tập nhiều vẫn say, vì lên quá nhanh.', 'We go by height to keep it simple. People differ: even the fit and well trained get sick if they climb too fast.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lên nhanh cỡ nào, cơ thể đã kịp quen chưa?', 'Ask: how fast did we climb, and has the body caught up?') },
        keyPoints: [
          { svg: figAir, alt: q('Khí dày và khí loãng.', 'Dense air and thin air.'), text: q('Trên cao khí loãng, mỗi hơi ít oxygen hơn.', 'Up high the air is thin: less oxygen per breath.') },
          { svg: figRed, alt: q('Hồng cầu.', 'Red cells.'), text: q('Cơ thể bù: thở, tim nhanh, thêm hồng cầu.', 'The body copes: breath, heart, more red cells.') },
          { svg: figDown, alt: q('Đi xuống.', 'Going down.'), text: q('Lú lẫn hay thở dốc lúc nằm yên: xuống ngay.', 'Confused or gasping at rest: go down now.') }
        ],
        links: [
          { lesson: 'b11-breathing', note: q('Con đã biết oxygen vào máu ở phế nang nhờ khuếch tán. Bài này xem khi ngoài trời ít oxygen thì chuyện ấy ra sao.', 'You know oxygen enters the blood in the alveoli by diffusion. This lesson shows what happens when there is less of it outside.') }
        ]
      },
      practice: {
        questions: [
          mc('b11as-p1', 'find-error',
            q('Ở trại cao, bạn con nhức đầu. Bạn uống thuốc giảm đau rồi leo tiếp cho kịp đoàn. Nhầm ở đâu?', 'At a high camp your friend has a headache, takes a painkiller and climbs on to keep up. Where is the slip?'),
            [
              [q('Bạn phải uống liều gấp đôi thì trên cao thuốc mới đủ sức tác dụng', 'A double dose is needed, since pills are weaker at height'), q('Uống quá liều thì hại gì?', 'What harm does an overdose do?')],
              [q('Không nhầm, hết đau là khỏi bệnh rồi, cứ leo thôi', 'No slip: once the pain is gone the illness is cured, so climb on'), q('Thuốc có làm tăng oxygen trong máu không?', 'Does the pill add oxygen to the blood?')],
              [q('Bạn nên chạy nhanh hơn cho máu lưu thông', 'Running faster would get the blood flowing'), q('Chạy thì cần thêm hay bớt oxygen?', 'Does running need more oxygen, or less?')],
              [q('Thuốc chỉ che dấu báo động, lên nữa dễ nặng thêm', 'The pill hides the alarm, and going higher can make it worse'), q('Cơn đau đang báo là cơ thể chưa quen.', 'The pain says the body has not adjusted.'), true]
            ],
            q('Trên núi, cứ coi nhức đầu là say độ cao cho tới khi biết chắc là không phải. Nghỉ lại một đêm chẳng mất gì.', 'In the mountains, treat a headache as altitude sickness until proved otherwise. One night’s rest costs little.'),
            { svg: figP1, alt: q('Lọ thuốc.', 'A bottle of pills.') }),
          mc('b11as-p2', 'what-if',
            q('Máy bay đang ở mười cây số thì cửa hở, khí trong khoang thoát ra. Nếu không ai đeo mặt nạ dưỡng khí thì sao?', 'A plane is ten kilometres up when a door leaks and cabin air escapes. What if nobody puts on an oxygen mask?'),
            [
              [q('Mọi người chỉ hơi ù tai', 'People would just feel their ears pop'), q('Ngoài ấy còn cao hơn cả đỉnh Everest mà?', 'Is it not higher than Everest out there?')],
              [q('Mọi người thấy lạnh nhưng tỉnh táo', 'People would be cold but wide awake'), q('Não chịu thiếu oxygen được bao lâu?', 'How long can a brain go short of oxygen?')],
              [q('Mọi người lơ mơ rồi ngất trong chừng một phút', 'People would grow dazed and faint within about a minute'), q('Não là nơi cần oxygen nhất.', 'The brain needs oxygen most of all.'), true],
              [q('Mọi người vẫn thở bình thường nhờ không khí còn lại trong phổi cả tiếng', 'People would breathe as usual for an hour on the air left in their lungs'), q('Con nín thở được mấy phút?', 'How many minutes can you hold your breath?')]
            ],
            q('Vì vậy tiếp viên luôn dặn: đeo mặt nạ cho mình trước, rồi mới giúp trẻ em. Con ngất thì không giúp được ai.', 'So the crew always say: put on your own mask first, then help a child. If you faint you can help nobody.'),
            { svg: figP2, alt: q('Máy bay.', 'A plane.') }),
          mc('b11as-p3', 'explain',
            q('Người Tây Tạng sống trên cao đã nhiều nghìn năm. Hồng cầu của họ lại không nhiều quá mức. Có lợi gì?', 'Tibetans have lived at great height for thousands of years, yet they do not have too many red cells. What is the advantage?'),
            [
              [q('Họ khỏi cần thở nhiều, vì cơ thể họ đã quen sống không có oxygen', 'They hardly need to breathe, since their bodies have learned to live without oxygen'), q('Có người nào sống mà không cần oxygen không?', 'Can anybody live without oxygen?')],
              [q('Máu không bị đặc, tim đỡ phải bơm nặng', 'Their blood stays runny and the heart works less hard'), q('Hồng cầu nhiều quá thì máu sệt, dễ nghẽn.', 'Too many red cells make blood thick and prone to block.'), true],
              [q('Da họ sáng hơn', 'Their skin is lighter'), q('Màu da có chở oxygen không?', 'Does skin colour carry oxygen?')],
              [q('Họ không bị cảm lạnh', 'They do not catch colds'), q('Cảm lạnh do virus hay do hồng cầu?', 'Are colds caused by viruses or red cells?')]
            ],
            q('Họ có một biến thể gene giúp vậy, chọn lọc tự nhiên giữ lại qua nhiều đời. Người vùng thấp lên ở lâu thì máu có thể đặc quá mức.', 'They carry a gene variant that natural selection has kept over many generations. Lowlanders who stay long can end up with blood that is too thick.'),
            { svg: figP3, alt: q('Người vùng cao.', 'A highlander.') }),
          {
            id: 'b11as-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ở biển, mỗi lít khí có chừng 280 mg oxygen. Trên trại cao chỉ còn 60% số ấy. Con thở 15 lít mỗi phút thì mỗi phút hít vào bao nhiêu mg oxygen?', 'At sea level a litre of air holds about 280 mg of oxygen. At a high camp there is just 60% of that. Breathing 15 litres a minute, how many mg of oxygen do you take in each minute?'),
            figure: { svg: figP4, alt: q('Hai lá phổi.', 'A pair of lungs.') },
            answer: 2520, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 4200, feedback: q('Đó là khi con ở biển. Trên trại cao còn bao nhiêu phần?', 'That is at sea level. What share is left up high?') },
              { value: 168, feedback: q('Đó là trong một lít. Mỗi phút con thở mấy lít?', 'That is in one litre. How many do you breathe each minute?') }
            ],
            wrongFeedback: q('Tìm số mg trong một lít khí trên trại cao trước.', 'First find the mg in one litre at the camp.'),
            hint: q('280 × 60 : 100 = 168 mg.', '280 × 60 ÷ 100 = 168 mg.'),
            explain: q('168 × 15 = 2520 mg, so với 4200 mg ở biển. Muốn bù cho đủ thì phải thở 25 lít mỗi phút.', '168 × 15 = 2520 mg, against 4200 mg by the sea. To make it up you would need 25 litres a minute.')
          },
          {
            id: 'b11as-p5', type: 'order', kind: 'predict',
            prompt: q('Cơ thể làm thêm hồng cầu trên núi thế nào? Xếp thứ tự.', 'How does the body make more red cells in the mountains? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Oxygen trong máu giảm', 'Oxygen in the blood falls') },
              { text: q('Thận nhận ra và tiết hormone EPO', 'The kidneys sense it and release the hormone EPO') },
              { text: q('EPO theo máu tới tuỷ xương', 'EPO travels in the blood to the bone marrow') },
              { text: q('Tuỷ xương làm ra nhiều hồng cầu hơn', 'The marrow turns out more red cells') }
            ],
            wrongFeedback: q('Thận phải thấy thiếu oxygen thì mới tiết EPO.', 'The kidneys must sense a shortage before they release EPO.'),
            hint: q('Giảm, tiết, tới tuỷ, làm thêm.', 'Falls, released, reaches marrow, more made.'),
            explain: q('Mất một hai tuần mới thấy rõ. Người suy thận thiếu EPO nên hay thiếu máu, bác sĩ phải tiêm bù.', 'It takes a week or two to show. People with kidney failure lack EPO and become anaemic, so doctors inject it.')
          },
          mc('b11as-p6', 'compute',
            q('Ở nhà con thở 12 lần mỗi phút. Tới trại cao, con thở 20 lần mỗi phút. Mỗi giờ con thở thêm bao nhiêu lần?', 'At home you take 12 breaths a minute. At the high camp it is 20 breaths a minute. How many extra breaths is that each hour?'),
            [
              [q('480 lần', '480 breaths'), q('(20 − 12) × 60 = 480.', '(20 − 12) × 60 = 480.'), true],
              [q('8 lần', '8 breaths'), q('Đó là thêm trong một phút. Một giờ có mấy phút?', 'That is the extra in one minute. How many minutes in an hour?')],
              [q('1200 lần', '1200 breaths'), q('Đó là cả giờ trên cao. Đề hỏi thêm bao nhiêu.', 'That is the whole hour up high. The extra is asked.')],
              [q('720 lần', '720 breaths'), q('Đó là số lần khi con ở nhà.', 'That is the number at home.')]
            ],
            q('Mỗi lần thở ra mất một chút hơi nước, mà không khí trên núi rất khô. Vì vậy phải uống nước đều, dù trời lạnh.', 'Each breath out loses a little water, and mountain air is very dry. So drink steadily even when it is cold.'),
            { svg: figP6, alt: q('Đồng hồ bấm giờ.', 'A stopwatch.') })
        ]
      },
      apply: {
        intro: q('Đêm ở trại cao, quán giao hàng, và chuyến đi của ông.', 'A night at a high camp, a delivery shop, and Grandpa’s trip.'),
        questions: [
          mc('b11as-a1', 'real-world',
            q('Trại trên núi cao, nửa đêm. Một bạn nói lẫn, đứng dậy thì loạng choạng như say rượu. Con làm gì?', 'Midnight at a high camp. One friend is talking nonsense and stands up staggering as if drunk. What do you do?'),
            [
              [q('Báo trưởng đoàn, đưa bạn xuống ngay, gọi cấp cứu', 'Tell the leader, take them down at once, call for help'), q('Não đang sưng, chờ tới sáng có thể quá muộn.', 'The brain is swelling, and morning may be too late.'), true],
              [q('Cho bạn ngủ, sáng mai tính, vì ban đêm đi đâu cũng nguy hiểm cả', 'Let them sleep and decide in the morning, since moving at night is always risky'), q('Lúc ngủ thở nông hơn, oxygen tăng hay giảm?', 'Sleep makes breathing shallower. Does oxygen rise?')],
              [q('Pha cho bạn li cà phê đậm', 'Make them strong coffee'), q('Cà phê có đưa thêm oxygen lên não không?', 'Does coffee bring oxygen to the brain?')],
              [q('Dẫn bạn đi dạo cho tỉnh', 'Walk them around to wake them up'), q('Đi lại thì cần thêm oxygen hay bớt?', 'Does walking need more oxygen or less?')]
            ],
            q('Xuống được vài trăm mét là đã khá hơn nhiều. Luôn có người đi kèm, và cho bạn thở oxygen nếu đoàn có bình.', 'Even a few hundred metres lower helps a lot. Someone must stay with them, and give oxygen if the group has a bottle.'),
            { svg: figA1, alt: q('Lều trên núi.', 'A mountain tent.') }),
          mc('b11as-a2', 'connect',
            q('Mưa to, mỗi xe giao hàng chở được ít hơn. Quán cho xe chạy nhiều chuyến hơn, rồi vài tuần sau mua thêm xe. Giống điều gì trong bài?', 'Heavy rain means each delivery van carries less. The shop sends them on more trips, and some weeks later buys more vans. What in the lesson is this like?'),
            [
              [q('Lên từng nấc rồi nghỉ', 'Going up in stages with rests'), q('Quán có đang leo cao dần không?', 'Is the shop climbing in steps?')],
              [q('Não sưng khi thiếu oxygen', 'The brain swelling when short of oxygen'), q('Quán đang hỏng hay đang xoay xở?', 'Is the shop failing, or coping?')],
              [q('Mặt nạ rơi xuống trong máy bay', 'Masks dropping down in a plane'), q('Mặt nạ là đồ cứu nguy từ ngoài vào. Quán có nhờ ai không?', 'A mask is outside help. Did the shop get any?')],
              [q('Tim đập nhanh trước, hồng cầu tăng sau', 'A faster heart first, more red cells later'), q('Cách nhanh thì tốn sức, cách chậm thì bền.', 'The quick fix is tiring; the slow one lasts.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: quán mua bao nhiêu xe cũng được. Hồng cầu nhiều quá thì máu đặc lại, chạy khó hơn.', 'The picture breaks at one point: a shop may buy any number of vans. Too many red cells thicken the blood and slow it.'),
            { svg: figA2, alt: q('Xe giao hàng.', 'A delivery van.') }),
          {
            id: 'b11as-a3', type: 'open', kind: 'explain',
            prompt: q('Cả nhà tính đi cáp treo lên Fansipan. Ông bị bệnh tim. Con góp ý thế nào?', 'The family plans to take the cable car up Fansipan. Grandpa has heart disease. What do you suggest?'),
            figure: { svg: figA3, alt: q('Ông chống gậy.', 'Grandpa with a stick.') },
            points: [
              q('Hỏi bác sĩ của ông trước khi đi.', 'Ask his doctor before the trip.'),
              q('Nói lí do: khí loãng, tim phải đập nhanh.', 'Say why: thin air makes the heart work.'),
              q('Có sẵn cách đi chậm và đường lui.', 'Have a gentle plan and a way out.')
            ],
            model: q('Con cũng muốn ông đi cùng. Trên ấy khí loãng nên tim phải đập nhanh hơn, ông lại đang bệnh tim. Mình hỏi bác sĩ của ông trước nha. Bác sĩ cho đi thì mình đi thật chậm, nghỉ nhiều, mang theo thuốc của ông. Ông thấy mệt hay nặng ngực là cả nhà xuống liền.', 'I want Grandpa to come too. The air is thin up there, so the heart must beat faster, and his is already ill. Let us ask his doctor first. If the doctor agrees we go slowly, rest often and take his medicine. If he is tired or his chest feels heavy, we all go down at once.'),
            explain: q('Đau ngực, khó thở, choáng thì gọi 115 hoặc trạm y tế ở ga cáp treo. Bác sĩ bảo đừng đi thì mình chọn chỗ thấp hơn, vui như nhau.', 'For chest pain, breathlessness or faintness call 115 or the first-aid post at the station. If the doctor says no, pick somewhere lower; it can be just as much fun.')
          }
        ],
        mission: q('Vặn thật chặt nắp một chai nhựa rỗng trước khi nhà mình lên Đà Lạt, Sa Pa hay Tam Đảo. Tới nơi, bóp thử: nó căng hơn hay mềm hơn? Đậy lại trên ấy rồi mang về xem. Chưa đi được thì hỏi người đã từng đi.', 'Screw the cap of an empty plastic bottle on tight before a trip to Da Lat, Sa Pa or Tam Dao. At the top, squeeze: firmer or softer? Reseal it up there and look again at home. No trip planned? Ask someone who has been.')
      },
      review: {
        cards: [
          { id: 'b11as-r1', front: q('Trên núi oxygen chiếm bao nhiêu phần trăm?', 'What percentage of mountain air is oxygen?'), back: q('Vẫn 21 phần trăm, nhưng không khí loãng.', 'Still 21 percent, but the air is thin.') },
          { id: 'b11as-r2', front: q('Cơ thể bù ngay bằng cách nào?', 'How does the body cope at once?'), back: q('Thở nhanh, sâu hơn và tim đập nhanh.', 'Faster, deeper breaths and a faster heart.') },
          { id: 'b11as-r3', front: q('EPO làm gì?', 'What does EPO do?'), back: q('Bảo tuỷ xương làm thêm hồng cầu.', 'It tells the marrow to make more red cells.') },
          { id: 'b11as-r4', front: q('Nhức đầu ở trại cao thì sao?', 'A headache at a high camp?'), back: q('Nghỉ lại, chưa lên nữa, báo người dẫn đoàn.', 'Rest, go no higher yet, tell the guide.') },
          { id: 'b11as-r5', front: q('Khi nào phải xuống ngay?', 'When must you go down at once?'), back: q('Lú lẫn, loạng choạng, thở dốc lúc nằm yên.', 'Confused, staggering, gasping at rest.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
