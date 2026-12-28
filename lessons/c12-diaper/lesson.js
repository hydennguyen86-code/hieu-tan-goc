/* Lesson: c12-diaper — Polymer siêu thấm: tã, hạt nở và thẩm thấu (Hoá học 12, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-diaper/bead-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', AQ = '#bae6fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function wave(x, y) { return path('M' + x + ',' + y + ' Q' + (x + 11) + ',' + (y - 14) + ' ' + (x + 22) + ',' + y + ' Q' + (x + 33) + ',' + (y + 14) + ' ' + (x + 44) + ',' + y + ' Q' + (x + 55) + ',' + (y - 14) + ' ' + (x + 66) + ',' + y, BL, 5); }
  function arr(x1, x2, y) { var d = x2 > x1 ? -7 : 7; return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 + d) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 + d) + ',' + (y + 7), INK, 3); }
  function nappy(x) { return '<path d="M' + x + ',44 H' + (x + 72) + ' V58 Q' + (x + 52) + ',62 ' + (x + 48) + ',88 H' + (x + 24) + ' Q' + (x + 20) + ',62 ' + x + ',58 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>'; }
  function dots(list) { return list.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="' + OR + '"/>'; }).join(''); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(nappy(60) + sep(152) + big(276, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figChain = centred(wave(60, 64), 107);
  var figNet = centred(wave(60, 50) + wave(60, 80) + path('M71,46 V74 M93,56 V84 M115,46 V74', RD, 4), 107);
  var figBead = centred(ball(70, 64, 5, '#fff') + arr(84, 104, 64) + ball(140, 64, 26, AQ), 85);

  /* learning part 2 */
  var figIons = centred(ball(88, 64, 27, '#fff') + dots([[76, 54], [92, 50], [102, 64], [84, 68], [74, 72], [94, 80]]), 112);
  var figIn = centred(arr(56, 74, 64) + ball(108, 64, 27, AQ) + dots([[98, 54], [118, 56], [108, 76]]) + arr(160, 142, 64), 92);
  var figSalt = centred(ball(88, 64, 14, AQ) + dots([[84, 60], [93, 68], [60, 46], [62, 78], [78, 90], [112, 44], [118, 66], [104, 88], [84, 40]]), 111);

  /* learning part 3 */
  var figUse = centred(nappy(58) + '<path d="M150,64 H188 L182,90 H156 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + path('M169,62 V44 M169,54 L158,44 M169,54 L180,44', GN, 4), 77);
  var figDanger = centred(ball(68, 80, 5, RD) + ball(84, 80, 5, BL) + ball(76, 68, 5, YE) + path('M112,42 Q140,42 140,58 Q140,68 122,68 Q108,70 112,88', '#f472b6', 9), 97);

  /* questions */
  var figC1 = card(wave(60, 52) + wave(60, 78) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figC2 = card(rect(58, 48, 44, 32, YE, 6) + ball(70, 58, 3, '#fff') + ball(84, 70, 4, '#fff') + ball(92, 56, 2, '#fff') + ball(130, 64, 18, AQ) + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figP1 = card(ball(76, 74, 13, RD) + ball(108, 74, 13, BL) + ball(92, 48, 13, YE) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M66,66 H114 L106,92 H74 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + path('M90,64 V42 M90,54 L76,42 M90,54 L104,42', GN, 4) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figP3 = card(rect(60, 40, 64, 40, '#e0f2fe', 4) + path('M80,90 H104', INK, 4) + '<path d="M84,50 L102,60 L84,70 Z" fill="' + BL + '"/>' + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP4 = card(nappy(58) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(66, 64, 5, AQ) + ball(112, 64, 25, AQ) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figA1 = card(rect(60, 50, 34, 38, '#fff', 4) + rect(56, 42, 42, 9, GY, 3) + ball(112, 82, 5, RD) + ball(128, 82, 5, BL) + ball(144, 82, 5, GN) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figA2 = card(ball(64, 50, 8, '#fde68a') + ball(98, 50, 8, '#fde68a') + ball(132, 50, 8, '#fde68a') + path('M64,60 V86 M98,60 V86 M132,60 V86 M66,66 L81,74 L96,66 M100,66 L115,74 L130,66', INK, 4) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figA3 = card(ball(90, 60, 20, '#fde68a') + ball(90, 38, 8, '#e2e8f0') + path('M80,68 Q90,74 100,68', INK, 3) + ball(83, 58, 2, INK) + ball(97, 58, 2, INK) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figSummary = centred(ball(70, 64, 5, '#fff') + arr(84, 104, 64) + ball(140, 64, 26, AQ) + dots([[130, 56], [148, 58], [138, 76]]), 85);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-diaper',
    version: 1,
    minutes: 45,
    summary: q('Polymer siêu thấm là tấm lưới mang điện âm, chứa đầy ion natri. Ion kéo nước vào, lưới giữ lại thành gel. Có muối bên ngoài thì hút kém đi.', 'A superabsorbent polymer is a negatively charged net full of sodium ions. The ions pull water in and the net keeps it as gel. Salt outside weakens the pull.'),
    terms: [q('polymer siêu thấm', 'superabsorbent polymer'), q('liên kết ngang', 'cross-link'), q('áp suất thẩm thấu', 'osmotic pressure'), q('gel', 'gel')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THVL Tổng Hợp', verified: '2026-12-27', title: q('Trẻ em nuốt phải hạt nở: nguy hiểm khôn lường', 'Children swallowing water beads: a grave danger (Vietnamese)'), url: 'https://www.youtube.com/watch?v=vJ_oR63gCh8' },
      { kind: 'video', lang: 'en', source: 'Royal Society of Chemistry', verified: '2026-12-27', title: q('Polymer siêu thấm (tiếng Anh)', 'Superabsorbent polymer'), url: 'https://www.youtube.com/watch?v=VcaPh1-9XeA' }
    ],
    steps: {
      hook: {
        scenario: q('Con đổ cả ly nước vào một miếng tã mỏng dính, chờ một phút rồi úp ngược lại. Không rớt giọt nào.', 'You pour a whole glass of water into a thin nappy, wait a minute, then turn it upside down. Not a drop falls.'),
        prompt: q('Nước đang ở đâu?', 'Where is the water?'),
        figure: { svg: figHook, alt: q('Miếng tã.', 'A nappy.') },
        options: [
          { text: q('Đã bay hơi hết', 'It has all evaporated') },
          { text: q('Trong các lỗ bông, như bọt biển', 'In the holes of the fluff, as in a sponge') },
          { text: q('Trong những hạt bột đã nở thành gel', 'In grains of powder now swollen into gel') }
        ],
        answer: 2,
        reveal: q('Lớp bông có giữ một ít, nhưng úp ngược là nhỏ giọt ngay. Phần lớn nước nằm trong những hạt bột trắng bé xíu lẫn trong bông. Mỗi hạt là một tấm lưới polymer khổng lồ. Gặp nước, nó phồng lên thành thạch. Bài này xem cái gì kéo nước vào.', 'The fluff holds a little, but it would drip once upside down. Most of the water sits in tiny white grains hidden in the fluff. Each is one giant polymer net. Meeting water, it puffs into jelly. This lesson looks at what pulls the water in.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-diaper/bead-lab',
        tasks: [
          { id: 'c12dy-t1', auto: true, text: q('Mở Thả hạt vào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Drop the beads in. Get 4 cases right on the first guess.') },
          { id: 'c12dy-t2', auto: true, text: q('Mở Nước đi hướng nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way does water go. Get 4 cases right on the first guess.') },
          { id: 'c12dy-t3', auto: false, text: q('Cùng người lớn, đổ từng muỗng nước vào một miếng tã sạch, đếm tới khi rỉ. Làm lại với nước muối loãng. Kể rồi đánh dấu.', 'With an adult, spoon water into a clean nappy, counting until it leaks. Repeat with weak salt water. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một tấm lưới tí hon', 'A tiny net'), items: [
              { svg: figChain, alt: q('Một mạch dài.', 'One long chain.'), text: q('Bột trắng trong tã là **sodium polyacrylate**. Mạch rất dài, dọc mạch đầy nhóm **–COO⁻** mang **điện âm**.', 'The white powder is **sodium polyacrylate**: very long chains lined with **–COO⁻** groups, all **negatively charged**.') },
              { svg: figNet, alt: q('Hai mạch được buộc với nhau.', 'Two chains tied together.'), text: q('Nhà máy **buộc** các mạch với nhau ở vài chỗ bằng **liên kết ngang**. Cả hạt thành **một tấm lưới**.', 'The factory **ties** the chains here and there with **cross-links**. The whole grain is **one net**.') },
              { svg: figBead, alt: q('Hạt nhỏ thành hạt to.', 'A small bead becoming a big one.'), text: q('Một gam bột giữ được **vài trăm gam** nước cất. Nước thành **gel**, không chảy nữa.', 'One gram of powder can hold **a few hundred grams** of distilled water. It becomes **gel** and stops flowing.') }
          ] },
          { type: 'check', question: mc('c12dy-c1', 'predict',
            q('Nhà máy quên bước buộc các mạch lại với nhau. Thả bột ấy vào ly nước thì được gì?', 'A factory forgets the step that ties the chains together. Put that powder in a glass of water. What do you get?'),
            [
              [q('Bột nằm yên dưới đáy ly như cát, vì không còn chỗ buộc thì nước cũng không có đường đi vào', 'The powder lies at the bottom like sand, since with no ties water has no way to get inside'), q('Mạch mang điện có ưa nước không?', 'Do charged chains like water?')],
              [q('Một ly nước nhớt, các mạch trôi tự do', 'A slimy liquid, with chains drifting free'), q('Bột tan ra, không giữ nước thành hạt được nữa.', 'It dissolves and cannot hold water in a bead.'), true],
              [q('Hạt to gấp đôi', 'Beads twice as big'), q('Không có lưới thì cái gì giữ thành hạt?', 'With no net, what makes it a bead?')],
              [q('Ly nước nóng lên rồi sôi', 'The water heats up and boils'), q('Có phản ứng nào toả nhiệt mạnh ở đây không?', 'Is any strongly heating reaction going on?')]
            ],
            q('Polymer loại không buộc này vẫn có ích: nó làm chất tạo nhớt trong sơn và chất phân tán trong bột giặt.', 'The untied polymer has uses too: it thickens paint and helps keep dirt afloat in washing powder.'),
            { svg: figC1, alt: q('Hai mạch rời.', 'Two loose chains.') }) },
          { type: 'chain', title: q('Ai kéo nước vào', 'What pulls water in'), items: [
              { svg: figIons, alt: q('Các ion natri trong hạt.', 'Sodium ions in the bead.'), text: q('Đi kèm nhóm âm là **ion Na⁺**. Chúng bị **giữ quanh lưới**, nên bên trong hạt rất **đông ion**.', 'Beside the negative groups are **Na⁺ ions**. They must **stay near the net**, so the bead is **crowded** with ions.') },
              { svg: figIn, alt: q('Nước đi vào từ hai phía.', 'Water moving in from both sides.'), text: q('Nước tự chảy về phía **đông ion** để pha loãng. Đó là **thẩm thấu**. Lưới phồng lên tới khi **căng**.', 'Water flows by itself to the **crowded** side, diluting it. That is **osmosis**. The net swells until it is **taut**.') },
              { svg: figSalt, alt: q('Nhiều ion bên ngoài hạt.', 'Many ions outside the bead.'), text: q('Bên ngoài cũng nhiều ion thì **chênh lệch nhỏ**, nước vào ít. Ngoài đông hơn, nước còn **chạy ngược ra**.', 'If there are many ions outside too, the **difference is small** and little enters. With more outside, water even **runs back out**.') }
          ] },
          { type: 'check', question: mc('c12dy-c2', 'explain',
            q('Bóp miếng bọt biển ướt, nước chảy ròng ròng. Bóp nhẹ hạt gel no nước, gần như không rớt giọt nào. Khác nhau ở đâu?', 'Squeeze a wet sponge and water pours out. Gently press a full gel bead and hardly a drop falls. What is the difference?'),
            [
              [q('Bọt biển ướt hơn', 'A sponge is wetter'), q('Hạt gel có tới hơn chín phần mười là nước đó.', 'A gel bead is over nine tenths water.')],
              [q('Vỏ hạt gel làm bằng nhựa', 'The bead has a plastic shell'), q('Cắt đôi hạt gel, nước có tuôn ra không?', 'Cut it in half: does water gush out?')],
              [q('Trong gel, nước bị ion và mạch polymer níu lại', 'In the gel, ions and polymer chains hold on to the water'), q('Bọt biển chỉ chứa nước trong các lỗ rỗng.', 'A sponge just keeps water in holes.'), true],
              [q('Nước ở trong hạt gel đã đông lại thành đá nhờ các mạch polymer rất lạnh bao ở xung quanh', 'Water inside the gel bead has frozen into ice because of the very cold polymer chains around it'), q('Sờ vào hạt gel có buốt tay như đá không?', 'Does it feel icy to touch?')]
            ],
            q('Vì vậy bé ngồi đè lên tã mà nước vẫn nằm trong. Đè mạnh quá thì vẫn rỉ ra một ít.', 'So a baby can sit on a wet nappy and the water stays in. Press hard enough, though, and a little still leaks.'),
            { svg: figC2, alt: q('Miếng bọt biển và hạt gel.', 'A sponge and a gel bead.') }) },
          { type: 'chain', title: q('Có ích và nguy hiểm', 'Useful, and dangerous'), items: [
              { svg: figUse, alt: q('Tã và chậu cây.', 'A nappy and a plant pot.'), text: q('Người ta dùng nó trong **tã, băng vệ sinh**, túi giữ lạnh, và trộn vào **đất khô hạn**.', 'It is used in **nappies, sanitary pads** and cold packs, and mixed into **dry soil**.') },
              { svg: figDanger, alt: q('Hạt nở và đoạn ruột.', 'Water beads and a piece of bowel.'), text: q('**Hạt nở** đồ chơi cũng là polymer siêu thấm. Trẻ nuốt vào, hạt **lớn lên trong ruột**, có thể **chết người**.', 'Toy **water beads** are superabsorbent too. Swallowed, they **grow inside the bowel** and **can kill**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chỉ kể sức hút của ion. Các nhóm âm đẩy nhau cũng góp phần làm lưới phồng. Hạt nở có loại làm bằng polymer hơi khác.', 'This lesson tells mostly of the ions’ pull. Negative groups pushing apart help too. Some water beads use a slightly different polymer.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: trong hạt hay ngoài hạt đông ion hơn?', 'Ask: which is more crowded with ions, inside or outside?') },
        keyPoints: [
          { svg: figNet, alt: q('Tấm lưới.', 'The net.'), text: q('Lưới polymer giữ hạt không tan ra.', 'The polymer net keeps the bead from dissolving.') },
          { svg: figIn, alt: q('Nước đi vào.', 'Water going in.'), text: q('Ion trong hạt kéo nước vào.', 'Ions in the bead pull water in.') },
          { svg: figSalt, alt: q('Muối bên ngoài.', 'Salt outside.'), text: q('Bên ngoài có muối thì hút kém.', 'With salt outside, it drinks less.') }
        ],
        links: [
          { lesson: 'c12-polymer', note: q('Con đã biết mạch nối thành lưới thì không chảy ra. Ở đây tấm lưới ấy còn mang điện và uống nước.', 'You know chains joined in a net do not flow. Here the net is charged as well, and drinks water.') },
          { lesson: 'c12-bioplastic', note: q('Con đã biết chọn nhựa phải nghĩ tới lúc vứt đi. Tã dùng xong cũng là rác rất khó phân huỷ.', 'You know that choosing a plastic means thinking about its end. Used nappies are waste that hardly breaks down.') }
        ]
      },
      practice: {
        questions: [
          mc('c12dy-p1', 'find-error',
            q('Bạn nói: “Hạt nở toàn là nước. Lỡ nuốt thì cũng như uống nước thôi.” Nhầm ở đâu?', 'A friend says, “Water beads are all water. Swallowing one is just like drinking.” Where is the slip?'),
            [
              [q('Hạt nở không có nước, bên trong nó chứa toàn không khí được bơm vào lúc còn ở nhà máy', 'Water beads hold no water, they are filled with air that is pumped in back at the factory'), q('Để hạt ngoài nắng thì cái gì bay đi?', 'Left in the sun, what goes away?')],
              [q('Không nhầm, cứ yên tâm', 'No slip: relax'), q('Ruột có tiêu được polymer không?', 'Can the gut digest the polymer?')],
              [q('Phải nhai kỹ đã', 'You must chew it first'), q('Nhai ra thì polymer có biến mất không?', 'Does chewing remove the polymer?')],
              [q('Cái lưới polymer không tiêu được, và hạt còn nở thêm trong ruột', 'The polymer net cannot be digested, and the bead goes on swelling in the gut'), q('Hạt lớn dần có thể bít ruột.', 'A growing bead can block the bowel.'), true]
            ],
            q('Từng có trẻ phải mổ, có em đã mất vì nuốt hạt nở. Nhà có em nhỏ thì đừng mua loại đồ chơi này.', 'Children have needed surgery and some have died after swallowing them. Do not keep them in a home with little ones.'),
            { svg: figP1, alt: q('Ba hạt nở nhiều màu.', 'Three coloured water beads.') }),
          mc('c12dy-p2', 'what-if',
            q('Trộn hạt siêu thấm vào đất trong chậu để giữ ẩm. Rồi ngày nào cũng tưới bằng nước phân hoá học đậm. Chuyện gì xảy ra?', 'Superabsorbent beads are mixed into a pot to keep it moist. Then it is watered daily with strong fertiliser solution. What happens?'),
            [
              [q('Hạt giữ nhiều nước hơn', 'Beads hold more water'), q('Phân tan ra thành gì trong nước?', 'What does fertiliser become in water?')],
              [q('Hạt mọc thành cây', 'The beads sprout'), q('Hạt này có phôi không?', 'Is there an embryo in them?')],
              [q('Hạt giữ được ít nước hơn hẳn', 'The beads hold far less water'), q('Phân tan ra toàn ion, chẳng khác gì muối.', 'Fertiliser dissolves into ions, much like salt.'), true],
              [q('Không có gì thay đổi, vì hạt hút nước thôi chứ đâu có biết trong nước đó có chứa những gì', 'Nothing changes, since beads take up water and cannot tell what is in that water'), q('Hút mạnh hay yếu tuỳ vào chênh lệch gì?', 'What difference sets how hard they pull?')]
            ],
            q('Cây cũng khổ y vậy: đất quá nhiều phân thì rễ khó hút nước, lá cháy mép. Bón ít một, nhiều lần.', 'Plants suffer the same way: in over-fed soil roots struggle to drink and leaf edges burn. Feed little and often.'),
            { svg: figP2, alt: q('Chậu cây.', 'A potted plant.') }),
          mc('c12dy-p3', 'explain',
            q('Quảng cáo đổ nước lọc pha màu xanh, tã hút hết cả lít. Ở nhà, tã đầy sớm hơn nhiều. Vì sao?', 'In the advert a nappy drinks a whole litre of blue-dyed water. At home it is full far sooner. Why?'),
            [
              [q('Vì màu xanh giúp hút', 'Blue dye helps it drink'), q('Pha màu đỏ thì có khác không?', 'Would red dye differ?')],
              [q('Vì nước tiểu có muối, nước lọc thì gần như không', 'Because urine contains salt and filtered water has almost none'), q('Có muối thì mỗi gam hạt giữ ít hơn nhiều lần.', 'With salt each gram holds several times less.'), true],
              [q('Vì da em bé hút ngược nước từ trong tã trở ra, nên tã không còn chỗ nào để mà chứa nữa', 'Because the baby’s skin sucks water back out of the nappy, leaving it no room to hold any more'), q('Da hút bớt nước thì tã phải đầy sớm hay trễ hơn?', 'If skin took water, would it fill sooner or later?')],
              [q('Vì ở nhà trời nóng hơn', 'Homes are warmer'), q('Phòng máy lạnh thì tã có chứa được cả lít không?', 'Would it hold a litre in a cool room?')]
            ],
            q('Muốn so hai loại tã cho công bằng thì thử bằng nước muối loãng, cỡ 9 gam muối trong một lít nước.', 'For a fair comparison of two brands, test with weak salt water, about 9 grams of salt to a litre.'),
            { svg: figP3, alt: q('Quảng cáo trên tivi.', 'An advert on TV.') }),
          {
            id: 'c12dy-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một miếng tã chứa 14 g hạt. Mỗi gam giữ được 30 g nước tiểu. Mỗi lần bé tè 60 g. Tính riêng phần hạt, tã chứa được mấy lần tè?', 'A nappy holds 14 g of beads. Each gram keeps 30 g of urine. A baby passes 60 g each time. Counting the beads alone, how many times can it take?'),
            figure: { svg: figP4, alt: q('Miếng tã.', 'A nappy.') },
            answer: 7, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 420, feedback: q('Đó là số gam nước tiểu tối đa. Đề hỏi mấy lần.', 'That is the most urine in grams. The question wants times.') },
              { value: 2, feedback: q('Con lấy 60 chia 30. Còn 14 g hạt thì sao?', 'You did 60 divided by 30. What about the 14 g of beads?') }
            ],
            wrongFeedback: q('Tính xem cả tã giữ được bao nhiêu gam trước.', 'First find how many grams the whole nappy holds.'),
            hint: q('14 × 30 = 420 g. Chia cho mỗi lần.', '14 × 30 = 420 g. Divide by each time.'),
            explain: q('Tính được là một chuyện. Da bé ẩm lâu vẫn bị hăm, nên cứ vài tiếng phải thay, và bé ị thì thay ngay.', 'The sum is one thing. Damp skin still gets a rash, so change every few hours, and straight away after a poo.')
          },
          {
            id: 'c12dy-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc tã khô tới lúc hạt no nước. Xếp thứ tự.', 'From dry nappy to full beads. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nước chạm vào hạt khô', 'Water touches a dry bead') },
              { text: q('Ion natri rời mạch, bơi trong lưới', 'Sodium ions leave the chains and swim in the net') },
              { text: q('Nước ùa vào, hạt lớn dần', 'Water rushes in and the bead grows') },
              { text: q('Lưới căng hết cỡ, hạt thôi nở', 'The net is taut and growth stops') }
            ],
            wrongFeedback: q('Ion phải bơi được thì mới kéo nước.', 'Ions must be able to swim before they can pull.'),
            hint: q('Chạm, tách, ùa, căng.', 'Touch, split, rush, taut.'),
            explain: q('Cả chuỗi mất chừng vài chục giây. Lớp vải xốp phía trên giữ tạm nước trong lúc hạt chưa kịp uống.', 'It all takes some tens of seconds. A fluffy layer on top stores water while the beads catch up.')
          },
          mc('c12dy-p6', 'compute',
            q('Hạt nở khô rộng 3 mm. Ngâm một ngày, nó rộng 15 mm và vẫn tròn. Thể tích của nó gấp mấy lần lúc đầu?', 'A dry water bead is 3 mm across. After a day in water it is 15 mm across and still round. By what factor has its volume grown?'),
            [
              [q('125 lần', '125 times'), q('Mỗi chiều gấp 5, mà có tới ba chiều.', 'Each way grew 5 times, and there are three ways.'), true],
              [q('5 lần', '5 times'), q('Đó là bề ngang. Thể tích có mấy chiều?', 'That is the width. How many dimensions has volume?')],
              [q('25 lần', '25 times'), q('Con mới nhân hai chiều.', 'You used just two dimensions.')],
              [q('12 lần', '12 times'), q('Con lấy hiệu. Đề hỏi gấp mấy lần.', 'You took the difference. The question wants a factor.')]
            ],
            q('Vì vậy hạt khô nhìn vô hại, bé xíu như hạt tiêu, mà vào bụng lại thành chuyện lớn.', 'That is why a dry bead, harmless-looking and small as a peppercorn, becomes a serious matter inside the body.'),
            { svg: figP6, alt: q('Hạt khô và hạt nở.', 'A dry bead and a swollen one.') })
        ]
      },
      apply: {
        intro: q('Một hộp hạt đổ, một vòng tròn nắm tay, và bà ngoại.', 'A spilled box, a ring of hands, and Grandma.'),
        questions: [
          mc('c12dy-a1', 'real-world',
            q('Hộp hạt nở đổ ra sàn, em họ hai tuổi ngồi cạnh, miệng đang nhai gì đó. Em vẫn cười. Con làm gì?', 'A box of water beads has spilled. Your two-year-old cousin sits beside it, chewing something, still smiling. What do you do?'),
            [
              [q('Gọi người lớn đưa em đi khám ngay, cầm theo hộp', 'Get an adult to take the child to a doctor now, box in hand'), q('Không đợi có triệu chứng rồi mới đi.', 'You do not wait for symptoms.'), true],
              [q('Cho em uống thật nhiều nước để hạt trôi xuống cho nhanh, rồi mai hẵng kể cho người lớn nghe', 'Give the child lots of water so that the bead washes down fast, and tell the adults tomorrow'), q('Hạt gặp thêm nước thì sao?', 'What does a bead do with more water?')],
              [q('Móc họng cho em ói', 'Make the child vomit'), q('Ói ra mà sặc vào phổi thì sao?', 'What if it goes into the lungs?')],
              [q('Em cười là ổn, dọn hộp thôi', 'The smile means fine: tidy up'), q('Hạt cần bao lâu mới nở hết cỡ?', 'How long does a bead take to swell fully?')]
            ],
            q('Nói rõ với bác sĩ là “hạt nở”, vì trên phim chụp có thể khó thấy. Em khó thở, tím tái thì gọi 115 ngay.', 'Tell the doctor clearly it was a water bead, as it may be hard to see on a scan. If the child struggles to breathe or turns blue, call 115 at once.'),
            { svg: figA1, alt: q('Hộp hạt nở đổ.', 'A spilled box of water beads.') }),
          mc('c12dy-a2', 'connect',
            q('Cả nhóm nắm tay nhau, ai cũng muốn đứng xa người bên cạnh. Vòng tròn giãn ra hết cỡ mà không ai bỏ đi được. Giống điều gì trong bài?', 'A group hold hands, each wanting to stand far from the next. The ring stretches as wide as it can, yet nobody can leave. What in the lesson is this like?'),
            [
              [q('Nước tiểu có muối', 'Salt in urine'), q('Muối ở ngoài hay ở trong vòng tròn này?', 'Is salt outside or part of this ring?')],
              [q('Hạt khô để ngoài nắng', 'A bead drying in the sun'), q('Vòng tròn đang giãn hay đang co?', 'Is the ring stretching or shrinking?')],
              [q('Dầu ăn không làm hạt nở', 'Oil not swelling the beads'), q('Dầu có làm các mạch giãn ra không?', 'Does oil spread the chains?')],
              [q('Các mạch cùng điện âm đẩy nhau, nhưng những chỗ buộc giữ chúng lại', 'Chains with the same negative charge push apart, while the ties keep them together'), q('Đẩy nhau thì nở, nắm tay thì không tan.', 'Pushing makes it swell, holding hands stops it dissolving.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: vòng tròn giãn ra thì ở giữa trống. Còn trong hạt, nước lấp đầy mọi khe.', 'The picture breaks at one point: a stretched ring is empty in the middle. In a bead, water fills every gap.'),
            { svg: figA2, alt: q('Ba người nắm tay nhau.', 'Three people holding hands.') }),
          {
            id: 'c12dy-a3', type: 'open', kind: 'explain',
            prompt: q('Bà ngoại đã yếu, đêm phải mang tã. Bà buồn: “Bà phiền con cháu quá, thôi để bà ráng nhịn uống nước.” Con nói gì với bà?', 'Grandma is frail and wears a nappy at night. She says sadly, “I am such a bother. I will just drink less.” What do you say to her?'),
            figure: { svg: figA3, alt: q('Bà ngoại.', 'Grandma.') },
            points: [
              q('Nói với bà là bà không phiền, và giữ kín chuyện này cho bà.', 'Tell her she is no bother, and keep the matter private.'),
              q('Khuyên bà đừng nhịn uống: dễ mệt, táo bón, nhiễm trùng tiểu.', 'Ask her not to skip water: it brings tiredness, constipation, urine infections.'),
              q('Nói ba mẹ đưa bà đi khám, vì són tiểu nhiều khi chữa được.', 'Ask your parents to take her to a doctor; leaking can often be treated.')
            ],
            model: q('Bà ơi, hồi nhỏ con cũng mang tã, bà thay cho con hoài mà có than đâu. Bà đừng nhịn uống, dễ mệt lắm. Bà uống nhiều vào ban ngày, gần giờ ngủ thì bớt lại. Để con nói mẹ dẫn bà đi bác sĩ, nhiều người chữa đỡ lắm. Ngoài mẹ ra, con không kể ai đâu.', 'Grandma, I wore nappies too, and you changed me again and again without a word. Please do not skip water, it will wear you out. Drink more by day and less near bedtime. I will ask Mum to take you to the doctor; many people get better. Besides Mum, I will tell nobody.'),
            explain: q('Bà yếu nằm nhiều thì phải thay tã đều, lau khô, đổi tư thế để khỏi loét da. Tự nhiên són nhiều, sốt hay tiểu buốt thì đi khám sớm.', 'Someone frail in bed needs regular changes, dry skin and turning to avoid sores. Sudden leaking, fever or burning calls for an early visit.')
          }
        ],
        mission: q('Cùng người lớn, cân một thìa cà phê bột lấy từ tã sạch. Thêm nước mỗi lần 10 ml, tới khi nước bắt đầu chảy ra. Bột giữ được gấp mấy lần khối lượng nó? Làm lại với nước muối. Đừng để bột bay vào mắt, mũi, và đổ gel vào thùng rác, không đổ xuống cống.', 'With an adult, weigh a teaspoon of powder from a clean nappy. Add water 10 ml at a time until some runs free. How many times its own mass does it hold? Repeat with salt water. Keep the powder out of eyes and nose, and put the gel in the bin, never down the drain.')
      },
      review: {
        cards: [
          { id: 'c12dy-r1', front: q('Bột trong tã là chất gì?', 'What is the powder in a nappy?'), back: q('Sodium polyacrylate, một polymer siêu thấm.', 'Sodium polyacrylate, a superabsorbent polymer.') },
          { id: 'c12dy-r2', front: q('Cái gì kéo nước vào hạt?', 'What pulls water into the bead?'), back: q('Ion natri đông đúc bên trong.', 'The sodium ions crowded inside.') },
          { id: 'c12dy-r3', front: q('Vì sao hạt không tan?', 'Why does the bead not dissolve?'), back: q('Các mạch được buộc bằng liên kết ngang.', 'Its chains are tied by cross-links.') },
          { id: 'c12dy-r4', front: q('Vì sao hút nước tiểu kém hơn nước cất?', 'Why does it hold less urine than distilled water?'), back: q('Nước tiểu có muối.', 'Urine contains salt.') },
          { id: 'c12dy-r5', front: q('Em nhỏ nuốt hạt nở thì làm gì?', 'A small child swallows a water bead. What now?'), back: q('Đưa đi khám ngay, không chờ triệu chứng.', 'See a doctor at once; do not wait for symptoms.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
