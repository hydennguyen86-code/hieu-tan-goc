/* Lesson: b11-whale — Thú lặn: hemoglobin, myoglobin, phản xạ lặn (Sinh học 11, hô hấp và tuần hoàn, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-whale/dive-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', WH = '#64748b', WA = '#bae6fd', SK = '#fcd9b6', PK = '#fbcfe8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function whale(x, y) { return '<path d="M' + (x - 38) + ',' + y + ' Q' + (x - 37) + ',' + (y - 17) + ' ' + (x - 15) + ',' + (y - 17) + ' Q' + (x + 15) + ',' + (y - 16) + ' ' + (x + 28) + ',' + (y - 3) + ' L' + (x + 42) + ',' + (y - 14) + ' Q' + (x + 38) + ',' + y + ' ' + (x + 42) + ',' + (y + 12) + ' L' + (x + 28) + ',' + (y + 4) + ' Q' + (x + 11) + ',' + (y + 16) + ' ' + (x - 15) + ',' + (y + 15) + ' Q' + (x - 36) + ',' + (y + 14) + ' ' + (x - 38) + ',' + y + ' Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function sea(x, y, w) { return path('M' + x + ',' + y + ' Q' + (x + w / 6) + ',' + (y - 8) + ' ' + (x + w / 3) + ',' + y + ' Q' + (x + w / 2) + ',' + (y + 8) + ' ' + (x + 2 * w / 3) + ',' + y + ' Q' + (x + 5 * w / 6) + ',' + (y - 8) + ' ' + (x + w) + ',' + y, BL, 4); }
  function heart(x, y) { return '<path d="M' + x + ',' + (y + 20) + ' Q' + (x - 26) + ',' + (y + 2) + ' ' + (x - 19) + ',' + (y - 11) + ' Q' + (x - 10) + ',' + (y - 22) + ' ' + x + ',' + (y - 9) + ' Q' + (x + 10) + ',' + (y - 22) + ' ' + (x + 19) + ',' + (y - 11) + ' Q' + (x + 26) + ',' + (y + 2) + ' ' + x + ',' + (y + 20) + ' Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3"/>'; }
  function lungs(x, y, k) { return '<path d="M' + (x - 4) + ',' + (y - 16 * k) + ' Q' + (x - 26 * k) + ',' + (y - 14 * k) + ' ' + (x - 28 * k) + ',' + (y + 18 * k) + ' Q' + (x - 14 * k) + ',' + (y + 22 * k) + ' ' + (x - 4) + ',' + (y + 14 * k) + ' Z M' + (x + 4) + ',' + (y - 16 * k) + ' Q' + (x + 26 * k) + ',' + (y - 14 * k) + ' ' + (x + 28 * k) + ',' + (y + 18 * k) + ' Q' + (x + 14 * k) + ',' + (y + 22 * k) + ' ' + (x + 4) + ',' + (y + 14 * k) + ' Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(sea(58, 38, 88) + whale(102, 72) + sep(166) + ques(283, 84), 126);

  /* learning part 1 */
  var figBlood = centred(rect(60, 46, 86, 36, '#fecaca', 18) + ball(80, 64, 8, RD) + ball(103, 64, 8, RD) + ball(126, 64, 8, RD), 97);
  var figMuscle = centred('<path d="M58,64 Q100,26 144,64 Q100,102 58,64 Z" fill="#7f1d1d" stroke="' + INK + '" stroke-width="3"/>' + path('M76,64 Q100,50 126,64 M80,72 Q100,62 122,72', '#fca5a5', 3), 99);
  var figLung = centred(lungs(102, 62, 0.7) + path('M56,62 H74 M67,55 L74,62 L67,69 M148,62 H130 M137,55 L130,62 L137,69', BL, 3), 98);

  /* learning part 2 */
  var figSlow = centred(heart(82, 62) + path('M112,62 H124 L130,46 L137,78 L142,62 H156', RD, 3), 91);
  var figShunt = centred(ball(76, 62, 17, PK) + path('M68,58 Q76,50 84,58 M68,68 Q76,60 84,68', RD, 3) + path('M98,62 H146', RD, 9) + path('M98,84 H146', RD, 2.5), 96);
  var figLact = centred(sea(58, 44, 88) + whale(102, 60) + path('M80,34 V22 M74,28 L80,22 L86,28', BL, 3), 98);

  /* learning part 3 */
  var figN2 = centred(rect(60, 40, 84, 48, '#fecaca', 22) + ball(82, 58, 6, '#fff') + ball(104, 70, 8, '#fff') + ball(122, 56, 5, '#fff'), 98);
  var figBreath = centred(sea(58, 80, 88) + '<path d="M66,72 Q72,58 96,58 Q124,58 136,72 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>' + path('M94,52 Q88,36 76,32 M98,52 V28 M102,52 Q108,36 120,32', BL, 4), 98);

  /* questions */
  var figC1 = card(rect(58, 44, 40, 40, '#fef3c7', 12) + rect(110, 44, 40, 40, '#7f1d1d', 12) + sep(170) + ques(285, 84), 126);
  var figC2 = card(rect(60, 66, 84, 28, WA, 6) + ball(102, 50, 18, SK) + sep(164) + ques(282, 84), 126);
  var figP1 = card(ball(88, 56, 20, SK) + ball(94, 64, 5, '#7f1d1d') + path('M116,50 H146 M116,62 H146 M116,74 H146', BL, 4) + sep(168) + ques(284, 84), 126);
  var figP2 = card(whale(98, 50) + '<path d="M78,86 Q80,76 94,77 Q108,78 114,84 L124,78 Q121,86 124,94 L114,88 Q104,95 92,95 Q79,94 78,86 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' + sep(162) + ques(281, 84), 126);
  var figP3 = card(whale(98, 68) + path('M54,92 H146', '#ca8a04', 7) + sep(166) + ques(283, 84), 126);
  var figP4 = card('<path d="M58,82 Q60,50 82,48 Q110,48 132,76 L150,72 L146,90 H66 Q58,90 58,82 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + ball(74, 64, 3, INK) + sep(170) + ques(285, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M58,64 H78 L86,40 L96,88 L104,64 H146', RD, 4) + sep(168) + ques(284, 84), 126);
  var figA1 = card(rect(58, 52, 90, 42, WA, 4) + ball(78, 72, 9, SK) + ball(103, 72, 9, SK) + ball(128, 72, 9, SK) + sep(170) + ques(285, 84), 126);
  var figA2 = card(rect(62, 52, 60, 38, GY, 4) + path('M74,48 V40 M110,48 V40', INK, 6) + path('M140,38 L130,62 H146 L136,86', OR, 4) + sep(166) + ques(283, 84), 126);
  var figA3 = card(path('M54,94 H148', '#ca8a04', 7) + '<path d="M60,82 Q66,58 98,58 L104,44 L114,60 Q128,66 134,76 L150,66 L146,88 H70 Q60,88 60,82 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + sep(170) + ques(285, 84), 126);
  var figSummary = centred(rect(56, 46, 44, 36, '#fecaca', 16) + ball(78, 64, 9, RD) + '<path d="M108,64 Q130,40 152,64 Q130,88 108,64 Z" fill="#7f1d1d" stroke="' + INK + '" stroke-width="3"/>', 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-whale',
    version: 1,
    minutes: 45,
    summary: q('Cá voi cất oxygen trong máu và cơ, chứ không nhờ phổi to. Khi lặn, tim chậm lại, máu dồn cho não và tim nên kho ấy xài được lâu.', 'Whales store oxygen in blood and muscle, not in huge lungs. On a dive the heart slows and blood goes to brain and heart, so the store lasts.'),
    terms: [q('myoglobin', 'myoglobin'), q('phản xạ lặn', 'diving reflex'), q('nhịp tim', 'heart rate'), q('lactate', 'lactate')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tò Mò Khám Phá Thế Giới', verified: '2026-12-27', title: q('Cá voi nín thở 222 phút, còn mình thì sao?', 'A whale holds its breath for 222 minutes; what about us? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=mSsmtSz998Y' },
      { kind: 'video', lang: 'en', source: 'SciShow', verified: '2026-12-27', title: q('Thú biển nín thở lâu bằng cách nào? (tiếng Anh)', 'How do marine mammals hold their breath for so long?'), url: 'https://www.youtube.com/watch?v=UGhim3Gch2Q' }
    ],
    steps: {
      hook: {
        scenario: q('Cá nhà táng thở bằng phổi như con. Vậy mà nó xuống biển sâu săn mực cả tiếng đồng hồ rồi mới trồi lên thở.', 'A sperm whale breathes with lungs, just as you do. Yet it hunts squid in the deep for an hour before coming up for air.'),
        prompt: q('Nó cất oxygen ở đâu nhiều nhất?', 'Where does it keep most of its oxygen?'),
        figure: { svg: figHook, alt: q('Cá nhà táng dưới biển.', 'A sperm whale in the sea.') },
        options: [
          { text: q('Trong lá phổi căng phồng', 'In lungs filled to bursting') },
          { text: q('Trong bụng, như bình hơi', 'In its belly, like a tank') },
          { text: q('Trong máu và trong cơ', 'In its blood and muscles') }
        ],
        answer: 2,
        reveal: q('Phần lớn nằm trong máu và cơ. Xuống sâu, phổi nó còn xẹp lại nữa. Kho đã lớn, lúc lặn nó lại xài dè: tim đập chậm, máu dồn cho não và tim.', 'Most of it sits in blood and muscle. Deep down its lungs even collapse. The store is big, and it spends with care: the heart slows and blood goes to brain and heart.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-whale/dive-lab',
        tasks: [
          { id: 'b11wh-t1', auto: true, text: q('Mở Nhờ đâu lặn lâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What makes a long dive. Get 4 cases right on the first guess.') },
          { id: 'b11wh-t2', auto: true, text: q('Mở Oxygen từ đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where oxygen comes from. Get 4 cases right on the first guess.') },
          { id: 'b11wh-t3', auto: false, text: q('Ra chợ hoặc mở tủ lạnh, so màu ba miếng thịt: ức gà, đùi gà, thịt bò. Miếng nào sẫm nhất? Con vật dùng cơ ấy làm gì? Kể rồi đánh dấu.', 'At the market or in the fridge, compare three meats: chicken breast, chicken leg, beef. Which is darkest? What did the animal use that muscle for? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Kho ở đâu', 'Where the store is'), items: [
              { svg: figBlood, alt: q('Mạch máu nhiều hồng cầu.', 'A vessel full of red cells.'), text: q('So cùng cân nặng, thú lặn có **nhiều máu** hơn ta, đầy **hemoglobin** ôm **oxygen**.', 'Kilo for kilo, diving mammals have **more blood** than we do, full of **haemoglobin** holding **oxygen**.') },
              { svg: figMuscle, alt: q('Thớ cơ đỏ sẫm.', 'Dark red muscle.'), text: q('Cơ của chúng đầy **myoglobin**, chất **giữ oxygen ngay trong cơ**. Vì vậy thịt cá voi **đỏ sẫm** gần như đen.', 'Their muscles are full of **myoglobin**, which **holds oxygen inside muscle**. So whale meat is **dark red**, nearly black.') },
              { svg: figLung, alt: q('Phổi bị nước ép lại.', 'Lungs squeezed by water.'), text: q('Xuống sâu, nước ép cho **phổi xẹp**. Khí trong phổi lúc ấy gần như **không dùng được**.', 'Deep down, water makes the **lungs collapse**. The air in them is then almost **no use**.') }
          ] },
          { type: 'check', question: mc('b11wh-c1', 'predict',
            q('Ức gà nhà màu trắng, ức vịt trời màu đỏ sẫm. Chỉ nhìn màu thịt, con đoán loài nào bay được đường dài?', 'A farm chicken’s breast is pale; a wild duck’s is dark red. From the colour alone, which one can fly far?'),
            [
              [q('Gà, vì thịt trắng thì nhẹ', 'The chicken, as pale meat is light'), q('Màu trắng cho biết cơ thiếu chất gì?', 'What does a pale colour say is missing?')],
              [q('Vịt trời: cơ sẫm có nhiều kho oxygen', 'The wild duck: dark muscle holds more oxygen'), q('Sắc đỏ ấy là của myoglobin.', 'That red comes from myoglobin.'), true],
              [q('Hai loài như nhau', 'Both the same'), q('Gà nhà có bay di trú không?', 'Do farm chickens migrate?')],
              [q('Không loài nào, vì chim bay được là nhờ lông vũ và gió đẩy chứ cơ ngực thì hoàn toàn không phải làm gì', 'Neither, as birds fly by feathers and wind alone while the breast muscles have nothing at all to do'), q('Cái gì kéo đôi cánh đập xuống?', 'What pulls the wings down?')]
            ],
            q('Đùi gà sẫm hơn ức vì gà đi cả ngày. Ức gà chỉ dùng cho vài cú vỗ cánh thật ngắn.', 'Chicken legs are darker than the breast because chickens walk all day. The breast serves a few short flaps.'),
            { svg: figC1, alt: q('Miếng thịt nhạt và miếng thịt sẫm.', 'A pale piece and a dark piece of meat.') }) },
          { type: 'chain', title: q('Xài thật dè', 'Spend with care'), items: [
              { svg: figSlow, alt: q('Nhịp tim thưa ra.', 'A slower heartbeat.'), text: q('Khi lặn, tim **đập chậm hẳn**. Ở hải cẩu có lúc chỉ còn khoảng **10%** nhịp bình thường.', 'On a dive the heart **slows sharply**. In seals it may fall to about **10%** of normal.') },
              { svg: figShunt, alt: q('Máu dồn về não.', 'Blood sent to the brain.'), text: q('Mạch máu tới da, ruột, cơ **co lại**. Máu dành cho **não** và **tim**.', 'Vessels to skin, gut and muscles **narrow**. Blood is saved for the **brain** and **heart**.') },
              { svg: figLact, alt: q('Cá voi nghỉ trên mặt nước.', 'A whale resting at the surface.'), text: q('Lặn quá lâu, cơ phải **lên men**, sinh **lactate**. Trồi lên, nó cần **nghỉ dài** để dọn.', 'On a very long dive muscles turn to **fermentation** and make **lactate**. Back up, it needs a **long rest** to clear it.') }
          ] },
          { type: 'check', question: mc('b11wh-c2', 'explain',
            q('Úp mặt vào chậu nước lạnh, tim người cũng tự đập chậm lại. Phản xạ này có ích gì?', 'Put your face in cold water and your own heart slows by itself. What good is this reflex?'),
            [
              [q('Làm nước ấm lên', 'It warms the water'), q('Tim chậm thì cơ thể toả nhiệt nhiều hơn à?', 'Does a slow heart give off more heat?')],
              [q('Giúp mình buồn ngủ', 'It helps you sleep'), q('Ngủ dưới nước thì có lợi không?', 'Would sleeping in water be any use?')],
              [q('Để dành oxygen cho não lúc chưa thở được', 'It saves oxygen for the brain until the next breath'), q('Ta giống cá voi, chỉ yếu hơn nhiều.', 'We are like whales here, just much weaker.'), true],
              [q('Cho tim nghỉ hẳn vài phút, vì ở dưới nước thì cơ thể người không cần máu chảy đi đâu nữa cả', 'It lets the heart stop for some minutes, since under water a human body needs no blood flowing anywhere'), q('Não chịu được bao lâu khi không có máu tới?', 'How long can a brain last without blood?')]
            ],
            q('Đừng tự thử nín thở trong nước. Bác sĩ có khi dùng khăn lạnh đắp mặt để làm chậm một kiểu tim đập nhanh.', 'Do not try holding your breath in water. Doctors sometimes use a cold cloth on the face to slow one kind of racing heart.'),
            { svg: figC2, alt: q('Mặt người sát chậu nước.', 'A face above a basin of water.') }) },
          { type: 'chain', title: q('Đi xuống, đi lên', 'Going down, coming up'), items: [
              { svg: figN2, alt: q('Bọt khí trong mạch máu.', 'Bubbles in a vessel.'), text: q('Người lặn bình khí trồi nhanh dễ bị **nitrogen** sủi **bọt** trong máu. Phổi xẹp giúp cá voi **hấp thu ít** khí này.', 'Scuba divers who rise fast may get **nitrogen bubbles** in their blood. Collapsed lungs help whales **take in less** of it.') },
              { svg: figBreath, alt: q('Cá voi phụt hơi.', 'A whale blowing.'), text: q('Mỗi hơi thở, cá voi **thay gần hết** khí trong phổi. Người thở thường chỉ thay **một phần nhỏ**.', 'With each breath a whale **swaps nearly all** its lung air. A person at rest swaps **a small part**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói chung về thú lặn. Thật ra mỗi loài mỗi khác, và nhiều số đo lấy từ hải cẩu vì dễ gắn máy hơn.', 'We speak of divers in general. Species differ, and many figures come from seals, which are easier to fit with sensors.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: oxygen được cất ở đâu, và ai đang được ưu tiên dùng?', 'Ask: where is the oxygen stored, and who gets it first?') },
        keyPoints: [
          { svg: figMuscle, alt: q('Kho trong cơ.', 'A store in muscle.'), text: q('Máu và myoglobin trong cơ cất phần lớn oxygen.', 'Blood and muscle myoglobin hold most oxygen.') },
          { svg: figSlow, alt: q('Tim chậm lại.', 'A slower heart.'), text: q('Tim chậm, máu dồn cho não và tim.', 'The heart slows; blood goes to brain and heart.') },
          { svg: figLung, alt: q('Phổi xẹp.', 'Collapsed lungs.'), text: q('Phổi xẹp dưới sâu mà không hỏng.', 'Lungs collapse in the deep without harm.') }
        ],
        links: [
          { lesson: 'b11-circulation', note: q('Con đã biết hemoglobin chở oxygen và mạch máu co giãn được. Thú lặn dùng đúng hai thứ đó.', 'You know haemoglobin carries oxygen and vessels can narrow. Diving mammals use just these two things.') },
          { lesson: 'b11-breathing', note: q('Con đã biết CO₂ tăng làm ta thèm thở. Vì vậy thở dồn trước khi lặn rất nguy hiểm.', 'You know rising CO₂ makes us want to breathe. That is why fast breathing before a dive is so dangerous.') }
        ]
      },
      practice: {
        questions: [
          mc('b11wh-p1', 'find-error',
            q('Bạn khoe: “Trước khi lặn, thở thật nhanh, thật sâu nhiều lần là có thêm oxygen, lặn lâu hơn.” Nhầm ở đâu?', 'A friend boasts, “Take many fast, deep breaths before diving. You get extra oxygen and stay down longer.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Hồng cầu vốn đã gần đầy oxygen, thêm vào đâu nữa?', 'Red cells are nearly full already; where would extra go?')],
              [q('Phải thở bằng miệng', 'You must breathe by mouth'), q('Miệng hay mũi thì khí nào bị đuổi ra?', 'By mouth or nose, which gas is driven out?')],
              [q('Chỉ sai ở biển, vì nước biển mặn đẩy khí ra khỏi phổi, còn trong hồ bơi thì cách này rất an toàn', 'It is wrong at sea alone, as salt water drives air out of lungs, while in a pool this trick is quite safe'), q('Hồ bơi có làm người ta khỏi ngất không?', 'Does a pool stop people from fainting?')],
              [q('Thở dồn đuổi hết CO₂, mất tiếng chuông báo, ngất lúc nào không hay', 'Fast breathing drives off CO₂, the alarm goes silent, and you faint without warning'), q('Cảm giác thèm thở là do CO₂ tăng.', 'The urge to breathe comes from rising CO₂.'), true]
            ],
            q('Nhiều người bơi giỏi đã chết đuối vì mẹo này, ngay trong hồ bơi cạn.', 'Many good swimmers have drowned through this trick, even in shallow pools.'),
            { svg: figP1, alt: q('Người thở dồn dập.', 'Someone breathing fast.') }),
          mc('b11wh-p2', 'what-if',
            q('Cá nhà táng con mới sinh có ít myoglobin hơn mẹ rất nhiều. Khi mẹ xuống sâu săn mực thì con thế nào?', 'A newborn sperm whale has far less myoglobin than its mother. When she dives deep for squid, what does the calf do?'),
            [
              [q('Xuống trước dẫn đường', 'Goes first to lead the way'), q('Con vật ít kho oxygen có xuống lâu được không?', 'Can an animal with a small store stay down long?')],
              [q('Lặn sâu hơn mẹ', 'Dives deeper than she does'), q('Kho nhỏ thì chuyến lặn dài hay ngắn?', 'Small store: long dive or short?')],
              [q('Ở lại gần mặt nước, có con khác trông', 'Stays near the surface with others watching over it'), q('Nó chưa trữ đủ cho một chuyến dài.', 'It cannot yet store enough for a long trip.'), true],
              [q('Bám chặt vào lưng mẹ rồi thở nhờ qua lỗ thở của mẹ, vì hai mẹ con dùng chung một lá phổi', 'Clings to her back and breathes through her blowhole, since mother and calf share a single pair of lungs'), q('Con đã sinh ra rồi thì phổi của ai?', 'Once born, whose lungs does it use?')]
            ],
            q('Đàn cá nhà táng thay phiên nhau lặn để lúc nào cũng có con lớn ở trên canh đàn con.', 'Sperm whales take turns diving, so an adult is always above to guard the young.'),
            { svg: figP2, alt: q('Cá voi mẹ và con.', 'A mother whale and her calf.') }),
          mc('b11wh-p3', 'explain',
            q('Cá voi mắc cạn vẫn có không khí để thở. Vậy sao chỉ vài giờ hay vài ngày là nguy kịch?', 'A stranded whale has air to breathe. So why is it dying within hours or days?'),
            [
              [q('Không khí trên bờ quá loãng', 'Air on land is too thin'), q('Trên mặt biển nó thở loại khí nào?', 'What air does it breathe at sea?')],
              [q('Không còn nước nâng, thân nặng đè lên phổi, lại bị nóng', 'With no water to hold it up, its weight crushes the lungs, and it overheats'), q('Mỗi hơi thở phải nhấc cả tấn thịt.', 'Each breath must lift tonnes of flesh.'), true],
              [q('Nó nhớ biển', 'It misses the sea'), q('Có nguyên nhân nào đo được không?', 'Is there a cause we could measure?')],
              [q('Vì mang của nó bị khô, mà con cá nào cũng phải có nước chảy qua mang thì mới lấy được oxygen để sống', 'Because its gills dry out, and any fish needs water running over its gills to take in the oxygen it lives on'), q('Cá voi có mang không?', 'Does a whale have gills?')]
            ],
            q('Lớp mỡ dày giữ ấm rất giỏi trong biển lạnh. Lên bãi cát, nó thành chiếc áo bông giữa trưa.', 'Thick blubber is a fine coat in cold seas. On a beach it is a quilt at noon.'),
            { svg: figP3, alt: q('Cá voi nằm trên cát.', 'A whale lying on sand.') }),
          {
            id: 'b11wh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một con hải cẩu nặng 400 kg trữ 87 ml oxygen cho mỗi kg. Lúc lặn, nó dùng 1160 ml mỗi phút. Kho ấy đủ bao nhiêu phút?', 'A seal of 400 kg stores 87 ml of oxygen for each kg. Diving, it uses 1160 ml each minute. How many minutes will the store last?'),
            figure: { svg: figP4, alt: q('Con hải cẩu.', 'A seal.') },
            answer: 30, tolerance: 0, unit: q('phút', 'minutes'),
            commonErrors: [
              { value: 34800, feedback: q('Đó là tổng số ml oxygen. Chia tiếp cho mức dùng mỗi phút.', 'That is the total oxygen in ml. Now divide by the use each minute.') },
              { value: 3, feedback: q('Con chia lệch một hàng.', 'You are one place out in the division.') }
            ],
            wrongFeedback: q('Cả con hải cẩu trữ tổng cộng bao nhiêu ml?', 'How many ml does the whole seal store?'),
            hint: q('Tính 400 × 87, rồi chia 1160.', 'Work out 400 × 87, then divide by 1160.'),
            explain: q('Người chỉ trữ khoảng 20 ml mỗi kg, mà lúc bơi lại dùng nhanh hơn. Vì vậy ta thua xa.', 'People store about 20 ml per kg and burn it faster when swimming. No contest.')
          },
          {
            id: 'b11wh-p5', type: 'order', kind: 'predict',
            prompt: q('Một chuyến săn của cá nhà táng: xếp thứ tự.', 'One hunting trip of a sperm whale: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Thở nhiều hơi trên mặt nước, nạp đầy máu và cơ', 'Takes many breaths on top, filling blood and muscle') },
              { text: q('Chúi đầu xuống, tim chậm dần', 'Tips head-down and the heart slows') },
              { text: q('Bắt mực dưới đáy tối, xài kho để dành', 'Hunts squid in the dark, living off its store') },
              { text: q('Trồi lên, phụt hơi, nằm nghỉ', 'Comes up, blows, and rests') }
            ],
            wrongFeedback: q('Phải nạp trước rồi mới xài.', 'Fill up before you spend.'),
            hint: q('Nạp, chúi, săn, nghỉ.', 'Fill, tip, hunt, rest.'),
            explain: q('Cá voi mỏ khoằm Cuvier giữ kỉ lục đo được: 222 phút dưới nước.', 'Cuvier’s beaked whale holds the measured record: 222 minutes under water.')
          },
          mc('b11wh-p6', 'compute',
            q('Tim một con hải cẩu đập 120 lần mỗi phút lúc nghỉ trên mặt nước. Khi lặn, nhịp giảm đi 85%. Còn bao nhiêu lần mỗi phút?', 'A seal’s heart beats 120 times a minute at the surface. On a dive the rate falls by 85%. How many beats a minute are left?'),
            [
              [q('18 lần', '18 beats'), q('Còn lại 15%: 120 × 0,15.', '15% is left: 120 × 0.15.'), true],
              [q('102 lần', '102 beats'), q('Đó là phần đã giảm.', 'That is the part it lost.')],
              [q('35 lần', '35 beats'), q('Con lấy 120 trừ 85. Phần trăm không trừ như vậy.', 'You did 120 minus 85. Percentages do not work that way.')],
              [q('205 lần', '205 beats'), q('Con cộng. Nhịp giảm mà sao lại nhiều hơn?', 'You added. How can it rise if it fell?')]
            ],
            q('Hơn ba giây mới một nhịp. Vậy mà não hải cẩu vẫn đủ máu, vì các ngả khác đã khép bớt.', 'One beat every three seconds or more. Yet its brain gets enough blood, as other routes have narrowed.'),
            { svg: figP6, alt: q('Đường ghi nhịp tim.', 'A heartbeat trace.') })
        ]
      },
      apply: {
        intro: q('Trò thi nín thở, đêm cúp điện, và con cá heo trên bãi.', 'A breath-holding contest, a night with no power, and a dolphin on the beach.'),
        questions: [
          mc('b11wh-a1', 'real-world',
            q('Ở hồ bơi, nhóm bạn thi xem ai nín thở dưới nước lâu nhất, rồi rủ con vô. Con làm gì?', 'At the pool, friends are seeing who can hold their breath under water longest. They call you in. What do you do?'),
            [
              [q('Không chơi, rủ sang trò khác và nói cứu hộ biết', 'Say no, suggest another game and tell the lifeguard'), q('Người ngất dưới nước chìm xuống im re.', 'Someone who faints under water sinks in silence.'), true],
              [q('Chơi, nhưng nhờ một bạn đứng trên bờ bấm giờ, vì chỉ cần có người đếm giây thì sẽ không ai bị ngất', 'Join in, but have a friend time it from the side, as nobody can faint while someone is counting seconds'), q('Bạn bấm giờ có biết ai đang ngất không?', 'Can the timekeeper tell who has fainted?')],
              [q('Chơi, vì mình bơi giỏi', 'Join in, you swim well'), q('Bơi giỏi có thêm oxygen cho não không?', 'Does skill give the brain more oxygen?')],
              [q('Thở dồn rồi mới thi', 'Breathe fast first, then compete'), q('Việc đó tắt mất tín hiệu nào?', 'Which signal does that switch off?')]
            ],
            q('Thấy ai nằm im dưới nước: la lớn gọi cứu hộ, quăng phao, gọi 115. Đừng nhảy xuống nếu con chưa được học cứu.', 'If someone lies still under water, shout for the lifeguard, throw a float and call 115. Do not jump in unless trained.'),
            { svg: figA1, alt: q('Ba bạn trong hồ bơi.', 'Three children in a pool.') }),
          mc('b11wh-a2', 'connect',
            q('Cúp điện, nhà chỉ còn một bình ắc quy. Ba tắt tivi, tắt quạt, chỉ chừa cái đèn và tủ mát đựng thuốc của ông. Giống điều gì trong bài?', 'The power is out and one battery is left. Dad turns off the TV and fans, keeping one lamp and the small fridge for Grandpa’s medicine. What in the lesson is this like?'),
            [
              [q('Phổi bị ép dưới biển sâu', 'Lungs squeezed in the deep'), q('Bình ắc quy có bị bóp nhỏ lại không?', 'Is the battery being squeezed?')],
              [q('Thịt vịt trời đỏ sẫm', 'Dark red duck meat'), q('Ở đây nói chuyện cất thêm hay chia lại?', 'Is this about storing more or sharing out?')],
              [q('Phụt hơi lúc trồi lên', 'Blowing on reaching the top'), q('Có ai đang nạp thêm điện không?', 'Is anyone recharging?')],
              [q('Ngả nào chờ được thì khép bớt, phần quý để nuôi nơi không thể ngưng', 'Routes that can wait are narrowed, and the precious part feeds what must not stop'), q('Kho có hạn thì phải chọn chỗ dùng.', 'A limited store forces a choice.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tivi tắt cả ngày không sao. Cơ thiếu máu lâu thì mỏi và chua vì lactate.', 'The picture breaks at one point: a TV can stay off all day. Muscle without blood tires and builds up lactate.'),
            { svg: figA2, alt: q('Bình ắc quy.', 'A battery.') }),
          {
            id: 'b11wh-a3', type: 'open', kind: 'explain',
            prompt: q('Trên bãi biển có con cá heo mắc cạn còn thở. Mấy người đòi nắm đuôi kéo xuống nước, người khác tạt nước lên khắp đầu nó. Con nói gì?', 'A dolphin is stranded on the beach, still breathing. Some people want to drag it by the tail; others splash water all over its head. What do you say?'),
            figure: { svg: figA3, alt: q('Cá heo trên cát.', 'A dolphin on sand.') },
            points: [
              q('Ngăn kéo đuôi: xương dễ trật, và nó quẫy trúng là người bị thương.', 'Stop the tail pulling: joints may tear, and a thrash can hurt people.'),
              q('Chăm đúng cách: phủ khăn ướt, che nắng, chừa lỗ thở ra, giữ yên lặng.', 'Care for it: wet cloths, shade, blowhole kept clear, quiet.'),
              q('Gọi người biết làm: nhờ người lớn báo cứu hộ, biên phòng hay chi cục thuỷ sản.', 'Get experts: ask an adult to call lifeguards, border guards or the fisheries office.')
            ],
            model: q('Cô chú ơi đừng kéo đuôi, nó trật xương đó, mà nó quẫy là mình bị thương. Nó thở bằng cái lỗ trên đầu, nước vô là sặc. Mình lấy khăn ướt đắp lưng, che nắng, chừa cái lỗ ra. Cô chú gọi giùm cứu hộ với biên phòng đi, còn con kêu mọi người đứng xa cho nó đỡ sợ.', 'Please do not pull its tail; you may tear its joints, and a thrash could hurt you. It breathes through the hole on its head, so water there chokes it. Lay wet cloths on its back, shade it and keep the hole clear. Could you call the lifeguards and the border guards? I will ask people to step back so it is less scared.'),
            explain: q('Đẩy ngay ra biển có khi nó lại dạt vào. Người có chuyên môn xem nó bệnh hay chỉ lạc đường.', 'Pushed straight back, it may strand again. Experts check whether it is ill or just lost.')
          }
        ],
        mission: q('Ngồi yên, đếm mạch ở cổ tay trong 30 giây. Đắp khăn ướp lạnh lên trán và má, vẫn thở bình thường, rồi đếm lại. Đoán trước: nhịp có chậm đi không? Không nín thở, không úp mặt vào nước. Ai có bệnh tim thì bỏ qua.', 'Sit still and count your wrist pulse for 30 seconds. Lay a chilled cloth on your forehead and cheeks, breathe as usual, and count again. Guess first: is it slower? No breath-holding and no face in water. Skip this if you have a heart condition.')
      },
      review: {
        cards: [
          { id: 'b11wh-r1', front: q('Cá voi cất oxygen ở đâu?', 'Where do whales store oxygen?'), back: q('Trong máu và cơ.', 'In blood and muscle.') },
          { id: 'b11wh-r2', front: q('Myoglobin làm gì?', 'What does myoglobin do?'), back: q('Giữ oxygen trong cơ.', 'It holds oxygen in muscle.') },
          { id: 'b11wh-r3', front: q('Khi lặn, tim thế nào?', 'What does the heart do on a dive?'), back: q('Đập chậm hẳn.', 'It slows sharply.') },
          { id: 'b11wh-r4', front: q('Khi lặn, máu ưu tiên cho đâu?', 'Who gets blood first on a dive?'), back: q('Não và tim.', 'The brain and heart.') },
          { id: 'b11wh-r5', front: q('Vì sao không thở dồn trước khi lặn?', 'Why not breathe fast before a dive?'), back: q('Mất CO₂ báo động, dễ ngất.', 'The CO₂ alarm is lost and you may faint.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
