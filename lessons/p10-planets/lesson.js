/* Lesson: p10-planets — Chuyển động nhìn thấy của các thiên thể (Chuyên đề Vật lí 10). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-planets/sky-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', SUN = '#fde047';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ringo(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function back(x1, x2, y, c) { return path('M' + x2 + ',' + y + ' H' + x1 + ' M' + (x1 + 8) + ',' + (y - 7) + ' L' + x1 + ',' + y + ' L' + (x1 + 8) + ',' + (y + 7), c, 4); }
  function sky(x, w) { return '<rect x="' + x + '" y="24" width="' + w + '" height="78" rx="4" fill="#1e293b" stroke="' + INK + '" stroke-width="3"/>'; }
  function pt(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (c || '#f8fafc') + '"/>'; }
  function star4(x, y, k) { return '<path d="M' + x + ',' + (y - k) + ' L' + (x + k / 4) + ',' + (y - k / 4) + ' L' + (x + k) + ',' + y + ' L' + (x + k / 4) + ',' + (y + k / 4) + ' L' + x + ',' + (y + k) + ' L' + (x - k / 4) + ',' + (y + k / 4) + ' L' + (x - k) + ',' + y + ' L' + (x - k / 4) + ',' + (y - k / 4) + ' Z" fill="#fef9c3"/>'; }
  function hunter(x, y) { return [[-14, -24], [12, -22], [-5, 0], [0, 1], [5, 2], [-12, 24], [14, 22]].map(function (p) { return pt(x + p[0], y + p[1], 3); }).join(''); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(sky(46, 190) + path('M66,76 H140 Q168,76 160,62 Q152,50 128,54 H112 Q92,52 100,42 Q106,36 124,36 H214', '#fdba74', 5) + pt(80, 40, 2) + pt(204, 86, 2) + pt(180, 58, 2) + pt(56, 58, 2) + sep(256) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figDaily = centred(ball(74, 64, 20, '#93c5fd') + path('M46,76 Q74,108 102,76 M92,78 L103,74 L104,86', RD, 4) + sep(122) + path('M138,96 H226 M146,90 Q182,8 218,90', '#94a3b8', 3) + ball(182, 49, 10, SUN) + arr(196, 216, 40, ORANGE), 64);
  var figMonth = centred(ball(74, 64, 14, '#93c5fd') + ringo(74, 64, 32, '#94a3b8') + ball(102, 48, 7, '#e2e8f0') + sep(128) + ball(158, 64, 19, '#fff') + path('M158,52 V64 H167', INK, 4) + arr(188, 210, 64, BL), 74);
  var figYear = centred(ringo(82, 64, 32, '#94a3b8') + ball(82, 64, 10, SUN) + ball(50, 64, 7, '#60a5fa') + ball(114, 64, 7, '#60a5fa') + sep(134) + sky(146, 50) + hunter(171, 63) + sep(208) + sky(220, 50) + path('M232,44 L246,52 L250,72 L262,82', '#94a3b8', 2) + pt(232, 44, 3) + pt(246, 52, 3) + pt(250, 72, 3) + pt(262, 82, 3), 44);

  /* learning part 2 */
  var figWander = centred(sky(46, 130) + pt(66, 44, 3) + pt(98, 78, 3) + pt(150, 40, 3) + pt(160, 84, 3) + pt(142, 62, 4, '#92400e') + pt(120, 59, 4, '#c2410c') + pt(98, 56, 5, '#fb923c') + pt(76, 53, 7, '#fdba74'), 89);
  var figPass = centred(ringo(84, 64, 22, '#93c5fd') + ringo(84, 64, 37, '#fca5a5') + ball(84, 64, 8, SUN) + ball(106, 64, 6, BL) + ball(120, 58, 5, RD) + sep(140) + ball(166, 82, 9, BL) + arr(178, 218, 82, BL) + ball(166, 46, 8, RD) + arr(178, 196, 46, RD), 67);
  var figInner = centred(ball(80, 64, 14, SUN) + ringo(80, 64, 26, '#94a3b8') + ball(80, 38, 6, '#fef08a') + sep(122) + path('M146,64 L214,40 M146,64 L214,88', '#94a3b8', 3) + ball(146, 64, 9, BL) + ball(208, 64, 10, SUN), 64);

  /* looking up */
  var figModel = card(ringo(76, 64, 30, '#94a3b8') + ball(76, 64, 8, '#93c5fd') + ringo(106, 64, 11, '#94a3b8') + ball(106, 53, 5, RD) + sep(134) + ringo(172, 64, 20, '#94a3b8') + ringo(172, 64, 33, '#94a3b8') + ball(172, 64, 9, SUN) + ball(192, 64, 5, BL) + ball(148, 41, 5, RD) + sep(222) + tick(254, 62), 126);
  var figTell = centred(sky(46, 58) + star4(75, 63, 20) + sep(118) + sky(132, 58) + pt(161, 63, 12, '#fdba74') + sep(204) + sky(218, 58) + path('M228,90 L262,42', '#94a3b8', 3) + pt(263, 40, 6), 39);

  /* questions */
  var figC1 = card(sky(46, 58) + hunter(75, 63) + sep(118) + sky(132, 58) + path('M148,50 L174,76 M174,50 L148,76', RD, 6) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(ball(76, 64, 24, '#fff') + path('M76,64 V46 M76,64 V50', INK, 5) + sep(116) + sky(130, 58) + pt(159, 63, 10, '#fef9c3') + sep(202) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(ball(78, 64, 12, '#93c5fd') + ringo(78, 64, 32, '#94a3b8') + pt(78, 32, 5, '#f59e0b') + pt(50, 80, 5, '#f59e0b') + pt(106, 80, 5, '#f59e0b') + sep(126) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(ringo(84, 64, 20, '#93c5fd') + ringo(84, 64, 36, '#fca5a5') + ball(84, 64, 8, SUN) + ball(104, 64, 6, BL) + ball(120, 64, 5, RD) + sep(140) + big(196, 80, '=', INK, 44) + sep(252) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(sky(46, 58) + star4(75, 63, 20) + sep(118) + sky(132, 58) + pt(161, 63, 12, '#fdba74') + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(sky(46, 58) + star4(75, 63, 18) + sep(118) + ball(148, 64, 18, '#fff') + path('M148,52 V64 H157', INK, 4) + sep(180) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(62, 82, 9, BL) + arr(76, 126, 82, BL) + ball(82, 44, 8, RD) + arr(96, 120, 44, RD) + sep(144) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(rect(46, 34, 104, 60, '#1e293b', 8) + ball(76, 64, 15, '#f97316') + ball(116, 64, 15, '#f1f5f9') + '<circle cx="111" cy="59" r="3" fill="#94a3b8"/><circle cx="121" cy="69" r="4" fill="#94a3b8"/>' + ball(142, 64, 3, '#94a3b8') + sep(166) + big(334, 84, '?', RED, 54), 126);
  function bus(x, y, w, c) { return rect(x, y, w, 22, c, 4) + ball(x + 9, y + 25, 4, '#334155') + ball(x + w - 9, y + 25, 4, '#334155'); }
  var figA2 = card(bus(50, 26, 34, '#fca5a5') + bus(56, 70, 50, '#93c5fd') + arr(116, 146, 82, BL) + sep(162) + path('M182,96 V66 M212,96 V66 M242,96 V66', '#92400e', 5) + ball(182, 54, 13, '#86efac') + ball(212, 54, 13, '#86efac') + ball(242, 54, 13, '#86efac') + sep(266) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(sky(46, 74) + pt(96, 72, 6, '#cbd5e1') + back(62, 88, 72, '#fdba74') + pt(60, 42, 2) + pt(108, 44, 2) + sep(134) + rect(152, 34, 46, 62, '#fff') + path('M160,50 H190 M160,64 H190 M160,78 H178', INK, 3) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ringo(84, 64, 22, '#93c5fd') + ringo(84, 64, 37, '#fca5a5') + ball(84, 64, 8, SUN) + ball(106, 64, 6, BL) + ball(120, 58, 5, RD) + sep(140) + back(154, 198, 64, RD) + sep(212) + tick(244, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-planets',
    version: 1,
    minutes: 45,
    summary: q('Trái Đất tự quay nên trời như quay về tây. Hành tinh nhích dần trên nền sao, và có lúc như đi lùi vì Trái Đất vượt qua nó.', 'Earth spins, so the sky seems to turn westward. Planets creep along the stars and at times seem to back up as Earth passes them.'),
    terms: [q('chuyển động nhìn thấy', 'apparent motion'), q('nghịch hành', 'retrograde motion'), q('chòm sao', 'constellation'), q('hành tinh', 'planet')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-27', title: q('Chuyên đề Vật lí 10: Chuyển động nhìn thấy của một số thiên thể', 'Grade 10 special topic: how the sky seems to move (Vietnamese)'), url: 'https://www.youtube.com/watch?v=NV_8VBwvhFo' },
      { kind: 'video', lang: 'en', source: 'BBC Earth Science', verified: '2026-12-27', title: q('Brian Cox giải thích chuyện đi lùi (tiếng Anh)', 'Brian Cox explains retrograde motion'), url: 'https://www.youtube.com/watch?v=EaQqc94Ni6A' }
    ],
    steps: {
      hook: {
        scenario: q('Mỗi tuần con chấm chỗ của sao Hoả lên bản đồ sao. Nó nhích dần về phía đông. Rồi nó dừng. Rồi nó đi ngược lại hơn hai tháng, dừng lần nữa, và đi tiếp như cũ.', 'Each week you mark Mars on a star map. It creeps eastward. Then it stops. Then it goes backward for over two months, stops again, and carries on.'),
        prompt: q('Vì sao sao Hoả đi lùi?', 'Why does Mars go backward?'),
        figure: { svg: figHook, alt: q('Đường đi của sao Hoả có một khúc vòng lại.', 'The path of Mars with a loop back.') },
        options: [
          { text: q('Mặt Trời đẩy nó ngược lại', 'The Sun pushes it back') },
          { text: q('Trái Đất đang vượt qua nó', 'Earth is overtaking it') },
          { text: q('Nó đụng phải một hành tinh khác', 'It bumps into another planet') }
        ],
        answer: 2,
        reveal: q('Sao Hoả không lùi thật. Trái Đất chạy vòng trong, ngắn hơn và nhanh hơn, nên cứ chừng hai năm lại đuổi kịp và vượt qua nó. Trong mấy tháng vượt nhau, đường nhìn từ ta tới nó quay ngược. Các nhà thiên văn xưa mất cả nghìn năm vì tưởng Trái Đất đứng yên.', 'Mars never truly backs up. Earth runs the inner lane, shorter and faster, so about each two years it catches Mars and passes. During those months our line of sight swings backward. Ancient astronomers puzzled for over a thousand years because they thought Earth stood still.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-planets/sky-lab',
        tasks: [
          { id: 'p10pl-t1', auto: true, text: q('Mở Chấm sáng ấy là gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is that dot. Get 4 cases right on the first guess.') },
          { id: 'p10pl-t2', auto: true, text: q('Mở Sao Hoả đi hướng nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way Mars goes. Get 4 cases right on the first guess.') },
          { id: 'p10pl-t3', auto: false, text: q('Tối nay ra sân cùng người lớn, tìm một chấm nhấp nháy và một chấm sáng đều. Làm xong thì đánh dấu.', 'Tonight go out with an adult and find one twinkling dot and one steady dot. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Trời quay hay đất quay', 'Is it the sky or the ground'), items: [
              { svg: figDaily, alt: q('Trái Đất quay, Mặt Trời đi qua trời.', 'Earth spins, the Sun crosses the sky.'), text: q('**Mỗi ngày**: Trái Đất quay từ tây sang **đông**, nên Mặt Trời, Trăng, sao như đi từ đông sang **tây**.', '**Each day**: Earth spins **eastward**, so the Sun, Moon and stars seem to move **westward**.') },
              { svg: figMonth, alt: q('Mặt Trăng đi quanh Trái Đất, đồng hồ trễ.', 'The Moon circles Earth; a clock runs later.'), text: q('**Mỗi tháng**: Mặt Trăng tự đi về phía đông một vòng, nên mỗi ngày nó **mọc trễ hơn**.', '**Each month**: the Moon itself goes once round eastward, so it **rises later** each day.') },
              { svg: figYear, alt: q('Trái Đất ở hai bên Mặt Trời, hai bầu trời đêm.', 'Earth on two sides of the Sun, two night skies.'), text: q('**Mỗi năm**: Trái Đất đi quanh Mặt Trời, nên **ban đêm** nhìn ra một phía khác. **Mùa nào chòm sao ấy**.', '**Each year**: Earth circles the Sun, so its **night side** faces a new way. **Each season has its stars**.') }
          ] },
          { type: 'check', question: mc('p10pl-c1', 'explain',
            q('Tối tháng Giêng con thấy rõ chòm Thợ Săn. Tối tháng Bảy tìm khắp trời không ra. Nó đi đâu?', 'On January evenings you clearly see Orion the Hunter. On July evenings you cannot find it anywhere. Where is it?'),
            [
              [q('Nó đã bay ra rất xa Trái Đất nên mờ đi, không thấy nữa', 'It has flown so far away from Earth that it faded from view'), q('Nửa năm sau nó lại sáng y như cũ, vậy nó bay về à?', 'Half a year on it is as bright as ever. Did it fly back?')],
              [q('Nó ở cùng phía với Mặt Trời nên lên vào ban ngày', 'It is on the same side as the Sun, up during the day'), q('Trái Đất đã đi sang bên kia Mặt Trời.', 'Earth has gone round to the other side of the Sun.'), true],
              [q('Mùa hè nóng nên các sao tan mất', 'Summer heat melts the stars away'), q('Vậy mùa hè trời có hết sao không?', 'Is the summer sky empty of stars?')],
              [q('Mặt Trăng che nó suốt mấy tháng liền', 'The Moon hides it for months on end'), q('Mặt Trăng to cỡ nào so với cả một chòm sao?', 'How big is the Moon beside a whole constellation?')]
            ],
            q('Nông dân, thuỷ thủ ngày xưa nhìn chòm sao lúc chập tối mà biết đã tới mùa nào.', 'Farmers and sailors once told the season by which stars came out at dusk.'),
            { svg: figC1, alt: q('Trời có chòm Thợ Săn và trời không có.', 'A sky with the Hunter, and one without.') }) },
          { type: 'chain', title: q('Những kẻ lang thang', 'The wanderers'), items: [
              { svg: figWander, alt: q('Một chấm cam nhích dần giữa các sao.', 'An orange dot creeping among stars.'), text: q('**Hành tinh** không đứng yên trong chòm nào. Qua nhiều đêm, nó **nhích dần**, thường về phía **đông**.', 'A **planet** stays in no constellation. Over many nights it **creeps**, mostly **eastward**.') },
              { svg: figPass, alt: q('Trái Đất vòng trong nhanh hơn sao Hoả.', 'Earth on the inner lane outruns Mars.'), text: q('Lúc Trái Đất **vượt** một hành tinh vòng ngoài, ta thấy nó **đi lùi**. Đó là **nghịch hành**.', 'When Earth **overtakes** an outer planet, it seems to **go backward**. That is **retrograde motion**.') },
              { svg: figInner, alt: q('Sao Kim vòng trong, góc nhìn hẹp từ Trái Đất.', 'Venus inside, a narrow angle from Earth.'), text: q('Sao Thuỷ và **sao Kim** chạy vòng **trong**, nên từ đây luôn thấy chúng **gần Mặt Trời**.', 'Mercury and **Venus** run **inside** our orbit, so from here they always appear **near the Sun**.') }
          ] },
          { type: 'check', question: mc('p10pl-c2', 'predict',
            q('Chập tối con thấy sao Kim sáng rực ở phía tây. Con hẹn đồng hồ, nửa đêm dậy ngắm tiếp. Lúc đó sao Kim ở đâu?', 'At dusk Venus blazes in the west. You set an alarm to look again at midnight. Where is Venus then?'),
            [
              [q('Ngay trên đỉnh đầu, lúc đó nó sáng nhất đêm', 'Right overhead, shining at its very brightest'), q('Muốn ở đỉnh đầu lúc nửa đêm thì nó phải nằm đối diện Mặt Trời. Được không?', 'To be overhead at midnight it must be opposite the Sun. Can it be?')],
              [q('Vẫn đứng yên chỗ cũ ở phía tây', 'Still in the same spot in the west'), q('Trái Đất có ngừng quay để đợi con không?', 'Did the Earth stop turning for you?')],
              [q('Lặn mất rồi, nó xuống sau Mặt Trời vài giờ', 'Gone: it set a few hours after the Sun'), q('Nó luôn quanh quẩn gần Mặt Trời.', 'It always hangs around near the Sun.'), true],
              [q('Vừa mọc lên ở phía đông', 'Just rising in the east'), q('Mới lặn ở tây mà mọc ở đông ngay được sao?', 'Could it set in the west and rise in the east at once?')]
            ],
            q('Vì vậy người xưa đặt cho nó hai tên: sao Hôm lúc chập tối, sao Mai lúc gần sáng. Hai tên, một hành tinh.', 'So people once gave it two names: the evening star and the morning star. Two names, one planet.'),
            { svg: figC2, alt: q('Đồng hồ chỉ nửa đêm và một chấm sáng.', 'A clock at midnight and a bright dot.') }) },
          { type: 'chain', title: q('Ngước lên mà biết', 'What looking up tells you'), items: [
              { svg: figModel, alt: q('Hình vẽ rối và hình vẽ gọn.', 'A tangled drawing and a tidy one.'), text: q('Coi Trái Đất đứng yên thì phải vẽ **vòng trong vòng**. **Copernicus** đặt Mặt Trời ở giữa, mọi thứ gọn hẳn.', 'With Earth fixed you need **circles on circles**. **Copernicus** put the Sun in the middle and it all tidied up.') },
              { svg: figTell, alt: q('Sao lấp lánh, hành tinh tròn, vệ tinh lướt.', 'A twinkling star, a round planet, a gliding satellite.'), text: q('Nhấp nháy thường là **sao**. Sáng đều thường là **hành tinh**. Lướt qua trong vài phút là **vệ tinh**.', 'Twinkling is mostly a **star**. Steady is mostly a **planet**. Gliding by in minutes is a **satellite**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây vẽ quỹ đạo tròn và cùng nằm trên một mặt phẳng. Thật ra chúng hơi dẹt và hơi nghiêng với nhau.', 'Orbits here are round and in one plane. Really they are slightly squashed and slightly tilted.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: nó đi thật, hay do ta đang đi?', 'Ask: is it moving, or are we?') },
        keyPoints: [
          { svg: figDaily, alt: q('Trời quay vì Trái Đất tự quay.', 'The sky turns because Earth spins.'), text: q('Mọc ở đông, lặn ở tây.', 'Up in the east, down in the west.') },
          { svg: figPass, alt: q('Đi lùi vì Trái Đất vượt qua.', 'Backward because Earth passes.'), text: q('Hành tinh vẫn bay tới như thường.', 'The planet flies on as usual.') },
          { svg: figInner, alt: q('Sao Kim luôn ở gần Mặt Trời.', 'Venus stays near the Sun.'), text: q('Vì nó chạy vòng bên trong.', 'Its orbit lies inside ours.') }
        ],
        links: [
          { lesson: 'p10-tides', note: q('Bài ấy dùng chỗ đứng của Trăng, Trái Đất, Mặt Trời để giải thích thuỷ triều và nhật thực. Bài này dùng chỗ đứng để giải thích đường đi trên trời.', 'That lesson used positions of the Moon, Earth and Sun for tides and eclipses. This one uses positions to explain paths in the sky.') },
          { lesson: 'p10-circular', note: q('Tốc độ góc cho biết ai quay nhanh hơn. Trái Đất quay được chừng 1° mỗi ngày, sao Hoả chỉ nửa độ.', 'Angular speed tells who goes round faster. Earth covers about 1° a day, Mars just half.') }
        ]
      },
      practice: {
        questions: [
          mc('p10pl-p1', 'find-error',
            q('Một bạn viết: “Sao mọc ở đông, lặn ở tây. Vậy mỗi ngày các sao bay một vòng quanh Trái Đất.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Stars rise in the east and set in the west, so they fly round the Earth once a day.” Where is the slip?'),
            [
              [q('Thật ra các sao mọc ở phía tây', 'Stars really rise in the west'), q('Mặt Trời cũng là sao. Nó mọc ở đâu?', 'The Sun is a star. Where does it rise?')],
              [q('Các sao chỉ bay nửa vòng rồi quay ngược lại chỗ cũ', 'Stars go halfway round, then turn back to the start'), q('Sáng hôm sau con có thấy chúng chạy ngược về không?', 'Do you see them run back in the morning?')],
              [q('Các sao dán chặt lên một mái vòm', 'Stars are glued to a dome'), q('Tàu vũ trụ đã bay xa. Có đụng mái vòm nào không?', 'Spacecraft have gone far. Did any hit a dome?')],
              [q('Trái Đất tự quay nên thấy trời quay ngược', 'Earth spins, so the sky seems to turn'), q('Ngồi trên vòng xoay, con cũng thấy cảnh vật chạy.', 'On a merry-go-round the world seems to run past too.'), true]
            ],
            q('Nếu ngôi sao gần nhất phải bay quanh ta mỗi ngày một vòng thì nó phải nhanh hơn ánh sáng hàng nghìn lần.', 'To circle us daily, even the nearest star would need to fly thousands of times faster than light.'),
            { svg: figP1, alt: q('Trái Đất và ba ngôi sao trên vòng tròn.', 'The Earth and three stars on a circle.') }),
          mc('p10pl-p2', 'what-if',
            q('Nếu sao Hoả đi một vòng quanh Mặt Trời hết đúng bằng thời gian của Trái Đất, con còn thấy nó đi lùi không?', 'What if Mars took exactly as long as Earth to go round the Sun? Would you still see it go backwards?'),
            [
              [q('Có, và lùi còn nhanh hơn bây giờ', 'Yes, and faster than now'), q('Lùi là nhờ bên nào vượt bên nào?', 'Backing up comes from who passing whom?')],
              [q('Có, nhưng chỉ lùi vào ban ngày', 'Yes, but just in the daytime'), q('Ngày hay đêm có đổi đường bay của nó không?', 'Does day or night change its path?')],
              [q('Không, vì chẳng bên nào vượt được bên nào', 'No, as neither would ever pass the other'), q('Hai bên cứ giữ nguyên khoảng cách góc.', 'They would keep the same angle for ever.'), true],
              [q('Không, vì nó sẽ rơi vào Mặt Trời', 'No, as it would fall into the Sun'), q('Đi chậm hay nhanh hơn một chút có làm nó rơi ngay không?', 'Would a small change in speed drop it at once?')]
            ],
            q('Thật ra ở xa hơn thì phải đi chậm hơn: sao Hoả mất gần hai năm mới xong một vòng.', 'In truth, farther out means slower: Mars needs nearly two years for one lap.'),
            { svg: figP2, alt: q('Hai vòng tròn và dấu bằng.', 'Two circles and an equals sign.') }),
          mc('p10pl-p3', 'explain',
            q('Sao thì nhấp nháy, còn hành tinh sáng khá đều. Cả hai đều nhìn qua cùng một lớp không khí. Vì sao khác nhau?', 'Stars twinkle while planets shine fairly steadily. Both are seen through the same air. Why the difference?'),
            [
              [q('Vì hành tinh nóng hơn sao nhiều nên ánh sáng của nó khoẻ hơn hẳn', 'Because planets are hotter, so their light is much stronger'), q('Hành tinh tự sáng hay phản chiếu ánh Mặt Trời?', 'Do planets shine by themselves or reflect the Sun?')],
              [q('Vì hành tinh gần nên là cái đĩa nhỏ, các tia bù cho nhau', 'Because planets are near: tiny discs whose rays even out'), q('Sao xa quá, chỉ còn một điểm, một tia lệch là thấy ngay.', 'A star is so far it is a point: one bent ray shows at once.'), true],
              [q('Vì sao tắt rồi lại bật lên liên tục', 'Because stars switch off and on all the time'), q('Mặt Trời cũng là sao. Nó có chớp tắt không?', 'The Sun is a star. Does it blink?')],
              [q('Vì hành tinh bay ở phía dưới lớp không khí của Trái Đất', 'Because planets fly below the air of the Earth'), q('Nếu vậy máy bay có đụng sao Hoả không?', 'Would planes then bump into Mars?')]
            ],
            q('Người ta đặt kính thiên văn trên núi cao hay ngoài không gian là để bớt lớp không khí rung rinh ấy.', 'Telescopes go on high mountains or into space to escape that wobbling air.'),
            { svg: figP3, alt: q('Một ngôi sao lấp lánh và một chấm tròn.', 'A twinkling star and a round dot.') }),
          {
            id: 'p10pl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi đêm, một ngôi sao mọc sớm hơn đêm trước 4 phút. Sau 30 đêm nó mọc sớm hơn bao nhiêu phút?', 'Each night a star rises 4 minutes earlier than the night before. After 30 nights, how many minutes earlier?'),
            figure: { svg: figP4, alt: q('Ngôi sao và đồng hồ.', 'A star and a clock.') },
            answer: 120, tolerance: 0, unit: q('phút', 'minutes'),
            commonErrors: [
              { value: 34, feedback: q('Con cộng rồi. Đêm nào cũng sớm thêm 4 phút mà?', 'You added. Is it not 4 more minutes each night?') },
              { value: 2, feedback: q('Đó là số giờ. Đề hỏi phút.', 'That is in hours. The question asks for minutes.') }
            ],
            wrongFeedback: q('Đêm nào cũng sớm thêm 4 phút.', 'It is 4 minutes more each night.'),
            hint: q('4 × 30.', '4 × 30.'),
            explain: q('4 × 30 = 120 phút, tức là 2 giờ mỗi tháng. Đủ 12 tháng thì tròn một ngày, chòm sao lại về chỗ cũ.', '4 × 30 = 120 minutes, or 2 hours a month. After 12 months it adds up to a day, and the pattern is back.')
          },
          {
            id: 'p10pl-p5', type: 'order', kind: 'predict',
            prompt: q('Muốn tự mình bắt gặp sao Hoả đi lùi, con làm theo thứ tự nào?', 'To catch Mars going backwards yourself, in what order do you work?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tìm ra sao Hoả trên trời', 'Find Mars in the sky') },
              { text: q('Vẽ các ngôi sao chung quanh nó', 'Draw the stars around it') },
              { text: q('Mỗi tuần chấm chỗ của nó lên hình', 'Mark its place on the drawing weekly') },
              { text: q('Nối các chấm lại, xem nó đi đâu', 'Join the dots and see where it went') }
            ],
            wrongFeedback: q('Muốn chấm thì phải có hình nền trước.', 'You need the background before you can mark on it.'),
            hint: q('Tìm, vẽ, chấm, nối.', 'Find, draw, mark, join.'),
            explain: q('Nhìn một đêm thì không thấy gì lạ. Phải ghi nhiều tuần. Khoa học nhiều khi cần kiên nhẫn hơn cần kính xịn.', 'One night shows nothing odd. It takes weeks of notes. Science often needs patience more than a fine telescope.')
          },
          mc('p10pl-p6', 'compute',
            q('Mỗi ngày Trái Đất đi được chừng 1° quanh Mặt Trời, sao Hoả chừng nửa độ. Hai bên vừa ngang nhau. Bao nhiêu ngày nữa Trái Đất vượt trọn 360° để gặp lại?', 'Each day Earth moves about 1° round the Sun and Mars about half a degree. They have just lined up. In how many days will Earth gain a full 360° and meet it again?'),
            [
              [q('720 ngày', '720 days'), q('Mỗi ngày hơn nửa độ: 360 : 0,5 = 720.', 'Half a degree gained a day: 360 : 0.5 = 720.'), true],
              [q('360 ngày', '360 days'), q('Lúc ấy sao Hoả đã đi được bao xa?', 'How far has Mars moved by then?')],
              [q('180 ngày', '180 days'), q('Con nhân với nửa rồi. Chia cho nửa thì sao?', 'You multiplied by half. What about dividing?')],
              [q('540 ngày', '540 days'), q('Mỗi ngày Trái Đất hơn được bao nhiêu độ?', 'How many degrees does Earth gain daily?')]
            ],
            q('Tính kĩ hơn thì chừng 780 ngày, khoảng 26 tháng. Tàu lên sao Hoả cũng hay phóng theo nhịp này.', 'A finer figure is about 780 days, some 26 months. Spacecraft to Mars are launched to this beat too.'),
            { svg: figP6, alt: q('Hai hành tinh chạy, một nhanh một chậm.', 'Two planets running, one fast, one slow.') })
        ]
      },
      apply: {
        intro: q('Tin đồn trong nhóm chat, chuyến xe khách, và bài thi của chị họ.', 'A rumour in the family chat, a bus ride, and a cousin’s test.'),
        questions: [
          mc('p10pl-a1', 'real-world',
            q('Nhóm chat gia đình có tin: “Đêm nay sao Hoả to bằng Mặt Trăng, nghìn năm có một! Chia sẻ ngay!” Con làm gì?', 'The family chat says: “Tonight Mars will look as big as the Moon, once in a thousand years! Share now!” What do you do?'),
            [
              [q('Không chia sẻ, nhắn lại rằng nhìn từ đây nó luôn chỉ là chấm sáng', 'Do not share, and reply that from here it is always just a dot'), q('Lúc gần nhất nó vẫn xa hơn Mặt Trăng cả trăm lần.', 'At its nearest it is still over a hundred times farther than the Moon.'), true],
              [q('Chia sẻ liền cho cả nhóm kịp thức dậy xem, lỡ tin ấy đúng thì sao', 'Share it at once so that all the family can wake and watch, in case it is true'), q('Nếu sai thì bao nhiêu người mất ngủ?', 'If it is false, how many lose their sleep?')],
              [q('Trốn trong nhà, sợ nó đâm vào Trái Đất', 'Hide indoors in case it hits the Earth'), q('Quỹ đạo của nó có cắt đường ta đi không?', 'Does its orbit cross ours?')],
              [q('Mua ngay cái kính người ta bán kèm bản tin', 'Buy the glasses sold along with the message'), q('Ai có lợi khi tin này lan đi?', 'Who gains when this message spreads?')]
            ],
            q('Tin này xuất hiện lại gần như mỗi mùa hè từ năm 2003. Thấy chữ “chia sẻ ngay” thì con nên dừng lại một chút.', 'This message has come back nearly each summer since 2003. When you see “share now”, pause for a moment.'),
            { svg: figA1, alt: q('Điện thoại có hai hình tròn bằng nhau.', 'A phone showing two equal discs.') }),
          mc('p10pl-a2', 'connect',
            q('Xe khách con ngồi vượt một xe tải chạy cùng chiều. So với hàng cây xa, xe tải như đang chạy lùi. Giống ý nào?', 'Your bus passes a lorry going the same way. Against the far trees the lorry seems to roll backwards. Which idea is that like?'),
            [
              [q('Sao nhấp nháy vì không khí', 'Air makes stars twinkle'), q('Trong chuyện này có gì chớp tắt không?', 'Is anything twinkling here?')],
              [q('Chòm sao đổi theo mùa', 'Patterns change by season'), q('Hàng cây có đổi thành hàng khác không?', 'Do the trees change into others?')],
              [q('Sao Kim quanh quẩn gần Mặt Trời', 'Venus stays near the Sun'), q('Xe tải có cứ bám sát cái gì không?', 'Does the lorry cling to anything?')],
              [q('Trái Đất vượt sao Hoả', 'Earth overtakes Mars'), q('Cây xa đóng vai các ngôi sao.', 'The far trees play the part of the stars.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: xe chạy đường thẳng, còn hành tinh chạy vòng. Vì vậy sao Hoả lùi một đoạn rồi lại tiến.', 'The picture breaks at one point: a road is straight, but planets go in circles. So Mars backs up for a while, then moves on.'),
            { svg: figA2, alt: q('Xe khách vượt xe tải, hàng cây xa.', 'A bus passing a lorry, and far trees.') }),
          {
            id: 'p10pl-a3', type: 'open', kind: 'explain',
            prompt: q('Chị họ than: “Tuần này sao Thuỷ đi lùi nên chị thi rớt là phải rồi.” Con nói gì với chị?', 'Your cousin sighs: “Mercury is in retrograde this week, no wonder I failed my test.” What do you say?'),
            figure: { svg: figA3, alt: q('Một chấm sáng đi lùi và tờ bài thi.', 'A dot moving back and a test paper.') },
            points: [
              q('Nó không lùi thật, chỉ do góc nhìn từ Trái Đất.', 'It does not really go back; it is our point of view.'),
              q('Chuyện này xảy ra vài lần mỗi năm.', 'This happens a few times a year.'),
              q('Điểm thi do ôn bài, do ngủ, do đề, không do hành tinh.', 'Marks depend on study, sleep and the paper, not on planets.')
            ],
            model: q('Con nói chị ơi, sao Thuỷ vẫn bay tới như thường, chỉ là nhìn từ Trái Đất thấy nó lùi. Năm nào cũng có ba, bốn lần như vậy, mà lần nào cũng có người thi đậu. Mình xem lại chỗ nào chưa hiểu, em ngồi học chung với chị. Lần sau ngủ sớm trước hôm thi nha.', 'I would say Mercury is flying on as usual; it just looks backward from here. It happens three or four times a year, and people pass tests each time. Let us look at what was unclear, and I will study with you. And go to bed early before the next one.'),
            explain: q('Muốn thử thì so điểm của cả lớp trong tuần “đi lùi” với các tuần khác. Chỉ nhớ những lần trùng hợp thì rất dễ tự lừa mình.', 'To test it, compare the class’s marks in “backward” weeks with other weeks. Remembering just the matches makes it easy to fool yourself.')
          }
        ],
        mission: q('Từ khoảng 10/1 đến 1/4/2027, con sẽ thấy sao Hoả lùi dần trên trời đêm. Mỗi tuần một lần, cùng người lớn ra sân vẽ chỗ của nó giữa các sao. Đừng khi nào nhìn thẳng vào Mặt Trời.', 'From about 10/1 to 1/4/2027 (day/month), you will see Mars slip backward in the night sky. Once a week, go out with an adult and draw its place among the stars. Never look straight at the Sun.')
      },
      review: {
        cards: [
          { id: 'p10pl-r1', front: q('Vì sao sao mọc đông, lặn tây?', 'Why do stars rise in the east and set in the west?'), back: q('Trái Đất tự quay từ tây sang đông.', 'Earth spins from west to east.') },
          { id: 'p10pl-r2', front: q('Nghịch hành là gì?', 'What is retrograde motion?'), back: q('Hành tinh như đi lùi trên nền sao một thời gian.', 'A planet seeming to back up among the stars for a while.') },
          { id: 'p10pl-r3', front: q('Vì sao sao Hoả như đi lùi?', 'Why does Mars seem to go backward?'), back: q('Trái Đất chạy vòng trong, nhanh hơn, đang vượt qua nó.', 'Earth, faster on the inner lane, is passing it.') },
          { id: 'p10pl-r4', front: q('Vì sao nửa đêm không thấy sao Kim?', 'Why is Venus not seen at midnight?'), back: q('Nó chạy vòng trong, luôn gần Mặt Trời.', 'Its orbit is inside ours, so it stays near the Sun.') },
          { id: 'p10pl-r5', front: q('Vì sao chòm sao đổi theo mùa?', 'Why do constellations change with the seasons?'), back: q('Trái Đất đi quanh Mặt Trời, ban đêm nhìn ra phía khác.', 'Earth goes round the Sun, so night faces a new way.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
