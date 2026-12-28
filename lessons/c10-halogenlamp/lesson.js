/* Lesson: c10-halogenlamp — Bóng đèn halogen: dây tóc wolfram bốc hơi, iodine đón và chở về, phản ứng thuận nghịch, vỏ thạch anh (Hoá 10, nhóm halogen, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-halogenlamp/bulb-lab'].model, D = M.draw;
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
  function coil(x, y, c) { return path('M' + (x - 24) + ',' + y + ' L' + (x - 18) + ',' + (y - 9) + ' L' + (x - 11) + ',' + (y + 9) + ' L' + (x - 4) + ',' + (y - 9) + ' L' + (x + 4) + ',' + (y + 9) + ' L' + (x + 11) + ',' + (y - 9) + ' L' + (x + 18) + ',' + (y + 9) + ' L' + (x + 24) + ',' + y, c, 5); }
  function wa(x, y) { return ball(x, y, 7, DG); }
  function io(x, y) { return ball(x, y, 6, '#a855f7'); }
  function small(fill) { return '<path d="M86,86 V44 Q86,24 104,22 Q122,24 122,44 V86 Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="4"/>' + rect(82, 86, 44, 12, GY, 2) + path('M94,98 V106 M114,98 V106', INK, 4) + path('M94,84 V54 L99,64 L104,48 L109,64 L114,54 V84', OR, 4); }
  function big0(fill) { return ball(104, 48, 30, fill) + rect(92, 78, 24, 20, GY, 2) + path('M92,85 H116 M92,92 H116', INK, 2) + path('M98,78 V52 L104,60 L110,52 V78', OR, 3); }
  function wall() { return rect(56, 18, 8, 88, SB, 1); }
  var figHook = q2(small(WH));

  /* learning part 1 */
  var figGlow = mid(coil(104, 62, OR) + path('M58,62 H80 M128,62 H150', INK, 5) + path('M104,40 V28 M84,42 L76,32 M124,42 L132,32 M104,84 V96 M84,82 L76,92 M124,82 L132,92', YL, 4));
  var figInert = mid(big0(WH) + ball(86, 38, 4, SB) + ball(122, 36, 4, SB) + ball(84, 58, 4, SB) + ball(124, 58, 4, SB) + ball(104, 28, 4, SB));
  var figEscape = mid(coil(104, 86, OR) + wa(82, 54) + wa(104, 40) + wa(128, 52) + path('M88,72 L84,64 M104,72 V52 M120,72 L125,62', DG, 3));

  /* learning part 2 */
  var figGrab = mid(wall() + wa(82, 40) + io(102, 32) + io(102, 50) + path('M116,41 H128 M122,35 L129,41 L122,47', INK, 4) + wa(144, 62) + io(144, 46) + io(144, 78));
  var figFree = mid(coil(104, 88, OR) + wa(104, 70) + io(78, 38) + io(130, 38) + path('M96,58 L86,47 M112,58 L122,47', '#a855f7', 3));
  var figLoop = mid(ball(104, 62, 9, DG) + path('M104,28 Q138,30 138,62 M131,55 L138,64 L145,55', '#a855f7', 5) + path('M138,72 Q132,98 104,97 M112,90 L103,97 L112,104', INK, 5) + path('M94,96 Q70,90 70,62 M63,70 L70,60 L77,70', OR, 5));

  /* learning part 3 */
  var figQuartz = mid(small('#bae6fd') + path('M66,40 V84 M60,48 L66,39 L72,48', RD, 4));
  var figLed = mid(rect(62, 34, 18, 66, RD, 2) + rect(100, 82, 18, 18, GN, 2) + path('M56,102 H152', INK, 4) + ball(138, 60, 11, YL) + path('M138,42 V36 M154,60 H156 M126,48 L122,44', YL, 3));

  /* questions */
  var figC1 = q2(big0(GY));
  var figC2 = q2(small(WH) + path('M68,24 V104 M61,24 H75 M61,104 H75', DG, 3));
  var figP1 = q2(path('M58,62 H92 M116,62 H150', OR, 8) + path('M92,62 L98,58 M116,62 L110,67', OR, 3));
  var figP2 = q2(small(WH) + ball(66, 40, 5, SB) + ball(66, 60, 5, SB) + ball(66, 80, 5, SB) + ball(142, 40, 5, SB) + ball(142, 60, 5, SB) + ball(142, 80, 5, SB));
  var figP3 = q2(small(WH) + '<path d="M150,60 H136 Q128,60 128,66 Q128,72 136,72 H150 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>');
  var figP4 = q2(wa(76, 62) + path('M96,62 H112 M104,54 V70', INK, 4) + io(128, 56) + io(138, 66));
  var figP5 = ABC;
  var figP6 = q2(small(WH) + path('M66,40 V84 M142,40 V84', DG, 4));
  var figA1 = q2(path('M104,100 V70 L84,52', INK, 6) + rect(84, 98, 40, 8, GY, 2) + '<path d="M62,40 L92,28 L108,58 L74,70 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="4"/>' + path('M84,76 L80,88 M72,76 L66,86', YL, 4));
  var figA2 = q2(path('M104,24 V104', INK, 3) + path('M98,36 H110 M98,52 H110 M98,68 H110 M98,84 H110', INK, 2) + ball(140, 96, 7, YL) + ball(124, 98, 7, YL) + rect(58, 72, 30, 28, WH, 3) + ball(66, 66, 6, YL) + ball(79, 66, 6, YL));
  var figA3 = q2(small(WH) + path('M60,58 L68,68 L78,46', GN, 5) + path('M132,48 L148,66 M148,48 L132,66', RD, 5));
  var figSummary = figLoop;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-halogenlamp',
    version: 1,
    minutes: 45,
    summary: q('Dây tóc wolfram nóng trắng nên bốc hơi dần. Trong bóng halogen, iodine hoặc bromine đón wolfram gần vỏ, chở về dây rồi nhả ra. Kính trong lâu, bóng bền hơn.', 'A white-hot tungsten filament slowly evaporates. In a halogen bulb, iodine or bromine meets it near the wall, takes it back and lets go. The glass stays clear.'),
    terms: [q('dây tóc', 'filament'), q('halogen', 'halogen'), q('phản ứng thuận nghịch', 'reversible reaction'), q('thạch anh', 'quartz')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Manabie Vietnam', verified: '2026-12-27', title: q('Đèn halogen và wolfram, Hoá học 10', 'Halogen lamps and tungsten, Chemistry 10 (Vietnamese)'), url: 'https://www.youtube.com/watch?v=18pdjAqNuuA' },
      { kind: 'video', lang: 'en', source: 'Edison Tech Center', verified: '2026-12-27', title: q('Bóng đèn halogen wolfram (tiếng Anh)', 'The halogen tungsten lamp'), url: 'https://www.youtube.com/watch?v=_cs3_fjjCbI' }
    ],
    steps: {
      hook: {
        scenario: q('Chú thợ thay đèn pha cho xe của ba. Cái bóng cũ bằng ngón tay út, chạy bảy năm, vỏ vẫn trong veo. Nam nhớ cái bóng tròn ở nhà bà: mới vài năm mà kính đã xám xịt. Chú thợ cười: “Trong cái bóng bé này có người dọn nhà.”', 'A mechanic changes the headlight on Dad’s car. The old bulb is the size of a little finger, seven years old and still perfectly clear. Nam remembers the round bulb at Grandma’s, grey after a few years. The mechanic grins: “This little one has a cleaner living inside.”'),
        prompt: q('“Người dọn nhà” trong cái bóng nhỏ đó là gì?', 'What is the “cleaner” inside that little bulb?'),
        figure: { svg: figHook, alt: q('Bóng đèn nhỏ có dây cam.', 'A small bulb with an orange wire.') },
        options: [
          { text: q('Lớp sơn chống bẩn', 'A coat of dirt-proof paint') },
          { text: q('Một cái chổi tí hon', 'A tiny brush') },
          { text: q('Chút iodine hoặc bromine', 'A dash of iodine or bromine') }
        ],
        answer: 2,
        reveal: q('Chút iodine hoặc bromine. Hai chất này thuộc nhóm halogen, nên đèn mang tên đó. Ở gần vỏ, chúng tóm lấy những nguyên tử kim loại đi lạc. Về tới dây tóc nóng trắng, chúng nhả ra. Xong lại đi tóm tiếp.', 'A dash of iodine or bromine. Both are halogens, which is how the lamp got its name. Near the wall they grab stray metal atoms. Back at the white-hot filament they let go. Then off they go to grab some more.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-halogenlamp/bulb-lab',
        tasks: [
          { id: 'c10hl-t1', auto: true, text: q('Mở Bền hay mau hỏng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Longer or sooner. Get 4 cases right on the first guess.') },
          { id: 'c10hl-t2', auto: true, text: q('Mở Coi chừng nóng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Mind the heat. Get 4 cases right on the first guess.') },
          { id: 'c10hl-t3', auto: false, text: q('Đi một vòng trong nhà với người lớn, đọc chữ in trên hộp hay đui đèn: loại gì, bao nhiêu W? Đừng tháo bóng ra. Rồi đánh dấu.', 'Walk round the house with an adult and read the print on boxes or lamp fittings: what type, how many W? Do not take bulbs out. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Dây tóc nóng trắng', 'A white-hot wire'), items: [
              { svg: figGlow, alt: q('Dây cam gấp khúc toả tia vàng.', 'A zigzag orange wire giving off yellow rays.'), text: q('Dòng điện làm **dây wolfram** nóng tới khoảng **2700 °C**. Nóng tới mức đó thì nó **phát sáng**.', 'Current heats a **tungsten wire** to about **2700 °C**. At that heat it **gives out light**.') },
              { svg: figInert, alt: q('Bóng tròn có các chấm khí xanh nhạt.', 'A round bulb with pale blue gas dots.'), text: q('Trong bóng **không có oxygen**, thường là **argon**. Nhờ vậy dây nóng sáng mà **không cháy**.', 'There is **no oxygen** inside, usually **argon**. So the wire glows and does **not burn**.') },
              { svg: figEscape, alt: q('Các chấm xám rời khỏi dây cam.', 'Grey dots leaving the orange wire.'), text: q('Nhưng nóng quá thì **từng nguyên tử** cũng **bốc hơi** khỏi dây. Dây **mỏng dần**.', 'But at such heat **single atoms** also **evaporate** off the wire. It gets **thinner and thinner**.') }
          ] },
          { type: 'check', question: mc('c10hl-c1', 'predict',
            q('Cái bóng đèn tròn kiểu cũ của bà dùng mấy năm. Mặt trong lớp kính phủ một màu xám đen. Lau bên ngoài không sạch. Lớp đó là gì?', 'Grandma’s old round light bulb has been in use for years. The inside of its glass has a dark grey coat. Wiping the outside does nothing. What is it?'),
            [
              [q('Bụi lọt vào', 'Dust that got in'), q('Bóng hàn kín thì bụi vào đường nào?', 'The bulb is sealed, so how would dust enter?')],
              [q('Chính dây tóc bay ra', 'The filament itself'), q('Nguyên tử bốc hơi gặp kính nguội thì bám lại.', 'Evaporated atoms hit cooler glass and stick.'), true],
              [q('Khói do cháy', 'Smoke from burning'), q('Trong bóng có oxygen cho nó cháy không?', 'Is there oxygen inside for burning?')],
              [q('Bóng tối ban đêm lỡ chui vô rồi quên đường ra nên ngày càng dồn lại dày thêm', 'Night-time darkness that crept in, forgot the way out and has been piling up thicker ever since'), q('Bóng tối có phải là một chất không?', 'Is darkness a substance?')]
            ],
            q('Vì vậy bóng cũ vừa tối dần, vừa có dây tóc mỏng dần.', 'So an old bulb gets dimmer while its filament gets thinner.'),
            { svg: figC1, alt: q('Bóng đèn tròn có kính màu xám.', 'A round bulb with grey glass.') }) },
          { type: 'chain', title: q('Đón đi, chở về', 'Fetch and carry'), items: [
              { svg: figGrab, alt: q('Hạt xám gặp hai hạt tím gần vách xanh.', 'A grey dot meets two purple dots near a blue wall.'), text: q('Gần vỏ, wolfram **kết hợp với iodine** thành một **chất khí**. Nó **không bám** vào vỏ.', 'Near the wall, tungsten **combines with iodine** into a **gas**. It does **not stick** to the wall.') },
              { svg: figFree, alt: q('Hạt xám đậu trên dây, hạt tím bay đi.', 'A grey dot on the wire, purple dots leaving.'), text: q('Tới gần dây **nóng trắng**, hợp chất **rã ra**. Wolfram **đậu lên dây**, iodine được **thả tự do**.', 'By the **white-hot** wire the compound **breaks up**. Tungsten **lands on the wire** and iodine goes **free**.') },
              { svg: figLoop, alt: q('Ba mũi tên nối thành một vòng.', 'Three arrows joined in a loop.'), text: q('Đó là **phản ứng thuận nghịch**: chỗ này kết hợp, chỗ kia rã. Người ta gọi là **chu trình halogen**.', 'It is a **reversible reaction**: joining here, splitting there. People call it the **halogen cycle**.') }
          ] },
          { type: 'check', question: mc('c10hl-c2', 'explain',
            q('Bóng halogen được làm nhỏ xíu, vỏ gần như ôm sát dây tóc. Vì sao không làm vỏ to, thoáng như bóng tròn cũ?', 'A halogen bulb is made tiny, with its wall almost hugging the filament. Why not a big roomy one like the old round bulb?'),
            [
              [q('Để đỡ tốn kính', 'To save on glass'), q('Vậy sao còn chọn loại vỏ đắt tiền hơn?', 'Then why pick a dearer wall material?')],
              [q('Để dễ bỏ túi', 'To fit in a pocket'), q('Có ai bỏ túi bóng đèn đi chơi không?', 'Who carries bulbs in a pocket?')],
              [q('Để vỏ đủ nóng', 'To keep the wall hot'), q('Vỏ phải trên chừng 250 °C thì hợp chất mới ở thể khí mà trôi đi.', 'The wall must top about 250 °C so the compound stays a gas and drifts off.'), true],
              [q('Tại dây tóc nhút nhát, ở phòng rộng một mình thì sợ ma nên đòi nhà nhỏ cho ấm cúng', 'The filament is shy and afraid of ghosts in a big empty room, so it asked for a small cosy home'), q('Dây tóc có biết sợ ma không?', 'Can a filament fear ghosts?')]
            ],
            q('Vỏ nguội quá thì kim loại lại bám lên, và cả vòng lặp đứng lại.', 'With a cool wall the metal settles there again and the whole loop stops.'),
            { svg: figC2, alt: q('Bóng nhỏ cạnh thước đo.', 'A small bulb beside a scale.') }) },
          { type: 'chain', title: q('Bóng nhỏ, rất nóng', 'Small and very hot'), items: [
              { svg: figQuartz, alt: q('Bóng xanh nhạt, mũi tên đỏ chỉ lên.', 'A pale blue bulb with a red arrow up.'), text: q('Vỏ làm bằng **thạch anh** hoặc kính chịu nhiệt, vì nó **rất nóng**. Đừng chạm, kể cả khi **vừa tắt**.', 'The wall is **quartz** or heat-proof glass, as it gets **very hot**. Never touch it, even when **just turned off**.') },
              { svg: figLed, alt: q('Cột đỏ cao, cột xanh lá thấp.', 'A tall red bar and a short green one.'), text: q('Phần lớn điện vẫn hoá thành **nhiệt**. Bóng **LED** cho cùng độ sáng mà tốn **ít điện hơn nhiều**.', 'Most of the power still turns to **heat**. An **LED** gives the same light for **far less power**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta viết hợp chất là WI₂ cho gọn. Trong bóng thật có nhiều hợp chất, có khi kèm cả oxygen.', 'We write WI₂ for short. In a real bulb there are several compounds, some with oxygen too.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: phản ứng này đi chiều nào ở chỗ nguội, chiều nào ở chỗ nóng?', 'Ask: which way does this reaction go where it is cooler, and which way where it is hotter?') },
        keyPoints: [
          { svg: figEscape, alt: q('Dây tóc nóng trắng bốc hơi dần.', 'A white-hot wire slowly evaporates.'), text: q('Nên dây mỏng đi, kính xám lại.', 'So it thins and the glass greys.') },
          { svg: figLoop, alt: q('Halogen đón wolfram, chở về dây.', 'Halogen takes tungsten back to the wire.'), text: q('Rồi được dùng lại.', 'Then it is used again.') },
          { svg: figQuartz, alt: q('Bóng halogen rất nóng, đừng chạm.', 'Halogen bulbs are very hot; hands off.'), text: q('Đừng phủ vải lên đèn.', 'Never drape cloth over a lamp.') }
        ],
        links: [
          { lesson: 'c10-halogens', note: q('Con đã biết halogen thích nhận electron của kim loại. Ở đây iodine nhận từ wolfram, tới chỗ quá nóng thì đành trả lại.', 'You know halogens like taking electrons from metals. Here iodine takes them from tungsten, and has to give them back where it is too hot.') }
        ]
      },
      practice: {
        questions: [
          mc('c10hl-p1', 'find-error',
            q('Bạn nói: “Dây tóc được trả kim loại về hoài, vậy bóng halogen dùng cả đời không đứt.” Nhầm ở đâu?', 'A friend says, “The filament keeps getting its metal back, so a halogen bulb never burns out.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Con có từng thấy ai thay đèn xe chưa?', 'Have you ever seen a headlight replaced?')],
              [q('Không có gì trả về', 'Nothing comes back'), q('Vậy sao kính vẫn trong?', 'Then why does the glass stay clear?')],
              [q('Hết điện nên tắt', 'It runs out of power'), q('Ổ điện trong nhà có cạn không?', 'Does the mains run dry?')],
              [q('Kim loại về, nhưng không về đúng chỗ mỏng nhất; chỗ đó cứ mòn thêm, nóng thêm rồi cũng đứt', 'Metal does return, but not to the thinnest spot; that spot keeps thinning and heating until it snaps'), q('Chu trình làm chậm chuyện hỏng chứ không xoá được nó.', 'The cycle slows the failure; it does not abolish it.'), true]
            ],
            q('Bóng halogen thường thọ hơn bóng tròn cũ vài lần, chứ không bất tử.', 'A halogen bulb often lasts a few times longer than an old round one, but not for ever.'),
            { svg: figP1, alt: q('Dây cam có chỗ sắp đứt.', 'An orange wire about to break.') }),
          mc('c10hl-p2', 'what-if',
            q('Nhà máy quên cho iodine và bromine vào một lô bóng, chỉ bơm argon. Dùng lâu thì lô bóng đó ra sao?', 'A factory forgets the iodine and bromine in one batch and pumps in just argon. How will those bulbs do over time?'),
            [
              [q('Nổ ngay khi bật', 'They burst at once'), q('Argon có phản ứng gì với dây nóng không?', 'Does argon react with a hot wire?')],
              [q('Sáng hơn mãi', 'They shine ever brighter'), q('Thiếu halogen thì có thêm ánh sáng ở đâu ra?', 'Where would extra light come from?')],
              [q('Kính xám dần lại', 'The glass slowly greys'), q('Không ai chở wolfram về thì nó bám lên vỏ.', 'With nothing to carry tungsten home, it settles on the wall.'), true],
              [q('Cả lô buồn quá, cùng nhau đình công, đòi trả cho đủ iodine thì mới chịu sáng lại', 'The whole batch feels so sad that it goes on strike until every bulb is given its fair share of iodine'), q('Bóng đèn có biết đình công không?', 'Can bulbs go on strike?')]
            ],
            q('Argon vẫn có ích: nó làm wolfram bốc hơi chậm hơn. Có điều nó không chở về được.', 'Argon still helps by slowing the evaporation. It just cannot carry anything back.'),
            { svg: figP2, alt: q('Bóng nhỏ và các chấm xanh nhạt.', 'A small bulb and pale blue dots.') }),
          mc('c10hl-p3', 'explain',
            q('Thợ sửa xe cầm bóng halogen bằng khăn giấy, không để ngón tay chạm vào vỏ. Vì sao?', 'A mechanic holds a halogen bulb in a paper towel so that no finger touches the wall. Why?'),
            [
              [q('Sợ bị điện giật', 'For fear of a shock'), q('Bóng còn nằm ngoài ổ thì có điện không?', 'Is there current in a loose bulb?')],
              [q('Vết mỡ của da nằm lại trên vỏ; đèn bật lên, chỗ đó nóng quá mức và vỏ có thể phồng hoặc nứt', 'Skin oil stays on the wall; once lit, that spot overheats and the wall may bulge or crack'), q('Lỡ chạm thì lau bằng cồn, chờ khô hẳn rồi mới lắp.', 'If it is touched, wipe with alcohol and let it dry fully before fitting.'), true],
              [q('Sợ iodine ngấm qua', 'In case iodine leaks'), q('Vỏ kín thì khí có ra được không?', 'Can gas get through a sealed wall?')],
              [q('Cho đẹp mắt khách', 'To impress customers'), q('Khách có đứng coi ngón tay của thợ không?', 'Do customers watch fingers?')]
            ],
            q('Có người bàn rằng tác hại không lớn như lời đồn, nhưng hãng đèn vẫn khuyên đừng chạm.', 'Some argue the harm is smaller than people say, yet makers still advise against touching.'),
            { svg: figP3, alt: q('Ngón tay sắp chạm vỏ bóng.', 'A finger about to touch the wall.') }),
          {
            id: 'c10hl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử W + I₂ ⇌ WI₂. Cho M của W là 184, M của I₂ là 254. Cần bao nhiêu miligam iodine để chở hết 9,2 mg wolfram?', 'Suppose W + I₂ ⇌ WI₂. Take M of W as 184 and M of I₂ as 254. How many milligrams of iodine carry all of 9.2 mg of tungsten?'),
            figure: { svg: figP4, alt: q('Hạt xám và hai hạt tím.', 'A grey dot and two purple dots.') },
            answer: 12.7, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 6.35, feedback: q('Con dùng M của một nguyên tử I. Ở đây là I₂.', 'You used M for one I atom. Here it is I₂.') },
              { value: 0.05, feedback: q('Đó là số milimol. Còn một bước nữa.', 'That is millimoles. One more step.') }
            ],
            wrongFeedback: q('9,2 mg W là bao nhiêu milimol?', 'How many millimoles is 9.2 mg of W?'),
            hint: q('n(I₂) = n(W), rồi m = n × M.', 'n(I₂) = n(W), then m = n × M.'),
            explain: q('Bóng thật chỉ cần rất ít halogen, vì nó được dùng đi dùng lại.', 'A real bulb needs very little halogen, since it is used over and over.')
          },
          {
            id: 'c10hl-p5', type: 'order', kind: 'predict',
            prompt: q('Một nguyên tử wolfram đi hết một vòng: xếp thứ tự.', 'One tungsten atom goes full circle: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Bốc hơi khỏi dây đang nóng trắng', 'It evaporates from the white-hot wire') },
              { text: q('Gặp iodine ở gần vỏ, thành hợp chất khí', 'It meets iodine near the wall and forms a gas') },
              { text: q('Hợp chất trôi về vùng rất nóng', 'The compound drifts to the very hot zone') },
              { text: q('Hợp chất rã ra, wolfram đậu lại', 'The compound splits and tungsten settles') }
            ],
            wrongFeedback: q('Nguyên tử đang ở đâu lúc đầu?', 'Where is the atom at the start?'),
            hint: q('Bay, gặp, trôi, rã.', 'Leave, meet, drift, split.'),
            explain: q('Iodine được thả ra lại đi đón nguyên tử khác.', 'The freed iodine goes off to fetch another atom.')
          },
          mc('c10hl-p6', 'compute',
            q('Đổi bóng halogen 50 W sang bóng LED 10 W, sáng ngang nhau. Mỗi ngày bật 5 giờ. Sau 30 ngày tiết kiệm được bao nhiêu điện?', 'You swap a 50 W halogen bulb for an equally bright 10 W LED. It is on 5 hours a day. How much energy is saved in 30 days?'),
            [
              [q('6 kWh', '6 kWh'), q('Lấy hiệu công suất nhân với tổng số giờ.', 'Multiply the power difference by the total hours.'), true],
              [q('60 kWh', '60 kWh'), q('Đếm lại số không khi đổi sang kilô.', 'Check the zeros when turning to kilo.')],
              [q('7,5 kWh', '7.5 kWh'), q('Đó là điện của bóng cũ. LED cũng ăn điện mà.', 'That is what the old one used. The LED uses some too.')],
              [q('0,2 kWh', '0.2 kWh'), q('Mới có một ngày thôi.', 'That is just one day.')]
            ],
            q('Nhân với số bóng trong nhà rồi nhân với giá điện, con sẽ thấy vì sao người ta đổi.', 'Multiply by the bulbs at home and the price of power, and you will see why people switch.'),
            { svg: figP6, alt: q('Cái bóng nhỏ.', 'A small bulb.') })
        ]
      },
      apply: {
        intro: q('Cái áo phủ lên đèn, bạn lượm banh, và chuyện đổi bóng trong nhà.', 'A shirt on a lamp, a ball collector and new bulbs for the house.'),
        questions: [
          mc('c10hl-a1', 'real-world',
            q('Lan thấy đèn bàn halogen chói quá nên em trai lấy cái áo phủ lên cho dịu. Áo bắt đầu có mùi khét. Lan nên làm gì?', 'The halogen desk lamp is too bright, so Lan’s little brother drapes a shirt over it. The shirt starts to smell scorched. What should Lan do?'),
            [
              [q('Kêu người lớn tắt điện ngay, đứng xa, không sờ vào bóng', 'Call an adult to cut the power at once, stay back and do not touch the bulb'), q('Vải đang âm ỉ có thể bùng cháy, còn vỏ bóng thì nóng rẫy.', 'Smouldering cloth can burst into flame, and the bulb is scorching.'), true],
              [q('Để thêm chút cho áo khô', 'Leave it to dry the shirt'), q('Mùi khét nghĩa là vải đang làm sao?', 'What does a scorched smell mean?')],
              [q('Tạt ly nước vào đèn', 'Throw water on the lamp'), q('Nước gặp ổ điện và kính nóng thì sao?', 'Water on hot glass and live wires?')],
              [q('Khen em có khiếu thời trang rồi may thêm cho cái đèn một chiếc quần và đôi vớ cùng màu', 'Praise his sense of fashion and sew the lamp some matching trousers and a nice pair of socks'), q('Đèn có lạnh đâu mà cần mặc đồ?', 'Is the lamp cold?')]
            ],
            q('Đèn chói thì xoay hướng khác, hoặc đổi bóng nhỏ hơn. Đừng phủ gì lên đèn nóng.', 'If a lamp glares, turn it away or fit a weaker bulb. Never cover a hot lamp.'),
            { svg: figA1, alt: q('Tấm vải xanh phủ lên đèn bàn.', 'Blue cloth over a desk lamp.') }),
          mc('c10hl-a2', 'connect',
            q('Ở sân quần vợt, một bạn đi lượm banh văng ra mép sân, đem về đổ vào giỏ cạnh người phát banh, rồi lại đi lượm tiếp. Giống điều gì trong bài?', 'At a tennis court a helper picks up balls that flew to the edges, tips them into the basket by the server and goes out for more. What in the lesson is this like?'),
            [
              [q('Dây tóc phát sáng', 'The wire giving light'), q('Có gì trong sân nóng tới mức phát sáng không?', 'Is anything on court glowing hot?')],
              [q('Vỏ thạch anh chịu nóng', 'Quartz standing the heat'), q('Hàng rào sân có bị nung không?', 'Is the fence being heated?')],
              [q('Argon không phản ứng', 'Argon not reacting'), q('Bạn đó đứng yên hay làm việc luôn tay?', 'Is the helper idle or busy?')],
              [q('Kẻ đón ở nơi xa, nhả ở nơi gần, bản thân chẳng hao đi nên làm được mãi', 'Someone who collects far away, lets go close in and is never used up, so can go on and on'), q('Máu chở oxygen cũng theo kiểu đón rồi nhả như vậy.', 'Blood carries oxygen by the same collect-and-release trick.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bạn lượm banh nhìn thấy banh, còn phân tử thì va nhau tình cờ.', 'The picture breaks at one point: the helper sees the balls, while molecules just bump by chance.'),
            { svg: figA2, alt: q('Sân có lưới, banh vàng và cái giỏ.', 'A court with a net, yellow balls and a basket.') }),
          {
            id: 'c10hl-a3', type: 'open', kind: 'explain',
            prompt: q('Mẹ muốn thay hết đèn halogen trong nhà bằng LED. Ba nói: “Bóng còn sáng mà bỏ thì phí.” Con góp ý thế nào?', 'Mum wants to replace every halogen bulb at home with LEDs. Dad says, “They still work. What a waste.” What do you suggest?'),
            figure: { svg: figA3, alt: q('Bóng đèn, dấu đúng và dấu sai.', 'A bulb, a tick and a cross.') },
            points: [
              q('LED sáng ngang vậy mà ăn điện ít hơn nhiều.', 'An LED gives the same light for far less power.'),
              q('Đổi trước những bóng bật nhiều giờ nhất.', 'First swap the bulbs that are on the longest.'),
              q('Bóng ít dùng thì xài hết; bóng hỏng bỏ đúng chỗ.', 'Use up the rarely lit ones; bin dead bulbs properly.')
            ],
            model: q('Con nói: “Ba mẹ đều có lí. Đèn phòng khách bật cả tối thì đổi trước, vài tháng là tiền điện bù lại. Đèn nhà kho một tuần bật có mấy phút, để đó xài tới khi hư. Con lấy giấy ghi mỗi đèn bật mấy tiếng nha.”', 'I say, “You are both right. The living room lamp is on all evening, so change that first and the bill pays it back in months. The storeroom one is on a few minutes a week, so keep it till it dies. I will note how long each is on.”'),
            explain: q('Con số bao giờ cũng dễ thuyết phục hơn lời cãi.', 'Numbers always persuade better than arguing.')
          }
        ],
        mission: q('Lập bảng: mỗi đèn trong nhà loại gì, mấy W, mỗi ngày bật mấy giờ. Nhân ra xem đèn nào ăn điện nhiều nhất.', 'Make a table: each lamp’s type, its W and hours a day. Multiply to find which one uses the most.')
      },
      review: {
        cards: [
          { id: 'c10hl-r1', front: q('Dây tóc làm bằng gì?', 'What is the filament made of?'), back: q('Wolfram.', 'Tungsten.') },
          { id: 'c10hl-r2', front: q('Vì sao bóng cũ bị xám kính?', 'Why does an old bulb go grey?'), back: q('Wolfram bốc hơi rồi bám lên kính.', 'Tungsten evaporates and settles on the glass.') },
          { id: 'c10hl-r3', front: q('Halogen trong bóng làm gì?', 'What does the halogen do?'), back: q('Chở wolfram về lại dây tóc.', 'Carries tungsten back to the filament.') },
          { id: 'c10hl-r4', front: q('Vì sao bóng halogen nhỏ?', 'Why are halogen bulbs small?'), back: q('Để vỏ đủ nóng cho chu trình chạy.', 'To keep the wall hot enough for the cycle.') },
          { id: 'c10hl-r5', front: q('Đèn halogen chói quá thì sao?', 'What if a halogen lamp glares?'), back: q('Xoay hướng khác, đừng phủ vải.', 'Turn it away; never cover it.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
