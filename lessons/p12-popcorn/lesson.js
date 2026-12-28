/* Lesson: p12-popcorn — Bắp rang: hơi nước bị nhốt, áp suất, giãn nở (Vật lí 12, khí lí tưởng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-popcorn/kernel-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', AQ = '#7dd3fc';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  function kern(x, y, k, c) { function p(a, b) { return (x + a * k).toFixed(1) + ',' + (y + b * k).toFixed(1); } return '<path d="M' + p(0, -28) + ' Q' + p(27, -14) + ' ' + p(22, 10) + ' Q' + p(16, 28) + ' ' + p(0, 28) + ' Q' + p(-16, 28) + ' ' + p(-22, 10) + ' Q' + p(-27, -14) + ' ' + p(0, -28) + ' Z" fill="' + (c || YE) + '" stroke="' + INK + '" stroke-width="3.5"/>'; }
  function puff(x, y) { return '<path d="M' + (x - 18) + ',' + (y + 14) + ' Q' + (x - 38) + ',' + (y + 10) + ' ' + (x - 30) + ',' + (y - 6) + ' Q' + (x - 34) + ',' + (y - 26) + ' ' + (x - 12) + ',' + (y - 22) + ' Q' + x + ',' + (y - 38) + ' ' + (x + 13) + ',' + (y - 22) + ' Q' + (x + 36) + ',' + (y - 24) + ' ' + (x + 30) + ',' + (y - 3) + ' Q' + (x + 38) + ',' + (y + 16) + ' ' + (x + 16) + ',' + (y + 15) + ' Q' + x + ',' + (y + 32) + ' ' + (x - 18) + ',' + (y + 14) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(x, y, 6, OR); }
  function pot(x, lid) { return rect(x, 56, 60, 36, GY, 5) + path('M' + (x - 6) + ',66 H' + x + ' M' + (x + 60) + ',66 H' + (x + 66), INK, 5) + (lid ? path('M' + (x - 2) + ',52 H' + (x + 62) + ' M' + (x + 30) + ',50 V42', INK, 5) : ''); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(kern(78, 66, 0.6, OR) + kern(110, 70, 0.6, OR) + kern(142, 66, 0.6, OR) + sep(174) + big(287, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figInside = centred(kern(88, 64, 1) + ball(82, 56, 4, AQ) + ball(95, 64, 4, AQ) + ball(84, 74, 4, AQ), 112);
  var figSteam = centred(kern(88, 64, 1) + path('M88,60 V46 M83,51 L88,45 L93,51 M92,68 L103,74 M96,75 L104,75 L101,67 M84,68 L73,74 M80,75 L72,75 L75,67', RD, 2.5) + path('M126,86 Q118,76 126,68 Q134,60 126,50 M142,86 Q134,76 142,68 Q150,60 142,50', OR, 3), 95);
  var figBreak = centred(kern(88, 64, 1) + path('M88,38 L94,52 L84,62 L92,74', INK, 3) + path('M118,46 L130,38 M120,64 H134 M118,82 L130,90', RD, 4), 100);

  /* learning part 2 */
  var figPuff = centred(kern(72, 66, 0.6) + arr(92, 106, 66) + puff(146, 66), 82);
  var figFoam = centred(ball(80, 52, 13, '#fff') + ball(105, 50, 11, '#fff') + ball(92, 74, 12, '#fff') + ball(117, 72, 10, '#fff') + ball(70, 78, 8, '#fff'), 106);
  var figSound = centred(kern(80, 64, 0.8) + path('M108,50 Q116,64 108,78 M120,42 Q132,64 120,86', BL, 4), 106);

  /* learning part 3 */
  var figJar = centred(rect(64, 46, 48, 46, '#e0f2fe', 7) + rect(68, 36, 40, 9, GY, 2) + kern(78, 76, 0.35) + kern(95, 78, 0.35) + kern(87, 62, 0.35), 112);
  var figLid = centred(pot(68, 1), 102);

  /* questions */
  var figC1 = card(kern(84, 64, 0.8) + ball(130, 50, 11, YE) + path('M130,34 V29 M147,50 H152 M142,62 L146,66 M118,62 L114,66', YE, 3) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figC2 = card(path('M94,44 V86 M70,90 H118 M66,52 H122', INK, 4) + kern(66, 40, 0.3) + rect(112, 40, 14, 10, GY, 2) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP1 = card('<path d="M88,34 Q112,54 108,74 Q104,92 88,92 Q72,92 68,74 Q68,62 78,54 Q82,60 84,62 Q90,48 88,34 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M62,90 V62 Q62,34 92,34 Q122,34 122,62 V90 Z" fill="#f1f5f9" stroke="' + INK + '" stroke-width="3"/>' + kern(92, 70, 0.55) + path('M122,80 H146', INK, 5) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M66,64 Q80,48 100,54 Q92,72 66,64 Z M92,84 Q106,68 126,74 Q118,92 92,84 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figP4 = card(rect(64, 38, 44, 54, '#bae6fd', 6, INK, 5) + ball(78, 54, 4, BL) + ball(94, 64, 4, BL) + ball(80, 78, 4, BL) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(puff(96, 62) + kern(150, 78, 0.45, OR) + sep(176) + big(288, 84, '?', RED, 54), 126);
  var figA1 = card(pot(68, 1) + path('M86,34 L78,26 M110,34 L118,26', RD, 4) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figA2 = card(rect(74, 52, 32, 40, '#7c2d12', 6) + path('M82,52 V42 H98 V52', INK, 3.5) + path('M80,36 Q90,26 100,36', GY, 4) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figA3 = card(rect(64, 48, 28, 44, RD, 5) + rect(71, 38, 14, 9, GY, 2) + '<path d="M124,44 Q142,60 138,76 Q134,92 124,92 Q112,92 110,76 Q110,66 118,60 Q120,64 122,66 Q126,56 124,44 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figSummary = centred(kern(72, 66, 0.6) + arr(92, 106, 66) + puff(146, 66), 82);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-popcorn',
    version: 1,
    minutes: 45,
    summary: q('Hột bắp là cái bình kín tí hon. Nước bên trong hoá hơi, áp suất tăng tới khi vỏ vỡ, rồi tinh bột phồng ra. Vỏ hở thì không nổ được.', 'A popcorn kernel is a tiny sealed pot. Its water turns to steam, pressure climbs until the hull breaks, and starch foams out. A leaky hull cannot pop.'),
    terms: [q('áp suất hơi', 'vapour pressure'), q('vỏ hạt', 'hull'), q('hoá hơi', 'vaporisation'), q('giãn nở', 'expansion')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sóc Biết Tuốt', verified: '2026-12-27', title: q('Vì sao hạt bắp ngô nổ tung thành bắp rang bơ?', 'Why does a corn kernel burst into popcorn? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=W3rNEGw0eyE' },
      { kind: 'video', lang: 'en', source: 'Hidden Biology', verified: '2026-12-27', title: q('Vì sao bắp rang nổ? (tiếng Anh)', 'Why does popcorn pop? The science inside a kernel'), url: 'https://www.youtube.com/watch?v=m5vIR-aE0Uk' }
    ],
    steps: {
      hook: {
        scenario: q('Ăn hết tô bắp rang, con thấy dưới đáy còn mấy hột trơ trơ. Chúng nằm cùng nồi, cùng lửa, cùng lúc với những hột kia.', 'You finish the popcorn and find a few hard kernels at the bottom. Same pot, same heat, same time as all the rest.'),
        prompt: q('Vì sao mấy hột ấy không nổ?', 'Why did those few not pop?'),
        figure: { svg: figHook, alt: q('Ba hột bắp không nổ.', 'Three unpopped kernels.') },
        options: [
          { text: q('Chúng nặng hơn hột khác', 'They are heavier than the rest') },
          { text: q('Chúng nằm sâu dưới đáy', 'They lay deep at the bottom') },
          { text: q('Vỏ chúng có vết hở', 'Their hulls have a leak') }
        ],
        answer: 2,
        reveal: q('Hột bắp nổ được là nhờ vỏ kín giữ hơi nước lại, cho áp suất dồn lên. Vỏ có một vết nứt nhỏ thì hơi xì ra từ từ, không bao giờ đủ sức bật tung. Có hột thì lại quá khô, không đủ nước.', 'A kernel pops because its sealed hull traps steam and lets pressure build. With a hairline crack the steam seeps away and never gains the strength to burst. Others are just too dry and lack water.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-popcorn/kernel-lab',
        tasks: [
          { id: 'p12pk-t1', auto: true, text: q('Mở Hột này ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What will this kernel do. Get 4 cases right on the first guess.') },
          { id: 'p12pk-t2', auto: true, text: q('Mở Áp suất đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way does pressure go. Get 4 cases right on the first guess.') },
          { id: 'p12pk-t3', auto: false, text: q('Tìm trong nhà ba món là bình kín chứa khí hoặc hơi. Trên vỏ có dòng cảnh báo nào về nhiệt không? Kể rồi đánh dấu.', 'Find three sealed containers of gas or steam at home. Is there a heat warning on them? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cái bình kín tí hon', 'A tiny sealed pot'), items: [
              { svg: figInside, alt: q('Bên trong hột bắp có nước.', 'Water inside a kernel.'), text: q('Vỏ hột bắp nổ **cứng và kín**. Bên trong là **tinh bột** cùng một ít **nước**, chừng **14%** khối lượng.', 'A popcorn hull is **hard and sealed**. Inside is **starch** and a little **water**, about **14%** by mass.') },
              { svg: figSteam, alt: q('Hơi nước đẩy vào vỏ.', 'Steam pushes on the hull.'), text: q('Nóng lên, nước **hoá hơi** mà không có lối ra. Phân tử đập vào vỏ ngày càng mạnh: **áp suất tăng**.', 'As it heats, water **turns to steam** with no way out. Molecules hit the hull ever harder: **pressure rises**.') },
              { svg: figBreak, alt: q('Vỏ nứt ra.', 'The hull cracks.'), text: q('Gần **180 °C**, áp suất bên trong gấp chừng **10 lần** khí quyển. Vỏ **chịu hết nổi**.', 'Near **180 °C** the pressure inside is about **10 times** that of the air. The hull **gives way**.') }
          ] },
          { type: 'check', question: mc('p12pk-c1', 'predict',
            q('Con phơi hột bắp nổ ngoài nắng cả tuần cho khô kiệt rồi mới rang. Mẻ bắp sẽ ra sao?', 'You dry popcorn kernels in the sun for a week until bone dry, then heat them. How does the batch turn out?'),
            [
              [q('Nổ to hơn', 'It pops bigger'), q('Thứ gì làm căng vỏ hột bắp?', 'What is it that strains the hull?')],
              [q('Ít hột nổ, bông nhỏ, vì gần hết nước để hoá hơi', 'Few pop and they are small, with hardly any water left to turn to steam'), q('Ẩm quá cũng dở: vỏ mềm, vỡ sớm.', 'Too damp is bad as well: a soft hull breaks early.'), true],
              [q('Vẫn như thường', 'Just as usual'), q('Phơi khô lấy đi mất thứ gì?', 'What did the drying take away?')],
              [q('Nổ hết cùng một lúc như pháo, vì hột khô thì dễ bắt lửa hơn hột ẩm và lửa lan từ hột này sang hột kia', 'They all go off at once like firecrackers, since dry kernels catch fire easily and the flame jumps from one to the next'), q('Trong nồi bắp rang có lửa cháy không?', 'Is there a flame inside the pot?')]
            ],
            q('Người ta giữ bắp nổ ở độ ẩm 13 đến 14%. Lệch vài phần trăm là số hột nổ giảm hẳn.', 'Popcorn is kept at 13 to 14% moisture. A few per cent off and far fewer kernels pop.'),
            { svg: figC1, alt: q('Hột bắp phơi nắng.', 'A kernel in the sun.') }) },
          { type: 'chain', title: q('Cú nổ', 'The burst'), items: [
              { svg: figPuff, alt: q('Hột thành bông bắp.', 'A kernel becomes a flake.'), text: q('Vỏ vỡ, áp suất **tụt đột ngột**. Hơi nước **nở bung**, thổi tinh bột nóng mềm phồng ra.', 'The hull breaks and pressure **drops at once**. Steam **bursts outward**, blowing up the hot soft starch.') },
              { svg: figFoam, alt: q('Bọt tinh bột.', 'Starch bubbles.'), text: q('Hơi nở ra thì **nguội đi**. Tinh bột đang phồng liền **cứng lại** thành khối bọt **xốp giòn**.', 'Expanding steam **cools**. The swelling starch **sets** at once as a **crisp foam**.') },
              { svg: figSound, alt: q('Hột bắp phát ra tiếng.', 'A kernel making a sound.'), text: q('Tiếng **“bốp”** chủ yếu do **hơi nước** thoát ra ào ạt, không phải do vỏ **nứt**.', 'The **“pop”** comes mainly from **steam** rushing out, not from the hull **cracking**.') }
          ] },
          { type: 'check', question: mc('p12pk-c2', 'explain',
            q('Cân đúng một hột trước khi rang, rồi cân lại bông bắp sau khi nổ. Cân chỉ thế nào, vì sao?', 'Weigh one kernel before heating and weigh it again after it pops. What does the scale show, and why?'),
            [
              [q('Nặng hơn, vì nó to ra', 'Heavier, as it grew'), q('To hơn có chắc là nhiều chất hơn không?', 'Does bigger mean more matter?')],
              [q('Y như cũ', 'Exactly the same'), q('Có thứ gì bay ra khỏi hột không?', 'Did anything leave the kernel?')],
              [q('Nhẹ hơn chút xíu, vì hơi nước đã bay mất', 'Slightly lighter, because steam has escaped'), q('Phần to ra là khoảng trống, không phải chất mới.', 'What grew is empty space, not new matter.'), true],
              [q('Nhẹ gần bằng không, vì khi nổ thì gần như cả ruột bắp đã biến thành năng lượng và âm thanh bay ra ngoài', 'Almost nothing, because on popping nearly the whole inside turned into energy and sound and flew away'), q('Vậy con đang nhai cái gì?', 'Then what are you chewing?')]
            ],
            q('Vì vậy một tô bắp rang đầy ụ mà cầm nhẹ tênh. Phần lớn cái tô là không khí.', 'That is why a heaped bowl feels so light. Most of the bowl is air.'),
            { svg: figC2, alt: q('Cái cân và hột bắp.', 'A scale and a kernel.') }) },
          { type: 'chain', title: q('Rang cho khéo', 'Popping it well'), items: [
              { svg: figJar, alt: q('Hũ bắp đậy kín.', 'A sealed jar of corn.'), text: q('Cất bắp trong **hũ kín** để giữ **độ ẩm**. Để hở lâu ngày, bắp khô và nổ ít.', 'Keep kernels in a **sealed jar** to hold their **moisture**. Left open, they dry out and few pop.') },
              { svg: figLid, alt: q('Nồi đậy nắp.', 'A pot with its lid on.'), text: q('**Đậy nắp**, lắc nồi cho nóng đều. Tiếng nổ **thưa hẳn** thì tắt bếp.', 'Keep the **lid on** and shake for even heat. When the popping **slows right down**, turn it off.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi hơi nước như khí lí tưởng trong bình cứng. Thật ra nước còn hoá hơi thêm, và vỏ hột cũng dãn ra một chút.', 'We treat the steam as an ideal gas in a rigid can. Really more water keeps boiling, and the hull stretches a little.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: hơi có bị nhốt kín không, và vỏ chịu được tới đâu?', 'Ask: is the steam trapped, and how much can the hull take?') },
        keyPoints: [
          { svg: figSteam, alt: q('Hơi bị nhốt.', 'Trapped steam.'), text: q('Khí bị nhốt mà nóng lên thì áp suất tăng.', 'Trapped gas that heats up gains pressure.') },
          { svg: figPuff, alt: q('Nở bung.', 'Bursting out.'), text: q('Áp suất tụt đột ngột làm hơi nở bung.', 'A sudden drop in pressure lets steam burst out.') },
          { svg: figJar, alt: q('Hũ kín.', 'A sealed jar.'), text: q('Bắp cần đủ nước và vỏ lành mới nổ.', 'Popcorn needs enough water and a whole hull.') }
        ],
        links: [
          { lesson: 'p12-ideal-gas', note: q('Con đã biết p, V, T của khí liên hệ với nhau. Trong hột bắp V gần như bị khoá, nên T tăng kéo p tăng.', 'You know p, V and T of a gas are linked. In a kernel V is almost locked, so rising T drives p up.') },
          { lesson: 'p12-latent', note: q('Con đã biết nước hoá hơi cần nhận nhiều nhiệt. Chảo nóng cấp phần nhiệt ấy cho nước trong hột.', 'You know boiling water takes in much heat. The hot pan feeds that heat to the water in the kernel.') }
        ]
      },
      practice: {
        questions: [
          mc('p12pk-p1', 'find-error',
            q('Bạn nói: “Bắp nổ là vì lửa lọt vào trong hột và cháy.” Nhầm ở đâu?', 'A friend says, “Popcorn pops because fire gets inside the kernel and burns.” Where is the slip?'),
            [
              [q('Không phải lửa mà là dầu: dầu ăn thấm qua vỏ rồi gặp nước ở trong thì hai thứ phản ứng với nhau rất mạnh', 'It is not fire but oil: cooking oil soaks through the hull, meets the water and the two react violently'), q('Bắp rang bằng khí nóng, không dầu, có nổ không?', 'Does air-popped corn, with no oil, still pop?')],
              [q('Không nhầm', 'There is no slip'), q('Bông bắp ngon có bị cháy đen không?', 'Is good popcorn burnt black?')],
              [q('Lửa ở ngoài thôi', 'The fire stays outside'), q('Vậy thứ gì đẩy vỏ từ bên trong?', 'Then what pushes the hull from inside?')],
              [q('Bên trong không có gì cháy; nước hoá hơi đẩy vỡ vỏ', 'Nothing burns inside; water turning to steam bursts the hull'), q('Nổ do áp suất, không phải do cháy.', 'A burst of pressure, not a burning.'), true]
            ],
            q('Có hai kiểu nổ: nổ vì cháy như pháo, và nổ vì áp suất như lốp xe. Bắp thuộc kiểu thứ hai.', 'There are two kinds of bang: burning, like a firecracker, and pressure, like a tyre. Popcorn is the second.'),
            { svg: figP1, alt: q('Ngọn lửa.', 'A flame.') }),
          mc('p12pk-p2', 'what-if',
            q('Rang bắp trong một buồng đã hút bớt không khí, áp suất bên ngoài thấp hơn. Bông bắp sẽ thế nào?', 'Pop corn in a chamber with some air pumped out, so the outside pressure is lower. How do the flakes turn out?'),
            [
              [q('Không nổ được', 'They will not pop'), q('Vỏ còn bị đẩy từ bên trong không?', 'Is the hull still pushed from inside?')],
              [q('Nhỏ hơn', 'Smaller'), q('Bên ngoài ép ít hơn thì hơi nở dễ hay khó?', 'With less push outside, is it easier or harder to spread?')],
              [q('To hơn, vì hơi nước nở được nhiều hơn khi vỏ vỡ', 'Bigger, as the steam can spread further when the hull breaks'), q('Hơi nở tới khi bên trong và bên ngoài ép ngang nhau.', 'It spreads until inside and outside push equally.'), true],
              [q('Vẫn y như cũ, vì bông bắp to hay nhỏ là do giống bắp quyết định từ lúc gieo, không khí chẳng liên quan gì', 'The same, because the size of a flake is fixed by the variety when it is sown, and air has nothing to do with it'), q('Cùng một giống mà mẻ to mẻ nhỏ là sao?', 'Then why do batches of one variety differ?')]
            ],
            q('Đây là định luật Boyle ở trong bếp: áp suất giảm thì thể tích khí tăng.', 'This is Boyle’s law in the kitchen: lower pressure, larger volume.'),
            { svg: figP2, alt: q('Buồng hút chân không và hột bắp.', 'A vacuum chamber with a kernel.') }),
          mc('p12pk-p3', 'explain',
            q('Gạo rang trên chảo không nở bung. Muốn làm cốm gạo, người ta bịt kín gạo trong nồi quay, đun nóng rồi mở nắp cái “đùng”. Vì sao?', 'Rice in a pan does not burst open. To puff it, people seal it in a turning drum, heat it and open the lid with a bang. Why?'),
            [
              [q('Để gạo khỏi bay mất', 'So the rice cannot fly off'), q('Gạo rang thường có bay đâu?', 'Does rice fly off in a pan?')],
              [q('Vỏ gạo không giữ được hơi, nên cái nồi kín làm thay việc của vỏ', 'Rice has no hull to hold steam, so the sealed drum does the hull’s job'), q('Mở nắp là áp suất tụt, hạt phồng ra.', 'Opening drops the pressure and the grain swells.'), true],
              [q('Để tiếng đùng gọi khách', 'The bang calls customers'), q('Tiếng ấy có làm hạt gạo nở không?', 'Does a sound puff up rice?')],
              [q('Vì gạo chỉ nở khi được quay tròn thật nhanh, lực quay văng kéo hạt gạo dài ra và rỗng ở giữa', 'Because rice expands just by being spun very fast, the spin stretching each grain and hollowing it out'), q('Nồi quay chậm hay nhanh?', 'Does the drum turn slowly or fast?')]
            ],
            q('Nồi nổ cốm chịu áp suất rất cao. Chỉ người có nghề mới được làm, và phải đứng xa miệng nồi.', 'A puffing drum holds very high pressure. It is work for trained people, and bystanders must keep well away.'),
            { svg: figP3, alt: q('Hai hạt gạo.', 'Two grains of rice.') }),
          {
            id: 'p12pk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bình cứng, kín chứa khí ở 300 K, áp suất 3 atm. Đun tới 600 K thì áp suất bao nhiêu atm?', 'A rigid sealed can holds gas at 300 K and 3 atm. Heated to 600 K, what is its pressure in atm?'),
            figure: { svg: figP4, alt: q('Bình khí kín.', 'A sealed can of gas.') },
            answer: 6, tolerance: 0, unit: q('atm', 'atm'),
            commonErrors: [
              { value: 1.5, feedback: q('Con chia ngược. Nóng hơn thì áp suất phải tăng.', 'Upside down. Hotter means more pressure.') },
              { value: 303, feedback: q('Con cộng phần nhiệt độ tăng thêm vào áp suất.', 'You added the rise in temperature to the pressure.') }
            ],
            wrongFeedback: q('Nhiệt độ tuyệt đối tăng mấy lần?', 'How many times higher is the absolute temperature?'),
            hint: q('Thể tích giữ nguyên thì p tỉ lệ với T.', 'At fixed volume, p goes with T.'),
            explain: q('Trong hột bắp, áp suất tăng còn mạnh hơn vậy, vì nước hoá hơi làm số phân tử khí nhiều lên nữa.', 'Inside a kernel the pressure climbs even more, since boiling water keeps adding gas molecules.')
          },
          {
            id: 'p12pk-p5', type: 'order', kind: 'predict',
            prompt: q('Từ hột cứng tới bông bắp: xếp thứ tự.', 'From hard kernel to fluffy flake: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nước trong hột hoá hơi', 'Water inside turns to steam') },
              { text: q('Áp suất tăng, vỏ căng cứng', 'Pressure climbs, the hull strains') },
              { text: q('Vỏ vỡ, áp suất tụt', 'The hull breaks, pressure drops') },
              { text: q('Tinh bột phồng lên rồi nguội cứng', 'Starch foams up, then sets as it cools') }
            ],
            wrongFeedback: q('Vỏ phải vỡ rồi ruột mới phồng ra được.', 'The hull must break before the inside can swell.'),
            hint: q('Hoá hơi, căng, vỡ, phồng.', 'Steam, strain, break, foam.'),
            explain: q('Cả chuyện vỏ vỡ và phồng ra chỉ mất chưa tới một phần mười giây.', 'Breaking and foaming take less than a tenth of a second.')
          },
          mc('p12pk-p6', 'compute',
            q('Con rang 200 hột, còn lại 14 hột không nổ. Bao nhiêu phần trăm số hột đã nổ?', 'You heat 200 kernels and 14 are left unpopped. What percentage popped?'),
            [
              [q('93%', '93%'), q('186 hột nổ trên 200 hột.', '186 popped out of 200.'), true],
              [q('7%', '7%'), q('Đó là phần không nổ.', 'That is the share that did not pop.')],
              [q('86%', '86%'), q('Con lấy 100 trừ 14, mà có tới 200 hột.', 'You did 100 − 14, but there were 200 kernels.')],
              [q('186%', '186%'), q('Đó là số hột, không phải phần trăm.', 'That is a number of kernels, not a percentage.')]
            ],
            q('Muốn so hai loại bắp thì phải so phần trăm, vì số hột trong mỗi mẻ khác nhau.', 'To compare two brands, compare percentages, since batches differ in size.'),
            { svg: figP6, alt: q('Bông bắp và một hột còn sót.', 'A flake and one leftover kernel.') })
        ]
      },
      apply: {
        intro: q('Nồi bắp đang nổ, chai nước ngọt bị lắc, và chai xịt cạnh bếp.', 'A popping pot, a shaken bottle, and a spray can by the stove.'),
        questions: [
          mc('p12pk-a1', 'real-world',
            q('Nồi bắp đang nổ lốp bốp. Em con với tay định mở nắp nhìn cho đã. Con làm gì?', 'The popcorn is popping away. Your little sibling reaches to lift the lid for a look. What do you do?'),
            [
              [q('Giữ nắp, nhờ người lớn tắt bếp, chờ im hẳn rồi mới mở nghiêng ra xa mặt', 'Keep the lid on, have an adult turn off the heat, wait for silence, then tilt it open away from the face'), q('Dầu nóng và hột bắp bắn ra có thể làm bỏng mắt.', 'Hot oil and kernels can fly out and burn an eye.'), true],
              [q('Mở hé cho em xem', 'Open it a crack'), q('Hột bắp bay qua khe nhỏ được không?', 'Can a kernel fly through a small gap?')],
              [q('Mở hẳn ra, vì hột bắp nhẹ như bông nên dù có trúng vào mặt thì cũng chỉ thấy nhột nhột như lông gà', 'Take it right off, since popcorn is light as fluff and on your face would just tickle like a feather'), q('Lúc chưa nổ hột ấy nóng cỡ nào?', 'How hot is a kernel just before it pops?')],
              [q('Dội nước vào nồi', 'Pour water in the pot'), q('Nước gặp dầu sôi thì sao?', 'What does water do in boiling oil?')]
            ],
            q('Nếu bị bỏng: xả nước mát chảy nhẹ chừng 20 phút, đừng bôi kem đánh răng. Bỏng mắt thì đi bệnh viện ngay.', 'For a burn: cool running water for about 20 minutes, never toothpaste. For a burnt eye, go to hospital at once.'),
            { svg: figA1, alt: q('Nồi bắp đang nổ.', 'A popping pot.') }),
          mc('p12pk-a2', 'connect',
            q('Lắc mạnh chai nước ngọt rồi vặn nắp: bọt phun ào ra. Giống điều gì trong bài?', 'Shake a bottle of fizzy drink and twist off the cap: foam gushes out. What in the lesson is this like?'),
            [
              [q('Hột bắp nằm im trong nước sôi', 'A kernel sitting in boiling water'), q('Chai có nằm im sau khi mở không?', 'Is the bottle quiet once opened?')],
              [q('Hột bắp phơi nắng khô đi', 'A kernel drying in the sun'), q('Có thứ gì khô đi ở đây không?', 'Does anything dry out here?')],
              [q('Cất bắp trong hũ kín', 'Keeping corn in a sealed jar'), q('Nắp đang đóng hay vừa mở?', 'Is the cap closed, or just opened?')],
              [q('Lúc vỏ hết giữ được, ruột sủi thành khối xốp', 'The moment the hull gives way and the inside froths up'), q('Vặn nắp giống như vỏ vỡ: áp suất tụt đột ngột.', 'Opening the cap is the hull breaking: a sudden drop in pressure.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: khí trong chai là CO₂ tan sẵn. Trong hột bắp là nước lỏng nóng biến thành hơi.', 'The picture breaks at one point: the gas in the bottle is dissolved CO₂. In a kernel, hot liquid water turns to steam.'),
            { svg: figA2, alt: q('Chai nước ngọt trào bọt.', 'A foaming bottle.') }),
          {
            id: 'p12pk-a3', type: 'open', kind: 'explain',
            prompt: q('Dì đặt chai xịt phòng ngay cạnh bếp ga đang nấu, nói: “Còn chút xíu à, không sao đâu.” Con nói gì với dì?', 'Your aunt keeps an air-freshener can right beside the lit gas stove and says, “It’s nearly empty, no harm.” What do you say?'),
            figure: { svg: figA3, alt: q('Chai xịt cạnh ngọn lửa.', 'A spray can beside a flame.') },
            points: [
              q('Nói lễ phép, xin dời chai ra xa bếp ngay.', 'Politely ask to move the can away at once.'),
              q('Nói lí do: chai kín, nóng lên thì áp suất tăng, có thể nổ, và khí trong đó dễ cháy.', 'Give the reason: heat raises the pressure in a sealed can, it may burst, and its gas can burn.'),
              q('Nói rõ gần hết vẫn nguy: bên trong còn khí.', 'Make clear that nearly empty is still risky: gas remains inside.')
            ],
            model: q('Dì ơi, cho con dời chai xịt ra xa bếp nha. Chai kín mà nóng lên thì khí bên trong ép mạnh dần, tới lúc vỏ không chịu nổi là nổ, giống hột bắp đó dì. Khí đẩy trong chai lại dễ cháy nữa. Gần hết thì nó vẫn còn khí. Con để lên kệ chỗ mát.', 'Auntie, may I move the spray away from the stove? When a sealed can gets hot, the gas inside pushes harder until the metal gives way, just like popcorn. The gas in it can also catch fire. Even nearly empty, it still holds gas. I will put it on a cool shelf.'),
            explain: q('Vỏ chai xịt nào cũng ghi: không để quá 50 °C, không đục, không đốt. Đừng để trong xe đậu nắng.', 'Spray cans say it: keep below 50 °C, do not pierce or burn. Never leave one in a car in the sun.')
          }
        ],
        mission: q('Nhờ người lớn rang hai mẻ, có đậy nắp: 20 hột lành, và 20 hột được người lớn cắt sẵn một vết nhỏ trên vỏ. Đếm số hột nổ mỗi mẻ. Đoán trước khi rang. Hai mẻ khác nhau vì sao?', 'Have an adult pop two batches with the lid on: 20 whole kernels, and 20 whose hulls the adult has nicked. Count how many pop in each. Guess first. Why do they differ?')
      },
      review: {
        cards: [
          { id: 'p12pk-r1', front: q('Thứ gì đẩy vỡ vỏ hột bắp?', 'What bursts the hull?'), back: q('Hơi nước bị nhốt bên trong.', 'Steam trapped inside.') },
          { id: 'p12pk-r2', front: q('Vì sao có hột không nổ?', 'Why do some never pop?'), back: q('Vỏ bị hở, hoặc hột quá khô.', 'The hull leaks, or the kernel is too dry.') },
          { id: 'p12pk-r3', front: q('Vì sao bông bắp xốp?', 'Why is a flake fluffy?'), back: q('Hơi nước nở ra thổi tinh bột thành bọt rồi nguội cứng.', 'Expanding steam blows starch into foam, which sets.') },
          { id: 'p12pk-r4', front: q('Khí kín nóng lên thì áp suất ra sao?', 'What happens to trapped gas when heated?'), back: q('Áp suất tăng.', 'Its pressure rises.') },
          { id: 'p12pk-r5', front: q('Vì sao không để chai xịt gần bếp?', 'Why keep spray cans off the stove?'), back: q('Nóng lên, áp suất tăng, chai có thể nổ.', 'Heat raises the pressure and it may burst.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
