/* Lesson: p11-oneway — Kính một chiều: phản xạ, truyền qua, so cường độ sáng (Vật lí 11, sóng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-oneway/glass-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', DK = '#334155', YL = '#fde047';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function rooms(a, b) { return rect(56, 28, 46, 70, a) + rect(108, 28, 46, 70, b) + path('M105,22 V104', BL, 5); }
  function head2(x, y) { return ball(x, y, 9, SK) + path('M' + (x - 11) + ',' + (y + 30) + ' Q' + (x - 11) + ',' + (y + 13) + ' ' + x + ',' + (y + 13) + ' Q' + (x + 11) + ',' + (y + 13) + ' ' + (x + 11) + ',' + (y + 30), GY, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rooms('#f1f5f9', '#f1f5f9') + head2(79, 56) + head2(131, 56) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figSplit = centred(path('M106,18 V108', BL, 6) + path('M58,40 L100,62', OR, 6) + path('M100,66 L62,88 M66,77 L61,88 L74,89', OR, 4) + path('M112,66 L148,84 M136,85 L149,85 L142,74', OR, 2.5), 97);
  var figBoth = centred(path('M106,18 V108', BL, 6) + path('M62,46 H148 M138,39 L149,46 L138,53', OR, 4) + path('M150,82 H64 M74,75 L63,82 L74,89', GN, 4), 94);
  var figFlood = centred(rooms(YL, DK) + path('M66,40 L98,60', OR, 6) + path('M98,64 L68,84 M71,74 L67,85 L79,86', OR, 6) + path('M142,64 H112', '#cbd5e1', 2), 95);

  /* learning part 2 */
  var figNight = centred(rect(58, 48, 62, 52, YL) + path('M50,50 L89,20 L128,50', INK, 4) + '<path d="M146,18 Q134,28 144,40 Q130,38 132,26 Q136,16 146,18 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="2"/>' + ball(144, 72, 8, SK) + path('M136,96 Q136,84 144,84 Q152,84 152,96', INK, 3), 99);
  var figRatio = centred(rect(60, 24, 28, 78, YL) + rect(110, 94, 28, 8, DK) + big(126, 76, '10×', INK, 24), 97);
  var figThick = centred(path('M78,22 V104', BL, 4) + path('M130,22 V104', BL, 14) + path('M56,64 H72 M84,64 H100 M94,58 L101,64 L94,70', OR, 4), 105);

  /* learning part 3 */
  var figPrompt = centred(path('M84,36 L128,92', BL, 5) + rect(72, 100, 44, 8, INK) + path('M98,95 V60 H80 M86,54 L79,60 L86,66', OR, 3) + rect(134, 50, 22, 20, DK) + ball(65, 60, 9, SK), 94);
  var figFilm = centred(ball(76, 38, 13, YL) + path('M128,20 V106', BL, 6) + path('M92,46 L120,62', OR, 5) + path('M120,66 L88,86 M92,76 L87,87 L99,88', OR, 4), 104);

  /* questions */
  var figC1 = card(rooms(YL, DK) + rect(118, 56, 13, 22, '#e0f2fe') + sep(172) + ques(286, 84), 126);
  var figC2 = card(path('M134,16 V108', BL, 6) + ball(88, 62, 22, SK) + path('M98,36 Q116,34 126,40 M98,88 Q116,92 126,84', INK, 5) + sep(164) + ques(282, 84), 126);
  var figP1 = card(path('M106,18 V108', BL, 6) + path('M62,64 H96 M88,56 L97,64 L88,72 M116,64 H150', OR, 4) + sep(168) + ques(284, 84), 126);
  var figP2 = card(rect(92, 20, 10, 86, '#cbd5e1') + rect(104, 20, 12, 86, INK) + sep(156) + ques(278, 84), 126);
  var figP3 = card(rect(58, 32, 94, 56, '#fbbf24', 8) + rect(68, 42, 74, 22, DK) + ball(78, 92, 9, INK) + ball(132, 92, 9, INK) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rooms(YL, DK) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M94,20 V106 M116,20 V106', BL, 6) + path('M56,64 H84 M76,57 L85,64 L76,71', OR, 5) + sep(156) + ques(278, 84), 126);
  var figA1 = card(rect(76, 18, 56, 86, '#e2e8f0', 6) + path('M88,48 L108,28 M94,66 L120,40', '#fff', 5) + sep(166) + ques(283, 84), 126);
  var figA2 = card(rect(56, 24, 96, 76, '#7dd3fc', 6) + ball(82, 52, 15, YL) + path('M126,38 V52 M119,45 H133 M136,74 V84 M131,79 H141', '#fff', 3) + sep(170) + ques(285, 84), 126);
  var figA3 = card(rect(60, 28, 88, 72, '#e0f2fe') + path('M104,28 V100 M60,64 H148', INK, 3) + sep(166) + ques(283, 84), 126);
  var figSummary = centred(rooms(YL, DK) + head2(79, 56), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-oneway',
    version: 1,
    minutes: 45,
    summary: q('Kính một chiều có lớp kim loại mỏng, vừa dội vừa cho qua ánh sáng như nhau ở hai phía. Ai ở phòng sáng thì thấy bóng mình lấn át bên kia.', 'One-way glass has thin metal that reflects and passes light alike from both sides. In the bright room your own reflection drowns out the rest.'),
    terms: [q('phản xạ', 'reflection'), q('truyền qua', 'transmission'), q('cường độ sáng', 'light intensity'), q('lớp phủ kim loại', 'metal coating')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cú Kiến Thức', verified: '2026-12-27', title: q('Tấm kính phòng thẩm vấn hoạt động ra sao?', 'How does the glass in an interview room work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=KmE_WnrOIjE' },
      { kind: 'video', lang: 'en', source: 'BrainStuff - HowStuffWorks', verified: '2026-12-27', title: q('Gương một chiều hoạt động thế nào? (tiếng Anh)', 'How Do One-Way Mirrors Work?'), url: 'https://www.youtube.com/watch?v=4kKL32opewI' }
    ],
    steps: {
      hook: {
        scenario: q('Trong phim, một người ngồi trong phòng và chỉ thấy tấm gương. Phía sau gương, mấy người khác đang nhìn thấy hết.', 'In a film, someone sits in a room and sees just a mirror. Behind it, other people are watching everything.'),
        prompt: q('Nhờ đâu mà bên này thấy, bên kia không?', 'How can one side see and the other not?'),
        figure: { svg: figHook, alt: q('Hai người, một tấm kính ở giữa.', 'Two people with glass between them.') },
        options: [
          { text: q('Kính có lỗ nhỏ hở về một phía', 'It has tiny holes open to one side') },
          { text: q('Kính khoá ánh sáng, bắt đi một hướng', 'It locks light into one direction') },
          { text: q('Một phòng sáng, một phòng tối', 'One room is bright, the other dark') }
        ],
        answer: 2,
        reveal: q('Tấm kính có một lớp kim loại rất mỏng: nó dội lại một phần ánh sáng và cho một phần đi qua, hai phía như nhau. Phòng sáng có nhiều ánh sáng nên phần dội lại rất mạnh, người trong đó chỉ thấy bóng mình. Chút ánh sáng từ phòng tối sang bị lấn át. Đổi đèn là đổi vai.', 'The glass has a very thin metal layer. It reflects some light and passes some, alike from both sides. The bright room has plenty of light, so the reflection is strong and people there see themselves. The little light from the dark room is drowned out. Swap the lamps and the roles swap.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-oneway/glass-lab',
        tasks: [
          { id: 'p11ow-t1', auto: true, text: q('Mở Con thấy gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What do you see. Get 4 cases right on the first guess.') },
          { id: 'p11ow-t2', auto: true, text: q('Mở Đây là mẹo nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which trick is it. Get 4 cases right on the first guess.') },
          { id: 'p11ow-t3', auto: false, text: q('Tối nay đứng trong phòng bật đèn, nhìn cửa sổ kính. Rồi tắt đèn nhìn lại. Con thấy gì khác? Kể rồi đánh dấu.', 'Tonight stand in a lit room and look at a glass window. Then switch off and look again. What changed? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Tấm kính chia ánh sáng', 'The glass shares out light'), items: [
              { svg: figSplit, alt: q('Tia sáng tới kính: một phần dội lại, một phần đi qua.', 'A ray meets glass: part returns, part goes on.'), text: q('Lớp **kim loại rất mỏng** chia ánh sáng: một phần **dội lại**, một phần **đi qua**, một phần bị giữ.', 'A **very thin metal** layer shares out light: some **bounces back**, some **passes**, some is absorbed.') },
              { svg: figBoth, alt: q('Hai mũi tên ngược chiều cùng qua kính.', 'Two arrows crossing the glass both ways.'), text: q('Ánh sáng qua kính **cả hai chiều**, tỉ lệ **như nhau**. Bản thân tấm kính không thiên vị bên nào.', 'Light crosses **both ways** in the **same share**. The glass itself takes no side.') },
              { svg: figFlood, alt: q('Phòng sáng có tia dội lại rất mạnh.', 'A bright room with a strong reflected ray.'), text: q('Ở **phòng sáng**, phần dội lại **rất mạnh**, lấn át chút ánh sáng từ phòng tối.', 'In the **bright room** the reflection is **so strong** that it drowns the little light from the dark side.') }
          ] },
          { type: 'check', question: mc('p11ow-c1', 'predict',
            q('Phòng quan sát đang tối. Có người đứng sát kính, mở điện thoại sáng rọi lên mặt. Người bên phòng sáng thấy gì?', 'The watching room is dark. Someone close to the glass opens a phone that lights up their face. What is seen from the bright room?'),
            [
              [q('Vẫn chỉ thấy bóng mình', 'Still nothing but their own reflection'), q('Mặt được rọi thì có gửi ánh sáng qua kính không?', 'Does a lit face send light through the glass?')],
              [q('Một khuôn mặt mờ hiện ra trong gương', 'A faint face appears in the mirror'), q('Chỗ đó vừa sáng lên, nên lộ ra.', 'That spot got brighter, so it shows.'), true],
              [q('Cả tấm kính tối đen', 'The whole glass goes black'), q('Đèn bên phòng sáng có tắt không?', 'Did the bright room’s lamp go out?')],
              [q('Người đó nhận được tin nhắn báo có ai đang đứng bên kia, kèm một tấm hình rất rõ nét và lời chào lịch sự', 'They get a text saying somebody is standing on the other side, with a very sharp photo and a polite greeting'), q('Tấm kính có biết nhắn tin không?', 'Can a pane of glass send texts?')]
            ],
            q('Vì vậy người quan sát thường mặc đồ tối, không mở đèn và đứng lùi xa kính.', 'So watchers usually wear dark clothes, keep lights off and stand back from the glass.'),
            { svg: figC1, alt: q('Phòng tối có chiếc điện thoại sáng.', 'A dark room with a glowing phone.') }) },
          { type: 'chain', title: q('Khi nào hết linh', 'When it stops working'), items: [
              { svg: figRatio, alt: q('Cột sáng cao gấp mười cột tối.', 'A bright bar ten times the dark one.'), text: q('Muốn kín, phòng sáng nên sáng hơn phòng tối cỡ **10 lần** trở lên.', 'To hide well, the bright room should be about **10 times** brighter or more.') },
              { svg: figNight, alt: q('Nhà sáng đèn, người đứng ngoài đêm.', 'A lit house, a person out in the night.'), text: q('Đêm xuống, nhà **bật đèn** thì **đổi vai**: người ngoài đường nhìn vào thấy rõ.', 'At night, with the **lamp on**, **roles swap**: people in the street can see in.') },
              { svg: figThick, alt: q('Lớp kim loại mỏng và lớp dày.', 'A thin and a thick metal layer.'), text: q('Lớp kim loại **dày hơn** thì kín hơn, nhưng người quan sát cũng thấy **tối hơn**.', '**Thicker** metal hides better, but the watcher’s view gets **darker** as well.') }
          ] },
          { type: 'check', question: mc('p11ow-c2', 'explain',
            q('Con khum hai tay quanh mắt rồi áp sát tấm kính. Tự nhiên con nhìn thấu được sang phòng tối. Vì sao?', 'You cup your hands round your eyes and press up to the glass. Suddenly you can see into the dark room. Why?'),
            [
              [q('Hơi ấm của tay làm kính trong hơn', 'Warm hands make the glass clearer'), q('Hâm nóng kính thì lớp kim loại có mất không?', 'Does warming remove the metal layer?')],
              [q('Mắt được phóng to', 'Your eyes are magnified'), q('Hai bàn tay có phải thấu kính không?', 'Are your hands a lens?')],
              [q('Tay chắn bớt ánh sáng bên phía con, nên không còn gì để dội lại', 'Your hands block light on your side, so there is little left to bounce back'), q('Con vừa tự làm một góc tối cho mắt.', 'You just made a small dark corner for your eyes.'), true],
              [q('Tấm kính thấy con tò mò quá nên thương tình, mở hé cho xem một chút rồi đóng lại ngay khi con bỏ tay xuống', 'The glass feels sorry for you being so curious, opens up a crack to let you peek, and shuts once you drop your hands'), q('Kính có biết thương ai không?', 'Can glass feel sorry?')]
            ],
            q('Muốn xem trong tiệm đã đóng cửa, ai cũng tự nhiên làm đúng động tác này.', 'People do this very thing, without thinking, to look into a closed shop.'),
            { svg: figC2, alt: q('Tay khum quanh mắt, áp vào kính.', 'Hands cupped round the eyes at the glass.') }) },
          { type: 'chain', title: q('Không chỉ để rình', 'Not just for watching'), items: [
              { svg: figPrompt, alt: q('Kính nghiêng hắt chữ tới người nói, máy quay phía sau.', 'Tilted glass sends words to a speaker, camera behind.'), text: q('**Máy nhắc chữ**: kính nghiêng hắt chữ tới **người nói**, còn **máy quay** nhìn xuyên từ phía tối.', 'A **teleprompter**: tilted glass sends words to the **speaker** while a **camera** looks through from the dark.') },
              { svg: figFilm, alt: q('Nắng dội lại từ tấm phim.', 'Sunshine bouncing off film.'), text: q('**Phim dán kính** hắt bớt nắng, phòng **đỡ nóng**. Chim dễ **đâm vào**, nên dán thêm chấm.', '**Window film** throws back sunshine and keeps a room **cooler**. Birds may **crash**, so add dots.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi kính chỉ có một lớp và mắt chỉ so độ sáng. Thật ra còn tuỳ góc nhìn, màu sắc và mắt đã quen tối chưa.', 'We treat the glass as one layer and the eye as comparing brightness alone. Angle, colour and how used to the dark you are also matter.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: bên nào sáng hơn? Ánh sáng tới mắt con chủ yếu là dội lại hay đi qua?', 'Ask: which side is brighter? Is most light reaching your eye reflected or passing through?') },
        keyPoints: [
          { svg: figSplit, alt: q('Kính chia ánh sáng.', 'Glass shares light.'), text: q('Vừa dội lại, vừa cho qua.', 'It both reflects and transmits.') },
          { svg: figBoth, alt: q('Hai chiều như nhau.', 'Alike both ways.'), text: q('Tấm kính không chọn phía.', 'The glass picks no side.') },
          { svg: figFlood, alt: q('Phòng sáng thua.', 'The bright room loses.'), text: q('Bóng mình lấn át phía bên kia.', 'Your reflection drowns the other side.') }
        ],
        links: [
          { lesson: 'p11-waves', note: q('Con đã biết sóng mang năng lượng, và cường độ cho biết nhiều hay ít. Ở đây con so hai cường độ ánh sáng cùng tới mắt.', 'You know waves carry energy, and intensity says how much. Here you compare two light intensities at the eye.') },
          { lesson: 'p11-bubble', note: q('Bong bóng xà phòng cũng vừa dội vừa cho qua ánh sáng, chỉ khác là các sóng dội lại còn cộng trừ nhau.', 'A soap bubble also reflects and passes light; there the reflected waves add and cancel as well.') }
        ]
      },
      practice: {
        questions: [
          mc('p11ow-p1', 'find-error',
            q('Bạn nói: “Kính một chiều là loại kính đặc biệt, ánh sáng đi qua được từ trái sang phải mà không đi ngược lại được.” Nhầm ở đâu?', 'A friend says, “One-way glass is special: light can cross from left to right but not back.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đổi đèn hai phòng thì ai thấy ai?', 'If you swap the lamps, who sees whom?')],
              [q('Phải nói là từ phải sang trái', 'It should say from right to left'), q('Đổi hướng thì có hết vấn đề không?', 'Does turning it round solve it?')],
              [q('Phải nói là ánh sáng phải mua vé mới được đi qua, mà ở phía bên kia thì người ta hết vé từ sáng sớm rồi', 'It should say that light needs a ticket to cross, and on the other side the tickets sold out early in the morning'), q('Ánh sáng mua vé ở đâu?', 'Where would light buy a ticket?')],
              [q('Hai hướng như nhau; khác là phòng nào sáng hơn', 'Both directions are alike; what differs is which room is brighter'), q('Tên gọi “một chiều” dễ làm mình hiểu lầm.', 'The name “one-way” is misleading.'), true]
            ],
            q('Vì vậy ở nhiều nước người ta gọi nó là gương hai chiều. Hai cái tên, một tấm kính.', 'That is why many people call it a two-way mirror. Two names, one pane of glass.'),
            { svg: figP1, alt: q('Kính và mũi tên ánh sáng.', 'Glass and an arrow of light.') }),
          mc('p11ow-p2', 'what-if',
            q('Thợ lắp nhầm gương soi thường, lớp bạc dày và sơn kín lưng, vào vách phòng quan sát. Chuyện gì xảy ra?', 'By mistake an ordinary mirror, with thick silver and a painted back, is fitted in the wall of a watching room. What happens?'),
            [
              [q('Vẫn dùng tốt', 'It works fine'), q('Ánh sáng có qua được lớp sơn không?', 'Can light get through the paint?')],
              [q('Người phòng sáng nhìn thấu sang', 'The people in the bright room can see through'), q('Lớp dày hơn thì dễ nhìn thấu hơn sao?', 'Is a thicker layer easier to see through?')],
              [q('Người quan sát chỉ thấy một vách đen', 'The watchers see just a black wall'), q('Không có tia nào lọt sang tới họ.', 'Not a ray gets through to them.'), true],
              [q('Tấm gương sẽ xấu hổ vì vào nhầm chỗ, đỏ mặt lên rồi xin phép về lại phòng tắm để tiếp tục công việc cũ', 'The mirror blushes at being in the wrong place and asks to go back to the bathroom and its old job'), q('Gương có biết đỏ mặt không?', 'Can a mirror blush?')]
            ],
            q('Khác nhau chỉ là độ dày của lớp kim loại: đủ mỏng thì một phần ánh sáng lọt qua.', 'The difference is just how thick the metal is: thin enough, and some light gets through.'),
            { svg: figP2, alt: q('Gương có lưng đen.', 'A mirror with a black back.') }),
          mc('p11ow-p3', 'explain',
            q('Chạy xe buýt ban đêm, tài xế nhờ tắt đèn trong khoang gần mình. Vì sao?', 'Driving a bus at night, the driver asks for the cabin lights near the front to be off. Why?'),
            [
              [q('Để tiết kiệm xăng', 'To save fuel'), q('Vài bóng đèn tốn bao nhiêu xăng?', 'How much fuel do a few lamps use?')],
              [q('Để kính trước không hiện bóng trong xe che mất đường', 'So the windscreen does not show the cabin over the road'), q('Đường thì tối, trong xe sáng là gặp chuyện.', 'A dark road and a bright cabin spell trouble.'), true],
              [q('Để khách dễ ngủ', 'So passengers sleep'), q('Vậy sao chỉ cần tắt đèn gần tài xế?', 'Then why just the lamps near the driver?')],
              [q('Để muỗi khỏi bay vào', 'To keep mosquitoes out'), q('Cửa xe đang mở hay đóng?', 'Are the doors open?')]
            ],
            q('Ngồi xe hơi ban đêm cũng vậy: đừng bật đèn trần hay để màn hình quá sáng cạnh người lái.', 'The same goes for cars at night: no ceiling lamp or very bright screen beside the driver.'),
            { svg: figP3, alt: q('Xe buýt.', 'A bus.') }),
          {
            id: 'p11ow-p4', type: 'numeric', kind: 'compute',
            prompt: q('Phòng sáng gửi tới kính 800 đơn vị ánh sáng, phòng tối gửi 20. Kính dội lại 45% và cho qua 25%. Với người ở phòng sáng, ánh sáng dội lại gấp mấy lần ánh sáng lọt sang từ phòng tối?', 'The bright room sends 800 units of light to the glass, the dark room 20. The glass reflects 45% and lets 25% through. For a person in the bright room, how many times stronger is the reflected light than the light from the dark room?'),
            figure: { svg: figP4, alt: q('Phòng sáng, tấm kính, phòng tối.', 'A bright room, glass, a dark room.') },
            answer: 72, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 40, feedback: q('Con mới so hai phòng. Tấm kính làm gì với mỗi bên?', 'You compared the rooms. What does the glass do to each side?') },
              { value: 360, feedback: q('Đó là phần dội lại. Phần lọt sang là bao nhiêu?', 'That is the reflected part. How much gets through?') }
            ],
            wrongFeedback: q('Tính riêng từng phần ánh sáng tới mắt.', 'Work out each light that reaches the eye.'),
            hint: q('Dội lại 360, lọt sang 5.', '360 bounces back, 5 gets through.'),
            explain: q('Chênh nhiều như vậy nên mắt chỉ thấy bóng mình. Phần còn lại bị lớp kim loại giữ, thành nhiệt.', 'With such a gap the eye sees just the reflection. The rest is absorbed by the metal and turns to heat.')
          },
          {
            id: 'p11ow-p5', type: 'order', kind: 'predict',
            prompt: q('Người quan sát thấy một khuôn mặt bên phòng sáng: xếp đường đi của ánh sáng.', 'A watcher sees a face in the bright room: put the path of light in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đèn rọi lên khuôn mặt', 'The lamp shines on the face') },
              { text: q('Ánh sáng từ mặt đi tới tấm kính', 'Light from the face reaches the glass') },
              { text: q('Một phần chui qua lớp kim loại mỏng', 'Part of it passes the thin metal') },
              { text: q('Tới mắt người trong phòng tối', 'It arrives at an eye in the dark room') }
            ],
            wrongFeedback: q('Mặt không tự phát sáng.', 'A face does not shine by itself.'),
            hint: q('Đèn, mặt, kính, mắt.', 'Lamp, face, glass, eye.'),
            explain: q('Tắt đèn phòng sáng là bước đầu mất luôn, và không ai thấy ai.', 'Switch off the lamp and the first step is gone, so nobody sees anyone.')
          },
          mc('p11ow-p6', 'compute',
            q('Một lớp phim dán kính cho qua 30% ánh sáng. Dán hai lớp chồng lên nhau thì còn bao nhiêu phần trăm ánh sáng đi qua?', 'One layer of window film lets 30% of light through. With two layers, one on the other, what percentage gets through?'),
            [
              [q('9%', '9%'), q('Lớp sau chỉ nhận phần lớp trước cho qua.', 'The second gets just what the first lets by.'), true],
              [q('60%', '60%'), q('Dán thêm mà sáng hơn sao?', 'More film, yet brighter?')],
              [q('15%', '15%'), q('Con chia đôi. Lớp thứ hai có cho qua một nửa không?', 'You halved it. Does the second let half through?')],
              [q('40%', '40%'), q('Con đang trừ. Mỗi lớp lấy đi một phần của cái gì?', 'You are subtracting. Each layer takes a share of what?')]
            ],
            q('Tính gần đúng, bỏ qua phần ánh sáng dội qua dội lại giữa hai lớp.', 'This is an estimate: we ignore light bouncing between the two layers.'),
            { svg: figP6, alt: q('Hai lớp phim.', 'Two layers of film.') })
        ]
      },
      apply: {
        intro: q('Phòng thay đồ lạ, sao ban ngày, và cửa sổ phòng chị.', 'A strange changing room, stars by day, and your sister’s window.'),
        questions: [
          mc('p11ow-a1', 'real-world',
            q('Vào phòng thay đồ lạ, con thấy tấm gương gắn chìm trong tường, trông đáng ngờ. Con làm gì?', 'In a changing room you do not know, a mirror set into the wall looks suspicious. What do you do?'),
            [
              [q('Chưa thay đồ; tắt đèn, rọi đèn pin sát gương nhìn thử; nghi thì ra ngoài báo người lớn', 'Do not change yet; lights off, shine a torch close to it and look; if in doubt, go out and tell an adult'), q('Rọi đèn là làm phòng bên kia sáng lên.', 'The torch lights up any room behind it.'), true],
              [q('Chạm móng tay vào gương, thấy có khe hở là chắc chắn một trăm phần trăm an toàn, cứ yên tâm thay đồ', 'Touch it with a fingernail: a gap means it is one hundred per cent safe, so change without a worry'), q('Mẹo móng tay có khi nào sai không?', 'Can the fingernail trick ever be wrong?')],
              [q('Thay thật nhanh', 'Change very quickly'), q('Nhanh thì có an toàn hơn không?', 'Is fast the same as safe?')],
              [q('Đập gương ra xem', 'Smash it to check'), q('Mảnh kính vỡ văng vào đâu?', 'Where would the glass fly?')]
            ],
            q('Ai chụp lén hay nhìn lén con thì đó là lỗi của họ. Kể ngay cho người lớn con tin, hoặc gọi 111.', 'If someone peeps at you or films you, it is their fault. Tell an adult you trust at once, or call 111.'),
            { svg: figA1, alt: q('Gương gắn tường.', 'A mirror on a wall.') }),
          mc('p11ow-a2', 'connect',
            q('Giữa trưa, các ngôi sao vẫn ở trên trời, vẫn gửi ánh sáng xuống. Vậy mà con không thấy ngôi sao nào. Giống điều gì trong bài?', 'At noon the stars are still up there, still sending light down. Yet you see none. What in the lesson is this like?'),
            [
              [q('Lớp phim giữ bớt nắng', 'Film holding back sunshine'), q('Có gì chắn giữa con và ngôi sao không?', 'Is something blocking the star?')],
              [q('Kính nhám làm nhoè hình', 'Rough glass blurring a picture'), q('Ngôi sao bị nhoè hay không thấy luôn?', 'Are the stars blurred, or not seen at all?')],
              [q('Gương soi có lưng sơn kín', 'A mirror with a painted back'), q('Ánh sao có xuống tới mắt con không?', 'Does starlight reach your eye?')],
              [q('Người phòng tối có gửi ánh sáng sang, nhưng quá yếu so với phần sáng dội lại', 'People in the dark room do send light, but far too weak next to what bounces back'), q('Có đó mà không nhận ra được.', 'It is there, yet goes unnoticed.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ban ngày trời sáng vì không khí toả nắng ra khắp nơi, không phải vì có tấm gương.', 'The picture breaks at one point: the day sky is bright because air scatters sunlight, not because of a mirror.'),
            { svg: figA2, alt: q('Trời xanh có mặt trời và sao.', 'A blue sky with the Sun and stars.') }),
          {
            id: 'p11ow-a3', type: 'open', kind: 'explain',
            prompt: q('Phòng ngủ của chị nằm ở tầng trệt, sát đường. Chị định dán phim gương lên cửa sổ là xong, khỏi treo rèm. Con góp ý gì?', 'Your sister’s bedroom is on the ground floor by the street. She plans to put mirror film on the window and skip curtains. What do you advise?'),
            figure: { svg: figA3, alt: q('Cửa sổ.', 'A window.') },
            points: [
              q('Ban ngày: ngoài sáng hơn trong, người đi đường khó nhìn vào.', 'By day: outside is brighter, so people passing can hardly see in.'),
              q('Ban đêm: bật đèn thì ngược lại; phải có rèm dày kéo kín.', 'At night: lamp on, it is reversed; a thick curtain is needed.'),
              q('Phụ thêm: phòng tối đi chút, đỡ nắng; dán chấm nhỏ để chim khỏi đâm.', 'Extras: a dimmer, cooler room; small dots so that birds do not crash.')
            ],
            model: q('Con nói với chị là ban ngày thì ổn, vì ngoài đường sáng hơn trong phòng. Nhưng tối chị bật đèn thì đổi chiều: người ngoài thấy vào rõ, còn chị chỉ thấy bóng mình nên không biết. Chị vẫn nên treo rèm dày và kéo lại khi lên đèn. Phim cũng làm phòng tối hơn một chút và đỡ nắng.', 'I tell my sister it is fine by day, when the street is brighter than the room. But once the lamp is on at night it flips: people outside see in clearly, while she sees just her reflection and would not know. She still needs a thick curtain, closed when the lamp goes on. The film also makes the room a little dimmer and cooler.'),
            explain: q('Muốn chắc thì buổi tối ra ngoài đường nhìn thử vào, nhờ ai đó đứng trong phòng bật đèn.', 'To be sure, stand outside in the evening and look in while somebody is in the room with the lamp on.')
          }
        ],
        mission: q('Lấy một tấm kính khung ảnh, nhờ người lớn gỡ ra. Đặt đứng giữa hai món đồ chơi trong phòng tối. Rọi đèn pin vào món bên con, rồi rọi món bên kia. Đoán trước: lúc nào con thấy bóng, lúc nào thấy xuyên qua?', 'Ask an adult to take the glass out of a picture frame. Stand it between two toys in a dark room. Shine a torch on the toy on your side, then on the far one. Guess first: when will you see a reflection, and when will you see through?')
      },
      review: {
        cards: [
          { id: 'p11ow-r1', front: q('Kính một chiều có cho sáng đi một hướng không?', 'Does one-way glass pass light one way?'), back: q('Không, hai chiều như nhau.', 'No, it is alike both ways.') },
          { id: 'p11ow-r2', front: q('Ai thấy bóng mình?', 'Who sees a reflection?'), back: q('Người ở phòng sáng.', 'The person in the bright room.') },
          { id: 'p11ow-r3', front: q('Vì sao ban đêm phim gương hết kín?', 'Why does mirror film fail at night?'), back: q('Trong nhà sáng hơn ngoài đường.', 'Indoors is brighter than the street.') },
          { id: 'p11ow-r4', front: q('Vì sao khum tay thì nhìn thấu?', 'Why does cupping your hands help?'), back: q('Bớt ánh sáng dội lại ở phía mình.', 'Less light bounces back on your side.') },
          { id: 'p11ow-r5', front: q('Gương thường khác ở đâu?', 'How does an ordinary mirror differ?'), back: q('Lớp bạc dày, sơn kín phía sau.', 'Thick silver, painted behind.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
