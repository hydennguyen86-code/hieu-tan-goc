/* Lesson: c12-pearl — Ngọc trai: CaCO3 dạng aragonit, xà cừ xếp phiến, protein, giao thoa, phản ứng với acid (Hoá học 12, kim loại nhóm IIA, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-pearl/nacre-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e', PK = '#fbcfe8', PE = '#fdf2f8', SH = '#a8a29e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function pearl(x, y, r) { return ball(x, y, r, PE) + '<circle cx="' + (x - r * 0.35) + '" cy="' + (y - r * 0.35) + '" r="' + (r * 0.22) + '" fill="' + WH + '"/>'; }
  function shell(x, y) { return '<path d="M' + (x - 46) + ',' + y + ' Q' + (x - 40) + ',' + (y + 38) + ' ' + x + ',' + (y + 40) + ' Q' + (x + 40) + ',' + (y + 38) + ' ' + (x + 46) + ',' + y + ' Z" fill="' + SH + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(pearl(66, 44, 10) + pearl(78, 62, 10) + pearl(98, 70, 10) + pearl(118, 62, 10) + pearl(130, 44, 10) + rect(142, 74, 18, 32, '#fef9c3', 3) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figMantle = mid(shell(104, 60) + '<path d="M66,62 Q74,86 104,88 Q134,86 142,62 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>' + path('M58,54 Q104,8 150,54', SH, 9));
  var figSac = mid(ball(104, 62, 46, PK) + pearl(104, 62, 24) + path('M104,24 V32 M104,92 V100 M66,62 H74 M134,62 H142', RD, 4));
  var figMade = mid(rect(56, 42, 88, 40, WH, 2) + rect(145, 42, 7, 40, OR, 1));

  /* learning part 2 */
  function brick(x, y, w) { return rect(x, y, w, 12, PE, 1, INK, 2); }
  var figBricks = mid([24, 58, 92].map(function (y) { return brick(56, y, 28) + brick(90, y, 28) + brick(124, y, 28); }).join('') + [41, 75].map(function (y) { return brick(56, y, 12) + brick(74, y, 28) + brick(108, y, 28) + brick(142, y, 10); }).join(''));
  var figCrack = mid([24, 46, 68, 90].map(function (y) { return rect(56, y, 96, 16, PE, 1, INK, 2); }).join('') + path('M84,16 V44 H112 V66 H92 V88', RD, 5));
  var figShine = mid(rect(56, 66, 96, 10, PE, 1, INK, 2) + rect(56, 80, 96, 10, PE, 1, INK, 2) + rect(56, 94, 96, 10, PE, 1, INK, 2) + path('M62,18 L86,62 L104,18', '#d946ef', 4) + path('M88,18 L112,76 L132,18', '#0ea5e9', 4));

  /* learning part 3 */
  var figAcid = mid(rect(66, 28, 76, 80, '#fef9c3', 6) + pearl(104, 88, 16) + ball(88, 60, 5, WH) + ball(104, 48, 6, WH) + ball(120, 62, 4, WH));
  var figCare = mid('<path d="M62,64 Q82,40 104,54 Q128,66 148,46 V88 Q126,104 104,94 Q82,86 62,100 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>' + pearl(104, 58, 20));

  /* questions */
  var figC1 = card(shell(104, 62) + pearl(104, 58, 13) + sep(172) + ques(286, 84), 126);
  var figC2 = card('<path d="M58,92 L66,56 L86,48 L100,66 L96,92 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + pearl(132, 72, 20) + sep(172) + ques(286, 84), 126);
  var figP1 = card(pearl(104, 62, 30) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(60, 24, 88, 22, PE, 1) + rect(60, 52, 88, 22, PE, 1) + rect(60, 80, 88, 22, PE, 1) + sep(172) + ques(286, 84), 126);
  var figP3 = card(pearl(98, 40, 20) + '<path d="M98,68 Q112,84 106,98 Q102,106 98,106 Q90,106 86,96 Q84,84 98,68 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP4 = card([20, 32, 44, 56, 68, 80, 92].map(function (y) { return rect(58, y, 74, 8, PE, 1, INK, 2); }).join('') + path('M146,22 V98 M140,22 H152 M140,98 H152', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(74, 34, 60, 72, '#fef9c3', 5) + pearl(104, 86, 13) + path('M88,28 V14 M104,28 V14 M120,28 V14', DG, 4) + sep(172) + ques(286, 84), 126);
  var figA1 = card(pearl(70, 44, 11) + pearl(92, 44, 11) + pearl(114, 44, 11) + pearl(136, 44, 11) + rect(64, 66, 80, 40, YL, 3) + S.t(104, 93, '100%', '100%', { size: 21, weight: 800, fill: INK }) + sep(172) + ques(286, 84), 126);
  var figA2 = card([36, 50, 64, 78].map(function (y, i) { return rect(58, y, 92, 11, i % 2 ? '#d6a76a' : '#f5deb3', 1, INK, 2); }).join('') + sep(172) + ques(286, 84), 126);
  var figA3 = card(shell(110, 58) + [[70, 24], [82, 32], [94, 24], [82, 16]].map(function (p) { return ball(p[0], p[1], 4, '#d6a76a'); }).join('') + sep(172) + ques(286, 84), 126);
  var figSummary = figBricks;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-pearl',
    version: 1,
    minutes: 45,
    summary: q('Ngọc trai là CaCO₃ xếp thành phiến mỏng, dán bằng protein. Nhờ vậy nó dai và óng ánh. Acid phản ứng với CaCO₃ nên ăn mòn ngọc.', 'A pearl is CaCO₃ in thin tablets glued by protein. That makes it tough and shimmering. Acid reacts with CaCO₃, so it eats pearls away.'),
    terms: [q('xà cừ', 'nacre'), q('màng áo', 'mantle'), q('aragonit', 'aragonite'), q('giao thoa', 'interference')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Soi Sáng', verified: '2026-12-27', title: q('Vì sao con hàu tạo ra ngọc trai?', 'Why oysters make pearls (Vietnamese)'), url: 'https://www.youtube.com/watch?v=YTYSEtnh520' },
      { kind: 'video', lang: 'en', source: '28 Minutes Smarter', verified: '2026-12-27', title: q('Xà cừ được phủ từng lớp thế nào? (tiếng Anh)', 'How nacre builds up layer by layer'), url: 'https://www.youtube.com/watch?v=gIOvbyhLb5Y' }
    ],
    steps: {
      hook: {
        scenario: q('Chuỗi ngọc trai của bà lâu ngày bị xỉn. Lan nhớ mẹo chùi ấm bằng giấm, bèn rót đầy chén, tính thả chuỗi hạt vô cho bà bất ngờ. Bà chạy tới chụp lại: “Trời ơi, đừng con!”', 'Grandma’s pearl necklace has gone dull. Lan remembers cleaning a kettle with vinegar, fills a bowl and is about to drop the beads in as a surprise. Grandma rushes over and grabs them: “Goodness, no, dear!”'),
        prompt: q('Nếu thả vào giấm thì sao?', 'What if they went into the vinegar?'),
        figure: { svg: figHook, alt: q('Chuỗi hạt cạnh một chai giấm.', 'A string of beads beside a bottle of vinegar.') },
        options: [
          { text: q('Hạt sạch bóng như mới', 'The beads come out like new') },
          { text: q('Hạt đổi sang màu xanh', 'The beads turn green') },
          { text: q('Giấm ăn mòn dần hạt ngọc', 'The vinegar slowly eats the pearls') }
        ],
        answer: 2,
        reveal: q('Giấm ăn mòn dần hạt ngọc. Cặn ấm nước và ngọc trai làm từ cùng một chất: calcium carbonate. Giấm hoà tan được cặn thì cũng hoà tan được ngọc, tuy chậm. Mặt ngọc mất lớp óng trước, để lâu thì mòn cả viên.', 'The vinegar slowly eats the pearls. Kettle scale and pearls are made of the same thing: calcium carbonate. If vinegar dissolves scale, it dissolves pearls too, though slowly. The shine goes first; leave them long enough and the whole bead wears away.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-pearl/nacre-lab',
        tasks: [
          { id: 'c12pe-t1', auto: true, text: q('Mở Chuyện gì xảy ra với ngọc. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What happens to the pearl. Get 4 cases right on the first guess.') },
          { id: 'c12pe-t2', auto: true, text: q('Mở Giữ nữ trang. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Looking after jewellery. Get 4 cases right on the first guess.') },
          { id: 'c12pe-t3', auto: false, text: q('Tìm một vỏ trai, vỏ sò hoặc nút áo xà cừ. Nghiêng dưới đèn: màu có đổi theo góc nhìn không? Rồi đánh dấu.', 'Find a mussel shell, seashell or mother-of-pearl button. Tilt it under a lamp: does the colour change with the angle? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Con trai làm ra ngọc', 'How an oyster makes a pearl'), items: [
              { svg: figMantle, alt: q('Con trai mở vỏ, bên trong là màng áo hồng.', 'An open oyster with its pink mantle inside.'), text: q('Con trai có lớp **màng áo**. Lớp này tiết **xà cừ** lót bên trong vỏ cho nhẵn.', 'An oyster has a **mantle**. It gives out **nacre** to line the shell smoothly.') },
              { svg: figSac, alt: q('Viên ngọc nằm trong một cái túi hồng.', 'A pearl inside a pink sac.'), text: q('Khi **tế bào màng áo** lạc vào trong thịt, chúng mọc thành **túi** và cứ tiết xà cừ: thành **ngọc**.', 'When **mantle cells** stray into the flesh, they grow into a **sac** and keep giving nacre: a **pearl**.') },
              { svg: figMade, alt: q('Thanh dài màu trắng, mẩu cam nhỏ xíu.', 'A long white bar with a tiny orange end.'), text: q('Xà cừ có chừng **95% CaCO₃** ở dạng tinh thể **aragonit**. Phần còn lại chủ yếu là **protein**.', 'Nacre is about **95% CaCO₃** as **aragonite** crystals. The rest is mostly **protein**.') }
          ] },
          { type: 'check', question: mc('c12pe-c1', 'predict',
            q('Trại nuôi có hai con trai giống hệt, cấy cùng ngày. Một con thu sớm, một con nuôi khoẻ thêm hai năm. Hai viên ngọc khác nhau thế nào?', 'A farm has two identical oysters, seeded on the same day. One is harvested early, one is kept healthy two more years. How do the pearls differ?'),
            [
              [q('Y hệt nhau', 'Just the same'), q('Con trai có nghỉ làm sau ngày cấy không?', 'Does the oyster stop work after seeding?')],
              [q('Viên sau có lớp phủ dày hơn', 'The later one has a thicker coat'), q('Sống ngày nào, trai còn phủ ngày đó.', 'Each day it lives, it lays down more.'), true],
              [q('Viên sau nhỏ lại', 'The later one shrinks'), q('Phủ thêm vật liệu thì to ra hay nhỏ đi?', 'Does adding material make it bigger or smaller?')],
              [q('Viên sau nở ra thành một con trai con, biết bơi và biết gọi má', 'The later one hatches into a baby oyster that can swim and call for Mum'), q('Viên ngọc có phải là trứng không?', 'Is a pearl an egg?')]
            ],
            q('Nuôi lâu thì ngọc dày và bền hơn, nhưng trai cũng dễ bệnh, chết hơn, nên ngọc đẹp mới đắt.', 'Longer means a thicker, tougher pearl, but oysters may sicken or die, so fine pearls cost more.'),
            { svg: figC1, alt: q('Con trai có viên ngọc bên trong.', 'An oyster with a pearl inside.') }) },
          { type: 'chain', title: q('Bức tường tí hon', 'A tiny wall'), items: [
              { svg: figBricks, alt: q('Các phiến xếp so le như tường gạch.', 'Tablets staggered like a brick wall.'), text: q('Khoáng xếp thành **phiến mỏng** như gạch, protein như **hồ** ở giữa. Mỗi phiến mỏng hơn sợi tóc trăm lần.', 'The mineral lies in **thin tablets** like bricks, with protein as **mortar**. Each is a hundred times thinner than hair.') },
              { svg: figCrack, alt: q('Vết nứt đỏ chạy ngoằn ngoèo.', 'A red crack zigzagging.'), text: q('**Vết nứt** gặp lớp protein thì phải **rẽ ngang**. Nhờ vậy xà cừ **dai hơn nhiều lần** so với khoáng thường.', 'A **crack** meeting protein must **turn aside**. So nacre is **several times tougher** than the plain mineral.') },
              { svg: figShine, alt: q('Hai tia màu phản xạ từ hai lớp.', 'Two coloured rays reflected by two layers.'), text: q('Bề dày phiến **gần bằng bước sóng** ánh sáng. Tia phản xạ từ nhiều lớp **giao thoa**, sinh màu **óng ánh**.', 'Tablet thickness is **close to light’s wavelength**. Rays from many layers **interfere**, giving the **shimmer**.') }
          ] },
          { type: 'check', question: mc('c12pe-c2', 'explain',
            q('Đá vôi và ngọc trai đều gần như toàn là CaCO₃. Đá vôi gõ là vỡ, ngọc rớt xuống nền thường chỉ nảy lên. Vì sao?', 'Limestone and pearl are both nearly all CaCO₃. Limestone cracks when struck, yet a dropped pearl usually just bounces. Why?'),
            [
              [q('Ngọc có công thức hoá học khác', 'Pearl has another formula'), q('Đọc lại câu đầu coi hai thứ làm từ chất gì?', 'Read the first line again: what are both made of?')],
              [q('Ngọc nhẹ hơn', 'Pearl is lighter'), q('Viên phấn nhẹ rớt xuống có gãy không?', 'Does a light stick of chalk break when dropped?')],
              [q('Khác ở cách xếp: ngọc có keo protein xen giữa các phiến', 'The build differs: pearl has protein glue between its tablets'), q('Cùng gạch, nhưng một bên xây có hồ, một bên đổ đống.', 'Same bricks, one laid with mortar and one just heaped.'), true],
              [q('Ngọc quen sống trong nhung lụa nên không cho phép mình bị vỡ trước mặt khách', 'Pearls are used to luxury and will not allow themselves to break in front of guests'), q('Ngọc có biết mắc cỡ không?', 'Can a pearl feel embarrassed?')]
            ],
            q('Xương, răng và vỏ ốc cũng dùng mẹo này: khoáng cứng pha chút protein.', 'Bone, teeth and shells use the same trick: hard mineral with a little protein.'),
            { svg: figC2, alt: q('Cục đá vôi và viên ngọc.', 'A lump of limestone and a pearl.') }) },
          { type: 'chain', title: q('Đẹp mà kén', 'Lovely but fussy'), items: [
              { svg: figAcid, alt: q('Viên ngọc sủi bọt trong chén giấm.', 'A pearl fizzing in vinegar.'), text: q('**Acid** + CaCO₃ → muối calcium + H₂O + **CO₂**. Giấm, chanh, cả mồ hôi cũng làm ngọc **xỉn đi**.', '**Acid** + CaCO₃ → calcium salt + H₂O + **CO₂**. Vinegar, lemon, even sweat make pearls **dull**.') },
              { svg: figCare, alt: q('Viên ngọc trên khăn xanh.', 'A pearl on a blue cloth.'), text: q('Xịt nước hoa xong **mới đeo ngọc**. Đeo xong thì **lau khăn mềm**, cất riêng.', 'Spray perfume first, **then put pearls on**. Afterwards **wipe with a soft cloth** and store apart.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ các phiến đều như gạch xây. Thật ra chúng có nhiều góc cạnh, to nhỏ khác nhau, và khoa học vẫn còn tìm hiểu.', 'We draw tablets as neat bricks. Real ones have many sides and sizes, and scientists are still studying them.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: vật này làm từ chất gì, và chất đó được xếp thế nào?', 'Ask: what is this made of, and how is that substance arranged?') },
        keyPoints: [
          { svg: figSac, alt: q('Ngọc do túi tế bào màng áo phủ từng lớp.', 'A sac of mantle cells builds pearls in layers.'), text: q('Hiếm khi bắt đầu từ hạt cát.', 'It rarely starts with a grain of sand.') },
          { svg: figBricks, alt: q('Phiến CaCO₃ mỏng cộng protein: dai và óng ánh.', 'Thin CaCO₃ tablets plus protein: tough and shimmering.'), text: q('Cách xếp quan trọng như chất liệu.', 'Arrangement matters as much as material.') },
          { svg: figAcid, alt: q('Acid phản ứng với CaCO₃, ăn mòn ngọc.', 'Acid reacts with CaCO₃ and eats pearls.'), text: q('Có khí CO₂ bay ra.', 'CO₂ gas escapes.') }
        ],
        links: [
          { lesson: 'c12-hardwater', note: q('Con đã biết cặn ấm là CaCO₃ và giấm hoà tan được nó. Viên ngọc của bà cũng làm từ chất đó.', 'You know kettle scale is CaCO₃ and vinegar dissolves it. Grandma’s pearls are made of the same thing.') }
        ]
      },
      practice: {
        questions: [
          mc('c12pe-p1', 'find-error',
            q('Bạn nói: “Ngọc trai là đá quý, chắc người ta đào từ mỏ lên giống kim cương.” Nhầm ở đâu?', 'A friend says, “A pearl is a gemstone, so it must be dug from a mine like diamond.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Trong mỏ có con trai không?', 'Are there oysters in a mine?')],
              [q('Phải nói là nó rơi từ trên trời xuống', 'It should say it falls from the sky'), q('Ai thấy mưa ngọc chưa?', 'Has anyone seen it rain pearls?')],
              [q('Phải nói là kim cương cũng do con trai làm ra, nhưng làm vào ngày lễ', 'It should say oysters make diamonds as well, but just on public holidays'), q('Kim cương làm từ nguyên tố gì?', 'Which element is diamond made of?')],
              [q('Ngọc do con vật sống tạo ra, có cả khoáng lẫn protein', 'A living animal makes it, from both mineral and protein'), q('Vì vậy người ta gọi nó là đá quý hữu cơ.', 'That is why it is called an organic gem.'), true]
            ],
            q('Hổ phách cũng là đá quý có nguồn gốc sinh vật, từ nhựa cây.', 'Amber is another gem with a living origin: tree resin.'),
            { svg: figP1, alt: q('Một viên ngọc trai.', 'A pearl.') }),
          mc('c12pe-p2', 'what-if',
            q('Giả sử con trai xếp các phiến dày gấp hai chục lần bình thường. Vẫn là CaCO₃ đó, nhưng viên ngọc trông thế nào?', 'Suppose the oyster laid tablets twenty times thicker than normal. Still the same CaCO₃, but how would the pearl look?'),
            [
              [q('Óng ánh hơn gấp hai chục lần', 'Twenty times more iridescent'), q('Màu óng ánh tới từ độ dày hay độ mỏng?', 'Does the shimmer come from thickness or thinness?')],
              [q('Trong suốt như nước', 'Clear as water'), q('Đá vôi dày có nhìn xuyên qua được không?', 'Can you see through thick limestone?')],
              [q('Trắng đục như viên phấn, mất ánh cầu vồng', 'Plain white like chalk, with no rainbow sheen'), q('Lớp quá dày so với bước sóng thì màu không tách ra nữa.', 'Layers far thicker than the wavelength no longer separate colours.'), true],
              [q('Phát sáng trong đêm, soi đường cho ghe cá về bến', 'It glows at night and guides fishing boats back to harbour'), q('Ngọc tự phát sáng hay chỉ phản chiếu?', 'Does a pearl make light or just reflect it?')]
            ],
            q('Bong bóng xà phòng cũng phải thật mỏng mới lên màu.', 'A soap bubble must also be very thin to show colours.'),
            { svg: figP2, alt: q('Ba phiến rất dày.', 'Three very thick tablets.') }),
          mc('c12pe-p3', 'explain',
            q('Thợ kim hoàn hàn lại chiếc nhẫn vàng thì luôn tháo viên ngọc ra trước, còn kim cương nhiều khi để nguyên. Vì sao?', 'When soldering a gold ring, a jeweller always takes a pearl out first but may leave a diamond in. Why?'),
            [
              [q('Ngọc dẫn điện', 'Pearl conducts electricity'), q('Hàn này dùng điện hay dùng lửa?', 'Does this job use electricity or a flame?')],
              [q('Lửa làm cháy phần protein, ngọc sạm và nứt', 'The flame burns its protein, so it darkens and cracks'), q('Nóng quá thì cả phần khoáng cũng bị phân huỷ.', 'Hotter still and even the mineral breaks down.'), true],
              [q('Ngọc sẽ dính vào vàng', 'Pearl would stick to gold'), q('Ngọc có chảy ra không?', 'Does pearl melt?')],
              [q('Ngọc quá to', 'Pearl is too big'), q('Viên ngọc bé xíu thì sao?', 'What about a tiny pearl?')]
            ],
            q('Tóc cháy khét cũng là protein cháy.', 'The smell of burning hair is burning protein as well.'),
            { svg: figP3, alt: q('Viên ngọc trên ngọn lửa.', 'A pearl over a flame.') }),
          {
            id: 'c12pe-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lớp xà cừ của một viên ngọc nuôi dày 0,6 mm, gồm các phiến dày 0,5 µm chồng lên nhau (1 mm = 1000 µm). Có bao nhiêu lớp phiến?', 'The nacre on a cultured pearl is 0.6 mm thick, built from stacked tablets 0.5 µm thick (1 mm = 1000 µm). How many layers are there?'),
            figure: { svg: figP4, alt: q('Nhiều lớp phiến mỏng.', 'Many thin layers.') },
            answer: 1200, tolerance: 0, unit: q('lớp', 'layers'),
            commonErrors: [
              { value: 1.2, feedback: q('Hai số đang khác đơn vị. Đổi chưa?', 'The two numbers have different units. Did you convert?') },
              { value: 300, feedback: q('Con nhân rồi. Phiến càng mỏng thì số lớp phải nhiều lên hay ít đi?', 'You multiplied. Do thinner tablets mean more layers or fewer?') }
            ],
            wrongFeedback: q('Đổi hai số về cùng đơn vị trước.', 'Put both numbers in the same unit first.'),
            hint: q('Lấy bề dày cả lớp chia cho bề dày một phiến.', 'Divide the whole thickness by that of one tablet.'),
            explain: q('Vậy mà cả lớp áo ấy chỉ dày cỡ một cái móng tay.', 'And the whole coat is about as thin as a fingernail.')
          },
          {
            id: 'c12pe-p5', type: 'order', kind: 'predict',
            prompt: q('Từ con trai tới viên ngọc nuôi. Xếp thứ tự.', 'From oyster to cultured pearl. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cấy nhân tròn và mẩu màng áo', 'A round bead and a bit of mantle are put in') },
              { text: q('Mẩu màng áo mọc thành túi bọc nhân', 'The mantle piece grows into a sac round the bead') },
              { text: q('Túi phủ xà cừ suốt nhiều tháng', 'The sac lays down nacre for many months') },
              { text: q('Người nuôi mở vỏ, lấy ngọc', 'The farmer opens the shell and takes the pearl') }
            ],
            wrongFeedback: q('Chưa có túi thì ai phủ xà cừ?', 'Without a sac, what would lay the nacre?'),
            hint: q('Cấy, mọc túi, phủ, thu.', 'Seed, grow the sac, coat, harvest.'),
            explain: q('Có nơi mất tới ba năm mới được một viên đẹp.', 'In some places a fine pearl takes three years.')
          },
          mc('c12pe-p6', 'compute',
            q('Coi viên ngọc là CaCO₃ nguyên chất (100 g/mol). Ngâm 5 g trong acid dư tới khi tan hết thì thoát ra bao nhiêu gam CO₂ (44 g/mol)?', 'Treat a pearl as pure CaCO₃ (100 g/mol). If 5 g dissolve completely in excess acid, how many grams of CO₂ (44 g/mol) escape?'),
            [
              [q('2,2 g', '2.2 g'), q('Cứ 1 mol CaCO₃ cho 1 mol CO₂.', 'Each mole of CaCO₃ gives one mole of CO₂.'), true],
              [q('4,4 g', '4.4 g'), q('Một phân tử CaCO₃ có mấy nguyên tử carbon?', 'How many carbon atoms are in one CaCO₃?')],
              [q('0,05 g', '0.05 g'), q('Đó là số mol. Đề hỏi gam.', 'That is the number of moles. Grams are asked for.')],
              [q('1,1 g', '1.1 g'), q('Con chia đôi rồi. Coi lại tỉ lệ mol.', 'You halved it. Check the mole ratio.')]
            ],
            q('Khí đó chính là các bọt li ti bám quanh viên ngọc.', 'That gas is the tiny bubbles clinging to the pearl.'),
            { svg: figP6, alt: q('Khí thoát ra từ cốc acid.', 'Gas rising from a cup of acid.') })
        ]
      },
      apply: {
        intro: q('Chuỗi hạt giá rẻ, tấm ván ép, và kế hoạch nuôi ngọc trong thau.', 'A cheap necklace, a plywood board and a plan to grow pearls in a basin.'),
        questions: [
          mc('c12pe-a1', 'real-world',
            q('Dì mua trên mạng chuỗi “ngọc thật 100%” rẻ rề, nhờ con thử coi thật hay giả mà đừng làm hư. Con chọn cách nào?', 'Your aunt bought a very cheap “100% real” pearl necklace online and wants it tested without damage. Which way do you choose?'),
            [
              [q('Cà nhẹ hai hạt vào nhau coi có nhám nhám không, rồi nhờ tiệm kiểm định', 'Rub two beads gently together to feel for slight grit, then have a jeweller check'), q('Xà cừ có vân li ti, nhựa thì trơn tuột.', 'Nacre has tiny ridges; plastic is slick.'), true],
              [q('Ngâm giấm qua đêm', 'Leave it in vinegar overnight'), q('Lỡ là ngọc thật thì sao?', 'What if it is real?')],
              [q('Lấy bật lửa đốt thử', 'Try a lighter on it'), q('Thử kiểu đó xong thì còn gì để đeo?', 'What is left to wear after that test?')],
              [q('Hỏi thẳng từng hạt: hạt nào ấp úng, đỏ mặt thì đúng là hàng giả rồi', 'Question each bead: any that stammers and blushes is surely a fake'), q('Hạt có trả lời không?', 'Will a bead answer?')]
            ],
            q('Cách cà chỉ cho gợi ý. Muốn chắc thì phải soi bằng máy ở nơi kiểm định.', 'The rub test just gives a hint. To be sure it needs equipment at a testing lab.'),
            { svg: figA1, alt: q('Chuỗi hạt và tấm nhãn 100%.', 'A string of beads with a 100% label.') }),
          mc('c12pe-a2', 'connect',
            q('Nam thử bẻ hai miếng cùng bề dày: miếng gỗ nguyên gãy rốp, tấm ván ép nhiều lớp dán keo chỉ cong. Giống điều gì trong bài?', 'Nam bends two pieces of equal thickness: solid wood snaps, while plywood, thin sheets glued together, just bends. What in the lesson is this like?'),
            [
              [q('Giấm làm ngọc sủi bọt', 'Vinegar making a pearl fizz'), q('Ở đây có acid không?', 'Is there any acid here?')],
              [q('Túi ngọc mọc quanh cái nhân', 'A sac growing round the bead'), q('Tấm ván có đang lớn lên không?', 'Is the board growing?')],
              [q('Ánh cầu vồng trên mặt ngọc', 'The rainbow sheen on a pearl'), q('Nam đang nhìn màu hay đang bẻ?', 'Is Nam looking at colours or bending?')],
              [q('Muốn vỡ phải phá hết lớp này tới lớp kia, nên xà cừ khó gãy', 'To break, one layer after another must fail, so nacre is hard to snap'), q('Mỗi lớp keo là một trạm chặn.', 'Each glue layer is a checkpoint.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ván ép có vài lớp gỗ, xà cừ có cả ngàn lớp khoáng.', 'The picture breaks at one point: plywood has a few wooden layers, nacre has a thousand mineral ones.'),
            { svg: figA2, alt: q('Tấm ván ép nhiều lớp.', 'A plywood board with many layers.') }),
          {
            id: 'c12pe-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con mua mấy con nghêu sống, tính nhét cát vô rồi nuôi trong thau: “Mai mốt có ngọc bán!” Con nói gì?', 'A friend buys live clams, plans to push sand inside and keep them in a basin: “Soon I will have pearls to sell!” What do you say?'),
            figure: { svg: figA3, alt: q('Mấy hạt cát và con nghêu.', 'Grains of sand and a clam.') },
            points: [
              q('Hạt cát thường bị đẩy ra; ngọc cần tế bào màng áo tạo thành túi.', 'Sand is usually pushed out; a pearl needs mantle cells to form a sac.'),
              q('Nghêu trong thau thiếu thức ăn và oxygen, vài ngày là chết.', 'In a basin clams lack food and oxygen and die within days.'),
              q('Ngọc nuôi cần đúng loài, đúng kĩ thuật và nhiều năm.', 'Cultured pearls need the right species, skill and years.')
            ],
            model: q('Con nói: “Nhét cát vô nó sẽ đẩy ra hà. Người ta phải cấy một mẩu màng áo để nó mọc thành túi, rồi nuôi ngoài nước sạch cả mấy năm. Nghêu để trong thau thì tội nó, mấy bữa là chết. Mình coi video trại nuôi ngọc đi, hay hơn.”', 'I say, “It will just push the sand out. Farmers graft a bit of mantle so that a sac grows, then keep the oysters in clean water for years. Clams in a basin would soon die, poor things. Let us watch a video of a pearl farm instead.”'),
            explain: q('Chuyện hạt cát hoá ngọc nghe hay, nhưng hiếm khi đúng.', 'The tale of sand turning to pearl is charming but rarely true.')
          }
        ],
        mission: q('Thả một mẩu vỏ trứng sạch vào ly giấm, mẩu khác vào ly nước. Coi bọt ở ly nào. Hôm sau vớt ra, so mẩu nào mềm và mỏng hơn. Vỏ trứng cũng là CaCO₃ như ngọc.', 'Put a clean piece of eggshell in vinegar and another in water. Which one bubbles? Next day compare: which is softer and thinner? Eggshell is CaCO₃, just like pearl.')
      },
      review: {
        cards: [
          { id: 'c12pe-r1', front: q('Ngọc trai làm từ gì?', 'What is a pearl made of?'), back: q('Gần hết là CaCO₃, thêm chút protein.', 'Nearly all CaCO₃, with a little protein.') },
          { id: 'c12pe-r2', front: q('Bộ phận nào của con trai tạo ra ngọc?', 'Which part of an oyster makes pearls?'), back: q('Tế bào màng áo, mọc thành cái túi.', 'Mantle cells, which grow into a sac.') },
          { id: 'c12pe-r3', front: q('Vì sao xà cừ dai?', 'Why is nacre tough?'), back: q('Lớp protein làm vết nứt phải rẽ ngang.', 'Protein layers make cracks turn aside.') },
          { id: 'c12pe-r4', front: q('Vì sao ngọc óng ánh?', 'Why does a pearl shimmer?'), back: q('Ánh sáng giao thoa ở các phiến rất mỏng.', 'Light interferes in very thin tablets.') },
          { id: 'c12pe-r5', front: q('Vì sao không rửa ngọc bằng giấm?', 'Why not wash pearls in vinegar?'), back: q('Acid hoà tan CaCO₃ của ngọc.', 'Acid dissolves the CaCO₃ in them.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
