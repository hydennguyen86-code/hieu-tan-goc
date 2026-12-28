/* Lesson: c12-epoxy — Keo epoxy hai thành phần: amine mở vòng, mạch lưới, toả nhiệt (Hoá học 12, polymer, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-epoxy/cure-lab'].model, D = M.draw;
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
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function tube(x, c) { return '<path d="M' + (x - 13) + ',98 V48 Q' + (x - 13) + ',40 ' + (x - 5) + ',38 V26 H' + (x + 5) + ' V38 Q' + (x + 13) + ',40 ' + (x + 13) + ',48 V98 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ring(x, y) { return '<path d="M' + x + ',' + (y - 13) + ' L' + (x + 14) + ',' + (y + 10) + ' H' + (x - 14) + ' Z" fill="none" stroke="' + INK + '" stroke-width="4"/>' + ball(x, y - 13, 7, '#f87171'); }
  function heat(x, y) { return path('M' + x + ',' + y + ' Q' + (x - 6) + ',' + (y - 7) + ' ' + x + ',' + (y - 14) + ' Q' + (x + 6) + ',' + (y - 21) + ' ' + x + ',' + (y - 28), OR, 4); }
  function net(x, y) { return path('M' + x + ',' + y + ' H' + (x + 72) + ' M' + x + ',' + (y + 24) + ' H' + (x + 72) + ' M' + x + ',' + (y + 48) + ' H' + (x + 72) + ' M' + (x + 12) + ',' + (y - 10) + ' V' + (y + 58) + ' M' + (x + 36) + ',' + (y - 10) + ' V' + (y + 58) + ' M' + (x + 60) + ',' + (y - 10) + ' V' + (y + 58), BL, 4); }
  function cup(x, c) { return '<path d="M' + (x - 20) + ',44 L' + (x - 15) + ',100 H' + (x + 15) + ' L' + (x + 20) + ',44 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(tube(72, '#93c5fd') + tube(106, '#fca5a5') + heat(140, 100) + sep(160) + ques(280, 84), 126);

  /* learning part 1 */
  var figRing = centred(ring(82, 66) + path('M100,76 H146', GY, 5), 93);
  var figOpen = centred(ball(72, 44, 10, '#93c5fd') + path('M80,52 L94,68 H148 M120,68 V50', INK, 4) + ball(120, 42, 8, '#f87171'), 95);
  var figNet = centred(net(64, 38), 100);

  /* learning part 2 */
  var figHot = centred(cup(84, '#c4b5fd') + heat(118, 94) + heat(136, 94), 98);
  var figRatio = centred(rect(64, 40, 26, 56, '#93c5fd', 3) + rect(106, 68, 26, 28, '#fca5a5', 3) + path('M56,100 H142', INK, 4), 101);
  var figSet = centred(net(58, 42) + heat(148, 96), 96);

  /* learning part 3 */
  var figFibre = centred(rect(58, 36, 90, 54, '#ddd6fe', 6) + path('M66,50 H140 M66,63 H140 M66,76 H140', INK, 4), 97);
  var figFloor = centred(rect(56, 74, 94, 24, '#cbd5e1', 2) + rect(56, 62, 94, 12, '#a78bfa', 2) + ball(102, 46, 12, '#fde047'), 97);

  /* questions */
  var figC1 = card(tube(98, '#93c5fd') + path('M126,56 L144,74 M144,56 L126,74', RD, 5) + sep(164) + ques(282, 84), 126);
  var figC2 = card(cup(76, '#c4b5fd') + rect(108, 90, 48, 9, '#c4b5fd', 2) + sep(174) + ques(287, 84), 126);
  var figP1 = card(rect(64, 74, 26, 22, '#93c5fd', 3) + rect(106, 30, 26, 66, '#fca5a5', 3) + path('M56,100 H142', INK, 4) + sep(162) + ques(281, 84), 126);
  var figP2 = card(cup(80, '#c4b5fd') + path('M112,62 H140 M126,48 V76 M116,52 L136,72 M136,52 L116,72', BL, 3.5) + sep(160) + ques(280, 84), 126);
  var figP3 = card(path('M56,84 L64,74 L72,84 L80,74 L88,84 L96,74 L104,84 L112,74 L120,84 L128,74 L136,84 L144,74', INK, 4) + path('M56,58 H144', '#a78bfa', 9) + sep(166) + ques(283, 84), 126);
  var figP4 = card(ball(100, 62, 14, '#93c5fd') + path('M90,51 L76,38 M110,51 L124,38 M90,73 L76,86 M110,73 L124,86', INK, 4) + sep(156) + ques(278, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(tube(74, '#93c5fd') + tube(108, '#fca5a5') + sep(146) + ques(273, 84), 126);
  var figA1 = card(path('M68,38 V92 H116 V38 Z', INK, 4) + path('M120,50 Q142,50 142,64 Q142,78 120,78', INK, 5) + path('M112,48 L124,52', RD, 5) + sep(166) + ques(283, 84), 126);
  var figA2 = card(ball(74, 38, 8, '#fcd9b6') + ball(126, 38, 8, '#fcd9b6') + ball(74, 88, 8, '#fcd9b6') + ball(126, 88, 8, '#fcd9b6') + ball(100, 63, 8, '#fcd9b6') + path('M81,45 L93,57 M119,45 L107,57 M81,81 L93,69 M119,81 L107,69', INK, 4) + sep(156) + ques(278, 84), 126);
  var figA3 = card('<path d="M70,98 V62 Q70,54 77,54 V34 Q83,28 88,34 V28 Q94,22 99,28 V32 Q105,27 110,34 V58 L120,50 Q128,50 126,58 L110,82 V98 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + ball(86, 72, 3.5, RD) + ball(98, 64, 3.5, RD) + ball(94, 84, 3.5, RD) + sep(158) + ques(279, 84), 126);
  var figSummary = centred(net(64, 38), 100);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-epoxy',
    version: 1,
    minutes: 45,
    summary: q('Hai ống keo epoxy để riêng thì lỏng. Trộn lại, amine mở các vòng epoxy và nối chúng thành một tấm lưới, vừa toả nhiệt vừa cứng lại.', 'Kept apart, two tubes of epoxy stay liquid. Mixed, the amine opens the epoxy rings and links them into one net, giving out heat as it sets.'),
    terms: [q('nhựa epoxy', 'epoxy resin'), q('chất đóng rắn', 'hardener'), q('mạch lưới', 'cross-linked network'), q('phản ứng toả nhiệt', 'exothermic reaction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nhat Phuong', verified: '2026-12-27', title: q('Keo hai thành phần: cách dùng tiết kiệm, hiệu quả trong nhà', 'Two-part glue: using it well at home (Vietnamese)'), url: 'https://www.youtube.com/watch?v=9vw99QG-gIY' },
      { kind: 'video', lang: 'en', source: 'Small Things', verified: '2026-12-27', title: q('Chuyện gì xảy ra khi nhựa gặp chất đóng rắn? (tiếng Anh)', 'What happens when resin meets hardener?'), url: 'https://www.youtube.com/watch?v=ErBSLgqQN28' }
    ],
    steps: {
      hook: {
        scenario: q('Hai ống keo để riêng thì sệt như mật ong suốt cả năm. Nặn ra trộn đều, chỉ lát sau đã cứng như đá, sờ còn thấy ấm.', 'Apart, two tubes of glue stay as runny as honey for a year. Squeeze them out and mix, and soon it is hard as stone, and warm to the touch.'),
        prompt: q('Vì sao nó cứng lại?', 'Why does it go hard?'),
        figure: { svg: figHook, alt: q('Hai ống keo và hơi ấm.', 'Two tubes of glue and some warmth.') },
        options: [
          { text: q('Nước trong keo bay đi', 'Water in the glue leaves') },
          { text: q('Keo nguội nên đông lại', 'The glue cools and freezes') },
          { text: q('Hai chất nối nhau thành lưới', 'The two link into a net') }
        ],
        answer: 2,
        reveal: q('Hai chất nối nhau thành lưới. Chẳng có gì bay đi, cũng chẳng có gì nguội xuống. Chất này mở các vòng nhỏ trong chất kia rồi bám vào. Cả triệu phân tử thành một tấm lưới, và nhiệt toả ra.', 'The two link into a net. Nothing leaves and nothing cools. One substance opens small rings in the other and holds on. Millions of molecules become one net, and heat comes out.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-epoxy/cure-lab',
        tasks: [
          { id: 'c12ep-t1', auto: true, text: q('Mở Cứng nhờ đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What makes it set. Get 4 cases right on the first guess.') },
          { id: 'c12ep-t2', auto: true, text: q('Mở Lưới hay mạch rời. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Net or loose chains. Get 4 cases right on the first guess.') },
          { id: 'c12ep-t3', auto: false, text: q('Tìm trong nhà ba thứ keo: hồ dán, băng keo, keo nến hay keo trong hộp đồ nghề. Đọc nhãn xem mỗi thứ dính nhờ khô, nhờ nguội hay nhờ phản ứng. Kể rồi đánh dấu.', 'Find three kinds of glue at home: paste, tape, hot-melt sticks or something in the toolbox. Read each label: does it work by drying, cooling or reacting? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mở vòng, nối lưới', 'Open the rings, tie the net'), items: [
              { svg: figRing, alt: q('Vòng ba cạnh có oxygen.', 'A three-sided ring with oxygen.'), text: q('**Nhựa epoxy** có những **vòng ba cạnh** gồm hai C và một O. Vòng nhỏ quá nên **căng**, rất muốn mở.', '**Epoxy resin** has **three-sided rings** of two C and one O. So small a ring is **strained** and ready to open.') },
              { svg: figOpen, alt: q('Vòng mở ra, gắn với chất kia.', 'The ring opens and joins the other part.'), text: q('**Chất đóng rắn** thường là **amine**. Nhóm –NH₂ tới, vòng **mở ra** và hai phân tử **gắn vào nhau**.', 'The **hardener** is often an **amine**. Its –NH₂ group arrives, the ring **opens** and the two molecules **join**.') },
              { svg: figNet, alt: q('Tấm lưới các mạch nối nhau.', 'A net of linked chains.'), text: q('Mỗi phân tử amine nối được **nhiều nhánh**. Nối mãi, tất cả thành một **mạch lưới** khổng lồ.', 'Each amine molecule can hold **several branches**. Link after link, it all becomes one giant **network**.') }
          ] },
          { type: 'check', question: mc('c12ep-c1', 'predict',
            q('Nặn riêng ống nhựa ra đĩa, không trộn gì, để qua đêm. Sáng ra nó thế nào?', 'You squeeze out the resin tube by itself, mix in nothing and leave it overnight. How is it in the morning?'),
            [
              [q('Cứng ngắc', 'Rock hard'), q('Có gì để mở các vòng ra không?', 'Is there anything to open the rings?')],
              [q('Vẫn sệt', 'Still syrupy'), q('Thiếu chất mở vòng thì không nối được.', 'With nothing to open the rings, no links form.'), true],
              [q('Bay hết', 'All evaporated'), q('Phân tử này nặng, có dễ bay hơi không?', 'These are heavy molecules. Do they fly off easily?')],
              [q('Cứng một nửa, vì mỗi ống giữ đúng một nửa độ cứng nên để riêng thì chỉ cứng được tới phân nửa thôi', 'Half hard, as each tube holds exactly half of the hardness and so by itself it can get just halfway there'), q('Độ cứng có nằm sẵn trong ống không?', 'Is hardness stored in a tube?')]
            ],
            q('Nhà máy chia làm hai ống chính vì vậy: để riêng thì giữ được cả năm.', 'That is why the maker uses two tubes: kept apart, they last for a year or more.'),
            { svg: figC1, alt: q('Một ống keo để riêng.', 'One tube by itself.') }) },
          { type: 'chain', title: q('Nóng, đúng tỉ lệ, cứng mãi', 'Hot, in ratio, set for good'), items: [
              { svg: figHot, alt: q('Ca keo toả nhiệt.', 'A cup of glue giving out heat.'), text: q('Mở vòng thì **toả nhiệt**. Vì thế keo đang cứng sờ thấy **ấm**.', 'Opening rings **gives out heat**. That is why setting glue feels **warm**.') },
              { svg: figRatio, alt: q('Hai cột cao thấp khác nhau.', 'Two columns of different height.'), text: q('Số vòng và số chỗ nối phải **vừa khớp**. Vì vậy phải đong đúng **tỉ lệ** ghi trên hộp.', 'Rings and linking places must **match in number**. So measure the **ratio** printed on the box.') },
              { svg: figSet, alt: q('Tấm lưới bị hơ nóng vẫn còn nguyên.', 'A net that stays whole in heat.'), text: q('Đã thành lưới thì đun nóng **không chảy lại** được. Đó là **nhựa nhiệt rắn**. Nóng quá, nó yếu đi rồi cháy.', 'Once a net, it **will not melt** again. It is a **thermoset**. Too hot, it weakens and then burns.') }
          ] },
          { type: 'check', question: mc('c12ep-c2', 'explain',
            q('Cùng một mẻ keo vừa trộn: để cả khối trong ca thì nóng tới bốc khói, trải mỏng trên khay thì chỉ âm ấm. Vì sao?', 'One freshly mixed batch: left as a lump in a cup it gets smoking hot, but spread thin on a tray it is just warm. Why?'),
            [
              [q('Trong ca có nhiều nhựa hơn', 'The cup holds more resin'), q('Đề nói lượng keo hai bên thế nào?', 'What did the question say about the amounts?')],
              [q('Khay hút hết phản ứng', 'The tray soaks up the reaction'), q('Keo trên khay rồi có cứng không?', 'Does the glue on the tray set in the end?')],
              [q('Trong ca, nhiệt khó thoát; nóng thì phản ứng nhanh, lại càng nóng', 'In the cup heat cannot escape; heat speeds the reaction, which makes more heat'), q('Vòng ấy tự đẩy mình lên.', 'The loop feeds itself.'), true],
              [q('Vì cái ca có quai, mà quai ca thì dẫn nhiệt từ không khí bên ngoài vào bên trong giống như một cái ống hút', 'Because a cup has a handle, and handles draw heat from the air outside into the cup as if through a drinking straw'), q('Cắt cái quai đi thì có khác gì không?', 'Would it change if the handle were cut off?')]
            ],
            q('Vì vậy thợ trộn từng mẻ nhỏ và đổ khuôn thành nhiều lớp.', 'So workers mix small batches and pour moulds in layers.'),
            { svg: figC2, alt: q('Keo trong ca và keo trên khay.', 'Glue in a cup and on a tray.') }) },
          { type: 'chain', title: q('Ngoài hộp keo', 'Beyond the glue box'), items: [
              { svg: figFibre, alt: q('Các sợi nằm trong nền nhựa.', 'Fibres inside a resin.'), text: q('Tẩm epoxy vào **sợi thuỷ tinh** hay **sợi carbon** thì được **composite** nhẹ mà chắc: vợt, cánh tua-bin.', 'Soak **glass** or **carbon fibre** in epoxy and you get a light, strong **composite**: rackets, turbine blades.') },
              { svg: figFloor, alt: q('Lớp phủ bóng trên nền bê tông.', 'A glossy layer on concrete.'), text: q('Epoxy còn làm **sơn nền** nhà xưởng, **bảng mạch** điện tử và lớp phủ chống gỉ.', 'Epoxy also makes **factory floors**, **circuit boards** and coatings against rust.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ lưới phẳng, ngay ngắn. Lưới thật có ba chiều, lộn xộn, và luôn còn vài đầu mạch chưa nối.', 'We draw a flat, tidy net. The real one is three-dimensional and messy, and a few ends stay unlinked.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: thứ này cứng vì khô, vì nguội hay vì phản ứng? Hơ nóng lại thì sao?', 'Ask: did it set by drying, cooling or reacting? What if it is heated again?') },
        keyPoints: [
          { svg: figOpen, alt: q('Mở vòng.', 'Open the ring.'), text: q('Amine mở vòng epoxy và gắn vào.', 'The amine opens the ring and joins on.') },
          { svg: figNet, alt: q('Lưới.', 'A net.'), text: q('Nhiều chỗ nối thì cả khối thành lưới.', 'Many links turn it all into a net.') },
          { svg: figHot, alt: q('Toả nhiệt.', 'Heat.'), text: q('Khối dày thì nóng, trải mỏng thì mát.', 'A thick lump runs hot; a thin layer stays cool.') }
        ],
        links: [
          { lesson: 'c12-polymer', note: q('Con đã biết nhựa nhiệt dẻo và nhựa nhiệt rắn. Keo epoxy là lần con thấy tấm lưới hình thành ngay trên tay.', 'You know thermoplastics and thermosets. Epoxy lets you watch a net form in front of you.') },
          { lesson: 'c12-amine', note: q('Con đã biết nitrogen trong amine còn cặp electron tự do. Chính cặp ấy tấn công vòng epoxy.', 'You know the nitrogen in an amine has a lone pair. That pair is what attacks the epoxy ring.') }
        ]
      },
      practice: {
        questions: [
          mc('c12ep-p1', 'find-error',
            q('Bạn nói: “Muốn keo cứng hơn thì cho thật nhiều chất đóng rắn.” Nhầm ở đâu?', 'A friend says, “For harder glue, put in lots of extra hardener.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Phần dư sẽ nối với ai?', 'What will the extra link to?')],
              [q('Phải nói là thêm nước', 'It should say water'), q('Nước có nối được các mạch này không?', 'Can water link these chains?')],
              [q('Phải hát cho keo nghe, vì các phân tử nghe nhạc vui thì mới chịu nắm tay nhau thành hàng ngay ngắn được', 'You must sing to it, since molecules join hands in neat rows just when they are listening to cheerful music'), q('Phân tử có tai không?', 'Do molecules have ears?')],
              [q('Phần dư không còn vòng nào để nối, nên keo mềm và dính', 'The extra finds no ring to link to, so the glue stays soft and sticky'), q('Mỗi bên phải đủ số chỗ nối cho nhau.', 'Each side needs matching places to link.'), true]
            ],
            q('Đây là bài toán tỉ lệ mol: thiếu hay dư đều để lại những đầu mạch lửng lơ.', 'It is a mole-ratio problem: too little or too much leaves loose ends.'),
            { svg: figP1, alt: q('Ít nhựa, nhiều chất đóng rắn.', 'Little resin, lots of hardener.') }),
          mc('c12ep-p2', 'what-if',
            q('Hai đứa trộn hai mẻ keo như nhau. Một mẻ để phòng 30 °C, một mẻ để chỗ 10 °C. Mẻ lạnh sẽ ra sao?', 'Two friends mix two equal batches. One stays in a room at 30 °C, the other at 10 °C. What about the cold one?'),
            [
              [q('Cứng nhanh hơn', 'It sets faster'), q('Lạnh thì phân tử va chạm nhanh hay chậm?', 'In the cold, do molecules collide faster or slower?')],
              [q('Cứng cùng lúc', 'It sets at the same time'), q('Nhiệt độ có ảnh hưởng tới tốc độ phản ứng không?', 'Does temperature affect reaction speed?')],
              [q('Cứng chậm hơn nhiều', 'It sets much more slowly'), q('Phản ứng nào cũng chậm lại khi lạnh.', 'Reactions slow down in the cold.'), true],
              [q('Biến thành nước đá có mùi keo, vì ở chỗ lạnh thì chất nào rồi cũng đổi thành nước đá hết, không chừa thứ gì', 'It turns into ice that smells of glue, for in a cold place every substance sooner or later changes into ice'), q('Dầu ăn để tủ lạnh có thành nước đá không?', 'Does cooking oil turn into ice in the fridge?')]
            ],
            q('Lạnh quá thì có khi keo không bao giờ cứng hẳn, nên nhãn luôn ghi khoảng nhiệt độ dùng.', 'If it is too cold it may never fully set, so labels give a working temperature range.'),
            { svg: figP2, alt: q('Ca keo ở chỗ lạnh.', 'A cup of glue in the cold.') }),
          mc('c12ep-p3', 'explain',
            q('Trước khi dán, nhãn dặn chà nhám hai mặt rồi lau sạch dầu mỡ. Vì sao?', 'Before gluing, the label says to sand both faces and wipe off all grease. Why?'),
            [
              [q('Cho đỡ hao keo', 'To use less glue'), q('Mặt nhám cần ít hay nhiều keo hơn?', 'Does a rough face need less glue, or more?')],
              [q('Keo phải chạm thẳng vào mặt vật và chui vào các rãnh nhỏ thì mới bám chắc', 'Glue must touch the surface itself and fill tiny grooves to grip well'), q('Lớp dầu thì trơn, keo chỉ dính vào dầu.', 'On a greasy face the glue sticks to grease alone.'), true],
              [q('Cho miếng dán thơm', 'To make it smell nice'), q('Mùi có giữ được hai mảnh không?', 'Can a smell hold two pieces together?')],
              [q('Để vật nhẹ bớt', 'To make it lighter'), q('Chà nhám lấy đi bao nhiêu gam?', 'How many grams does sanding remove?')]
            ],
            q('Nhiều nhóm –OH trong epoxy còn hút được các bề mặt phân cực như gốm, kim loại, gỗ.', 'The many –OH groups in epoxy are also drawn to polar surfaces such as ceramic, metal and wood.'),
            { svg: figP3, alt: q('Lớp keo trên mặt nhám.', 'A layer of glue on a rough face.') }),
          {
            id: 'c12ep-p4', type: 'numeric', kind: 'compute',
            prompt: q('Chất đóng rắn H₂N–CH₂–CH₂–NH₂ (60 g/mol) có 4 nguyên tử H gắn với N. Mỗi H ấy mở được một vòng epoxy. Cần bao nhiêu gam để mở hết 6 mol vòng?', 'The hardener H₂N–CH₂–CH₂–NH₂ (60 g/mol) has 4 H atoms on its N atoms. Each of those H atoms opens one epoxy ring. How many grams open 6 moles of rings?'),
            figure: { svg: figP4, alt: q('Một phân tử có bốn chỗ nối.', 'A molecule with four places to link.') },
            answer: 90, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 360, feedback: q('Con cho mỗi phân tử mở một vòng. Nó có mấy chỗ nối?', 'You let each molecule open one ring. How many places does it have?') },
              { value: 15, feedback: q('Đó là lượng cho 1 mol vòng. Ở đây có mấy mol?', 'That is for 1 mole of rings. How many moles are there?') }
            ],
            wrongFeedback: q('Một mol chất đóng rắn mở được mấy mol vòng?', 'How many moles of rings does one mole of hardener open?'),
            hint: q('6 mol vòng cần 6 : 4 mol chất đóng rắn.', '6 moles of rings need 6 ÷ 4 moles of hardener.'),
            explain: q('Tỉ lệ in trên hộp keo chính là kết quả của phép tính này, đổi ra thể tích cho dễ nặn.', 'The ratio printed on the box comes from this very sum, turned into volumes for easy squeezing.')
          },
          {
            id: 'c12ep-p5', type: 'order', kind: 'predict',
            prompt: q('Dán lại cái quai ly gãy: xếp thứ tự.', 'Gluing a broken mug handle: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chà nhám và lau sạch hai mặt gãy', 'Sand and clean both broken faces') },
              { text: q('Nặn hai phần đúng tỉ lệ rồi trộn thật đều', 'Squeeze out both parts in the right ratio and mix well') },
              { text: q('Bôi lớp mỏng, ép hai mảnh lại', 'Spread thinly and press the pieces together') },
              { text: q('Để yên cho đủ giờ ghi trên nhãn', 'Leave it still for the time on the label') }
            ],
            wrongFeedback: q('Trộn xong là đồng hồ bắt đầu chạy.', 'Once mixed, the clock is running.'),
            hint: q('Sạch, trộn, ép, chờ.', 'Clean, mix, press, wait.'),
            explain: q('Chuẩn bị mặt dán trước khi trộn, vì trộn rồi thì chỉ còn vài phút để làm.', 'Prepare the faces before mixing, since after that you have just minutes to work.')
          },
          mc('c12ep-p6', 'compute',
            q('Một loại keo cần 2 phần nhựa và 1 phần chất đóng rắn theo thể tích. Muốn có 45 ml keo đã trộn thì cần bao nhiêu chất đóng rắn?', 'A glue needs 2 parts resin to 1 part hardener by volume. You want 45 ml of mixed glue. How much hardener is that?'),
            [
              [q('15 ml', '15 ml'), q('45 chia 3 phần, lấy 1 phần.', '45 split into 3 parts, take 1.'), true],
              [q('30 ml', '30 ml'), q('Đó là phần nhựa.', 'That is the resin.')],
              [q('22,5 ml', '22.5 ml'), q('Con chia đôi. Hai bên có bằng nhau không?', 'You halved it. Are the two shares equal?')],
              [q('90 ml', '90 ml'), q('Lớn hơn cả mẻ keo rồi. Mẻ này gồm mấy phần?', 'That is more than the whole batch. How many parts make it up?')]
            ],
            q('Nặn lệch vài mililít ở mẻ nhỏ đã là sai nhiều phần trăm, nên mẻ nhỏ càng phải đong kĩ.', 'In a small batch, a few millilitres off is a large percentage, so measure small batches with extra care.'),
            { svg: figP6, alt: q('Hai ống keo.', 'Two tubes of glue.') })
        ]
      },
      apply: {
        intro: q('Cái ly dán lại, sân trường nắm tay, và bàn tay nổi mẩn vì resin.', 'A mended mug, hands joined in a yard, and a rash from resin.'),
        questions: [
          mc('c12ep-a1', 'real-world',
            q('Con dán lại quai cái ly sứ bằng keo hai thành phần, chắc lắm rồi. Ly ấy nên dùng làm gì?', 'You glue the handle back on a china mug with two-part glue, and it feels very firm. What should the mug be for now?'),
            [
              [q('Cắm bút, đừng đựng đồ uống nóng nữa', 'Holding pens, no more hot drinks'), q('Nóng làm keo yếu đi, và keo thường không dành cho đồ ăn.', 'Heat weakens the glue, and most kinds are not food-safe.'), true],
              [q('Pha trà sôi cho cả nhà, vì keo đã cứng một lần rồi thì nước sôi hay lửa đỏ cũng không làm gì được nó nữa', 'Boiling tea for everybody, since glue that has set once can never be troubled again by boiling water or a flame'), q('Không chảy có nghĩa là không yếu đi không?', 'Does “will not melt” mean “never weakens”?')],
              [q('Cho em bé tập cầm', 'For a toddler to practise with'), q('Lỡ quai rơi ra thì sao?', 'What if the handle comes off?')],
              [q('Hâm sữa trong lò vi sóng', 'Heating milk in a microwave'), q('Mối dán có chịu nổi hơi nóng không?', 'Can the joint take the heat?')]
            ],
            q('Quai bung ra lúc ly đầy nước sôi thì bỏng nặng. Bỏng thì xả nước mát 20 phút.', 'A handle that fails on a full hot mug means a bad burn. Cool a burn under running water for 20 minutes.'),
            { svg: figA1, alt: q('Ly có quai dán lại.', 'A mug with a glued handle.') }),
          mc('c12ep-a2', 'connect',
            q('Mỗi bạn chỉ nắm một bạn thì cả sân thành từng cặp chạy tứ tung. Mỗi người nắm bốn người thì cả sân dính thành một tấm. Giống điều gì trong bài?', 'If each child holds one other, the yard fills with pairs running about. If each holds four others, the whole yard becomes one sheet. What in the lesson is this like?'),
            [
              [q('Keo lạnh thì lâu cứng', 'Cold glue is slow'), q('Chuyện này có nói tới nóng lạnh không?', 'Is hot or cold in this story?')],
              [q('Lau sạch dầu mỡ trước khi dán', 'Wiping off grease first'), q('Các bạn có dính dầu không?', 'Is anyone greasy?')],
              [q('Hồ dán khô khi mất nước', 'Paste drying out'), q('Có gì bay ra khỏi sân không?', 'Does anything leave the yard?')],
              [q('Phân tử có nhiều chỗ nối thì cả khối thành một tấm lưới', 'Molecules with many places to link turn the whole lump into one net'), q('Nhiều tay nắm thì hết đường chạy.', 'With many hands held, nobody can run.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: các bạn buông tay lúc nào cũng được. Liên kết trong lưới epoxy thì rất khó gỡ.', 'The picture breaks at one point: children can let go whenever they like. The bonds in an epoxy net are very hard to undo.'),
            { svg: figA2, alt: q('Năm người nắm tay nhau.', 'Five people holding hands.') }),
          {
            id: 'c12ep-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con mê đổ tượng resin, làm trong phòng đóng kín, tay không găng. Mấy hôm nay hai bàn tay nổi mẩn đỏ, ngứa. Bạn nói “chắc bụi thôi”. Con nói gì?', 'Your friend loves casting resin figures, working in a shut room with bare hands. For some days both hands have been red and itchy. “Just dust,” says your friend. What do you say?'),
            figure: { svg: figA3, alt: q('Bàn tay nổi mẩn.', 'A hand with a rash.') },
            points: [
              q('Nêu nghi ngờ: nhựa và chất đóng rắn chưa cứng dễ gây dị ứng da.', 'The suspect: resin and hardener that have not set often cause skin allergy.'),
              q('Nói vì sao phải ngưng: càng chạm thêm, lần sau càng nặng.', 'Why stop now: each new contact can make the next rash worse.'),
              q('Đề nghị: ngưng làm, rửa xà phòng, đi khám, kể đã dùng chất gì.', 'Suggest: stop, wash with soap, see a doctor and say what was used.')
            ],
            model: q('Mình nghĩ không phải bụi đâu. Nhựa với chất đóng rắn lúc chưa cứng rất dễ làm da dị ứng, mà càng đụng thêm thì lần sau càng nặng. Bạn ngưng đi, rửa tay bằng xà phòng, rồi nhờ ba mẹ đưa đi khám, nhớ mang hộp keo theo. Sau này bác sĩ cho làm lại thì phải đeo găng, mở cửa.', 'I do not think it is dust. Before they set, resin and hardener often cause skin allergy, and each new contact can make it worse. Stop for now, wash with soap and ask your parents to take you to a doctor. Bring the box along. If the doctor says you may go on, wear gloves and open the windows.'),
            explain: q('Đừng chùi tay bằng cồn hay acetone: chúng làm nhựa ngấm vào da dễ hơn. Khó thở, sưng mặt thì gọi 115.', 'Do not clean skin with alcohol or acetone; they help resin soak in. For trouble breathing or a swollen face, call 115.')
          }
        ],
        mission: q('Trộn 2 muỗng bột năng với 1 muỗng nước, rồi 2 muỗng nữa với 2 muỗng nước. Đoán trước: chén nào nặn được, chén nào chảy? Để qua đêm xem chúng cứng nhờ khô hay nhờ phản ứng: thấm nước lại là biết. Xong thì bỏ đi, đừng ăn.', 'Mix 2 spoons of tapioca starch with 1 spoon of water, then 2 more spoons with 2 spoons of water. Guess first: which can be shaped and which runs? Leave overnight. Did they set by drying or by reacting? Wet them again to find out. Then throw them away; do not eat them.')
      },
      review: {
        cards: [
          { id: 'c12ep-r1', front: q('Trong nhựa epoxy có gì đặc biệt?', 'What is special in epoxy resin?'), back: q('Vòng ba cạnh có oxygen, rất căng.', 'Strained three-sided rings with oxygen.') },
          { id: 'c12ep-r2', front: q('Chất đóng rắn làm gì?', 'What does the hardener do?'), back: q('Mở vòng và nối các mạch lại.', 'It opens the rings and links the chains.') },
          { id: 'c12ep-r3', front: q('Vì sao phải đong đúng tỉ lệ?', 'Why measure the ratio?'), back: q('Số vòng và số chỗ nối phải khớp nhau.', 'Rings and linking places must match.') },
          { id: 'c12ep-r4', front: q('Vì sao không để cả mẻ lớn trong ca?', 'Why not leave a big batch in a cup?'), back: q('Nhiệt khó thoát, keo có thể nóng tới bốc khói.', 'Heat cannot escape, and it may start to smoke.') },
          { id: 'c12ep-r5', front: q('Keo đã cứng có đun chảy lại được không?', 'Can set epoxy be melted again?'), back: q('Không, vì đó là mạch lưới.', 'No, because it is a network.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
