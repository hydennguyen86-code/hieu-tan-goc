/* Lesson: p12-mri — Cộng hưởng từ hạt nhân và máy chụp (Vật lí 12, chuyên đề chẩn đoán y học). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-mri/tuning-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', LB = '#bfdbfe', SKN = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function top(x, y, lean) { return path('M' + (x - lean) + ',' + (y + 24) + ' L' + (x + lean) + ',' + (y - 24) + ' M' + (x + lean - 7) + ',' + (y - 15) + ' L' + (x + lean) + ',' + (y - 25) + ' L' + (x + lean + 6) + ',' + (y - 14), RD, 3.5) + ball(x, y, 10, LB); }
  function mach(x) { return ball(x, 64, 28, '#fff') + ball(x, 64, 14, '#cbd5e1'); }
  function wv(x, y, n, s, c) { var d = 'M' + x + ',' + y, i; for (i = 0; i < n; i++) d += ' Q' + (x + i * s + s / 2) + ',' + (y + (i % 2 ? 16 : -16)) + ' ' + (x + (i + 1) * s) + ',' + y; return path(d, c, 3.5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(mach(88) + path('M124,46 L134,38 M126,64 H138 M124,82 L134,90', OR, 4) + sep(156) + big(278, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSpin = centred('<path d="M84,36 Q110,64 100,80 Q84,98 68,80 Q58,64 84,36 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="3"/>' + path('M114,64 H130 M123,57 L131,64 L123,71', INK, 3) + top(156, 64, 0), 85);
  var figAlign = centred(top(80, 66, 8) + top(120, 66, 8) + path('M154,90 V42 M147,50 L154,40 L161,50', GY, 5), 84);
  var figPulse = centred(wv(56, 64, 5, 12, OR) + top(144, 64, 17), 89);

  /* learning part 2 */
  var figEcho = centred(top(78, 64, 4) + wv(104, 64, 5, 12, BL), 84);
  var figTime = centred(rect(60, 42, 28, 44, '#f8fafc') + rect(92, 42, 28, 44, '#94a3b8') + rect(124, 42, 28, 44, '#1e293b'), 94);
  var figGrad = centred(path('M58,88 L150,88 L150,44 Z', BL, 3) + top(76, 58, 3), 96);

  /* learning part 3 */
  var figSafe = centred(wv(56, 52, 3, 26, GN) + wv(56, 82, 9, 8, RD), 105);
  var figCold = centred(mach(88) + path('M144,46 V82 M129,55 L159,73 M159,55 L129,73', '#0ea5e9', 4), 90);

  /* questions */
  var figC1 = card(wv(56, 64, 8, 9, OR) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figC2 = card(mach(88) + path('M124,46 L134,38 M126,64 H138 M124,82 L134,90', OR, 4) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figP1 = card(ball(80, 48, 11, SKN) + path('M80,60 V92 M66,72 H94', INK, 5) + path('M108,60 V84 Q113,92 118,84 V56 Q115,50 112,56 V80', GY, 3) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figP2 = card(path('M58,88 L112,88 L112,48 Z', BL, 3) + path('M64,46 L108,92 M108,46 L64,92', RD, 5) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP3 = card(rect(60, 38, 60, 54, '#0f172a', 6) + '<ellipse cx="90" cy="65" rx="21" ry="20" fill="none" stroke="#475569" stroke-width="5"/><ellipse cx="90" cy="65" rx="14" ry="13" fill="#cbd5e1"/>' + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP4 = card(mach(88) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(84, 64, 25, '#fff') + path('M84,64 V48 M84,64 L96,70', INK, 4) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figA1 = card(ball(76, 50, 13, SKN) + path('M66,42 Q76,30 86,42', GY, 6) + path('M76,64 V92', INK, 5) + mach(130) + sep(178) + big(289, 84, '?', RED, 54), 126);
  var figA2 = card(path('M60,38 H124 M92,38 L74,78 M64,78 H84', INK, 4) + path('M100,74 H124 M116,67 L125,74 L116,81', BL, 4) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figA3 = card(ball(84, 62, 20, SKN) + '<circle cx="77" cy="58" r="2" fill="' + INK + '"/><circle cx="91" cy="58" r="2" fill="' + INK + '"/>' + path('M76,74 Q84,68 92,74', INK, 3) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figSummary = centred(top(78, 64, 4) + wv(104, 64, 5, 12, BL), 84);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-mri',
    version: 1,
    minutes: 45,
    summary: q('Trong từ trường mạnh, hạt nhân hydrogen xoay theo nhịp riêng. Phát sóng đúng nhịp rồi lắng nghe tiếng vọng, máy vẽ ra bên trong cơ thể.', 'In a strong field hydrogen nuclei turn at their own beat. Radio at that beat, then listening for the echo, draws the inside of the body.'),
    terms: [q('cộng hưởng từ', 'magnetic resonance'), q('proton', 'proton'), q('tần số cộng hưởng', 'resonant frequency'), q('siêu dẫn', 'superconducting')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Giải Mã Kỹ Thuật', verified: '2026-12-27', title: q('Nguyên lý hoạt động của máy chụp cộng hưởng từ MRI', 'How an MRI scanner works (Vietnamese)'), url: 'https://www.youtube.com/watch?v=3lS9WX2yZOI' },
      { kind: 'video', lang: 'en', source: 'NIBIB', verified: '2026-12-27', title: q('Chụp cộng hưởng từ diễn ra thế nào? (tiếng Anh)', 'How does an MRI scan work?'), url: 'https://www.youtube.com/watch?v=1CGzk-nV06g' }
    ],
    steps: {
      hook: {
        scenario: q('Lan đau gối, nằm yên trong một cái ống lớn. Máy kêu ầm ầm nửa tiếng. Không có tia X, không ai chạm vào, vậy mà ảnh hiện rõ từng sợi dây chằng.', 'Lan has a sore knee and lies still in a large tube. It bangs away for half an hour. No X-rays, nobody touches her knee, yet each ligament shows clearly.'),
        prompt: q('Máy nghe được tín hiệu từ đâu?', 'Where does the signal come from?'),
        figure: { svg: figHook, alt: q('Máy chụp hình ống.', 'A tube-shaped scanner.') },
        options: [
          { text: q('Tiếng ầm ầm dội lại từ xương', 'The banging echoes off bone') },
          { text: q('Một nguồn phóng xạ rất yếu', 'A very weak radioactive source') },
          { text: q('Hạt nhân hydrogen trong nước cơ thể', 'Hydrogen nuclei in the body’s water') }
        ],
        answer: 2,
        reveal: q('Nước và mỡ trong người chứa vô số hydrogen. Nam châm mạnh làm các hạt nhân ấy xoay cùng một nhịp. Máy phát sóng vô tuyến đúng nhịp rồi tắt. Các hạt nhân trở về, phát lại sóng rất yếu. Máy lắng nghe và tính ra chỗ nào có gì.', 'Water and fat in the body hold countless hydrogens. A strong magnet sets their nuclei turning at one beat. The machine sends radio at that beat, then stops. The nuclei settle back and send out very faint waves. The machine listens and works out what is where.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-mri/tuning-lab',
        tasks: [
          { id: 'p12mr-t1', auto: true, text: q('Mở Trước cửa phòng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open At the door. Get 4 cases right on the first guess.') },
          { id: 'p12mr-t2', auto: true, text: q('Mở Bắt đúng nhịp. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Match the beat. Get 4 cases right on the first guess.') },
          { id: 'p12mr-t3', auto: false, text: q('Cầm một ly nước, xoay cổ tay chậm rồi nhanh. Nhịp nào làm nước dâng cao nhất? Kể rồi đánh dấu.', 'Hold a glass of water and swirl it slowly, then faster. Which beat makes the water climb highest? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Gọi đúng nhịp', 'Calling at the right beat'), items: [
              { svg: figSpin, alt: q('Giọt nước và một proton có mũi tên.', 'A drop of water and a proton with an arrow.'), text: q('Nhân **hydrogen** là một **proton**, giống nam châm tí hon. Người mình hơn nửa là **nước** nên có rất nhiều.', 'A **hydrogen** nucleus is one **proton**, like a tiny magnet. We are over half **water**, so we hold plenty.') },
              { svg: figAlign, alt: q('Hai proton nghiêng trong từ trường.', 'Two protons leaning in a field.'), text: q('Trong từ trường, trục proton **xoay đảo** như con quay. Từ trường **mạnh gấp đôi** thì nhịp **nhanh gấp đôi**.', 'In a field a proton’s axis **circles** like a spinning top. **Double** the field and the beat **doubles**.') },
              { svg: figPulse, alt: q('Sóng tới, proton nghiêng hẳn.', 'A wave arrives and the proton tips.'), text: q('Phát **sóng vô tuyến** đúng nhịp ấy, proton nhận năng lượng và **nghiêng đi**. Đó là **cộng hưởng**.', 'Send **radio waves** at that very beat and protons take in energy and **tip over**. This is **resonance**.') }
          ] },
          { type: 'check', question: mc('p12mr-c1', 'predict',
            q('Máy bị chỉnh lệch tần số. Kĩ thuật viên định bù lại bằng cách phát sóng mạnh gấp đôi. Có chụp được không?', 'The machine is set to the wrong frequency. The operator plans to make up for it by doubling the power. Will the scan work?'),
            [
              [q('Được: sóng mạnh gấp đôi thì proton nào cũng phải nghiêng, tần số bao nhiêu cũng như nhau', 'Yes: with twice the power each proton has to tip over, whatever the frequency is'), q('Đẩy xích đu thật mạnh nhưng sai nhịp thì sao?', 'What if you push a swing hard but out of time?')],
              [q('Gần như không: sai nhịp thì proton chẳng nhận được mấy', 'Hardly: out of step, the protons take in very little'), q('Đúng nhịp quan trọng hơn mạnh.', 'Being in time matters more than being strong.'), true],
              [q('Được, nhưng ảnh sẽ có màu', 'Yes, but in colour'), q('Màu trên ảnh từ đâu mà có?', 'Where would colour come from?')],
              [q('Không, vì sóng mạnh gấp đôi sẽ làm nam châm của máy mất hết từ tính ngay lập tức', 'No, because twice the power would at once strip the magnet of all its magnetism'), q('Sóng vô tuyến có khử được nam châm lớn như vậy không?', 'Can radio waves undo so big a magnet?')]
            ],
            q('Phát mạnh quá còn làm người nằm trong máy nóng lên. Vì vậy máy luôn giới hạn công suất.', 'Too much power would also warm the person inside, so machines always limit it.'),
            { svg: figC1, alt: q('Một chùm sóng.', 'A burst of waves.') }) },
          { type: 'chain', title: q('Nghe tiếng vọng', 'Listening to the echo'), items: [
              { svg: figEcho, alt: q('Proton phát sóng ra.', 'A proton sending out waves.'), text: q('Tắt sóng. Proton dần trở về và **phát lại** sóng rất yếu. **Cuộn dây** đặt sát người **bắt được**.', 'Stop the pulse. Protons settle back and **send out** faint waves. A **coil** close to the body **picks them up**.') },
              { svg: figTime, alt: q('Ba ô trắng, xám, đen.', 'White, grey and black squares.'), text: q('Trong mỡ, trong nước, trong chỗ sưng, proton **trở về nhanh chậm khác nhau**. Máy đổi thành **đậm nhạt**.', 'In fat, in water, in swollen tissue, protons **return at different speeds**. The machine turns that into **light and dark**.') },
              { svg: figGrad, alt: q('Một cái nêm: từ trường tăng dần.', 'A wedge: the field rising.'), text: q('**Cuộn dây phụ** làm từ trường mạnh dần từ đầu này tới đầu kia. Mỗi chỗ **một nhịp**, nên biết sóng **từ đâu tới**.', '**Extra coils** make the field rise from one end to the other. Each spot has **its own beat**, showing **where** a wave is from.') }
          ] },
          { type: 'check', question: mc('p12mr-c2', 'explain',
            q('Nằm trong máy nghe ầm ầm, cạch cạch rất to. Không có động cơ nào quay. Tiếng ấy từ đâu?', 'Inside the machine it is loud: bangs and clacks. No motor is turning. Where does the noise come from?'),
            [
              [q('Từ sóng vô tuyến dội lại', 'Radio waves echoing'), q('Tai người có nghe được sóng vô tuyến không?', 'Can ears hear radio waves?')],
              [q('Từ các proton va nhau', 'Protons bumping'), q('Proton có va nhau tới mức tai nghe được không?', 'Could such bumps be loud enough to hear?')],
              [q('Từ các cuộn dây phụ bị lực từ giật mỗi khi dòng điện bật tắt', 'From the extra coils, jerked by magnetic force as their current switches'), q('Dòng điện trong từ trường thì chịu lực.', 'A current in a magnetic field feels a force.'), true],
              [q('Từ helium lỏng đang sôi sùng sục trong bình nên kêu to giống như một nồi nước rất lớn', 'From liquid helium boiling hard in its tank, as loud as a huge pot of water'), q('Nếu helium sôi mạnh như vậy thì nam châm còn lạnh không?', 'If helium boiled that hard, would the magnet stay cold?')]
            ],
            q('Tiếng có thể to như tiếng khoan, nên ai cũng phải đeo nút tai hoặc tai nghe.', 'It can be as loud as a drill, so everybody has to wear earplugs or headphones.'),
            { svg: figC2, alt: q('Máy phát ra tiếng ồn.', 'A noisy machine.') }) },
          { type: 'chain', title: q('Vì sao vừa an toàn vừa nguy hiểm', 'Why it is both safe and dangerous'), items: [
              { svg: figSafe, alt: q('Sóng dài màu xanh, sóng ngắn màu đỏ.', 'A long green wave, a short red one.'), text: q('Sóng vô tuyến **không đủ sức** bẻ gãy phân tử. Vì vậy **không có phóng xạ**, khác với tia X.', 'Radio waves are **too weak** to break molecules. So there is **no ionising radiation**, unlike X-rays.') },
              { svg: figCold, alt: q('Máy và bông tuyết.', 'A scanner and a snowflake.'), text: q('Nam châm là dây **siêu dẫn** ngâm **helium lỏng**. Từ trường **luôn còn đó**, kể cả khi không chụp ai.', 'The magnet is **superconducting** wire in **liquid helium**. Its field is **always there**, even with nobody inside.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi mỗi proton như con quay nhỏ. Thật ra đó là chuyện lượng tử, và máy chỉ nghe được tổng của rất nhiều proton.', 'We treat each proton as a small top. Really it is quantum physics, and the machine hears just the sum of a great many.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: từ trường ở đó mạnh bao nhiêu, và nhịp nào khớp với nó?', 'Ask: how strong is the field there, and what beat matches it?') },
        keyPoints: [
          { svg: figAlign, alt: q('Proton xoay đảo.', 'Protons circling.'), text: q('Từ trường càng mạnh, proton xoay càng nhanh.', 'The stronger the field, the faster protons turn.') },
          { svg: figEcho, alt: q('Tiếng vọng.', 'An echo.'), text: q('Tắt sóng, proton phát lại sóng yếu.', 'When the pulse stops, protons send back faint waves.') },
          { svg: figCold, alt: q('Nam châm lạnh.', 'The cold magnet.'), text: q('Nam châm luôn hút: bỏ kim loại ở ngoài.', 'The magnet always pulls: leave metal outside.') }
        ],
        links: [
          { lesson: 'p12-imaging', note: q('Con đã so các máy chụp trong bệnh viện. Bài này mở riêng một máy ra xem.', 'You compared hospital scanners. This lesson opens up one of them.') },
          { lesson: 'p12-magnetic-field', note: q('Con đã biết đơn vị tesla. Nam châm tủ lạnh chưa tới một phần trăm tesla.', 'You know the tesla. A fridge magnet has under a hundredth of one.') }
        ]
      },
      practice: {
        questions: [
          mc('p12mr-p1', 'find-error',
            q('Chụp xong, bạn nói: “Người mình giờ nhiễm từ rồi, hút được kẹp giấy đó!” Nhầm ở đâu?', 'After a scan a friend says, “My body is magnetised now, I could pick up paper clips!” Where is the slip?'),
            [
              [q('Kẹp giấy làm bằng nhôm nên dù người có nhiễm từ mạnh cỡ nào thì cũng không hút được', 'Paper clips are made of aluminium, so however magnetised you are they would never stick'), q('Nam châm tủ lạnh có hút kẹp giấy thép không?', 'Does a fridge magnet lift a steel clip?')],
              [q('Không nhầm, vài ngày mới hết', 'No slip: it fades in days'), q('Tắt sóng rồi proton mất bao lâu để trở về?', 'How long do protons take to return?')],
              [q('Người chỉ nhiễm điện thôi', 'You are just electrified'), q('Có ai bị giật khi bắt tay người vừa chụp không?', 'Does shaking hands after a scan give a shock?')],
              [q('Ra khỏi máy vài giây là proton lộn xộn lại như cũ', 'Seconds after leaving, the protons are jumbled again'), q('Không còn từ trường mạnh thì không còn ai giữ hàng.', 'With no strong field, nothing keeps them lined up.'), true]
            ],
            q('Ngay lúc nằm trong máy, cứ một triệu proton cũng chỉ dư vài cái quay theo hướng từ trường.', 'Even inside the machine, out of a million protons just a few extra line up with the field.'),
            { svg: figP1, alt: q('Một người và cái kẹp giấy.', 'A person and a paper clip.') }),
          mc('p12mr-p2', 'what-if',
            q('Cuộn dây phụ bị hỏng, từ trường ở mọi chỗ trong máy đều bằng nhau. Máy còn thu được gì?', 'The extra coils fail and the field is the same everywhere in the machine. What can it still pick up?'),
            [
              [q('Không thu được gì', 'Nothing'), q('Proton có cần cuộn phụ mới phát sóng lại không?', 'Do protons need those coils to send waves back?')],
              [q('Ảnh rõ hơn bình thường', 'A clearer picture'), q('Làm sao biết tín hiệu nào của chỗ nào?', 'How would you know which signal is from where?')],
              [q('Có tiếng vọng, nhưng không biết của chỗ nào', 'An echo, but no idea from where'), q('Mọi chỗ cùng trả lời một tần số.', 'Each spot answers at the same frequency.'), true],
              [q('Ảnh bình thường, chỉ có điều là bị lộn ngược từ trên xuống dưới nên phải xoay lại thôi', 'A normal picture, just upside down, so it needs turning round'), q('Lộn ngược thì vẫn phải biết chỗ nào ở đâu chứ?', 'Even upside down, must you not know what is where?')]
            ],
            q('Ý tưởng thêm cuộn dây để biết vị trí đã được trao giải Nobel Y sinh năm 2003.', 'The idea of adding coils to tell position won the Nobel Prize in Medicine in 2003.'),
            { svg: figP2, alt: q('Cuộn dây phụ bị gạch bỏ.', 'The extra coil crossed out.') }),
          mc('p12mr-p3', 'explain',
            q('Trên ảnh cộng hưởng từ, lớp xương cứng của hộp sọ hiện ra đen thui, còn não thì sáng rõ. Vì sao?', 'In an MRI picture the hard bone of the skull is black while the brain is bright. Why?'),
            [
              [q('Vì xương chặn sóng', 'Bone blocks the waves'), q('Vậy sao não nằm bên trong xương vẫn thấy rõ?', 'Then how is the brain inside it so clear?')],
              [q('Vì xương cứng ít nước, mà tiếng vọng của nó lại tắt rất nhanh', 'Hard bone has little water and its echo dies very quickly'), q('Máy chưa kịp nghe thì đã hết.', 'It is gone before the machine can listen.'), true],
              [q('Vì xương vốn có màu đen, chỉ là khi lấy ra khỏi cơ thể gặp không khí nó mới trắng lại', 'Because bone is really black, and turns white when it is taken out and meets the air'), q('Ảnh này có chụp màu thật không?', 'Does this picture show true colours?')],
              [q('Vì xương quá nóng', 'Bone is too hot'), q('Xương có nóng hơn não không?', 'Is bone hotter than the brain?')]
            ],
            q('Vì vậy gãy xương thì thường chụp X-quang. Còn dây chằng, sụn, não thì cộng hưởng từ thấy rõ hơn hẳn.', 'So broken bones usually get an X-ray, while ligaments, cartilage and brain show far better in MRI.'),
            { svg: figP3, alt: q('Ảnh cắt ngang đầu.', 'A slice through a head.') }),
          {
            id: 'p12mr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một máy nghiên cứu mạnh 7 T. Mỗi tesla, proton xoay chừng 43 triệu vòng mỗi giây. Phải phát sóng bao nhiêu MHz?', 'A research machine has a field of 7 T. For each tesla, protons turn about 43 million times a second. What frequency in MHz must the radio have?'),
            figure: { svg: figP4, alt: q('Máy cộng hưởng từ.', 'An MRI machine.') },
            answer: 301, tolerance: 0, unit: q('MHz', 'MHz'),
            commonErrors: [
              { value: 50, feedback: q('Con cộng hai số. “Mỗi tesla” gợi ra phép gì?', 'You added. What does “for each tesla” suggest?') },
              { value: 43, feedback: q('Đó là cho một tesla thôi.', 'That is for just one tesla.') }
            ],
            wrongFeedback: q('Tần số tỉ lệ với từ trường.', 'Frequency goes up in step with the field.'),
            hint: q('Lấy 43 nhân 7.', 'Multiply 43 by 7.'),
            explain: q('43 × 7 = 301 MHz, gấp ba lần sóng đài FM. Từ trường càng mạnh, tín hiệu càng rõ, ảnh càng nét.', '43 × 7 = 301 MHz, three times FM radio. A stronger field gives a clearer signal and a sharper picture.')
          },
          {
            id: 'p12mr-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc nằm vào máy tới lúc có ảnh. Xếp thứ tự.', 'From lying down to a picture. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nam châm lớn làm proton xoay đều', 'The big magnet sets protons turning') },
              { text: q('Phát sóng đúng nhịp, proton nghiêng đi', 'A matched radio pulse tips them') },
              { text: q('Tắt sóng, proton phát sóng trở lại', 'The pulse stops and protons send waves back') },
              { text: q('Máy tính ghép tín hiệu thành ảnh', 'A computer turns signals into a picture') }
            ],
            wrongFeedback: q('Muốn nghe tiếng vọng thì phải gọi trước.', 'To hear an echo you must call first.'),
            hint: q('Xoay, nghiêng, vọng, ghép.', 'Turn, tip, echo, build.'),
            explain: q('Phải gọi và nghe hàng nghìn lần mới đủ một bộ ảnh, nên nằm trong máy khá lâu.', 'It takes thousands of calls and echoes for one set of pictures, so you lie there quite a while.')
          },
          mc('p12mr-p6', 'compute',
            q('Một lần chụp gồm 240 lát ảnh, mỗi lát mất 5 giây. Thêm 10 phút chuẩn bị. Tất cả bao nhiêu phút?', 'A scan has 240 slices at 5 seconds each, plus 10 minutes to get ready. How many minutes in all?'),
            [
              [q('30 phút', '30 minutes'), q('20 phút chụp cộng 10 phút.', '20 minutes of scanning plus 10.'), true],
              [q('20 phút', '20 minutes'), q('Con quên phần chuẩn bị.', 'You left out getting ready.')],
              [q('1210 phút', '1210 minutes'), q('Con cộng giây với phút.', 'You added seconds to minutes.')],
              [q('58 phút', '58 minutes'), q('240 lát, mỗi lát 5 giây: nhân hay chia?', '240 slices at 5 seconds: multiply or divide?')]
            ],
            q('Nhúc nhích một chút là ảnh nhoè, có khi phải chụp lại. Nằm yên là cách giúp mình xong sớm nhất.', 'A small wriggle blurs the picture and may mean starting again. Keeping still is the quickest way out.'),
            { svg: figP6, alt: q('Cái đồng hồ.', 'A clock.') })
        ]
      },
      apply: {
        intro: q('Mảnh đạn của ông, cái xích đu, và nỗi sợ của bạn.', 'Grandad’s shrapnel, a swing, and a friend’s fear.'),
        questions: [
          mc('p12mr-a1', 'real-world',
            q('Ông sắp vào chụp cộng hưởng từ. Ngồi chờ, ông kể: “Hồi chiến tranh ông còn mảnh đạn trong vai.” Con làm gì?', 'Grandad is about to have an MRI. While waiting he says, “I still have shrapnel in my shoulder from the war.” What do you do?'),
            [
              [q('Báo ngay cho nhân viên trước khi ông vào phòng máy', 'Tell the staff at once, before he goes into the room'), q('Mảnh thép có thể xê dịch hoặc nóng lên.', 'Steel can shift or heat up.'), true],
              [q('Yên tâm vì mảnh đạn nằm trong người mấy chục năm rồi thì nó đã thành một phần của xương', 'Relax, since after so many years inside him the metal has turned into part of the bone'), q('Thép có biến thành xương được không?', 'Can steel turn into bone?')],
              [q('Để ông vào, chụp xong rồi kể', 'Let him go in, tell them later'), q('Nếu có chuyện thì xảy ra lúc nào?', 'If something goes wrong, when would it be?')],
              [q('Lấy nam châm hút thử', 'Try a magnet on it'), q('Làm vậy có giúp hay gây đau?', 'Would that help, or hurt?')]
            ],
            q('Nhân viên sẽ hỏi kĩ và có thể chụp X-quang kiểm tra trước. Máy tạo nhịp, kẹp mạch máu, ốc tai điện tử cũng phải báo.', 'Staff will ask more and may take an X-ray first. Pacemakers, clips on blood vessels and cochlear implants must be mentioned too.'),
            { svg: figA1, alt: q('Ông và máy chụp.', 'Grandad and a scanner.') }),
          mc('p12mr-a2', 'connect',
            q('Em bé ngồi xích đu. Đẩy nhẹ mà trúng nhịp thì xích đu lên cao dần. Giống điều gì trong bài?', 'A child sits on a swing. Gentle pushes at just the right moments send it higher and higher. What in the lesson is this like?'),
            [
              [q('Nam châm luôn lạnh', 'The magnet staying cold'), q('Xích đu có cần lạnh không?', 'Does a swing need cold?')],
              [q('Xương hiện màu đen', 'Bone looking black'), q('Ở đây có gì tắt nhanh không?', 'Is anything dying away fast here?')],
              [q('Máy kêu ầm ầm', 'The loud banging'), q('Người đẩy có gây tiếng ồn không?', 'Is the pusher making a noise?')],
              [q('Phát sóng khớp với nhịp xoay của hạt nhân nên nó nghiêng dần', 'Radio in step with the turning nuclei tips them further and further'), q('Nhỏ mà đều và đúng lúc thì cộng dồn lại.', 'Small, steady and well-timed pushes add up.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: xích đu chỉ có một nhịp riêng. Còn nhịp của proton đổi theo từ trường, nên máy mới biết chỗ nào là chỗ nào.', 'The picture breaks at one point: a swing has one beat of its own. A proton’s beat changes with the field, and that is how the machine tells places apart.'),
            { svg: figA2, alt: q('Xích đu được đẩy.', 'A swing being pushed.') }),
          {
            id: 'p12mr-a3', type: 'open', kind: 'explain',
            prompt: q('Mai bạn con phải chụp cộng hưởng từ. Bạn sợ: ống thì hẹp, máy thì ồn, lại nghe nói có phóng xạ. Con nói gì?', 'Tomorrow your friend has an MRI. They are scared: the tube is narrow, it is noisy, and they heard it is radioactive. What do you say?'),
            figure: { svg: figA3, alt: q('Một bạn đang lo.', 'A worried friend.') },
            points: [
              q('Nhận là sợ như vậy cũng bình thường.', 'Say that being scared is normal.'),
              q('Nói đúng: không có phóng xạ, chỉ có nam châm và sóng vô tuyến.', 'Be accurate: no radioactivity, just a magnet and radio waves.'),
              q('Mách cách: nút tai, nhắm mắt, bóp chuông gọi nhân viên khi cần.', 'Give tips: earplugs, eyes shut, squeeze the call button if needed.')
            ],
            model: q('Lần đầu ai cũng run hết á. Mà máy đó không có phóng xạ đâu, chỉ là nam châm với sóng radio, chụp không đau. Ồn thì có nút tai. Bạn nhắm mắt từ ngoài, đếm bài hát trong đầu. Người ta đưa cho cái chuông, bóp là họ dừng liền. Nhớ bỏ hết đồ kim loại ra nha.', 'Everyone is nervous the first time. But there is no radioactivity in it, just a magnet and radio waves, and it does not hurt. They give you earplugs for the noise. Shut your eyes before you go in and count songs in your head. You get a call button; squeeze it and they stop. And take off anything metal.'),
            explain: q('Vài lần chụp cần tiêm thuốc cản từ. Từng bị dị ứng hay bệnh thận thì phải nói trước. Sợ chỗ kín nhiều thì cứ nói với bác sĩ, có nhiều cách giúp.', 'Some scans need an injection of contrast. Mention any allergy or kidney trouble first. If tight spaces really frighten you, tell the doctor; there are many ways to help.')
          }
        ],
        mission: q('Buộc ba sợi dây dài khác nhau lên một thanh ngang, mỗi sợi treo một cục gôm. Lắc thanh thật nhẹ, đổi nhịp dần. Mỗi lần mấy cục gôm lắc mạnh? Ghi lại nhịp của từng sợi.', 'Tie three strings of different lengths to a bar, each with an eraser. Shake the bar gently and change the beat. How many erasers swing hard each time? Note the beat of each string.')
      },
      review: {
        cards: [
          { id: 'p12mr-r1', front: q('Máy cộng hưởng từ nghe tín hiệu từ hạt nào?', 'Which particles does an MRI listen to?'), back: q('Hạt nhân hydrogen, tức proton.', 'Hydrogen nuclei, that is, protons.') },
          { id: 'p12mr-r2', front: q('Từ trường mạnh gấp đôi thì nhịp proton ra sao?', 'What does doubling the field do to the beat?'), back: q('Nhanh gấp đôi.', 'It doubles.') },
          { id: 'p12mr-r3', front: q('Cuộn dây phụ dùng để làm gì?', 'What are the extra coils for?'), back: q('Biết tín hiệu đến từ chỗ nào.', 'To tell where a signal comes from.') },
          { id: 'p12mr-r4', front: q('Máy cộng hưởng từ có tia phóng xạ không?', 'Does an MRI use ionising radiation?'), back: q('Không, chỉ có sóng vô tuyến.', 'No, just radio waves.') },
          { id: 'p12mr-r5', front: q('Vì sao phải bỏ kim loại bên ngoài?', 'Why leave metal outside?'), back: q('Nam châm luôn hút, kể cả khi không chụp.', 'The magnet always pulls, even with no scan on.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
