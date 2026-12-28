/* Lesson: p11-dustfilter — Lọc bụi tĩnh điện: điện trường mạnh quanh dây mảnh, ion hoá, lực điện kéo bụi, giới hạn (Vật lí 11, điện trường, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-dustfilter/smoke-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e', SM = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function neg(x, y) { return ball(x, y, 9, '#bfdbfe') + path('M' + (x - 4) + ',' + y + ' H' + (x + 4), INK, 3); }
  function dust(x, y) { return ball(x, y, 6, BR); }
  function puff(x, y, c) { return ball(x, y, 9, c) + ball(x + 13, y - 7, 11, c) + ball(x + 27, y - 2, 9, c); }
  function plates() { return rect(56, 18, 9, 90, '#64748b', 1) + rect(143, 18, 9, 90, '#64748b', 1); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(rect(64, 58, 24, 50, '#d6d3d1', 1) + puff(66, 40, '#334155') + rect(124, 58, 24, 50, '#d6d3d1', 1) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figWire = mid(plates() + path('M104,14 V112', INK, 3) + path('M92,40 L78,40 M92,64 L78,64 M92,88 L78,88 M116,40 L130,40 M116,64 L130,64 M116,88 L130,88', OR, 4));
  var figCorona = mid('<ellipse cx="104" cy="62" rx="26" ry="50" fill="#ddd6fe"/>' + path('M104,14 V112', INK, 3) + neg(72, 40) + neg(138, 58) + neg(74, 86));
  var figCharge = mid(ball(104, 62, 25, BR) + neg(74, 38) + neg(134, 40) + neg(72, 86) + neg(136, 84));

  /* learning part 2 */
  var figPull = mid(plates() + path('M104,14 V112', INK, 3) + dust(84, 42) + dust(126, 82) + path('M96,58 H72 M80,50 L71,58 L80,66 M112,64 H136 M128,56 L137,64 L128,72', GN, 4));
  var figLong = mid(rect(56, 24, 100, 8, '#64748b', 1) + rect(56, 96, 100, 8, '#64748b', 1) + path('M62,64 Q110,66 146,88 M138,76 L147,89 L132,90', BR, 4) + dust(60, 64));
  var figRap = mid(rect(66, 16, 10, 66, '#64748b', 1) + path('M112,36 L84,36', BR, 6) + rect(110, 24, 22, 24, SM, 2) + dust(90, 66) + dust(100, 84) + path('M62,92 L86,110 H118 L142,92', INK, 5));

  /* learning part 3 */
  var figOpen = mid(plates() + path('M88,98 V30 M80,40 L88,28 L96,40 M120,98 V30 M112,40 L120,28 L128,40', BL, 5));
  var figLimit = mid(rect(62, 34, 50, 72, '#e2e8f0', 4) + path('M74,52 H100 M74,64 H100', INK, 4) + ball(134, 36, 7, '#bae6fd') + ball(146, 40, 7, '#bae6fd') + ball(138, 50, 7, '#bae6fd') + path('M124,78 L152,104 M152,78 L124,104', RD, 5));

  /* questions */
  var figC1 = card(plates() + rect(90, 16, 28, 94, SM, 6) + sep(172) + ques(286, 84), 126);
  var figC2 = card(plates() + path('M104,104 V24 M92,40 L104,22 L116,40 M84,104 V52 M76,64 L84,50 L92,64 M124,104 V52 M116,64 L124,50 L132,64', DG, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(60, 28, 88, 72, '#e2e8f0', 4) + path('M80,64 H128', DG, 5) + sep(172) + ques(286, 84), 126);
  var figP2 = card(plates() + path('M104,14 V112', INK, 3) + dust(84, 92) + dust(124, 74) + dust(86, 50) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(60, 18, 10, 90, '#64748b', 1) + rect(72, 18, 38, 90, BR, 4) + dust(138, 62) + sep(172) + ques(286, 84), 126);
  var figP4 = card(puff(66, 68, '#64748b') + path('M104,62 H122 M115,54 L123,62 L115,70', BL, 4) + rect(130, 36, 26, 54, '#e2e8f0', 3) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(56, 92, 100, 9, '#64748b', 1) + dust(66, 32) + path('M80,32 H116 M107,24 L117,32 L107,40', DG, 4) + path('M66,46 V76 M58,67 L66,77 L74,67', GN, 4) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(66, 42, 44, 62, WH, 6) + path('M76,58 H100 M76,70 H100', DG, 4) + ball(130, 36, 8, '#c4b5fd') + ball(143, 46, 8, '#c4b5fd') + ball(127, 54, 8, '#c4b5fd') + sep(172) + ques(286, 84), 126);
  var figA2 = card([[70, RD], [104, WH], [138, RD]].map(function (p) { return ball(p[0], 60, 10, '#fcd9b6') + '<path d="M' + (p[0] - 11) + ',50 L' + p[0] + ',30 L' + (p[0] + 11) + ',50 Z" fill="' + p[1] + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + p[0] + ',72 V100', DG, 7); }).join('') + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(60, 66, 60, 40, '#c2410c', 2) + rect(98, 40, 16, 26, '#c2410c', 1) + puff(112, 26, '#64748b') + sep(172) + ques(286, 84), 126);
  var figSummary = figPull;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-dustfilter',
    version: 1,
    minutes: 45,
    summary: q('Dây mảnh có điện áp cao làm không khí ion hoá, bụi bắt được điện tích. Điện trường kéo bụi tới bản kim loại. Búa gõ cho bụi rơi xuống phễu.', 'A thin high-voltage wire ionises air, so dust picks up charge. The field pulls it to metal plates. Hammers knock it into a hopper.'),
    terms: [q('lọc bụi tĩnh điện', 'electrostatic filter'), q('ion hoá', 'ionisation'), q('vầng quang', 'corona discharge'), q('điện trường', 'electric field')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HSVN Global', verified: '2026-12-27', title: q('Bên trong hệ thống lọc bụi tĩnh điện', 'Inside an electrostatic dust filter (Vietnamese)'), url: 'https://www.youtube.com/watch?v=CUvTyqsLFPE' },
      { kind: 'video', lang: 'en', source: 'Materials & Manufacturing Training at Swansea Uni', verified: '2026-12-27', title: q('Máy lọc bụi tĩnh điện là gì? (tiếng Anh)', 'What is an electrostatic precipitator?'), url: 'https://www.youtube.com/watch?v=PUNuY8c5m2Y' }
    ],
    steps: {
      hook: {
        scenario: q('Lớp Nam đi thăm nhà máy điện. Ống khói đang phun khói đen kịt. Cô kĩ sư nói: “Coi nè!”, rồi bật một công tắc. Vài giây sau, khói gần như trong veo. Nam ngó quanh, chẳng thấy tấm lưới hay vòi nước nào.', 'Nam’s class visits a power station. A chimney is pouring out black smoke. “Watch this!” says the engineer, and flips a switch. Seconds later the smoke is almost clear. Nam looks around: no mesh, no water spray.'),
        prompt: q('Bụi đen đi đâu mất?', 'Where did the black dust go?'),
        figure: { svg: figHook, alt: q('Một ống khói phun khói đen, một ống không có khói.', 'One chimney with black smoke, one with none.') },
        options: [
          { text: q('Bị đốt cháy lần nữa', 'It was burned again') },
          { text: q('Bị quạt thổi đi chỗ khác', 'A fan blew it elsewhere') },
          { text: q('Bị tích điện rồi hút vào bản kim loại', 'It was charged and pulled onto metal plates') }
        ],
        answer: 2,
        reveal: q('Bị tích điện rồi hút vào bản kim loại. Công tắc đó nối điện áp mấy chục ngàn vôn vào các sợi dây mảnh treo trong ống dẫn khói. Bụi đi ngang bắt được điện tích, rồi bị kéo dạt sang hai bên như vụn giấy bay tới cây thước vừa chà vào tóc.', 'It was charged and pulled onto metal plates. The switch put tens of thousands of volts on thin wires hanging in the smoke duct. Passing dust picked up charge and was dragged to the sides, like paper bits jumping to a ruler rubbed on hair.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-dustfilter/smoke-lab',
        tasks: [
          { id: 'p11sf-t1', auto: true, text: q('Mở Hạt bụi đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where does the dust go. Get 4 cases right on the first guess.') },
          { id: 'p11sf-t2', auto: true, text: q('Mở Bụi và khói quanh mình. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Dust and smoke around us. Get 4 cases right on the first guess.') },
          { id: 'p11sf-t3', auto: false, text: q('Chà cây thước nhựa vào tóc khô, đưa lại gần chút tiêu xay hoặc vụn giấy. Chúng nhảy lên từ cách bao xa? Rồi đánh dấu.', 'Rub a plastic ruler on dry hair and bring it near ground pepper or paper bits. From how far do they jump? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Gắn điện cho bụi', 'Giving dust a charge'), items: [
              { svg: figWire, alt: q('Sợi dây mảnh ở giữa hai bản, điện trường toả ra.', 'A thin wire between two plates with the field spreading out.'), text: q('Giữa hai **bản kim loại** treo một **dây rất mảnh**, điện áp hàng chục ngàn vôn. Sát dây, **điện trường cực mạnh**.', 'Between two **metal plates** hangs a **very thin wire** at tens of thousands of volts. Close to it the **field is huge**.') },
              { svg: figCorona, alt: q('Vầng sáng tím quanh dây và các hạt mang điện âm.', 'A violet glow round the wire and negative particles.'), text: q('Điện trường mạnh **ion hoá** không khí: electron bị tách ra, quanh dây có **vầng sáng tím** mờ.', 'The strong field **ionises** the air: electrons are torn loose, and a faint **violet glow** wraps the wire.') },
              { svg: figCharge, alt: q('Hạt bụi bị nhiều hạt âm bám quanh.', 'A dust grain with negative particles clinging to it.'), text: q('Electron và ion âm **bám vào hạt bụi** bay ngang. Thế là hạt bụi **mang điện âm**.', 'Electrons and negative ions **stick to passing dust**. The grain is now **negatively charged**.') }
          ] },
          { type: 'check', question: mc('p11sf-c1', 'predict',
            q('Người thợ thay sợi dây mảnh ở giữa bằng ống to như cổ tay, điện áp giữ nguyên. Bộ lọc sẽ thế nào?', 'A worker swaps the thin centre wire for a pipe as thick as a wrist, at the same voltage. How does the filter do?'),
            [
              [q('Lọc tốt hơn, vì ống to', 'Better, as the pipe is bigger'), q('Điện trường mạnh nhất ở chỗ to hay chỗ mảnh?', 'Is the field strongest near thick or thin things?')],
              [q('Lọc kém hẳn', 'Much worse'), q('Ống to thì điện trường sát mặt yếu, khó tách electron ra khỏi khí.', 'Near a thick pipe the field is weaker, so few electrons are freed.'), true],
              [q('Không đổi', 'No change'), q('Hình dạng vật có ảnh hưởng tới điện trường không?', 'Does shape affect the field?')],
              [q('Ống to quá nên bụi tưởng là cái ghế, rủ nhau ngồi lên nghỉ chân', 'The pipe is so big that the dust mistakes it for a bench and sits down for a rest'), q('Hạt bụi có chân không?', 'Has dust got legs?')]
            ],
            q('Cột thu lôi có đầu nhọn cũng dựa vào chuyện này: chỗ nhọn, chỗ mảnh thì điện trường mạnh.', 'A pointed lightning rod uses this too: fields are strong at sharp or thin places.'),
            { svg: figC1, alt: q('Ống to ở giữa hai bản.', 'A thick pipe between two plates.') }) },
          { type: 'chain', title: q('Kéo, giữ, gõ', 'Pull, hold, knock'), items: [
              { svg: figPull, alt: q('Hai hạt bụi bị kéo sang hai bản.', 'Two grains pulled towards the two plates.'), text: q('Điện trường tác dụng **lực F = qE** lên hạt bụi, kéo nó về **bản dương** nối đất.', 'The field pushes the grain with **force F = qE**, pulling it to the earthed **positive plate**.') },
              { svg: figLong, alt: q('Hạt bụi bay dọc và lệch dần tới bản.', 'A grain flying along and curving to the plate.'), text: q('Hạt bụi vừa **theo khói đi dọc**, vừa **dạt ngang**. Bản phải **đủ dài** thì nó mới kịp chạm.', 'The grain **rides along** with the smoke while **drifting sideways**. The plate must be **long enough** to meet it.') },
              { svg: figRap, alt: q('Búa gõ vào bản, bụi rơi xuống phễu.', 'A hammer hitting the plate, dust dropping to a hopper.'), text: q('Bụi đóng thành **mảng**. Cứ một lúc, **búa gõ** vào bản cho bụi **rơi xuống phễu**.', 'Dust builds into **cakes**. Every so often a **hammer knocks** the plate and they **drop into a hopper**.') }
          ] },
          { type: 'check', question: mc('p11sf-c2', 'explain',
            q('Nhà máy muốn làm nhanh, cho quạt thổi khói qua bộ lọc nhanh gấp ba. Khói ra lại đen hơn. Vì sao?', 'To save time, a factory blows smoke through the filter three times faster. It comes out blacker. Why?'),
            [
              [q('Quạt làm bụi nhiều thêm', 'The fan makes more dust'), q('Quạt có đốt than không?', 'Does a fan burn coal?')],
              [q('Gió làm nguội dây điện', 'The wind cools the wire'), q('Dây có cần nóng mới làm việc không?', 'Must the wire be hot to work?')],
              [q('Bụi chưa kịp trôi tới bản thì đã bị thổi ra ngoài', 'The dust is blown out before it can drift to a plate'), q('Lực điện cần thời gian mới kéo hạt sang ngang được.', 'The electric force needs time to pull a grain sideways.'), true],
              [q('Bụi mê cảm giác mạnh, thích đi tàu lượn nên không chịu xuống ở trạm', 'The dust loves a thrill ride so much that it refuses to get off at the station'), q('Bụi có biết thích không?', 'Can dust like anything?')]
            ],
            q('Vì vậy bộ lọc thật thường rất dài và cho khói đi chậm.', 'That is why real filters are long and the smoke moves slowly.'),
            { svg: figC2, alt: q('Khói thổi nhanh qua giữa hai bản.', 'Smoke rushing between two plates.') }) },
          { type: 'chain', title: q('Giỏi, mà có giới hạn', 'Good, with limits'), items: [
              { svg: figOpen, alt: q('Khói đi thẳng qua khoảng trống giữa hai bản.', 'Smoke passing through the open space between plates.'), text: q('Khói gần như **không bị cản**, nên quạt đỡ tốn điện. Loại lớn giữ được **trên 99%** bụi.', 'Smoke meets **almost no resistance**, so fans use little power. Big ones keep **over 99%** of the dust.') },
              { svg: figLimit, alt: q('Bộ lọc và mấy phân tử khí có dấu chéo.', 'A filter and some gas molecules marked with a cross.'), text: q('Nó **không giữ được khí** như CO₂, SO₂. Máy nhỏ kiểu này trong nhà còn có thể sinh **ozone**.', 'It **cannot hold gases** such as CO₂ and SO₂. Small home versions may also make **ozone**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi mọi hạt bụi đi ngang đều đều. Thật ra khói cuộn xoáy, hạt to hạt nhỏ trôi nhanh chậm khác nhau.', 'We let every grain drift steadily. Real smoke swirls, and big and small grains drift at different speeds.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: hạt này có mang điện chưa, và có đủ thời gian tới bản không?', 'Ask: is this grain charged yet, and has it time to reach the plate?') },
        keyPoints: [
          { svg: figCorona, alt: q('Dây mảnh, điện áp cao: không khí bị ion hoá.', 'Thin wire, high voltage: the air is ionised.'), text: q('Nhờ vậy bụi mới có điện tích.', 'That is how dust gets its charge.') },
          { svg: figPull, alt: q('Lực F = qE kéo bụi về bản.', 'Force F = qE pulls dust to the plate.'), text: q('Không điện tích thì không có lực.', 'No charge, no force.') },
          { svg: figLimit, alt: q('Giữ bụi rất giỏi nhưng không giữ khí.', 'Great with dust, but not with gases.'), text: q('Coi chừng máy sinh ozone trong nhà.', 'Beware of home machines that make ozone.') }
        ],
        links: [
          { lesson: 'p11-efield', note: q('Con đã biết điện trường kéo vật mang điện bằng lực F = qE. Bộ lọc này dùng đúng lực đó để dọn khói.', 'You know a field pulls charged things with force F = qE. This filter uses that very force to clean smoke.') }
        ]
      },
      practice: {
        questions: [
          mc('p11sf-p1', 'find-error',
            q('Bạn nói: “Bên trong bộ lọc này chắc có tấm vải dày, bụi to bị vướng lại.” Nhầm ở đâu?', 'A friend says, “There must be a thick cloth inside this filter that catches the big dust.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Bụi bị giữ bởi lỗ nhỏ hay bởi lực?', 'Is dust held by small holes or by a force?')],
              [q('Phải nói là tấm lưới thép', 'It should say a steel mesh'), q('Lưới với vải thì khác nhau ở chỗ nào?', 'How is a mesh different from cloth?')],
              [q('Phải nói là có con mèo ngồi trong đó', 'It should say there is a cat sitting in there'), q('Mèo có ăn bụi không?', 'Do cats eat dust?')],
              [q('Nó để trống ở giữa: bụi bị lực điện kéo sang hai bên', 'The middle is open: an electric force pulls the dust to the sides'), q('Khẩu trang chặn bằng sợi, còn cái này kéo bằng điện.', 'A mask blocks with fibres; this one pulls with electricity.'), true]
            ],
            q('Khẩu trang y tế tốt cũng có lớp sợi tích điện, dùng cả hai cách.', 'Good medical masks have a charged fibre layer, so they use both ways.'),
            { svg: figP1, alt: q('Bộ lọc nhìn từ ngoài.', 'The filter from outside.') }),
          mc('p11sf-p2', 'what-if',
            q('Giả sử hai bản và dây vẫn có điện áp, nhưng vì lí do nào đó không khí quanh dây không bị ion hoá. Bụi sẽ ra sao?', 'Suppose the wire and plates still have a voltage, but for some reason the air near the wire is not ionised. What happens to the dust?'),
            [
              [q('Vẫn bị giữ hết', 'All of it is still caught'), q('Lực điện tác dụng lên vật có gì?', 'What must an object have to feel this force?')],
              [q('Bị giữ tốt hơn', 'It is caught even better'), q('Thiếu một bước mà lại tốt hơn sao?', 'Would skipping a step improve it?')],
              [q('Phần lớn đi thẳng ra, vì chưa mang điện', 'Most goes straight out, being uncharged'), q('Không có điện tích thì gần như không bị kéo.', 'With no charge there is hardly any pull.'), true],
              [q('Hoá thành bướm, bay vòng vòng rồi đậu lên vai người thợ', 'It turns into butterflies that flutter round and land on the worker’s shoulder'), q('Tro có hoá thành sinh vật được không?', 'Can ash become alive?')]
            ],
            q('Lực điện bằng điện tích nhân điện trường. Một trong hai bằng không là hết lực.', 'Electric force is charge times field. If either is zero, so is the force.'),
            { svg: figP2, alt: q('Bụi chưa mang điện giữa hai bản.', 'Uncharged dust between the plates.') }),
          mc('p11sf-p3', 'explain',
            q('Búa gõ bị hư cả tuần, bụi bám trên bản thành lớp dày cộp. Bộ lọc càng lúc càng kém. Vì sao?', 'The hammer has been broken for a week and a thick crust of dust covers the plates. The filter gets worse and worse. Why?'),
            [
              [q('Bản nặng quá nên cong', 'The plates are bent by weight'), q('Bản cong chút xíu có làm mất điện không?', 'Would a slight bend cut the power?')],
              [q('Lớp bụi cản điện, làm yếu điện trường giữa dây và bản', 'The crust resists current and weakens the field between wire and plate'), q('Bụi mới tới bị kéo yếu, lại dễ bay ngược ra.', 'New dust is pulled weakly and easily blows off again.'), true],
              [q('Bụi cũ ăn bụi mới', 'Old dust eats new dust'), q('Bụi có miệng không?', 'Has dust got a mouth?')],
              [q('Khói bị nóng lên', 'The smoke heats up'), q('Lớp bụi có đốt nóng khói không?', 'Does the crust heat the smoke?')]
            ],
            q('Gõ cũng phải vừa phải: gõ hoài thì bụi vừa bám đã bay tung trở lại.', 'Knocking must be just right: too often and fresh dust flies back into the smoke.'),
            { svg: figP3, alt: q('Bản phủ lớp bụi dày.', 'A plate with a thick crust of dust.') }),
          {
            id: 'p11sf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi giờ khói lò mang theo 500 kg bụi. Bộ lọc giữ lại 98%. Còn bao nhiêu kilôgam bụi bay ra trời mỗi giờ?', 'Each hour furnace smoke carries 500 kg of dust. The filter keeps 98%. How many kilograms still escape into the sky per hour?'),
            figure: { svg: figP4, alt: q('Khói đi vào bộ lọc.', 'Smoke entering the filter.') },
            answer: 10, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 490, feedback: q('Đó là phần được giữ lại. Đề hỏi phần nào?', 'That is the part kept. Which part is asked for?') },
              { value: 402, feedback: q('Con lấy số kg trừ số phần trăm. Hai thứ đó trừ nhau được không?', 'You took the per cent from the kilograms. Can those be subtracted?') }
            ],
            wrongFeedback: q('Tính phần trăm bụi lọt ra trước.', 'Find the per cent that escapes first.'),
            hint: q('Lấy phần còn lại của một trăm phần trăm, nhân với số kg.', 'Take what is left of a hundred per cent, times the kilograms.'),
            explain: q('Nghe thì ít, mà cộng cả ngày là hàng trăm kg. Vì vậy người ta cố nâng lên trên 99%.', 'It sounds small but adds up to hundreds a day. So engineers push for more than 99%.')
          },
          {
            id: 'p11sf-p5', type: 'order', kind: 'predict',
            prompt: q('Hành trình của một hạt bụi. Xếp thứ tự.', 'The journey of a dust grain. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Theo khói bay vào giữa hai bản', 'It rides the smoke in between the plates') },
              { text: q('Bị electron bám vào, mang điện âm', 'Electrons stick to it and it turns negative') },
              { text: q('Bị kéo tới bản và dính lại', 'It is pulled to a plate and sticks') },
              { text: q('Búa gõ, rơi xuống phễu', 'A hammer knocks and it falls into the hopper') }
            ],
            wrongFeedback: q('Chưa mang điện thì có bị kéo không?', 'Is it pulled before it is charged?'),
            hint: q('Vào, mang điện, dính, rơi.', 'In, charged, stuck, dropped.'),
            explain: q('Tro gom được có thể trộn vào xi măng, gạch.', 'The ash collected can go into cement and bricks.')
          },
          mc('p11sf-p6', 'compute',
            q('Hạt bụi bị kéo ngang với tốc độ 8 cm/s, cách bản 12 cm. Khói chạy dọc theo bản 2 m/s. Bản phải dài ít nhất bao nhiêu mét để giữ được hạt này?', 'A grain drifts sideways at 8 cm/s and is 12 cm from the plate. Smoke flows along the plate at 2 m/s. How many metres long must the plate be to catch it?'),
            [
              [q('3 m', '3 m'), q('Tính thời gian trôi ngang, rồi coi trong lúc đó khói đi được bao xa.', 'Find the drift time, then how far the smoke goes meanwhile.'), true],
              [q('1,5 m', '1.5 m'), q('Con số này là số giây. Còn một bước nữa.', 'That number is the seconds. One more step to go.')],
              [q('24 m', '24 m'), q('Khoảng cách nhân tốc độ thì ra cái gì?', 'What does distance times speed give?')],
              [q('16 m', '16 m'), q('Con chưa dùng tới khoảng cách tới bản.', 'You have not used the distance to the plate.')]
            ],
            q('Khói đi nhanh gấp đôi thì bản cũng phải dài gấp đôi.', 'Double the smoke speed and the plate must be twice as long.'),
            { svg: figP6, alt: q('Hạt bụi vừa bay dọc vừa bị kéo xuống bản.', 'A grain moving along while being pulled to the plate.') })
        ]
      },
      apply: {
        intro: q('Cái máy có mùi khét, hội chợ nón đỏ, và lò gạch của chú Tư.', 'A machine with a sharp smell, a fair with red hats and Uncle Tu’s kiln.'),
        questions: [
          mc('p11sf-a1', 'real-world',
            q('Người bán quảng cáo: “Máy này nhả ozone, nghe mùi khét nhẹ là đang làm sạch không khí!” Nhà con có em bé bị hen. Con khuyên ba má sao?', 'A salesperson says, “This machine gives off ozone. That sharp smell means it is cleaning your air!” Your baby brother has asthma. What do you advise your parents?'),
            [
              [q('Đừng mua: ozone hại phổi, dễ làm cơn hen nặng thêm; chọn máy dùng màng lọc', 'Do not buy it: ozone harms lungs and can worsen asthma; pick one with a filter'), q('Không khí sạch thì không cần có mùi khét.', 'Clean air needs no sharp smell.'), true],
              [q('Mua, để sát giường em', 'Buy it and put it by his cot'), q('Mùi khét đó đi vào đâu?', 'Where does that sharp smell go?')],
              [q('Mua, nhưng chỉ bật ban đêm', 'Buy it, but run it at night'), q('Ban đêm em có ngưng thở không?', 'Does he stop breathing at night?')],
              [q('Mua hai cái cho chúng nó nói chuyện với nhau đỡ buồn, vậy là nhà mát gấp đôi', 'Buy two so they can keep each other company, and the house will be twice as cool'), q('Máy có biết buồn không?', 'Do machines feel lonely?')]
            ],
            q('Em khó thở, thở khò khè thì dùng thuốc như bác sĩ dặn. Không đỡ, môi tím thì gọi 115.', 'If he wheezes, use his medicine as the doctor said. If it does not help or lips turn blue, call 115.'),
            { svg: figA1, alt: q('Cái máy nhả ra khí ozone.', 'A machine giving off ozone.') }),
          mc('p11sf-a2', 'connect',
            q('Hội chợ đông nghẹt. Ban tổ chức phát nón đỏ cho nhóm học sinh, rồi thầy cô cứ thấy nón đỏ là dắt qua lối riêng. Giống điều gì trong bài?', 'A fair is packed. Organisers hand red hats to a school group; teachers then lead every red hat to a side path. What in the lesson is this like?'),
            [
              [q('Búa gõ cho bụi rơi xuống phễu', 'A hammer knocking dust into the hopper'), q('Ở đây có ai bị gõ không?', 'Is anyone being knocked here?')],
              [q('Bụi bám dày làm yếu điện trường', 'A thick crust weakening the field'), q('Nón đỏ có che mất ai không?', 'Do the hats block anyone?')],
              [q('Khói chạy nhanh nên lọc kém', 'Fast smoke being filtered badly'), q('Người ta đang chạy nhanh hay đang được dắt đi?', 'Are people rushing or being led?')],
              [q('Gắn điện tích cho bụi trước, rồi nhờ đó mới tách được bụi ra', 'Dust is given a charge first, and that is what lets us sort it out'), q('Có dấu hiệu riêng thì mới kéo riêng được.', 'A mark of its own lets it be pulled aside.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: học sinh tự đi theo thầy cô, còn bụi bị lực điện kéo.', 'The picture breaks at one point: pupils follow on their own, while dust is dragged by a force.'),
            { svg: figA2, alt: q('Người đội nón đỏ lẫn trong đám đông.', 'People in red hats within a crowd.') }),
          {
            id: 'p11sf-a3', type: 'open', kind: 'explain',
            prompt: q('Chú Tư mở lò gạch, nói: “Khói bay lên cao là tan hết, gắn bộ lọc chi cho tốn tiền.” Con nói gì?', 'Uncle Tu runs a brick kiln. “Smoke goes up and disappears, so why waste money on a filter?” he says. What do you say?'),
            figure: { svg: figA3, alt: q('Lò gạch đang nhả khói.', 'A brick kiln giving off smoke.') },
            points: [
              q('Khói loãng ra chứ không biến mất; bụi mịn bay xa rồi rơi xuống.', 'Smoke thins out but does not vanish; fine dust travels far, then settles.'),
              q('Bụi mịn vào sâu trong phổi, hại cả thợ lẫn hàng xóm.', 'Fine dust goes deep into the lungs of workers and neighbours.'),
              q('Bộ lọc giữ được phần lớn bụi; tro gom lại còn dùng được.', 'A filter keeps most of the dust, and the ash can be used.')
            ],
            model: q('Con nói: “Chú ơi, khói đâu có mất, nó loãng ra rồi rơi xuống mái nhà, xuống rau, vô phổi mình đó. Thợ của chú đứng gần nhất nên hít nhiều nhất. Có bộ lọc thì giữ lại gần hết bụi, tro còn trộn làm gạch được. Chú hỏi thử bên môi trường coi loại nào hợp lò nhỏ.”', 'I say, “The smoke does not vanish. It thins out and lands on roofs, on vegetables and in our lungs, and your workers stand closest. A filter keeps nearly all the dust, and the ash can go into bricks. Please ask the environment office which kind suits a small kiln.”'),
            explain: q('Mắt không thấy khói nữa chưa có nghĩa là hết bụi.', 'Not seeing the smoke does not mean the dust is gone.')
          }
        ],
        mission: q('Rắc chút tiêu xay lên đĩa khô. Chà bong bóng đã thổi vào tóc, đưa lại gần phía trên đĩa. Tiêu bay lên bám vào đâu? Thử lại khi bong bóng dính nước: có còn hút không?', 'Sprinkle ground pepper on a dry plate. Rub a blown-up balloon on your hair and hold it above. Where does the pepper go? Wet the balloon and try again: does it still attract?')
      },
      review: {
        cards: [
          { id: 'p11sf-r1', front: q('Vì sao dây ở giữa phải thật mảnh?', 'Why must the centre wire be so thin?'), back: q('Để điện trường sát dây đủ mạnh, ion hoá không khí.', 'So the field near it can ionise the air.') },
          { id: 'p11sf-r2', front: q('Bụi lấy điện tích ở đâu?', 'Where does dust get its charge?'), back: q('Từ electron và ion âm bám vào.', 'From electrons and negative ions sticking to it.') },
          { id: 'p11sf-r3', front: q('Lực nào kéo bụi tới bản?', 'Which force pulls dust to the plate?'), back: q('Lực điện F = qE.', 'The electric force F = qE.') },
          { id: 'p11sf-r4', front: q('Làm sao lấy bụi khỏi bản?', 'How is dust taken off the plates?'), back: q('Búa gõ cho bụi rơi xuống phễu.', 'Hammers knock it into a hopper.') },
          { id: 'p11sf-r5', front: q('Bộ lọc này không giữ được gì?', 'What can this filter not hold?'), back: q('Các chất khí như CO₂, SO₂.', 'Gases such as CO₂ and SO₂.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
