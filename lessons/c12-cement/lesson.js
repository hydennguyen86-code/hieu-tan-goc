/* Lesson: c12-cement — Xi măng, bê tông: hydrat hoá, keo C–S–H, môi trường kiềm (Hoá học 12, nhóm IIA, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-cement/pour-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', CE = '#cbd5e1', WA = '#7dd3fc', ST = '#a16207', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function drip(x, y) { return '<path d="M' + x + ',' + (y - 12) + ' Q' + (x + 11) + ',' + (y + 2) + ' ' + (x + 7) + ',' + (y + 8) + ' Q' + x + ',' + (y + 14) + ' ' + (x - 7) + ',' + (y + 8) + ' Q' + (x - 11) + ',' + (y + 2) + ' ' + x + ',' + (y - 12) + ' Z" fill="' + WA + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function waves(x, y, w) { return path('M' + x + ',' + y + ' Q' + (x + w / 6) + ',' + (y - 9) + ' ' + (x + w / 3) + ',' + y + ' Q' + (x + w / 2) + ',' + (y + 9) + ' ' + (x + 2 * w / 3) + ',' + y + ' Q' + (x + 5 * w / 6) + ',' + (y - 9) + ' ' + (x + w) + ',' + y, BL, 4); }
  function stones() { return ball(78, 60, 9, GY) + ball(104, 74, 9, GY) + ball(126, 56, 8, GY) + ball(80, 82, 4, '#fde047') + ball(102, 53, 4, '#fde047') + ball(124, 80, 4, '#fde047'); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(88, 34, 26, 58, CE, 2) + waves(58, 48, 26) + waves(118, 48, 26) + path('M58,94 H144', ST, 5) + sep(166) + big(283, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figMix = centred(rect(60, 42, 82, 50, CE, 4) + stones(), 99);
  var figReact = centred(rect(60, 54, 36, 34, CE, 4) + path('M106,70 H120 M113,63 V77', INK, 4) + drip(140, 70), 96);
  var figGel = centred(ball(98, 64, 15, CE) + path('M98,46 V34 M98,82 V94 M80,64 H64 M116,64 H132 M85,51 L74,40 M111,51 L122,40 M85,77 L74,88 M111,77 L122,88', GN, 4), 102);

  /* learning part 2 */
  var figLock = centred(ball(78, 64, 14, GY) + ball(130, 64, 14, GY) + path('M94,54 L114,74 M94,74 L114,54 M94,64 H114', GN, 4), 96);
  var figWarm = centred(rect(66, 62, 70, 30, CE, 4) + path('M82,54 Q76,46 82,40 Q88,34 82,28 M102,54 Q96,46 102,40 Q108,34 102,28 M122,54 Q116,46 122,40 Q128,34 122,28', RD, 4), 99);
  var figTime = centred(path('M62,34 V92 H148', INK, 3) + path('M64,90 Q74,54 98,48 Q120,43 146,42', GN, 5), 95);

  /* learning part 3 */
  var figSteel = centred(rect(60, 42, 88, 48, CE, 3) + path('M68,76 H140', ST, 7) + path('M68,66 H140', GN, 3), 96);
  var figKiln = centred('<path d="M66,92 L76,50 H104 L114,92 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' + ball(98, 38, 6, GY) + ball(112, 32, 7, GY) + ball(129, 34, 8, GY), 99);

  /* questions */
  var figC1 = card(rect(74, 38, 50, 38, CE, 3) + path('M62,84 H136 M99,84 V94', INK, 5) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M62,92 L82,36 H120 L142,92 Z" fill="' + CE + '" stroke="' + INK + '" stroke-width="3"/>' + ball(94, 60, 5, WA) + ball(110, 60, 5, WA) + ball(86, 80, 5, WA) + ball(102, 80, 5, WA) + ball(118, 80, 5, WA) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figP1 = card(rect(64, 40, 52, 52, '#e7e5e4', 8) + ball(80, 74, 8, GY) + ball(98, 78, 9, GY) + ball(92, 60, 7, GY) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M58,90 Q80,50 102,90 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + waves(112, 74, 32) + waves(112, 88, 32) + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figP3 = card(rect(60, 48, 90, 22, CE, 2) + '<path d="M66,92 L74,76 L82,92 Z M128,92 L136,76 L144,92 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="2.5"/>' + path('M105,24 V42 M98,35 L105,42 L112,35', RD, 4) + sep(172) + big(286, 84, '?', RED, 54), 126);
  var figP4 = card(ball(82, 68, 17, '#f5f5f4') + ball(112, 74, 13, '#f5f5f4') + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(78, 52, 40, 32, CE, 2) + path('M66,46 H130 M66,91 H130 M98,24 V40 M91,33 L98,40 L105,33', INK, 4) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M66,92 V62 Q66,54 72,54 Q78,54 78,62 V48 Q78,40 84,40 Q90,40 90,48 V44 Q90,36 96,36 Q102,36 102,44 V50 Q102,44 108,44 Q114,44 114,52 V92 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>' + ball(84, 74, 6, GY) + ball(101, 82, 5, GY) + ball(98, 64, 4, GY) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figA2 = card(path('M100,28 V52', GN, 6) + path('M100,52 L76,90 M100,52 L92,92 M100,52 L110,92 M100,52 L128,88', ST, 4) + ball(84, 62, 5, GY) + ball(119, 64, 5, GY) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figA3 = card(rect(58, 36, 90, 14, CE, 2) + path('M72,54 V92 M103,54 V92 M134,54 V92', ST, 6) + sep(170) + big(285, 84, '?', RED, 54), 126);
  var figSummary = centred(ball(98, 64, 15, CE) + path('M98,46 V34 M98,82 V94 M80,64 H64 M116,64 H132 M85,51 L74,40 M111,51 L122,40 M85,77 L74,88 M111,77 L122,88', GN, 4), 102);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-cement',
    version: 1,
    minutes: 45,
    summary: q('Bê tông cứng vì xi măng phản ứng với nước, sinh ra keo dán cát với đá. Vì vậy nó cứng được cả dưới nước và cần giữ ẩm.', 'Concrete hardens because cement reacts with water, making a glue for sand and stones. So it sets even under water and must be kept damp.'),
    terms: [q('hydrat hoá', 'hydration'), q('keo C–S–H', 'C–S–H gel'), q('bảo dưỡng', 'curing'), q('cốt thép', 'reinforcing steel')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Khoa Học & Công Nghệ', verified: '2026-12-27', title: q('Bê tông đông cứng như thế nào?', 'How does concrete set? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=lUoJPuv5D8w' },
      { kind: 'video', lang: 'en', source: 'DynoSTEM', verified: '2026-12-27', title: q('Bê tông cứng lại nhờ phản ứng hoá học (tiếng Anh)', 'Concrete hardens through a chemical reaction'), url: 'https://www.youtube.com/watch?v=flXZ_enuh2w' }
    ],
    steps: {
      hook: {
        scenario: q('Thợ bơm bê tông tươi xuống khuôn dưới đáy sông. Nước vây kín, không chút nắng gió. Vài tuần sau, trụ cầu cứng như đá.', 'Workers pump fresh concrete into a mould on a river bed. There is water all round, no sun, no wind. Weeks later the bridge pier is like rock.'),
        prompt: q('Sao nó cứng được dưới nước?', 'How can it harden under water?'),
        figure: { svg: figHook, alt: q('Trụ cầu giữa dòng nước.', 'A pier standing in water.') },
        options: [
          { text: q('Nước sông ép nó chặt lại', 'River water squeezes it tight') },
          { text: q('Nó khô dần từ bên trong', 'It dries from the inside') },
          { text: q('Nó dùng nước để thành đá', 'It uses water to turn to stone') }
        ],
        answer: 2,
        reveal: q('Bê tông không khô mà cứng. Bột xi măng phản ứng với nước, sinh ra chất keo dán chặt cát và đá. Vì vậy dưới nước nó vẫn cứng, còn phơi nắng quá sớm lại hỏng.', 'Concrete does not harden by drying. Cement powder reacts with water and makes a glue that binds sand and stones. So it sets under water, and too much early sun spoils it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-cement/pour-lab',
        tasks: [
          { id: 'c12ce-t1', auto: true, text: q('Mở Cứng nhờ gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What sets it. Get 4 cases right on the first guess.') },
          { id: 'c12ce-t2', auto: true, text: q('Mở Mẻ này ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How it turns out. Get 4 cases right on the first guess.') },
          { id: 'c12ce-t3', auto: false, text: q('Đi quanh nhà tìm ba vết nứt trên tường hay sân. Vết nào mảnh như tóc, vết nào có màu nâu gỉ? Chụp lại, cho ba mẹ xem rồi đánh dấu.', 'Look round your home for three cracks in walls or yard. Which are hair-thin, which are stained brown? Take photos, show your parents, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cứng mà không khô', 'Hard but not dry'), items: [
              { svg: figMix, alt: q('Cát và đá trong hồ xi măng.', 'Sand and stones in cement paste.'), text: q('**Bê tông** là cát và đá, dán bằng **xi măng** trộn **nước**. Xi măng là phần keo.', '**Concrete** is sand and stones stuck together by **cement** mixed with **water**. Cement is the glue.') },
              { svg: figReact, alt: q('Xi măng cộng nước.', 'Cement plus water.'), text: q('Các **calcium silicate** trong xi măng **phản ứng với nước**. Người ta gọi là **hydrat hoá**.', 'The **calcium silicates** in cement **react with water**. This is called **hydration**.') },
              { svg: figGel, alt: q('Keo mọc ra từ hạt xi măng.', 'Gel growing from a cement grain.'), text: q('Phản ứng sinh ra **keo C–S–H** rất chắc và **Ca(OH)₂**. Nước đi vào chất mới, không bay mất.', 'It makes a strong **C–S–H gel** and **Ca(OH)₂**. The water enters new substances instead of drying off.') }
          ] },
          { type: 'check', question: mc('c12ce-c1', 'predict',
            q('Bọc kín một khối bê tông tươi bằng nylon rồi cân. Bốn tuần sau nó cứng như đá. Cân lại, khối lượng thế nào?', 'Fresh concrete is wrapped in airtight plastic and weighed. Four weeks later it is like stone. What does it weigh now?'),
            [
              [q('Nhẹ đi nhiều', 'Much less'), q('Nước thoát ra ngoài bằng đường nào?', 'Which way could the water get out?')],
              [q('Gần như y nguyên: nước đã thành một phần của khối đá', 'Nearly the same: the water is now part of the stone'), q('Không thứ gì ra khỏi lớp nylon cả.', 'Nothing got past the plastic.'), true],
              [q('Nặng gấp đôi', 'Twice as much'), q('Có thứ gì chui vào bọc không?', 'Did anything get in?')],
              [q('Nặng hơn một chút, vì vật nào cứng lên cũng tự nặng thêm, giống như nước đóng thành đá trong tủ lạnh', 'Slightly more, because anything that hardens gains weight by itself, just as water does when it turns to ice'), q('Đông đá thì khối lượng nước có tăng không?', 'Does water gain mass on freezing?')]
            ],
            q('Bảo toàn khối lượng đấy. Cứng lên mà không mất nước, vậy cứng không phải là khô.', 'That is conservation of mass. It hardened without losing water, so hardening is not drying.'),
            { svg: figC1, alt: q('Khối bê tông trên cân.', 'A concrete block on a scale.') }) },
          { type: 'chain', title: q('Chắc dần từng ngày', 'Stronger day by day'), items: [
              { svg: figLock, alt: q('Keo nối hai viên đá.', 'Gel joining two stones.'), text: q('Keo mọc dài, **lấp khe hở** giữa các hạt. Khe càng ít, bê tông càng **chắc**.', 'The gel grows and **fills the gaps** between grains. Fewer gaps mean **stronger** concrete.') },
              { svg: figWarm, alt: q('Khối bê tông toả nhiệt.', 'A block giving off heat.'), text: q('Phản ứng này **toả nhiệt**. Sờ khối bê tông mới đổ một ngày sẽ thấy **ấm**.', 'The reaction **gives off heat**. Concrete poured a day ago feels **warm** to the touch.') },
              { svg: figTime, alt: q('Đường sức chịu tăng dần.', 'A rising strength curve.'), text: q('Những ngày đầu chắc lên rất nhanh, rồi chậm dần. Thợ thường lấy mốc **28 ngày** để thử.', 'It gains strength fast at first, then slowly. Builders usually test it at **28 days**.') }
          ] },
          { type: 'check', question: mc('c12ce-c2', 'explain',
            q('Khi đổ một con đập rất dày, thợ đặt sẵn ống cho nước lạnh chảy xuyên lòng bê tông. Để làm gì?', 'When a very thick dam is poured, pipes are laid so that cold water runs through the concrete. What for?'),
            [
              [q('Để cá bơi qua đập', 'So fish can swim through'), q('Ống nhỏ và kín, cá vào lối nào?', 'The pipes are thin and closed; how would fish get in?')],
              [q('Cho đập nhẹ bớt', 'To make the dam lighter'), q('Đập cần nặng hay nhẹ để giữ nước?', 'Does a dam need to be heavy or light?')],
              [q('Lấy bớt nhiệt, kẻo lõi nóng nở ra làm nứt vỏ nguội', 'To carry off heat, or the hot core swells and cracks the cool shell'), q('Khối càng dày, nhiệt càng khó thoát.', 'The thicker the block, the harder heat escapes.'), true],
              [q('Để tưới thêm nước vào giữa đập, vì bê tông nằm sâu bên trong không bao giờ được trộn với chút nước nào', 'To water the middle of the dam, because concrete deep inside is never mixed with any water at all'), q('Bê tông được trộn nước trước hay sau khi đổ?', 'Is water mixed in before or after pouring?')]
            ],
            q('Xong việc, người ta bơm vữa bịt kín các ống. Đập Hoover ở Mỹ đã làm như vậy.', 'Afterwards the pipes are pumped full of grout. The Hoover Dam in the USA was built this way.'),
            { svg: figC2, alt: q('Mặt cắt con đập có ống.', 'A dam cut open to show pipes.') }) },
          { type: 'chain', title: q('Thép và khói', 'Steel and smoke'), items: [
              { svg: figSteel, alt: q('Cây thép trong bê tông.', 'A steel bar in concrete.'), text: q('**Ca(OH)₂** làm bê tông **kiềm mạnh**, pH trên **12**. Nhờ vậy cây thép bên trong có màng che, **khó gỉ**.', '**Ca(OH)₂** makes concrete **strongly alkaline**, above pH **12**. This keeps a film on the steel inside, so it **hardly rusts**.') },
              { svg: figKiln, alt: q('Lò nung có khói.', 'A kiln with smoke.'), text: q('Làm xi măng phải nung **đá vôi**, thải nhiều **CO₂**: khoảng **5–8%** của cả thế giới.', 'Making cement means heating **limestone**, which releases **CO₂**: about **5–8%** of the world’s total.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gộp thành một phản ứng. Thật ra xi măng có ít nhất bốn chất chính, mỗi chất phản ứng nhanh chậm khác nhau.', 'We speak of one reaction. Cement really has at least four main compounds, each reacting at its own pace.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: xi măng còn nước để phản ứng không, và đã được bao lâu?', 'Ask: does the cement still have water to react with, and how long has it had?') },
        keyPoints: [
          { svg: figReact, alt: q('Phản ứng với nước.', 'It reacts with water.'), text: q('Xi măng phản ứng với nước, không phải khô đi.', 'Cement reacts with water; it does not dry.') },
          { svg: figLock, alt: q('Keo dán hạt.', 'Gel binds grains.'), text: q('Keo C–S–H dán cát và đá thành một khối.', 'C–S–H gel binds sand and stones into one block.') },
          { svg: figTime, alt: q('Cần thời gian.', 'It takes time.'), text: q('Phải giữ ẩm và chờ nhiều tuần.', 'Keep it damp and wait for weeks.') }
        ],
        links: [
          { lesson: 'c12-hardwater', note: q('Con đã biết nung vôi: CaCO₃ thành CaO và CO₂. Lò xi măng cũng bắt đầu bằng phản ứng này.', 'You know lime burning: CaCO₃ gives CaO and CO₂. A cement kiln starts with the same reaction.') },
          { lesson: 'c12-corrosion', note: q('Con đã biết thép gỉ khi có nước và oxygen. Môi trường kiềm trong bê tông giúp thép chống lại.', 'You know steel rusts with water and oxygen. The alkali in concrete helps steel resist.') }
        ]
      },
      practice: {
        questions: [
          mc('c12ce-p1', 'find-error',
            q('Bao xi măng để kho ẩm bị vón thành cục cứng. Có người nói: “Phơi nắng, đập nhỏ là dùng lại như mới.” Nhầm ở đâu?', 'A bag of cement in a damp store has set into hard lumps. Someone says, “Sun it, crush it, and it is good as new.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Phơi nắng có tách được nước đã phản ứng ra không?', 'Can sunshine pull reacted water back out?')],
              [q('Phải phơi ban đêm', 'It must be aired at night'), q('Ban đêm không khí khô hơn hay ẩm hơn?', 'Is night air drier or damper?')],
              [q('Chỉ cần đem cả bao bỏ vào tủ đông vài hôm, lạnh sẽ kéo hết hơi ẩm ra và bột tơi lại như lúc mới mua', 'The bag just needs a few days in a freezer, as cold draws out all the damp and leaves the powder like new'), q('Cục ấy cứng vì lạnh hay vì phản ứng?', 'Did those lumps set through cold or through a reaction?')],
              [q('Cục cứng đã phản ứng với hơi ẩm rồi, đập ra chỉ được bột đá', 'The lumps have already reacted with damp; crushing gives mere stone dust'), q('Phần keo đã dùng hết từ trong bao.', 'Its glue was used up inside the bag.'), true]
            ],
            q('Vì vậy xi măng phải kê cao, tránh ẩm, và dùng sớm. Bao đã vón cục cứng thì đừng đổ dầm, đổ sàn.', 'So cement is stored off the floor, kept dry and used soon. Never pour beams or floors from a lumpy bag.'),
            { svg: figP1, alt: q('Bao xi măng có cục.', 'A cement bag with lumps.') }),
          mc('c12ce-p2', 'what-if',
            q('Nếu trộn bê tông cốt thép bằng cát biển chưa rửa mặn thì nhiều năm sau dễ gặp chuyện gì?', 'If reinforced concrete is mixed with sea sand that was never rinsed of salt, what is likely years later?'),
            [
              [q('Tường có vị mặn, vậy thôi', 'The wall tastes salty, that is all'), q('Muối gặp thép thì sao?', 'What does salt do to steel?')],
              [q('Bê tông tan ra', 'The concrete dissolves'), q('Trụ cầu cảng đứng trong nước biển có tan không?', 'Do harbour piers dissolve in the sea?')],
              [q('Thép gỉ, phồng lên, làm bê tông nứt và bong', 'The steel rusts, swells, and splits the concrete'), q('Ion chloride phá lớp màng bảo vệ thép.', 'Chloride ions break the film that guards steel.'), true],
              [q('Nhà cứng hơn hẳn nhà bình thường, vì hạt muối sẽ biến thành đá và lấp kín mọi khe hở trong tường', 'The house is far stronger than usual, because the salt grains turn to rock and fill every gap in the walls'), q('Muối ăn gặp nước thì hoá đá hay tan?', 'Does table salt turn to rock or dissolve in water?')]
            ],
            q('Gỉ chiếm chỗ nhiều hơn thép. Thấy trần có vệt nâu, bong mảng, lộ sắt thì báo người lớn và đừng đứng bên dưới.', 'Rust takes up more room than steel. If a ceiling has brown streaks, flakes or bare bars, tell an adult and do not stand below.'),
            { svg: figP2, alt: q('Đống cát và sóng biển.', 'A sand pile and sea waves.') }),
          mc('c12ce-p3', 'explain',
            q('Bê tông chịu ép rất giỏi. Vậy sao dầm nhà vẫn phải có thép, và thép đặt nhiều ở mặt dưới?', 'Concrete stands squeezing very well. So why do beams need steel, mostly along the underside?'),
            [
              [q('Để dầm có màu đẹp', 'For a nicer colour'), q('Thép nằm trong bê tông, ai nhìn thấy?', 'Who sees steel buried in concrete?')],
              [q('Dầm võng thì mặt dưới bị kéo, mà bê tông chịu kéo kém', 'A sagging beam is stretched underneath, and concrete is poor at that'), q('Thép gánh phần kéo giúp nó.', 'Steel takes the pull for it.'), true],
              [q('Để dầm dẫn điện', 'So the beam carries current'), q('Có ai nối điện vào dầm nhà không?', 'Does anyone wire up a beam?')],
              [q('Thép nặng nên tự chìm xuống đáy khi bê tông còn ướt, chứ người thợ thật ra định đặt nó ở chính giữa dầm', 'Steel is heavy and sinks to the bottom while the mix is wet, though builders really meant it for the very middle'), q('Trước khi đổ, thợ có buộc thép cố định không?', 'Do builders tie the bars in place before pouring?')]
            ],
            q('Bẻ một viên phấn thì gãy ngay ở mặt bị kéo. Bóp hai đầu nó lại thì khó vỡ hơn nhiều.', 'Bend a stick of chalk and it snaps from the stretched side. Squeeze its ends and it is far harder to break.'),
            { svg: figP3, alt: q('Dầm kê hai đầu, có lực ấn.', 'A beam on two supports, pushed down.') }),
          {
            id: 'c12ce-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nung 250 kg đá vôi CaCO₃ nguyên chất tới khi phân huỷ hết. Cứ 100 kg đá cho 44 kg CO₂. Lò thải ra bao nhiêu kg CO₂?', 'A kiln fully breaks down 250 kg of pure limestone, CaCO₃. Each 100 kg gives 44 kg of CO₂. How many kg of CO₂ come out?'),
            figure: { svg: figP4, alt: q('Mấy viên đá vôi.', 'Pieces of limestone.') },
            answer: 110, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 140, feedback: q('Đó là phần vôi sống CaO còn lại trong lò.', 'That is the quicklime, CaO, left in the kiln.') },
              { value: 294, feedback: q('Con cộng 250 với 44. Phải nhân theo tỉ lệ.', 'You added 250 and 44. Scale it instead.') }
            ],
            wrongFeedback: q('250 kg gấp mấy lần 100 kg?', 'How many times 100 kg is 250 kg?'),
            hint: q('Gấp 2,5 lần. Lấy 2,5 nhân 44.', '2.5 times. Work out 2.5 times 44.'),
            explain: q('Khí này chui ra từ chính viên đá, chưa kể khói than đốt lò. Dùng điện sạch để nung cũng chưa hết được.', 'This gas comes from the rock itself, before counting fuel smoke. Even clean power for the kiln would not end it.')
          },
          {
            id: 'c12ce-p5', type: 'order', kind: 'predict',
            prompt: q('Từ ngọn núi đá vôi tới bức tường: xếp thứ tự.', 'From limestone hill to wall: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nung đá vôi với đất sét', 'Heat limestone with clay') },
              { text: q('Nghiền cục nung thành bột xi măng', 'Grind the lumps into cement powder') },
              { text: q('Trộn bột với nước, cát, đá', 'Mix powder with water, sand and stones') },
              { text: q('Phản ứng tạo keo, khối cứng lại', 'The reaction makes glue and it hardens') }
            ],
            wrongFeedback: q('Phải có bột trước khi trộn.', 'You need powder before mixing.'),
            hint: q('Nung, nghiền, trộn, cứng.', 'Heat, grind, mix, harden.'),
            explain: q('Lò nung nóng chừng 1450 °C, gần bằng nhiệt độ thép chảy.', 'The kiln runs near 1450 °C, close to where steel melts.')
          },
          mc('c12ce-p6', 'compute',
            q('Một mẫu bê tông đủ tuổi chịu được 40 MPa. Mới một tuần, nó đạt 65% mức ấy. Lúc đó nó chịu được bao nhiêu?', 'A concrete sample stands 40 MPa at full age. After a week it has reached 65% of that. How much can it stand then?'),
            [
              [q('26 MPa', '26 MPa'), q('65% của 40: lấy 40 nhân 0,65.', '65% of 40: multiply 40 by 0.65.'), true],
              [q('14 MPa', '14 MPa'), q('Đó là phần còn thiếu.', 'That is the part still missing.')],
              [q('25 MPa', '25 MPa'), q('Con lấy 65 trừ 40. Phần trăm không trừ như vậy.', 'You did 65 minus 40. Percentages do not work that way.')],
              [q('105 MPa', '105 MPa'), q('Con cộng hai số. Chưa đủ tuổi mà mạnh hơn sao?', 'You added. Could it be stronger before full age?')]
            ],
            q('1 MPa là sức nặng của khoảng 100 kg đè lên một ô vuông cạnh 3,2 cm. Bê tông nhà ở thường chịu vài chục MPa.', '1 MPa is about 100 kg resting on a square with sides of 3.2 cm. House concrete usually stands a few tens of MPa.'),
            { svg: figP6, alt: q('Khối mẫu bị ép.', 'A sample being squeezed.') })
        ]
      },
      apply: {
        intro: q('Đôi tay dính hồ, rễ cây trên đồi, và mấy cây chống sàn.', 'Hands in mortar, roots on a hill, and the props under a floor.'),
        questions: [
          mc('c12ce-a1', 'real-world',
            q('Ba trộn hồ vá sân bằng tay trần, ống quần thấm ướt hồ. Ba nói: “Có rát gì đâu.” Con làm gì?', 'Dad mixes mortar with bare hands to patch the yard, and his trouser legs are soaked in it. “It does not sting,” he says. What do you do?'),
            [
              [q('Nhắc ba rửa nước thật lâu, thay quần, rồi mang găng và ủng', 'Ask him to rinse for a long time, change, then wear gloves and boots'), q('Hồ ướt rất kiềm, hại da mà lúc đầu không đau.', 'Wet mortar is strongly alkaline and harms skin before it hurts.'), true],
              [q('Đưa ba giấm để xoa lên tay cho trung hoà, vì có acid là hết kiềm nên không cần tốn nước rửa nữa', 'Fetch vinegar to rub on his hands, since acid cancels alkali and then no water need be wasted on rinsing'), q('Da đang bị ăn mòn mà thêm acid thì sao?', 'What does acid do to skin already being eaten away?')],
              [q('Kệ, ba quen rồi', 'Leave it, he is used to it'), q('Da quen thì có hết bị kiềm ăn không?', 'Does habit stop alkali attacking skin?')],
              [q('Lấy khăn khô lau sơ', 'Give it a quick dry wipe'), q('Hồ thấm trong vải còn ở đó không?', 'Is the mortar in the cloth still there?')]
            ],
            q('Vết phỏng có khi vài giờ sau mới hiện. Rửa ít nhất 15 phút. Văng vào mắt thì rửa ngay và tới bệnh viện.', 'A burn may show up hours later. Rinse for at least 15 minutes. If it splashes in an eye, rinse at once and go to hospital.'),
            { svg: figA1, alt: q('Bàn tay dính hồ.', 'A hand with mortar on it.') }),
          mc('c12ce-a2', 'connect',
            q('Đồi có cây thì ít lở: rễ mọc chằng chịt, giữ đất và sỏi dính với nhau. Giống điều gì trong bài?', 'A wooded hill slips less: roots grow in a tangle and keep soil and pebbles together. What in the lesson is this like?'),
            [
              [q('Nước bốc hơi trên mặt sàn', 'Water drying off a floor'), q('Bốc hơi có giữ hạt nào lại không?', 'Does evaporation hold any grains?')],
              [q('Khí thoát ra từ lò nung', 'Gas leaving the kiln'), q('Khí ấy có nằm trong bức tường không?', 'Is that gas in the wall?')],
              [q('Cây thép trong dầm', 'A steel bar in a beam'), q('Thép có tự mọc ra trong bê tông không?', 'Does steel grow inside concrete?')],
              [q('Sản phẩm mới sinh ra đan kín, ghì cát và đá thành một khối', 'New products weave together and grip sand and stones as one block'), q('Cùng là thứ mọc len vào khe rồi giữ chặt.', 'Both grow into gaps and hold on.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: rễ sống, đứt thì mọc lại. Bê tông thường nứt rồi thì khó tự lành.', 'The picture breaks at one point: roots live and regrow. Ordinary concrete can hardly heal its own cracks.'),
            { svg: figA2, alt: q('Rễ cây giữa sỏi.', 'Roots among pebbles.') }),
          {
            id: 'c12ce-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà con mới đổ sàn ba ngày. Có người định tháo hết cây chống vì “sờ cứng ngắc rồi”. Con nói gì với ba mẹ?', 'Your new upstairs floor was poured three days ago. Someone wants to remove all the props as “it feels rock hard”. What do you tell your parents?'),
            figure: { svg: figA3, alt: q('Sàn trên các cây chống.', 'A slab on props.') },
            points: [
              q('Giải thích: cứng khi sờ chưa phải đủ sức chịu, phản ứng còn chạy nhiều tuần.', 'Explain: hard to the touch is not strong enough; the reaction runs for weeks.'),
              q('Nêu nguy hiểm: tháo sớm sàn có thể nứt, võng hoặc sập.', 'Name the danger: early removal may crack, sag or bring down the floor.'),
              q('Đề nghị hỏi kĩ sư giám sát, chờ họ cho phép, không ai đứng bên dưới.', 'Suggest asking the site engineer, waiting for their word, and keeping everyone out from below.')
            ],
            model: q('Ba mẹ ơi khoan tháo. Mặt sàn cứng vậy chứ bên trong còn đang phản ứng, sức chịu chưa tới đâu. Tháo sớm là sàn võng, nứt, có khi sập. Ba gọi hỏi kĩ sư coi bữa nào tháo được, cây nào trước. Trong lúc chờ mình vẫn tưới nước, đừng cho ai vô dưới sàn nha.', 'Please wait. The top feels hard, but inside it is still reacting and is not strong yet. Take the props out early and the floor may sag, crack or even fall. Please ask the engineer which day is safe and which prop goes first. Meanwhile keep watering it, and let no one go underneath.'),
            explain: q('Ngày tháo chống tuỳ loại xi măng, nhịp sàn và thời tiết, nên phải do người có chuyên môn quyết.', 'The day depends on the cement, the span and the weather, so a professional must decide.')
          }
        ],
        mission: q('Lấy một cục đất sét phơi khô và một mẩu vữa cũ đã cứng, cỡ đốt tay. Ngâm mỗi thứ một ly nước qua đêm. Đoán trước: cái nào rã? Rửa tay sau khi làm. Đừng nghịch bột hay hồ xi măng.', 'Take a lump of dried clay and a bit of old hard mortar, each thumb-sized. Leave each in a glass of water overnight. Guess first: which falls apart? Wash your hands after. Do not play with cement powder or wet mortar.')
      },
      review: {
        cards: [
          { id: 'c12ce-r1', front: q('Bê tông cứng vì khô phải không?', 'Does concrete harden by drying?'), back: q('Không, vì xi măng phản ứng với nước.', 'No, cement reacts with water.') },
          { id: 'c12ce-r2', front: q('Chất nào dán cát với đá?', 'What binds sand and stones?'), back: q('Keo C–S–H.', 'C–S–H gel.') },
          { id: 'c12ce-r3', front: q('Vì sao phải tưới sàn mới đổ?', 'Why water a new floor?'), back: q('Để phản ứng còn nước mà chạy tiếp.', 'So the reaction has water to go on.') },
          { id: 'c12ce-r4', front: q('Hồ xi măng dính da thì sao?', 'What if wet cement is on skin?'), back: q('Rất kiềm: rửa nước ngay, thật lâu.', 'Very alkaline: rinse at once, for long.') },
          { id: 'c12ce-r5', front: q('Vì sao làm xi măng thải nhiều CO₂?', 'Why does making cement release so much CO₂?'), back: q('Đá vôi bị nung nhả ra CO₂.', 'Heated limestone gives off CO₂.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
