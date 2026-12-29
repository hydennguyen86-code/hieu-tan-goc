/* Lesson: c12-karat — Tuổi vàng: vàng ròng mềm, hợp kim cứng hơn, số K, vàng trắng, dị ứng nickel, thử khối lượng riêng (Hoá 12, kim loại và hợp kim, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-karat/ring-lab'].model, D = M.draw;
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
  var GD = '#fbbf24', CU = '#c2410c', SV = '#cbd5e1';
  function ring(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="12"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="6"/>'; }
  function row(x, y, n, f) { var s = '', i; for (i = 0; i < n; i += 1) { s += ball(x + i * 16, y, 7, f(i)); } return s; }
  function gold() { return GD; }
  function ar(x, y, w, c) { var s = w < 0 ? -1 : 1; return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 7 * s) + ',' + (y - 6) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 7 * s) + ',' + (y + 6), c, 4); }
  var figHook = q2('<ellipse cx="76" cy="64" rx="15" ry="26" fill="none" stroke="' + INK + '" stroke-width="12"/><ellipse cx="76" cy="64" rx="15" ry="26" fill="none" stroke="' + GD + '" stroke-width="6"/>' + ring(126, 64, 20, '#f59e0b'));

  /* learning part 1 */
  var figSlip = mid(row(62, 42, 5, gold) + row(70, 72, 5, gold) + ar(84, 24, 36, RD));
  var figJam = mid(row(64, 40, 5, gold) + row(64, 88, 5, gold) + ball(68, 66, 7, GD) + ball(83, 60, 5, CU) + ball(98, 66, 7, GD) + ball(113, 61, 5, CU) + ball(128, 66, 7, GD));
  var figShare = mid('<circle cx="104" cy="62" r="38" fill="' + GD + '" stroke="' + INK + '" stroke-width="4"/><path d="M104,62 V24 Q142,24 142,62 Z" fill="' + SV + '" stroke="' + INK + '" stroke-width="4"/>');

  /* learning part 2 */
  var figHue = mid(ring(74, 62, 15, '#fb923c') + ring(130, 62, 15, '#e2e8f0'));
  var figCalm = mid(ring(76, 62, 17, GD) + path('M108,34 Q118,28 128,34 M108,62 H146 M138,56 L147,62 L138,68', BL, 4) + rect(108, 78, 36, 14, '#78350f', 3));
  var figCoat = mid('<path d="M62,86 Q62,30 104,30 Q146,30 146,86 H126 Q126,52 104,52 Q82,52 82,86 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="4"/>' + path('M70,64 Q76,38 104,38 Q124,38 132,50', WH, 5));

  /* learning part 3 */
  var figStamp = mid(rect(58, 44, 92, 36, GD, 6) + S.t(104, 70, '750', '750', { size: 24, weight: 800, fill: INK }));
  var figHeavy = mid(rect(60, 52, 24, 24, GD, 2) + rect(112, 34, 38, 38, DG, 2) + path('M56,82 H152 M104,82 V98 M92,99 H116', INK, 4));

  /* questions */
  var figC1 = q2(rect(58, 48, 48, 28, GD, 3) + rect(122, 54, 22, 22, SV, 3) + path('M114,56 V72 M106,64 H122', INK, 3));
  var figC2 = q2('<path d="M92,24 Q124,20 126,50 Q126,72 110,78 Q104,96 90,92 Q80,86 84,60 Q80,30 92,24 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + ball(98, 82, 6, SV) + path('M112,88 L120,94 M114,80 H124', RD, 3));
  var figP1 = q2(ring(84, 62, 19, '#f59e0b') + path('M118,48 L136,40 V84 L118,76 Z', WH, 3) + rect(116, 40, 34, 42, WH, 3) + path('M122,52 H144 M122,62 H144 M122,72 H136', INK, 3));
  var figP2 = q2('<path d="M76,28 H132 L124,100 H84 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="4"/>' + ring(104, 78, 9, GD));
  var figP3 = q2('<path d="M66,28 H124 L142,46 V98 H66 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="4"/>' + rect(82, 52, 38, 32, GD, 5) + path('M101,52 V84 M82,68 H120', INK, 3));
  var figP4 = q2(ring(80, 62, 18, GD) + rect(118, 74, 32, 22, DG, 3) + path('M122,70 H146', INK, 5));
  var figP5 = ABC;
  var figP6 = q2(rect(72, 26, 50, 74, WH, 2) + rect(74, 56, 46, 42, SB, 0) + ring(97, 82, 7, GD) + path('M122,40 H130 M122,52 H130 M122,64 H130', INK, 3));
  var figA1 = q2(rect(84, 20, 38, 82, '#f9a8d4', 18) + rect(82, 66, 42, 13, GD, 4) + path('M92,32 Q103,26 114,32', WH, 4));
  var figA2 = q2(rect(60, 34, 88, 11, WH, 1) + rect(66, 48, 88, 7, '#92400e', 1) + rect(58, 58, 88, 11, WH, 1) + rect(64, 72, 88, 7, '#92400e', 1) + rect(60, 82, 88, 11, WH, 1));
  var figA3 = q2(ball(78, 40, 11, SK) + rect(66, 53, 24, 38, DG, 6) + rect(102, 70, 20, 12, GD, 2) + ball(138, 44, 11, SK) + rect(126, 57, 24, 34, PK, 6));
  var figSummary = figJam;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-karat',
    version: 1,
    minutes: 45,
    summary: q('Vàng ròng mềm vì các lớp nguyên tử dễ trượt. Pha đồng hay palladium thì cứng hơn và đổi màu. Số K cho biết bao nhiêu phần trong 24 là vàng.', 'Pure gold is soft as its atom layers slide. Copper or palladium makes it harder and changes its colour. K tells how many parts in 24 are gold.'),
    terms: [q('hợp kim', 'alloy'), q('tuổi vàng', 'karat'), q('vàng trắng', 'white gold'), q('khối lượng riêng', 'density')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo Thanh Niên', verified: '2026-12-27', title: q('Vàng 18K, 24K là gì?', 'What are 18K and 24K gold? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=7lvziZ2ylks' },
      { kind: 'video', lang: 'en', source: 'The Eye of Jewelry', verified: '2026-12-27', title: q('Chữ K trong 24K, 18K nghĩa là gì? (tiếng Anh)', '24K, 18K, 14K: what does K mean?'), url: 'https://www.youtube.com/watch?v=kCiTGSqNwYA' }
    ],
    steps: {
      hook: {
        scenario: q('Bà ngoại có chiếc nhẫn vàng ròng đeo bốn mươi năm, giờ méo như quả trứng. Mẹ có chiếc nhẫn vàng 18K, rẻ hơn, đeo cũng lâu mà vẫn tròn vo. Nam ngạc nhiên: đồ quý hơn lại dễ hư hơn?', 'Grandma has worn a pure gold ring for forty years, and now it is as oval as an egg. Mum’s 18K ring cost less, is old too and is still perfectly round. Nam is puzzled: the finer one spoils more easily?'),
        prompt: q('Vì sao nhẫn vàng ròng lại dễ méo?', 'Why does the pure ring bend so easily?'),
        figure: { svg: figHook, alt: q('Chiếc nhẫn méo và chiếc nhẫn tròn.', 'An oval ring and a round one.') },
        options: [
          { text: q('Nó bị mồ hôi ăn mòn dần', 'Sweat has eaten it away') },
          { text: q('Nó rỗng ở bên trong', 'It is hollow inside') },
          { text: q('Các lớp nguyên tử dễ trượt', 'Its layers of atoms slide') }
        ],
        answer: 2,
        reveal: q('Các lớp nguyên tử dễ trượt. Trong vàng ròng, mọi nguyên tử to bằng nhau, xếp hàng ngay ngắn. Bóp nhẹ là lớp này trượt trên lớp kia. Chiếc nhẫn của mẹ có vài thứ khác chen vào, làm hàng ngũ gập ghềnh. Muốn biết thứ gì thì xem tiếp.', 'Its layers of atoms slide. In pure gold all atoms are the same size and stand in neat rows. Squeeze gently and one layer glides over the next. Mum’s ring has a few other things mixed in, and the rows are bumpy. Read on to see what they are.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-karat/ring-lab',
        tasks: [
          { id: 'c12kt-t1', auto: true, text: q('Mở Cứng hay mềm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Harder or softer. Get 4 cases right on the first guess.') },
          { id: 'c12kt-t2', auto: true, text: q('Mở Đeo cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Wearing it safely. Get 4 cases right on the first guess.') },
          { id: 'c12kt-t3', auto: false, text: q('Nhờ người lớn cho xem mặt trong một món trang sức. Tìm con số hoặc chữ K nhỏ xíu. Tính xem có bao nhiêu phần trăm vàng. Rồi đánh dấu.', 'Ask an adult to show you the inside of a piece of jewellery. Find the tiny number or K. Work out the percentage of gold. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao phải pha', 'Why mix at all'), items: [
              { svg: figSlip, alt: q('Hai hàng quả vàng bằng nhau, mũi tên đỏ sang phải.', 'Two rows of equal gold balls and a red arrow right.'), text: q('Vàng ròng: nguyên tử **bằng nhau**, xếp **đều**. Lớp này **trượt dễ** trên lớp kia nên vàng **mềm**.', 'Pure gold: atoms are **alike** and **evenly** stacked. One layer **slides easily** over another, so gold is **soft**.') },
              { svg: figJam, alt: q('Quả nâu nhỏ chen giữa các quả vàng.', 'Small brown balls among gold ones.'), text: q('Pha **đồng**: nguyên tử **nhỏ hơn** chen vào, hàng bị **gập ghềnh**. Lớp khó trượt, **hợp kim cứng hơn**.', 'Add **copper**: its **smaller atoms** make the rows **bumpy**. Layers hardly slide, so the **alloy is harder**.') },
              { svg: figShare, alt: q('Hình tròn vàng, một phần tư màu xám.', 'A gold circle with one quarter grey.'), text: q('Chia miếng kim loại làm **24 phần**. **24K** là vàng ròng. **18K** là **18 phần vàng**, tức **75%**.', 'Think of the metal as **24 parts**. **24K** is pure gold. **18K** is **18 parts gold**, or **75%**.') }
          ] },
          { type: 'check', question: mc('c12kt-c1', 'predict',
            q('Thợ kim hoàn nấu chảy vàng rồi trộn vào một phần tư palladium, một kim loại trắng bạc. Nguội rồi, miếng kim loại có màu gì?', 'A goldsmith melts gold and mixes in a quarter of palladium, a silvery white metal. Once cool, what colour is the piece?'),
            [
              [q('Vàng đậm hơn', 'Deeper yellow'), q('Thêm kim loại trắng thì màu vàng đậm lên được sao?', 'Can white metal deepen yellow?')],
              [q('Ngả sang trắng', 'Close to white'), q('Nguyên tử palladium xen khắp nơi, đổi cách kim loại phản xạ ánh sáng.', 'Palladium atoms sit everywhere and change how the metal reflects light.'), true],
              [q('Sọc vàng sọc trắng', 'Striped'), q('Nấu chảy trộn đều rồi thì còn sọc không?', 'After melting together, are there stripes?')],
              [q('Đổi màu theo tâm trạng của người đeo, hôm nào được điểm mười thì nhẫn sáng rực như pháo hoa', 'It follows the wearer’s mood and blazes like fireworks on days with full marks'), q('Nhẫn có xem sổ điểm không?', 'Does a ring check your marks?')]
            ],
            q('Người ta gọi nó là vàng trắng. Nó vẫn có ba phần tư là vàng.', 'People call it white gold. Three quarters of it is still gold.'),
            { svg: figC1, alt: q('Thỏi vàng, dấu cộng, khối trắng bạc.', 'A gold bar, a plus sign and a silvery block.') }) },
          { type: 'chain', title: q('Màu và độ bền', 'Colour and lasting'), items: [
              { svg: figHue, alt: q('Nhẫn cam hồng và nhẫn trắng.', 'A pinkish orange ring and a white ring.'), text: q('**Đồng** làm vàng **ửng hồng**. **Nickel, palladium** làm nó **trắng**. Đổi tỉ lệ là đổi màu.', '**Copper** makes gold **rosy**. **Nickel or palladium** makes it **white**. Change the share and you change the colour.') },
              { svg: figCalm, alt: q('Nhẫn vàng, mũi tên xanh và thanh nâu xỉn.', 'A gold ring, a blue arrow and a dull brown bar.'), text: q('Vàng **rất kém hoạt động**: không gỉ trong không khí và nước. **Phần đồng, bạc** pha vào mới là chỗ bị **xỉn**.', 'Gold is **very unreactive**: air and water do not rust it. The **copper and silver** in it are what **tarnish**.') },
              { svg: figCoat, alt: q('Vòng nhẫn vàng nhạt có lớp trắng bên trên.', 'A pale yellow band with a white layer on top.'), text: q('Vàng trắng hay được **mạ rhodium** cho sáng. Lớp mạ **mòn dần**, nên lâu ngày nhẫn **ngả vàng** trở lại.', 'White gold is often **plated with rhodium** to shine. The plating **wears off**, so in time the ring looks **yellowish** again.') }
          ] },
          { type: 'check', question: mc('c12kt-c2', 'explain',
            q('Lan đeo bông tai vàng trắng thì dái tai ngứa, đỏ. Đeo bông tai vàng 24K của bà thì không sao. Vì sao?', 'White-gold earrings make Lan’s ear lobes itch and redden. Grandma’s 24K ones cause no trouble. Why?'),
            [
              [q('Vàng trắng nặng hơn', 'White gold is heavier'), q('Bông tai nặng thì đau hay ngứa đỏ?', 'Does weight cause an itch?')],
              [q('Bà chúc phúc rồi', 'Grandma blessed hers'), q('Lời chúc có đổi được kim loại không?', 'Can a blessing change metal?')],
              [q('Có nickel lẫn trong đó', 'There is nickel in it'), q('Nhiều người dị ứng nickel, còn vàng ròng gần như không có chất này.', 'Many people are allergic to nickel, and pure gold has almost none.'), true],
              [q('Dái tai của Lan khó tính, chỉ chịu làm bạn với đồ cổ có ít nhất năm mươi năm tuổi nghề', 'Lan’s ear lobes are fussy and make friends with nothing under fifty years of service'), q('Dái tai có kén bạn không?', 'Are ear lobes choosy?')]
            ],
            q('Tháo ra, rửa sạch. Còn đỏ, chảy nước hoặc sưng thì đi khám da.', 'Take them out and wash. If it stays red, weeps or swells, see a skin doctor.'),
            { svg: figC2, alt: q('Vành tai đeo hạt trắng, có nét đỏ.', 'An ear with a white stud and red marks.') }) },
          { type: 'chain', title: q('Đọc dấu, thử thật', 'Reading and testing'), items: [
              { svg: figStamp, alt: q('Thanh vàng có số 750.', 'A gold plate with the number 750.'), text: q('Dấu **750** nghĩa là **750 phần ngàn** là vàng, cũng là 18K. Số này **giúp đọc**, nhưng dấu có thể **làm giả**.', 'A **750** stamp means **750 parts in a thousand** are gold, the same as 18K. It **helps**, but stamps can be **faked**.') },
              { svg: figHeavy, alt: q('Khối vàng nhỏ và khối xám to trên cân thăng bằng.', 'A small gold block and a big grey one in balance.'), text: q('Vàng **nặng hơn sắt rất nhiều** khi cùng kích thước. Đo **khối lượng riêng** là một cách kiểm tra **không làm hỏng** đồ.', 'Gold is **far heavier than iron** of the same size. Measuring **density** is one test that **does no damage**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta vẽ nguyên tử như viên bi. Nguyên tử bạc gần bằng vàng, nên bạc làm cứng ít hơn đồng.', 'We draw atoms as marbles. Silver atoms are nearly the size of gold ones, so silver hardens less than copper.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: trong này có mấy loại nguyên tử, và chúng làm các lớp dễ hay khó trượt?', 'Ask: how many kinds of atom are in here, and do they help or stop the layers sliding?') },
        keyPoints: [
          { svg: figJam, alt: q('Nguyên tử khác cỡ làm hợp kim cứng.', 'Atoms of other sizes harden an alloy.'), text: q('Các lớp khó trượt hơn.', 'Layers slide less.') },
          { svg: figShare, alt: q('Số K là số phần vàng trong 24.', 'K is the parts of gold in 24.'), text: q('18K là 75% vàng.', '18K is 75% gold.') },
          { svg: figStamp, alt: q('Dấu có thể giả, nên cần kiểm tra.', 'Stamps can lie, so test.'), text: q('Mua ở tiệm có hoá đơn.', 'Buy where you get a receipt.') }
        ],
        links: [
          { lesson: 'c12-metals', note: q('Con đã biết kim loại dẻo vì các lớp ion trượt lên nhau mà electron chung vẫn giữ chúng lại. Pha thêm nguyên tử lạ là cản việc trượt đó.', 'You know metals bend as layers of ions slide while shared electrons hold them together. Foreign atoms get in the way of that.') }
        ]
      },
      practice: {
        questions: [
          mc('c12kt-p1', 'find-error',
            q('Bạn nói: “Vàng 18K có trộn thứ khác vào. Vậy là vàng giả.” Nhầm ở đâu?', 'A friend says, “18K gold has other things mixed in. So it is fake.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Thép có trộn carbon, vậy thép là đồ giả sao?', 'Steel has carbon in it. Is steel fake?')],
              [q('18K không trộn gì', '18K has nothing added'), q('Còn lại sáu phần trong hai mươi bốn là gì?', 'What is the rest made of?')],
              [q('Vàng nào cũng giả', 'All gold is fake'), q('Vậy vàng ròng gọi là gì?', 'What is pure gold then?')],
              [q('Trộn có chủ ý và ghi rõ tỉ lệ thì là hợp kim; giả là khi ghi một đằng mà bên trong một nẻo', 'Mixing on purpose and stating the share makes an alloy; fake means the label says one thing and the inside is another'), q('Cái đáng hỏi là con dấu có nói thật không.', 'The question to ask is whether the stamp tells the truth.'), true]
            ],
            q('Đồ kim loại quanh con hầu hết là hợp kim: chìa khoá, muỗng, xe đạp.', 'Most metal things around you are alloys: keys, spoons, bicycles.'),
            { svg: figP1, alt: q('Chiếc nhẫn và tờ hoá đơn.', 'A ring and a receipt.') }),
          mc('c12kt-p2', 'what-if',
            q('Em gái Nam lỡ làm rơi chiếc nhẫn vàng ròng trơn vào hũ giấm, sáng hôm sau mới thấy. Chiếc nhẫn ra sao?', 'Nam’s sister drops a plain pure gold ring into a jar of vinegar and finds it the next morning. What has become of it?'),
            [
              [q('Tan mất một nửa', 'Half dissolved'), q('Giấm là acid mạnh hay yếu?', 'Is vinegar a strong acid?')],
              [q('Phủ rỉ xanh', 'Covered in green'), q('Rỉ xanh là của kim loại nào?', 'Which metal goes green?')],
              [q('Vẫn y như cũ', 'Just as it was'), q('Vàng đứng cuối dãy hoạt động, không phản ứng với giấm.', 'Gold is last in the activity series and does not react with vinegar.'), true],
              [q('Chua quá nên nhăn mặt, từ đó về sau chiếc nhẫn chỉ chịu đeo vào ngón tay của người bán chanh', 'So sour that it pulls a face, and from then on it will go on no finger but a lemon seller’s'), q('Nhẫn có biết chua không?', 'Can a ring taste sour?')]
            ],
            q('Nhưng đừng thử với nhẫn có ngọc trai hay đá: giấm ăn mòn ngọc trai.', 'But do not try it with pearls or stones: vinegar eats pearls.'),
            { svg: figP2, alt: q('Ly giấm có chiếc nhẫn vàng.', 'A glass of vinegar with a gold ring.') }),
          mc('c12kt-p3', 'explain',
            q('Bạc dẫn điện tốt hơn vàng. Vậy mà chân tiếp xúc trên thẻ SIM lại mạ vàng. Vì sao?', 'Silver conducts better than gold. Yet the contacts of a SIM card are gold-plated. Why?'),
            [
              [q('Vàng rẻ hơn bạc', 'Gold is cheaper'), q('Con thử so giá hai thứ xem?', 'Compare the two prices.')],
              [q('Mặt vàng để ngoài không khí mãi vẫn sạch, còn mặt bạc dần phủ một lớp xỉn dẫn điện kém', 'A gold face stays clean in air for ever, while silver slowly gets a dull film that conducts badly'), q('Chỗ chạm mỏng xíu, dơ một chút là mất kết nối.', 'The touching spot is tiny, so a little dirt breaks the link.'), true],
              [q('Vàng làm SIM thơm', 'Gold smells nice'), q('Con có ngửi SIM bao giờ chưa?', 'Have you ever sniffed one?')],
              [q('Để đếm cho dễ', 'To make counting easy'), q('Đếm SIM thì cần màu gì?', 'What colour does counting need?')]
            ],
            q('Lớp mạ mỏng cỡ một phần ngàn milimét, nên không tốn bao nhiêu vàng.', 'The plating is about a thousandth of a millimetre thick, so little gold is used.'),
            { svg: figP3, alt: q('Thẻ SIM xanh có ô vàng.', 'A blue SIM card with a gold square.') }),
          {
            id: 'c12kt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Chiếc nhẫn 14K nặng 6 g. Trong đó có bao nhiêu gam vàng ròng?', 'A 14K ring weighs 6 g. How many grams of pure gold are in it?'),
            figure: { svg: figP4, alt: q('Nhẫn vàng và quả cân.', 'A gold ring and a weight.') },
            answer: 3.5, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 2.5, feedback: q('Đó là phần kim loại pha vào.', 'That is the added metal.') },
              { value: 0.84, feedback: q('K không phải là phần trăm. Vàng ròng là bao nhiêu K?', 'K is not per cent. How many K is pure gold?') }
            ],
            wrongFeedback: q('Chữ K đếm số phần vàng trong tổng số bao nhiêu phần?', 'K counts the parts of gold out of how many?'),
            hint: q('Lấy 6 nhân với phân số của vàng.', 'Multiply 6 by the fraction that is gold.'),
            explain: q('Tính nhẩm: hơn một nửa một chút.', 'Quick check: a little over a half.')
          },
          {
            id: 'c12kt-p5', type: 'order', kind: 'predict',
            prompt: q('Từ vàng ròng tới chiếc nhẫn 18K: xếp thứ tự.', 'From pure gold to an 18K ring: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cân vàng và kim loại pha', 'Weigh the gold and the added metal') },
              { text: q('Nấu chảy, khuấy đều', 'Melt and stir them together') },
              { text: q('Đúc và gõ thành nhẫn', 'Cast and hammer into a ring') },
              { text: q('Đóng dấu tuổi vàng', 'Stamp the purity') }
            ],
            wrongFeedback: q('Muốn đúng tỉ lệ thì việc gì phải làm trước?', 'To get the share right, what comes first?'),
            hint: q('Cân, nấu, đúc, đóng dấu.', 'Weigh, melt, cast, stamp.'),
            explain: q('Dấu đóng sau cùng, vì gõ búa sẽ làm mờ dấu.', 'The stamp comes last, since hammering would blur it.')
          },
          mc('c12kt-p6', 'compute',
            q('Chiếc nhẫn nặng 5,79 g. Thả vào ống đong, nước dâng thêm 0,3 cm³. Khối lượng riêng của nó là bao nhiêu?', 'A ring weighs 5.79 g. Dropped into a measuring tube, it raises the water by 0.3 cm³. What is its density?'),
            [
              [q('19,3 g/cm³', '19.3 g/cm³'), q('Khối lượng chia thể tích. Khớp với vàng ròng.', 'Mass over volume. It matches pure gold.'), true],
              [q('1,93 g/cm³', '1.93 g/cm³'), q('Nhẹ hơn cả nhôm. Kiểm lại dấu phẩy.', 'Lighter than aluminium. Check the decimal point.')],
              [q('17,4 g/cm³', '17.4 g/cm³'), q('Con nhân thay vì chia, rồi còn lệch dấu phẩy.', 'You multiplied and also moved the decimal point.')],
              [q('6,09 g/cm³', '6.09 g/cm³'), q('Con cộng hai số khác đơn vị.', 'You added numbers with different units.')]
            ],
            q('Đây là cách của Archimedes. Tungsten nặng gần như vàng, nên cách này chưa đủ để kết luận.', 'This is Archimedes’ way. Tungsten is almost as dense as gold, so it does not settle everything.'),
            { svg: figP6, alt: q('Ống đong nước có chiếc nhẫn.', 'A measuring tube of water with a ring.') })
        ]
      },
      apply: {
        intro: q('Chiếc nhẫn kẹt, chồng giấy trơn, và thỏi vàng ngoài chợ.', 'A stuck ring, a slippery stack and a gold bar at the market.'),
        questions: [
          mc('c12kt-a1', 'real-world',
            q('Nam đeo thử nhẫn của mẹ, kẹt cứng. Ngón tay sưng lên, tím và tê dần. Bôi xà phòng rồi mà không ra. Làm gì?', 'Nam tries on Mum’s ring and it sticks. The finger swells, turns purple and goes numb. Soap has not helped. What now?'),
            [
              [q('Giơ tay cao, nhờ người lớn đưa tới bệnh viện để cắt nhẫn ngay', 'Hold the hand up and have an adult take you to hospital at once to cut the ring off'), q('Tím và tê là máu không lưu thông được. Nhẫn hàn lại được, ngón tay thì không.', 'Purple and numb means blood is not getting through. Rings can be mended; fingers cannot.'), true],
              [q('Chờ sáng mai cho xẹp', 'Wait till morning'), q('Ngón tay thiếu máu cả đêm thì sao?', 'What of a finger without blood all night?')],
              [q('Lấy kìm trong nhà tự cắt', 'Cut it with pliers'), q('Kìm trượt thì cắt vào đâu?', 'Where does a slip land?')],
              [q('Tuyên bố đã đính hôn với chiếc nhẫn, mời họ hàng hai bên tới ăn bánh kem và chụp hình', 'Announce your engagement to the ring and invite both families over for cake and photographs'), q('Chụp hình có làm ngón tay hết tím không?', 'Do photos cure a purple finger?')]
            ],
            q('Đừng giấu vì sợ mẹ tiếc nhẫn. Mẹ tiếc ngón tay con hơn nhiều.', 'Do not hide it for fear about the ring. Mum cares far more about your finger.'),
            { svg: figA1, alt: q('Ngón tay hồng có chiếc nhẫn vàng.', 'A pink finger with a gold ring.') }),
          mc('c12kt-a2', 'connect',
            q('Chồng giấy in trơn láng, đẩy nhẹ là các tờ trượt đi hết. Kẹp xen vài tờ giấy nhám vào, cả chồng đứng yên. Giống điều gì trong bài?', 'A stack of glossy paper slides apart at a touch. Slip a few sheets of sandpaper in between and the stack holds. What in the lesson is this like?'),
            [
              [q('Vàng không bị xỉn', 'Gold staying bright'), q('Có tờ giấy nào bị đổi màu không?', 'Did any sheet change colour?')],
              [q('Lớp mạ bị mòn', 'Plating wearing off'), q('Có gì bị bong ra không?', 'Did anything rub off?')],
              [q('Dấu đóng trên nhẫn', 'The stamp on a ring'), q('Có ai ghi gì lên giấy không?', 'Is anyone writing on it?')],
              [q('Thêm ít phần tử khác loại vào một khối quá đều đặn thì cả khối khó xô lệch hơn nhiều', 'Add a few odd members to a block that is too regular, and the whole becomes much harder to shift'), q('Một ít thôi mà đổi tính chất của cả khối.', 'A small share changes how the whole behaves.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: giấy nhám giữ nhờ ma sát, còn trong vàng là do nguyên tử to nhỏ làm lệch các hàng.', 'The picture breaks at one point: sandpaper holds by friction, while in gold atoms of other sizes bend the rows.'),
            { svg: figA2, alt: q('Các tờ trắng xen tờ nâu.', 'White sheets with brown ones between.') }),
          {
            id: 'c12kt-a3', type: 'open', kind: 'explain',
            prompt: q('Bà ngoại kể có người lạ ngoài chợ mời mua thỏi vàng “đào được khi xây nhà”, rẻ bằng nửa giá tiệm. Bà định về lấy tiền. Con nói gì với bà?', 'Grandma says a stranger at the market offers a gold bar “dug up on a building site” at half the shop price. She is going home for the money. What do you say?'),
            figure: { svg: figA3, alt: q('Người lạ chìa thỏi vàng cho bà.', 'A stranger holding out a gold bar.') },
            points: [
              q('Rẻ bất ngờ và giục nhanh là dấu hiệu lừa đảo.', 'Oddly cheap and in a hurry: signs of a scam.'),
              q('Màu và dấu làm giả được; chỉ nhìn thì không biết.', 'Colour and stamps can be faked; looking is not enough.'),
              q('Đừng quay lại một mình; kể ba mẹ, báo công an.', 'Do not go back alone; tell parents and the police.')
            ],
            model: q('Con nắm tay bà: “Khoan bà ơi. Vàng thật thì sao họ không bán cho tiệm? Đồng mạ vàng nhìn y chang đó bà. Mình ngồi đây, con gọi mẹ. Bà nhớ mặt người đó không, để mẹ báo công an, kẻo họ gạt người khác nữa.”', 'I hold her hand: “Wait, Grandma. If it is real, why do they not sell it to a shop? Gold-plated copper looks just the same. Let us sit down and I will call Mum. Do you remember the face? She can tell the police before someone else is cheated.”'),
            explain: q('Bà lỡ mua rồi thì cũng đừng trách. Kẻ lừa mới là người sai.', 'If she has already bought it, do not blame her. The cheat is the one at fault.')
          }
        ],
        mission: q('Nặn một thanh đất sét trơn và một thanh trộn thêm gạo sống. Uốn thử cả hai. Thanh nào dễ uốn, thanh nào gãy trước?', 'Roll one bar of plain clay and one with raw rice mixed in. Bend both. Which bends easily and which breaks first?')
      },
      review: {
        cards: [
          { id: 'c12kt-r1', front: q('Vì sao vàng ròng mềm?', 'Why is pure gold soft?'), back: q('Các lớp nguyên tử giống nhau dễ trượt.', 'Layers of like atoms slide easily.') },
          { id: 'c12kt-r2', front: q('18K là bao nhiêu phần trăm vàng?', 'What percentage is 18K?'), back: q('75%.', '75%.') },
          { id: 'c12kt-r3', front: q('Vàng trắng có phải là vàng không?', 'Is white gold really gold?'), back: q('Có, pha thêm kim loại trắng.', 'Yes, with white metals added.') },
          { id: 'c12kt-r4', front: q('Vì sao đeo vàng trắng có khi bị ngứa?', 'Why may white gold itch?'), back: q('Có thể do nickel pha trong đó.', 'It may contain nickel.') },
          { id: 'c12kt-r5', front: q('Dấu 750 nghĩa là gì?', 'What does 750 mean?'), back: q('750 phần ngàn là vàng.', '750 parts in a thousand are gold.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
