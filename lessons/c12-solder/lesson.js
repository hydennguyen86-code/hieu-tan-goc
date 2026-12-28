/* Lesson: c12-solder — Hàn thiếc: hợp kim thiếc chì, nhiệt độ nóng chảy, nhựa thông tẩy oxide, an toàn chì (Hoá học 12, kim loại, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-solder/joint-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e', CU = '#d97706', AM = '#fbbf24', BK = '#1f2937', SK = '#fed7aa';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function iron(x, y) { return path('M' + x + ',' + y + ' L' + (x + 20) + ',' + (y - 20), DG, 7) + path('M' + (x + 20) + ',' + (y - 20) + ' L' + (x + 44) + ',' + (y - 44), BL, 14); }
  function wires() { return rect(56, 82, 50, 12, CU, 3) + rect(98, 90, 52, 12, CU, 3); }
  function fillet(x, y) { return '<path d="M' + (x - 34) + ',' + y + ' Q' + (x - 8) + ',' + (y - 4) + ' ' + (x - 4) + ',' + (y - 30) + ' H' + (x + 4) + ' Q' + (x + 8) + ',' + (y - 4) + ' ' + (x + 34) + ',' + y + ' Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function atoms(mix) { var s = '', r, c; for (r = 0; r < 3; r++) for (c = 0; c < 4; c++) { var b = mix && (r * 4 + c) % 3 === 1; s += ball(74 + 20 * c + (mix ? (r % 2) * 5 : 0), 40 + 23 * r + (mix ? (c % 2) * 4 : 0), b ? 10 : 7, b ? DG : GY); } return s; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card('<path d="M58,104 Q56,72 78,70 Q104,68 104,104 Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="4"/>' + iron(102, 66) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figGlue = centred(wires() + '<path d="M86,86 Q102,56 118,92 Q102,104 86,86 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>', 97);
  var figPure = centred(atoms(false), 96);
  var figMix = centred(atoms(true), 92);

  /* learning part 2 */
  var figRust = centred(rect(56, 74, 96, 30, CU, 2) + rect(56, 66, 96, 9, BK, 1) + ball(104, 48, 16, GY), 96);
  var figFlux = centred(rect(56, 74, 96, 30, CU, 2) + rect(56, 66, 26, 9, BK, 1) + rect(126, 66, 26, 9, BK, 1) + '<path d="M84,73 Q88,46 104,46 Q120,46 124,73 Z" fill="' + AM + '" stroke="' + INK + '" stroke-width="3"/>', 96);
  var figWet = centred(rect(56, 82, 96, 24, CU, 2) + fillet(104, 80), 96);

  /* learning part 3 */
  var figLead = centred(rect(74, 24, 60, 80, YL, 6) + big(104, 80, '82', INK, 34), 96);
  var figFume = centred(iron(70, 104) + path('M62,92 Q54,80 62,70 Q70,60 62,50 Q54,40 62,28 M126,98 V72 M118,81 L126,71 L134,81', '#94a3b8', 6), 104);

  /* questions */
  var figC1 = card(rect(56, 88, 96, 10, DG, 3) + rect(62, 66, 22, 21, GY, 3) + rect(93, 66, 22, 21, '#94a3b8', 3) + rect(124, 66, 22, 21, '#e2e8f0', 3) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(56, 86, 96, 12, CU, 3) + ball(104, 66, 18, GY) + path('M70,30 V54 M61,39 L79,45 M79,39 L61,45', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(56, 76, 44, 12, CU, 3) + rect(108, 76, 44, 12, CU, 3) + path('M104,28 V58 M96,49 L104,59 L112,49', DG, 5) + sep(172) + ques(286, 84), 126);
  var figP2 = card(iron(72, 102) + ball(136, 92, 13, GY) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(104, 58, 30, WH) + path('M104,58 V34 M104,58 L125,70 M104,58 L83,70', BL, 10) + ball(104, 58, 7, GY) + path('M104,90 V108 M84,108 H124', INK, 6) + sep(172) + ques(286, 84), 126);
  var figP4 = card(ball(104, 63, 40, GY) + ball(104, 63, 15, WH) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(72, 58, 64, 44, GY, 4) + big(104, 90, 'Sn', INK, 28) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(60, 34, 88, 46, '#15803d', 3) + rect(70, 44, 18, 14, BK, 2) + rect(112, 54, 24, 14, BK, 2) + path('M104,90 V112', OR, 8) + path('M88,96 V112 M120,96 V112', OR, 7) + sep(172) + ques(286, 84), 126);
  var figA2 = card(ball(66, 50, 9, SK) + ball(88, 50, 9, SK) + ball(110, 50, 9, SK) + ball(132, 50, 9, SK) + ball(72, 90, 6, AM) + ball(98, 82, 6, AM) + ball(116, 96, 6, AM) + ball(142, 84, 6, AM) + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(88, 54, 28, SK) + ball(80, 48, 3, INK) + ball(97, 48, 3, INK) + path('M78,66 H148', '#94a3b8', 6) + sep(172) + ques(286, 84), 126);
  var figSummary = figWet;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-solder',
    version: 1,
    minutes: 45,
    summary: q('Thiếc hàn là hợp kim chảy dễ, nối các dây đồng mà đồng vẫn rắn. Nhựa thông tẩy lớp oxide để thiếc loang ra và bám. Chì và khói hàn đều hại.', 'Solder is an easily melted alloy that joins copper while the copper stays solid. Rosin clears oxide so solder can bond. Lead and fumes are harmful.'),
    terms: [q('hợp kim', 'alloy'), q('thiếc hàn', 'solder'), q('nhựa thông', 'rosin'), q('oxide', 'oxide')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thiết Kế Điện Tử', verified: '2026-12-27', title: q('Tại sao hàn thiếc phải dùng nhựa thông?', 'Why does soldering need rosin? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=uAl06xdqbCo' },
      { kind: 'video', lang: 'en', source: 'Advanced Assembly', verified: '2026-12-27', title: q('Thiếc hàn eutectic là gì? (tiếng Anh)', 'Eutectic solder explained'), url: 'https://www.youtube.com/watch?v=IAJhRboSokI' }
    ],
    steps: {
      hook: {
        scenario: q('Chú sửa quạt cầm cây mỏ hàn nóng rực. Lần nào cũng vậy, chú chấm đầu mỏ vào một cục màu nâu trong veo như kẹo, khói bay thơm mùi rừng thông, rồi mới lấy thiếc hàn dây.', 'The repairer’s soldering iron is very hot. Every time, before touching the solder, it is dipped in a clear brown lump like toffee. Smoke curls up, smelling of pine woods.'),
        prompt: q('Cục nâu đó để làm gì?', 'What is the brown lump for?'),
        figure: { svg: figHook, alt: q('Mỏ hàn chấm vào cục màu nâu.', 'A soldering iron touching a brown lump.') },
        options: [
          { text: q('Cho thơm', 'To smell nice') },
          { text: q('Làm nguội mỏ hàn', 'To cool the iron') },
          { text: q('Tẩy lớp gỉ trên kim loại', 'To clear tarnish off the metal') }
        ],
        answer: 2,
        reveal: q('Để tẩy lớp gỉ. Cục nâu là nhựa thông. Đồng gặp không khí nóng thì mặt ngoài bị oxide phủ, thiếc lỏng lăn trên đó như nước trên lá môn. Nhựa thông chảy ra là một acid yếu, nó dọn lớp oxide, thế là thiếc loang ra và bám chặt.', 'To clear tarnish. The lump is rosin, from pine trees. Hot copper in air grows a skin of oxide, and liquid solder rolls on it like water on a taro leaf. Melted rosin is a weak acid that clears the oxide, so solder spreads and grips.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-solder/joint-lab',
        tasks: [
          { id: 'c12sm-t1', auto: true, text: q('Mở Bám hay vón. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Grip or ball up. Get 4 cases right on the first guess.') },
          { id: 'c12sm-t2', auto: true, text: q('Mở Hàn cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Soldering safely. Get 4 cases right on the first guess.') },
          { id: 'c12sm-t3', auto: false, text: q('Tìm một món đồ chơi chạy pin bị hư. Nhờ người lớn tháo pin rồi mở nắp. Nhìn thôi, đừng sờ: đếm mấy chấm bạc, rồi đánh dấu. Đồ cắm điện thì đừng mở, rút phích rồi vẫn có thể giật.', 'Find a broken battery toy. Ask an adult to take out the batteries and open it. Look without touching: count the silver dots, then tick. Never open mains devices: even unplugged, some can still shock.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Kim loại làm keo dán', 'A metal used as glue'), items: [
              { svg: figGlue, alt: q('Thiếc nối hai dây đồng.', 'Solder joining two copper wires.'), text: q('Muốn nối dây mà không làm chảy dây, cần một **kim loại chảy dễ hơn đồng** nhiều.', 'To join wires without melting them, we need a **metal that melts far more easily than copper**.') },
              { svg: figPure, alt: q('Nguyên tử cùng cỡ xếp ngay hàng.', 'Equal atoms in neat rows.'), text: q('**Thiếc nguyên chất** chảy ở 232 °C, **chì** ở 327 °C. Nguyên tử cùng loại xếp thành **hàng lối** vững.', '**Pure tin** melts at 232 °C and **lead** at 327 °C. Equal atoms stack in firm, **neat rows**.') },
              { svg: figMix, alt: q('Nguyên tử hai cỡ, hàng xô lệch.', 'Two sizes of atom, crooked rows.'), text: q('Trộn hai thứ thành **hợp kim** thì nguyên tử to nhỏ chen nhau, **hàng lối xô lệch**.', 'Mixed into an **alloy**, big and small atoms jostle and the **rows go crooked**.') }
          ] },
          { type: 'check', question: mc('c12sm-c1', 'predict',
            q('Trên tấm sắt 200 °C có ba mẩu: thiếc nguyên chất, chì nguyên chất, và thiếc hàn trộn từ hai thứ đó. Lát sau thấy gì?', 'On an iron plate at 200 °C sit three bits: pure tin, pure lead, and solder mixed from the two. What do you see later?'),
            [
              [q('Cả ba cùng chảy', 'All three melt'), q('Chì nguyên chất cần nóng tới đâu mới chảy?', 'How hot must pure lead be?')],
              [q('Chỉ mẩu trộn chảy ra', 'The mixed one alone melts'), q('Hai kim loại quấy nhau nên khó giữ hàng lối.', 'Two metals disturb each other’s neat rows.'), true],
              [q('Chỉ mẩu chì chảy ra', 'The lead alone melts'), q('So với thiếc thì chì chảy dễ hay khó hơn?', 'Is lead easier or harder to melt than tin?')],
              [q('Cả ba đứng dậy nắm tay nhau nhảy lò cò vì nóng chân quá', 'All three get up and hop about hand in hand, as their feet are hot'), q('Mẩu kim loại có chân không?', 'Do bits of metal have feet?')]
            ],
            q('Tỉ lệ khéo nhất là 63% thiếc với 37% chì: hỗn hợp chảy ngay ở 183 °C.', 'The best mix is 63% tin with 37% lead: it melts at just 183 °C.'),
            { svg: figC1, alt: q('Ba mẩu kim loại trên tấm sắt nóng.', 'Three bits of metal on a hot plate.') }) },
          { type: 'chain', title: q('Dọn sạch rồi mới dính', 'Clean first, then stick'), items: [
              { svg: figRust, alt: q('Giọt thiếc trên lớp oxide đen.', 'A drop of solder on black oxide.'), text: q('Đồng nóng gặp oxygen sinh ra **lớp oxide**. Thiếc lỏng không bám được lên nó.', 'Hot copper meets oxygen and grows a **skin of oxide**. Liquid solder cannot grip it.') },
              { svg: figFlux, alt: q('Nhựa thông dọn sạch một khoảng.', 'Rosin clearing a patch.'), text: q('**Nhựa thông** nóng chảy là **acid yếu**: nó hoà tan oxide và che mặt đồng khỏi không khí.', 'Melted **rosin** is a **weak acid**: it dissolves oxide and shields the copper from air.') },
              { svg: figWet, alt: q('Thiếc loang thành hình nón thấp.', 'Solder spread into a low cone.'), text: q('Trên đồng sạch, thiếc **loang ra**. Chỗ tiếp giáp, hai kim loại **hoà vào nhau** một lớp rất mỏng.', 'On clean copper, solder **spreads**. Where they meet, the metals **blend** in a very thin layer.') }
          ] },
          { type: 'check', question: mc('c12sm-c2', 'explain',
            q('Nam nhỏ một giọt thiếc lỏng lên dây đồng sạch còn nguội. Nguội rồi, khều nhẹ là giọt thiếc rớt ra. Vì sao?', 'Nam drips molten solder onto clean but cold copper wire. Once it sets, a gentle nudge knocks it off. Why?'),
            [
              [q('Đồng ghét thiếc', 'Copper hates tin'), q('Vậy sao thợ vẫn hàn được đồng?', 'Then how do repairers join copper?')],
              [q('Giọt thiếc nhỏ quá', 'The drop was too small'), q('Mối hàn điện tử còn nhỏ hơn thế mà?', 'Are joints in a phone not smaller still?')],
              [q('Dây nguội làm thiếc đông lại trước khi kịp loang và bám', 'The cold wire froze the solder before it could spread and bond'), q('Phải làm nóng cả hai mặt thì thiếc mới chảy vào.', 'Both faces must be hot for solder to flow in.'), true],
              [q('Giọt thiếc giận Nam vì đã làm nó té đau từ trên cao xuống', 'The drop is cross with Nam for letting it fall from so high up'), q('Giọt thiếc có biết giận không?', 'Can solder sulk?')]
            ],
            q('Thợ gọi đó là mối hàn nguội: nhìn có vẻ dính mà không dẫn điện tốt.', 'Repairers call it a cold joint: it looks stuck but conducts badly.'),
            { svg: figC2, alt: q('Giọt thiếc trên dây đồng nguội.', 'A drop of solder on a cold wire.') }) },
          { type: 'chain', title: q('Bạc lấp lánh mà độc', 'Silvery but harmful'), items: [
              { svg: figLead, alt: q('Ô nguyên tố số 82.', 'The box for element 82.'), text: q('**Chì** hại **não và thần kinh**, nhất là trẻ em. Loại **không chì** chảy ở khoảng 217 °C.', '**Lead** harms the **brain and nerves**, above all in children. **Lead-free** solder melts at about 217 °C.') },
              { svg: figFume, alt: q('Khói bay lên từ mỏ hàn.', 'Smoke rising from an iron.'), text: q('Khói lúc hàn chủ yếu từ **nhựa thông**. Hít hoài có thể bị **hen**. Phải hút khói đi.', 'Soldering smoke comes mostly from **rosin**. Breathing it often can cause **asthma**. Draw it away.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ nguyên tử như viên bi. Thật ra khi nguội, thiếc và chì tách thành từng lớp nhỏ xen nhau.', 'We draw atoms as marbles. In fact, on cooling, tin and lead part into small alternating layers.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cái gì chảy, cái gì vẫn rắn, và mặt tiếp giáp có sạch không?', 'Ask: what melts, what stays solid, and is the surface clean?') },
        keyPoints: [
          { svg: figMix, alt: q('Hợp kim khéo chảy dễ hơn từng kim loại.', 'A good alloy melts lower than its parts.'), text: q('Nhờ vậy dây đồng không bị hỏng.', 'So the copper wire is unharmed.') },
          { svg: figFlux, alt: q('Nhựa thông tẩy oxide để thiếc bám.', 'Rosin clears oxide so solder grips.'), text: q('Mặt bẩn hay nguội thì thiếc vón lại.', 'On dirty or cold metal it balls up.') },
          { svg: figLead, alt: q('Chì và khói hàn đều có hại.', 'Lead and fumes are both harmful.'), text: q('Thoáng khí, rửa tay, không ngậm.', 'Fresh air, clean hands, never in the mouth.') }
        ],
        links: [
          { lesson: 'c12-metals', note: q('Con đã biết kim loại là các ion xếp thành mạng tinh thể. Hợp kim làm mạng đó xô lệch, nên tính chất đổi.', 'You know metals are ions in a crystal lattice. Alloying makes that lattice crooked, so properties change.') }
        ]
      },
      practice: {
        questions: [
          mc('c12sm-p1', 'find-error',
            q('Bạn nói: “Hàn thiếc là nung chảy hai đầu dây đồng cho chúng nhập vô nhau.” Nhầm ở đâu?', 'A friend says, “Soldering melts the two copper ends so they flow into one.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đồng chảy ở hơn 1000 °C. Mỏ hàn có nóng tới đó không?', 'Copper melts above 1000 °C. Is the iron that hot?')],
              [q('Phải nói là nung chảy lớp nhựa bọc dây', 'It should say the plastic covering melts'), q('Nhựa có dẫn điện không?', 'Does plastic conduct?')],
              [q('Phải nói là hai đầu dây tự tìm tới hôn nhau mỗi khi cả nhà tắt đèn', 'It should say the two ends kiss whenever the lights in the house go out'), q('Dây có môi không?', 'Have wires got lips?')],
              [q('Đồng vẫn rắn; chỉ có thiếc hàn chảy ra rồi nối hai bên', 'Copper stays solid; just the solder melts and bridges them'), q('Giống keo, mà keo này dẫn điện.', 'Like glue, but glue that conducts.'), true]
            ],
            q('Hàn sắt làm cổng thì khác: ở đó chính miếng sắt bị nung chảy.', 'Welding an iron gate is different: there the iron itself melts.'),
            { svg: figP1, alt: q('Hai đầu dây đồng.', 'Two ends of copper wire.') }),
          mc('c12sm-p2', 'what-if',
            q('Giả sử thợ đổi sang thiếc hàn không chì, mà vẫn để mỏ hàn ở 200 °C như cũ. Chuyện gì xảy ra?', 'Suppose a repairer switches to lead-free solder but leaves the iron at 200 °C. What happens?'),
            [
              [q('Hàn nhanh hơn', 'Soldering gets faster'), q('Loại này chảy dễ hay khó hơn?', 'Is this kind easier to melt or harder?')],
              [q('Thiếc bốc hơi hết', 'The solder boils away'), q('200 độ có đủ làm sôi kim loại này không?', 'Can 200 degrees boil this metal?')],
              [q('Thiếc trơ ra, không chảy', 'The solder just sits there, unmelted'), q('Nó cần tới 217 °C.', 'It needs 217 °C.'), true],
              [q('Thiếc tự kêu thêm chì ở tiệm bên cạnh qua chơi cho đủ đội', 'The solder phones some lead from the shop next door to make up the team'), q('Thiếc có gọi điện được không?', 'Can solder make phone calls?')]
            ],
            q('Vì vậy đổi vật liệu thì phải chỉnh cả dụng cụ.', 'Change the material, and the tool must be adjusted too.'),
            { svg: figP2, alt: q('Mỏ hàn và viên thiếc.', 'An iron and a ball of solder.') }),
          mc('c12sm-p3', 'explain',
            q('Cái quạt cũ lúc chạy lúc không. Lắc nhẹ dây thì nó lại quay. Thợ nói mối hàn bị nứt. Vì sao nó nứt?', 'An old fan works on and off. Wiggle the cord and it spins again. The repairer says a joint has cracked. Why did it crack?'),
            [
              [q('Quạt màu cũ quá', 'The fan’s paint is old'), q('Sơn có nằm trong mạch điện không?', 'Is paint part of the circuit?')],
              [q('Rung và nóng lạnh lặp hoài làm kim loại mỏi', 'Endless shaking and heating tire the metal'), q('Vết nứt nhỏ lớn dần theo năm tháng.', 'A tiny crack grows over the years.'), true],
              [q('Nhựa thông còn thơm', 'The rosin still smells nice'), q('Mùi có làm nứt kim loại không?', 'Can a smell crack metal?')],
              [q('Điện chạy ngược', 'Current ran backwards'), q('Điện nhà đổi chiều suốt, mà mối hàn khác có nứt không?', 'House current always alternates. Do other joints crack?')]
            ],
            q('Đồ điện chập chờn thì rút phích, nhờ người biết sửa. Đừng lắc cho nó chạy tiếp.', 'If a device flickers, unplug it and ask a repairer. Do not keep wiggling it.'),
            { svg: figP3, alt: q('Cây quạt điện.', 'An electric fan.') }),
          {
            id: 'c12sm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cuộn thiếc hàn nặng 300 g, trong đó thiếc chiếm 63%, còn lại là chì. Có bao nhiêu gam thiếc?', 'A 300 g reel of solder is 63% tin, the rest lead. How many grams of tin are there?'),
            figure: { svg: figP4, alt: q('Một cuộn thiếc hàn.', 'A reel of solder.') },
            answer: 189, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 111, feedback: q('Đó là phần của kim loại kia.', 'That is the other metal’s share.') },
              { value: 63, feedback: q('Con mới tính cho 100 g.', 'You worked it out for 100 g.') }
            ],
            wrongFeedback: q('63% nghĩa là cứ 100 g thì có mấy gam thiếc?', '63% means how many grams of tin in each 100 g?'),
            hint: q('Lấy khối lượng cả cuộn nhân 63 rồi chia 100.', 'Multiply the reel’s mass by 63, then divide by 100.'),
            explain: q('Phần còn lại là chì, nên cuộn này không phải đồ chơi.', 'The rest is lead, so this reel is no toy.')
          },
          {
            id: 'c12sm-p5', type: 'order', kind: 'predict',
            prompt: q('Hàn một mối nối cho đẹp. Xếp thứ tự.', 'Making a good joint. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cạo sạch hai đầu dây, chấm nhựa thông', 'Scrape both ends clean and add rosin') },
              { text: q('Áp mỏ hàn cho cả hai đầu cùng nóng', 'Hold the iron so both ends get hot') },
              { text: q('Đưa thiếc vào, nó chảy loang ra', 'Feed in solder; it melts and spreads') },
              { text: q('Nhấc mỏ hàn ra, giữ yên cho đông lại', 'Lift the iron and keep still while it sets') }
            ],
            wrongFeedback: q('Muốn thiếc loang ra thì mặt đồng phải thế nào?', 'What must the copper be like for solder to spread?'),
            hint: q('Sạch, nóng, chảy, đông.', 'Clean, hot, flow, set.'),
            explain: q('Lúc đang đông mà lay động thì mối hàn bị rạn.', 'Jiggle it while it sets and the joint cracks.')
          },
          mc('c12sm-p6', 'compute',
            q('Một mẩu thiếc nguyên chất nặng 5,95 g. Mỗi mol thiếc nặng 119 g. Trong mẩu đó có bao nhiêu mol?', 'A bit of pure tin weighs 5.95 g. One mole of tin weighs 119 g. How many moles are in it?'),
            [
              [q('0,05 mol', '0.05 mol'), q('Khối lượng chia cho khối lượng mol.', 'Mass divided by molar mass.'), true],
              [q('20 mol', '20 mol'), q('Con chia ngược. Mẩu bé xíu có tới vậy không?', 'You divided the wrong way. So many in a tiny bit?')],
              [q('0,5 mol', '0.5 mol'), q('Coi lại dấu phẩy.', 'Check the decimal place.')],
              [q('708,05 mol', '708.05 mol'), q('Nhân hai số lại thì ra số mol sao?', 'Does multiplying the two give moles?')]
            ],
            q('Mẩu thiếc bằng đầu ngón tay mà có hàng chục nghìn tỉ tỉ nguyên tử.', 'A fingertip of tin holds tens of thousands of billion billion atoms.'),
            { svg: figP6, alt: q('Một mẩu thiếc.', 'A bit of tin.') })
        ]
      },
      apply: {
        intro: q('Bao bo mạch cũ, hàng lớp mẫu giáo, và anh thợ ngậm thiếc.', 'Old circuit boards, a wobbly line of toddlers, and a risky habit.'),
        questions: [
          mc('c12sm-a1', 'real-world',
            q('Nam nhặt được bao bo mạch cũ, tính đốt lên để lấy kim loại bán. Con nói gì?', 'Nam finds a bag of old circuit boards and plans to burn them to sell the metal. What do you say?'),
            [
              [q('Đừng đốt: khói có chì và chất độc; đem tới điểm thu gom rác điện tử', 'Do not burn: the smoke has lead and toxins; take it to an e-waste point'), q('Ở đó có máy lấy kim loại mà không phun khói.', 'They recover metal without the smoke.'), true],
              [q('Đốt ở bãi đất trống là được', 'Burn it on open ground'), q('Gió đưa khói đi đâu?', 'Where does the wind take the smoke?')],
              [q('Bỏ vô thùng rác thường', 'Put it in the ordinary bin'), q('Mưa thấm qua bãi rác sẽ rửa chì đi đâu?', 'Where will rain wash the lead from a dump?')],
              [q('Đem chôn dưới gốc xoài cho cây mọc ra điện thoại mới', 'Bury it under the mango tree so it grows new phones'), q('Cây xoài có ra điện thoại không?', 'Do mango trees bear phones?')]
            ],
            q('Lỡ cầm bo mạch cũ thì rửa tay bằng xà bông trước khi ăn.', 'If you have handled old boards, wash with soap before eating.'),
            { svg: figA1, alt: q('Bo mạch trên ngọn lửa.', 'A circuit board above flames.') }),
          mc('c12sm-a2', 'connect',
            q('Lớp toàn bạn cao bằng nhau thì xếp hàng lẹ. Trộn thêm mấy em mẫu giáo vô, hàng cứ rối, phải thật yên mới xếp xong. Giống điều gì trong bài?', 'A class of equal heights lines up fast. Mix in some toddlers and the rows keep breaking; all must be very calm to finish. What in the lesson is this like?'),
            [
              [q('Nhựa thông tẩy lớp gỉ', 'Rosin clearing the tarnish'), q('Ở đây có ai lau dọn gì không?', 'Is anyone cleaning here?')],
              [q('Khói hàn bay vào mũi', 'Fumes going up a nose'), q('Chuyện nói về chỗ đứng hay về hơi thở?', 'Is this about places or breath?')],
              [q('Thiếc lỏng loang ra thật đều trên khắp mặt dây đồng đã sạch và nóng', 'Liquid solder spreading evenly over copper that is already clean and hot'), q('Hàng lối đang nói tới lỏng hay rắn?', 'Do neat rows stand for liquid or solid?')],
              [q('Hợp kim khó xếp thành tinh thể nên phải nguội hơn mới đông', 'An alloy struggles to form crystals, so it must be cooler to set'), q('Hai cỡ nguyên tử chen nhau làm rối hàng.', 'Two sizes of atom upset the rows.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: khi đông, thiếc và chì tách ra thành từng lớp mỏng xen kẽ, còn các em thì đứng lẫn vào nhau.', 'The picture breaks at one point: on setting, tin and lead part into thin layers, while the children stay mixed.'),
            { svg: figA2, alt: q('Hàng ngay ngắn và hàng lộn xộn.', 'A neat row and a messy row.') }),
          {
            id: 'c12sm-a3', type: 'open', kind: 'explain',
            prompt: q('Anh thợ ngậm sợi thiếc hàn trong miệng cho rảnh tay. Anh cười: “Chút xíu có sao đâu!” Con góp ý sao cho lịch sự?', 'A repairer holds solder wire in the mouth to keep both hands free. “A little does no harm!” What could you politely say?'),
            figure: { svg: figA3, alt: q('Người ngậm sợi thiếc.', 'A person with solder wire in the mouth.') },
            points: [
              q('Nhiều loại có chì. Chì vô người thì tích lại, hại thần kinh.', 'Many kinds contain lead, which builds up and harms the nerves.'),
              q('Dùng giá đỡ sợi thiếc, rửa tay trước khi ăn.', 'Use a reel stand, and wash hands before eating.'),
              q('Loại không chì vẫn có khói hại phổi, nên vẫn cần thoáng khí.', 'Lead-free still gives harmful smoke, so fresh air matters.')
            ],
            model: q('Con nói: “Anh ơi, trong đó hay có chì. Mỗi ngày một chút, nó ở lại trong người lâu lắm. Anh mua cái giá đỡ cuộn thiếc cho rảnh tay nha.” Con hỏi thêm anh có quạt hút khói chưa, và nhắc anh rửa tay trước khi ăn, nhất là trước khi bế em bé.', 'I say, “That wire often has lead in it. A little each day stays in the body for years. A reel stand would free your hands.” I ask if there is a fan for the smoke, and mention washing hands before eating and before holding a baby.'),
            explain: q('Góp ý mà kèm một cách làm khác thì người ta dễ nghe hơn.', 'Advice is easier to take when it comes with another way.')
          }
        ],
        mission: q('Thử chuyện “trộn vào thì dễ chảy hơn”: lấy hai viên nước đá bằng nhau để trên hai cái dĩa. Rắc một muỗng muối lên một viên. Viên nào chảy trước? Dĩa có muối lạnh lắm, đừng giữ tay lâu trên đó.', 'Try “mixing makes melting easier”: put two equal ice cubes on two plates. Sprinkle a spoon of salt on one. Which melts first? The salty plate gets very cold, so do not keep fingers on it.')
      },
      review: {
        cards: [
          { id: 'c12sm-r1', front: q('Thiếc hàn là gì?', 'What is solder?'), back: q('Hợp kim chảy dễ, dùng để nối kim loại.', 'An easily melted alloy that joins metals.') },
          { id: 'c12sm-r2', front: q('Vì sao phải có nhựa thông?', 'Why use rosin?'), back: q('Để tẩy lớp oxide.', 'To clear the oxide.') },
          { id: 'c12sm-r3', front: q('Lúc hàn, dây đồng có chảy không?', 'Does copper wire melt in soldering?'), back: q('Không, chỉ thiếc hàn chảy.', 'No, just the solder.') },
          { id: 'c12sm-r4', front: q('Mối hàn nguội là gì?', 'What is a cold joint?'), back: q('Thiếc đông trước khi kịp bám.', 'Solder that set before it could grip.') },
          { id: 'c12sm-r5', front: q('Hàn xong phải làm gì trước khi ăn?', 'What must you do before eating?'), back: q('Rửa tay bằng xà bông.', 'Wash hands with soap.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
