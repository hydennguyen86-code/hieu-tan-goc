/* Lesson: c12-hairdye — Thuốc nhuộm tóc: amine thơm, oxi hoá, ghép màu (Hoá học 12, amine, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-hairdye/strand-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', HR = '#a16207', SK = '#fcd9b6', YE = '#fef08a';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  /* strand lying flat; open = scales lifted */
  function strand(x, w, open, c) { var s = rect(x, 52, w, 26, c || HR), i; for (i = x + 6; i < x + w - 6; i += 16) s += open ? path('M' + i + ',50 L' + (i + 9) + ',38 M' + i + ',80 L' + (i + 9) + ',92', INK, 3.5) : path('M' + i + ',46 H' + (i + 11) + ' M' + i + ',84 H' + (i + 11), INK, 3.5); return s; }
  function bottle(x, c) { return rect(x, 50, 26, 42, c, 5) + rect(x + 7, 38, 12, 11, GY, 2); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bottle(60, '#fff') + bottle(94, '#fff') + arr(130, 146, 68) + strand(158, 60, 0, INK) + sep(238) + big(319, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figHair = centred(strand(62, 90, 0) + ball(82, 65, 4, INK) + ball(102, 65, 4, INK) + ball(122, 65, 4, INK), 93);
  var figOpen = centred(strand(62, 90, 1), 93);
  var figSmall = centred(ball(70, 34, 5, '#fff') + ball(96, 32, 5, '#fff') + ball(122, 34, 5, '#fff') + strand(62, 90, 1) + ball(88, 65, 5, '#fff') + ball(122, 65, 5, '#fff'), 93);

  /* learning part 2 */
  var figPeroxide = centred(bottle(66, '#bae6fd') + ball(112, 52, 8, RD) + ball(128, 52, 8, RD) + ball(105, 68, 5, '#fff') + ball(136, 68, 5, '#fff'), 97);
  var figCouple = centred(ball(68, 64, 8, '#fff') + path('M82,64 H92 M87,59 V69', INK, 3) + ball(106, 64, 8, '#fff') + arr(122, 138, 64) + ball(156, 64, 9, BL) + ball(173, 64, 9, BL), 79);
  var figClose = centred(strand(62, 90, 0) + ball(88, 65, 8, BL) + ball(122, 65, 8, BL), 93);

  /* learning part 3 */
  var figSkin = centred(ball(88, 64, 26, SK) + ball(80, 60, 3, INK) + ball(98, 60, 3, INK) + ball(74, 72, 4, RD) + ball(102, 74, 4, RD) + ball(88, 80, 4, RD), 112);
  var figTest = centred(rect(60, 52, 62, 26, SK, 12) + ball(92, 65, 5, BL) + ball(148, 64, 17, '#fff') + path('M148,54 V64 L155,69', INK, 3), 88);

  /* questions */
  var figC1 = card(strand(62, 90, 1) + ball(88, 65, 8, BL) + ball(122, 65, 8, BL) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figC2 = card(strand(56, 50, 0, INK) + arr(114, 130, 65) + strand(142, 50, 0, YE) + sep(210) + big(305, 84, '?', RED, 54), 126);
  var figP1 = card(rect(70, 38, 40, 54, '#bbf7d0', 4) + path('M80,76 Q78,54 100,50 Q102,72 80,76 Z M80,76 L94,60', GN, 3) + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M64,56 H120 L112,90 H72 Z" fill="#475569" stroke="' + INK + '" stroke-width="3"/>' + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP3 = card(strand(62, 74, 0) + ball(78, 36, 5, OR) + ball(100, 36, 5, OR) + ball(122, 36, 5, OR) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figP4 = card(rect(84, 36, 9, 20, INK, 1) + rect(84, 56, 9, 36, OR, 1) + path('M106,38 V54 M101,38 H111 M101,54 H111', RD, 3) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(bottle(78, '#bae6fd') + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figA1 = card(ball(88, 64, 26, SK) + path('M72,58 H84 M92,58 H104', INK, 5) + path('M80,78 Q88,72 96,78', INK, 3) + ball(70, 72, 4, RD) + ball(106, 72, 4, RD) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figA2 = card(rect(66, 48, 72, 40, '#e0f2fe', 10) + rect(140, 60, 20, 16, '#e0f2fe', 2) + path('M82,78 H120 L114,84 H88 Z M100,76 V56 L114,72 H100', INK, 2.5) + sep(180) + big(290, 84, '?', RED, 54), 126);
  var figA3 = card(rect(60, 50, 80, 30, SK, 14) + path('M78,66 Q88,52 98,66 Q108,80 118,64 M98,66 V74', INK, 4) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figSummary = centred(strand(62, 90, 0) + ball(88, 65, 8, BL) + ball(122, 65, 8, BL), 93);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-hairdye',
    version: 1,
    minutes: 45,
    summary: q('Nhuộm lâu phai là làm ra màu ngay trong sợi tóc: phân tử nhỏ chui vào, H₂O₂ nối chúng thành phân tử to rồi kẹt lại. PPD dễ gây dị ứng.', 'Permanent dye makes colour inside the hair: small molecules slip in, H₂O₂ joins them and they are stuck. PPD can cause allergy.'),
    terms: [q('amine thơm', 'aromatic amine'), q('phản ứng ghép', 'coupling reaction'), q('melanin', 'melanin'), q('thử trên da', 'patch test')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hiểu Trong 5 Phút', verified: '2026-12-27', title: q('Nhuộm tóc có gây ung thư máu? Khoa học thật sự nói gì', 'Does hair dye cause blood cancer? What science says (Vietnamese)'), url: 'https://www.youtube.com/watch?v=VEY3UMck0Mo' },
      { kind: 'video', lang: 'en', source: 'Hidden Sciense', verified: '2026-12-27', title: q('Hoá học bí mật của thuốc nhuộm tóc (tiếng Anh)', 'The secret chemistry of hair dye'), url: 'https://www.youtube.com/watch?v=tbAGbaZ-HIw' }
    ],
    steps: {
      hook: {
        scenario: q('Dì trộn hai chai kem nhuộm, cả hai đều trắng đục. Dì quét lên tóc. Nửa giờ sau tóc dì đen nhánh, gội mãi không ra.', 'Your aunt mixes two bottles of dye cream, both milky white. She brushes it on. Half an hour later her hair is jet black and will not wash out.'),
        prompt: q('Màu đen từ đâu ra?', 'Where did the black come from?'),
        figure: { svg: figHook, alt: q('Hai chai trắng và lọn tóc đen.', 'Two white bottles and black hair.') },
        options: [
          { text: q('Chai có mực đen ở dưới đáy', 'Black ink at the bottom of a bottle') },
          { text: q('Tóc nhớ lại màu hồi trẻ', 'The hair recalled its young colour') },
          { text: q('Nó được làm ra ngay trong sợi tóc', 'It was made right inside the hair') }
        ],
        answer: 2,
        reveal: q('Trong chai chỉ có những phân tử nhỏ, không màu. Chúng chui vào sợi tóc. Gặp H₂O₂ từ chai kia, chúng nối với nhau thành phân tử to, có màu. To rồi thì không chui ra được nữa.', 'The bottles hold just small, colourless molecules. They slip into the hair. Meeting H₂O₂ from the other bottle, they join into large coloured ones. Once large, they cannot slip out.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-hairdye/strand-lab',
        tasks: [
          { id: 'c12hd-t1', auto: true, text: q('Mở Màu ở chỗ nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is the colour. Get 4 cases right on the first guess.') },
          { id: 'c12hd-t2', auto: true, text: q('Mở Chất này làm gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does it do. Get 4 cases right on the first guess.') },
          { id: 'c12hd-t3', auto: false, text: q('Cùng người lớn đọc nhãn ba hộp nhuộm tóc ở tiệm. Hộp nào có p-phenylenediamine, hộp nào dặn thử trên da? Chỉ đọc, không mở. Kể rồi đánh dấu.', 'With an adult, read three hair dye boxes in a shop. Which list p-phenylenediamine, and which ask for a skin test? Read, do not open. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vào trong sợi tóc', 'Into the hair'), items: [
              { svg: figHair, alt: q('Sợi tóc có vảy và lõi.', 'A hair with scales and core.'), text: q('Sợi tóc có lớp **vảy** úp bên ngoài và **lõi** bên trong. Hạt **melanin** trong lõi cho tóc màu đen, nâu.', 'A hair has **scales** outside and a **core** inside. **Melanin** grains in the core make it black or brown.') },
              { svg: figOpen, alt: q('Lớp vảy dựng lên.', 'Lifted scales.'), text: q('**Ammonia** là base yếu, nâng **pH lên chừng 10**. Sợi tóc phồng ra, lớp vảy **hé mở**.', '**Ammonia**, a weak base, raises **pH to about 10**. The hair swells and its scales **lift**.') },
              { svg: figSmall, alt: q('Phân tử nhỏ đi vào.', 'Small molecules going in.'), text: q('**Phân tử nhỏ, không màu** chui vào lõi. Hay gặp nhất là **PPD**, một **amine thơm** có hai nhóm –NH₂.', '**Small colourless molecules** slip into the core. The usual one is **PPD**, an **aromatic amine** with two –NH₂ groups.') }
          ] },
          { type: 'check', question: mc('c12hd-c1', 'predict',
            q('Trong lõi sợi tóc, các phân tử nhỏ nối với nhau thành phân tử to và có màu. Lần gội đầu sau đó, màu sẽ ra sao?', 'Inside the core, small molecules join into large coloured ones. What happens to the colour at the next wash?'),
            [
              [q('Trôi hết', 'It all washes out'), q('Đường ra có rộng bằng đường vào không?', 'Is the way out still wide enough?')],
              [q('Kẹt lại, vì phân tử giờ to quá khe giữa các vảy', 'It is stuck, as the molecules are now too big for the gaps'), q('Vào lúc nhỏ, ở lại khi đã lớn.', 'In while small, held once large.'), true],
              [q('Đậm gấp đôi', 'It doubles in depth'), q('Dầu gội có mang thêm màu không?', 'Does shampoo bring in colour?')],
              [q('Chảy ngược xuống chân tóc rồi đi vào máu, vì nước gội đẩy màu theo ống rỗng nằm ở giữa sợi tóc', 'It runs back to the roots and into the blood, as the water pushes it down a hollow pipe in the middle of the hair'), q('Sợi tóc có phải ống nước không?', 'Is a hair a water pipe?')]
            ],
            q('Vẫn có một ít màu mất dần sau mỗi lần gội, nhất là màu đỏ. Vì vậy tóc nhuộm phai chứ không trôi.', 'A little is still lost at each wash, red most of all. So dyed hair fades instead of rinsing clean.'),
            { svg: figC1, alt: q('Phân tử lớn trong sợi tóc.', 'Large molecules in a hair.') }) },
          { type: 'chain', title: q('Làm màu tại chỗ', 'Colour made on the spot'), items: [
              { svg: figPeroxide, alt: q('Chai H₂O₂.', 'A bottle of H₂O₂.'), text: q('**H₂O₂** làm hai việc: **oxi hoá melanin** cho tóc nhạt bớt, và **oxi hoá PPD** để nó sẵn sàng phản ứng.', '**H₂O₂** does two jobs: it **oxidises melanin**, lightening the hair, and **oxidises PPD** so it is ready to react.') },
              { svg: figCouple, alt: q('Hai phân tử ghép lại.', 'Two molecules joining.'), text: q('PPD ghép với **chất ghép màu**, như resorcinol. Đổi chất ghép thì đổi **màu**: nâu, đỏ, đen.', 'PPD joins a **coupler** such as resorcinol. Change the coupler and you change the **colour**: brown, red, black.') },
              { svg: figClose, alt: q('Vảy khép lại.', 'Scales closing.'), text: q('Dầu xả hơi **acid** giúp lớp vảy **khép lại**. Màu nằm yên bên trong **nhiều tuần**.', 'A slightly **acid** conditioner helps the scales **close**. The colour stays inside for **weeks**.') }
          ] },
          { type: 'check', question: mc('c12hd-c2', 'explain',
            q('Tóc đen muốn thành vàng nhạt. Chỉ quét màu vàng lên thì không thấy gì. Phải làm gì trước, vì sao?', 'Black hair is to become pale blonde. Brushing on yellow dye shows nothing. What must come first, and why?'),
            [
              [q('Quét màu vàng hai lần', 'Brush on yellow twice'), q('Bút màu vàng tô lên giấy đen thì thấy gì?', 'What does yellow pencil show on black paper?')],
              [q('Gội thật sạch dầu', 'Wash out all the oil'), q('Màu đen nằm trong dầu hay trong tóc?', 'Is the black in the oil or in the hair?')],
              [q('Tẩy bớt melanin, vì thêm màu không làm tóc sáng lên', 'Bleach out melanin first, since adding dye never makes hair lighter'), q('Tẩy cũng làm sợi tóc giòn và dễ gãy.', 'Bleaching also leaves hair brittle.'), true],
              [q('Phơi nắng một giờ để tóc hút đủ ánh sáng vàng của Mặt Trời rồi giữ luôn ánh sáng ấy lại bên trong', 'Sunbathe for an hour so the hair soaks up enough golden sunlight and then keeps that light inside'), q('Trong phòng tối tóc ấy có phát sáng không?', 'Would that hair glow in a dark room?')]
            ],
            q('Tẩy từ đen lên vàng nhạt thường phải làm nhiều lượt, cách nhau, bởi thợ có nghề. Làm dồn một lần dễ gãy tóc, phỏng da đầu.', 'Going from black to pale blonde usually takes several spaced sessions by a trained stylist. Rushing it snaps hair and burns scalps.'),
            { svg: figC2, alt: q('Tóc đen thành tóc vàng.', 'Black hair to blonde.') }) },
          { type: 'chain', title: q('Da không phải là tóc', 'Skin is not hair'), items: [
              { svg: figSkin, alt: q('Mặt nổi mẩn.', 'A face with a rash.'), text: q('PPD gây **dị ứng mạnh** ở một số người: ngứa, rộp, **sưng mặt**. Có người nhuộm nhiều năm rồi **mới bị**.', 'PPD causes **strong allergy** in some people: itch, blisters, **swollen face**. It may start **after years** of dyeing.') },
              { svg: figTest, alt: q('Chấm thử trên tay và đồng hồ.', 'A test dot and a clock.'), text: q('**Thử trên da trước 48 giờ**, mang găng, tránh mắt. Nhiều hộp ghi: **không dùng cho người dưới 16 tuổi**.', '**Skin test 48 hours before**, wear gloves, keep off eyes. Many boxes say: **not for anyone under 16**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gọi chung là “phân tử to có màu”. Thật ra trong tóc có hàng chục chất khác nhau, trộn thành một màu.', 'We just say “large coloured molecules”. Hair really holds dozens of products blending into one shade.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: phân tử lúc này nhỏ hay to, và lớp vảy đang mở hay đóng?', 'Ask: are the molecules small or large, and are the scales open or shut?') },
        keyPoints: [
          { svg: figSmall, alt: q('Chui vào.', 'Slipping in.'), text: q('Phân tử nhỏ, không màu chui vào trước.', 'Small colourless molecules go in first.') },
          { svg: figCouple, alt: q('Ghép lại.', 'Joining.'), text: q('H₂O₂ giúp chúng ghép thành phân tử có màu.', 'H₂O₂ helps them join into coloured molecules.') },
          { svg: figTest, alt: q('Thử trước.', 'Test first.'), text: q('Luôn thử trên da 48 giờ trước khi nhuộm.', 'Always skin-test 48 hours before dyeing.') }
        ],
        links: [
          { lesson: 'c12-amine', note: q('Con đã biết amine có nhóm –NH₂ dễ nhường electron. PPD có tới hai nhóm nên rất dễ bị oxi hoá.', 'You know amines have –NH₂ that readily gives electrons. PPD has two, so it is oxidised with ease.') },
          { lesson: 'c11-nitrogen', note: q('Con đã biết ammonia là base yếu, tan nhiều trong nước. Ở đây nó làm sợi tóc phồng lên.', 'You know ammonia is a weak base that dissolves well in water. Here it makes the hair swell.') }
        ]
      },
      practice: {
        questions: [
          mc('c12hd-p1', 'find-error',
            q('Bạn nói: “Hộp này ghi thảo dược, tức là khỏi cần thử trên da.” Nhầm ở đâu?', 'A friend says, “This box says herbal, so no skin test is needed.” Where is the slip?'),
            [
              [q('Thảo dược thì phải uống chứ không được bôi, nên hộp này đúng ra là để pha như trà rồi uống mỗi buổi tối', 'Herbs are for drinking, not for rubbing on, so this box is really meant to be brewed like tea each evening'), q('Trên hộp có dòng “không được uống” không?', 'Does the box say “do not drink”?')],
              [q('Không nhầm', 'There is no slip'), q('Cây thường xuân có gây ngứa không?', 'Can poison ivy cause a rash?')],
              [q('Chữ in sai chính tả', 'A spelling mistake'), q('Đổi chữ in thì chất bên trong có đổi không?', 'Would new print change what is inside?')],
              [q('Chữ “thảo dược” không cho biết có PPD hay không; phải đọc thành phần', '“Herbal” does not say whether PPD is inside; read the ingredients'), q('Nhiều loại màu đen vẫn trộn chất này.', 'Many black ones still have it mixed in.'), true]
            ],
            q('Trên nhãn, PPD có thể ghi là p-phenylenediamine. Không thấy bảng thành phần thì đừng dùng.', 'On labels PPD may be written p-phenylenediamine. No ingredient list? Do not use it.'),
            { svg: figP1, alt: q('Hộp thuốc nhuộm có hình lá.', 'A dye box with a leaf.') }),
          mc('c12hd-p2', 'what-if',
            q('Bạn trộn sẵn hai chai từ tối hôm trước cho tiện, sáng ra mới quét lên tóc. Kết quả thế nào?', 'Someone mixes the two bottles the night before to save time and applies it next morning. What is the result?'),
            [
              [q('Màu đậm hơn hẳn', 'A much deeper colour'), q('Phản ứng có đợi tới sáng không?', 'Does the reaction wait for morning?')],
              [q('Giống hệt trộn liền', 'The same as mixing fresh'), q('Chén thuốc qua đêm có đổi màu không?', 'Did the bowl change colour overnight?')],
              [q('Màu bám kém: phân tử đã nối to từ trong chén, không chui vào được', 'Poor colour: the molecules grew large in the bowl and cannot get in'), q('Vì vậy nhà sản xuất mới để thành hai chai.', 'That is why it is sold as two bottles.'), true],
              [q('Tóc sẽ mọc dài gấp đôi, vì hỗn hợp để qua đêm lên men giống bột bánh mì và làm sợi tóc nở ra', 'Hair grows to twice its length, since the mixture ferments overnight like bread dough and puffs up the strands'), q('Trong chén có men không?', 'Is there yeast in the bowl?')]
            ],
            q('Cũng đừng đổ hỗn hợp thừa vào chai rồi vặn kín: H₂O₂ sinh oxygen, chai có thể phồng và bung.', 'And never seal leftovers in a bottle: H₂O₂ gives off oxygen and the bottle may swell and burst.'),
            { svg: figP2, alt: q('Chén thuốc nhuộm đã trộn.', 'A bowl of mixed dye.') }),
          mc('c12hd-p3', 'explain',
            q('Màu tóc bán tạm trôi dần sau chừng mười lần gội. Loại này không có ammonia, không có H₂O₂. Vì sao nó không bền?', 'Semi-permanent colour is gone after ten or so washes. It has no ammonia and no H₂O₂. Why does it not last?'),
            [
              [q('Vì nó rẻ tiền', 'It is cheap'), q('Giá tiền có giữ được phân tử không?', 'Does a price hold molecules in place?')],
              [q('Lớp vảy không mở rộng và phân tử không lớn thêm, nên vào nông, ra dễ', 'The scales stay nearly shut and the molecules never grow, so they go in shallow and leave easily'), q('Bù lại, tóc ít hư hơn.', 'In return, hair is harmed less.'), true],
              [q('Vì dầu gội có thuốc tẩy', 'Shampoo contains bleach'), q('Áo trắng có sáng ra nhờ dầu gội không?', 'Does shampoo whiten shirts?')],
              [q('Vì mỗi sợi tóc rụng đi rồi mọc lại sau mười ngày nên màu cũ mất theo những sợi tóc cũ đã rụng xuống', 'Because every hair falls out and regrows in ten days, so the old colour goes with the old hairs on the floor'), q('Mười ngày một lần con có bị trọc không?', 'Do you go bald every ten days?')]
            ],
            q('Muốn đổi màu cho vui, loại này hiền hơn. Nhưng vẫn phải thử trên da trước.', 'For a bit of fun this type is gentler. A skin test is still needed.'),
            { svg: figP3, alt: q('Màu bám ngoài sợi tóc.', 'Colour sitting on a hair.') }),
          {
            id: 'c12hd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Tóc mọc 0,35 mm mỗi ngày. Nhuộm nâu xong, 40 ngày sau chân tóc đen dài mấy mm?', 'Hair grows 0.35 mm a day. After a brown dye, how many mm of black root show 40 days later?'),
            figure: { svg: figP4, alt: q('Sợi tóc có chân đen.', 'A hair with a black root.') },
            answer: 14, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 140, feedback: q('Sai dấu phẩy. Thử với 0,35 nhân 10 trước.', 'Decimal slip. Try 0.35 times 10 first.') },
              { value: 1.4, feedback: q('Sai dấu phẩy. 10 ngày đã được 3,5 mm rồi.', 'Decimal slip. 10 days already make 3.5 mm.') }
            ],
            wrongFeedback: q('Mỗi ngày dài thêm chừng ấy, làm 40 lần.', 'That much each day, 40 times.'),
            hint: q('0,35 nhân 40.', '0.35 times 40.'),
            explain: q('Sợi tóc phía trên da đầu không sống, nên không đổi màu theo. Phần mới mọc luôn mang màu tự nhiên.', 'Hair above the scalp is not alive and will not adjust. New growth always has the natural colour.')
          },
          {
            id: 'c12hd-p5', type: 'order', kind: 'predict',
            prompt: q('Nhuộm loại hai chai: xếp thứ tự.', 'Two-bottle dyeing: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Base làm lớp vảy hé ra', 'A base lifts the scales') },
              { text: q('Phân tử nhỏ đi vào lõi', 'Small molecules enter the core') },
              { text: q('H₂O₂ oxi hoá, chúng nối nhau', 'H₂O₂ oxidises them and they join') },
              { text: q('Phân tử to, có màu, bị giữ lại', 'Large and coloured, they are held') }
            ],
            wrongFeedback: q('Phải vào được trong rồi mới nối to lên.', 'They must be inside before they grow.'),
            hint: q('Mở, vào, nối, kẹt.', 'Open, enter, join, stuck.'),
            explain: q('Cả quá trình mất chừng nửa giờ. Để lâu hơn lời dặn không làm đẹp hơn, chỉ hại da và tóc.', 'It takes about half an hour. Leaving it longer than told adds no beauty, just damage.')
          },
          mc('c12hd-p6', 'compute',
            q('Chai thứ hai nặng 50 g, chứa 6% H₂O₂. Trong chai có bao nhiêu gam H₂O₂?', 'The second bottle holds 50 g of liquid that is 6% H₂O₂. How many grams of H₂O₂ is that?'),
            [
              [q('3 g', '3 g'), q('50 nhân 6 chia 100.', '50 × 6 ÷ 100.'), true],
              [q('300 g', '300 g'), q('Con quên chia cho 100. Nặng hơn cả chai.', 'You forgot to divide by 100. That outweighs the bottle.')],
              [q('44 g', '44 g'), q('Con lấy 50 trừ 6.', 'You did 50 − 6.')],
              [q('56 g', '56 g'), q('Con cộng gam với phần trăm.', 'You added grams to a percentage.')]
            ],
            q('Oxy già rửa vết thương ở nhà thuốc là 3%. Loại dùng cho tóc đậm hơn, nên phải mang găng.', 'Pharmacy peroxide is 3%. The kind for hair is stronger, so gloves are a must.'),
            { svg: figP6, alt: q('Chai thứ hai.', 'The second bottle.') })
        ]
      },
      apply: {
        intro: q('Mí mắt sưng sau khi nhuộm, con thuyền trong chai, và quầy henna đen.', 'Swollen eyelids after dyeing, a ship in a bottle, and a black henna stall.'),
        questions: [
          mc('c12hd-a1', 'real-world',
            q('Chị họ nhuộm tóc hôm qua. Sáng nay da đầu ngứa rát, rỉ nước, hai mí mắt sưng húp. Con làm gì?', 'A cousin dyed her hair yesterday. This morning her scalp burns and weeps and both eyelids are swollen. What do you do?'),
            [
              [q('Giúp chị xả kĩ bằng nước, báo người lớn đưa đi khám ngay, mang theo vỏ hộp', 'Help her rinse well with water, get an adult to take her to a doctor now, and bring the box'), q('Khó thở, sưng môi hoặc lưỡi: gọi 115.', 'Trouble breathing, swollen lips or tongue: call 115.'), true],
              [q('Nhuộm lại màu khác', 'Dye it another colour'), q('Chất nào đang làm chị sưng?', 'What is making her swell?')],
              [q('Bôi kem đánh răng cho mát', 'Dab on toothpaste to cool it'), q('Da đang rách mà gặp chất tẩy thì sao?', 'What does abrasive paste do to broken skin?')],
              [q('Khuyên chị ráng chịu, vì sưng nghĩa là thuốc đang thấm và lần sau cơ thể sẽ quen dần nên không bị nữa', 'Tell her to put up with it, since swelling means the dye is working and next time the body will be used to it'), q('Dị ứng thì lần sau nhẹ đi hay nặng lên?', 'Do allergies ease or worsen next time?')]
            ],
            q('Đã dị ứng với PPD thì phải tránh suốt đời. Báo cho tiệm tóc và bác sĩ biết trong mọi lần sau.', 'Anyone allergic to PPD must avoid it for life. Tell every hairdresser and doctor from then on.'),
            { svg: figA1, alt: q('Gương mặt sưng mí.', 'A face with swollen eyelids.') }),
          mc('c12hd-a2', 'connect',
            q('Con thuyền trong chai: người ta luồn từng que gỗ qua cổ chai hẹp, rồi ráp thành thuyền ở bên trong. Giống điều gì trong bài?', 'A ship in a bottle: thin sticks go in through the narrow neck and are put together inside. What in the lesson is this like?'),
            [
              [q('Phấn màu dính ngoài tóc', 'Chalk stuck on the outside'), q('Thuyền ở trong hay ở ngoài chai?', 'Is the ship in or outside the bottle?')],
              [q('Tẩy làm mất melanin', 'Bleach removing melanin'), q('Có ai lấy thứ gì ra khỏi chai không?', 'Is anything taken out of the bottle?')],
              [q('Tóc mọc ra chân đen', 'Black roots growing'), q('Thuyền có tự dài ra không?', 'Does the ship grow?')],
              [q('PPD vào từng mảnh, thành hình rồi thì hết đường ra', 'PPD goes in piece by piece, and once built has no way out'), q('Cổ chai là khe giữa các vảy.', 'The bottle’s neck is the gap between scales.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người thợ chọn từng que. Phân tử thì tự gặp nhau ngẫu nhiên và phản ứng.', 'The picture breaks at one point: a craftsman picks each stick. Molecules meet by chance and react.'),
            { svg: figA2, alt: q('Thuyền trong chai.', 'A ship in a bottle.') }),
          {
            id: 'c12hd-a3', type: 'open', kind: 'explain',
            prompt: q('Hội chợ có quầy “henna đen”, vẽ mười phút, giữ được hai tuần. Em họ 8 tuổi nằng nặc đòi vẽ. Con nói gì?', 'A fair has a “black henna” stall: ten minutes to draw, lasts two weeks. Your 8-year-old cousin begs for one. What do you say?'),
            figure: { svg: figA3, alt: q('Cánh tay có hình vẽ đen.', 'An arm with a black drawing.') },
            points: [
              q('Nói lí do: henna thật có màu nâu cam; loại đen tuyền thường pha PPD.', 'Give the reason: real henna is orange-brown; jet black often has PPD in it.'),
              q('Nói hậu quả dễ hiểu: có thể rộp, để sẹo, và dị ứng suốt đời.', 'Say what may happen in simple words: blisters, a scar, a lifelong allergy.'),
              q('Cho em lựa chọn khác: hình dán nước, vẽ bằng màu dành cho mặt.', 'Offer another choice: a transfer or face paint.')
            ],
            model: q('Hình đẹp ha. Mà henna thật màu nâu cam lận em, còn đen thui vầy thường là có pha thuốc nhuộm tóc. Có bạn bị phồng rộp, để lại sẹo đúng hình đó luôn. Mình qua quầy hình dán đi, em chọn con khủng long bự nhất, chơi mấy bữa rồi đổi hình mới.', 'Nice drawing. But real henna is orange-brown; pitch black usually means hair dye is mixed in. Some children got blisters and a scar in the very same shape. Let us go to the transfer stall. Pick the biggest dinosaur, wear it a few days, then swap for a new one.'),
            explain: q('Ai từng bị rộp vì henna đen thì về sau nhuộm tóc cũng dễ dị ứng nặng.', 'Anyone who once blistered from black henna may react badly to hair dye years later.')
          }
        ],
        mission: q('Cắt một quả táo thành ba lát: một lát để không, một lát nhúng nước chanh, một lát bọc kín. Sau 30 phút, xếp hạng độ nâu. Màu nâu ấy được làm ra ngay tại chỗ, giống bài này ở điểm nào?', 'Cut an apple into three slices: leave one bare, dip one in lemon juice, wrap one tightly. After 30 minutes rank how brown they are. That brown is made on the spot: how is it like this lesson?')
      },
      review: {
        cards: [
          { id: 'c12hd-r1', front: q('Thuốc nhuộm trong chai có màu gì?', 'What colour is dye in the bottle?'), back: q('Gần như không màu.', 'Almost none.') },
          { id: 'c12hd-r2', front: q('Ammonia làm gì?', 'What does ammonia do?'), back: q('Nâng pH, làm lớp vảy hé mở.', 'Raises pH and lifts the scales.') },
          { id: 'c12hd-r3', front: q('H₂O₂ làm gì?', 'What does H₂O₂ do?'), back: q('Oxi hoá melanin và PPD.', 'Oxidises melanin and PPD.') },
          { id: 'c12hd-r4', front: q('Vì sao màu không trôi?', 'Why does the colour stay?'), back: q('Phân tử đã ghép to, kẹt trong lõi.', 'The joined molecules are too big to leave.') },
          { id: 'c12hd-r5', front: q('Trước khi nhuộm phải làm gì?', 'What comes before dyeing?'), back: q('Thử trên da 48 giờ.', 'A 48-hour skin test.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
