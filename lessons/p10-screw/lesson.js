/* Lesson: p10-screw — Ren ốc: con dốc quấn quanh trục, đổi quãng đường lấy lực, ma sát tự hãm (Vật lí 10, công, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-screw/thread-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#94a3b8', ST = '#cbd5e1', WD = '#d6a26a';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /* upright bolt, head at the top; n thread lines */
  function bolt(x, y, n) { var s = rect(x - 17, y - 42, 34, 14, ST, 3) + rect(x - 9, y - 28, 18, 66, '#e2e8f0', 1), i, g = 60 / n; for (i = 0; i < n; i++) s += path('M' + (x - 9) + ',' + (y - 22 + g * i + g * 0.7) + ' L' + (x + 9) + ',' + (y - 22 + g * i + g * 0.7 - 5), INK, 2.5); return s; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bolt(104, 64, 6) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figRamp = centred('<path d="M58,102 L116,102 L116,40 Z" fill="' + WD + '" stroke="' + INK + '" stroke-width="3"/>' + rect(132, 24, 18, 80, '#e2e8f0', 1) + path('M132,96 L150,82 M132,74 L150,60 M132,52 L150,38', WD, 5), 96);
  var figPitch = centred(bolt(80, 64, 6) + path('M106,30 Q152,30 148,62 Q144,86 112,84 M122,74 L110,84 L122,94', BL, 5), 94);
  var figTrade = centred(path('M58,44 H152 M142,36 L153,44 L142,52', BL, 5) + path('M58,84 H74', BL, 5) + path('M90,84 H140 M124,68 L142,84 L124,100', GN, 12), 95);

  /* learning part 2 */
  var figStretch = centred(rect(60, 48, 88, 18, WD, 1) + rect(60, 66, 88, 18, WD, 1) + rect(87, 34, 34, 14, ST, 3) + rect(87, 84, 34, 14, ST, 3) + path('M66,22 V42 M58,34 L66,44 L74,34 M142,110 V90 M134,98 L142,88 L150,98', GN, 5), 96);
  var figGrip = centred(path('M58,80 L104,40 L150,80', INK, 7) + path('M58,94 L104,54 L150,94', GY, 7) + path('M84,28 L70,40 M72,30 L69,41 L81,42', RD, 4), 96);
  var figGentle = centred('<path d="M58,96 H152 V74 Z" fill="' + WD + '" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M92,68 L118,62 L122,78 L96,84 Z" fill="' + ST + '" stroke="' + INK + '" stroke-width="3"/>', 95);

  /* learning part 3 */
  var figClock = centred(ball(104, 64, 34, ST) + '<path d="M104,48 L118,56 V72 L104,80 L90,72 V56 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>' + path('M62,50 Q74,16 112,17 M101,9 L114,17 L103,27', BL, 5), 101);
  var figPedal = centred(ball(100, 58, 15, '#ffffff') + path('M100,58 L78,98', INK, 7) + rect(60, 94, 36, 11, RD, 3) + path('M140,30 Q152,58 138,86 M148,76 L137,88 L130,74', BL, 4), 96);

  /* questions */
  var figC1 = card(bolt(80, 64, 3) + bolt(128, 64, 9) + sep(172) + ques(286, 84), 126);
  var figC2 = card(bolt(104, 64, 6) + path('M66,38 Q58,50 66,62 Q74,74 66,86 M142,38 Q134,50 142,62 Q150,74 142,86', RD, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card('<path d="M112,20 L78,70 H102 L94,108 L132,54 H108 Z" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figP2 = card(bolt(84, 64, 6) + '<path d="M134,42 Q152,70 134,80 Q116,70 134,42 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP3 = card(path('M74,44 H150', INK, 9) + ball(68, 44, 10, '#ffffff') + path('M74,90 H112', INK, 9) + ball(68, 90, 10, '#ffffff') + sep(172) + ques(286, 84), 126);
  var figP4 = card(ball(104, 64, 12, ST) + path('M104,64 L146,64', INK, 7) + path('M144,84 Q122,112 86,102 Q56,88 62,54 Q74,22 108,20 Q136,22 146,46', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 48, 88, 18, WD, 1) + rect(60, 66, 88, 18, WD, 1) + rect(87, 34, 34, 14, ST, 3) + rect(87, 84, 34, 14, ST, 3) + sep(172) + ques(286, 84), 126);
  var figA1 = card(ball(78, 82, 20, '#ffffff') + ball(132, 82, 20, '#ffffff') + path('M78,82 L94,50 H122 L132,82 M94,50 L104,82 L122,50 M78,82 H104 M118,40 H132 M88,44 H100', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M56,106 L104,20 L152,106 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + path('M66,98 L136,86 L82,74 L124,62 L94,50 L108,40', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA3 = card(path('M62,106 L76,24 H132 L146,106 M92,24 V84 M116,24 V84', INK, 4) + rect(86, 84, 36, 8, WD, 2) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(path('M58,44 H152 M142,36 L153,44 L142,52', BL, 5) + path('M58,84 H74', BL, 5) + path('M90,84 H140 M124,68 L142,84 L124,100', GN, 12), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-screw',
    version: 1,
    minutes: 45,
    summary: q('Ren là con dốc quấn quanh trục. Tay đi một vòng dài, ốc tiến một chút, nên lực kẹp rất lớn. Ma sát giữ ốc khỏi tự lùi ra.', 'A thread is a slope wound round a rod. The hand goes far, the bolt moves a little, so the clamp is strong. Friction stops it backing out.'),
    terms: [q('ren', 'screw thread'), q('bước ren', 'pitch'), q('moment lực', 'torque'), q('lực kẹp', 'clamping force')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hóa Ra Là Vậy', verified: '2026-12-27', title: q('Tại sao bu lông và đai ốc lại cần có vòng đệm?', 'Why do bolts and nuts need a washer? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=hXvtxV_3g54' },
      { kind: 'video', lang: 'en', source: 'The Invisible Build', verified: '2026-12-27', title: q('Con vít chỉ là con dốc quấn quanh cái cọc (tiếng Anh)', 'A screw is just a ramp wrapped around a rod'), url: 'https://www.youtube.com/watch?v=9lejlOJLWD4' }
    ],
    steps: {
      hook: {
        scenario: q('Nam ráp cái kệ sách. Tay Nam kéo hai tấm gỗ ép vào nhau không nổi, chúng cứ hở ra. Lan đưa một con ốc và cây cờ lê. Xoay chục vòng, hai tấm dính cứng.', 'Nam is building a bookshelf. Pulling by hand, Nam cannot close the gap between two boards. Lan hands over a bolt and a spanner. A dozen turns later the boards are locked together.'),
        prompt: q('Vẫn sức tay ấy, vì sao giờ ép chặt được?', 'The same strength: why is it enough now?'),
        figure: { svg: figHook, alt: q('Một con ốc.', 'A bolt.') },
        options: [
          { text: q('Thép hút gỗ lại', 'Steel pulls wood') },
          { text: q('Ốc phình to ra khi xoay', 'The bolt swells as it turns') },
          { text: q('Đi xa để đổi lấy lực lớn', 'It trades distance for force') }
        ],
        answer: 2,
        reveal: q('Ren là một con dốc quấn quanh thân ốc. Tay Nam đi cả vòng dài, con ốc mới nhích một chút. Công gần như giữ nguyên, nên đi càng ngắn thì lực càng lớn. Phần lớn sức vẫn mất vì ma sát, nhưng chỗ còn lại cũng đủ kẹp chặt.', 'A thread is a slope wound round the bolt. Nam’s hand travels a whole circle while the bolt creeps forward. Work is roughly kept, so a shorter move means a bigger force. Friction eats most of the effort, yet what is left still clamps hard.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-screw/thread-lab',
        tasks: [
          { id: 'p10oc-t1', auto: true, text: q('Mở Ren để làm gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is the thread for. Get 4 cases right on the first guess.') },
          { id: 'p10oc-t2', auto: true, text: q('Mở Chặt hay lỏng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Tight or loose. Get 4 cases right on the first guess.') },
          { id: 'p10oc-t3', auto: false, text: q('Lấy một chai nước có nắp vặn. Từ lúc kín tới lúc nắp rời ra, tay con xoay mấy vòng? Nắp nhích lên bao nhiêu? Kể rồi đánh dấu.', 'Take a bottle with a twist cap. From sealed to free, how many turns did your hand make? How far did the cap rise? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Con dốc cuộn tròn', 'A slope rolled up'), items: [
              { svg: figRamp, alt: q('Con dốc và cái trục có ren.', 'A ramp and a threaded rod.'), text: q('**Ren** là một **con dốc** quấn quanh thân ốc.', 'A **thread** is a **slope** wound round the bolt.') },
              { svg: figPitch, alt: q('Con ốc xoay một vòng.', 'A bolt making one turn.'), text: q('Xoay **một vòng**, ốc chỉ tiến một đoạn rất ngắn, gọi là **bước ren**.', 'In **one turn** the bolt moves in by a tiny step called the **pitch**.') },
              { svg: figTrade, alt: q('Mũi tên dài đổi lấy mũi tên to.', 'A long arrow traded for a thick one.'), text: q('Tay đi **xa**, ốc đi **ngắn**. Công gần như giữ nguyên, nên **lực lớn lên**.', 'The hand goes **far**, the bolt goes **a little**. Work is roughly kept, so the **force grows**.') }
          ] },
          { type: 'check', question: mc('p10oc-c1', 'predict',
            q('Hai con ốc to bằng nhau. Trên thân, một con có ít vòng ren, một con có nhiều vòng ren sát nhau. Siết bằng cùng một sức tay, con nào kẹp mạnh hơn?', 'Two bolts are the same size. Along the shaft, one has few turns of thread, the other many turns close together. Tightened with the same effort, which clamps harder?'),
            [
              [q('Con ít vòng', 'The one with few turns'), q('Mỗi vòng xoay, con nào tiến xa hơn?', 'Which moves farther per turn?')],
              [q('Con ren dày', 'The finely threaded one'), q('Mỗi vòng nó tiến ít hơn, nên đổi được lực lớn hơn.', 'It moves less per turn, so it trades for more force.'), true],
              [q('Hai con y như nhau', 'Both the same'), q('Quãng đường tiến khác nhau thì lực có giống nhau không?', 'If the distances differ, can the forces match?')],
              [q('Con nào được khen nhiều hơn, vì ốc nghe lời ngọt ngào sẽ cố gắng hết mình để làm chủ nhà vui lòng', 'Whichever gets more praise, since bolts that hear sweet words try their very best to please the owner'), q('Con ốc có nghe được không?', 'Can a bolt hear?')]
            ],
            q('Đổi lại, con ren dày phải xoay nhiều vòng hơn mới vào hết.', 'The price: the finely threaded one needs more turns to go all the way in.'),
            { svg: figC1, alt: q('Hai con ốc với số vòng ren khác nhau.', 'Two bolts with different numbers of threads.') }) },
          { type: 'chain', title: q('Cái gì giữ ốc lại', 'What holds it in place'), items: [
              { svg: figStretch, alt: q('Hai tấm ván bị ép.', 'Two boards being squeezed.'), text: q('Siết chặt, thân ốc bị **kéo dãn** một chút, như **lò xo**, nên cứ ép hai bên lại.', 'Tightened, the shaft is **stretched** slightly like a **spring**, so it keeps squeezing.') },
              { svg: figGrip, alt: q('Hai mặt ren ép vào nhau.', 'Two thread faces pressed together.'), text: q('Hai mặt ren **ép mạnh** vào nhau. Ép càng mạnh, **ma sát** càng lớn.', 'The thread faces **press hard** together. The harder they press, the greater the **friction**.') },
              { svg: figGentle, alt: q('Vật nằm yên trên dốc thoải.', 'A block at rest on a gentle slope.'), text: q('Dốc ren rất **thoải**. Như vật nằm yên trên dốc thoải, ốc **không tự lùi**.', 'The thread’s slope is very **gentle**. Like a block resting on it, the bolt **does not slide back**.') }
          ] },
          { type: 'check', question: mc('p10oc-c2', 'explain',
            q('Cái máy giặt chạy nhiều năm. Có con ốc tự lỏng dù không ai đụng tới. Vì sao?', 'A washing machine runs for years. One bolt works loose though nobody touched it. Why?'),
            [
              [q('Thép bị teo lại', 'The steel shrank'), q('Thép có teo như khoai lang khô không?', 'Does steel shrivel like dried sweet potato?')],
              [q('Nước cuốn ren đi', 'Water washed the thread away'), q('Con ốc ấy có nằm trong nước không?', 'Is that bolt under water?')],
              [q('Mỗi lần rung, hai mặt ren trượt nhẹ, cái giữ yếu dần', 'With every shake the faces slip a little and the hold weakens'), q('Rung ngang làm ma sát tạm mất tác dụng.', 'Sideways shaking briefly defeats friction.'), true],
              [q('Con ốc chán đứng một chỗ nên đêm nào cũng lén xoay một chút, định trốn đi du lịch vòng quanh thế giới', 'The bolt is bored with standing still, so each night it turns a little, planning to run off round the world'), q('Con ốc có biết chán không?', 'Can a bolt be bored?')]
            ],
            q('Vì vậy chỗ rung nhiều hay dùng đai ốc có vòng nhựa, keo khoá ren, và phải kiểm tra định kì.', 'So shaky places use nuts with a nylon ring or thread glue, and need regular checks.'),
            { svg: figC2, alt: q('Con ốc đang bị rung.', 'A bolt being shaken.') }) },
          { type: 'chain', title: q('Chiều nào là siết', 'Which way is tight'), items: [
              { svg: figClock, alt: q('Mũi tên theo chiều kim đồng hồ.', 'A clockwise arrow.'), text: q('Phần lớn ren trên đời: xoay **theo chiều kim đồng hồ** là **siết vào**.', 'For most threads in the world, **clockwise** means **tighten**.') },
              { svg: figPedal, alt: q('Bàn đạp xe đạp.', 'A bicycle pedal.'), text: q('**Bàn đạp trái** xe đạp dùng **ren ngược**, để khi đạp nó **không tự lỏng**.', 'A bicycle’s **left pedal** has a **reversed thread**, so that riding **does not loosen** it.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi hai tấm ván cứng tuyệt đối. Thật ra ván, vòng đệm và ren đều bị ép lún chút ít.', 'We treat the boards as perfectly rigid. In fact boards, washers and threads all squash a little.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: tay đi bao xa, vật đi bao xa? Tỉ số ấy nói lực được nhân mấy lần.', 'Ask: how far did the hand go, how far did the object go? That ratio tells how much the force can grow.') },
        keyPoints: [
          { svg: figTrade, alt: q('Đi xa đổi lấy lực lớn.', 'Distance is traded for force.'), text: q('Công không nhiều thêm.', 'There is no extra work.') },
          { svg: figGrip, alt: q('Ma sát giữ ốc khỏi tuột.', 'Friction keeps the bolt in.'), text: q('Rung lâu thì phải kiểm tra.', 'Long shaking calls for checks.') },
          { svg: figClock, alt: q('Theo chiều kim đồng hồ là siết.', 'Clockwise tightens.'), text: q('Trừ vài chỗ dùng ren ngược.', 'Except where the thread is reversed.') }
        ],
        links: [
          { lesson: 'p10-work', note: q('Con đã biết công bằng lực nhân quãng đường. Công giữ nguyên mà quãng đường ngắn lại thì lực phải lớn.', 'You know work is force times distance. Keep the work, shorten the distance, and the force must grow.') },
          { lesson: 'p10-friction', note: q('Con đã biết vật nằm yên trên dốc thoải nhờ ma sát. Con ốc không tự lùi cũng vì vậy.', 'You know friction holds a block on a gentle slope. A bolt stays put for the same reason.') },
          { lesson: 'p10-moment', note: q('Moment bằng lực nhân cánh tay đòn. Vì vậy cờ lê dài vặn khoẻ hơn.', 'Torque is force times lever arm. So a long spanner twists harder.') }
        ]
      },
      practice: {
        questions: [
          mc('p10oc-p1', 'find-error',
            q('Bạn nói: “Con ốc làm lực tăng lên, vậy là nó cho mình thêm năng lượng.” Nhầm ở đâu?', 'A friend says, “A bolt makes my force bigger, so it gives me extra energy.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Tay phải đi bao xa để ốc tiến một chút?', 'How far did the hand go for that small step?')],
              [q('Phải nói là nó cho thêm điện', 'It should say it gives extra electricity'), q('Có sợi dây nào cắm vào con ốc không?', 'Is the bolt plugged in?')],
              [q('Phải nói là nó cho thêm thời gian, vì xoay ốc ngược chiều kim đồng hồ thì mọi người trong nhà trẻ lại', 'It should say extra time, for turning it anticlockwise makes everyone at home younger'), q('Có ai trẻ lại sau khi sửa cái bàn không?', 'Did anyone get younger fixing a table?')],
              [q('Lực lớn hơn nhưng đi ngắn hơn; công không hề nhiều thêm', 'More force over less distance; there is no extra work'), q('Lấy lực nhân quãng đường rồi so hai bên.', 'Multiply force by distance and compare.'), true]
            ],
            q('Thật ra công có ích còn ít hơn công của tay, vì một phần thành nhiệt.', 'In fact useful work is even less than your hand’s work, as some turns to heat.'),
            { svg: figP1, alt: q('Một tia chớp.', 'A lightning bolt.') }),
          mc('p10oc-p2', 'what-if',
            q('Giả sử con bôi dầu lên ren rồi siết y như cũ, cùng cờ lê, cùng sức. Lực kẹp ra sao?', 'Suppose you oil the thread, then tighten exactly as before with the same spanner and effort. What of the clamping force?'),
            [
              [q('Yếu hơn', 'Weaker'), q('Lúc siết, ma sát giúp con hay cản con?', 'While tightening, does friction help or hinder?')],
              [q('Bằng không', 'Zero'), q('Ren trơn thì có còn đẩy nhau không?', 'Do oily threads stop pushing?')],
              [q('Lớn hơn, dễ siết quá tay làm đứt ốc', 'Bigger, and it is easy to overdo it and snap the bolt'), q('Phần sức trước đây mất vì ma sát nay kéo căng con ốc.', 'Effort once lost to friction now stretches the bolt.'), true],
              [q('Con ốc trơn quá sẽ bay vọt ra cửa sổ, lượn ba vòng trên mái nhà rồi đáp xuống đúng hộp đồ nghề', 'So slippery that it shoots out of the window, circles the roof three times and lands in the toolbox'), q('Cái gì đẩy nó bay lên?', 'What would push it into the air?')]
            ],
            q('Thợ máy phải theo sách hướng dẫn: ốc nào bôi trơn, ốc nào để khô, siết tới mức nào.', 'Mechanics follow the manual: which bolts to oil, which to keep dry, how tight to go.'),
            { svg: figP2, alt: q('Con ốc và một giọt dầu.', 'A bolt and a drop of oil.') }),
          mc('p10oc-p3', 'explain',
            q('Con ốc cứng ngắc. Dùng cờ lê ngắn thì chịu thua, cờ lê dài thì vặn được. Vì sao?', 'A bolt is stuck fast. A short spanner fails, a long one works. Why?'),
            [
              [q('Cờ lê dài nặng hơn nên ốc sợ', 'The long one is heavier and scares the bolt'), q('Đặt cờ lê nặng lên bàn, ốc có tự xoay không?', 'Would a heavy spanner lying there turn it?')],
              [q('Cùng lực tay, tay ở xa trục thì moment lớn hơn', 'For the same force, a hand farther out gives more torque'), q('Moment là lực nhân cánh tay đòn.', 'Torque is force times lever arm.'), true],
              [q('Cờ lê dài làm ren ngắn lại', 'The long one shortens the thread'), q('Ren trên ốc có đổi không?', 'Does the thread change?')],
              [q('Thép dài mềm hơn', 'Long steel is softer'), q('Mềm thì vặn có khoẻ hơn không?', 'Would soft steel twist harder?')]
            ],
            q('Cũng vì vậy, cờ lê quá dài dễ làm hỏng ốc nhỏ: con không cảm thấy mình đang siết mạnh.', 'For the same reason a very long spanner can ruin a small bolt: you do not feel how hard you pull.'),
            { svg: figP3, alt: q('Hai cây cờ lê dài và ngắn.', 'A long spanner and a short one.') }),
          {
            id: 'p10oc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Tay cầm cờ lê đi một vòng dài 900 mm. Con ốc tiến vào 1,5 mm. Nếu không có ma sát, lực kẹp gấp mấy lần lực tay?', 'A hand on a spanner goes round a 900 mm circle. The bolt moves in 1.5 mm. With no friction, how many times the hand’s force is the clamping force?'),
            figure: { svg: figP4, alt: q('Cờ lê đi một vòng.', 'A spanner going round once.') },
            answer: 600, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 1350, feedback: q('Con nhân hai quãng đường. Hãy hỏi cái này gấp mấy lần cái kia.', 'You multiplied the distances. Ask how many times one is the other.') },
              { value: 898.5, feedback: q('Trừ thì ra phần dài hơn, chưa ra số lần.', 'Subtracting gives the extra length, not the ratio.') }
            ],
            wrongFeedback: q('Công của tay bằng công kẹp.', 'The hand’s work equals the clamping work.'),
            hint: q('Lấy quãng đường dài chia quãng đường ngắn.', 'Divide the long distance by the short one.'),
            explain: q('Ngoài đời không được nhiều vậy, vì ma sát ở ren và dưới đầu ốc lấy mất phần lớn.', 'Real bolts give far less, since friction in the thread and under the head takes most of it.')
          },
          {
            id: 'p10oc-p5', type: 'order', kind: 'predict',
            prompt: q('Từ bàn tay tới hai tấm ván: xếp thứ tự.', 'From your hand to two boards: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tay kéo cán cờ lê', 'The hand pulls the spanner') },
              { text: q('Con ốc xoay, trượt dọc theo ren', 'The bolt turns and slides along the thread') },
              { text: q('Đầu ốc chạm ván, thân ốc bắt đầu căng', 'The head meets the board; the shaft starts to stretch') },
              { text: q('Hai tấm ván bị ép cứng vào nhau', 'The boards are pressed firmly together') }
            ],
            wrongFeedback: q('Việc của tay đứng đầu.', 'The hand comes first.'),
            hint: q('Kéo, xoay, căng, ép.', 'Pull, turn, stretch, press.'),
            explain: q('Lúc đầu ốc chạm ván, tay thấy nặng hẳn lên. Đó là lúc thân ốc bắt đầu căng.', 'When the head meets the board it suddenly feels heavy. That is the shaft beginning to stretch.')
          },
          mc('p10oc-p6', 'compute',
            q('Tính theo quãng đường thì lực kẹp phải là 8 000 N. Nhưng ma sát làm mất 88%. Lực kẹp thật còn bao nhiêu?', 'By distances alone the clamping force should be 8,000 N. But friction takes away 88%. How much clamping force is really left?'),
            [
              [q('960 N', '960 N'), q('Còn lại mười hai phần trăm.', 'Twelve per cent remains.'), true],
              [q('7 040 N', '7,040 N'), q('Đó là phần bị mất hay phần còn lại?', 'Is that the part lost or the part left?')],
              [q('7 912 N', '7,912 N'), q('Con trừ phần trăm như trừ niutơn rồi.', 'You took the percentage off as if it were newtons.')],
              [q('15 040 N', '15,040 N'), q('Ma sát có làm lực kẹp tăng gần gấp đôi không?', 'Would friction nearly double it?')]
            ],
            q('Mất nhiều vậy mà không phí: chính ma sát ấy giữ ốc khỏi tự lùi ra.', 'A big loss, yet not a waste: that same friction stops the bolt backing out.'),
            { svg: figP6, alt: q('Hai tấm ván bị kẹp.', 'Two boards clamped together.') })
        ]
      },
      apply: {
        intro: q('Cái bánh xe kêu lạch cạch, con đường đèo, và chiếc xích đu.', 'A rattling wheel, a mountain road, and a swing.'),
        questions: [
          mc('p10oc-a1', 'real-world',
            q('Đang đạp xe, con nghe bánh trước lạch cạch, nhìn xuống thấy đai ốc trục bánh lỏng. Bạn nói: “Về nhà rồi tính.” Con làm gì?', 'Cycling along, you hear the front wheel rattle and see a loose axle nut. A friend says, “Sort it out at home.” What do you do?'),
            [
              [q('Xuống dắt bộ, nhờ người lớn siết lại', 'Get off, walk it, and ask an adult to tighten it'), q('Bánh trước rời ra khi đang chạy thì ngã rất nặng.', 'If the front wheel comes off while riding, the fall is a bad one.'), true],
              [q('Đạp thật nhanh cho mau tới', 'Ride faster to get there sooner'), q('Chạy nhanh thì rung ít hơn hay nhiều hơn?', 'Does speed shake it less or more?')],
              [q('Chạy chậm, một chân chống đất', 'Ride slowly with one foot down'), q('Bánh trước rời ra thì chân có giữ nổi không?', 'Could a foot hold you if the wheel left?')],
              [q('Hát thật to cho khỏi nghe tiếng lạch cạch, vì không nghe thấy thì coi như con ốc đã tự siết lại rồi', 'Sing loudly over the rattle, for if you cannot hear it the nut must have tightened itself'), q('Không nghe thì ốc có chặt lên không?', 'Does not hearing it tighten it?')]
            ],
            q('Trước khi đi, xoay thử bánh, bóp phanh, lắc nhẹ tay lái. Mất chừng một phút.', 'Before riding, spin the wheels, squeeze the brakes, wiggle the bars. It takes about a minute.'),
            { svg: figA1, alt: q('Một chiếc xe đạp.', 'A bicycle.') }),
          mc('p10oc-a2', 'connect',
            q('Đường lên núi không đi thẳng tới đỉnh mà ngoằn ngoèo qua lại. Giống điều gì trong bài?', 'A mountain road does not go straight up but winds back and forth. What in the lesson is this like?'),
            [
              [q('Vòng nhựa giữ đai ốc', 'A nylon ring holding a nut'), q('Con đường có giữ cái gì khỏi tuột không?', 'Does the road keep something from slipping?')],
              [q('Bàn đạp có ren ngược', 'A pedal with a reversed thread'), q('Ở đây có chuyện đổi chiều xoay không?', 'Is there a change of turning direction?')],
              [q('Dầu làm ren trơn', 'Oil making the thread slippery'), q('Mặt đường có bị bôi trơn không?', 'Is the road being oiled?')],
              [q('Chịu đi vòng xa, để khỏi phải gắng sức nhiều một lúc', 'Go the long way round to avoid a huge effort at once'), q('Lên cùng độ cao, công như nhau, sức mỗi lúc nhỏ hơn.', 'Same height, same work, less effort at any moment.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: trên núi, xe chạy còn dốc đứng yên. Ở con ốc, chính cái dốc quay.', 'The picture breaks at one point: on a mountain the car moves and the slope stays. In a bolt the slope itself turns.'),
            { svg: figA2, alt: q('Con đường ngoằn ngoèo trên núi.', 'A winding mountain road.') }),
          {
            id: 'p10oc-a3', type: 'open', kind: 'explain',
            prompt: q('Ở sân chơi, con thấy một con ốc trên khung xích đu bị lỏng. Bạn vặn vài vòng bằng tay rồi nói: “Chơi được rồi.” Con nói gì?', 'At the playground a bolt on the swing frame is loose. A friend twists it by hand and says, “Ready to go.” What do you say?'),
            figure: { svg: figA3, alt: q('Một chiếc xích đu.', 'A swing.') },
            points: [
              q('Đừng chơi, và chặn các em nhỏ lại.', 'Do not use it, and keep smaller children off.'),
              q('Vặn tay thì ốc chưa căng, rung vài cái lại lỏng.', 'Hand-tight means no stretch; a few shakes loosen it.'),
              q('Báo người lớn hoặc người trông sân để siết bằng dụng cụ.', 'Tell an adult or the caretaker to fix it with tools.')
            ],
            model: q('Con nói: “Khoan đã.” Vặn bằng tay thì thân ốc chưa bị kéo căng, ren chưa ép chặt, đu vài cái là lỏng lại. Mình đừng ngồi, cũng nhắc mấy em nhỏ đừng leo lên. Con đi báo người trông sân để họ siết bằng cờ lê và xem các con ốc khác.', 'I say, “Wait.” Turned by hand, the bolt is not stretched and the threads are not pressed tight, so a few swings will loosen it. Let us stay off and warn the small ones. I will tell the caretaker to use a spanner and check the other bolts too.'),
            explain: q('Một con ốc lỏng thường có bạn. Phải kiểm tra cả khung.', 'A loose bolt often has company. The whole frame needs a check.')
          }
        ],
        mission: q('Cắt một tam giác vuông bằng giấy, tô đậm cạnh dài. Quấn nó quanh cây bút chì, bắt đầu từ cạnh đứng. Đoán trước: cạnh tô đậm thành hình gì? Làm thêm một tam giác thoải hơn rồi so khoảng cách giữa các vòng.', 'Cut a right-angled triangle from paper and colour its long edge. Wind it round a pencil, starting from the upright edge. Guess first: what shape will the coloured edge make? Try a flatter triangle and compare the spacing.')
      },
      review: {
        cards: [
          { id: 'p10oc-r1', front: q('Ren thật ra là gì?', 'What is a thread really?'), back: q('Con dốc quấn quanh trục.', 'A slope wound round a rod.') },
          { id: 'p10oc-r2', front: q('Bước ren là gì?', 'What is the pitch?'), back: q('Quãng ốc tiến được sau một vòng.', 'How far the bolt moves in one turn.') },
          { id: 'p10oc-r3', front: q('Vì sao ren dày kẹp mạnh hơn?', 'Why do close threads clamp harder?'), back: q('Mỗi vòng tiến ít hơn, lực lớn hơn.', 'Less movement per turn, more force.') },
          { id: 'p10oc-r4', front: q('Cái gì giữ ốc khỏi tự lùi?', 'What stops a bolt backing out?'), back: q('Ma sát trên dốc ren thoải.', 'Friction on the gentle slope of the thread.') },
          { id: 'p10oc-r5', front: q('Bàn đạp trái có gì lạ?', 'What is odd about the left pedal?'), back: q('Ren ngược.', 'Its thread is reversed.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
