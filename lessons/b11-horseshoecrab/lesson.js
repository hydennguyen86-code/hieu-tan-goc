/* Lesson: b11-horseshoecrab — Con sam: hemocyanin, tế bào máu gặp nội độc tố thì đông, thử thuốc tiêm, so biển có độc (Sinh học 11, miễn dịch, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-horseshoecrab/crab-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BK = '#334155', SK = '#fcd9b6', PK = '#fda4af', SB = '#93c5fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }
  var ABC = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  function q2(inner) { return card(inner + sep(172) + ques(286, 84), 126); }
  function crab(x, y, s) { return path('M' + x + ',' + (y + 14 * s) + ' V' + (y + 54 * s), INK, 4) + '<path d="M' + (x - 34 * s) + ',' + (y + 10 * s) + ' Q' + (x - 34 * s) + ',' + (y - 28 * s) + ' ' + x + ',' + (y - 28 * s) + ' Q' + (x + 34 * s) + ',' + (y - 28 * s) + ' ' + (x + 34 * s) + ',' + (y + 10 * s) + ' L' + (x + 18 * s) + ',' + (y + 22 * s) + ' H' + (x - 18 * s) + ' Z" fill="#a16207" stroke="' + INK + '" stroke-width="4"/>' + path('M' + (x - 16 * s) + ',' + (y - 10 * s) + ' L' + (x - 12 * s) + ',' + (y + 8 * s) + ' M' + (x + 16 * s) + ',' + (y - 10 * s) + ' L' + (x + 12 * s) + ',' + (y + 8 * s), INK, 3) + ball(x - 22 * s, y - 4 * s, 3, INK) + ball(x + 22 * s, y - 4 * s, 3, INK); }
  function drop(x, y, c) { return '<path d="M' + x + ',' + (y - 24) + ' Q' + (x + 22) + ',' + (y + 4) + ' ' + x + ',' + (y + 18) + ' Q' + (x - 22) + ',' + (y + 4) + ' ' + x + ',' + (y - 24) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function germ(x, y) { return rect(x - 9, y - 5, 18, 10, RD, 5, INK, 2); }
  var figHook = q2(crab(104, 48, 1.05));

  /* learning part 1 */
  var figSpider = mid(crab(78, 54, 0.65) + ball(132, 62, 10, DG) + ball(132, 44, 6, DG) + path('M122,56 L110,46 M122,62 H108 M122,68 L110,78 M142,56 L154,46 M142,62 H156 M142,68 L154,78', INK, 3));
  var figCopper = mid(ball(76, 62, 13, '#c2410c') + ball(132, 62, 13, '#c2410c') + ball(98, 62, 8, RD) + ball(111, 62, 8, RD));
  var figTwo = mid(drop(80, 62, BL) + drop(130, 62, WH));

  /* learning part 2 */
  var figSea = mid(rect(56, 22, 96, 80, SB, 4) + germ(74, 40) + germ(110, 52) + germ(136, 36) + germ(84, 78) + germ(128, 84));
  var figCell = mid(ball(104, 62, 36, WH) + [[90, 48], [112, 44], [124, 62], [110, 78], [88, 74], [104, 60]].map(function (p) { return ball(p[0], p[1], 5, BL); }).join(''));
  var figClot = mid(path('M58,30 L150,94 M58,94 L150,30 M58,62 H150 M104,22 V102 M66,22 L142,102 M142,22 L66,102', BL, 3) + germ(104, 62) + germ(78, 44) + germ(130, 80));

  /* learning part 3 */
  var figTest = mid(rect(68, 26, 22, 72, WH, 8) + rect(118, 26, 22, 72, WH, 8) + rect(70, 60, 18, 36, SB, 6, SB, 1) + rect(120, 60, 18, 36, BL, 6, BL, 1));
  var figSwap = mid(crab(74, 56, 0.55) + path('M100,62 H114 M108,55 L115,62 L108,69', INK, 4) + rect(124, 34, 24, 58, WH, 8) + rect(126, 58, 20, 32, GN, 6, GN, 1));

  /* questions */
  var figC1 = q2('<path d="M72,60 Q72,24 104,24 Q136,24 136,60 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="4"/>' + path('M78,62 Q70,84 82,100 M94,62 Q90,84 96,102 M114,62 Q118,84 112,102 M130,62 Q138,84 126,100', INK, 5) + ball(94, 44, 4, WH) + ball(114, 44, 4, WH));
  var figC2 = q2(rect(84, 34, 40, 66, WH, 4) + rect(90, 20, 28, 14, GY, 2) + rect(86, 62, 36, 36, SB, 3, SB, 1));
  var figP1 = q2(drop(104, 62, BL) + path('M66,96 L142,26', RD, 6));
  var figP2 = q2(crab(104, 56, 0.9) + path('M84,40 L98,54', RD, 5) + germ(66, 28) + germ(142, 28));
  var figP3 = q2(rect(66, 30, 22, 66, WH, 8) + rect(68, 60, 18, 34, SB, 6, SB, 1) + '<ellipse cx="126" cy="78" rx="22" ry="16" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M116,62 Q108,36 114,30 M124,62 Q124,36 130,32', INK, 5));
  var figP4 = q2(crab(80, 44, 0.5) + crab(128, 44, 0.5) + crab(104, 84, 0.4));
  var figP5 = ABC;
  var figP6 = q2(rect(84, 18, 40, 56, SB, 6) + path('M104,74 V104', INK, 4) + ball(104, 88, 5, WH));
  var figA1 = q2(crab(104, 42, 0.7) + path('M58,84 H150', INK, 5) + '<path d="M80,104 Q74,94 82,88 Q86,96 90,88 Q98,96 90,104 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M118,104 Q112,94 120,88 Q124,96 128,88 Q136,96 128,104 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="2"/>');
  var figA2 = q2(rect(70, 26, 50, 78, '#ca8a04', 2) + ball(110, 66, 4, INK) + '<path d="M130,40 Q130,24 142,24 Q154,24 154,40 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>');
  var figA3 = q2(crab(78, 54, 0.6) + rect(112, 40, 40, 40, WH, 4) + path('M132,48 V72 M120,60 H144', RD, 7));
  var figSummary = figClot;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-horseshoecrab',
    version: 1,
    minutes: 45,
    summary: q('Máu sam chở oxy bằng đồng nên màu xanh. Tế bào máu gặp nội độc tố thì làm máu đông, nhốt vi khuẩn. Người ta dùng nó để thử thuốc tiêm.', 'Its blood carries oxygen with copper, so it is blue. Blood cells clot at endotoxin and trap germs. People use this to test injections.'),
    terms: [q('con sam', 'horseshoe crab'), q('hemocyanin', 'hemocyanin'), q('nội độc tố', 'endotoxin'), q('đông máu', 'clotting')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa Học Tí Hon', verified: '2026-12-27', title: q('Con sam: máu xanh, mười mắt', 'Blue blood and ten eyes (Vietnamese)'), url: 'https://www.youtube.com/watch?v=k4WpTdRI5Vw' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vì sao người ta lấy máu sam? (tiếng Anh)', 'Why do we harvest horseshoe crab blood?'), url: 'https://www.youtube.com/watch?v=VgEbcQxFUu8' }
    ],
    steps: {
      hook: {
        scenario: q('Trong phim khoa học, một con vật úp cái mai như mũ bảo hiểm, đuôi nhọn như que tăm. Người ta cẩn thận lấy của nó ít máu. Nam trố mắt: ống nghiệm đầy một thứ xanh như màu áo đồng phục.', 'In a science film there is an animal under a shell like a helmet, with a tail like a toothpick. People carefully draw a little of its blood. Nam stares: the tube fills with something as blue as a school shirt.'),
        prompt: q('Sao máu nó màu xanh?', 'Why is its blood blue?'),
        figure: { svg: figHook, alt: q('Con vật có mai tròn và đuôi nhọn.', 'An animal with a round shell and a spiky tail.') },
        options: [
          { text: q('Nó ăn nhiều rong biển', 'It eats lots of seaweed') },
          { text: q('Máu nó thiếu oxy trầm trọng', 'Its blood badly lacks oxygen') },
          { text: q('Máu nó chở oxy bằng đồng', 'Its blood carries oxygen with copper') }
        ],
        answer: 2,
        reveal: q('Máu nó chở oxy bằng đồng. Máu mình có sắt nên màu đỏ. Máu con sam có hemocyanin, một protein chứa đồng. Gắn oxy vào thì nó hoá xanh lam. Con sam vẫn khoẻ mạnh, không thiếu gì cả.', 'Its blood carries oxygen with copper. Ours has iron, so it is red. The horseshoe crab has hemocyanin, a protein with copper in it. Once oxygen is attached it turns blue. The animal is perfectly healthy.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-horseshoecrab/crab-lab',
        tasks: [
          { id: 'b11sb-t1', auto: true, text: q('Mở Giúp hay hại sam. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Help or harm. Get 4 cases right on the first guess.') },
          { id: 'b11sb-t2', auto: true, text: q('Mở Vết xước, mũi kim. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Scratches and needles. Get 4 cases right on the first guess.') },
          { id: 'b11sb-t3', auto: false, text: q('Tìm hình chụp mặt bụng của con sam. Đếm xem nó có mấy đôi chân. Rồi đánh dấu.', 'Find a photo of a horseshoe crab from below. Count its pairs of legs. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Dòng máu xanh', 'Blue blood'), items: [
              { svg: figSpider, alt: q('Con sam và con nhện.', 'A horseshoe crab and a spider.'), text: q('**Con sam** không phải cua. Nó **gần với nhện** hơn, tổ tiên có từ trước khủng long.', 'The **horseshoe crab** is no crab. It is **closer to spiders**, with ancestors older than dinosaurs.') },
              { svg: figCopper, alt: q('Hai nguyên tử đồng kẹp một phân tử oxy.', 'Two copper atoms holding one oxygen molecule.'), text: q('Máu nó có **hemocyanin**. **Hai nguyên tử đồng** cùng giữ **một phân tử oxy**.', 'Its blood has **hemocyanin**. **Two copper atoms** together hold **one oxygen molecule**.') },
              { svg: figTwo, alt: q('Giọt máu xanh và giọt máu nhạt màu.', 'A blue drop and a pale drop.'), text: q('Có oxy thì máu **xanh lam**. Nhả oxy ra, máu **gần như không màu**.', 'With oxygen it is **blue**. Once the oxygen is gone, it is **almost colourless**.') }
          ] },
          { type: 'check', question: mc('b11sb-c1', 'predict',
            q('Con bạch tuộc cũng chở oxy bằng protein chứa đồng. Máu nó vừa đi qua mang, nhận đầy oxy. Máu đó có màu gì?', 'An octopus also carries oxygen with a copper protein. Its blood has just left the gills, full of oxygen. What colour is it?'),
            [
              [q('Đỏ', 'Red'), q('Màu đỏ của máu mình đến từ kim loại nào?', 'Which metal makes our blood red?')],
              [q('Y như máu sam', 'Just like a horseshoe crab’s'), q('Cùng một cách chở thì cùng một màu.', 'Same carrier, same colour.'), true],
              [q('Đen', 'Black'), q('Con có thấy chất nào màu đen ở đây không?', 'Is anything here black?')],
              [q('Bảy sắc cầu vồng, đổi màu theo bài hát mà nó đang nghe trong hang, tới điệp khúc thì lấp lánh', 'All seven rainbow colours, changing with the song it plays at home and sparkling in the chorus'), q('Bạch tuộc có nghe nhạc trong hang không?', 'Does it play music in its den?')]
            ],
            q('Nhiều loài ốc, tôm, cua, nhện cũng dùng protein này.', 'Many snails, shrimps, crabs and spiders use this protein too.'),
            { svg: figC1, alt: q('Con bạch tuộc.', 'An octopus.') }) },
          { type: 'chain', title: q('Cái bẫy trong máu', 'The trap in the blood'), items: [
              { svg: figSea, alt: q('Nước biển có nhiều vi khuẩn.', 'Sea water with many bacteria.'), text: q('Biển **đầy vi khuẩn**. Con sam không có kháng thể như mình, nên cần cách khác.', 'The sea is **full of bacteria**. It has no antibodies like ours, so it needs another way.') },
              { svg: figCell, alt: q('Một tế bào chứa nhiều hạt xanh.', 'A cell full of blue grains.'), text: q('**Tế bào máu** của nó chứa đầy **hạt**. Chúng nhận ra **nội độc tố**, tức mảnh vỏ của nhiều loại vi khuẩn.', 'Its **blood cells** are packed with **grains**. They sense **endotoxin**, wall fragments of many bacteria.') },
              { svg: figClot, alt: q('Lưới sợi xanh quấn quanh vi khuẩn.', 'A blue mesh around bacteria.'), text: q('Vừa gặp, tế bào **trút hạt** ra. Máu **đông thành gel**, dính chặt vi khuẩn lại.', 'On contact the cells **spill their grains**. Blood **sets into a gel** that sticks the bacteria fast.') }
          ] },
          { type: 'check', question: mc('b11sb-c2', 'explain',
            q('Một lọ thuốc tiêm đã nấu kĩ, không còn vi khuẩn sống nào. Tiêm vào, người bệnh vẫn có thể sốt cao. Vì sao?', 'A vial of medicine has been heated until no germ is alive. Injected, it can still cause a high fever. Why?'),
            [
              [q('Thuốc còn nóng', 'It is still hot'), q('Người ta có tiêm thuốc lúc còn nóng không?', 'Would anyone inject it hot?')],
              [q('Vi khuẩn sống lại', 'The germs revive'), q('Vi khuẩn chết rồi có sống lại được không?', 'Can dead germs come back?')],
              [q('Mảnh vỏ vi khuẩn còn đó', 'Bits of germ wall remain'), q('Cơ thể thấy mảnh vỏ là báo động ngay.', 'The body sounds the alarm at those bits.'), true],
              [q('Lọ thuốc giận vì bị nấu, nên vào người rồi còn ngồi than thở suốt đêm làm ai cũng nóng ruột', 'The vial sulks about being cooked and moans all night inside you until everyone gets hot and bothered'), q('Lọ thuốc có biết giận không?', 'Can a vial sulk?')]
            ],
            q('Vì vậy thuốc tiêm phải thử riêng nội độc tố, không chỉ thử vi khuẩn sống.', 'So injections are tested for endotoxin as well as for living germs.'),
            { svg: figC2, alt: q('Lọ thuốc tiêm.', 'A vial of medicine.') }) },
          { type: 'chain', title: q('Người mượn cái bẫy', 'People borrow the trap'), items: [
              { svg: figTest, alt: q('Hai ống nghiệm, một ống nhạt, một ống đậm.', 'Two test tubes, one pale and one dark.'), text: q('Trộn **dịch chiết** từ tế bào này với thuốc tiêm. **Đông lại** là thuốc **nhiễm nội độc tố**, phải bỏ.', 'Mix an **extract** of these cells with an injection. If it **clots**, there is **endotoxin** and the batch is thrown out.') },
              { svg: figSwap, alt: q('Con sam, mũi tên, ống nghiệm màu xanh lá.', 'A horseshoe crab, an arrow and a green tube.'), text: q('Sam được **thả về biển**, nhưng **một phần bị chết**. Nay đã có **chất thử nhân tạo** thay dần.', 'They are **returned to the sea**, but **some die**. A **man-made test** is now taking over bit by bit.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ước tính số sam chết sau khi lấy máu rất khác nhau, chừng 15 đến 30%.', 'Estimates of deaths after bleeding vary a lot, roughly 15 to 30%.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: con vật này chở oxy bằng gì, và nó chống kẻ xâm nhập bằng cách nào?', 'Ask: what does this animal carry oxygen with, and how does it fight invaders?') },
        keyPoints: [
          { svg: figCopper, alt: q('Đồng giữ oxy, máu có màu xanh.', 'Copper holds oxygen, so it is blue.'), text: q('Protein đó tên là hemocyanin.', 'The protein is hemocyanin.') },
          { svg: figClot, alt: q('Gặp nội độc tố thì máu đông lại.', 'Endotoxin makes the blood clot.'), text: q('Vi khuẩn bị nhốt bên trong.', 'Germs are trapped inside.') },
          { svg: figSwap, alt: q('Chất thử nhân tạo giúp sam sống.', 'Man-made tests spare the animals.'), text: q('Thuốc tiêm vẫn được thử kĩ.', 'Injections are still checked.') }
        ],
        links: [
          { lesson: 'b11-immunity', note: q('Con đã biết miễn dịch bẩm sinh phản ứng nhanh với dấu hiệu chung của vi khuẩn. Tế bào máu của con sam là một ví dụ rất rõ.', 'You know innate immunity reacts fast to signs shared by many germs. The blood cells here are a very clear example.') }
        ]
      },
      practice: {
        questions: [
          mc('b11sb-p1', 'find-error',
            q('Bạn nói: “Máu sam là thuốc quý, uống vào khoẻ như voi.” Nhầm ở đâu?', 'A friend says, “This blood is a precious cure. Drink it and you will be strong as an elephant.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Bệnh viện dùng nó để chữa hay để thử?', 'Do hospitals treat with it or test with it?')],
              [q('Phải uống lúc đói', 'Drink it before meals'), q('Có ai kê nó làm thuốc uống không?', 'Does anyone prescribe it?')],
              [q('Phải nói là khoẻ như cọp', 'Strong as a tiger'), q('Đổi con vật thì câu có đúng hơn không?', 'Does a new animal make it true?')],
              [q('Nó được dùng làm chất thử, cho biết thuốc tiêm có nhiễm bẩn hay không, chứ không chữa bệnh', 'It is used as a test that shows if injections are contaminated; it does not cure anything'), q('Nó giúp mình an toàn mà không hề vào người mình.', 'It keeps us safe without ever entering us.'), true]
            ],
            q('Uống máu động vật sống còn dễ nhiễm kí sinh trùng và vi khuẩn.', 'Drinking raw animal blood can also give you parasites and germs.'),
            { svg: figP1, alt: q('Giọt máu xanh bị gạch chéo.', 'A crossed-out drop of blue blood.') }),
          mc('b11sb-p2', 'what-if',
            q('Giả sử một con sam sinh ra không có loại tế bào chứa hạt đó. Nó bị đá cứa một vết nhỏ. Điều gì dễ xảy ra?', 'Suppose one were born without those grain-filled cells. A rock gives it a small cut. What is likely to happen?'),
            [
              [q('Nó lớn nhanh hơn', 'It grows faster'), q('Vết thương hở giữa biển thì ai vào trước?', 'With an open cut in the sea, who gets in first?')],
              [q('Máu nó hoá đỏ', 'Its blood turns red'), q('Màu máu do tế bào hay do protein chở oxy?', 'Does colour come from cells or from the oxygen carrier?')],
              [q('Nó bị nhiễm trùng nặng', 'It gets badly infected'), q('Không còn gì vây bắt vi khuẩn ở cửa vào.', 'Nothing is left to trap germs at the entrance.'), true],
              [q('Nó tự dán băng cá nhân hình siêu nhân rồi khoe khắp rạn đá, con nào cũng xin một miếng', 'It puts on a superhero plaster and shows it all round the reef until every neighbour wants one too'), q('Con sam mua băng ở đâu?', 'Where would it buy plasters?')]
            ],
            q('Người thiếu bạch cầu cũng dễ nhiễm trùng như vậy.', 'People short of white blood cells catch infections easily too.'),
            { svg: figP2, alt: q('Con vật có vết xước, vi khuẩn ở gần.', 'An animal with a scratch and germs nearby.') }),
          mc('b11sb-p3', 'explain',
            q('Ngày trước người ta tiêm thử thuốc cho thỏ rồi đo xem thỏ có sốt không. Nay trộn thuốc với dịch chiết trong ống nghiệm. Vì sao đổi?', 'People used to inject medicine into rabbits and check for fever. Now they mix it with an extract in a test tube. Why change?'),
            [
              [q('Thỏ chạy nhanh quá', 'Rabbits are too quick'), q('Thỏ trong phòng thí nghiệm có chạy được không?', 'Can lab rabbits run off?')],
              [q('Nhanh, nhạy hơn, và không con thỏ nào phải bị tiêm rồi chờ xem có sốt', 'It is quicker and more sensitive, and no rabbit is injected and left to see if it gets ill'), q('Ống nghiệm cho kết quả rõ, không tuỳ con thỏ khoẻ hay yếu.', 'A tube gives a clear result whatever the health of a rabbit.'), true],
              [q('Ống nghiệm đẹp hơn', 'Tubes look nicer'), q('Người ta cần đẹp hay cần đúng?', 'Is it about looks or being right?')],
              [q('Thỏ không bao giờ sốt', 'Rabbits never get fever'), q('Vậy ngày trước đo cái gì?', 'Then what was measured before?')]
            ],
            q('Bớt hại con này mà lại phải bắt con kia, nên người ta tìm tiếp cách thứ ba.', 'It spared one animal but used another, so people went on to look for a third way.'),
            { svg: figP3, alt: q('Ống nghiệm và con thỏ.', 'A test tube and a rabbit.') }),
          {
            id: 'b11sb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một năm có 500 000 con sam bị lấy máu rồi thả về biển. Nếu 15% số đó chết sau khi thả thì mất bao nhiêu con?', 'In one year 500 000 of them are bled and put back in the sea. If 15% die after release, how many are lost?'),
            figure: { svg: figP4, alt: q('Nhiều con vật có mai.', 'Several shelled animals.') },
            answer: 75000, tolerance: 0, unit: q('con', 'animals'),
            commonErrors: [
              { value: 425000, feedback: q('Đó là số còn sống.', 'That is how many survive.') },
              { value: 7500, feedback: q('Con thử tính 10% trước xem được bao nhiêu.', 'Try 10% first. How many is that?') }
            ],
            wrongFeedback: q('10% của số đó là bao nhiêu?', 'What is 10% of that number?'),
            hint: q('Lấy tổng số nhân với phần trăm, chia cho một trăm.', 'Multiply the total by the percentage and divide by one hundred.'),
            explain: q('Mười lăm phần trăm nghe ít, mà ra cả một đàn lớn.', 'Fifteen per cent sounds small, yet it is a huge crowd.')
          },
          {
            id: 'b11sb-p5', type: 'order', kind: 'predict',
            prompt: q('Con sam bị trầy mai. Chuyện gì xảy ra trong máu nó? Xếp thứ tự.', 'Its shell gets scratched. What happens in the blood? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Vi khuẩn lọt vào vết trầy', 'Germs slip into the scratch') },
              { text: q('Tế bào máu chạm phải nội độc tố', 'A blood cell touches endotoxin') },
              { text: q('Tế bào trút hạt ra ngoài', 'The cell empties out its grains') },
              { text: q('Máu đông lại, nhốt vi khuẩn', 'Blood clots and traps the germs') }
            ],
            wrongFeedback: q('Ai phải tới trước thì tế bào mới báo động?', 'Who must arrive before the alarm goes?'),
            hint: q('Vào, chạm, trút, nhốt.', 'In, touch, empty, trap.'),
            explain: q('Cục đông vừa bịt vết thương vừa giam kẻ lạ.', 'The clot plugs the wound and jails the intruders in one go.')
          },
          mc('b11sb-p6', 'compute',
            q('Giới hạn nội độc tố là 5 EU cho mỗi kilôgam cơ thể trong một giờ. Một bé nặng 20 kg được truyền 500 mL dịch trong một giờ. Dịch được chứa nhiều nhất bao nhiêu?', 'The endotoxin limit is 5 EU per kilogram of body mass in one hour. A 20 kg child gets 500 mL of fluid in an hour. How much may the fluid contain at most?'),
            [
              [q('0,2 EU/mL', '0.2 EU/mL'), q('Tìm mức cho cả cơ thể trước, rồi chia cho thể tích.', 'Find the limit for the whole body, then divide by the volume.'), true],
              [q('0,01 EU/mL', '0.01 EU/mL'), q('Con đã nhân với cân nặng chưa?', 'Did you multiply by the body mass?')],
              [q('100 EU/mL', '100 EU/mL'), q('Đó là mức cho cả bé. Dịch có bao nhiêu mililít?', 'That is for the whole child. How many millilitres are there?')],
              [q('0,04 EU/mL', '0.04 EU/mL'), q('Con chia cân nặng cho thể tích. Còn giới hạn thì sao?', 'You divided mass by volume. What about the limit?')]
            ],
            q('EU là đơn vị đo nội độc tố. Trẻ càng nhẹ thì dịch truyền phải càng sạch.', 'EU is the unit for endotoxin. The lighter the child, the cleaner the fluid must be.'),
            { svg: figP6, alt: q('Túi dịch truyền.', 'A bag of drip fluid.') })
        ]
      },
      apply: {
        intro: q('Con vật lạ trên bếp nướng, chuông chống trộm, và một cuộc cãi nhau.', 'A strange animal on the grill, a burglar alarm and an argument.'),
        questions: [
          mc('b11sb-a1', 'real-world',
            q('Đi biển, chú của Lan bắt được một con có mai, đuôi nhọn, hơi nhỏ. Chú nói: “Sam đó, nướng ăn!” Lan nên làm gì?', 'At the beach Lan’s uncle catches a smallish animal with a shell and a spiky tail. “A sam! Let us grill it,” he says. What should Lan do?'),
            [
              [q('Can chú đừng ăn, vì so biển rất giống sam mà có độc chết người', 'Beg him not to eat it: the so bien looks almost the same and its poison kills'), q('Nướng hay luộc cũng không làm mất chất độc.', 'Neither grilling nor boiling removes the poison.'), true],
              [q('Nướng thật kĩ rồi ăn', 'Grill it very well'), q('Chất độc này có sợ lửa không?', 'Does this poison fear fire?')],
              [q('Ăn thử một miếng nhỏ', 'Try a small bite'), q('Chất độc cần nhiều hay ít mới gây hại?', 'Does it take much of this poison to do harm?')],
              [q('Hỏi thẳng con vật tên gì, rồi bắt nó viết bản cam kết có đóng dấu đỏ của uỷ ban rạn san hô', 'Ask the animal its name and make it sign a pledge with the red stamp of the coral reef council'), q('Con vật có viết được không?', 'Can the animal write?')]
            ],
            q('Ai lỡ ăn thì gọi 115 hoặc tới bệnh viện ngay, đừng chờ. Tê môi, tê lưỡi, yếu tay chân là dấu hiệu rất nguy. Chưa có thuốc giải.', 'If someone has eaten it, call 115 or go to hospital at once; do not wait. Numb lips or tongue and weak limbs are very serious signs. There is no antidote.'),
            { svg: figA1, alt: q('Con vật có mai trên bếp lửa.', 'A shelled animal over a fire.') }),
          mc('b11sb-a2', 'connect',
            q('Cửa hàng gắn chuông chống trộm: kẻ lạ vừa đụng tay nắm thì chuông hú, cửa sắt sập xuống nhốt luôn. Giống điều gì trong bài?', 'A shop has an alarm. The moment a stranger touches the handle it wails and steel shutters drop, locking them in. What in the lesson is this like?'),
            [
              [q('Máu đổi màu', 'Blood changing colour'), q('Ở đây có gì đổi màu không?', 'Does anything change colour here?')],
              [q('Đồng giữ oxy', 'Copper holding oxygen'), q('Có ai đang chở gì đi không?', 'Is anyone carrying anything?')],
              [q('Sam gần với nhện', 'Being kin to spiders'), q('Đây có phải chuyện họ hàng không?', 'Is this about family?')],
              [q('Chỉ cần gặp dấu vết của kẻ xâm nhập là phản ứng dây chuyền nổ ra và vây lại', 'A mere trace of an intruder sets off a chain reaction that closes in around it'), q('Một chút xíu thôi cũng đủ kích hoạt.', 'The tiniest bit is enough to trigger it.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chuông tắt rồi dùng lại được, còn tế bào trút hạt xong là hết.', 'The picture breaks at one point: an alarm can be reset, while a cell that empties its grains is finished.'),
            { svg: figA2, alt: q('Cánh cửa và chuông báo.', 'A door and an alarm.') }),
          {
            id: 'b11sb-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn nói: “Cứu người quan trọng nhất, cứ bắt hết sam lấy máu cũng được.” Con nói gì?', 'Your friend says, “Saving people comes first. Catch them all for their blood, who cares?” What do you say?'),
            figure: { svg: figA3, alt: q('Con sam và dấu cứu thương.', 'A horseshoe crab and a medical cross.') },
            points: [
              q('Cứu người đúng là quan trọng, thuốc phải được thử.', 'Saving people does matter, and medicine must be tested.'),
              q('Bắt hết thì sau này chẳng còn gì mà dùng.', 'Catch them all and nothing is left for later.'),
              q('Đã có chất thử nhân tạo thay được một phần.', 'A man-made test can already replace some of it.')
            ],
            model: q('Con nói: “Ừ, thuốc tiêm phải thử chớ, tao đồng ý. Mà bắt sạch thì mai mốt lấy gì thử nữa? Người ta làm được chất thử trong phòng thí nghiệm rồi đó. Xài cái đó nhiều lên thì vừa cứu được người, vừa để con sam yên.”', 'I say, “Sure, injections must be tested, I agree. But if we take them all, what do we test with next year? People can make the test in a lab now. Use more of that, and we save lives and leave the animals in peace.”'),
            explain: q('Hai điều tốt có khi giành nhau. Người giỏi là người tìm ra cách giữ được cả hai.', 'Two good things can clash. The clever move is to find a way to keep both.')
          }
        ],
        mission: q('Kể cho người nhà nghe vì sao không được ăn con vật giống sam. Hỏi xem có ai từng biết tới so biển chưa.', 'Tell your family why nobody should eat an animal that looks like a sam. Ask if anyone has heard of the so bien.')
      },
      review: {
        cards: [
          { id: 'b11sb-r1', front: q('Vì sao máu sam xanh?', 'Why is its blood blue?'), back: q('Vì chở oxy bằng protein có đồng.', 'A copper protein carries the oxygen.') },
          { id: 'b11sb-r2', front: q('Con sam gần với loài nào hơn, cua hay nhện?', 'Is it closer to crabs or spiders?'), back: q('Nhện.', 'Spiders.') },
          { id: 'b11sb-r3', front: q('Nội độc tố là gì?', 'What is endotoxin?'), back: q('Mảnh vỏ của nhiều loại vi khuẩn.', 'Wall fragments of many bacteria.') },
          { id: 'b11sb-r4', front: q('Máu sam giúp bệnh viện việc gì?', 'How does it help hospitals?'), back: q('Thử xem thuốc tiêm có nhiễm nội độc tố không.', 'It tests injections for endotoxin.') },
          { id: 'b11sb-r5', front: q('Bắt được con giống sam thì ăn được không?', 'Can you eat one you caught?'), back: q('Không. Có thể là so biển, rất độc.', 'No. It may be the very poisonous so bien.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
