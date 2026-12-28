/* Lesson: b11-ecg — Điện tâm đồ: nút xoang, điện lan qua nhĩ và thất, sóng P, QRS, T, giới hạn của kết quả (Sinh học 11, tuần hoàn, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-ecg/trace-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', PK = '#fecaca', SK = '#fed7aa', PA = '#fff1f2';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  /** four boxes: atria above, ventricles below; a and v are fills */
  function heart(x, y, a, v) { return rect(x - 34, y - 42, 32, 28, a, 9) + rect(x + 2, y - 42, 32, 28, a, 9) + '<path d="M' + (x - 38) + ',' + (y - 10) + ' H' + (x - 2) + ' V' + (y + 44) + ' Q' + (x - 38) + ',' + (y + 30) + ' ' + (x - 38) + ',' + (y - 10) + ' Z" fill="' + v + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x + 38) + ',' + (y - 10) + ' H' + (x + 2) + ' V' + (y + 44) + ' Q' + (x + 38) + ',' + (y + 30) + ' ' + (x + 38) + ',' + (y - 10) + ' Z" fill="' + v + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function trace(col) { return path('M56,76 H68 Q74,62 80,76 H90 L94,82 L101,26 L108,98 L113,76 H124 Q134,54 144,76 H154', col || INK, 4); }
  function man(x, y) { return ball(x, y, 13, SK) + rect(x - 20, y + 15, 40, 50, SK, 10); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(man(104, 34) + ball(94, 62, 5, WH) + ball(108, 66, 5, WH) + ball(116, 80, 5, WH) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figNode = centred(heart(104, 62, PK, PK) + ball(80, 27, 7, YL), 96);
  var figWave = centred(heart(104, 62, YL, PK) + ball(104, 50, 6, RD), 96);
  var figSkin = centred(man(104, 34) + ball(108, 68, 7, RD) + path('M94,58 Q84,68 94,78 M122,58 Q132,68 122,78', BL, 4), 94);

  /* learning part 2 */
  var figP = centred(trace(GY) + path('M68,76 Q74,62 80,76', RD, 7), 95);
  var figQRS = centred(trace(GY) + path('M90,76 L94,82 L101,26 L108,98 L113,76', RD, 6), 95);
  var figT = centred(trace(GY) + path('M124,76 Q134,54 144,76', RD, 7), 95);

  /* learning part 3 */
  var figRead = centred(rect(56, 26, 96, 70, PA, 2) + path('M60,78 H70 L74,44 L78,78 H100 L104,44 L108,78 H130 L134,44 L138,78 H148', RD, 4) + path('M74,108 H104 M80,102 L74,108 L80,114 M98,102 L104,108 L98,114', BL, 4), 96);
  var figLimit = centred(rect(56, 30, 58, 58, PA, 2) + path('M60,66 H72 L77,44 L82,76 L86,66 H110', RD, 4) + path('M126,62 L136,74 L152,46', GN, 6) + path('M116,100 H152', OR, 6), 95);

  /* questions */
  var figC1 = card(heart(104, 62, PK, PK) + ball(104, 50, 6, RD) + sep(172) + ques(286, 84), 126);
  var figC2 = card(trace() + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(56, 28, 96, 68, PA, 2) + path('M60,62 H148', RD, 5) + sep(172) + ques(286, 84), 126);
  var figP2 = card(man(96, 34) + ball(100, 66, 6, WH) + path('M136,56 V88 M128,80 L136,89 L144,80', DG, 5) + ball(136, 44, 7, WH) + sep(172) + ques(286, 84), 126);
  var figP3 = card(man(104, 34) + ball(90, 60, 4, WH) + ball(98, 66, 4, WH) + ball(107, 72, 4, WH) + ball(116, 80, 4, WH) + sep(172) + ques(286, 84), 126);
  var figP4 = card(path('M56,84 H76 L82,36 L88,84 H126 L132,36 L138,84 H152', RD, 4) + path('M82,106 H132 M88,100 L82,106 L88,112 M126,100 L132,106 L126,112', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(56, 34, 96, 56, PA, 2) + path('M72,34 V90 M88,34 V90 M104,34 V90 M120,34 V90 M136,34 V90 M56,52 H152 M56,70 H152', '#fda4af', 2) + path('M76,104 H140 M131,97 L141,104 L131,111', DG, 4) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(84, 44, 40, 40, WH, 8) + rect(92, 22, 24, 20, DG, 3) + rect(92, 86, 24, 20, DG, 3) + path('M90,66 H98 L102,54 L107,74 L110,66 H118', RD, 3) + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M58,92 Q104,20 150,92 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + path('M82,30 Q74,22 80,12 M104,24 V8 M126,30 Q134,22 128,12', BL, 5) + sep(172) + ques(286, 84), 126);
  var figA3 = card(man(84, 34) + ball(90, 64, 5, WH) + path('M140,34 L128,60 H142 L130,86', '#f59e0b', 6) + sep(172) + ques(286, 84), 126);
  var figSummary = figQRS;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-ecg',
    version: 1,
    minutes: 45,
    summary: q('Mỗi nhịp tim, một làn điện chạy từ nhĩ xuống thất. Miếng dán trên da chỉ nghe làn điện đó. P là nhĩ, QRS là thất, T là thất nạp lại.', 'With each beat, electricity sweeps from atria to ventricles. Skin stickers just listen. P is the atria, QRS the ventricles, T the ventricles recharging.'),
    terms: [q('điện tâm đồ', 'electrocardiogram'), q('nút xoang', 'sinus node'), q('tâm nhĩ', 'atrium'), q('tâm thất', 'ventricle')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'ANTV', verified: '2026-12-27', title: q('Đo điện tâm đồ như thế nào?', 'How is an ECG done? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=S56PFQlg5-Y' },
      { kind: 'video', lang: 'en', source: 'Cleveland Clinic', verified: '2026-12-27', title: q('Điện tâm đồ là gì? (tiếng Anh)', 'What is an ECG?'), url: 'https://www.youtube.com/watch?v=8j1DInbOy2E' }
    ],
    steps: {
      hook: {
        scenario: q('Lan đi theo bà ngoại tới bệnh viện. Cô y tá dán mấy miếng nhỏ có dây lên ngực, tay và chân bà. Lan nắm chặt tay bà: “Có bị điện giật không cô?” Vài phút sau, máy đẩy ra một dải giấy đầy hình răng cưa.', 'Lan goes to hospital with Grandma. The nurse puts small stickers with wires on her chest, arms and legs. Lan grips her hand: “Will it give her a shock?” Minutes later the machine pushes out a strip of paper full of zigzags.'),
        prompt: q('Mấy miếng dán làm gì?', 'What do the stickers do?'),
        figure: { svg: figHook, alt: q('Người có các miếng dán trên ngực.', 'A person with stickers on the chest.') },
        options: [
          { text: q('Truyền điện vào tim', 'Send electricity into the heart') },
          { text: q('Sưởi ấm lồng ngực', 'Warm the chest') },
          { text: q('Nghe điện do chính tim tạo ra', 'Listen to electricity the heart makes itself') }
        ],
        answer: 2,
        reveal: q('Chúng chỉ nghe. Trước mỗi lần bóp, tim tự tạo ra một làn điện rất yếu. Cơ thể có nước và muối nên dẫn điện, làn điện đó lan ra tới da. Miếng dán bắt lấy, máy phóng to lên rồi vẽ ra giấy. Không có chút điện nào đi vào người bà.', 'They just listen. Before each squeeze the heart makes a faint wave of electricity. Our bodies hold water and salts, so they conduct, and the wave reaches the skin. The stickers catch it; the machine enlarges and draws it. No electricity goes into Grandma.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-ecg/trace-lab',
        tasks: [
          { id: 'b11ck-t1', auto: true, text: q('Mở Nhịp mau hay chậm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fast or slow. Get 4 cases right on the first guess.') },
          { id: 'b11ck-t2', auto: true, text: q('Mở Đo cho rõ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open A clear trace. Get 4 cases right on the first guess.') },
          { id: 'b11ck-t3', auto: false, text: q('Đặt hai ngón tay lên cổ tay phía ngón cái, tìm mạch đập. Gõ xuống bàn theo từng nhịp trong mười nhịp, rồi đánh dấu.', 'Put two fingers on your wrist, below the thumb, and find your pulse. Tap the table with each beat for ten beats, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Điện đi trước, cơ bóp sau', 'Electricity first, squeeze second'), items: [
              { svg: figNode, alt: q('Nút nhỏ ở tâm nhĩ phải.', 'A small node in the right atrium.'), text: q('Ở **tâm nhĩ phải** có **nút xoang**. Nó tự phát tín hiệu điện, đều đặn, không cần ai nhắc.', 'The **right atrium** holds the **sinus node**. It fires electrical signals steadily, with nobody telling it to.') },
              { svg: figWave, alt: q('Điện lan khắp tâm nhĩ rồi tới trạm giữa.', 'Electricity over the atria, then the relay.'), text: q('Điện lan khắp hai **tâm nhĩ**, **dừng một chút** ở trạm giữa, rồi xuống hai **tâm thất**.', 'It spreads over both **atria**, **pauses briefly** at a middle relay, then runs down both **ventricles**.') },
              { svg: figSkin, alt: q('Tín hiệu từ tim lan ra da.', 'A signal spreading from heart to skin.'), text: q('Cơ thể có **nước và muối** nên dẫn điện. Ra tới da chỉ còn cỡ **một phần nghìn vôn**.', 'The body holds **water and salts**, so it conducts. At the skin about **a thousandth of a volt** is left.') }
          ] },
          { type: 'check', question: mc('b11ck-c1', 'predict',
            q('Giả sử tín hiệu chạy từ tâm nhĩ xuống tâm thất liền một mạch, không dừng chút nào. Lượng máu tâm thất bơm đi sẽ ra sao?', 'Suppose the signal ran from atria to ventricles with no pause at all. How much blood would the ventricles pump?'),
            [
              [q('Nhiều hơn, vì tín hiệu lẹ', 'More, since the signal is quick'), q('Tâm nhĩ đã kịp dồn hết máu xuống chưa?', 'Have the atria emptied downwards yet?')],
              [q('Ít hơn, vì chưa kịp đầy đã bóp', 'Less, as they squeeze before filling'), q('Dừng một chút để nhĩ dồn nốt máu xuống.', 'The pause lets the atria top them up.'), true],
              [q('Y như cũ', 'Just the same'), q('Hai tầng cùng bóp một lúc thì máu đi đâu?', 'If both floors squeeze at once, where does blood go?')],
              [q('Gấp mười, vì tim mừng quá nên quên cả nghỉ ngơi', 'Ten times more, as the heart is so thrilled that it forgets to rest'), q('Tim quên nghỉ thì lấy lúc nào hứng máu?', 'When would a restless heart fill?')]
            ],
            q('Chậm một chút mà được việc: khoảng dừng chỉ cỡ một phần mười giây.', 'Slower but better: the pause is just about a tenth of a second.'),
            { svg: figC1, alt: q('Trái tim với trạm dừng ở giữa.', 'A heart with the relay point in the middle.') }) },
          { type: 'chain', title: q('Đọc ba hình trên giấy', 'Reading the three shapes'), items: [
              { svg: figP, alt: q('Gợn nhỏ đầu tiên được tô đỏ.', 'The first small bump in red.'), text: q('**Sóng P**: điện lan khắp **tâm nhĩ**, ngay trước khi tâm nhĩ bóp.', '**P wave**: electricity spreads over the **atria**, just before they squeeze.') },
              { svg: figQRS, alt: q('Đỉnh cao nhọn được tô đỏ.', 'The tall sharp peak in red.'), text: q('**Phức bộ QRS**: điện lan khắp **tâm thất**, ngay trước khi tâm thất bóp.', '**QRS complex**: electricity spreads over the **ventricles**, just before they squeeze.') },
              { svg: figT, alt: q('Gợn tròn cuối cùng được tô đỏ.', 'The last round bump in red.'), text: q('**Sóng T**: tâm thất **nạp điện lại** để sẵn sàng cho nhịp sau.', '**T wave**: the ventricles **recharge**, ready for the next beat.') }
          ] },
          { type: 'check', question: mc('b11ck-c2', 'explain',
            q('Trên giấy, sóng P thấp lè tè, còn đỉnh QRS thì cao vọt. Vì sao?', 'On the paper the P wave is a low bump while the QRS peak shoots up. Why?'),
            [
              [q('Bút hết mực lúc vẽ P', 'The pen ran dry at P'), q('Máy vẽ P thấp ở mọi nhịp, vậy có phải do mực không?', 'P is low in every beat. Is that ink?')],
              [q('P là lúc tim nghỉ', 'P is the heart resting'), q('Lúc P thì tầng nào đang được kích thích?', 'Which chambers are being triggered at P?')],
              [q('Thành tâm thất dày hơn, nhiều cơ hơn nên điện mạnh hơn', 'Ventricle walls are thicker; more muscle makes more electricity'), q('Càng nhiều tế bào đổi điện cùng lúc, đỉnh càng cao.', 'The more cells switch at once, the taller the peak.'), true],
              [q('QRS được ăn sáng đầy đủ nên cao lớn hơn P nhiều lắm', 'QRS had a proper breakfast and has grown much taller than P'), q('Sóng có ăn sáng không?', 'Do waves have breakfast?')]
            ],
            q('Tâm nhĩ chỉ cần đẩy máu xuống tầng dưới. Tâm thất phải đẩy máu đi khắp người.', 'Atria just push blood down one floor. Ventricles push it round the body.'),
            { svg: figC2, alt: q('Một nhịp tim trên giấy.', 'One heartbeat on paper.') }) },
          { type: 'chain', title: q('Giấy nói gì, và chưa nói gì', 'What the paper says, and does not'), items: [
              { svg: figRead, alt: q('Đo khoảng cách giữa hai đỉnh.', 'Measuring between two peaks.'), text: q('Bác sĩ đo **khoảng cách** và xem **hình dạng**: nhịp đều không, chỗ nào chậm, vùng cơ tim nào thiếu máu.', 'Doctors measure **gaps** and study **shapes**: is the beat even, where is it slow, which muscle lacks blood?') },
              { svg: figLimit, alt: q('Tờ giấy đẹp mà vẫn còn điều phải coi chừng.', 'A tidy trace that still needs care.'), text: q('Giấy chỉ ghi **vài giây**. Kết quả bình thường **chưa chắc** là không có bệnh tim.', 'The paper covers **a few seconds**. A normal result does **not prove** there is no heart disease.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ một nhịp thật gọn. Hình thật khác nhau theo từng miếng dán và từng người, chỉ bác sĩ mới đọc được.', 'We draw one tidy beat. Real traces differ by sticker and by person, and need a doctor to read.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lúc này điện đang ở tầng nào của tim?', 'Ask: which floor of the heart is the electricity on now?') },
        keyPoints: [
          { svg: figWave, alt: q('Điện chạy từ nhĩ xuống thất rồi cơ mới bóp.', 'Electricity runs atria to ventricles, then muscle squeezes.'), text: q('Có một khoảng dừng ở giữa.', 'There is a pause in the middle.') },
          { svg: figQRS, alt: q('P là nhĩ, QRS là thất, T là nạp lại.', 'P atria, QRS ventricles, T recharge.'), text: q('Nhiều cơ hơn thì đỉnh cao hơn.', 'More muscle, taller peak.') },
          { svg: figLimit, alt: q('Máy chỉ nghe, và chưa thấy hết bệnh.', 'The machine just listens and can miss illness.'), text: q('Đau ngực thì gọi 115, đừng chờ máy.', 'For chest pain call 115; do not wait.') }
        ],
        links: [
          { lesson: 'b11-circulation', note: q('Con đã biết nút xoang phát nhịp và hệ dẫn truyền tim. Điện tâm đồ là tấm hình chụp hệ đó từ ngoài da.', 'You know the sinus node and the heart’s wiring. An ECG is a picture of that wiring taken from the skin.') }
        ]
      },
      practice: {
        questions: [
          mc('b11ck-p1', 'find-error',
            q('Bạn nói: “Đường điện tim mà thẳng băng, không gợn chút nào, là tim khoẻ và bình tĩnh lắm.” Nhầm ở đâu?', 'A friend says, “A perfectly flat ECG line means a calm, healthy heart.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Tim đang đập có tạo ra điện không?', 'Does a beating heart make electricity?')],
              [q('Phải nói là tim đang ngủ', 'It should say the heart is asleep'), q('Lúc con ngủ thì tim có ngừng đập không?', 'Does your heart stop when you sleep?')],
              [q('Phải nói là tim đang suy nghĩ chuyện gì sâu xa lắm', 'It should say the heart is deep in thought about something'), q('Tim có suy nghĩ không?', 'Does a heart think?')],
              [q('Tim đập thì phải có sóng; thẳng băng là sút dây hoặc tim ngừng', 'A beating heart makes waves; flat means a loose wire or a stopped heart'), q('Nhìn người bệnh trước, rồi kiểm tra dây.', 'Look at the patient first, then the wires.'), true]
            ],
            q('Ai bất tỉnh, không thở bình thường thì gọi 115 và ép tim, đừng ngồi đợi máy.', 'If someone is unconscious and not breathing normally, call 115 and start compressions. Do not wait for a machine.'),
            { svg: figP1, alt: q('Đường thẳng trên giấy đo.', 'A flat line on the paper.') }),
          mc('b11ck-p2', 'what-if',
            q('Giả sử đang đo thì một miếng dán bị sút khỏi ngực. Hình trên giấy sẽ ra sao?', 'Suppose one sticker comes off the chest in the middle of the test. What will the paper show?'),
            [
              [q('Tim đập chậm lại', 'The heart slows'), q('Miếng dán có điều khiển tim không?', 'Does a sticker control the heart?')],
              [q('Hình đẹp hơn', 'A nicer picture'), q('Mất một chỗ nghe thì rõ hơn hay kém hơn?', 'Is it clearer with one listener missing?')],
              [q('Vài đường bị rối hoặc mất, còn tim vẫn đập', 'Some lines go fuzzy or vanish; the heart beats on'), q('Máy chỉ nghe, không làm gì tim.', 'The machine just listens. It does nothing to the heart.'), true],
              [q('Máy in ra hình một con khủng long đang giơ tay chào bác sĩ', 'The machine prints a dinosaur waving hello to the doctor'), q('Khủng long có ở trong tim không?', 'Is there a dinosaur in the heart?')]
            ],
            q('Vì vậy thấy hình lạ, việc đầu tiên là coi lại dây và miếng dán.', 'So with an odd trace, the first step is to check wires and stickers.'),
            { svg: figP2, alt: q('Một miếng dán bị rớt.', 'A sticker falling off.') }),
          mc('b11ck-p3', 'explain',
            q('Vài miếng dán cũng đủ nghe tim đập. Vậy sao bác sĩ dán tới mười miếng ở nhiều chỗ?', 'A few stickers can already pick up the beat. Why does the doctor put ten in different places?'),
            [
              [q('Dán cho khỏi lạnh', 'To keep you warm'), q('Miếng bé xíu thì ấm được bao nhiêu?', 'How warm is such a tiny patch?')],
              [q('Mỗi chỗ cho một góc nhìn khác về trái tim', 'Each spot gives a different view of the heart'), q('Giống chụp một ngôi nhà từ nhiều phía.', 'Like photographing a house from many sides.'), true],
              [q('Để tim đập mạnh hơn', 'To make the heart beat harder'), q('Nghe thì có làm nó mạnh lên không?', 'Does listening make it stronger?')],
              [q('Mỗi miếng đo một bệnh', 'Each one tests a different disease'), q('Chúng đều đo cùng một thứ là gì?', 'What is the one thing they all measure?')]
            ],
            q('Nhờ vậy bác sĩ đoán được phần nào của cơ tim đang gặp chuyện.', 'That is how doctors can tell which part of the heart muscle is in trouble.'),
            { svg: figP3, alt: q('Nhiều miếng dán trên ngực.', 'Several stickers on a chest.') }),
          {
            id: 'b11ck-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trên giấy, hai đỉnh cao liền nhau cách nhau 0,8 giây. Tim đập bao nhiêu nhịp mỗi phút?', 'On the paper, two neighbouring tall peaks are 0.8 seconds apart. How many beats per minute is that?'),
            figure: { svg: figP4, alt: q('Khoảng cách giữa hai đỉnh.', 'The gap between two peaks.') },
            answer: 75, tolerance: 0, unit: q('nhịp mỗi phút', 'beats per minute'),
            commonErrors: [
              { value: 48, feedback: q('Con nhân rồi. Mỗi nhịp mất ngần ấy giây, một phút chứa được mấy nhịp?', 'You multiplied. Each beat takes that long. How many fit in a minute?') },
              { value: 125, feedback: q('Con lấy một phút là 100 giây phải không?', 'Did you take a minute as 100 seconds?') }
            ],
            wrongFeedback: q('Một phút có bao nhiêu giây?', 'How many seconds are in a minute?'),
            hint: q('Lấy 60 chia cho khoảng cách giữa hai đỉnh.', 'Divide 60 by the gap between peaks.'),
            explain: q('Người lớn lúc nghỉ thường từ 60 tới 100. Trẻ nhỏ đập mau hơn.', 'Resting adults are usually between 60 and 100. Young children beat faster.')
          },
          {
            id: 'b11ck-p5', type: 'order', kind: 'predict',
            prompt: q('Một nhịp tim, nhìn từ phía điện. Xếp thứ tự.', 'One heartbeat, seen as electricity. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nút xoang phát tín hiệu', 'The sinus node fires') },
              { text: q('Điện lan khắp hai tâm nhĩ', 'Electricity spreads over both atria') },
              { text: q('Tín hiệu dừng một chút ở trạm giữa', 'The signal pauses at the middle relay') },
              { text: q('Điện lan khắp hai tâm thất', 'Electricity spreads over both ventricles') }
            ],
            wrongFeedback: q('Tín hiệu đi từ tầng trên hay tầng dưới?', 'Does the signal start upstairs or down?'),
            hint: q('Phát, nhĩ, dừng, thất.', 'Fire, atria, pause, ventricles.'),
            explain: q('Cả chuỗi này xong trong chưa tới nửa giây.', 'The whole chain takes less than half a second.')
          },
          mc('b11ck-p6', 'compute',
            q('Giấy đo chạy 25 mm mỗi giây. Hai điểm trên giấy cách nhau 4 mm. Vậy cách nhau bao lâu?', 'The paper runs at 25 mm each second. Two points on it are 4 mm apart. How far apart are they in time?'),
            [
              [q('0,16 giây', '0.16 seconds'), q('Lấy quãng đường chia tốc độ.', 'Distance divided by speed.'), true],
              [q('6,25 giây', '6.25 seconds'), q('Con chia ngược rồi.', 'You divided the wrong way.')],
              [q('100 giây', '100 seconds'), q('Nhân lại thì được thời gian không?', 'Does multiplying give time?')],
              [q('1,6 giây', '1.6 seconds'), q('Coi lại dấu phẩy.', 'Check the decimal point.')]
            ],
            q('Bác sĩ đo bằng ô vuông trên giấy: khoảng nào dài quá hay ngắn quá đều là manh mối.', 'Doctors measure with the squares: a gap too long or too short is a clue.'),
            { svg: figP6, alt: q('Giấy kẻ ô đang chạy.', 'Squared paper moving along.') })
        ]
      },
      apply: {
        intro: q('Cái đồng hồ của ông, sân vận động ồn ào, và em họ đang khóc.', 'Grandpa’s watch, a noisy stadium and a crying cousin.'),
        questions: [
          mc('b11ck-a1', 'real-world',
            q('Ông ngoại bị tức ngực, đau lan xuống tay trái, vã mồ hôi. Đồng hồ thông minh báo “nhịp bình thường”. Con làm gì?', 'Grandpa has a tight chest, pain down the left arm and is sweating. His smartwatch says “normal rhythm”. What do you do?'),
            [
              [q('Gọi 115 và báo người lớn ngay; đồng hồ không loại trừ được bệnh tim', 'Call 115 and an adult at once; a watch cannot rule out heart trouble'), q('Tin vào dấu hiệu, đừng tin vào cái đồng hồ.', 'Trust the signs, not the watch.'), true],
              [q('Yên tâm, chờ mai tính', 'Relax and wait till morning'), q('Nếu là nhồi máu cơ tim thì từng phút có quý không?', 'If it is a heart attack, do minutes matter?')],
              [q('Đo lại mười lần cho chắc', 'Measure ten more times'), q('Trong lúc đo thì cơ tim đang mất gì?', 'What is the muscle losing meanwhile?')],
              [q('Khuyên ông ra công viên chạy vài vòng để cái đồng hồ có thêm số đo cho phong phú', 'Tell him to run a few laps of the park so the watch has a richer set of numbers'), q('Đang đau ngực mà chạy thì tim phải làm gì?', 'What does running ask of a hurting heart?')]
            ],
            q('Trong lúc chờ: để ông ngồi nghỉ, nới lỏng áo, đừng cho ông tự lái xe.', 'While waiting: let him sit and rest, loosen his clothes, and do not let him drive.'),
            { svg: figA1, alt: q('Đồng hồ có hình nhịp tim.', 'A watch showing a heartbeat.') }),
          mc('b11ck-a2', 'connect',
            q('Ngồi ngoài sân vận động, con nghe tiếng hò reo dậy lên từ cổng này rồi lan qua cổng kia, và đoán được trái banh đang đi đâu. Giống điều gì trong bài?', 'Sitting outside a stadium, you hear cheers rise at one gate and sweep to the next, and guess where the ball is going. What in the lesson is this like?'),
            [
              [q('Tâm thất dày hơn tâm nhĩ', 'Ventricles being thicker than atria'), q('Chuyện nói về độ dày hay về cách nghe từ xa?', 'Is it about thickness or listening from afar?')],
              [q('Nút xoang tự phát tín hiệu', 'The sinus node firing by itself'), q('Con đang phát ra tiếng hay đang nghe?', 'Are you making the noise or hearing it?')],
              [q('Trạm giữa giữ tín hiệu lại một chút rồi mới cho đi tiếp', 'The middle relay holding the signal briefly before passing it on'), q('Tiếng hò reo có bị giữ lại không?', 'Were the cheers held back?')],
              [q('Miếng dán ở ngoài da theo dõi điện chạy trong tim', 'Stickers on the skin tracking electricity inside the heart'), q('Không vào bên trong mà vẫn biết chuyện bên trong.', 'You learn what happens inside without going in.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tiếng hò reo tới trễ, còn điện truyền ra da gần như tức thì.', 'The picture breaks at one point: cheers arrive late, while electricity reaches the skin almost at once.'),
            { svg: figA2, alt: q('Sân vận động có tiếng vang ra.', 'A stadium with sound coming out.') }),
          {
            id: 'b11ck-a3', type: 'open', kind: 'explain',
            prompt: q('Em họ sắp đo điện tim, khóc thét: “Người ta gắn dây điện vô người em!” Con nói sao cho em bớt sợ?', 'A little cousin is due an ECG and wails, “They will wire me to the mains!” What do you say to calm the child?'),
            figure: { svg: figA3, alt: q('Bạn nhỏ có miếng dán và tia điện.', 'A child with a sticker and a lightning bolt.') },
            points: [
              q('Máy không cho điện vào người. Nó chỉ nghe điện của tim em.', 'The machine puts in no electricity. It just listens to your heart.'),
              q('Không đau, chỉ hơi mát và gỡ miếng dán hơi rít.', 'It does not hurt: a bit cold, and the stickers tug coming off.'),
              q('Nằm yên vài phút là xong, có người lớn ngồi cạnh.', 'Lie still for a few minutes, with an adult beside you.')
            ],
            model: q('Con nói: “Trái tim em có điện tí xíu, yếu hơn cục pin đồng hồ cả nghìn lần. Mấy miếng dán giống cái tai, chỉ nghe thôi. Hơi mát mát, lúc gỡ hơi rít một chút. Em nằm yên như tượng nha, rồi mình xin bác sĩ coi tim em vẽ hình gì.”', 'I say, “Your heart has a tiny bit of electricity, a thousand times weaker than a watch battery. The stickers are like ears: they just listen. They feel cool, and tug a little coming off. Lie still like a statue, then we will ask to see what your heart drew.”'),
            explain: q('Biết trước chuyện gì sắp xảy ra thì bớt sợ nhiều lắm.', 'Knowing what is about to happen takes away much of the fear.')
          }
        ],
        mission: q('Ngồi nghỉ năm phút, đếm mạch ở cổ tay trong 30 giây rồi nhân đôi. Nhảy tại chỗ một phút, đếm lại. Tim con mau hơn mấy nhịp? Ai có bệnh tim hay đang mệt thì đừng nhảy, chỉ đếm lúc ngồi thôi.', 'Rest for five minutes, count your wrist pulse for 30 seconds and double it. Jump on the spot for a minute and count again. How much faster? Anyone with a heart condition or feeling ill should skip the jumping.')
      },
      review: {
        cards: [
          { id: 'b11ck-r1', front: q('Máy đo điện tim có cho điện vào người không?', 'Does an ECG put electricity into you?'), back: q('Không, nó chỉ nghe.', 'No, it just listens.') },
          { id: 'b11ck-r2', front: q('Sóng P là gì?', 'What is the P wave?'), back: q('Điện lan khắp tâm nhĩ.', 'Electricity spreading over the atria.') },
          { id: 'b11ck-r3', front: q('Đỉnh QRS là gì?', 'What is the QRS peak?'), back: q('Điện lan khắp tâm thất.', 'Electricity spreading over the ventricles.') },
          { id: 'b11ck-r4', front: q('Vì sao phải nằm yên khi đo?', 'Why lie still?'), back: q('Cơ bắp cũng phát ra điện.', 'Muscles make electricity too.') },
          { id: 'b11ck-r5', front: q('Đau ngực mà đồng hồ báo bình thường thì sao?', 'Chest pain but the watch says normal?'), back: q('Vẫn gọi 115 ngay.', 'Still call 115 at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
