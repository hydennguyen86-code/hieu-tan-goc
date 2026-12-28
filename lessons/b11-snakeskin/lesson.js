/* Lesson: b11-snakeskin — Rắn lột da: lớp sừng, lớp mới ở dưới, dịch tách lớp (Sinh học 11, sinh trưởng và phát triển, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-snakeskin/shed-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bfdbfe', GY = '#cbd5e1', DG = '#475569', BR = '#92400e', SK = '#fed7aa', WH = '#ffffff', YL = '#facc15', OL = '#65a30d';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function snake(c) { var d = 'M60,96 Q74,60 94,82 Q112,106 124,74 Q130,54 142,50'; return path(d, INK, 17) + path(d, c, 11) + '<ellipse cx="146" cy="46" rx="11" ry="9" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function eye(c) { return '<circle cx="149" cy="44" r="3" fill="' + c + '"/>'; }
  function skin() { return '<path d="M58,92 Q80,58 104,82 Q126,104 152,66" fill="none" stroke="#94a3b8" stroke-width="17" stroke-dasharray="4 4"/>'; }
  function layer(y, c, h) { return rect(56, y, 98, h, c, 1); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(skin() + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figScale = centred(layer(72, SK, 34) + '<path d="M56,72 Q68,44 82,72 Q94,44 106,72 Q118,44 130,72 Q142,44 154,72 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>', 95);
  var figGrow = centred(rect(60, 50, 30, 16, OL, 8) + rect(108, 38, 44, 40, OL, 14) + path('M108,34 H152 M108,82 H152', RD, 5), 94);
  var figNew = centred(layer(26, GY, 18) + layer(56, YL, 18) + layer(80, SK, 28), 95);

  /* learning part 2 */
  var figFluid = centred(layer(24, GY, 18) + layer(48, LB, 16) + layer(70, YL, 18) + ball(80, 56, 3, BL) + ball(104, 56, 3, BL) + ball(128, 56, 3, BL), 95);
  var figRub = centred(snake(OL) + eye(INK) + rect(156, 26, 8, 80, BR, 1), 92);
  var figInside = centred(path('M74,72 H100', INK, 19) + path('M74,72 H100', OL, 13) + '<ellipse cx="68" cy="72" rx="13" ry="11" fill="' + OL + '" stroke="' + INK + '" stroke-width="3"/><circle cx="65" cy="68" r="3" fill="' + INK + '"/>' + path('M100,58 Q136,50 150,72 Q136,94 100,86', '#94a3b8', 5) + path('M136,30 H100 M111,21 L99,30 L111,39', RD, 5), 97);

  /* learning part 3 */
  var figOften = centred(path('M60,92 Q74,74 88,92', INK, 11) + path('M60,92 Q74,74 88,92', OL, 6) + path('M104,96 Q114,58 128,80 Q140,102 152,62', INK, 15) + path('M104,96 Q114,58 128,80 Q140,102 152,62', OL, 9) + rect(62, 30, 8, 18, GY, 1) + rect(74, 30, 8, 18, GY, 1) + rect(86, 30, 8, 18, GY, 1) + rect(126, 26, 8, 18, GY, 1), 93);
  var figHuman = centred('<path d="M58,108 V70 Q104,50 150,70 V108 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + ball(74, 42, 3, SK) + ball(92, 32, 3, SK) + ball(112, 40, 3, SK) + ball(130, 28, 3, SK) + ball(138, 48, 3, SK), 96);

  /* questions */
  var figC1 = card('<path d="M56,78 Q70,34 116,38 Q152,46 154,72 Q150,96 104,96 H56 Z" fill="' + OL + '" stroke="' + INK + '" stroke-width="4"/>' + ball(112, 60, 13, '#cbd5f5') + sep(172) + ques(286, 84), 126);
  var figC2 = card(snake(OL) + eye(INK) + sep(172) + ques(286, 84), 126);
  var figP1 = card(skin() + sep(172) + ques(286, 84), 126);
  var figP2 = card(path('M58,64 H146', INK, 25) + path('M58,64 H146', OL, 18) + path('M126,48 V80', '#94a3b8', 9) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(104, 64, 34, OL) + ball(104, 64, 20, YL) + '<ellipse cx="104" cy="64" rx="5" ry="16" fill="' + INK + '"/>' + sep(172) + ques(286, 84), 126);
  var figP4 = card(skin() + path('M58,24 H150 M58,16 V32 M150,16 V32', RD, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 58, 34, 14, OL, 7) + rect(106, 54, 48, 20, OL, 10) + sep(172) + ques(286, 84), 126);
  var figA1 = card([[76, 94], [104, 94], [132, 94], [90, 70], [118, 70]].map(function (p) { return ball(p[0], p[1], 13, '#d6a46b') + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="none" stroke="' + BR + '" stroke-width="2"/>'; }).join('') + '<path d="M62,42 Q78,26 96,38 Q112,48 134,32" fill="none" stroke="#94a3b8" stroke-width="9" stroke-dasharray="4 4"/>' + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M84,22 L56,42 L68,60 L78,52 V106 H130 V52 L140,60 L152,42 L124,22 Q104,38 84,22 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(60, 48, 88, 34, SK, 16) + path('M92,58 L116,72', RD, 7) + sep(172) + ques(286, 84), 126);
  var figSummary = figNew;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-snakeskin',
    version: 1,
    minutes: 45,
    summary: q('Lớp sừng ngoài cùng của rắn là tế bào chết, không lớn theo thân. Rắn dựng sẵn lớp mới ở dưới, dịch tách hai lớp, rồi trườn ra khỏi cả tấm da cũ.', 'A snake’s outer horny layer is dead cells and cannot grow. A new layer forms below, fluid parts the two, and the snake slides out of the whole old skin.'),
    terms: [q('lột xác', 'ecdysis (moulting)'), q('lớp sừng', 'horny layer'), q('vảy', 'scale'), q('keratin', 'keratin')],
    videos: [
      { kind: 'video', lang: 'vi', source: '10 VẠN CÂU HỎI VÌ SAO', verified: '2026-12-27', title: q('Tại sao rắn lại lột da?', 'Why do snakes shed their skin? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=NwCw312DTN0' },
      { kind: 'video', lang: 'en', source: 'Mystery Science', verified: '2026-12-27', title: q('Vì sao rắn lột da? (tiếng Anh)', 'Why do snakes shed their skin?'), url: 'https://www.youtube.com/watch?v=jHmhlBb13Xo' }
    ],
    steps: {
      hook: {
        scenario: q('Sau hè nhà bà, Lan thấy một “con rắn” trong veo, nhẹ hều, nằm vắt qua cục gạch. Có đủ vảy, đủ đầu đuôi, cả hai con mắt. Mà bên trong rỗng tuếch!', 'Behind Grandma’s house Lan finds a see-through “snake”, light as air, draped over a brick. It has scales, a head, a tail, even two eyes. But inside there is nothing!'),
        prompt: q('Con rắn đâu mất rồi?', 'Where did the snake go?'),
        figure: { svg: figHook, alt: q('Tấm da rắn rỗng.', 'An empty snakeskin.') },
        options: [
          { text: q('Bị kiến ăn hết phần thịt', 'Ants ate all the meat') },
          { text: q('Tan ra dưới nắng', 'It melted in the sun') },
          { text: q('Nó đã chui ra và bò đi', 'It slipped out and crawled away') }
        ],
        answer: 2,
        reveal: q('Lan vừa gặp một tấm da lột. Rắn lớn lên mà lớp ngoài cùng thì không lớn theo. Nên nó làm một lớp mới ở dưới, rồi chui ra khỏi lớp cũ, bỏ lại nguyên một tấm từ mõm tới đuôi. Bà dặn: đứng ngắm thôi, đừng thò tay vào bụi.', 'Lan has met a shed skin. A snake grows but its outermost layer does not. So it makes a new layer below and slips out of the old one, leaving a single piece from snout to tail. Grandma says: look, but keep your hands out of the bushes.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-snakeskin/shed-lab',
        tasks: [
          { id: 'b11mo-t1', auto: true, text: q('Mở Lột dễ hay khó. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Easy or hard to shed. Get 4 cases right on the first guess.') },
          { id: 'b11mo-t2', auto: true, text: q('Mở Gần rắn cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Staying safe near snakes. Get 4 cases right on the first guess.') },
          { id: 'b11mo-t3', auto: false, text: q('Sau khi tắm, chà nhẹ khuỷu tay. Có vụn trắng nhỏ xíu rơi ra không? Đó là gì? Kể rồi đánh dấu.', 'After a bath, rub your elbow gently. Do tiny white bits come off? What are they? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao áo chật', 'Why the coat gets tight'), items: [
              { svg: figScale, alt: q('Lớp vảy phủ trên da.', 'Scales covering the skin.'), text: q('Ngoài cùng của rắn là **lớp sừng**: **tế bào chết** chứa đầy **keratin**, cứng và chống khô.', 'A snake’s outside is a **horny layer**: **dead cells** full of **keratin**, tough and drought-proof.') },
              { svg: figGrow, alt: q('Thân to ra, lớp ngoài không đổi.', 'The body widens, the outside does not.'), text: q('Tế bào chết **không lớn, không sửa** được. Thân dài ra thì lớp ngoài **chật và mòn**.', 'Dead cells **cannot grow or mend**. As the body gets longer, the outside gets **tight and worn**.') },
              { svg: figNew, alt: q('Lớp mới dưới lớp cũ.', 'A new layer under the old.'), text: q('Bên dưới, **tế bào sống** phân chia, dựng sẵn **một lớp mới** ngay dưới lớp cũ.', 'Below, **living cells** divide and build **a new layer** right under the old one.') }
          ] },
          { type: 'check', question: mc('b11mo-c1', 'predict',
            q('Vài hôm trước khi lột da, mắt con rắn đục màu xanh sữa. Mấy hôm ấy nó cư xử thế nào?', 'A few days before shedding, a snake’s eyes turn a milky blue. How does it behave on those days?'),
            [
              [q('Đi săn hăng hơn', 'It hunts more eagerly'), q('Mắt đục thì ngắm mồi dễ hay khó?', 'With cloudy eyes, is aiming easy or hard?')],
              [q('Trốn kĩ và dễ giật mình', 'It hides away and startles easily'), q('Nhìn mờ nên nó thấy bất an, dễ cắn để tự vệ.', 'Seeing poorly, it feels unsafe and may bite in defence.'), true],
              [q('Bay lên cây ngủ', 'It flies up a tree to sleep'), q('Rắn có cánh không?', 'Has a snake got wings?')],
              [q('Đeo kính mát, ra đường khoe với mấy con ếch là mắt mình mới nhuộm màu thời trang', 'It puts on shades and shows the frogs its fashionable new eye colour'), q('Rắn có tai để móc kính không?', 'Has it ears to hold the glasses?')]
            ],
            q('Người nuôi rắn thấy mắt đục thì để yên, không bế nó lên.', 'Keepers who see cloudy eyes leave the snake alone and do not lift it.'),
            { svg: figC1, alt: q('Đầu rắn có mắt đục.', 'A snake head with a cloudy eye.') }) },
          { type: 'chain', title: q('Chui ra khỏi áo', 'Climbing out of the coat'), items: [
              { svg: figFluid, alt: q('Dịch nằm giữa hai lớp.', 'Fluid between the layers.'), text: q('Cơ thể tiết **dịch** vào giữa **hai lớp** để tách chúng. Lúc ấy da xỉn, **mắt đục**.', 'The body sends **fluid** between the **two layers** to part them. The skin dulls and the **eyes cloud**.') },
              { svg: figRub, alt: q('Rắn cọ mõm vào gỗ.', 'A snake rubbing on wood.'), text: q('Rắn **cọ mõm** vào đá, vào gỗ cho **mép da** ở miệng bong ra trước.', 'The snake **rubs its snout** on stone or wood so the **edge** at the mouth lifts first.') },
              { svg: figInside, alt: q('Da cũ lộn ngược ra sau.', 'Old skin turning inside out.'), text: q('Rồi nó trườn tới. Da cũ **lộn trái** ra sau như **cởi vớ**, thường nguyên một tấm.', 'Then it slides forward. The old skin turns **inside out** behind it, like **a sock**, usually in one piece.') }
          ] },
          { type: 'check', question: mc('b11mo-c2', 'explain',
            q('Tấm da vừa lột đem đo thì dài hơn chính con rắn. Vì sao?', 'A freshly shed skin is measured, and it is longer than the snake itself. Why?'),
            [
              [q('Con rắn vừa bị lùn đi', 'The snake has just shrunk'), q('Xương rắn có ngắn lại trong một buổi không?', 'Can its bones shorten in one morning?')],
              [q('Đó là da của con khác', 'It is another snake’s skin'), q('Đề nói da vừa lột của chính nó mà?', 'The skin is its own, is it not?')],
              [q('Phần da gấp giữa các vảy bị kéo thẳng ra', 'The skin folded between scales is pulled out flat'), q('Trên thân rắn, vảy xếp chồng lên nhau như mái ngói.', 'On the body, scales overlap like roof tiles.'), true],
              [q('Tấm da được tự do nên vươn vai một cái thật dài cho đã rồi mới chịu nằm yên', 'Free at last, the skin has a good long stretch before lying down'), q('Da đã rời ra có tự cử động không?', 'Can shed skin move by itself?')]
            ],
            q('Vì vậy nhặt được da rắn dài thì đừng vội tin có con rắn khổng lồ quanh đây.', 'So a long skin does not prove a giant snake is about.'),
            { svg: figC2, alt: q('Con rắn.', 'A snake.') }) },
          { type: 'chain', title: q('Ai cũng thay da', 'Everyone sheds'), items: [
              { svg: figOften, alt: q('Rắn con lột nhiều lần hơn.', 'Young snakes shed more.'), text: q('**Rắn con** lớn nhanh nên **lột nhiều lần hơn** rắn già. Rắn trưởng thành **vẫn lột** suốt đời.', '**Young snakes** grow fast, so they **shed more often**. Adults **keep shedding** all their lives.') },
              { svg: figHuman, alt: q('Vụn da người rơi ra.', 'Flakes of human skin.'), text: q('Con cũng thay lớp sừng, nhưng rụng **từng vụn li ti** mỗi ngày nên **không để ý**.', 'You shed your horny layer too, but in **tiny flakes** every day, so you **do not notice**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ da có vài lớp phẳng. Da rắn thật có nhiều lớp hơn và vảy xếp chồng lên nhau.', 'We draw skin as a few flat layers. Real snake skin has more layers, with overlapping scales.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: phần nào là tế bào chết, và lớp thay thế nằm ở đâu?', 'Ask: which part is dead cells, and where is the replacement?') },
        keyPoints: [
          { svg: figGrow, alt: q('Lớp sừng chết không lớn theo thân.', 'The dead layer cannot grow.'), text: q('Nên phải thay.', 'So it must be replaced.') },
          { svg: figNew, alt: q('Lớp mới có sẵn ở dưới.', 'The new layer is ready below.'), text: q('Rồi lớp cũ mới bong.', 'Then the old one lifts.') },
          { svg: figFluid, alt: q('Dịch tách hai lớp, mắt rắn đục.', 'Fluid parts the layers; eyes cloud.'), text: q('Lúc ấy đừng tới gần.', 'Keep away at that time.') }
        ],
        links: [
          { lesson: 'b11-animal-growth', note: q('Con đã biết sâu bọ lột xác để lớn. Rắn cũng lột, nhưng nó có xương bên trong nên lớn dần đều, không đợi tới lúc lột.', 'You know insects moult to grow. Snakes shed too, but with bones inside they grow steadily, not just at each shed.') }
        ]
      },
      practice: {
        questions: [
          mc('b11mo-p1', 'find-error',
            q('Bạn nhặt được một tấm da rắn mỏng và nói: “Con rắn này chết rồi, còn lại mỗi cái xác.” Nhầm ở đâu?', 'A friend picks up a thin snakeskin and says, “This snake died and just its body is left.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Trong tấm da ấy có xương không?', 'Are there bones inside?')],
              [q('Phải nói là con rắn đang ngủ', 'It should say the snake is asleep'), q('Tấm da rỗng thì ai ngủ trong đó?', 'If it is empty, who is asleep?')],
              [q('Phải nói là con rắn đem áo đi phơi, trời mưa quên lấy vô', 'It should say the snake hung its coat to dry and forgot it in the rain'), q('Rắn có dây phơi đồ không?', 'Has a snake got a washing line?')],
              [q('Con rắn đã bò đi, bỏ lại lớp ngoài cùng', 'The snake crawled off and left its outermost layer'), q('Lớp ấy toàn tế bào chết, mỏng và trong.', 'That layer is all dead cells, thin and see-through.'), true]
            ],
            q('Người ta vẫn gọi là “xác rắn”, nhưng chủ nhân có thể còn khoẻ và ở gần.', 'People may call it a “dead snake”, but its owner may be well, and near.'),
            { svg: figP1, alt: q('Tấm da rắn rỗng.', 'An empty snakeskin.') }),
          mc('b11mo-p2', 'what-if',
            q('Không khí quá khô, một vòng da cũ kẹt lại quanh chóp đuôi rắn, lần lột sau lại kẹt thêm. Đuôi sẽ ra sao?', 'The air is too dry and a ring of old skin sticks round the tail tip; next time another ring joins it. What happens to the tail?'),
            [
              [q('Đuôi dài ra thêm', 'The tail grows longer'), q('Bị bó thì có dễ lớn không?', 'Is it easy to grow while squeezed?')],
              [q('Không sao cả', 'Nothing at all'), q('Con quấn dây thun quanh ngón tay cả ngày thì ngón tay thế nào?', 'What if a rubber band stayed on your finger all day?')],
              [q('Bị bó chặt, máu khó tới, có thể hoại tử', 'Squeezed tight, short of blood, it may die off'), q('Da cũ khô lại co rút như vòng dây.', 'Dry old skin tightens like a cord.'), true],
              [q('Đuôi mọc thành cái lục lạc bằng vàng, rắn đem đi biểu diễn ở hội chợ kiếm tiền', 'It grows into a golden rattle and the snake tours the fairs for money'), q('Da khô có hoá thành vàng không?', 'Can dry skin turn into gold?')]
            ],
            q('Người nuôi rắn tăng độ ẩm, đặt chỗ trú ẩm, và nhờ bác sĩ thú y chứ không giật ra.', 'Keepers raise the damp, add a moist hide and ask a vet; they do not yank it off.'),
            { svg: figP2, alt: q('Đuôi rắn có vòng da kẹt.', 'A tail with a ring of stuck skin.') }),
          mc('b11mo-p3', 'explain',
            q('Rắn không chớp mắt được vì không có mí. Vậy lớp che mắt cũ kĩ, trầy xước thì thay bằng cách nào?', 'Snakes cannot blink, as they have no eyelids. So how is a worn, scratched eye cover replaced?'),
            [
              [q('Rắn khóc cho trôi đi', 'The snake cries it away'), q('Nước mắt có làm bong một cái vảy không?', 'Would tears lift a scale?')],
              [q('Miếng che ấy cũng là vảy, đi theo cả tấm da', 'The cover is a scale too and leaves with the whole skin'), q('Nhìn kĩ tấm da lột, con thấy hai ô tròn trong ở chỗ mắt.', 'Look closely at a shed skin: two clear circles sit at the eyes.'), true],
              [q('Rắn dùng lưỡi gỡ ra', 'It peels it with its tongue'), q('Lưỡi rắn dùng để làm gì?', 'What does a snake use its tongue for?')],
              [q('Không bao giờ thay', 'It is never replaced'), q('Nếu vậy rắn già còn thấy đường không?', 'Then could an old snake still see?')]
            ],
            q('Một lần thay da là có luôn “cửa kính” mới.', 'One shed, and it has new “windows” as well.'),
            { svg: figP3, alt: q('Mắt rắn.', 'A snake’s eye.') }),
          {
            id: 'b11mo-p4', type: 'numeric', kind: 'compute',
            prompt: q('Tấm da lột dài 90 cm. Người ta thấy nó dài hơn thân rắn 20%. Con rắn dài bao nhiêu cm?', 'A shed skin is 90 cm long. It is found to be 20% longer than the snake. How many cm long is the snake?'),
            figure: { svg: figP4, alt: q('Tấm da rắn và thước đo.', 'A snakeskin and a length mark.') },
            answer: 75, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 72, feedback: q('Con lấy 20% của tấm da. Đề nói 20% của cái gì?', 'You took 20% of the skin. Of what is the 20% here?') },
              { value: 108, feedback: q('Con rắn dài hơn hay ngắn hơn tấm da?', 'Is the snake longer or shorter than the skin?') }
            ],
            wrongFeedback: q('Coi thân rắn là một trăm phần trăm. Tấm da là bao nhiêu phần trăm?', 'Call the snake a hundred percent. What percentage is the skin?'),
            hint: q('Chia chiều dài tấm da cho tỉ số ấy.', 'Divide the skin length by that ratio.'),
            explain: q('Số phần trăm này chỉ là ví dụ, mỗi tấm da giãn khác nhau.', 'This percentage is an example; each skin stretches differently.')
          },
          {
            id: 'b11mo-p5', type: 'order', kind: 'predict',
            prompt: q('Một lần thay da: xếp thứ tự.', 'One shed: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lớp da mới hình thành ở dưới', 'A new layer forms underneath') },
              { text: q('Dịch chen vào giữa, mắt đục', 'Fluid slips between and the eyes cloud') },
              { text: q('Dịch rút đi, mắt trong lại', 'The fluid drains and the eyes clear') },
              { text: q('Cọ mõm vào vật nhám, trườn ra', 'It rubs its snout on something rough and slides out') }
            ],
            wrongFeedback: q('Áo mới có trước hay sau khi cởi áo cũ?', 'Is the new coat ready before the old one goes?'),
            hint: q('Lớp mới, mắt đục, mắt trong, trườn ra.', 'New layer, cloudy, clear, out.'),
            explain: q('Từ lúc mắt trong lại tới lúc lột thường mất vài ngày.', 'It usually takes a few days from clear eyes to the shed.')
          },
          mc('b11mo-p6', 'compute',
            q('Con rắn con dài từ 40 cm lên 52 cm, bề ngang cũng tăng cùng tỉ lệ. Diện tích da gấp mấy lần lúc đầu?', 'A young snake grows from 40 cm to 52 cm and widens in the same ratio. How many times its first skin area does it have?'),
            [
              [q('1,69 lần', '1.69 times'), q('Dài thêm và rộng thêm, nên nhân tỉ số hai lần.', 'Longer and wider, so the ratio is multiplied twice.'), true],
              [q('1,3 lần', '1.3 times'), q('Đó là chiều dài. Bề ngang có tăng không?', 'That is length. Did the width grow?')],
              [q('2,6 lần', '2.6 times'), q('Con gấp đôi tỉ số. Dài và rộng thì cộng hay nhân?', 'You doubled the ratio. For length and width, add or multiply?')],
              [q('12 lần', '12 times'), q('Đó là số cm dài thêm. Đề hỏi gấp mấy lần?', 'That is the extra centimetres. How many times is asked for?')]
            ],
            q('Lớn thêm chưa tới một phần ba chiều dài mà cần thêm gần bảy phần mười da. Áo cũ chật là phải.', 'Under a third more length, yet almost seven tenths more skin. No wonder the old coat is tight.'),
            { svg: figP6, alt: q('Rắn nhỏ và rắn lớn hơn.', 'A small snake and a bigger one.') })
        ]
      },
      apply: {
        intro: q('Đống củi sau nhà, cái áo chật, và vết trầy trên tay em.', 'A woodpile, a tight shirt, and a graze on a small arm.'),
        questions: [
          mc('b11mo-a1', 'real-world',
            q('Dọn sân, Nam thấy tấm da rắn còn mềm vắt trên đống củi. Nam tính lật củi lên tìm con rắn. Con khuyên gì?', 'Tidying the yard, Nam finds a soft, fresh snakeskin on the woodpile and wants to lift the logs to find the snake. What do you advise?'),
            [
              [q('Lùi ra xa, báo người lớn, đừng lật củi', 'Step well back, tell an adult and leave the logs alone'), q('Da còn mềm nghĩa là nó vừa lột, có thể ở ngay đó.', 'Soft skin means a recent shed, so it may be right there.'), true],
              [q('Lật nhanh tay cho rắn không kịp cắn', 'Flip the logs fast so it cannot bite'), q('Con nhanh hơn cú cắn của rắn không?', 'Are you quicker than a snake’s bite?')],
              [q('Đổ xăng đốt đống củi', 'Pour petrol and burn the pile'), q('Đốt lửa trong sân thì cái gì cháy theo?', 'A fire in the yard: what else burns?')],
              [q('Ngồi xuống đống củi hát ru cho rắn ngủ, rồi xin nó tấm da làm khăn choàng cổ', 'Sit on the logs singing lullabies, then ask it for the skin as a scarf'), q('Rắn có nghe hát mà ngủ không?', 'Does singing send a snake to sleep?')]
            ],
            q('Lỡ bị cắn: ra xa con rắn, giữ yên chỗ cắn, gọi 115 và tới bệnh viện ngay. Đừng rạch, đừng hút, đừng buộc chặt, đừng đắp lá.', 'If bitten: move away from the snake, keep the limb still, call 115 (in Vietnam) and get to hospital at once. Do not cut, suck, tie it tight or put leaves on it.'),
            { svg: figA1, alt: q('Đống củi có da rắn.', 'A woodpile with a snakeskin.') }),
          mc('b11mo-a2', 'connect',
            q('Áo năm ngoái của em bé chật căng. Bà may xong cái áo mới, để sẵn, rồi mới cho em cởi áo cũ ra. Giống điều gì trong bài?', 'A toddler’s shirt from last year is bursting. Grandma finishes sewing the new one first, and just then takes off the old. What in the lesson is this like?'),
            [
              [q('Cọ mõm vào vật nhám', 'Rubbing the snout on something rough'), q('Bà có cọ áo vào đâu không?', 'Did Grandma rub the shirt on anything?')],
              [q('Mắt rắn đục', 'The snake’s cloudy eyes'), q('Em bé có bị mờ mắt không?', 'Did the child’s eyes go cloudy?')],
              [q('Người rụng da từng chút một', 'People losing skin bit by bit'), q('Áo rớt từng mảnh hay cởi một lượt?', 'Did the shirt fall in bits or come off at once?')],
              [q('Có sẵn lớp thay thế rồi mới bỏ lớp chật', 'A replacement is ready before the tight one goes'), q('Nhờ vậy không lúc nào bị hở.', 'So there is never a bare moment.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: áo do bà may, còn da mới do chính tế bào của rắn làm ra.', 'The picture breaks at one point: Grandma sews the shirt, but the snake’s own cells make the skin.'),
            { svg: figA2, alt: q('Cái áo nhỏ.', 'A small shirt.') }),
          {
            id: 'b11mo-a3', type: 'open', kind: 'explain',
            prompt: q('Em con bị trầy tay. Có người bày: tán da rắn lột thành bột rồi rắc lên vết thương cho mau lành. Con nói gì?', 'Your little sibling has a grazed arm. Someone suggests grinding shed snakeskin and sprinkling it on to heal faster. What do you say?'),
            figure: { svg: figA3, alt: q('Cánh tay có vết trầy.', 'An arm with a graze.') },
            points: [
              q('Da rắn lột có thể mang vi khuẩn, rắc lên dễ nhiễm trùng.', 'Shed skin may carry bacteria, so the graze could get infected.'),
              q('Rửa vết trầy bằng nước sạch và xà bông, rồi băng lại.', 'Wash the graze with clean water and soap, then cover it.'),
              q('Sưng đỏ, có mủ hay sốt thì đi khám.', 'If it swells, goes red, oozes or brings fever, see a doctor.')
            ],
            model: q('Con nói: “Dạ con cảm ơn, mà để con rửa cho em trước.” Da rắn nằm dưới đất, có thể dính vi khuẩn, rắc vô vết thương hở là nguy. Con rửa bằng nước sạch với xà bông, lau khô xung quanh, dán băng. Mai con coi lại. Nếu sưng đỏ, có mủ hay em sốt thì đưa em đi khám.', 'I say, “Thank you, but let me wash it first.” The skin lay on the ground and may carry bacteria, which is risky on an open graze. I use clean water and soap, dry round it and put on a plaster. Tomorrow I check. If it is red, swollen, oozing or there is a fever, we see a doctor.'),
            explain: q('Người bày cách có thể có lòng tốt. Mình cảm ơn, rồi chọn cách an toàn.', 'The person may mean well. Say thank you, then choose the safe way.')
          }
        ],
        mission: q('Mang một chiếc vớ dài. Cởi ra bằng cách cuốn từ trên cổ chân xuống, không nắm mũi vớ. Đoán trước: chiếc vớ nằm mặt nào ra ngoài? Nếu rắn cởi áo như vậy thì đầu tấm da hướng về phía nào?', 'Put on a long sock. Take it off by rolling from the ankle down, without pulling the toe. Guess first: which side ends up outside? If a snake undresses like this, which way does the head of the skin point?')
      },
      review: {
        cards: [
          { id: 'b11mo-r1', front: q('Vì sao rắn phải lột da?', 'Why must snakes shed?'), back: q('Lớp sừng chết không lớn theo thân.', 'The dead outer layer cannot grow.') },
          { id: 'b11mo-r2', front: q('Mắt rắn đục báo điều gì?', 'What do cloudy eyes tell us?'), back: q('Nó sắp lột da.', 'It is about to shed.') },
          { id: 'b11mo-r3', front: q('Lớp da mới có từ khi nào?', 'When is the new layer made?'), back: q('Trước khi lớp cũ bong ra.', 'Before the old one comes off.') },
          { id: 'b11mo-r4', front: q('Người có thay da không?', 'Do people shed skin?'), back: q('Có, từng vụn nhỏ mỗi ngày.', 'Yes, in tiny flakes daily.') },
          { id: 'b11mo-r5', front: q('Thấy da rắn còn mềm thì làm gì?', 'You find a soft, fresh skin. What now?'), back: q('Lùi ra và báo người lớn.', 'Step back and tell an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
