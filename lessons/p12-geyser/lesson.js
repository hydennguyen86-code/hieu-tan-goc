/* Lesson: p12-geyser — Mạch nước phun: áp suất, điểm sôi, hoá hơi bùng (Vật lí 12, vật lí nhiệt, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-geyser/vent-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', EA = '#d6a55c', WA = '#7dd3fc';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function shaft(c) { return rect(56, 38, 96, 62, EA, 4) + '<path d="M96,38 V56 L84,72 V94 H124 V72 L112,56 V38 Z" fill="' + (c || WA) + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function lava() { return path('M60,97 H148', '#ef4444', 6); }
  function spout(x, y) { return path('M' + x + ',' + y + ' V' + (y - 46) + ' M' + (x - 6) + ',' + y + ' Q' + (x - 8) + ',' + (y - 30) + ' ' + (x - 22) + ',' + (y - 40) + ' M' + (x + 6) + ',' + y + ' Q' + (x + 8) + ',' + (y - 30) + ' ' + (x + 22) + ',' + (y - 40), '#38bdf8', 5); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(56, 74, 96, 24, EA, 3) + spout(104, 72) + sep(170) + ques(285, 84), 126);

  /* learning part 1 */
  var figHeat = centred(shaft() + lava(), 96);
  var figWeight = centred(rect(66, 24, 34, 74, WA, 3) + path('M83,30 V50 M76,43 L83,50 L90,43', INK, 3) + path('M116,34 V48 M110,42 L116,48 L122,42', BL, 3) + path('M132,34 V92 M120,78 L132,93 L144,78', RD, 6), 94);
  var figLiquid = centred(rect(72, 26, 14, 60, '#fff', 7) + ball(79, 92, 11, RD) + rect(76, 40, 6, 50, RD, 1, RD, 1) + path('M66,52 H92', INK, 3) + path('M124,30 Q136,48 134,58 Q132,70 122,70 Q112,68 112,58 Q112,48 124,30 Z', BL, 4), 100);

  /* learning part 2 */
  var figTrap = centred(shaft() + ball(97, 78, 5, '#fff') + ball(110, 82, 5, '#fff') + ball(104, 66, 5, '#fff') + ball(104, 53, 4, '#fff') + path('M92,34 Q80,28 72,34 M116,34 Q128,28 136,34', '#38bdf8', 5), 96);
  var figDrop = centred(rect(60, 58, 34, 40, WA, 3) + path('M60,30 V58 M94,30 V58', INK, 3) + path('M124,30 V88 M110,74 L124,90 L138,74', GN, 6), 100);
  var figFlash = centred(shaft('#e0f2fe') + ball(94, 84, 6, '#fff') + ball(108, 78, 6, '#fff') + ball(116, 88, 5, '#fff') + ball(103, 66, 5, '#fff') + path('M104,36 V18 M98,36 Q94,24 84,20 M110,36 Q114,24 124,20', '#38bdf8', 5), 96);

  /* learning part 3 */
  var figCycle = centred(path('M104,32 Q136,34 138,62 M128,54 L138,64 L148,54 M132,82 Q104,104 78,84 M80,96 L77,83 L90,84 M70,62 Q70,38 90,33', BL, 5), 91);
  var figPlant = centred(ball(104, 60, 28, '#e2e8f0') + path('M104,60 L104,36 M104,60 L125,72 M104,60 L83,72', INK, 6) + ball(104, 60, 6, '#fff'), 96);

  /* questions */
  var figC1 = card(rect(66, 26, 34, 72, WA, 3) + path('M62,48 H104', RD, 4) + path('M126,62 V34 M118,43 L126,33 L134,43', GN, 5) + sep(158) + ques(279, 84), 126);
  var figC2 = card(rect(60, 28, 32, 68, WA, 3) + path('M116,82 Q106,70 116,58 Q126,46 116,34 M136,82 Q126,70 136,58 Q146,46 136,34', GY, 5) + sep(164) + ques(282, 84), 126);
  var figP1 = card(rect(74, 26, 14, 60, '#fff', 7) + ball(81, 92, 11, RD) + rect(78, 34, 6, 56, RD, 1, RD, 1) + path('M112,44 H140 M112,60 H132 M112,76 H140', INK, 3) + sep(162) + ques(281, 84), 126);
  var figP2 = card(ball(78, 62, 16, WA) + path('M102,56 H116 M102,68 H116', INK, 4) + ball(140, 62, 16, '#fff') + sep(174) + ques(287, 84), 126);
  var figP3 = card(rect(56, 78, 96, 20, EA, 3) + '<path d="M72,78 Q78,58 94,60 V78 Z M136,78 Q130,58 114,60 V78 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(170) + ques(285, 84), 126);
  var figP4 = card(rect(70, 26, 40, 72, WA, 3) + path('M128,28 V96 M121,36 L128,28 L135,36 M121,88 L128,96 L135,88', INK, 3) + sep(158) + ques(279, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(64, 34, 44, 62, '#bae6fd', 5) + path('M118,44 Q126,38 134,44 Q142,50 150,44 M118,64 Q126,58 134,64 Q142,70 150,64 M118,84 Q126,78 134,84 Q142,90 150,84', OR, 4) + sep(170) + ques(285, 84), 126);
  var figA1 = card(rect(64, 54, 76, 42, '#cbd5e1', 8) + path('M60,52 H144 M102,50 V40', INK, 5) + path('M150,64 H158 M46,64 H54', INK, 5) + path('M96,36 Q90,30 96,24 M108,36 Q102,30 108,24', GY, 3.5) + sep(176) + ques(288, 84), 126);
  var figA2 = card('<path d="M92,44 H112 V54 Q126,60 126,72 V96 H78 V72 Q78,60 92,54 Z" fill="#92400e" stroke="' + INK + '" stroke-width="3"/>' + ball(90, 32, 6, '#fff') + ball(104, 26, 6, '#fff') + ball(116, 34, 6, '#fff') + sep(150) + ques(275, 84), 126);
  var figA3 = card('<ellipse cx="104" cy="82" rx="46" ry="14" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>' + ball(92, 80, 4, '#fff') + ball(112, 84, 4, '#fff') + path('M82,58 Q74,48 82,38 M104,58 Q96,48 104,38 M126,58 Q118,48 126,38', GY, 4) + sep(170) + ques(285, 84), 126);
  var figSummary = centred(shaft('#e0f2fe') + ball(94, 84, 6, '#fff') + ball(108, 78, 6, '#fff') + path('M104,36 V18 M98,36 Q94,24 84,20 M110,36 Q114,24 124,20', '#38bdf8', 5), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-geyser',
    version: 1,
    minutes: 45,
    summary: q('Dưới sâu, nước bị ép nên nóng hơn 100 °C vẫn chưa sôi. Khi bớt bị ép, nó sôi bùng một lượt, hơi nở ra đẩy cột nước vọt lên.', 'Deep water is pressed, so it stays liquid above 100 °C. When the pressing eases it flashes into steam, which swells and shoots the water up.'),
    terms: [q('áp suất', 'pressure'), q('điểm sôi', 'boiling point'), q('nhiệt hoá hơi', 'heat of vaporisation'), q('địa nhiệt', 'geothermal heat')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Địa Cầu Có Chuyện', verified: '2026-12-27', title: q('Vì sao mạch nước Old Faithful phun đều như có đồng hồ?', 'Why does Old Faithful erupt like clockwork? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Rg-Ur6HEqho' },
      { kind: 'video', lang: 'en', source: 'Map & Motives', verified: '2026-12-27', title: q('Mạch nước phun hoạt động ra sao? (tiếng Anh)', 'How do geysers work?'), url: 'https://www.youtube.com/watch?v=K80qzkBoO68' }
    ],
    steps: {
      hook: {
        scenario: q('Ở công viên Yellowstone có một cái lỗ im re hơn cả tiếng đồng hồ. Rồi nó bỗng phun cột nước sôi cao hơn toà nhà mười tầng. Vài phút sau lại im.', 'In Yellowstone Park there is a hole that stays silent for over an hour. Then it shoots up boiling water higher than a ten-storey building. Minutes later it is silent again.'),
        prompt: q('Cái gì đẩy nước lên?', 'What throws the water up?'),
        figure: { svg: figHook, alt: q('Cột nước phun từ mặt đất.', 'A column of water from the ground.') },
        options: [
          { text: q('Một cái máy bơm ngầm', 'A hidden pump') },
          { text: q('Thuỷ triều dưới đất', 'Tides underground') },
          { text: q('Nước quá nóng bỗng sôi bùng', 'Very hot water that suddenly boils') }
        ],
        answer: 2,
        reveal: q('Dưới sâu, nước bị cả cột nước bên trên đè, nên nóng hơn 100 °C vẫn chưa sôi. Khi một ít nước tràn ra khỏi miệng, sức đè giảm. Khối nước nóng sẵn ấy sôi bùng cùng lúc. Hơi nở ra gấp hơn nghìn lần và đẩy tất cả lên trời. Phun xong, ống đầy lại từ từ.', 'Deep down, the water is pressed by all the water above, so it is hotter than 100 °C and still not boiling. When a little spills from the mouth, the pressing eases. That hot water boils all at once. The steam swells over a thousand times and throws everything into the sky. Then the pipe slowly refills.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-geyser/vent-lab',
        tasks: [
          { id: 'p12gy-t1', auto: true, text: q('Mở Điểm sôi đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does boiling go. Get 4 cases right on the first guess.') },
          { id: 'p12gy-t2', auto: true, text: q('Mở Cái lỗ trên mặt đất. Đoán đúng ngay lần đầu ở 4 câu.', 'Open A hole in the ground. Get 4 cases right on the first guess.') },
          { id: 'p12gy-t3', auto: false, text: q('Nhìn một nồi nước nhỏ lúc người lớn đun. Bọt đầu tiên xuất hiện ở đâu: mặt nước, giữa nồi hay đáy? Đứng xa bếp, kể rồi đánh dấu.', 'Watch a small pot while an adult heats water. Where do the first bubbles appear: at the top, in the middle or at the bottom? Stand well back, tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nồi nước dưới lòng đất', 'A pot under the ground'), items: [
              { svg: figHeat, alt: q('Ống nước trên lớp đá nóng đỏ.', 'A water pipe above red-hot rock.'), text: q('Mưa và tuyết tan **ngấm xuống sâu**, gặp **đá nóng** gần khối magma. Nước được **nung từ dưới lên**.', 'Rain and melted snow **seep down** to **hot rock** near magma. The water is **heated from below**.') },
              { svg: figWeight, alt: q('Cột nước, mũi tên ngắn ở trên, dài ở dưới.', 'A column of water, short arrow and long arrow.'), text: q('Càng xuống sâu, cột nước bên trên càng **nặng**, nên **áp suất** càng **lớn**.', 'The deeper you go, the **heavier** the water above, and the **higher** the **pressure**.') },
              { svg: figLiquid, alt: q('Nhiệt kế vượt vạch, giọt nước vẫn lỏng.', 'A thermometer past its mark, water still liquid.'), text: q('Áp suất lớn thì **điểm sôi cao hơn**. Nước dưới đó **nóng hơn 100 °C** mà vẫn **lỏng**.', 'High pressure means a **higher boiling point**. Down there water is **hotter than 100 °C** and still **liquid**.') }
          ] },
          { type: 'check', question: mc('p12gy-c1', 'predict',
            q('Dưới sâu, nước đang nóng 112 °C mà chưa sôi. Bỗng nhiều nước phía trên tràn đi mất. Nước dưới đó sẽ ra sao?', 'Deep down, water is at 112 °C and not boiling. Suddenly much of the water above it spills away. What will the deep water do?'),
            [
              [q('Nguội đi rồi thôi', 'It cools and that is all'), q('Đang nóng hơn điểm sôi mới thì nó làm gì?', 'It is hotter than its new boiling point: what then?')],
              [q('Sôi lên ngay, dù không ai đun thêm', 'It boils at once, with no extra heating'), q('Bớt bị ép thì điểm sôi tụt xuống dưới nhiệt độ của nó.', 'Pressed less, its boiling point drops below its temperature.'), true],
              [q('Vẫn y như cũ', 'Nothing changes'), q('Lực đè lên nó có còn như trước không?', 'Is it still pressed as before?')],
              [q('Đông thành đá, vì mất bạn bên trên thì nước dưới buồn quá nên lạnh ngắt cả người và cứng đờ lại', 'It freezes, for with its friends above all gone the deep water is so sad that it turns ice cold and stiff'), q('Nước có thể đi từ rất nóng tới đóng băng ngay như vậy không?', 'Can very hot water jump straight to ice?')]
            ],
            q('Chính khoảnh khắc này làm mạch nước phun bắt đầu.', 'This very moment is what sets a geyser off.'),
            { svg: figC1, alt: q('Cột nước mất phần trên.', 'A column of water losing its top.') }) },
          { type: 'chain', title: q('Giây phút bùng lên', 'The moment it goes'), items: [
              { svg: figTrap, alt: q('Bọt hơi kẹt ở chỗ ống hẹp.', 'Bubbles stuck where the pipe narrows.'), text: q('Bọt hơi đầu tiên **kẹt** ở chỗ ống **hẹp**. Chúng đội nước lên, một ít **tràn ra miệng**.', 'The first steam bubbles **stick** where the pipe is **narrow**. They lift the water and a little **spills over**.') },
              { svg: figDrop, alt: q('Cột nước thấp đi, mũi tên chỉ xuống.', 'A lower column, an arrow down.'), text: q('Bớt nước thì **áp suất bên dưới tụt**. **Điểm sôi** cũng **tụt theo**.', 'Less water above means the **pressure below falls**. The **boiling point falls** with it.') },
              { svg: figFlash, alt: q('Bọt đầy ống, nước vọt lên.', 'Bubbles fill the pipe, water shoots up.'), text: q('Cả khối nước nóng sẵn **sôi cùng lúc**. Hơi chiếm chỗ **gấp hơn nghìn lần** nước lỏng, **đẩy** nước vọt lên.', 'All that hot water **boils at once**. Steam takes **over a thousand times** the room of liquid and **drives** the water up.') }
          ] },
          { type: 'check', question: mc('p12gy-c2', 'explain',
            q('Lúc mạch nước phun, chỉ một phần nhỏ nước hoá hơi, còn lại vẫn là nước lỏng. Vì sao không hoá hơi hết?', 'When a geyser erupts, a small part of the water turns to steam and the rest stays liquid. Why not all of it?'),
            [
              [q('Vì hết chỗ cho hơi', 'There is no room for more steam'), q('Trên miệng ống là gì?', 'What is above the mouth of the pipe?')],
              [q('Vì nước dưới đất nặng hơn', 'Groundwater is heavier'), q('Nước ngầm có khác gì về nhiệt hoá hơi không?', 'Does groundwater need a different heat to vaporise?')],
              [q('Hoá hơi tốn rất nhiều nhiệt, nên phần còn lại nguội xuống điểm sôi rồi thôi', 'Turning to steam uses so much heat that the rest cools to the boiling point and stops'), q('Nhiệt dư chỉ đủ cho một phần nhỏ.', 'The spare heat is enough for a small part.'), true],
              [q('Vì những giọt nước nhút nhát sợ độ cao nên nhất định không chịu hoá hơi, chỉ có vài giọt gan dạ mới dám bay lên', 'Shy drops are afraid of heights and refuse to turn into steam, and just a few brave ones dare to fly up'), q('Phân tử nước có biết sợ không?', 'Can a water molecule be afraid?')]
            ],
            q('Nhờ vậy cột phun là hơi trộn với rất nhiều nước nóng, trông trắng xoá.', 'So the column is steam mixed with a lot of hot water, and it looks white.'),
            { svg: figC2, alt: q('Nước và hơi.', 'Water and steam.') }) },
          { type: 'chain', title: q('Rồi lại từ đầu', 'And round again'), items: [
              { svg: figCycle, alt: q('Ba mũi tên vòng tròn.', 'Three arrows in a ring.'), text: q('Phun xong, ống **gần rỗng**. Nước ngầm **chảy vào**, được nung lại. Mạch **Old Faithful** lặp lại sau khoảng **90 phút**.', 'Afterwards the pipe is **nearly empty**. Groundwater **flows in** and is heated again. **Old Faithful** repeats about every **90 minutes**.') },
              { svg: figPlant, alt: q('Cánh tua bin quay.', 'A turbine turning.'), text: q('Người ta cũng khoan tới **nước nóng sâu**, cho hơi **quay tua bin**. Đó là **điện địa nhiệt**.', 'People also drill to **deep hot water** and let the steam **turn a turbine**. That is **geothermal power**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ một ống thẳng. Dưới đất thật có nhiều khoang và nhánh, nên mỗi mạch có nhịp riêng, có mạch rất thất thường.', 'We draw one straight pipe. Real ones have caverns and side branches, so each geyser has its own rhythm and some are very irregular.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nước đang bị ép bao nhiêu, và nếu bớt ép thì nó có sôi không?', 'Ask: how hard is the water pressed, and would it boil if that eased?') },
        keyPoints: [
          { svg: figLiquid, alt: q('Nóng mà lỏng.', 'Hot yet liquid.'), text: q('Bị ép mạnh thì điểm sôi cao hơn.', 'Pressed hard, water boils at a higher temperature.') },
          { svg: figDrop, alt: q('Tụt áp.', 'Pressure falls.'), text: q('Bớt nước bên trên, điểm sôi tụt xuống.', 'Less water above, a lower boiling point.') },
          { svg: figFlash, alt: q('Sôi bùng.', 'Flash boiling.'), text: q('Hơi nở hơn nghìn lần, đẩy nước lên.', 'Steam swells over a thousand times and pushes.') }
        ],
        links: [
          { lesson: 'p12-states', note: q('Con đã biết điểm sôi đổi theo áp suất. Mạch nước phun là chỗ thiên nhiên cho thấy điều đó rõ nhất.', 'You know the boiling point changes with pressure. A geyser is where nature shows it best.') },
          { lesson: 'p12-latent', note: q('Con đã biết hoá hơi cần nhiều nhiệt. Vì vậy chỉ một phần nhỏ nước thành hơi trong mỗi lần phun.', 'You know turning to steam takes much heat. That is why just a small part of the water does so in each burst.') }
        ]
      },
      practice: {
        questions: [
          mc('p12gy-p1', 'find-error',
            q('Bạn nói: “Nước lỏng thì không bao giờ nóng quá 100 °C.” Nhầm ở đâu?', 'A friend says, “Liquid water can never be hotter than 100 °C.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Trong nồi áp suất, nước nóng tới đâu?', 'How hot does water get in a pressure cooker?')],
              [q('Phải nói là không quá 50 °C', 'It should say 50 °C'), q('Nước pha mì của con nóng hơn mức ấy không?', 'Is noodle water hotter than that?')],
              [q('Phải nói là chỉ nước mưa mới vậy, còn nước biển thì muốn nóng bao nhiêu cũng được vì nó ở ngoài khơi không ai đo', 'It should say rainwater, since the sea can get as hot as it likes far from shore where nobody measures it'), q('Nước biển có thoát khỏi quy luật sôi không?', 'Is the sea free of the laws of boiling?')],
              [q('Đó là điểm sôi ở áp suất ngoài trời; bị ép mạnh thì nước sôi ở mức cao hơn', 'That is the boiling point in open air; pressed harder, water boils at a higher one'), q('Điểm sôi đi theo áp suất.', 'The boiling point follows the pressure.'), true]
            ],
            q('Dưới đáy đại dương có miệng phun nóng hơn 300 °C mà nước vẫn không sôi, vì bị ép quá mạnh.', 'On the deep sea floor there are vents above 300 °C where the water does not boil, so hard is it pressed.'),
            { svg: figP1, alt: q('Nhiệt kế rất cao.', 'A thermometer reading high.') }),
          mc('p12gy-p2', 'what-if',
            q('Nếu hơi nước chỉ chiếm chỗ bằng đúng nước lỏng, mạch nước còn phun được không?', 'If steam took up just the same room as liquid water, could a geyser still erupt?'),
            [
              [q('Phun cao hơn', 'It would go higher'), q('Thứ gì đẩy cột nước lên?', 'What pushes the column up?')],
              [q('Phun y như cũ', 'Just as before'), q('Không nở ra thì lấy gì để đẩy?', 'With no swelling, what does the pushing?')],
              [q('Không, nước sôi nhưng chẳng có gì bị đẩy lên', 'No: the water boils, but nothing is pushed up'), q('Chính sự nở ra làm nên lực đẩy.', 'It is the swelling that pushes.'), true],
              [q('Được, vì mặt đất sẽ thương tình mà nâng cột nước lên giùm cho du khách đỡ thất vọng khi đi đường xa', 'Yes, as the ground would kindly lift the water itself to spare visitors who came a long way'), q('Mặt đất có biết ai đang đứng xem không?', 'Does the ground know who is watching?')]
            ],
            q('Đầu máy hơi nước ngày xưa cũng chạy nhờ hơi nở ra và đẩy pít tông.', 'Old steam engines ran the same way: steam swelled and pushed a piston.'),
            { svg: figP2, alt: q('Giọt nước và lượng hơi bằng nhau.', 'A drop and an equal amount of steam.') }),
          mc('p12gy-p3', 'explain',
            q('Quanh miệng mạch nước phun thường có một vành đá trắng xám cao dần theo năm tháng. Vì sao?', 'Round the mouth of a geyser there is often a grey-white rim of rock that grows year by year. Why?'),
            [
              [q('Muối do du khách rắc', 'Salt sprinkled by visitors'), q('Trước khi có du khách thì vành ấy có chưa?', 'Was the rim there before any visitors?')],
              [q('Nước nóng mang silica hoà tan; nguội đi thì chất ấy đọng lại', 'Hot water carries dissolved silica; as it cools, the silica is left behind'), q('Nước nóng hoà tan được nhiều hơn nước nguội.', 'Hot water dissolves more than cool water.'), true],
              [q('Băng không chịu tan', 'Ice that will not melt'), q('Cạnh nước sôi thì băng còn được không?', 'Would ice last beside boiling water?')],
              [q('Xương cá', 'Fish bones'), q('Có cá sống trong nước sôi không?', 'Do fish live in boiling water?')]
            ],
            q('Lớp silica ấy cũng tráng kín thành ống, giúp ống chịu được áp suất.', 'That silica also lines the pipe and helps it hold the pressure.'),
            { svg: figP3, alt: q('Vành trắng quanh miệng lỗ.', 'A white rim round a hole.') }),
          {
            id: 'p12gy-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cứ xuống sâu 10 m nước thì áp suất tăng khoảng 1 atm. Trên mặt nước đã có sẵn 1 atm của không khí. Ở độ sâu 60 m, áp suất là bao nhiêu atm?', 'Every 10 m of water adds about 1 atm of pressure. At the surface there is already 1 atm from the air. What is the pressure, in atm, at a depth of 60 m?'),
            figure: { svg: figP4, alt: q('Cột nước và mũi tên đo độ sâu.', 'A column of water with a depth arrow.') },
            answer: 7, tolerance: 0, unit: q('atm', 'atm'),
            commonErrors: [
              { value: 6, feedback: q('Đó là phần do nước. Còn gì đang đè lên mặt nước nữa?', 'That is the water’s share. What else presses on the surface?') },
              { value: 600, feedback: q('Con nhân hai số. Có bao nhiêu đoạn như vậy trong cả độ sâu?', 'You multiplied. How many such steps are there in the whole depth?') }
            ],
            wrongFeedback: q('Đếm xem có bao nhiêu đoạn 10 m.', 'Count the steps of 10 m.'),
            hint: q('6 đoạn, cộng thêm phần không khí.', '6 steps, plus the air.'),
            explain: q('Ở áp suất ấy, nước phải nóng khoảng 165 °C mới sôi.', 'At that pressure water must reach about 165 °C to boil.')
          },
          {
            id: 'p12gy-p5', type: 'order', kind: 'predict',
            prompt: q('Một lần phun: xếp thứ tự.', 'One eruption: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đá nóng nung nước dưới sâu', 'Hot rock heats the deep water') },
              { text: q('Bọt hơi đội bớt nước tràn ra miệng', 'Steam bubbles push some water out of the top') },
              { text: q('Áp suất phía dưới tụt xuống', 'The pressure below falls') },
              { text: q('Nước sôi bùng, cột nước vọt lên', 'The water flashes to steam and shoots up') }
            ],
            wrongFeedback: q('Chưa đủ nóng thì chưa có bọt hơi.', 'No heat, no bubbles.'),
            hint: q('Nung, tràn, tụt, vọt.', 'Heat, spill, fall, shoot.'),
            explain: q('Điều lạ là cú phun lớn bắt đầu từ một chút nước tràn ra êm ả.', 'Oddly, the great burst starts with a little water quietly spilling over.')
          },
          mc('p12gy-p6', 'compute',
            q('5 kg nước nguội đi 12 °C. Mỗi kilôgam nước nguội một độ thì nhả ra 4,2 kJ. Tất cả nhả ra bao nhiêu nhiệt?', '5 kg of water cools by 12 °C. Each kilogram gives out 4.2 kJ for every degree. How much heat is given out in all?'),
            [
              [q('252 kJ', '252 kJ'), q('5 nhân 12 nhân 4,2.', '5 times 12 times 4.2.'), true],
              [q('50,4 kJ', '50.4 kJ'), q('Đó là của một kilôgam thôi.', 'That is for one kilogram.')],
              [q('60 kJ', '60 kJ'), q('Con mới nhân hai số. Còn số nào chưa dùng?', 'You used two numbers. Which one is left?')],
              [q('21 kJ', '21 kJ'), q('Đó là khi nguội một độ. Nước nguội mấy độ?', 'That is for one degree. How many degrees was it?')]
            ],
            q('Muốn hoá hơi 1 kg nước phải cần khoảng 2300 kJ. Vì vậy chừng ấy nhiệt chỉ làm bay hơi khoảng một phần mười kilôgam.', 'Turning 1 kg of water to steam takes about 2300 kJ, so this heat makes just about a tenth of a kilogram of steam.'),
            { svg: figP6, alt: q('Khối nước toả nhiệt.', 'A block of water giving off heat.') })
        ]
      },
      apply: {
        intro: q('Cái nồi áp suất, chai nước ngọt bị lắc, và khu suối nước nóng.', 'A pressure cooker, a shaken bottle, and a hot spring.'),
        questions: [
          mc('p12gy-a1', 'real-world',
            q('Nồi áp suất hầm xương vừa tắt bếp, van còn xì hơi. Anh con đang đói, định vặn nắp ra liền. Con nói gì?', 'The pressure cooker has just been turned off and its valve is still hissing. Your hungry brother is about to twist off the lid. What do you say?'),
            [
              [q('Khoan mở: đợi xả hết hơi, van tụt xuống rồi hãy mở', 'Wait: let the steam out until the valve drops, then open it'), q('Mở lúc này thì nước trong nồi sôi bùng ra mặt.', 'Open it now and the water inside flashes into your face.'), true],
              [q('Mở thật nhanh, vì mở nhanh thì hơi nước không kịp nhận ra nắp đã mở nên sẽ ở yên trong nồi', 'Open it very fast, since then the steam will not notice that the lid is off and will stay in the pot'), q('Hơi đang bị nén thì chờ ai cho phép?', 'Does squeezed steam wait for permission?')],
              [q('Lấy khăn bịt van lại rồi mở', 'Stuff a cloth on the valve, then open'), q('Bịt van thì áp suất tăng hay giảm?', 'Does blocking the valve raise or lower the pressure?')],
              [q('Bật bếp lại cho nóng', 'Turn the stove back on'), q('Nóng thêm thì có an toàn hơn không?', 'Is hotter safer?')]
            ],
            q('Nồi áp suất tốt có chốt không cho vặn nắp khi còn áp. Đừng bao giờ cố cạy.', 'A good cooker has a lock that holds the lid while there is pressure. Never force it.'),
            { svg: figA1, alt: q('Nồi áp suất đang xì hơi.', 'A pressure cooker letting off steam.') }),
          mc('p12gy-a2', 'connect',
            q('Chai nước ngọt bị lắc, vừa bật nắp thì bọt trào ra ướt cả áo. Giống điều gì trong bài?', 'A bottle of fizzy drink is shaken; the cap pops and foam pours over your shirt. What in the lesson is this like?'),
            [
              [q('Đá nóng nung nước ngầm', 'Hot rock heating groundwater'), q('Chai nước ngọt có được đun không?', 'Was the bottle heated?')],
              [q('Vành silica quanh miệng', 'The silica rim'), q('Có chất rắn nào đọng lại ở miệng chai không?', 'Is any solid left at the mouth?')],
              [q('Nước ngầm chảy vào cho đầy lại', 'Groundwater refilling the pipe'), q('Chai có tự đầy lại không?', 'Does the bottle refill itself?')],
              [q('Sức ép giảm đột ngột nên bọt sinh ra khắp khối chất lỏng', 'A sudden loss of pressure, so that bubbles form all through the liquid'), q('Bọt nở ra và đẩy chất lỏng ra ngoài.', 'The bubbles swell and drive the liquid out.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bọt trong chai là khí CO₂ thoát ra khỏi nước, chai vẫn lạnh. Bọt dưới đất là chính nước hoá hơi.', 'The picture breaks at one point: the bottle’s bubbles are CO₂ leaving a cold drink. Underground, the bubbles are the water itself as steam.'),
            { svg: figA2, alt: q('Chai nước ngọt trào bọt.', 'A bottle foaming over.') }),
          {
            id: 'p12gy-a3', type: 'open', kind: 'explain',
            prompt: q('Cả lớp đi khu suối khoáng nóng. Một bạn rủ con trèo qua hàng rào, ra chỗ nước đang sôi lục bục để chụp hình và nhúng chân. Con nói gì?', 'Your class visits some hot springs. A friend wants to climb the fence with you, take photos by the bubbling water and dip your feet in. What do you say?'),
            figure: { svg: figA3, alt: q('Hồ nước nóng bốc hơi.', 'A steaming hot pool.') },
            points: [
              q('Nói nguy hiểm của nước: gần điểm sôi, chạm vào là bỏng nặng.', 'The water: near boiling, one touch means a bad burn.'),
              q('Nói nguy hiểm của đất: quanh hồ có khi chỉ là lớp vỏ mỏng, dễ sụp.', 'The ground: round the pool it may be a thin crust that gives way.'),
              q('Đề nghị: ở sau rào, ngâm chân ở hồ cho phép; bỏng thì xả nước mát, gọi người lớn.', 'Suggest: stay behind the fence, use the bathing pool; cool any burn and call an adult.')
            ],
            model: q('Đừng trèo qua. Nước sôi lục bục vậy gần trăm độ, chạm vào là bỏng nặng liền. Đất quanh đó có khi chỉ là lớp vỏ mỏng, đạp lên là sụp xuống nước nóng. Mình đứng sau rào chụp cũng đẹp, rồi qua hồ ngâm chân có người trông. Lỡ ai bị bỏng thì xả nước mát 20 phút và gọi thầy cô.', 'Do not climb over. Water bubbling like that is close to a hundred degrees, and one touch means a bad burn. The ground round it may be a thin crust that drops you into hot water. Photos from behind the fence are just as good, and then we can go to the foot pool with staff. If anyone gets burnt, run cool water on it for 20 minutes and call a teacher.'),
            explain: q('Bỏng rộng, phồng rộp hay ở mặt, tay: vừa làm mát vừa gọi 115. Đừng bôi kem đánh răng hay nước mắm.', 'For a large or blistered burn, or one on the face or hands, cool it and call 115. Do not put on toothpaste or fish sauce.')
          }
        ],
        mission: q('Lấy một chai nước ngọt có ga, trong suốt, đừng lắc. Nhìn kĩ: đang có mấy bọt? Đoán trước: vặn hé nắp cho xì nhẹ thì bọt hiện ra ở đâu? Thử, rồi vặn chặt lại xem bọt có bớt không.', 'Take a clear bottle of fizzy drink and do not shake it. Look closely: how many bubbles are there? Guess first: if you just crack the cap, where will bubbles appear? Try it, then tighten the cap and see whether they fade.')
      },
      review: {
        cards: [
          { id: 'p12gy-r1', front: q('Vì sao nước sâu nóng hơn 100 °C mà chưa sôi?', 'Why can deep water pass 100 °C without boiling?'), back: q('Bị ép mạnh nên điểm sôi cao hơn.', 'It is pressed hard, so it boils higher.') },
          { id: 'p12gy-r2', front: q('Điều gì khởi động cú phun?', 'What sets off the burst?'), back: q('Một ít nước tràn ra, áp suất tụt.', 'A little water spills and the pressure falls.') },
          { id: 'p12gy-r3', front: q('Cái gì đẩy cột nước?', 'What pushes the column?'), back: q('Hơi nở gấp hơn nghìn lần.', 'Steam swelling over a thousand times.') },
          { id: 'p12gy-r4', front: q('Mạch nước phun cần ba thứ gì?', 'What three things does a geyser need?'), back: q('Nhiệt, nước và ống có chỗ hẹp.', 'Heat, water and a pipe with a narrow place.') },
          { id: 'p12gy-r5', front: q('Vì sao không mở nồi áp suất ngay?', 'Why not open a pressure cooker at once?'), back: q('Tụt áp đột ngột, nước sôi bùng.', 'The pressure drops and the water flashes.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
