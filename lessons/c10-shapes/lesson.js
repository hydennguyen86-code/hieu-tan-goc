/* Lesson: c10-shapes — Hình dạng phân tử, VSEPR, lai hoá (Chuyên đề Hoá học 10). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-shapes/shape-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LP = '#ddd6fe';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function el(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + BL + '"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function mol(x, y, ends, mid, end, r) { return ends.map(function (p) { return path('M' + x + ',' + y + ' L' + (x + p[0]) + ',' + (y + p[1]), INK, 5); }).join('') + ends.map(function (p) { return ball(x + p[0], y + p[1], r || 9, end); }).join('') + ball(x, y, 13, mid); }
  var LINE = [[-30, 0], [30, 0]], TRI = [[0, -28], [-26, 18], [26, 18]], TET = [[0, -30], [-30, 12], [-6, 28], [28, 16]], BENT = [[-24, 24], [24, 24]], PYR = [[-28, 16], [0, 28], [28, 16]];
  function lobe(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="12" ry="9" fill="' + LP + '" stroke="#7c3aed" stroke-width="3"/>' + el(x - 4, y) + el(x + 4, y); }
  function balloon(x, y, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="13" ry="16" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(balloon(64, 50, '#f87171') + path('M64,66 V96', INK, 3) + balloon(98, 50, '#fde047') + path('M98,66 V96', INK, 3) + balloon(132, 50, '#4ade80') + path('M132,66 V96', INK, 3) + balloon(166, 50, '#60a5fa') + path('M166,66 V96', INK, 3) + sep(196) + path('M214,64 Q230,40 246,64 Q230,88 214,64 M238,56 L258,44 M238,72 L258,84', INK, 4) + sep(276) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figLewis = centred(ball(66, 64, 14, '#fca5a5') + path('M81,64 H105', INK, 5) + ball(120, 64, 14, '#fff') + sep(148) + ball(182, 64, 14, '#fca5a5') + el(176, 42) + el(188, 42), 76);
  var figPush = centred(mol(86, 64, LINE, '#cbd5e1', '#fde68a') + sep(138) + mol(182, 66, TRI, '#cbd5e1', '#fde68a') + sep(226) + mol(272, 64, TET, '#cbd5e1', '#fde68a'), 22);
  var figAngle = centred(big(68, 78, '180°', INK, 28) + sep(118) + big(162, 78, '120°', INK, 28) + sep(206) + big(262, 78, '≈110°', INK, 28), 32);

  /* learning part 2 */
  var figWater = centred(mol(84, 60, BENT, '#fca5a5', '#fff') + lobe(68, 34) + lobe(100, 34) + sep(132) + path('M154,44 L176,86 L198,44', INK, 7), 75);
  var figAmmo = centred(mol(84, 62, PYR, '#93c5fd', '#fff') + lobe(84, 36) + sep(132) + '<path d="M150,94 L176,38 L202,94 Z" fill="#bfdbfe" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>', 75);
  var figHybrid = centred(ball(62, 64, 14, '#fde68a') + '<path d="M98,62 Q82,42 98,32 Q114,42 98,62 Q114,86 98,96 Q82,86 98,62 Z" fill="#a5f3fc" stroke="' + INK + '" stroke-width="3"/>' + sep(124) + arr(136, 160, 64, INK) + sep(172) + '<path d="M212,66 Q198,46 212,32 Q226,46 212,66 Q190,68 184,84 Q202,92 212,66 Q222,92 240,84 Q234,68 212,66 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>', 56);

  /* where you meet it */
  var figSmell = centred(mol(82, 64, TET, '#cbd5e1', '#86efac') + sep(126) + path('M168,34 Q160,58 148,74 Q146,88 164,88 H182', INK, 5) + path('M190,86 Q198,78 206,86 M190,72 Q198,64 206,72', GN, 4), 75);
  var figDrug = card('<ellipse cx="72" cy="64" rx="24" ry="14" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M72,51 V77', INK, 3) + sep(110) + rect(126, 38, 62, 44, '#1e293b', 4) + mol(157, 62, [[-14, 8], [14, 8], [0, -14]], '#cbd5e1', '#fde68a', 4) + path('M157,84 V96 M140,98 H174', INK, 4) + sep(204) + tick(236, 62), 126);

  /* questions */
  var figC1 = card(path('M60,58 H124 M60,70 H124', INK, 4) + ball(54, 64, 13, '#fca5a5') + ball(92, 64, 13, '#cbd5e1') + ball(130, 64, 13, '#fca5a5') + sep(158) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(mol(82, 62, TET, '#cbd5e1', '#fff') + sep(124) + mol(168, 62, PYR, '#93c5fd', '#fff') + lobe(168, 36) + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(mol(82, 66, TRI, '#93c5fd', '#fff') + sep(124) + mol(166, 66, TRI, '#fdba74', '#bbf7d0') + sep(208) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(mol(86, 64, LINE, '#fca5a5', '#fff') + sep(136) + rect(154, 60, 18, 18, '#fff') + rect(176, 72, 18, 18, '#fff') + rect(172, 44, 18, 18, '#fff') + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(mol(82, 62, TET, '#cbd5e1', '#bbf7d0') + sep(126) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(ball(66, 64, 14, '#cbd5e1') + sep(94) + ball(116, 46, 12, '#bbf7d0') + ball(146, 46, 12, '#bbf7d0') + ball(116, 82, 12, '#bbf7d0') + ball(146, 82, 12, '#bbf7d0') + sep(174) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(66, 64, 14, '#bbf7d0') + sep(94) + [114, 142, 170].map(function (x) { return ball(x, 64, 12, '#fca5a5'); }).join('') + sep(196) + el(222, 64) + sep(248) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(rect(46, 38, 78, 56, '#e2e8f0', 5) + rect(54, 46, 48, 40, '#334155', 3) + path('M112,52 V60 M112,70 V78', INK, 5) + sep(142) + '<path d="M160,64 H214 Q210,94 187,94 Q164,94 160,64 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M166,60 Q187,42 208,60', INK, 4) + sep(232) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(rect(48, 28, 76, 74, '#fff', 3) + [[62, 42], [110, 42], [62, 88], [110, 88]].map(function (p) { return ball(p[0], p[1], 8, '#fcd9b6'); }).join('') + sep(142) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M66,28 H82 V42 Q92,48 92,60 V102 H56 V60 Q56,48 66,42 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(112) + '<path d="M160,36 L184,50 V78 L160,92 L136,78 V50 Z" fill="none" stroke="' + BL + '" stroke-width="5" stroke-linejoin="round"/>' + sep(208) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(mol(86, 64, TET, '#cbd5e1', '#fde68a') + sep(130) + mol(172, 58, BENT, '#fca5a5', '#fff') + lobe(156, 32) + lobe(188, 32) + sep(216) + tick(248, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-shapes',
    version: 1,
    minutes: 45,
    summary: q('Các nhóm electron quanh nguyên tử giữa đẩy nhau và xoè ra xa nhất. Cặp riêng cũng chiếm chỗ nên nước gấp khúc, ammonia hình chóp.', 'Electron groups around the middle atom repel and spread as far as they can. Lone pairs take room too, so water is bent.'),
    terms: [q('công thức Lewis', 'Lewis structure'), q('mô hình VSEPR', 'VSEPR model'), q('cặp electron riêng', 'lone pair'), q('lai hoá orbital', 'orbital hybridisation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Hải - Dạy Hóa Online', verified: '2026-12-27', title: q('Chuyên đề Hoá 10: Lewis, VSEPR và lai hoá', 'Grade 10 special topic: Lewis, VSEPR, hybridisation (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ov_HeZXXC0I' },
      { kind: 'video', lang: 'en', source: 'Chemistry in a Nutshell', verified: '2026-12-27', title: q('Học VSEPR bằng bóng bay (tiếng Anh)', 'VSEPR and molecular geometry with balloons'), url: 'https://www.youtube.com/watch?v=_gAj69KFgu8' }
    ],
    steps: {
      hook: {
        scenario: q('Con thổi bốn quả bóng bay bằng nhau rồi buộc chung vào một nút. Thả tay ra, chẳng ai sắp xếp, vậy mà lần nào chúng cũng ra đúng một hình.', 'You blow up four equal balloons and tie them at one knot. Let go. Nobody arranges them, yet they take the same shape each time.'),
        prompt: q('Bốn quả bóng nằm thế nào?', 'How do the four balloons sit?'),
        figure: { svg: figHook, alt: q('Bốn quả bóng bay và một nút buộc.', 'Four balloons and a knot.') },
        options: [
          { text: q('Nằm phẳng như hình dấu cộng', 'Flat, like a plus sign') },
          { text: q('Chĩa ra bốn góc trong không gian', 'Pointing to four corners in space') },
          { text: q('Chụm lại thành một bó', 'Bunched together') }
        ],
        answer: 2,
        reveal: q('Quả nào cũng đẩy quả bên cạnh để giành chỗ. Nằm phẳng kiểu dấu cộng thì chúng chỉ cách nhau 90°. Xoè cả lên trên, xuống dưới thì cách nhau tới gần 110°, rộng rãi hơn. Electron cũng đẩy nhau y như vậy, nên phân tử methane có đúng hình của chùm bóng này.', 'Each balloon shoves its neighbours for room. Flat, like a plus sign, they are just 90° apart. Spreading up and down too gives nearly 110°, which is roomier. Electrons shove each other the same way, so methane has exactly the shape of this bunch.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-shapes/shape-lab',
        tasks: [
          { id: 'c10sh-t1', auto: true, text: q('Mở Xoè ra hình gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How they spread. Get 4 cases right on the first guess.') },
          { id: 'c10sh-t2', auto: true, text: q('Mở Nhìn thấy hình gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What shape shows. Get 4 cases right on the first guess.') },
          { id: 'c10sh-t3', auto: false, text: q('Thử thật: buộc hai, ba, rồi bốn quả bóng vào một nút và xem hình. Bóng vỡ thì nhặt hết mảnh, xa tầm tay em nhỏ. Làm xong thì đánh dấu.', 'Try it: tie two, three, then four balloons at one knot and look. Pick up all bits of any that burst and keep them from small children. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Electron giành chỗ', 'Electrons want room'), items: [
              { svg: figLewis, alt: q('Một gạch nối, hai chấm trên nguyên tử.', 'One line, and two dots on an atom.'), text: q('**Công thức Lewis**: một **gạch** là một cặp electron **dùng chung**, **hai chấm** là một **cặp riêng**.', '**Lewis structure**: a **line** is a **shared pair**, **two dots** are a **lone pair**.') },
              { svg: figPush, alt: q('Hai, ba, bốn nhóm xoè ra.', 'Two, three and four groups spreading.'), text: q('**Mô hình VSEPR**: các nhóm electron **đẩy nhau**, nên xoè ra **xa nhất** có thể.', '**VSEPR model**: electron groups **repel**, so they spread **as far apart** as they can.') },
              { svg: figAngle, alt: q('Ba số đo góc.', 'Three angles.'), text: q('Hai nhóm: **thẳng**, 180°. Ba nhóm: **tam giác phẳng**, 120°. Bốn nhóm: **tứ diện**, 109,5°.', 'Two groups: **straight**, 180°. Three: **flat triangle**, 120°. Four: **tetrahedron**, 109.5°.') }
          ] },
          { type: 'check', question: mc('c10sh-c1', 'explain',
            q('CO₂ có hai liên kết đôi, tức là bốn cặp electron chung quanh carbon. Vậy mà nó thẳng, không xoè tứ diện. Vì sao?', 'CO₂ has two double bonds, so four shared pairs around carbon. Yet it is straight, not a tetrahedron. Why?'),
            [
              [q('Oxygen nặng quá nên hai đầu kéo cho phân tử phải thẳng ra', 'Oxygen is so heavy that it pulls the molecule straight'), q('Treo vật nặng ở hai đầu thì gậy thẳng hay cong?', 'Do heavy ends straighten a rod, or bend it?')],
              [q('Hai cặp trong một liên kết đôi phải cùng về một phía', 'Both pairs of a double bond must point the same way'), q('Vậy chỉ có hai phía để xoè ra.', 'So there are just two directions to spread.'), true],
              [q('Carbon quá nhỏ để giữ bốn cặp electron', 'Carbon is too small to hold four pairs'), q('Trong methane, carbon giữ mấy cặp?', 'How many pairs does carbon hold in methane?')],
              [q('Các cặp electron ở đây không đẩy nhau', 'The pairs here do not repel each other'), q('Electron nào cũng mang điện gì?', 'What charge does each electron carry?')]
            ],
            q('Vì vậy khi đoán hình, liên kết đôi hay ba đều chỉ tính là một nhóm.', 'So when you predict a shape, a double or triple bond counts as just one group.'),
            { svg: figC1, alt: q('Phân tử thẳng có hai liên kết đôi.', 'A straight molecule with two double bonds.') }) },
          { type: 'chain', title: q('Cặp riêng cũng chiếm chỗ', 'Lone pairs take room'), items: [
              { svg: figWater, alt: q('Phân tử nước có hai cặp riêng, chữ V.', 'Water with two lone pairs, a V.'), text: q('**Nước**: hai liên kết và **hai cặp riêng**. Chỉ nhìn nguyên tử thì thấy hình **gấp khúc**.', '**Water**: two bonds and **two lone pairs**. Looking at atoms alone, it is **bent**.') },
              { svg: figAmmo, alt: q('Ammonia có một cặp riêng, hình chóp.', 'Ammonia with one lone pair, a pyramid.'), text: q('**Ammonia**: ba liên kết và **một cặp riêng** ở đỉnh, nên có hình **chóp**.', '**Ammonia**: three bonds and **one lone pair** on top, so it is a **pyramid**.') },
              { svg: figHybrid, alt: q('Orbital tròn và số tám trộn thành ba thuỳ.', 'A round and a figure-eight orbital blend.'), text: q('**Lai hoá**: orbital s và p **trộn lại** thành những orbital giống nhau. Hai nhóm: **sp**, ba: **sp²**, bốn: **sp³**.', '**Hybridisation**: s and p orbitals **blend** into equal ones. Two groups: **sp**, three: **sp²**, four: **sp³**.') }
          ] },
          { type: 'check', question: mc('c10sh-c2', 'predict',
            q('Góc trong CH₄ là 109,5°. NH₃ có một cặp riêng, góc hẹp lại còn 107°. H₂O có hai cặp riêng thì góc chừng bao nhiêu?', 'The angle in CH₄ is 109.5°. NH₃ has one lone pair and the angle shrinks to 107°. H₂O has two. What is its angle, roughly?'),
            [
              [q('Rộng ra, chừng 120°', 'Wider, about 120°'), q('Thêm một cặp riêng thì góc vừa rồi rộng ra hay hẹp lại?', 'When one lone pair came, did the angle grow or shrink?')],
              [q('Vẫn y như cũ, 107°', 'Just the same, 107°'), q('Thêm một thứ chen chỗ mà không đổi gì sao?', 'Something new pushes in, and nothing changes?')],
              [q('Hẹp hơn nữa, chừng 104°', 'Narrower still, about 104°'), q('Hai cặp riêng cùng ép hai liên kết lại.', 'Two lone pairs squeeze the bonds together.'), true],
              [q('Duỗi thẳng ra, 180°', 'Straightened out, 180°'), q('Hai cặp riêng ấy đứng ở đâu nếu thẳng?', 'Where would the lone pairs go if it were straight?')]
            ],
            q('Cặp riêng chỉ bị một hạt nhân giữ nên phình to hơn, đẩy mạnh hơn cặp dùng chung.', 'A lone pair is held by just one nucleus, so it bulges more and pushes harder than a shared pair.'),
            { svg: figC2, alt: q('Methane, ammonia có cặp riêng.', 'Methane, and ammonia with a lone pair.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figSmell, alt: q('Một phân tử và cái mũi.', 'A molecule and a nose.'), text: q('**Mùi**: mũi nhận ra **hình** của phân tử. Hai chất chỉ **ngược nhau như hai bàn tay** có khi khác mùi.', '**Smell**: the nose reads a molecule’s **shape**. Two that differ like **left and right hands** may smell different.') },
              { svg: figDrug, alt: q('Viên thuốc và phân tử trên màn hình.', 'A pill and a molecule on a screen.'), text: q('**Làm thuốc**: người ta **dựng hình** phân tử trên máy tính, chọn cái **vừa khít** rồi mới pha.', '**Making medicine**: chemists **model shapes** on a computer and pick one that **fits** before mixing.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây vẽ phân tử đứng yên trên giấy phẳng. Thật ra chúng có ba chiều và rung không nghỉ.', 'Molecules are drawn still, on flat paper. Really they have three dimensions and never stop shaking.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nhóm nào cũng đẩy nhau; cặp riêng cũng chiếm chỗ.', 'All groups repel; lone pairs take room.') },
        keyPoints: [
          { svg: figPush, alt: q('Các nhóm xoè ra xa nhất.', 'Groups spread as far as they can.'), text: q('Thẳng, tam giác phẳng, tứ diện.', 'Line, flat triangle, tetrahedron.') },
          { svg: figWater, alt: q('Nước gấp khúc vì có cặp riêng.', 'Lone pairs bend water.'), text: q('Hai cặp riêng chiếm hai góc.', 'They take two of the corners.') },
          { svg: figLewis, alt: q('Vẽ Lewis trước, đoán hình sau.', 'Lewis first, shape second.'), text: q('Phải thấy được cặp riêng.', 'You need to see the lone pairs.') }
        ],
        links: [
          { lesson: 'c10-bonding', note: q('Bài ấy nói vì sao nguyên tử nối nhau. Bài này nói chúng đứng ở phía nào khi đã nối.', 'That lesson said why atoms join. This one says where they stand once joined.') },
          { lesson: 'c10-intermolecular', note: q('Nhờ gấp khúc mà nước có đầu âm, đầu dương, rồi mới nối được với nhau bằng liên kết hydrogen.', 'Being bent gives water its plus and minus ends, and so its hydrogen bonds.') }
        ]
      },
      practice: {
        questions: [
          mc('c10sh-p1', 'find-error',
            q('Một bạn viết: “N trong NH₃ giữ ba nguyên tử, B trong BF₃ cũng vậy. Thế thì cả hai đều phẳng.” Bạn ấy quên gì?', 'A classmate writes: “N in NH₃ holds three atoms and so does B in BF₃, so both are flat.” What was forgotten?'),
            [
              [q('H nhẹ hơn F nên hình bay lên', 'H is lighter than F, so it floats up'), q('Nguyên tử nhẹ có tự bay lên khỏi phân tử không?', 'Do light atoms float off a molecule?')],
              [q('NH₃ là chất khí nên không có hình', 'NH₃ is a gas, so it has no shape'), q('Khí thì từng phân tử có hình không?', 'Do molecules in a gas lose their shape?')],
              [q('B thật ra giữ bốn nguyên tử fluorine', 'B really holds four fluorine atoms'), q('Số 3 nhỏ dưới chữ F nghĩa là gì?', 'What does the small 3 under F mean?')],
              [q('N còn một cặp electron riêng chen vào', 'N has a lone pair that pushes in too'), q('B thì không có, nên BF₃ mới phẳng.', 'B has none, which is why BF₃ is flat.'), true]
            ],
            q('Đếm nguyên tử thôi chưa đủ. Phải vẽ công thức Lewis để thấy cả những cặp electron không nối với ai.', 'Counting atoms is not enough. Draw the Lewis structure to see the pairs that join nobody.'),
            { svg: figP1, alt: q('Hai phân tử vẽ phẳng giống nhau.', 'Two molecules drawn flat and alike.') }),
          mc('c10sh-p2', 'what-if',
            q('Nếu phân tử nước thẳng như CO₂ thay vì gấp khúc, thả muối ăn vào nước sẽ ra sao?', 'What if water were straight like CO₂ instead of bent? You drop in table salt.'),
            [
              [q('Muối tan nhanh hơn vì nước trơn hơn', 'Salt dissolves faster in slippery water'), q('Cái gì kéo ion ra khỏi hạt muối?', 'What pulls ions off the grain?')],
              [q('Muối biến thành đường và ngọt', 'Salt turns into sugar and tastes sweet'), q('Na và Cl có thành C, H, O được không?', 'Can Na and Cl become C, H and O?')],
              [q('Muối gần như chẳng tan được nữa', 'Salt would hardly dissolve at all'), q('Hai lực kéo ngược nhau triệt tiêu, nước hết đầu âm, đầu dương.', 'The pulls cancel, so water loses its plus and minus ends.'), true],
              [q('Muối làm nước đông cứng ngay', 'Salt freezes the water at once'), q('Rắc muối lên đá thì đá tan hay đông thêm?', 'Does salt on ice melt it or freeze it more?')]
            ],
            q('Không có nước gấp khúc thì không có biển mặn, không có máu, không có con. Nước thẳng còn sôi ở nhiệt độ rất thấp.', 'Without bent water there is no salty sea, no blood, no you. Straight water would also boil at a very low temperature.'),
            { svg: figP2, alt: q('Phân tử nước vẽ thẳng và các hạt muối.', 'Water drawn straight, and grains of salt.') }),
          mc('c10sh-p3', 'explain',
            q('Trong CCl₄, chlorine nào cũng kéo electron về mình. Vậy mà cả phân tử không có đầu âm, đầu dương. Vì sao?', 'In CCl₄ each chlorine pulls electrons its way. Yet the molecule has no plus end or minus end. Why?'),
            [
              [q('Chlorine kéo được một lúc thì mệt nên thôi không kéo nữa', 'The chlorines get tired after a while and stop their pulling'), q('Nguyên tử có biết mệt không?', 'Do atoms get tired?')],
              [q('Bốn lực kéo đều nhau ra bốn phía nên triệt tiêu', 'Four equal pulls in four directions cancel out'), q('Giống kéo co bốn đội mạnh bằng nhau.', 'Like a four-way tug of war between equals.'), true],
              [q('Carbon kéo lại mạnh hơn cả bốn chlorine gộp chung', 'Carbon pulls back harder than all four chlorines put together'), q('Carbon với chlorine, ai hút electron mạnh hơn?', 'Carbon or chlorine: which pulls harder?')],
              [q('Các electron của chlorine đã bay hết ra ngoài không khí', 'The electrons of chlorine have all flown off into the air'), q('Mất hết electron thì còn là phân tử trung hoà không?', 'Would it still be neutral with no electrons?')]
            ],
            q('Vì vậy CCl₄ không tan trong nước mà lại hoà được dầu mỡ. Ngày xưa người ta giặt khô bằng nó, nay cấm vì hại gan.', 'So CCl₄ will not mix with water but dissolves grease. It was once used for dry cleaning, and dropped because it harms the liver.'),
            { svg: figP3, alt: q('Phân tử tứ diện có bốn quả cầu xanh.', 'A tetrahedral molecule with four green balls.') }),
          {
            id: 'c10sh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Vẽ công thức Lewis của CCl₄. Lớp ngoài của C có 4 electron, của mỗi Cl có 7. Tổng cộng phải đặt bao nhiêu electron?', 'Draw the Lewis structure of CCl₄. The outer shell of C has 4 electrons and that of each Cl has 7. How many go in altogether?'),
            figure: { svg: figP4, alt: q('Một C và các nguyên tử Cl.', 'One C and the Cl atoms.') },
            answer: 32, tolerance: 0, unit: q('electron', 'electrons'),
            commonErrors: [
              { value: 11, feedback: q('Con mới tính một Cl thôi. Có mấy Cl?', 'You counted one Cl. How many are there?') },
              { value: 28, feedback: q('Đó là phần của Cl. Còn ai chưa góp?', 'That is what the Cl atoms bring. Who has not given yet?') }
            ],
            wrongFeedback: q('Bốn Cl góp bao nhiêu?', 'How many do four Cl atoms bring?'),
            hint: q('4 + 4 × 7.', '4 + 4 × 7.'),
            explain: q('4 + 4 × 7 = 32. Tám electron nằm trong bốn liên kết, số còn lại là các cặp riêng của Cl.', '4 + 4 × 7 = 32. Eight sit in the four bonds; the rest are lone pairs on Cl.')
          },
          {
            id: 'c10sh-p5', type: 'order', kind: 'predict',
            prompt: q('Muốn đoán hình một phân tử, con đi theo các bước nào?', 'What steps lead you to the shape of a molecule?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cộng electron lớp ngoài', 'Add up the outer electrons') },
              { text: q('Vẽ công thức Lewis', 'Draw the Lewis structure') },
              { text: q('Đếm nhóm quanh nguyên tử giữa', 'Count groups around the middle') },
              { text: q('Cho các nhóm xoè xa nhau', 'Spread the groups apart') }
            ],
            wrongFeedback: q('Vẽ được thì phải biết có mấy electron đã.', 'To draw it, you first need the number of electrons.'),
            hint: q('Cộng, vẽ, đếm, xoè.', 'Add, draw, count, spread.'),
            explain: q('Xong bốn bước mới gọi tên hình, và tên chỉ kể chỗ có nguyên tử.', 'After these four you name the shape, and the name counts places with atoms.')
          },
          mc('c10sh-p6', 'compute',
            q('Đầu que diêm có ion ClO₃⁻. Cl góp 7 electron, mỗi O góp 6, và ion còn dư thêm 1. Tổng cộng bao nhiêu electron?', 'Match heads hold the ion ClO₃⁻. Cl brings 7 electrons, each O brings 6, and the ion has 1 extra. How many in all?'),
            [
              [q('26', '26'), q('7 + 3 × 6 + 1 = 26.', '7 + 3 × 6 + 1 = 26.'), true],
              [q('25', '25'), q('Con để quên phần dư của ion rồi?', 'Did you leave out the extra one?')],
              [q('24', '24'), q('Ion âm là thừa hay thiếu electron?', 'Is a minus ion long or short of electrons?')],
              [q('14', '14'), q('Có mấy nguyên tử O?', 'How many O atoms are there?')]
            ],
            q('Chlorine nối với ba oxygen rồi vẫn còn một cặp riêng. Vậy ion này có hình chóp, giống ammonia.', 'Chlorine joins three oxygens and still keeps one lone pair. So this ion is a pyramid, like ammonia.'),
            { svg: figP6, alt: q('Một Cl, ba O, một electron thêm.', 'One Cl, three O, one extra electron.') })
        ]
      },
      apply: {
        intro: q('Bát cơm trong lò vi sóng, bốn bạn giận nhau, và chai nước của dì.', 'Rice in the microwave, four cross friends, and Auntie’s water.'),
        questions: [
          mc('c10sh-a1', 'real-world',
            q('Mẹ hâm bát cơm nguội khô trong lò vi sóng. Cơm lâu nóng, chỗ nóng chỗ lạnh. Con mách mẹ cách nào?', 'Mum reheats dry leftover rice in the microwave. It warms slowly and unevenly. What do you suggest?'),
            [
              [q('Rưới chút nước, đậy hé nắp, giữa chừng lấy ra trộn đều', 'Sprinkle on water, cover loosely, and stir it halfway through'), q('Nước có đầu âm, đầu dương nên lắc theo sóng và nóng lên.', 'Water has plus and minus ends, so it swings with the waves and heats.'), true],
              [q('Rưới thật nhiều dầu ăn, vì dầu bắt sóng tốt hơn cả nước', 'Pour on plenty of oil, since oil catches the waves better than water'), q('Phân tử dầu có đầu âm, đầu dương rõ không?', 'Do oil molecules have clear plus and minus ends?')],
              [q('Bọc kín bát cơm bằng giấy bạc cho hơi nóng khỏi thoát ra', 'Wrap the bowl tightly in foil so that no heat can get out'), q('Kim loại trong lò vi sóng thì sao?', 'What does metal do in a microwave?')],
              [q('Để cơm khô như vậy, tăng gấp ba thời gian là được', 'Leave it dry and simply triple the time'), q('Lâu gấp ba thì chỗ đang nóng sẽ ra sao?', 'What happens to the hot spots in triple the time?')]
            ],
            q('Cơm nguội cất tủ lạnh sớm, hâm lại phải nóng bốc hơi khắp bát. Đừng cho giấy bạc, thìa inox hay hộp đậy kín vào lò.', 'Chill leftover rice soon and reheat until all of it steams. No foil, metal spoons or sealed boxes in the oven.'),
            { svg: figA1, alt: q('Lò vi sóng và bát cơm.', 'A microwave oven and a bowl of rice.') }),
          mc('c10sh-a2', 'connect',
            q('Bốn bạn đang giận nhau phải ngồi chung một phòng. Chẳng ai bảo mà mỗi bạn chọn một góc. Giống ý nào?', 'Four friends who have quarrelled must share a room. Nobody tells them, yet each takes a corner. Which idea is that like?'),
            [
              [q('Tên hình chỉ kể nguyên tử', 'The name counts atoms alone'), q('Có bạn nào bị bỏ sót khi gọi tên không?', 'Is any friend left out of the name?')],
              [q('Orbital trộn lẫn vào nhau', 'Orbitals blend into one another'), q('Các bạn có hoà vào nhau không?', 'Do the friends blend together?')],
              [q('Lực kéo đều thì triệt tiêu', 'Equal pulls cancel out'), q('Có ai đang kéo ai không?', 'Is anyone pulling anyone?')],
              [q('Đẩy nhau nên ra thật xa', 'They repel and move far apart'), q('Các cặp electron cũng tìm chỗ như vậy.', 'Electron pairs find their places the same way.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: các bạn đứng trên sàn phẳng, còn electron dùng được cả phía trên lẫn phía dưới.', 'The picture breaks at one point: friends stand on a flat floor, while electrons can use above and below too.'),
            { svg: figA2, alt: q('Căn phòng có bốn bạn ở bốn góc.', 'A room with four friends in its corners.') }),
          {
            id: 'c10sh-a3', type: 'open', kind: 'explain',
            prompt: q('Quảng cáo: “Nước lục giác, phân tử xếp hình sáu cạnh, uống vào trẻ lâu.” Mỗi chai rất đắt. Dì hỏi con có nên mua không?', 'An advert: “Hexagonal water, molecules set in six-sided rings, keeps you young.” Each bottle is dear. Your aunt asks: buy it?'),
            figure: { svg: figA3, alt: q('Chai nước và hình sáu cạnh.', 'A bottle of water and a hexagon.') },
            points: [
              q('Phân tử nước nào cũng gấp khúc như nhau.', 'All water molecules are bent the same way.'),
              q('Nước lỏng nối rồi đứt liên tục, không giữ được khung.', 'In liquid water links form and break nonstop, so no frame lasts.'),
              q('Chỉ nước đá mới có khung sáu cạnh.', 'Only ice keeps a six-sided frame.')
            ],
            model: q('Con nói dì ơi, phân tử nước ở đâu cũng gấp khúc y như nhau. Ở thể lỏng, chúng nối rồi đứt liên tục, không giữ hình được. Khung sáu cạnh chỉ có trong nước đá, mà đá ngậm vào miệng cũng tan. Dì uống nước sạch là đủ, để tiền mua rau quả.', 'I would say water molecules are bent the same way all over the world. In liquid they link and let go nonstop, so no shape lasts. Six-sided frames exist in ice, and ice melts in your mouth. Clean water is enough, Auntie. Spend the money on fruit.'),
            explain: q('Nghe quảng cáo dùng từ khoa học, con hỏi hai câu: đo bằng cách nào, và ai đã thử trên người?', 'When an advert uses science words, ask two things: how was it measured, and who tested it on people?')
          }
        ],
        mission: q('Nặn đất hai màu và que tăm, làm hình phân tử nước, ammonia và methane. Đố người nhà đoán tên.', 'With two colours of clay and toothpicks, build water, ammonia and methane. Can your family name them?')
      },
      review: {
        cards: [
          { id: 'c10sh-r1', front: q('Vì sao các nhóm electron xoè ra?', 'Why do electron groups spread out?'), back: q('Vì chúng cùng điện âm nên đẩy nhau.', 'They are all negative, so they repel.') },
          { id: 'c10sh-r2', front: q('Bốn nhóm electron xoè thành hình gì?', 'What shape do four groups make?'), back: q('Tứ diện, góc 109,5°.', 'A tetrahedron, 109.5°.') },
          { id: 'c10sh-r3', front: q('Vì sao nước gấp khúc?', 'Why is water bent?'), back: q('Vì oxygen còn hai cặp riêng chiếm chỗ.', 'Oxygen has two lone pairs taking room.') },
          { id: 'c10sh-r4', front: q('Liên kết đôi tính là mấy nhóm?', 'How many groups is a double bond?'), back: q('Một nhóm.', 'One.') },
          { id: 'c10sh-r5', front: q('Lai hoá sp³ ứng với mấy nhóm?', 'How many groups go with sp³?'), back: q('Bốn nhóm.', 'Four.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
