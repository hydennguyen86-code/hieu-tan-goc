/* Lesson: c12-popcandy — Kẹo nổ: CO2 bị ép trong đường vô định hình, biến đổi vật lí (Hoá học 12, carbohydrate, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-popcandy/pop-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#f97316', PK = '#f472b6', LP = '#fbcfe8', SK = '#fed7aa', GY = '#cbd5e1';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function holes() { return ball(88, 52, 6, '#ffffff') + ball(112, 48, 6, '#ffffff') + ball(98, 74, 6, '#ffffff') + ball(122, 72, 6, '#ffffff'); }
  function lump(c) { return '<path d="M70,60 L86,32 L122,30 L142,56 L134,90 L92,98 Z" fill="' + (c || PK) + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function pot(c) { return rect(66, 48, 76, 50, c, 6) + path('M56,60 H66 M142,60 H152', INK, 6); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(ball(104, 64, 40, SK) + '<ellipse cx="104" cy="80" rx="18" ry="13" fill="#7f1d1d"/>' + ball(98, 80, 4, PK) + ball(110, 82, 4, PK) + '<circle cx="90" cy="52" r="4" fill="' + INK + '"/><circle cx="118" cy="52" r="4" fill="' + INK + '"/>' + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figMelt = centred(pot('#f59e0b') + path('M84,40 Q76,32 84,24 M104,40 Q96,32 104,24 M124,40 Q116,32 124,24', '#94a3b8', 4) + path('M84,114 V104 M104,114 V104 M124,114 V104', OR, 6), 96);
  var figPress = centred(rect(66, 42, 76, 62, LP, 6) + ball(86, 62, 5, '#ffffff') + ball(110, 58, 5, '#ffffff') + ball(96, 84, 5, '#ffffff') + ball(124, 82, 5, '#ffffff') + path('M84,12 V32 M77,25 L84,33 L91,25 M124,12 V32 M117,25 L124,33 L131,25', BL, 5), 96);
  var figFreeze = centred(lump() + holes(), 94);

  /* learning part 2 */
  var figWet = centred(lump() + holes() + '<path d="M58,18 Q68,32 64,38 Q58,44 52,38 Q48,32 58,18 Z" fill="' + BL + '"/><path d="M152,78 Q162,92 158,98 Q152,104 146,98 Q142,92 152,78 Z" fill="' + BL + '"/>', 95);
  var figBurst = centred('<path d="M66,70 L78,96 L130,96 L142,70 L122,76 L112,62 L96,62 L86,76 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="4"/>' + path('M104,48 V18 M96,27 L104,17 L112,27 M82,54 L68,32 M126,54 L140,32', OR, 5), 96);
  var figSame = centred(rect(62, 44, 30, 38, PK, 4) + path('M102,58 H114 M102,68 H114', INK, 5) + rect(124, 44, 30, 38, PK, 4), 92);

  /* learning part 3 */
  var figCan = centred(rect(62, 24, 40, 80, RD, 6) + path('M62,64 H102', '#ffffff', 4) + rect(120, 72, 30, 32, PK, 3), 94);
  var figTooth = centred('<path d="M76,32 Q90,24 104,34 Q118,24 132,32 Q144,46 134,68 L126,104 H116 L108,78 H100 L92,104 H82 L74,68 Q64,46 76,32 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/><circle cx="92" cy="50" r="7" fill="#78350f"/>', 96);

  /* questions */
  var figC1 = card('<path d="M70,26 L78,104 H130 L138,26" fill="#dbeafe" stroke="' + INK + '" stroke-width="5"/>' + sep(172) + ques(286, 84), 126);
  var figC2 = card('<path d="M58,98 Q104,30 150,98 Z" fill="' + LP + '" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(74, 26, 60, 76, PK, 4) + path('M74,40 H134', INK, 4) + sep(172) + ques(286, 84), 126);
  var figP2 = card(pot(PK) + sep(172) + ques(286, 84), 126);
  var figP3 = card('<path d="M58,98 H100 V60 L58,76 Z" fill="#fef9c3" stroke="' + INK + '" stroke-width="4"/>' + rect(112, 60, 40, 38, '#78350f', 3) + path('M132,60 V98 M112,79 H152', '#fde68a', 3) + sep(172) + ques(286, 84), 126);
  var figP4 = card(ball(104, 64, 12, '#ffffff') + path('M104,40 V20 M104,88 V108 M80,64 H60 M128,64 H148', BL, 6) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<ellipse cx="104" cy="92" rx="42" ry="14" fill="#e2e8f0" stroke="' + INK + '" stroke-width="4"/>' + '<path d="M74,86 Q104,34 134,86 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figA1 = card(ball(92, 48, 22, SK) + path('M62,108 Q64,80 92,80 Q120,80 122,108', INK, 5) + path('M126,46 H142 M124,58 L138,66 M124,34 L138,26', RD, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M66,66 Q70,28 104,26 Q144,30 144,66 Q138,102 104,102 Q70,100 66,66 Z" fill="#fbbf24" stroke="' + INK + '" stroke-width="4"/>' + '<ellipse cx="104" cy="66" rx="8" ry="13" fill="' + INK + '"/>' + path('M96,60 L84,50 M95,68 H80 M112,60 L124,50 M113,68 H128', INK, 3) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(64, 58, 34, 46, PK, 3) + '<path d="M118,104 V56 L124,40 V24 H138 V40 L144,56 V104 Z" fill="#7c2d12" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figSummary = centred(lump() + holes(), 94);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-popcandy',
    version: 1,
    minutes: 45,
    summary: q('Kẹo nổ là đường cứng nhốt bọt CO₂ bị ép mạnh. Nước miếng làm tan vỏ đường, khí bung ra thành tiếng tách. Không có phản ứng nào sinh chất mới.', 'Popping candy is hard sugar holding bubbles of squeezed CO₂. Saliva dissolves the shell and the gas bursts out with a crack. No new substance forms.'),
    terms: [q('kẹo nổ', 'popping candy'), q('áp suất', 'pressure'), q('chất rắn vô định hình', 'amorphous solid'), q('biến đổi vật lí', 'physical change')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyện Mỗi Ngày 89', verified: '2026-12-27', title: q('Tại sao kẹo nổ lách tách trong miệng?', 'Why does popping candy crackle? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Ynf4BNYmrRQ' },
      { kind: 'video', lang: 'en', source: 'TheBlackfoodscientist', verified: '2026-12-27', title: q('Vì sao kẹo nổ kêu? (tiếng Anh)', 'Why Do Pop Rocks Pop?'), url: 'https://www.youtube.com/watch?v=yOM-C0fzHOU' }
    ],
    steps: {
      hook: {
        scenario: q('Nam đổ gói kẹo nhỏ lên lưỡi. Một giây sau, lách tách, lộp bộp, như mưa rơi trên mái tôn. Lan ghé tai sát má Nam vẫn nghe rõ. Nam há miệng cho Lan coi: chẳng có lửa, chẳng có khói.', 'Nam tips a small pack of candy onto his tongue. A second later it crackles and pops like rain on a tin roof. Lan can hear it with an ear by his cheek. He opens wide: no flame, no smoke.'),
        prompt: q('Cái gì đang nổ trong miệng Nam?', 'What is popping in Nam’s mouth?'),
        figure: { svg: figHook, alt: q('Miệng có kẹo nổ.', 'A mouth with popping candy.') },
        options: [
          { text: q('Kẹo gặp nước miếng rồi sinh ra khí', 'Candy meets saliva and makes gas') },
          { text: q('Có một chút thuốc pháo trong kẹo', 'There is a pinch of firework powder') },
          { text: q('Khí bị nhốt chặt trong kẹo từ trước', 'Gas was locked tight inside beforehand') }
        ],
        answer: 2,
        reveal: q('Lúc làm kẹo, người ta ép khí carbon dioxide thật mạnh vào đường đang chảy rồi cho nguội. Đường cứng lại, giữ hàng ngàn bọt khí tí hon. Trên lưỡi, đường tan, vách bọt mỏng dần rồi vỡ. Khí phụt ra kêu tách. Đó là thứ con nghe.', 'When the candy is made, carbon dioxide is pressed hard into molten sugar, which then cools. The sugar sets round thousands of tiny bubbles. On the tongue it dissolves, the walls thin and break, and gas shoots out with a crack. That is what you hear.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-popcandy/pop-lab',
        tasks: [
          { id: 'c12pp-t1', auto: true, text: q('Mở Khí từ đâu ra. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is the gas from. Get 4 cases right on the first guess.') },
          { id: 'c12pp-t2', auto: true, text: q('Mở Kẹo kêu cỡ nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How loud is the candy. Get 4 cases right on the first guess.') },
          { id: 'c12pp-t3', auto: false, text: q('Mở một chai nước ngọt, ghé tai nghe tiếng xì. Đóng nắp lại một lúc rồi mở lần nữa. Lần nào to hơn? Kể rồi đánh dấu.', 'Open a bottle of soda and listen to the hiss. Close it for a while and open it again. Which hiss is louder? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nhốt khí vào đường', 'Locking gas in sugar'), items: [
              { svg: figMelt, alt: q('Nồi đường đang đun.', 'A pot of sugar on the heat.'), text: q('**Sucrose, lactose** và xi-rô được đun tới chừng **140 °C**, thành chất lỏng **rất đặc, ít nước**.', '**Sucrose, lactose** and syrup are heated to about **140 °C**, into a **thick liquid with little water**.') },
              { svg: figPress, alt: q('Ép khí vào đường lỏng.', 'Gas pressed into liquid sugar.'), text: q('Máy ép **khí CO₂** vào, mạnh gấp **khoảng 40 lần** áp suất không khí, và **khuấy** thành bọt li ti.', 'A machine presses in **CO₂** at **about 40 times** air pressure and **stirs** it into tiny bubbles.') },
              { svg: figFreeze, alt: q('Cục kẹo có bọt khí.', 'A lump of candy with bubbles.'), text: q('Vẫn giữ áp suất, cho **nguội nhanh**. Đường thành **chất rắn vô định hình**, **khoá bọt khí** lại.', 'Still under pressure, it **cools fast**. The sugar becomes an **amorphous solid** and **locks the bubbles in**.') }
          ] },
          { type: 'check', question: mc('c12pp-c1', 'predict',
            q('Lan thả kẹo nổ vào ly nước, đợi hết kêu và tan sạch. Nếm thử nước ấy sẽ thấy gì?', 'Lan drops popping candy into a glass of water and waits until it is silent and fully dissolved. How will the water taste?'),
            [
              [q('Chua như giấm', 'Sour like vinegar'), q('Trong kẹo có thêm nhiều giấm không?', 'Was a lot of vinegar added?')],
              [q('Ngọt, như pha đường', 'Sweet, like sugar water'), q('Đường tan ra vẫn là đường.', 'Dissolved sugar is still sugar.'), true],
              [q('Nhạt như nước lã', 'Plain, like water'), q('Phần kẹo tan ra đi đâu?', 'Where did the candy go?')],
              [q('Vị bắp rang, vì cái gì đã nổ lách tách thì sớm muộn cũng phải thành bắp rang thôi', 'Of popcorn, because anything that crackles is bound to become popcorn sooner or later'), q('Trong gói có hạt bắp nào không?', 'Was there any corn in the pack?')]
            ],
            q('Tiếng nổ không lấy mất đường. Ăn kẹo này vẫn là ăn đường, nhớ súc miệng.', 'The crackle uses up no sugar. It still counts as eating sugar, so rinse your mouth.'),
            { svg: figC1, alt: q('Ly nước.', 'A glass of water.') }) },
          { type: 'chain', title: q('Vì sao có tiếng tách', 'Where the crack comes from'), items: [
              { svg: figWet, alt: q('Kẹo gặp nước miếng.', 'Candy meeting saliva.'), text: q('**Nước miếng** hoà tan đường từ ngoài vào. **Vách bọt mỏng dần**.', '**Saliva** dissolves the sugar from outside in. The **bubble walls get thinner**.') },
              { svg: figBurst, alt: q('Bọt vỡ, khí phụt ra.', 'A bubble bursting.'), text: q('Vách **không chịu nổi** nữa thì vỡ. Khí **nở ra tức thì**, tạo **tiếng tách**.', 'When the wall **gives way**, the gas **expands at once** and makes a **crack**.') },
              { svg: figSame, alt: q('Trước và sau đều là đường.', 'Sugar before and after.'), text: q('Trước là **đường và CO₂**, sau vẫn là **đường và CO₂**. Đây là **biến đổi vật lí**.', '**Sugar and CO₂** before, **sugar and CO₂** after. This is a **physical change**.') }
          ] },
          { type: 'check', question: mc('c12pp-c2', 'explain',
            q('Nam nghiền kẹo nổ thành bột thật mịn rồi mới ăn. Vẫn ngọt, mà gần như im re. Vì sao?', 'Nam grinds popping candy to a very fine powder, then eats it. Still sweet, yet almost silent. Why?'),
            [
              [q('Bột mịn thì không tan', 'Fine powder cannot dissolve'), q('Đường xay mịn tan nhanh hay chậm hơn?', 'Does powdered sugar dissolve faster or slower?')],
              [q('Nghiền làm đường biến thành chất khác', 'Grinding turned the sugar into something else'), q('Nam vẫn thấy vị gì?', 'What does Nam still taste?')],
              [q('Các bọt đã vỡ hết lúc nghiền', 'The bubbles broke during the grinding'), q('Tiếng tách tách nằm lại trong cối rồi.', 'The crackle was spent in the mortar.'), true],
              [q('Kẹo bị nghiền đau quá nên giận, thề im lặng cho tới khi được Nam xin lỗi đàng hoàng', 'Hurt by the grinding, it sulks and vows silence until Nam makes a proper apology'), q('Kẹo có biết giận không?', 'Can candy sulk?')]
            ],
            q('Ghé tai vào cối lúc nghiền sẽ nghe lách tách: khí thoát ra ngay lúc đó.', 'Listen as you grind and you will hear crackling: the gas escapes right then.'),
            { svg: figC2, alt: q('Đống bột màu hồng.', 'A heap of pink powder.') }) },
          { type: 'chain', title: q('Ăn có sao không?', 'Is it safe to eat?'), items: [
              { svg: figCan, alt: q('Lon nước ngọt và gói kẹo.', 'A soda can and a candy pack.'), text: q('Khí trong một gói **ít hơn nửa lon nước ngọt**. Bụng **không nổ** được, chỉ **ợ** thôi.', 'One pack holds **less gas than half a can of soda**. Your belly **cannot burst**; you **burp**.') },
              { svg: figTooth, alt: q('Răng bị sâu.', 'A tooth with decay.'), text: q('Nhưng nó vẫn là **đường**, dễ **sâu răng**. Hạt nhỏ, cứng: **em bé dễ sặc**.', 'Yet it is still **sugar**, bad for **teeth**. Small, hard grains can **choke toddlers**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi mọi bọt khí như nhau. Thật ra bọt to nhỏ khác nhau, nên tiếng kêu cũng to nhỏ khác nhau.', 'We treat all bubbles as equal. Real ones vary in size, so the cracks vary in loudness.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: khí có sẵn hay mới sinh ra? Có chất nào mới không?', 'Ask: was the gas there already, or just made? Is any substance new?') },
        keyPoints: [
          { svg: figFreeze, alt: q('Đường cứng lại, khoá bọt khí ép.', 'Sugar sets and locks in squeezed bubbles.'), text: q('Phải giữ áp suất khi làm nguội.', 'Pressure is kept while cooling.') },
          { svg: figBurst, alt: q('Đường tan, vách vỡ, khí bung ra.', 'Sugar dissolves, walls break, gas bursts out.'), text: q('Tiếng tách từ đó.', 'Hence the crack.') },
          { svg: figSame, alt: q('Không sinh chất mới.', 'No new substance forms.'), text: q('Nó vẫn là đường.', 'It is still sugar.') }
        ],
        links: [
          { lesson: 'c12-sucrose', note: q('Con đã biết sucrose tan nhiều trong nước. Nhờ vậy vỏ kẹo mở ra ngay trên lưỡi.', 'You know sucrose dissolves very well in water. That is why the shell opens on your tongue.') }
        ]
      },
      practice: {
        questions: [
          mc('c12pp-p1', 'find-error',
            q('Bạn nói: “Kẹo nổ gặp nước miếng thì phản ứng, sinh ra khí nên kêu.” Nhầm ở đâu?', 'A friend says, “Popping candy reacts with saliva and makes gas, hence the noise.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Khí ấy có trong kẹo từ lúc nào?', 'Since when was that gas in the candy?')],
              [q('Phải nói là kẹo có thuốc nổ', 'It should say there is gunpowder in it'), q('Trẻ em có được bán thuốc nổ không?', 'Are children sold gunpowder?')],
              [q('Phải nói là răng kêu, vì răng đang vỗ tay khen kẹo ngon, càng ngon vỗ càng to', 'It should say the teeth are noisy, clapping for the tasty candy, louder for better flavours'), q('Bỏ kẹo vào ly nước thì ly có răng không?', 'Drop it in a glass: has the glass got teeth?')],
              [q('Khí được nhà máy cho vào sẵn; nước miếng chỉ mở cửa', 'The factory put the gas in; saliva just opens the door'), q('Đường tan, không có chất mới.', 'The sugar dissolves and nothing new forms.'), true]
            ],
            q('Bột sủi thì khác: ở đó khí đúng là do phản ứng sinh ra.', 'Fizzy sherbet differs: there a reaction really does make the gas.'),
            { svg: figP1, alt: q('Gói kẹo.', 'A pack of candy.') }),
          mc('c12pp-p2', 'what-if',
            q('Giả sử nhà máy quên ép khí, cứ để hỗn hợp đường nguội trong không khí thường. Mẻ kẹo ra sao?', 'Suppose the factory forgets to press gas in and lets the sugar mix cool in ordinary air. What comes out?'),
            [
              [q('Kẹo nổ to hơn', 'Even louder candy'), q('Lấy gì mà nổ?', 'What would make it pop?')],
              [q('Đường chảy hoài không cứng', 'Syrup that never hardens'), q('Kẹo cứng bình thường làm bằng cách nào?', 'How is ordinary hard candy made?')],
              [q('Kẹo cứng, ngọt mà im lặng', 'Hard, sweet and silent candy'), q('Trong đó không có gì bị ép.', 'Nothing inside is under pressure.'), true],
              [q('Kẹo sẽ tự hít không khí thật sâu, phồng má lên rồi ngồi đợi người mua mới chịu thở ra', 'The candy takes a deep breath by itself, puffs its cheeks and waits for a buyer to exhale'), q('Kẹo có phổi không?', 'Has candy got lungs?')]
            ],
            q('Vì vậy kẹo nổ cần máy chịu áp suất lớn. Đừng thử làm ở nhà.', 'So popping candy needs machines built for high pressure. Do not try to make it at home.'),
            { svg: figP2, alt: q('Nồi đường màu hồng.', 'A pot of pink sugar.') }),
          mc('c12pp-p3', 'explain',
            q('Rắc kẹo nổ lên bánh kem, sáng mai ăn thì im re. Trộn trong thanh sô-cô-la thì cả tháng vẫn kêu. Vì sao?', 'Sprinkled on a cream cake, popping candy is silent by morning. Inside a chocolate bar it still crackles after a month. Why?'),
            [
              [q('Sô-cô-la có thêm khí', 'Chocolate adds more gas'), q('Thanh sô-cô-la có bọt khí nén không?', 'Does the bar hold squeezed gas?')],
              [q('Kem có nước làm tan kẹo, sô-cô-la thì hầu như không', 'Cream has water that dissolves it; chocolate has almost none'), q('Chất béo trong sô-cô-la bọc kẹo khỏi hơi ẩm.', 'The fat in chocolate shields it from damp.'), true],
              [q('Tủ lạnh làm khí biến mất', 'The fridge makes gas vanish'), q('Khí có tự biến mất được không?', 'Can gas just vanish?')],
              [q('Bánh kem nặng hơn', 'The cake is heavier'), q('Nặng nhẹ có làm đường tan không?', 'Does weight dissolve sugar?')]
            ],
            q('Người làm bánh chỉ rắc kẹo nổ ngay trước lúc bưng ra.', 'Bakers sprinkle popping candy just before serving.'),
            { svg: figP3, alt: q('Bánh kem và sô-cô-la.', 'Cream cake and chocolate.') }),
          {
            id: 'c12pp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Các bọt trong một gói kẹo chứa tổng cộng 0,7 mL khí bị ép ở 40 atm. Thoát ra ngoài còn 1 atm, nhiệt độ như cũ. Khí ấy chiếm bao nhiêu mL?', 'The bubbles in a pack hold 0.7 mL of gas in all, squeezed to 40 atm. Outside it is at 1 atm and the same temperature. How many mL does it fill?'),
            figure: { svg: figP4, alt: q('Bọt khí nhỏ.', 'A small gas bubble.') },
            answer: 28, tolerance: 0, unit: q('mL', 'mL'),
            commonErrors: [
              { value: 40.7, feedback: q('Con cộng hai số. Áp suất và thể tích liên hệ bằng phép nào?', 'You added. Which operation links pressure and volume?') },
              { value: 57.1, feedback: q('Con đang chia. Tích áp suất và thể tích có đổi không?', 'You divided. Does pressure times volume change?') }
            ],
            wrongFeedback: q('Nhiệt độ không đổi thì p nhân V không đổi.', 'At constant temperature, p times V stays constant.'),
            hint: q('Dùng p₁V₁ = p₂V₂.', 'Use p₁V₁ = p₂V₂.'),
            explain: q('Chỉ bằng chừng hai muỗng canh khí. Bụng con thừa chỗ chứa.', 'That is about two tablespoons of gas. Your stomach has plenty of room.')
          },
          {
            id: 'c12pp-p5', type: 'order', kind: 'predict',
            prompt: q('Ở nhà máy kẹo nổ: xếp thứ tự.', 'In the popping candy factory: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đun hỗn hợp đường cho chảy lỏng', 'Heat the sugar mix until liquid') },
              { text: q('Ép khí vào và khuấy', 'Press gas in and stir') },
              { text: q('Làm nguội cho cứng lại', 'Cool it until hard') },
              { text: q('Xả áp, khối kẹo vỡ thành hạt', 'Release the pressure; the block shatters') }
            ],
            wrongFeedback: q('Phải lỏng thì mới khuấy được.', 'It must be liquid to stir.'),
            hint: q('Chảy, ép, nguội, xả.', 'Melt, press, cool, release.'),
            explain: q('Xả áp trước khi kẹo cứng thì khí sủi ra hết, như mở chai nước ngọt.', 'Release it before it hardens and the gas fizzes away, like an opened soda.')
          },
          mc('c12pp-p6', 'compute',
            q('Bột sủi tạo khí bằng phản ứng. Cho 8,4 g NaHCO₃ (M = 84) gặp dư acid. Thu được bao nhiêu gam CO₂ (M = 44)?', 'Sherbet makes gas by reaction. Let 8.4 g of NaHCO₃ (M = 84) meet excess acid. How many grams of CO₂ (M = 44) form?'),
            [
              [q('4,4 g', '4.4 g'), q('Một mol muối cho một mol khí.', 'One mole of salt gives one mole of gas.'), true],
              [q('44 g', '44 g'), q('Đó là khối lượng của một mol. Con có mấy mol?', 'That is one mole. How many moles have you?')],
              [q('16 g', '16 g'), q('Khí sinh ra có nặng hơn muối ban đầu không?', 'Can the gas outweigh the salt you began with?')],
              [q('0,1 g', '0.1 g'), q('Con vừa tìm ra số mol, chưa đổi ra gam.', 'That is the number of moles, not grams yet.')]
            ],
            q('Phương trình: NaHCO₃ + H⁺ → Na⁺ + H₂O + CO₂. Kẹo nổ thì không cần phương trình nào.', 'Equation: NaHCO₃ + H⁺ → Na⁺ + H₂O + CO₂. Popping candy needs no equation at all.'),
            { svg: figP6, alt: q('Dĩa bột trắng.', 'A dish of white powder.') })
        ]
      },
      apply: {
        intro: q('Em bé ho sặc, con muỗi triệu năm, và lời thách bụng nổ.', 'A coughing toddler, a gnat from long ago, and the exploding belly dare.'),
        questions: [
          mc('c12pp-a1', 'real-world',
            q('Em ba tuổi bốc trộm kẹo nổ, đang ho sặc sụa, vẫn ho ra tiếng. Con làm gì?', 'A three-year-old grabbed some popping candy and is coughing hard, still loudly. What do you do?'),
            [
              [q('Để em cúi người ho tiếp, gọi người lớn ngay', 'Let them lean forward and keep coughing; call an adult now'), q('Ho ra tiếng là đường thở còn thông. Em không ho, không thở được thì gọi 115 liền.', 'A loud cough means air still passes. If they cannot cough or breathe, call 115 at once.'), true],
              [q('Thò tay móc họng em', 'Reach into their throat'), q('Ngón tay có thể đẩy kẹo đi đâu?', 'Where might your finger push the candy?')],
              [q('Cho em uống thật nhiều nước', 'Give them lots of water'), q('Đang sặc mà uống thì nước đi vào đâu?', 'Where would water go while they choke?')],
              [q('Quay phim lại, thêm tiếng trống rồi gửi cho công ty kẹo xin làm quảng cáo mùa hè này', 'Film it, add drums and send it to the candy company as an advert for this summer'), q('Em đang cần gì nhất?', 'What does the child need most?')]
            ],
            q('Kẹo hạt nhỏ, cứng nên cất cao, ngoài tầm tay em bé.', 'Keep small hard sweets high up, out of a toddler’s reach.'),
            { svg: figA1, alt: q('Em bé đang ho.', 'A small child coughing.') }),
          mc('c12pp-a2', 'connect',
            q('Hổ phách là nhựa cây xưa, bên trong có con muỗi hàng chục triệu năm tuổi. Giống điều gì trong bài?', 'Amber is ancient tree resin, sometimes with a gnat tens of millions of years old inside. What in the lesson is this like?'),
            [
              [q('Khí nở ra khi thoát', 'Gas expanding as it leaves'), q('Con muỗi có nở ra không?', 'Did the gnat expand?')],
              [q('Nước miếng làm tan kẹo', 'Saliva dissolving candy'), q('Hổ phách có tan trong nước không?', 'Does amber dissolve in water?')],
              [q('Đường gây sâu răng', 'Sugar harming teeth'), q('Ở đây có răng nào không?', 'Is there a tooth here?')],
              [q('Thứ lỏng đông cứng, giữ luôn cái lọt vào', 'A liquid sets and keeps whatever got in'), q('Kẹo giữ khí, nhựa cây giữ con muỗi.', 'Candy keeps gas; resin keeps the gnat.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: kẹo cứng lại vì nguội, còn nhựa cây cứng dần vì phản ứng hoá học rất lâu.', 'The picture breaks at one point: candy sets by cooling, resin by very slow chemical reactions.'),
            { svg: figA2, alt: q('Con muỗi trong hổ phách.', 'A gnat in amber.') }),
          {
            id: 'c12pp-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn đồn: “Ăn kẹo nổ rồi uống nước ngọt là bụng nổ tung,” rồi thách cả nhóm làm thử. Con nói gì?', 'A friend claims, “Popping candy plus soda makes your belly explode,” and dares the group to try. What do you say?'),
            figure: { svg: figA3, alt: q('Gói kẹo và chai nước ngọt.', 'A candy pack and a soda bottle.') },
            points: [
              q('Bụng không nổ: khí trong kẹo rất ít, ợ ra là hết.', 'No explosion: the candy holds little gas, and you burp it out.'),
              q('Vẫn không thách nhau: ăn uống vội dễ sặc, đau bụng.', 'Still no dares: gulping can cause choking or a sore belly.'),
              q('Gợi ý thử bằng ly nước để nghe kẹo kêu.', 'Suggest testing it in a glass and listening.')
            ],
            model: q('Con nói: “Tin đồn cũ rồi, bụng không nổ đâu.” Khí trong gói kẹo ít hơn nửa lon nước ngọt, ợ một cái là ra. Nhưng thách nhau ăn uống ào ào thì dễ sặc, đau bụng. Mình thả kẹo vào ly nước rồi ghé tai nghe, vui mà an toàn hơn.', 'I say, “That rumour is old; bellies do not explode.” A pack holds less gas than half a can of soda, and a burp lets it out. But gulping on a dare can make you choke or ache. Let us drop some in a glass of water and listen instead.'),
            explain: q('Kẹo nổ bán từ những năm 1970. Tin đồn này cũng xưa gần bằng vậy.', 'Popping candy went on sale in the 1970s. The rumour is nearly as old.')
          }
        ],
        mission: q('Thả vài hạt kẹo nổ vào ly nước, vài hạt vào muỗng dầu ăn. Ghé tai nghe. Đoán trước bên nào kêu, bên nào im. Vì sao?', 'Drop a few grains of popping candy into a glass of water and a few into a spoon of cooking oil. Listen. Guess first which crackles and which stays silent. Why?')
      },
      review: {
        cards: [
          { id: 'c12pp-r1', front: q('Trong kẹo nổ nhốt khí gì?', 'Which gas is locked in popping candy?'), back: q('Carbon dioxide.', 'Carbon dioxide.') },
          { id: 'c12pp-r2', front: q('Khí được đưa vào lúc nào?', 'When does the gas go in?'), back: q('Lúc đường còn lỏng, dưới áp suất lớn.', 'While the sugar is liquid, at high pressure.') },
          { id: 'c12pp-r3', front: q('Tiếng tách do đâu?', 'What makes the crack?'), back: q('Bọt vỡ, khí nở ra tức thì.', 'A bubble breaks and gas expands at once.') },
          { id: 'c12pp-r4', front: q('Biến đổi vật lí hay hoá học?', 'Physical or chemical change?'), back: q('Vật lí, không có chất mới.', 'Physical, nothing new forms.') },
          { id: 'c12pp-r5', front: q('Vì sao trộn sô-cô-la vẫn kêu?', 'Why does it survive in chocolate?'), back: q('Sô-cô-la hầu như không có nước.', 'Chocolate has almost no water.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
