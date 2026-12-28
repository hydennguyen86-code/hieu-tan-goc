/* Lesson: c12-ruby — Hồng ngọc: ion Cr3+ trong nhôm oxide, trường tinh thể, huỳnh quang (Hoá học 12, kim loại chuyển tiếp, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-ruby/gem-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', RB = '#ef4444', VI = '#7c3aed', YE = '#fde047';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function gem(x, y, c) { return '<path d="M' + (x - 24) + ',' + (y - 8) + ' L' + (x - 12) + ',' + (y - 22) + ' H' + (x + 12) + ' L' + (x + 24) + ',' + (y - 8) + ' L' + x + ',' + (y + 24) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 24) + ',' + (y - 8) + ' H' + (x + 24) + ' M' + (x - 9) + ',' + (y - 8) + ' L' + x + ',' + (y + 24) + ' L' + (x + 9) + ',' + (y - 8), INK, 2); }
  function go(x, y, w, c) { return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 8) + ',' + (y - 6) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 8) + ',' + (y + 6), c, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(gem(82, 62, '#fff') + gem(140, 62, RB) + sep(180) + ques(290, 84), 126);

  /* learning part 1 */
  var figPure = centred(gem(100, 62, '#fff'), 100);
  var figSwap = centred(ball(68, 42, 9, '#e2e8f0') + ball(92, 42, 9, '#e2e8f0') + ball(116, 42, 9, '#e2e8f0') + ball(140, 42, 9, '#e2e8f0') + ball(68, 74, 9, '#e2e8f0') + ball(92, 74, 9, RB) + ball(116, 74, 9, '#e2e8f0') + ball(140, 74, 9, '#e2e8f0'), 96);
  var figEat = centred(go(56, 40, 22, VI) + go(56, 60, 22, GN) + go(56, 80, 22, RD) + gem(110, 62, RB) + go(140, 60, 26, RD), 89);

  /* learning part 2 */
  var figCage = centred(ball(100, 62, 10, RB) + ball(68, 62, 9, '#bae6fd') + ball(132, 62, 9, '#bae6fd') + ball(100, 32, 9, '#bae6fd') + ball(100, 92, 9, '#bae6fd') + ball(78, 84, 9, '#bae6fd') + ball(122, 40, 9, '#bae6fd'), 100);
  var figGlow = centred(go(56, 62, 24, VI) + gem(112, 62, RB) + path('M144,46 L156,38 M146,62 H160 M144,78 L156,86', RD, 4), 92);
  var figBlue = centred(gem(76, 62, RB) + gem(134, 62, '#60a5fa'), 95);

  /* learning part 3 */
  var figDrop = centred('<path d="M88,24 H112 L104,42 H96 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/><path d="M100,46 Q108,56 100,60 Q92,56 100,46 Z" fill="' + RB + '" stroke="' + INK + '" stroke-width="2"/>' + rect(86, 66, 28, 32, RB, 8), 100);
  var figLaser = centred(rect(58, 50, 60, 24, RB, 4) + path('M122,62 H160', RD, 6), 90);

  /* questions */
  var figC1 = card(ball(68, 42, 8, '#e2e8f0') + ball(90, 42, 8, '#e2e8f0') + ball(112, 42, 8, '#e2e8f0') + ball(134, 42, 8, '#e2e8f0') + ball(68, 76, 8, '#e2e8f0') + ball(90, 76, 8, '#e2e8f0') + ball(112, 76, 8, '#e2e8f0') + ball(134, 76, 5, RB) + sep(164) + ques(282, 84), 126);
  var figC2 = card(gem(80, 62, RB) + gem(138, 62, '#22c55e') + sep(178) + ques(289, 84), 126);
  var figP1 = card(rect(66, 36, 56, 56, '#fdba74', 4) + rect(82, 52, 24, 24, RB, 3) + sep(148) + ques(274, 84), 126);
  var figP2 = card(ball(76, 62, 12, RB) + path('M62,48 L90,76', INK, 4) + ball(126, 48, 9, GY) + ball(126, 78, 9, '#a78bfa') + sep(156) + ques(278, 84), 126);
  var figP3 = card(ball(68, 40, 10, YE) + gem(104, 70, RB) + rect(140, 48, 20, 44, RB, 2) + sep(178) + ques(289, 84), 126);
  var figP4 = card(rect(76, 66, 50, 26, '#fff', 3) + path('M58,96 H146 M101,62 V34 M88,34 H114', INK, 4) + sep(166) + ques(283, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(gem(80, 50, RB) + path('M58,92 H146 M112,62 H146 M129,62 V92', INK, 4) + sep(166) + ques(283, 84), 126);
  var figA1 = card(gem(82, 58, RB) + rect(118, 38, 40, 50, '#fff', 3) + path('M126,52 H150 M126,64 H150', GY, 3) + sep(178) + ques(289, 84), 126);
  var figA2 = card(path('M62,40 H144 M62,62 H144', OR, 3) + path('M62,84 Q82,74 103,84 Q124,94 144,84', OR, 3) + sep(164) + ques(282, 84), 126);
  var figA3 = card(path('M64,36 Q64,86 100,86 Q136,86 136,36', GY, 4) + ball(100, 82, 12, RB) + sep(160) + ques(280, 84), 126);
  var figSummary = centred(go(56, 40, 22, VI) + go(56, 60, 22, GN) + go(56, 80, 22, RD) + gem(110, 62, RB) + go(140, 60, 26, RD), 89);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-ruby',
    version: 1,
    minutes: 45,
    summary: q('Nhôm oxide không màu. Thay khoảng một phần trăm Al³⁺ bằng Cr³⁺ là có hồng ngọc: ion ấy ăn ánh sáng lục và tím, phần đỏ đi ra.', 'Aluminium oxide is colourless. Swap about one Al³⁺ in a hundred for Cr³⁺ and you have ruby: the ion takes green and violet, and red comes out.'),
    terms: [q('hồng ngọc', 'ruby'), q('nhôm oxide', 'aluminium oxide'), q('ion kim loại chuyển tiếp', 'transition-metal ion'), q('huỳnh quang', 'fluorescence')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HuyK - Thợ Chế Tác', verified: '2026-12-27', title: q('Sự hình thành của hồng ngọc', 'How rubies form (Vietnamese)'), url: 'https://www.youtube.com/watch?v=u0H552Y4qIY' },
      { kind: 'video', lang: 'en', source: 'Actually Chemistry', verified: '2026-12-27', title: q('Cùng một nguyên tử, hồng ngọc đỏ mà lục bảo xanh (tiếng Anh)', 'The same atom makes rubies red and emeralds green'), url: 'https://www.youtube.com/watch?v=9NK_QyqRqQM' }
    ],
    steps: {
      hook: {
        scenario: q('Bột nhôm oxide trên giấy nhám trắng tinh. Viên hồng ngọc cũng gần như toàn nhôm oxide, vậy mà đỏ rực.', 'The aluminium oxide on some sandpaper is white. A ruby is also nearly all aluminium oxide, yet it is blazing red.'),
        prompt: q('Màu đỏ ấy ở đâu ra?', 'Where does the red come from?'),
        figure: { svg: figHook, alt: q('Tinh thể không màu và viên đỏ.', 'A colourless crystal and a red one.') },
        options: [
          { text: q('Đá hút màu của đất đỏ', 'It soaked up red soil') },
          { text: q('Dung nham đông cứng bên trong', 'Lava froze inside it') },
          { text: q('Vài ion lạ chen vào tinh thể', 'A few guest ions slipped in') }
        ],
        answer: 2,
        reveal: q('Vài ion lạ. Cứ khoảng một trăm ion nhôm thì có chừng một ion bị chromium thay chỗ. Chromium ăn phần ánh sáng lục và tím, còn phần đỏ đi tới mắt con.', 'Guest ions. About one aluminium ion in a hundred has been replaced by chromium. Chromium takes the green and violet light, and the red travels on to your eye.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-ruby/gem-lab',
        tasks: [
          { id: 'c12rb-t1', auto: true, text: q('Mở Ai tạo màu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who makes the colour. Get 4 cases right on the first guess.') },
          { id: 'c12rb-t2', auto: true, text: q('Mở Đá gì đây. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What stone is it. Get 4 cases right on the first guess.') },
          { id: 'c12rb-t3', auto: false, text: q('Chiếu đèn pin trắng qua một món nhựa hoặc kính đỏ trong nhà lên tờ giấy. Rồi thử món màu xanh. Phần ánh sáng nào không qua được? Kể rồi đánh dấu.', 'Shine a white torch through something red and clear at home onto paper. Then try something blue. Which light did not get through? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ion lạ trong nhà', 'A guest in the house'), items: [
              { svg: figPure, alt: q('Tinh thể trong suốt.', 'A clear crystal.'), text: q('**Nhôm oxide** Al₂O₃ kết tinh thì **trong suốt**. Nó cứng gần bằng **kim cương**.', 'Crystalline **aluminium oxide**, Al₂O₃, is **clear**. It is nearly as hard as **diamond**.') },
              { svg: figSwap, alt: q('Một ion đỏ giữa các ion nhôm.', 'One red ion among aluminium ions.'), text: q('Khi đá lớn lên, chừng **1%** ion **Al³⁺** bị **Cr³⁺** thay chỗ. Hai ion cỡ gần nhau.', 'As the stone grew, about **1%** of **Al³⁺** ions were replaced by **Cr³⁺**. The two are close in size.') },
              { svg: figEat, alt: q('Lục và tím vào, đỏ ra.', 'Green and violet stay; red leaves.'), text: q('Cr³⁺ còn **electron d**. Chúng nhảy lên mức cao khi ăn ánh sáng **lục** và **tím**. Phần **đỏ** đi ra.', 'Cr³⁺ has **d electrons**. They jump up by taking in **green** and **violet** light. The **red** comes out.') }
          ] },
          { type: 'check', question: mc('c12rb-c1', 'predict',
            q('Một viên nhôm oxide chỉ có lượng chromium bằng một phần mười của hồng ngọc. Nhìn ra sao?', 'A crystal of aluminium oxide holds just a tenth of the chromium in a ruby. How does it look?'),
            [
              [q('Đỏ đậm hơn', 'A deeper red'), q('Ít ion ăn ánh sáng thì màu ra sao?', 'What does fewer light-absorbing ions do?')],
              [q('Hồng nhạt', 'Pale pink'), q('Vẫn bớt lục và tím, nhưng bớt ít thôi.', 'It still loses green and violet, just less.'), true],
              [q('Xanh lá', 'Green'), q('Ion vẫn là loại cũ, chỗ ở có đổi không?', 'Same ion. Has its home changed?')],
              [q('Đen như than, vì khi thiếu chromium thì ánh sáng bị nhốt lại trong đá và không tìm được lối ra ngoài', 'Black as coal, because without enough chromium the light gets locked inside the stone and never finds a way out'), q('Nhôm oxide tinh khiết có nhốt ánh sáng không?', 'Does pure aluminium oxide trap light?')]
            ],
            q('Người bán đá gọi viên hồng nhạt ấy là saphia hồng. Ranh giới giữa hai tên là do người đặt ra.', 'Dealers call that paler stone a pink sapphire. The line between the two names is drawn by people.'),
            { svg: figC1, alt: q('Rất ít ion chromium.', 'Very few chromium ions.') }) },
          { type: 'chain', title: q('Chỗ ở quyết định màu', 'The home sets the colour'), items: [
              { svg: figCage, alt: q('Ion đỏ giữa các oxygen.', 'A red ion among oxygens.'), text: q('Quanh Cr³⁺ là sáu ion **oxygen**. Chúng ép càng mạnh, **khe năng lượng** của electron d càng **rộng**.', 'Six **oxygen** ions surround Cr³⁺. The harder they press, the **wider** the **energy gap** for its d electrons.') },
              { svg: figGlow, alt: q('Tia tím vào, ánh đỏ toả ra.', 'Violet in, red glow out.'), text: q('Hồng ngọc còn **phát huỳnh quang**: nhận **tia tử ngoại**, nó toả ra **ánh đỏ**.', 'Ruby also **fluoresces**: take in **UV**, and it gives out **red light**.') },
              { svg: figBlue, alt: q('Một viên đỏ, một viên xanh.', 'One red stone, one blue.'), text: q('Cùng nền ấy, đổi ion lạ là đổi tên đá. Các màu khác đỏ đều gọi là **saphia**.', 'Same host, other guest ions, other names. Every colour but red is called **sapphire**.') }
          ] },
          { type: 'check', question: mc('c12rb-c2', 'explain',
            q('Ngọc lục bảo cũng có màu nhờ ion Cr³⁺, y như hồng ngọc. Vậy mà nó xanh lá. Vì sao?', 'Emerald also owes its colour to Cr³⁺, just like ruby. Yet it is green. Why?'),
            [
              [q('Nó có nhiều chromium hơn', 'It has more chromium'), q('Thêm ion thì đậm thêm hay đổi hẳn màu?', 'Does more ion deepen the colour or change it?')],
              [q('Nó bị sơn bên ngoài', 'It is painted on the outside'), q('Cắt đôi viên đá ra thì bên trong màu gì?', 'What colour is it inside when cut?')],
              [q('Đá nền khác, oxygen giữ ion theo kiểu khác nên phần ánh sáng bị ăn cũng khác', 'A different host: oxygen holds the ion differently, so different light is taken'), q('Khe năng lượng đổi thì màu đổi.', 'A new gap means a new colour.'), true],
              [q('Vì nó nằm dưới rừng, lá cây rụng xuống ngấm vào đá suốt nhiều năm nên đá có màu của lá', 'Because it lay beneath a forest, and leaves falling for years soaked into the stone until it took on their colour'), q('Diệp lục có ngấm được vào tinh thể không?', 'Can leaf pigment soak into a crystal?')]
            ],
            q('Nền của ngọc lục bảo là khoáng beryl, có beryllium, nhôm, silicon và oxygen.', 'Emerald’s host is the mineral beryl, made of beryllium, aluminium, silicon and oxygen.'),
            { svg: figC2, alt: q('Đá đỏ và đá xanh lá.', 'A red stone and a green one.') }) },
          { type: 'chain', title: q('Làm hồng ngọc trong lò', 'Making ruby in a furnace'), items: [
              { svg: figDrop, alt: q('Giọt nóng chảy đông thành thỏi.', 'Molten drops set into a rod.'), text: q('Cho bột nhôm oxide và chromium oxide **nóng chảy** ở trên **2000 °C** rồi để nguội: được **hồng ngọc nhân tạo**.', '**Melt** aluminium oxide with chromium oxide above **2000 °C** and let it set: you get **synthetic ruby**.') },
              { svg: figLaser, alt: q('Thanh đỏ phát tia laser.', 'A red rod sending out a beam.'), text: q('Năm **1960**, máy **laser** đầu tiên dùng một thanh hồng ngọc. Ánh đỏ của Cr³⁺ thành **tia laser**.', 'In **1960** the first **laser** used a rod of ruby. The red light of Cr³⁺ became a **laser beam**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi electron d nhảy giữa hai mức. Thật ra Cr³⁺ có nhiều mức, nên nó ăn hai dải ánh sáng, không phải một.', 'We speak of d electrons jumping one gap. Cr³⁺ really has several levels, so it takes in two bands of light, not one.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: ion lạ nào đang ở trong đó, và nó lấy mất phần ánh sáng nào?', 'Ask: which guest ion is in there, and which light does it take?') },
        keyPoints: [
          { svg: figSwap, alt: q('Ion lạ.', 'A guest ion.'), text: q('Chút Cr³⁺ thay chỗ Al³⁺ là đủ.', 'A little Cr³⁺ in place of Al³⁺ is enough.') },
          { svg: figEat, alt: q('Phần còn lại.', 'What is left.'), text: q('Ion ăn lục và tím, mắt thấy đỏ.', 'The ion takes green and violet; we see red.') },
          { svg: figCage, alt: q('Chỗ ở.', 'The home.'), text: q('Đổi nền là đổi khe năng lượng, đổi màu.', 'A new host means a new gap and colour.') }
        ],
        links: [
          { lesson: 'c12-transition', note: q('Con đã biết ion kim loại chuyển tiếp hay có màu. Hồng ngọc cho thấy một ion lạ cũng đủ nhuộm cả tinh thể.', 'You know transition-metal ions are often coloured. Ruby shows that a few guests can tint a whole crystal.') },
          { lesson: 'c12-complex', note: q('Con đã biết phối tử quanh ion làm đổi màu phức chất. Trong đá, oxygen đóng vai phối tử.', 'You know ligands change a complex’s colour. In a gem, oxygen plays the ligand.') }
        ]
      },
      practice: {
        questions: [
          mc('c12rb-p1', 'find-error',
            q('Bạn nói: “Ruby nhân tạo là đồ giả, chỉ là thuỷ tinh nhuộm đỏ.” Nhầm ở đâu?', 'A friend says, “Synthetic ruby is fake. It is just glass dyed red.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Thử hỏi công thức hoá học của hai thứ ấy.', 'Ask for the formula of each.')],
              [q('Phải nói là nhựa', 'It should say plastic'), q('Nhựa có cứng gần bằng kim cương không?', 'Is plastic nearly as hard as diamond?')],
              [q('Ruby nhân tạo là đá thật đào dưới biển lên, chỉ có ruby trên núi mới là do con người làm ra trong lò', 'Synthetic ruby is real stone dug from the sea, while it is the mountain kind that people make in furnaces'), q('“Nhân tạo” nghĩa là ai làm?', 'Who makes a “synthetic” thing?')],
              [q('Nó cùng chất, cùng tinh thể với ruby mỏ, chỉ khác nơi sinh ra', 'It is the same substance and crystal as mined ruby, just born elsewhere'), q('Thuỷ tinh đỏ mới là đồ nhái.', 'Red glass is the imitation.'), true]
            ],
            q('Vì cùng chất nên mắt thường không phân biệt được. Thợ phải soi kính hiển vi tìm vết lớn lên.', 'Being the same substance, they look alike to the eye. Experts use a microscope to find marks of how they grew.'),
            { svg: figP1, alt: q('Đá đỏ trong lò.', 'A red stone in a furnace.') }),
          mc('c12rb-p2', 'what-if',
            q('Giữ nguyên nền nhôm oxide, nhưng lấy hết chromium ra và thay bằng chút sắt với titanium. Viên đá sẽ ra sao?', 'Keep the aluminium oxide but take out all the chromium and put in a little iron and titanium. What happens to the stone?'),
            [
              [q('Vẫn đỏ y nguyên', 'It stays just as red'), q('Ai tạo ra màu đỏ, nền hay ion?', 'What made the red: host or ion?')],
              [q('Vỡ vụn', 'It crumbles'), q('Vài ion lạ có phá cả tinh thể không?', 'Do a few guest ions wreck a crystal?')],
              [q('Đổi sang màu khác, vì ion mới ăn phần ánh sáng khác', 'It turns another colour, as the new ions take different light'), q('Đó chính là saphia xanh dương.', 'That is blue sapphire.'), true],
              [q('Biến thành thỏi sắt, vì sắt là kim loại mạnh nên sẽ từ từ chiếm hết chỗ của nhôm và oxygen trong đó', 'It becomes a bar of iron, since iron is a strong metal and will gradually seize every place from the rest'), q('Một chút sắt có đủ làm cả thỏi không?', 'Can a trace of iron make a bar?')]
            ],
            q('Hồng ngọc và saphia là hai chị em: cùng một khoáng tên corundum, khác nhau ở vài ion lạ.', 'Ruby and sapphire are siblings: one mineral, corundum, with different guest ions.'),
            { svg: figP2, alt: q('Thay ion trong tinh thể.', 'Swapping ions in a crystal.') }),
          mc('c12rb-p3', 'explain',
            q('Ngoài nắng, hồng ngọc rực lên hơn hẳn miếng kính đỏ có cùng độ đậm. Vì sao?', 'In sunshine a ruby blazes far more than red glass of the same depth of colour. Why?'),
            [
              [q('Hồng ngọc nóng hơn', 'The ruby is hotter'), q('Đá ấm lên vài độ có tự sáng không?', 'Does a stone glow after warming a few degrees?')],
              [q('Nó còn tự phát thêm ánh đỏ khi nhận tia tím và tử ngoại trong nắng', 'It also gives out extra red light of its own when violet and UV in sunshine strike it'), q('Kính đỏ chỉ lọc, không phát.', 'Red glass filters; it does not emit.'), true],
              [q('Kính đỏ hút hết màu đỏ', 'Red glass absorbs red'), q('Nếu hút hết đỏ thì kính có màu gì?', 'If it did, what colour would it look?')],
              [q('Vì hồng ngọc đắt tiền', 'Because it costs more'), q('Ánh sáng có biết giá tiền không?', 'Does light know the price?')]
            ],
            q('Nếu trong đá có nhiều sắt, ánh đỏ ấy bị dập bớt và viên đá trông trầm hơn.', 'If the stone holds much iron, that glow is damped and the stone looks duller.'),
            { svg: figP3, alt: q('Hồng ngọc và kính đỏ dưới nắng.', 'A ruby and red glass in the sun.') }),
          {
            id: 'c12rb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nhôm oxide Al₂O₃ có khối lượng mol 102 g/mol, còn Al là 27 g/mol. Trong 204 g nhôm oxide có bao nhiêu gam nhôm?', 'Aluminium oxide, Al₂O₃, has a molar mass of 102 g/mol; Al is 27 g/mol. How many grams of aluminium are in 204 g of it?'),
            figure: { svg: figP4, alt: q('Khối nhôm oxide trên cân.', 'A block of aluminium oxide on a balance.') },
            answer: 108, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 54, feedback: q('Con mới tính một nửa. Xem lại số mol và chỉ số của Al.', 'That is half. Check the moles and the subscript on Al.') },
              { value: 27, feedback: q('Đó là một mol nguyên tử Al. Ở đây có mấy mol?', 'That is one mole of Al atoms. How many moles are here?') }
            ],
            wrongFeedback: q('204 g là mấy mol Al₂O₃?', 'How many moles of Al₂O₃ is 204 g?'),
            hint: q('2 mol. Mỗi mol có 2 mol Al.', '2 moles. Each one holds 2 moles of Al.'),
            explain: q('Hơn một nửa viên hồng ngọc là nhôm, đúng kim loại làm lon nước. Cách ghép với oxygen đã đổi tất cả.', 'Over half of a ruby is aluminium, the metal of drink cans. Joining with oxygen changes everything.')
          },
          {
            id: 'c12rb-p5', type: 'order', kind: 'predict',
            prompt: q('Từ tia nắng tới màu đỏ trong mắt con: xếp thứ tự.', 'From a sunbeam to red in your eye: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ánh nắng trắng đi vào viên đá', 'White sunlight enters the stone') },
              { text: q('Electron d của Cr³⁺ ăn phần lục và tím', 'd electrons of Cr³⁺ take the green and violet') },
              { text: q('Phần đỏ còn lại đi ra', 'The red that is left comes out') },
              { text: q('Mắt nhận ánh sáng ấy, thấy màu đỏ', 'The eye gets that light and sees red') }
            ],
            wrongFeedback: q('Ánh sáng phải vào đá trước.', 'Light has to enter first.'),
            hint: q('Vào, bớt, ra, thấy.', 'In, loss, out, seen.'),
            explain: q('Màu của vật là phần ánh sáng còn sót lại sau khi vật đã lấy phần của nó.', 'The colour of a thing is the light left over once it has taken its share.')
          },
          mc('c12rb-p6', 'compute',
            q('Đá quý cân bằng carat, mỗi carat là 0,2 g. Một viên hồng ngọc 3,5 carat nặng bao nhiêu gam?', 'Gems are weighed in carats of 0.2 g each. How many grams is a 3.5-carat ruby?'),
            [
              [q('0,7 g', '0.7 g'), q('3,5 × 0,2.', '3.5 × 0.2.'), true],
              [q('17,5 g', '17.5 g'), q('Con chia. Carat nhỏ hơn gam, nên số gam phải nhỏ lại.', 'You divided. A carat is less than a gram, so the grams must be fewer.')],
              [q('3,7 g', '3.7 g'), q('Con cộng carat với gam. Hai thứ khác đơn vị.', 'You added carats to grams. Those are different units.')],
              [q('7 g', '7 g'), q('Lệch một hàng. Đếm lại chữ số sau dấu phẩy.', 'One place out. Count the digits after the point.')]
            ],
            q('Tên carat bắt nguồn từ hạt cây carob, ngày xưa dùng làm quả cân.', 'The word carat comes from carob seeds, once used as weights.'),
            { svg: figP6, alt: q('Viên đá và cái cân.', 'A stone and a balance.') })
        ]
      },
      apply: {
        intro: q('Người bán đá hối thúc, sợi dây đàn, và lời đồn đá chữa bệnh.', 'A pushy gem seller, a guitar string, and a rumour that stones heal.'),
        questions: [
          mc('c12rb-a1', 'real-world',
            q('Đi du lịch, có người chào ba mẹ con viên “ruby thô” giá rẻ, nói phải mua ngay kẻo hết. Con góp ý gì?', 'On a trip, someone offers your parents a cheap “rough ruby” and says it must be bought right now. What do you suggest?'),
            [
              [q('Đừng trả tiền vội, chỉ mua khi có nơi kiểm định độc lập', 'Do not pay in a hurry; first have an independent lab check it'), q('Mắt thường không tách được đá thật, đá lò và đồ nhái.', 'The eye cannot tell mined, furnace-made and fake.'), true],
              [q('Mua, vì nó đỏ, mà chỉ có ruby mới đỏ được, còn thuỷ tinh hay nhựa thì không ai có cách nào nhuộm đỏ như thế', 'Buy it, since it is red and nothing but ruby can be red; nobody has ever found a way to give glass or plastic that colour'), q('Đèn hậu xe máy đỏ có làm bằng ruby không?', 'Is a motorbike’s red tail light made of ruby?')],
              [q('Cắn thử', 'Bite it'), q('Cắn đá cứng thì cái gì mẻ trước?', 'Bite a hard stone and what chips first?')],
              [q('Mua thật nhanh', 'Buy it fast'), q('Sao người bán lại hối?', 'Why is the seller rushing you?')]
            ],
            q('Hối thúc là dấu hiệu quen của chuyện lừa. Đá tốt hôm nay thì ngày mai vẫn tốt.', 'Being rushed is a common sign of a trick. A good stone today is still good tomorrow.'),
            { svg: figA1, alt: q('Viên đá và tờ kiểm định.', 'A stone and a lab report.') }),
          mc('c12rb-a2', 'connect',
            q('Cùng một sợi dây đàn. Vặn căng thì kêu cao, để chùng thì kêu thấp. Giống điều gì trong bài?', 'One guitar string: tighten it and it sings high, slacken it and it sings low. What in the lesson is this like?'),
            [
              [q('Hồng ngọc lò và hồng ngọc mỏ giống nhau', 'Furnace and mined rubies are alike'), q('Hai tiếng đàn ở đây giống hay khác?', 'Are the two notes alike or different?')],
              [q('Thêm nhiều ion thì đậm hơn', 'More ions, deeper colour'), q('Có thêm sợi dây nào không?', 'Is a second string added?')],
              [q('Sắt làm viên đá bớt rực', 'Iron dulls the stone'), q('Trong ví dụ có ai làm tiếng đàn nhỏ đi không?', 'Does anything make the note quieter?')],
              [q('Cùng một Cr³⁺, bị ép chặt hay lỏng thì cho màu khác nhau', 'One and the same Cr³⁺ shows another colour when squeezed more or less'), q('Nốt nhạc cũng như màu: tuỳ sức căng.', 'A note, like a colour, depends on the squeeze.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: dây đàn phát ra âm. Ion ở đây lấy bớt ánh sáng, mắt thấy phần còn lại.', 'The picture breaks at one point: a string gives out sound. The ion takes light away, and we see what remains.'),
            { svg: figA2, alt: q('Dây đàn căng và chùng.', 'Tight and slack strings.') }),
          {
            id: 'c12rb-a3', type: 'open', kind: 'explain',
            prompt: q('Bà con được người ta mách: “Đeo hồng ngọc là hết bệnh tim, khỏi uống thuốc.” Bà định mua. Con nói gì với bà?', 'Someone tells your grandmother, “Wear a ruby and your heart is cured; no more tablets.” She plans to buy one. What do you say to her?'),
            figure: { svg: figA3, alt: q('Dây chuyền có đá đỏ.', 'A necklace with a red stone.') },
            points: [
              q('Nói viên đá là gì: nhôm oxide có chút chromium, không ngấm vào máu.', 'What it is: aluminium oxide with some chromium; none enters the blood.'),
              q('Nói điều nguy hiểm: ngưng thuốc tim có thể làm bệnh trở nặng đột ngột.', 'Name the danger: stopping heart tablets can make things suddenly worse.'),
              q('Đề nghị: vẫn uống thuốc, hỏi bác sĩ, thích thì đeo cho đẹp.', 'Suggest: keep taking the tablets, ask the doctor, wear it for beauty.')
            ],
            model: q('Bà ơi, đá đỏ này là nhôm oxide pha chút chromium. Nó nằm trên da chứ đâu có vô máu, nên không chữa được tim. Bà ngưng thuốc là nguy hiểm lắm, bệnh có thể nặng lên bất ngờ. Bà cứ uống thuốc đều, con với ba mẹ đưa bà đi hỏi bác sĩ. Bà thích thì mình mua sợi đeo cho đẹp thôi.', 'Grandma, this red stone is aluminium oxide with a little chromium. It sits on your skin and does not get into your blood, so it cannot treat your heart. Stopping your tablets is dangerous; you could suddenly get worse. Please keep taking them, and we will go with you to ask the doctor. If you like the stone, wear it because it is pretty.'),
            explain: q('Đau ngực, khó thở, vã mồ hôi thì gọi 115 ngay, đừng chờ.', 'For chest pain, trouble breathing or cold sweats, call 115 at once. Do not wait.')
          }
        ],
        mission: q('Lấy bốn ly nước, nhỏ 1, 2, 4 và 8 giọt màu thực phẩm đỏ. Nhìn qua từng ly lên giấy trắng. Đoán trước: ly nào bắt đầu trông đỏ thật, ly nào chỉ hồng? Đó là chuyện ít ion hay nhiều ion.', 'Fill four glasses with water and add 1, 2, 4 and 8 drops of red food colouring. Look through each at white paper. Guess first: which starts to look truly red and which is just pink? That is the story of few ions or many.')
      },
      review: {
        cards: [
          { id: 'c12rb-r1', front: q('Hồng ngọc gần như toàn chất gì?', 'What is ruby mostly made of?'), back: q('Nhôm oxide.', 'Aluminium oxide.') },
          { id: 'c12rb-r2', front: q('Ion nào làm nó đỏ?', 'Which ion makes it red?'), back: q('Cr³⁺.', 'Cr³⁺.') },
          { id: 'c12rb-r3', front: q('Ion ấy ăn ánh sáng nào?', 'Which light does it take?'), back: q('Lục và tím.', 'Green and violet.') },
          { id: 'c12rb-r4', front: q('Vì sao cùng ion mà lục bảo xanh?', 'Why is emerald green with the same ion?'), back: q('Nền khác nên khe năng lượng khác.', 'Another host, another energy gap.') },
          { id: 'c12rb-r5', front: q('Ruby nhân tạo có phải ruby không?', 'Is synthetic ruby real ruby?'), back: q('Có, cùng chất, khác nơi sinh ra.', 'Yes: same substance, other birthplace.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
