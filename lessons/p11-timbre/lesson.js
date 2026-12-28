/* Lesson: p11-timbre — Âm sắc, hoạ âm và giọng nói (Vật lí 11, mở rộng chương Sóng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-timbre/recipe'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }
  function str(x, y, w, n, amp, c) { var d = 'M' + x + ',' + y, i, p = w / n; for (i = 0; i < n; i++) d += ' Q' + (x + p * (i + 0.5)).toFixed(1) + ',' + (y + (i % 2 ? amp : -amp)) + ' ' + (x + p * (i + 1)).toFixed(1) + ',' + y; return path(d, c, 4); }
  function bars(x, h, c) { return h.map(function (v, i) { return '<rect x="' + (x + i * 13) + '" y="' + (92 - v) + '" width="9" height="' + v + '" fill="' + (i ? c : BL) + '"/>'; }).join('') + path('M' + (x - 4) + ',94 H' + (x + h.length * 13), INK, 3); }
  function phone(x) { return rect(x - 15, 32, 30, 62, '#1e293b', 5) + rect(x - 10, 40, 20, 40, '#bae6fd', 2); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(str(58, 64, 48, 1, 26, BL) + path('M58,64 H106', GY, 2) + sep(122) + rect(138, 58, 62, 12, '#fcd34d', 5) + sep(216) + big(308, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figWhole = centred(str(56, 66, 90, 1, 50, BL), 99);
  var figParts = centred(str(56, 46, 90, 2, 24, OR) + str(56, 80, 90, 3, 24, GN), 99);
  var figCount = centred(bars(60, [56, 38, 26, 18, 10], OR), 110);

  /* learning part 2 */
  var figRecipe = centred(bars(58, [54, 14, 32, 8], OR) + sep(122) + bars(140, [54, 44, 18, 30], GN), 77);
  var figBox = centred('<path d="M62,64 Q62,42 80,42 Q88,50 98,42 Q120,42 120,64 Q120,88 98,88 Q88,78 80,88 Q62,88 62,64 Z" fill="#d97706" stroke="' + INK + '" stroke-width="3"/><circle cx="96" cy="65" r="8" fill="#451a03"/>', 109);
  var figStart = centred(path('M56,92 L66,38 L122,90', RD, 5) + sep(138) + path('M154,92 L180,46 H208 L222,92', GN, 5), 61);

  /* learning part 3 */
  var figVoice = centred(ball(80, 64, 26, '#fed7aa') + ball(71, 56, 2, INK) + ball(89, 56, 2, INK) + '<ellipse cx="80" cy="76" rx="9" ry="7" fill="#7f1d1d"/>' + path('M116,54 Q124,64 116,74', GY, 4), 113);
  var figMachine = centred(phone(74) + sep(106) + bars(126, [50, 26, 40, 14], OR), 82);

  /* questions */
  var figC1 = card(path('M56,64 H124', INK, 4) + ball(116, 50, 7, '#fed7aa') + sep(142) + big(270, 84, '?', RED, 54), 126);
  var figC2 = card(phone(74) + sep(106) + big(254, 84, '?', RED, 54), 126);
  var figP1 = card(rect(56, 58, 66, 12, '#fcd34d', 5) + sep(138) + big(268, 84, '?', RED, 54), 126);
  var figP2 = card(bars(60, [54], OR) + sep(92) + big(246, 84, '?', RED, 54), 126);
  var figP3 = card(ball(80, 64, 26, '#fed7aa') + path('M80,54 V66 M74,40 L86,60', RD, 4) + sep(122) + big(260, 84, '?', RED, 54), 126);
  var figP4 = card(str(56, 66, 60, 1, 40, BL) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M64,92 V46 M82,92 V60 M100,92 V72', OR, 8) + path('M54,94 H112', INK, 3) + sep(128) + big(264, 84, '?', RED, 54), 126);
  var figA1 = card(phone(74) + path('M100,46 L110,40 M102,58 H114', RD, 4) + sep(128) + big(264, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M56,52 H116 Q116,92 98,92 H74 Q56,92 56,52 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' + path('M74,44 Q68,38 74,32 M96,44 Q90,38 96,32', GY, 3) + sep(134) + big(266, 84, '?', RED, 54), 126);
  var figA3 = card(person(72, '#f9a8d4') + sep(98) + big(248, 84, '?', RED, 54), 126);
  var figSummary = centred(str(56, 66, 60, 1, 40, BL) + sep(132) + bars(152, [54, 32, 22, 12], OR), 70);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-timbre',
    version: 1,
    minutes: 45,
    summary: q('Một nốt nhạc là nhiều tần số vang cùng lúc. Âm cơ bản cho độ cao, các hoạ âm mạnh yếu ra sao thì cho âm sắc.', 'A musical note is many frequencies at once. The fundamental sets the pitch; how strong each overtone is gives the timbre.'),
    terms: [q('âm sắc', 'timbre'), q('âm cơ bản', 'fundamental'), q('hoạ âm', 'overtone'), q('độ cao', 'pitch')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Toppy - Ứng dụng học trực tuyến từ lớp 1 -12', verified: '2026-12-27', title: q('Đặc trưng sinh lí của âm', 'What we hear in a sound (Vietnamese)'), url: 'https://www.youtube.com/watch?v=It2NYyot62E' },
      { kind: 'video', lang: 'en', source: 'Audio University', verified: '2026-12-27', title: q('Vì sao mỗi nhạc cụ một tiếng? (tiếng Anh)', 'Why do instruments sound different?'), url: 'https://www.youtube.com/watch?v=GLnrysQ1Erg' }
    ],
    steps: {
      hook: {
        scenario: q('Sau tấm màn, đàn guitar rồi tới cây sáo chơi cùng một nốt La, to như nhau, dài như nhau.', 'Behind a curtain a guitar and then a flute play the same A, just as loud and just as long.'),
        prompt: q('Không nhìn thấy, sao con vẫn biết món nào là món nào?', 'You cannot see them. How can you tell which is which?'),
        figure: { svg: figHook, alt: q('Dây đàn và cây sáo.', 'A string and a flute.') },
        options: [
          { text: q('Vì sáo luôn chơi nốt cao hơn đàn', 'Because a flute always plays higher') },
          { text: q('Vì tiếng sáo bay nhanh hơn tới tai', 'Because flute sound travels faster to the ear') },
          { text: q('Vì trong mỗi tiếng có nhiều tần số, pha theo tỉ lệ khác nhau', 'Because each sound mixes many frequencies in its own proportions') }
        ],
        answer: 2,
        reveal: q('Dây đàn hay cột khí không chỉ rung một kiểu. Nó rung cả khối, đồng thời rung theo từng nửa, từng phần ba. Mỗi kiểu cho một tần số. Hai nhạc cụ có cùng tần số thấp nhất nên cùng nốt, nhưng các tần số cao hơn thì mạnh yếu khác nhau.', 'A string or a column of air does not shake in one way. It shakes as a whole and also in halves and thirds, all together. Each way gives a frequency. Both instruments share the lowest one, so the note is the same, but the higher ones differ in strength.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-timbre/recipe',
        tasks: [
          { id: 'p11am-t1', auto: true, text: q('Mở Đổi cái gì của tiếng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What changes. Get 4 cases right on the first guess.') },
          { id: 'p11am-t2', auto: true, text: q('Mở Có trong tiếng đàn không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is it in the sound. Get 4 cases right on the first guess.') },
          { id: 'p11am-t3', auto: false, text: q('Hát giữ một nốt rồi đổi dần từ “u” sang “a” sang “i”. Để tay lên má xem miệng đổi hình ra sao. Kể rồi đánh dấu.', 'Hold one note and slide from “oo” to “ah” to “ee”. Rest a hand on your cheek to feel the mouth change shape. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bên trong một nốt', 'Inside one note'), items: [
              { svg: figWhole, alt: q('Dây rung thành một khúc.', 'A string shaking in one piece.'), text: q('Cả dây rung thành **một khúc**. Đó là **âm cơ bản**, tần số f, cho con nghe **độ cao** của nốt.', 'The whole string shakes in **one piece**. That is the **fundamental**, frequency f, which sets the **pitch**.') },
              { svg: figParts, alt: q('Dây rung thành hai khúc, ba khúc.', 'A string in two parts and in three.'), text: q('Cùng lúc, dây còn rung thành **hai, ba, bốn khúc**. Đó là các **hoạ âm**: 2f, 3f, 4f…', 'At once it also shakes in **two, three, four parts**. These are the **overtones**: 2f, 3f, 4f…') },
              { svg: figCount, alt: q('Năm cột thấp dần.', 'Five bars, each lower.'), text: q('Vẽ độ mạnh của từng tần số thành cột, ta được **bảng công thức** của tiếng ấy, gọi là **phổ**.', 'Draw the strength of each frequency as a bar and you get the sound’s **recipe**, called a **spectrum**.') }
          ] },
          { type: 'check', question: mc('p11am-c1', 'predict',
            q('Gảy dây đàn ở sát đầu dây thay vì giữa dây, cùng một nốt. Nghe khác thế nào?', 'Pluck a string near its end instead of the middle, on the same note. How does it differ?'),
            [
              [q('Thấp hơn, vì đoạn dây ấy ngắn', 'Lower, as that bit is short'), q('Lúc rung thì chỉ đoạn ấy hay cả dây?', 'Does just that bit shake, or the whole string?')],
              [q('Sắc và chói hơn, vì các tần số cao mạnh lên', 'Sharper and brighter, as the high frequencies get stronger'), q('Kéo lệch sát đầu dây thì dây gập nhọn, nhiều kiểu rung nhỏ cùng nổi lên.', 'Pulled near the end the string bends sharply, stirring up many small patterns.'), true],
              [q('Không khác gì, vì cùng một dây thì chỉ có một thứ tiếng', 'No different, because a single string can make just one kind of sound'), q('Con thử gảy hai chỗ trên dây thun căng xem.', 'Try two spots on a stretched rubber band.')],
              [q('Cao lên một quãng', 'Higher by a step'), q('Muốn nốt cao lên thì phải đổi độ dài hay độ căng?', 'To raise the note, must you change length or tightness?')]
            ],
            q('Người chơi guitar đổi chỗ gảy ngay trong bài: gần giữa thì êm, gần cầu đàn thì sắc.', 'Guitarists shift the plucking spot mid-song: near the middle for a soft sound, near the bridge for a sharp one.'),
            { svg: figC1, alt: q('Ngón tay gảy gần đầu dây.', 'A finger near the end of a string.') }) },
          { type: 'chain', title: q('Cái gì làm nên nét riêng?', 'What gives a sound its character?'), items: [
              { svg: figRecipe, alt: q('Hai bộ cột cùng cột đầu, khác các cột sau.', 'Two sets of bars, alike at first and different after.'), text: q('Cùng cột đầu mà **các cột sau khác nhau** thì cùng nốt, khác **âm sắc**.', 'The first bar alike and **the others different** means one note with different **timbre**.') },
              { svg: figBox, alt: q('Thân đàn có lỗ tròn.', 'A guitar body with a round hole.'), text: q('**Thùng đàn** rung theo dây. Nó làm **vài tần số to lên** hơn hẳn, nên mỗi cây đàn một giọng.', 'The **body** shakes with the string. It makes **some frequencies much louder**, so each guitar has its own voice.') },
              { svg: figStart, alt: q('Một đường vọt lên rồi tắt, một đường lên từ từ.', 'One line leaps and fades; one rises slowly.'), text: q('Tai còn nghe cách tiếng **bắt đầu và tắt**: đàn gảy thì bật rồi lịm, sáo thì ngân đều.', 'The ear also hears how a sound **starts and fades**: a plucked string snaps and dies, a flute holds steady.') }
          ] },
          { type: 'check', question: mc('p11am-c2', 'explain',
            q('Loa điện thoại bé tí, gần như không phát nổi tiếng trầm. Sao con vẫn nghe ra giọng bố trầm?', 'A phone speaker is tiny and can hardly make low sounds. How do you still hear that Dad’s voice is deep?'),
            [
              [q('Vì điện thoại tự thêm loa trầm khi gọi', 'Because the phone adds a bass speaker for calls'), q('Trong máy có chỗ cho cái loa to không?', 'Is there room for a big speaker inside?')],
              [q('Vì giọng bố không có tần số thấp nào', 'Because his voice has no low frequencies'), q('Đứng cạnh bố thì con nghe có trầm không?', 'Standing next to him, is it deep?')],
              [q('Vì não nghe các tần số cao cách đều nhau rồi tự đoán ra âm thấp nhất', 'Because the brain hears evenly spaced higher frequencies and works out the lowest one'), q('Các tần số ấy là bội của cùng một số, nên não lần ra được.', 'They are multiples of one number, so the brain can trace it.'), true],
              [q('Vì con nhớ mặt bố', 'Because you remember his face'), q('Người lạ giọng trầm gọi tới, con có nhận ra là trầm không?', 'If a deep-voiced stranger rang, could you tell?')]
            ],
            q('Loa nhỏ nào cũng nhờ mẹo này của não. Nghe bằng loa to thì tiếng trầm dày và ấm hơn hẳn.', 'Small speakers all lean on this trick of the brain. On a large speaker the bass is far fuller and warmer.'),
            { svg: figC2, alt: q('Chiếc điện thoại.', 'A phone.') }) },
          { type: 'chain', title: q('Giọng người và máy', 'Voices and machines'), items: [
              { svg: figVoice, alt: q('Khuôn mặt há miệng nói.', 'A face with its mouth open.'), text: q('**Dây thanh** tạo ra tiếng, **họng, miệng, mũi** lọc lại. Đổi hình miệng thì ra a, i, u.', 'The **vocal folds** make the sound; **throat, mouth and nose** filter it. New mouth shape, new vowel.') },
              { svg: figMachine, alt: q('Điện thoại và bảng cột.', 'A phone and a set of bars.'), text: q('Máy đọc được phổ nên **nhận ra giọng**. Nó cũng **bắt chước giọng** được, chỉ từ một đoạn ghi âm.', 'Machines read the spectrum, so they **recognise voices**. They can also **copy a voice** from a recording.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Dây đàn lí tưởng cho hoạ âm là bội tròn. Trống, chuông thì không tròn như vậy nên khó nghe ra nốt.', 'An ideal string gives whole multiples. Drums and bells do not, so their note is harder to pick out.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: đổi tần số thấp nhất, đổi độ mạnh, hay đổi tỉ lệ?', 'Ask: is it the lowest frequency, the strength, or the mix?') },
        keyPoints: [
          { svg: figWhole, alt: q('Dây rung một khúc.', 'A string in one piece.'), text: q('Âm cơ bản quyết định độ cao.', 'The fundamental sets the pitch.') },
          { svg: figParts, alt: q('Dây rung hai khúc, ba khúc.', 'A string in two and three parts.'), text: q('Hoạ âm: gấp hai, gấp ba, gấp bốn.', 'Overtones: two, three, four times.') },
          { svg: figRecipe, alt: q('Hai bộ cột khác nhau.', 'Two different sets of bars.'), text: q('Tỉ lệ các hoạ âm làm nên âm sắc.', 'The mix of overtones makes the timbre.') }
        ],
        links: [
          { lesson: 'p11-standing', note: q('Con đã biết dây rung được thành một, hai, ba khúc. Bài này cho thấy nó làm tất cả các kiểu ấy cùng một lúc.', 'You know a string can shake in one, two or three parts. This lesson shows that it does them all at once.') }
        ]
      },
      practice: {
        questions: [
          mc('p11am-p1', 'find-error',
            q('Sáo và đàn cùng chơi nốt La 440 Hz. Bạn con nói: “Nghe khác vì sáo cao hơn.” Nhầm ở đâu?', 'A flute and a guitar both play A at 440 Hz. Your friend says: “They differ because the flute is higher.” Where is the slip?'),
            [
              [q('Đàn mới là thứ phát ra nốt cao hơn trong hai món ấy', 'It is the guitar that gives the higher note of the two'), q('Cả hai cùng ghi bao nhiêu héc?', 'What is the figure for both?')],
              [q('Hai món ấy nghe giống hệt nhau, không phân biệt được', 'The two sound just the same, with no way to tell'), q('Nhắm mắt con có nhận ra sáo không?', 'With your eyes shut, can you spot a flute?')],
              [q('Khác nhau vì một món làm bằng gỗ nên tiếng to hơn hẳn', 'They differ since one is made of wood and so is far louder'), q('Vặn nhỏ lại cho bằng nhau thì có thành giống không?', 'Turn one down to match. Do they become alike?')],
              [q('Cùng nốt thì độ cao như nhau, chỉ khác phần hoạ âm', 'On one note the pitch is equal; the overtones differ'), q('Phần hoạ âm chính là chữ kí của nhạc cụ.', 'The overtones are the instrument’s signature.'), true]
            ],
            q('Dàn nhạc lên dây theo một nốt La chung, nhờ độ cao thì so được giữa các nhạc cụ rất khác nhau.', 'An orchestra tunes to one shared A, as pitch can be compared across very different instruments.'),
            { svg: figP1, alt: q('Cây sáo.', 'A flute.') }),
          mc('p11am-p2', 'what-if',
            q('Nếu lọc bỏ hết hoạ âm, chỉ chừa lại âm cơ bản của mỗi nhạc cụ thì sao?', 'What if you filtered out all the overtones and left just the fundamental of each instrument?'),
            [
              [q('Không còn nghe thấy gì nữa', 'You would hear nothing'), q('Âm cơ bản có phải là một âm nghe được không?', 'Is the fundamental itself a sound you can hear?')],
              [q('Tiếng nào cũng hay hơn', 'They would all sound better'), q('Bỏ hết gia vị thì món ăn ngon hơn không?', 'Is a dish better with all its spices removed?')],
              [q('Nghe na ná nhau, như tiếng “tuuu” trơn tuột', 'They would sound much alike, a smooth plain “tooo”'), q('Còn lại chỉ là một sóng đều đặn.', 'What is left is one plain, even wave.'), true],
              [q('Nốt nào cũng thấp xuống', 'Each note would drop'), q('Độ cao do âm nào quyết định?', 'Which part sets the pitch?')]
            ],
            q('Vẫn còn sót lại chút khác biệt ở cách tiếng bắt đầu và tắt đi. Âm thoa phát ra gần đúng kiểu tiếng trơn này.', 'A little difference would remain in how each sound starts and fades. A tuning fork makes nearly this plain sound.'),
            { svg: figP2, alt: q('Một cột duy nhất.', 'A single bar.') }),
          mc('p11am-p3', 'explain',
            q('Bịt mũi rồi nói “măng non”, giọng đổi hẳn mà nốt vẫn vậy. Vì sao?', 'Pinch your nose and say “morning moon”. The voice changes, the note does not. Why?'),
            [
              [q('Vì bịt mũi thì dây thanh bị khô đi, nên rung chậm lại và yếu hơn rất nhiều', 'Because with the nose pinched the vocal folds dry out, so they shake far more slowly and weakly'), q('Rung chậm lại thì nốt có giữ nguyên không?', 'If they shook slower, would the note stay?')],
              [q('Vì dây thanh rung như cũ, chỉ có đường cộng hưởng qua mũi bị chặn', 'Because the vocal folds shake as before and just the echoing path through the nose is shut'), q('Mũi, họng, miệng là những hốc lọc tiếng.', 'Nose, throat and mouth are chambers that filter sound.'), true],
              [q('Vì tai con cũng bị bịt theo', 'Because your ears get blocked too'), q('Người khác nghe con nói có thấy khác không?', 'Do others hear the change as well?')],
              [q('Vì con cố ý nói giọng khác', 'Because you put on a voice'), q('Thử nói thật tự nhiên xem có hết khác không?', 'Speak as naturally as you can. Does it go away?')]
            ],
            q('Bị cảm, giọng nghẹt cũng vì vậy. Riêng khàn tiếng là do dây thanh sưng, nên cần nghỉ nói và uống đủ nước.', 'A blocked nose gives the same effect. Hoarseness is different: the vocal folds are swollen, so rest your voice and drink enough.'),
            { svg: figP3, alt: q('Khuôn mặt bị bịt mũi.', 'A face with a pinched nose.') }),
          {
            id: 'p11am-p4', type: 'numeric', kind: 'compute',
            prompt: q('Dây đàn có âm cơ bản 185 Hz. Lúc dây rung thành bốn khúc thì tần số là bao nhiêu Hz?', 'A string has a fundamental of 185 Hz. What is the frequency, in Hz, when it shakes in four parts?'),
            figure: { svg: figP4, alt: q('Dây đàn đang rung.', 'A string shaking.') },
            answer: 740, tolerance: 0, unit: q('Hz', 'Hz'),
            commonErrors: [
              { value: 555, feedback: q('Con nhân mấy lần? Đếm lại số khúc xem.', 'How many times did you multiply? Count the parts again.') },
              { value: 189, feedback: q('Con cộng. Mỗi thêm một khúc thì tần số thêm bao nhiêu?', 'You added. How much does each extra part add?') }
            ],
            wrongFeedback: q('Rung thành hai khúc thì tần số gấp đôi.', 'Two parts means double the frequency.'),
            hint: q('Bốn khúc thì gấp bốn.', 'Four parts means four times.'),
            explain: q('185 × 4 = 740 Hz. Mỗi khúc ngắn bằng một phần tư dây nên rung nhanh gấp bốn.', '185 × 4 = 740 Hz. Each part is a quarter of the string, so it shakes four times as fast.')
          },
          {
            id: 'p11am-p5', type: 'order', kind: 'predict',
            prompt: q('Máy nhận ra giọng ai đang nói. Xếp các bước.', 'A machine recognises who is speaking. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Micro đổi rung động của không khí thành tín hiệu điện', 'A microphone turns shaking air into an electric signal') },
              { text: q('Cắt tín hiệu thành từng mẩu rất ngắn', 'Cut the signal into very short slices') },
              { text: q('Tính xem mỗi mẩu có những tần số nào', 'Work out which frequencies each slice holds') },
              { text: q('So với mẫu giọng đã lưu', 'Compare with the stored voice') }
            ],
            wrongFeedback: q('Muốn cắt tín hiệu thì phải có tín hiệu trước.', 'You need a signal before you can cut it.'),
            hint: q('Thu, cắt, tính, so.', 'Record, cut, work out, compare.'),
            explain: q('Phải cắt ngắn vì giọng nói đổi liên tục. Mỗi mẩu chỉ chừng vài phần trăm giây.', 'The slices are short because speech changes all the time. Each lasts just a few hundredths of a second.')
          },
          mc('p11am-p6', 'compute',
            q('Máy đo thấy một tiếng đàn có ba hoạ âm liền nhau: 600, 800 và 1000 Hz. Âm cơ bản bao nhiêu?', 'A meter shows three neighbouring overtones in a string’s sound: 600, 800 and 1000 Hz. What is the fundamental?'),
            [
              [q('200 Hz', '200 Hz'), q('Hai bậc liền nhau cách nhau đúng bằng âm cơ bản.', 'Neighbours are one fundamental apart.'), true],
              [q('600 Hz', '600 Hz'), q('800 có phải bội tròn của 600 không?', 'Is 800 a whole multiple of 600?')],
              [q('400 Hz', '400 Hz'), q('Con lấy bậc đầu và bậc cuối. Giữa chúng có mấy bước?', 'You used the first and last. How many steps lie between?')],
              [q('100 Hz', '100 Hz'), q('Nếu vậy giữa 600 và 800 phải còn bậc nào nữa?', 'Then what should lie between 600 and 800?')]
            ],
            q('Tức là máy bắt được bậc thứ ba, thứ tư và thứ năm. Não con cũng làm phép này mà không hay biết.', 'So the meter caught the third, fourth and fifth. Your brain does this sum without telling you.'),
            { svg: figP6, alt: q('Ba vạch tần số.', 'Three frequency lines.') })
        ]
      },
      apply: {
        intro: q('Cuộc gọi giả giọng mẹ, tô phở, và đoạn ghi âm.', 'A call in a fake voice, a bowl of soup, and a recording.'),
        questions: [
          mc('p11am-a1', 'real-world',
            q('Số lạ gọi tới, đúng y giọng mẹ, vừa khóc vừa nói: “Mẹ bị tai nạn, đọc mã ngân hàng vừa gửi cho mẹ ngay.” Con làm gì?', 'An unknown number rings. It is Mum’s voice exactly, crying: “I have had an accident. Read me the bank code just sent, now.” What do you do?'),
            [
              [q('Cúp máy, gọi lại số mẹ con vẫn lưu', 'Hang up and ring the number you have saved for Mum'), q('Giọng nói bây giờ máy bắt chước được, số đã lưu thì khó giả hơn.', 'Machines can copy a voice now. A saved number is harder to fake.'), true],
              [q('Đọc mã ngay vì nghe đúng là giọng mẹ rồi, cứu người trước', 'Read out the code at once: it is surely her voice, and help comes first'), q('Bây giờ giọng nói có còn chứng minh được là ai không?', 'Does a voice still prove who is calling?')],
              [q('Giữ máy hỏi chuyện cho tới khi biết chắc', 'Stay on and chat until you are sure'), q('Kẻ gian có muốn con giữ máy lâu không?', 'Would a crook want you to stay on the line?')],
              [q('Nhắn mã qua tin nhắn cho an toàn', 'Text the code, which is safer'), q('Mã tới tay ai thì cũng mất tiền như nhau, đúng không?', 'Whichever way it goes, who ends up with the code?')]
            ],
            q('Không ai trong nhà cần con đọc mã qua điện thoại. Gọi lại không được thì tìm người lớn khác. Cả nhà nên đặt sẵn một câu hỏi bí mật.', 'No one at home needs you to read a code over the phone. If she does not answer, find another adult. Agree on a secret question at home.'),
            { svg: figA1, alt: q('Điện thoại đang reo.', 'A ringing phone.') }),
          mc('p11am-a2', 'connect',
            q('Hai quán cùng nấu phở bò, cùng xương, cùng bánh. Quán này nhiều quế, quán kia nhiều gừng, nếm là biết ngay. Giống điều gì trong bài?', 'Two shops cook beef noodle soup with the same bones and noodles. One uses more cinnamon, the other more ginger, and one sip tells you which. What in the lesson is this like?'),
            [
              [q('Vặn loa lớn lên một nấc', 'Turning up the speaker'), q('Tô lớn hơn thì vị có đổi không?', 'Does a larger bowl change the taste?')],
              [q('Dây căng hơn thì nốt cao hơn', 'A tighter string gives a higher note'), q('Hai quán khác món hay cùng món?', 'Are the dishes different, or the same?')],
              [q('Micro đổi rung động thành điện', 'A microphone turning shaking into electricity'), q('Đó là đổi sang dạng khác. Ở đây có gì được pha?', 'That is a change of form. What is being mixed here?')],
              [q('Cùng nốt mà hoạ âm mạnh yếu khác nhau', 'One note with overtones of different strengths'), q('Nền giống nhau, phần pha thêm làm nên nét riêng.', 'The base is the same; what is mixed in gives the character.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: gia vị thì thêm tuỳ ý. Hoạ âm của dây đàn chỉ được là bội tròn của âm cơ bản.', 'The picture breaks at one point: a cook may add any spice. A string’s overtones must be whole multiples of the fundamental.'),
            { svg: figA2, alt: q('Tô phở nóng.', 'A hot bowl of soup.') }),
          {
            id: 'p11am-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nghe lại đoạn ghi âm rồi không dám đọc bài nữa: “Giọng tớ nghe ghê quá.” Con nói gì?', 'Your friend plays back a recording and will not read aloud any more: “My voice sounds awful.” What do you say?'),
            figure: { svg: figA3, alt: q('Một bạn học sinh.', 'A student.') },
            points: [
              q('Bình thường mình nghe giọng mình qua cả xương.', 'We hear our own voice through bone as well.'),
              q('Bản ghi thiếu phần trầm ấy nên nghe lạ.', 'A recording lacks that low part, so it is odd.'),
              q('Người khác vẫn nghe giọng ấy và thấy bình thường.', 'Others hear that voice daily and find it fine.')
            ],
            model: q('Tớ nghe giọng mình ghi âm cũng thấy kì. Lúc nói, tiếng còn truyền qua xương đầu vào tai nên mình nghe trầm hơn. Máy ghi thiếu phần đó. Tụi tớ nghe giọng cậu mỗi ngày, có thấy ghê đâu, nghe là biết cậu liền. Cậu đọc tiếp đi, tớ thích nghe.', 'Mine sounds odd to me too. When we speak, sound also travels through the skull, so we hear ourselves deeper. A recording misses that part. We hear your voice daily and it is not awful at all; I know it is you at once. Do keep reading, I like listening.'),
            explain: q('Ca sĩ và phát thanh viên cũng phải nghe lại nhiều lần mới quen với giọng ghi âm của mình.', 'Singers and newsreaders have to listen many times too before they get used to their recorded voice.')
          }
        ],
        mission: q('Căng một sợi thun quanh hộp rỗng rồi quanh quyển sách dày. Gảy cả hai, so tiếng. Sau đó gảy ở giữa rồi gảy sát mép hộp. Cả nhà nhắm mắt đoán xem con gảy chỗ nào. Đeo kính hay quay mặt đi phòng khi thun đứt.', 'Stretch a rubber band round an empty box, then round a thick book. Pluck both and compare. Then pluck in the middle and near the edge. Let the family guess with eyes shut. Wear glasses or look away in case the band snaps.')
      },
      review: {
        cards: [
          { id: 'p11am-r1', front: q('Độ cao của nốt do đâu?', 'What sets the pitch?'), back: q('Âm cơ bản, tần số thấp nhất.', 'The fundamental, the lowest frequency.') },
          { id: 'p11am-r2', front: q('Hoạ âm là gì?', 'What are overtones?'), back: q('Các tần số gấp hai, ba, bốn lần âm cơ bản.', 'Frequencies two, three, four times the fundamental.') },
          { id: 'p11am-r3', front: q('Âm sắc do đâu?', 'What makes the timbre?'), back: q('Mỗi hoạ âm mạnh yếu ra sao, và cách tiếng bắt đầu.', 'How strong each overtone is, and how the sound starts.') },
          { id: 'p11am-r4', front: q('Giọng a và i khác nhau nhờ đâu?', 'What makes “ah” and “ee” differ?'), back: q('Miệng đổi hình nên lọc tiếng khác đi.', 'The mouth changes shape and filters differently.') },
          { id: 'p11am-r5', front: q('Nghe giọng quen đòi mã thì sao?', 'A familiar voice asks for a code?'), back: q('Cúp máy, gọi lại số đã lưu.', 'Hang up and ring the saved number.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
