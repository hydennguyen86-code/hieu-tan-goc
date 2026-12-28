/* Lesson: p11-cinema — Phim 3D: hai mắt, độ lệch hai hình, phân cực tròn (Vật lí 11, sóng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-cinema/depth-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#f97316', SK = '#fed7aa', LR = '#fecaca', LB = '#bfdbfe';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function eye(x, y) { return '<path d="M' + (x - 18) + ',' + y + ' Q' + x + ',' + (y - 17) + ' ' + (x + 18) + ',' + y + ' Q' + x + ',' + (y + 17) + ' ' + (x - 18) + ',' + y + ' Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="5.5" fill="' + INK + '"/>'; }
  function specs(x, y, a, b) { return rect(x, y, 36, 26, a, 5) + rect(x + 46, y, 36, 26, b, 5) + path('M' + (x + 37) + ',' + (y + 9) + ' H' + (x + 45), INK, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(64, 18, 80, 48, '#dbeafe', 3) + path('M88,56 L104,30 L120,56 Z', OR, 4) + specs(63, 82, LR, LB) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figTwo = centred(eye(78, 98) + eye(130, 98) + path('M80,80 L100,42 M128,80 L108,42', BL, 3) + ball(104, 30, 11, OR), 96);
  var figNear = centred(rect(58, 24, 42, 34, LR) + ball(88, 41, 6, OR) + rect(110, 24, 42, 34, LB) + ball(121, 41, 6, OR) + rect(58, 72, 42, 34, LR) + ball(81, 89, 6, GN) + rect(110, 72, 42, 34, LB) + ball(129, 89, 6, GN), 95);
  var figFuse = centred(rect(58, 28, 42, 34, LR) + rect(110, 28, 42, 34, LB) + path('M80,66 L98,84 M130,66 L112,84', GN, 5) + '<path d="M84,104 Q80,88 98,88 Q114,82 124,94 Q130,110 108,110 Q90,114 84,104 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>', 95);

  /* learning part 2 */
  var figBoth = centred(rect(62, 24, 60, 50, LR, 2, RD, 4) + path('M86,48 H148 V100 H86 Z', BL, 4), 95);
  var figSpin = centred(path('M92,46 Q70,34 60,58 Q56,86 82,88 M74,78 L84,88 L74,98', RD, 5) + path('M118,46 Q140,34 150,58 Q154,86 128,88 M136,78 L126,88 L136,98', BL, 5), 95);
  var figSpecs = centred(specs(63, 50, LR, LB) + path('M81,16 V40 M73,31 L81,41 L89,31', RD, 4) + path('M127,16 V40 M119,31 L127,41 L135,31', BL, 4), 96);

  /* learning part 3 */
  var figSilver = centred(rect(60, 26, 88, 58, '#e2e8f0', 2, INK, 5) + path('M74,70 L94,40 M96,70 L116,40 M118,70 L138,40', '#94a3b8', 4), 96);
  var figHead = centred(ball(104, 64, 34, SK) + rect(64, 44, 80, 30, '#334155', 6), 96);

  /* questions */
  var figC1 = card(path('M60,64 H96', BL, 9) + path('M112,64 H148', RD, 9) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(64, 26, 80, 56, '#dbeafe', 3) + path('M84,96 H124', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP1 = card(specs(63, 50, LR, LB) + sep(172) + ques(286, 84), 126);
  var figP2 = card(specs(63, 28, LB, LR) + path('M82,78 H126 M118,70 L128,78 L118,86 M126,100 H82 M90,92 L80,100 L90,108', GN, 4) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(104, 62, 34, SK) + path('M86,48 L98,56 M110,64 L122,72', INK, 7) + sep(172) + ques(286, 84), 126);
  var figP4 = card(path('M60,22 H148', INK, 6) + eye(82, 102) + eye(126, 102) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 38, 88, 50, '#334155', 2) + rect(72, 50, 28, 26, '#ffffff', 1) + rect(108, 50, 28, 26, '#ffffff', 1) + sep(172) + ques(286, 84), 126);
  var figA1 = card(ball(104, 44, 22, SK) + rect(78, 32, 52, 20, '#334155', 5) + path('M70,108 Q72,74 104,74 Q136,74 138,108', INK, 5) + sep(172) + ques(286, 84), 126);
  var figA2 = card(ball(104, 64, 28, SK) + '<ellipse cx="72" cy="64" rx="7" ry="11" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/><ellipse cx="136" cy="64" rx="7" ry="11" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(82, 48, 16, SK) + path('M58,106 Q60,74 82,74 Q104,74 106,106', INK, 5) + rect(120, 44, 34, 24, '#fef08a', 2) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(specs(63, 50, LR, LB) + path('M81,16 V40 M73,31 L81,41 L89,31', RD, 4) + path('M127,16 V40 M119,31 L127,41 L135,31', BL, 4), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-cinema',
    version: 1,
    minutes: 45,
    summary: q('Hai mắt nhìn hai góc hơi khác nhau, não so độ lệch để biết xa gần. Phim 3D gửi cho mỗi mắt một hình nhờ ánh sáng phân cực và kính lọc.', 'Two eyes see slightly different views and the brain turns the shift into depth. 3D films send each eye its own view with polarised light.'),
    terms: [q('thị giác hai mắt', 'binocular vision'), q('độ lệch hai hình', 'disparity'), q('phân cực tròn', 'circular polarisation'), q('thực tế ảo', 'virtual reality')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Gửi Nị', verified: '2026-12-27', title: q('Kính 3D hoạt động như thế nào?', 'How do 3D glasses work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=hoQ1mlO1nrY' },
      { kind: 'video', lang: 'en', source: 'The Science Asylum', verified: '2026-12-27', title: q('Kính 3D hoạt động thế nào? (tiếng Anh)', 'How do 3D glasses work?!'), url: 'https://www.youtube.com/watch?v=-SMpGiNVymU' }
    ],
    steps: {
      hook: {
        scenario: q('Lan xem phim 3D, con cá mập lao thẳng vào mặt, cả rạp né sang bên. Lan tò mò nhắm một mắt lại: con cá bẹp dí, nằm im trên màn. Mở mắt ra, nó lại nhào tới.', 'Lan is watching a 3D film. A shark lunges at her face and the whole row ducks. Curious, she shuts one eye: the shark goes flat and stays on the screen. She opens it, and out it leaps again.'),
        prompt: q('Vì sao nhắm một mắt thì hết nổi?', 'Why does shutting one eye flatten it?'),
        figure: { svg: figHook, alt: q('Màn ảnh và cặp kính 3D.', 'A screen and 3D glasses.') },
        options: [
          { text: q('Nhắm mắt thì trời tối hơn', 'Shutting an eye makes it darker') },
          { text: q('Con cá sợ khi bị nhìn chăm chú', 'The shark is shy of being stared at') },
          { text: q('Phải có đủ hai mắt mới dựng được chiều sâu', 'It takes both eyes to build the depth') }
        ],
        answer: 2,
        reveal: q('Rạp chiếu cùng lúc hai cảnh quay từ hai góc hơi khác nhau. Kính 3D cho mắt trái nhận một cảnh, mắt phải nhận cảnh kia. Não so hai cảnh, thấy lệch nhau thì hiểu là có xa có gần. Nhắm một mắt, chỉ còn một cảnh, không có gì để so nữa.', 'The cinema shows two views at once, filmed from slightly different angles. The glasses give one to each eye. The brain compares them and reads the shift as near and far. Shut one eye and just one view is left, with nothing to compare.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-cinema/depth-lab',
        tasks: [
          { id: 'p11vr-t1', auto: true, text: q('Mở Xa hay gần. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Far or near. Get 4 cases right on the first guess.') },
          { id: 'p11vr-t2', auto: true, text: q('Mở Mắt nào thấy gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which eye sees what. Get 4 cases right on the first guess.') },
          { id: 'p11vr-t3', auto: false, text: q('Giơ ngón cái trước mặt. Nhắm mắt trái, rồi đổi sang nhắm mắt phải. Ngón cái nhảy đi đâu? Đưa lại gần hơn thì sao? Kể rồi đánh dấu.', 'Hold a thumb in front of you. Shut the left eye, then swap to the right. Where does the thumb jump? What if it is closer? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai mắt, hai hình', 'Two eyes, two pictures'), items: [
              { svg: figTwo, alt: q('Hai mắt cùng nhìn quả bóng.', 'Two eyes looking at a ball.'), text: q('Hai mắt cách nhau **chừng 6 cm**, nên mỗi mắt nhìn từ **một góc hơi khác**.', 'Eyes sit **about 6 cm** apart, so each looks from a **slightly different angle**.') },
              { svg: figNear, alt: q('Hai cặp hình, quả bóng gần lệch nhiều hơn.', 'Two pairs of pictures; the near ball shifts more.'), text: q('Vì vậy hai hình **không khớp hẳn**. Vật ở các độ sâu khác nhau thì **lệch khác nhau**.', 'So the two pictures **do not quite match**. Things at different depths **shift by different amounts**.') },
              { svg: figFuse, alt: q('Hai hình đi vào não.', 'Two pictures going to the brain.'), text: q('**Não ghép** hai hình làm một, và đổi **độ lệch** thành cảm giác **xa, gần**.', 'The **brain fuses** them and turns the **shift** into a sense of **near and far**.') }
          ] },
          { type: 'check', question: mc('p11vr-c1', 'predict',
            q('Con duỗi hai tay, đưa hai đầu ngón trỏ chạm vào nhau. Làm lại khi nhắm một mắt thì sao?', 'Stretch out both arms and bring your fingertips together. What if you try again with one eye shut?'),
            [
              [q('Dễ hơn', 'It gets easier'), q('Bớt một góc nhìn thì biết nhiều hơn hay ít hơn?', 'Does losing a viewpoint tell you more or less?')],
              [q('Hay chạm trượt hơn', 'You miss more often'), q('Một mắt khó biết ngón nào gần, ngón nào xa.', 'One eye struggles to tell which finger is nearer.'), true],
              [q('Y như cũ', 'Just the same'), q('Con đã thử thật chưa?', 'Have you really tried it?')],
              [q('Hai ngón tay cãi nhau xem ai được chạm trước, cuối cùng bỏ về hai túi áo và không nói chuyện nữa', 'The fingers argue over who may touch first, then retreat to separate pockets and stop talking'), q('Ngón tay có biết giận không?', 'Do fingers sulk?')]
            ],
            q('Người chỉ nhìn bằng một mắt vẫn sống tốt: não họ học cách dùng bóng, kích thước và chuyển động.', 'People who see with one eye manage well: the brain learns to use shadow, size and motion.'),
            { svg: figC1, alt: q('Hai đầu ngón tay sắp chạm nhau.', 'Two fingertips about to meet.') }) },
          { type: 'chain', title: q('Rạp phim gửi hai hình', 'The cinema sends two pictures'), items: [
              { svg: figBoth, alt: q('Hai khung hình chồng lên nhau.', 'Two overlapping frames.'), text: q('Rạp chiếu **hai hình** lên **cùng một màn**: một cho mắt trái, một cho mắt phải.', 'The cinema shows **two pictures** on **one screen**: one for each eye.') },
              { svg: figSpin, alt: q('Hai mũi tên xoay ngược nhau.', 'Two arrows turning opposite ways.'), text: q('Ánh sáng của mỗi hình **phân cực tròn**, xoay theo **hai chiều ngược nhau**. Mắt trần không phân biệt được.', 'Each picture’s light is **circularly polarised**, turning **opposite ways**. The bare eye cannot tell.') },
              { svg: figSpecs, alt: q('Kính 3D nhận hai mũi tên.', '3D glasses receiving two arrows.'), text: q('Mỗi **tấm kính** chỉ cho **một chiều xoay** đi qua. Vậy là mỗi mắt nhận đúng **một hình**.', 'Each **lens** passes just **one sense** of turning, so each eye gets exactly **one picture**.') }
          ] },
          { type: 'check', question: mc('p11vr-c2', 'explain',
            q('Đang xem phim 3D, con tháo kính ra thì thấy cảnh nhoè thành hai. Vì sao?', 'In a 3D film you take off the glasses and see a doubled blur. Why?'),
            [
              [q('Máy chiếu bị hỏng đúng lúc đó', 'The projector broke at that moment'), q('Đeo kính lại thì còn nhoè không?', 'Is it still blurred with the glasses back on?')],
              [q('Mắt con bị cận đột ngột', 'You suddenly became short-sighted'), q('Ra khỏi rạp mắt có mờ không?', 'Is it blurry outside?')],
              [q('Mỗi mắt nhận cả hai cảnh cùng lúc', 'Each eye gets both views at once'), q('Không còn gì tách chúng ra nữa.', 'Nothing separates them any more.'), true],
              [q('Diễn viên thấy con tháo kính thì ngại, chạy qua chạy lại thật nhanh cho con khỏi nhìn rõ mặt', 'The actors feel shy when you remove the glasses and dash about so you cannot see their faces'), q('Diễn viên trên màn có nhìn thấy con không?', 'Can actors on a screen see you?')]
            ],
            q('Chỗ nhoè nhiều là chỗ phim muốn cho nổi ra hay lùi vào nhiều.', 'Where the doubling is widest, the film wants things to pop out or sink in most.'),
            { svg: figC2, alt: q('Màn ảnh rạp phim.', 'A cinema screen.') }) },
          { type: 'chain', title: q('Màn bạc và kính VR', 'Silver screens and VR'), items: [
              { svg: figSilver, alt: q('Màn ảnh màu bạc.', 'A silver screen.'), text: q('Tường thường làm **rối kiểu phân cực**. Rạp phải dùng **màn phủ bạc** để giữ nguyên.', 'A plain wall **scrambles the polarisation**. Cinemas need a **silver screen** to preserve it.') },
              { svg: figHead, alt: q('Người đeo kính VR.', 'A person in a VR headset.'), text: q('**Kính VR** khỏi cần lọc: mỗi mắt có **khung hình riêng** ngay trước mặt. Mệt mắt thì **nghỉ**.', '**VR headsets** need no filter: each eye has **its own display** right in front. Tired eyes need a **rest**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi chiều sâu chỉ do hai mắt. Thật ra não còn dùng bóng đổ, vật che nhau, kích thước và chuyển động.', 'We treat depth as coming from two eyes alone. The brain also uses shadow, overlap, size and motion.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: mỗi mắt đang nhận hình nào, và hai hình lệch nhau bao nhiêu?', 'Ask: which picture is each eye getting, and how far apart are they?') },
        keyPoints: [
          { svg: figFuse, alt: q('Não so hai hình để biết xa gần.', 'The brain compares two pictures for depth.'), text: q('Đó là thị giác hai mắt.', 'That is binocular vision.') },
          { svg: figSpecs, alt: q('Kính 3D chia cho mỗi mắt một hình.', '3D glasses give each eye one picture.'), text: q('Nhờ ánh sáng phân cực.', 'Using polarised light.') },
          { svg: figHead, alt: q('Kính VR có hai khung hình riêng.', 'VR headsets have two displays.'), text: q('Chóng mặt thì tháo ra.', 'Take it off if dizzy.') }
        ],
        links: [
          { lesson: 'p11-polarised', note: q('Con đã biết kính phân cực chọn một chiều rung. Kính 3D chọn chiều xoay, mỗi bên một chiều.', 'You know a polariser picks one direction of vibration. 3D lenses pick a sense of turning, one each.') }
        ]
      },
      practice: {
        questions: [
          mc('p11vr-p1', 'find-error',
            q('Bạn nói: “Kính 3D kéo hình ra khỏi màn thật.” Nhầm ở đâu?', 'A friend says, “3D glasses really pull the picture out of the screen.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đưa tay ra có sờ được không?', 'Can you touch it?')],
              [q('Phải nói là máy lạnh thổi hình ra', 'It should say the air conditioning blows it out'), q('Tắt máy lạnh thì phim có phẳng lại không?', 'Would it go flat with the cooling off?')],
              [q('Phải nói là hình tự chui ra để xin bắp rang, ăn xong mới chịu quay vào đóng tiếp cảnh sau', 'It should say the picture climbs out to beg for popcorn and goes back for the next scene when full'), q('Bắp rang của con có vơi đi không?', 'Is any popcorn missing?')],
              [q('Màn vẫn phẳng, chiều sâu do não dựng lên', 'The screen stays flat; the brain builds the depth'), q('Kính chỉ chia phần cho hai mắt.', 'The glasses just share the views out.'), true]
            ],
            q('Mỗi người trong rạp ngồi một chỗ, nên thấy con cá mập ở vị trí hơi khác nhau.', 'Everyone sits in a different seat, so each sees the shark in a slightly different place.'),
            { svg: figP1, alt: q('Kính 3D.', '3D glasses.') }),
          mc('p11vr-p2', 'what-if',
            q('Giả sử nhà máy lắp tráo hai tấm kính trái và phải. Xem phim 3D sẽ ra sao?', 'Suppose the factory swapped the left and right lenses. What would a 3D film look like?'),
            [
              [q('Không thấy gì cả', 'You see nothing'), q('Ánh sáng còn đi qua kính không?', 'Does light still get through?')],
              [q('Vẫn đẹp như thường', 'It looks fine as usual'), q('Mắt trái lúc này nhận phần của ai?', 'Whose share is the left eye getting?')],
              [q('Chỗ gần hoá xa, chỗ xa hoá gần', 'Near turns far and far turns near'), q('Độ lệch bị đảo dấu nên não hiểu ngược.', 'The shift changes sign, so the brain reads it backwards.'), true],
              [q('Phim chạy ngược từ cuối về đầu, khán giả trẻ lại vài tuổi và phải mua vé trẻ em để ra về', 'The film runs backwards, the audience grows younger and needs child tickets to leave'), q('Tráo kính có làm phim đổi thứ tự không?', 'Would swapping lenses reorder the film?')]
            ],
            q('Não thấy bóng đổ và vật che nhau nói một đằng, độ lệch nói một nẻo, nên rất khó chịu.', 'Shadows and overlaps say one thing and the shift another, which feels very unpleasant.'),
            { svg: figP2, alt: q('Hai tấm kính bị đổi chỗ.', 'Two lenses swapped.') }),
          mc('p11vr-p3', 'explain',
            q('Rạp có thể dùng ánh sáng rung thẳng, nhưng nhiều rạp chọn kiểu xoay tròn. Lợi gì?', 'Cinemas could use light that vibrates in a line, but many choose circular light. What is the gain?'),
            [
              [q('Phim sáng gấp đôi', 'The film is twice as bright'), q('Kính lọc cho thêm hay bớt ánh sáng?', 'Do filters add or remove light?')],
              [q('Nghiêng đầu mà kính vẫn lọc đúng', 'Tilt your head and the lens still sorts properly'), q('Chiều xoay không đổi khi con nghiêng.', 'The sense of turning does not change as you tilt.'), true],
              [q('Rẻ hơn vé thường', 'It is cheaper than a normal ticket'), q('Giá vé có do kiểu rung quyết định không?', 'Does the vibration set the price?')],
              [q('Âm thanh hay hơn', 'The sound is better'), q('Kính có nằm trên tai không?', 'Do glasses filter sound?')]
            ],
            q('Với ánh sáng rung thẳng, nghiêng đầu là mỗi mắt bị lọt một phần hình của mắt kia.', 'With straight vibration, tilting lets part of the other eye’s picture leak in.'),
            { svg: figP3, alt: q('Gương mặt có hai mắt nghiêng.', 'A face with tilted eyes.') }),
          {
            id: 'p11vr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Hai mắt cách nhau 6,4 cm, màn cách 12 m. Trên màn, chấm cho mắt trái lệch sang phải 9,6 cm so với chấm cho mắt phải. Hai đường nhìn cắt nhau cách mắt bao nhiêu mét?', 'Eyes are 6.4 cm apart; the screen is 12 m away. On it, the left eye’s dot lies 9.6 cm to the right of the right eye’s dot. How many metres from the eyes do the sight lines cross?'),
            figure: { svg: figP4, alt: q('Màn ảnh và hai con mắt.', 'A screen and two eyes.') },
            answer: 4.8, tolerance: 0, unit: q('m', 'm'),
            commonErrors: [
              { value: 7.2, feedback: q('Đó là khoảng cách tính từ màn.', 'That is measured from the screen.') },
              { value: 8, feedback: q('Hai tam giác đồng dạng nào ghép lại thành cả đoạn 12 m?', 'Which two similar triangles together fill the 12 m?') }
            ],
            wrongFeedback: q('Vẽ hai đường nhìn chéo nhau: có hai tam giác đồng dạng.', 'Draw the crossing sight lines: two similar triangles appear.'),
            hint: q('Chia đoạn 12 m theo tỉ lệ hai cạnh đáy.', 'Split the 12 m in the ratio of the two bases.'),
            explain: q('Vì vậy con thấy chấm ấy lơ lửng giữa rạp, trước màn khá xa.', 'So the dot seems to hang in mid-air, well in front of the screen.')
          },
          {
            id: 'p11vr-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc quay tới lúc con giật mình: xếp thứ tự.', 'From filming to your jump of surprise: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hai ống kính ghi hai cảnh', 'Two lenses record two views') },
              { text: q('Máy chiếu đưa cả hai lên màn', 'The projector puts both on the screen') },
              { text: q('Kính chia phần cho từng mắt', 'Glasses give each eye its share') },
              { text: q('Não dựng chiều sâu', 'The brain builds the depth') }
            ],
            wrongFeedback: q('Phải quay phim trước đã.', 'Filming comes first.'),
            hint: q('Ghi, chiếu, chia, dựng.', 'Record, project, share, build.'),
            explain: q('Phim hoạt hình không có ống kính thật: máy tính vẽ sẵn hai cảnh.', 'Cartoons have no real lenses: a computer draws both views.')
          },
          mc('p11vr-p6', 'compute',
            q('Phim 3D cần 24 hình mỗi giây cho mỗi mắt. Phim dài 75 phút cần tất cả bao nhiêu hình?', 'A 3D film needs 24 pictures a second for each eye. How many pictures does a 75-minute film need?'),
            [
              [q('216 000 hình', '216,000 pictures'), q('Đổi phút ra giây, rồi nhớ có hai mắt.', 'Turn minutes into seconds, then remember two eyes.'), true],
              [q('108 000 hình', '108,000 pictures'), q('Đó là phần của mấy mắt?', 'How many eyes is that for?')],
              [q('3 600 hình', '3,600 pictures'), q('Con đã đổi phút ra giây chưa?', 'Have you turned minutes into seconds?')],
              [q('1 800 hình', '1,800 pictures'), q('Số liệu cho theo giây hay theo phút?', 'Is the rate per second or per minute?')]
            ],
            q('Vì vậy phim 3D tốn gấp đôi công vẽ và chỗ chứa so với phim thường.', 'So a 3D film takes twice the drawing and storage of an ordinary one.'),
            { svg: figP6, alt: q('Cuộn phim.', 'A strip of film.') })
        ]
      },
      apply: {
        intro: q('Kính thực tế ảo, tiếng muỗi trong đêm, và một người bạn bị cười.', 'A VR headset, a mosquito at night, and a friend being laughed at.'),
        questions: [
          mc('p11vr-a1', 'real-world',
            q('Em năm tuổi đeo kính thực tế ảo chơi được một lúc, kêu chóng mặt, đi loạng choạng. Con làm gì?', 'A five-year-old has been playing in a VR headset and feels dizzy, staggering about. What do you do?'),
            [
              [q('Tháo kính, cho em ngồi nghỉ, báo người lớn', 'Take it off, sit them down and tell an adult'), q('Nhiều hãng ghi rõ độ tuổi được dùng, nhớ đọc.', 'Many makers state a minimum age; read it.'), true],
              [q('Cho chơi tiếp cho quen', 'Let them play on to get used to it'), q('Đang loạng choạng thì dễ va vào đâu?', 'What might a staggering child hit?')],
              [q('Đổi trò khác nhanh hơn', 'Switch to a faster game'), q('Cảnh chạy nhanh làm bớt hay thêm chóng mặt?', 'Do fast scenes ease dizziness?')],
              [q('Đưa em đi tàu lượn thật để hai cơn chóng mặt gặp nhau, bắt tay làm hoà rồi cùng biến mất', 'Take them on a real roller coaster so the two dizzy spells can meet, shake hands and vanish'), q('Chóng mặt cộng chóng mặt ra gì?', 'What is dizzy plus dizzy?')]
            ],
            q('Chơi kính này cần chỗ trống, có người lớn canh, và nghỉ thường xuyên.', 'A headset needs clear space, an adult watching and frequent breaks.'),
            { svg: figA1, alt: q('Em nhỏ đeo kính thực tế ảo.', 'A small child in a VR headset.') }),
          mc('p11vr-a2', 'connect',
            q('Trong bóng tối, nghe tiếng muỗi, con đoán được nó ở bên trái hay bên phải. Giống điều gì trong bài?', 'In the dark you hear a mosquito and can tell if it is left or right. What in the lesson is this like?'),
            [
              [q('Màn bạc phản chiếu ánh sáng', 'A silver screen reflecting light'), q('Trong bóng tối có màn nào không?', 'Is there a screen in the dark?')],
              [q('Kính chặn bớt ánh sáng', 'Glasses blocking some light'), q('Tai con có đeo kính lọc không?', 'Do your ears wear filters?')],
              [q('Tranh vẽ hố giả trên đường', 'A fake pit painted on a road'), q('Con muỗi có phải là giả không?', 'Is the mosquito fake?')],
              [q('Não so hai tín hiệu lệch nhau để định vị', 'The brain compares two slightly different signals'), q('Hai tai cũng nhận tiếng hơi khác nhau.', 'Two ears also get slightly different sounds.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tai so thời gian và độ to, còn mắt so vị trí của hình.', 'The picture breaks at one point: ears compare time and loudness; eyes compare position.'),
            { svg: figA2, alt: q('Cái đầu với hai tai.', 'A head with two ears.') }),
          {
            id: 'p11vr-a3', type: 'open', kind: 'explain',
            prompt: q('Cả nhóm định đi xem phim 3D. Một bạn nói nhỏ là mình không bao giờ thấy hình nổi lên, rồi bị cười. Con nói gì, làm gì?', 'Your group plans a 3D film. One friend quietly says they never see things pop out, and gets laughed at. What do you say and do?'),
            figure: { svg: figA3, alt: q('Một người bạn và tấm vé.', 'A friend and a ticket.') },
            points: [
              q('Không cười: có người như vậy thật, không phải lỗi của bạn.', 'No laughing: some people are like that, and it is not their fault.'),
              q('Khuyên bạn kể ba mẹ và đi khám mắt.', 'Suggest telling a parent and having an eye test.'),
              q('Đổi sang phim thường để cả nhóm cùng vui.', 'Switch to an ordinary film so everyone enjoys it.')
            ],
            model: q('Con nói: “Có người như vậy thật mà, đừng cười.” Có thể hai mắt bạn chưa phối hợp được với nhau, hoặc một mắt nhìn yếu hơn. Con khuyên bạn kể ba mẹ để đi khám, vì khám sớm thì dễ chữa hơn. Còn hôm nay, cả nhóm xem bản thường cũng vui.', 'I say, “Some people really are like that, so do not laugh.” Their eyes may not work together, or one may be weaker. I suggest telling a parent and getting an eye test, as early care works better. For today, we can all enjoy the ordinary version.'),
            explain: q('Đeo kính 3D mà nhức đầu hoài cũng là lúc nên đi khám mắt.', 'Constant headaches with 3D glasses are another reason for an eye test.')
          }
        ],
        mission: q('Cuộn tờ giấy thành cái ống, đưa lên trước mắt phải. Mở cả hai mắt, giơ bàn tay trái sát cạnh ống, cách mặt chừng một gang. Con thấy gì trên bàn tay? Đoán trước rồi hãy thử. Vì sao có cái lỗ?', 'Roll a sheet of paper into a tube and hold it to your right eye. Keep both eyes open and hold your left hand beside the tube, about a hand-span away. What do you see on your hand? Guess first. Why is there a hole?')
      },
      review: {
        cards: [
          { id: 'p11vr-r1', front: q('Vì sao hai mắt thấy hai hình khác nhau?', 'Why do two eyes see different pictures?'), back: q('Chúng nhìn từ hai góc.', 'They look from two angles.') },
          { id: 'p11vr-r2', front: q('Não dùng độ lệch để làm gì?', 'What does the brain do with the shift?'), back: q('Suy ra xa, gần.', 'Works out near and far.') },
          { id: 'p11vr-r3', front: q('Rạp 3D chiếu mấy hình một lúc?', 'How many pictures does a 3D cinema show at once?'), back: q('Hai hình.', 'Two.') },
          { id: 'p11vr-r4', front: q('Mỗi tấm kính 3D làm gì?', 'What does each 3D lens do?'), back: q('Chỉ cho một chiều xoay đi qua.', 'Passes just one sense of turning.') },
          { id: 'p11vr-r5', front: q('Vì sao rạp cần màn bạc?', 'Why a silver screen?'), back: q('Để giữ nguyên kiểu phân cực.', 'To preserve the polarisation.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
