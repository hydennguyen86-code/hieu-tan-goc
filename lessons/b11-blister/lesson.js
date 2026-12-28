/* Lesson: b11-blister — Phồng rộp: lớp da rời nhau, dịch từ máu, vì sao đừng chọc (Sinh học 11, miễn dịch, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-blister/rub-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bae6fd', GY = '#cbd5e1', SK = '#fdba74', LS = '#fed7aa', DS = '#f97316', BR = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function layers() { return rect(56, 48, 96, 18, LS) + rect(56, 66, 96, 24, SK) + rect(56, 90, 96, 18, DS); }
  function bubble(c) { return rect(56, 78, 96, 28, SK) + '<path d="M72,77 Q104,22 136,77 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function shoe(c) { return '<path d="M62,40 H92 V64 Q112,74 138,78 Q150,82 150,100 H62 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(shoe('#fca5a5') + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figLayers = centred(layers(), 96);
  var figRub = centred(layers() + path('M64,30 H144 M74,21 L63,30 L74,39 M134,21 L145,30 L134,39', RD, 5), 96);
  var figFill = centred(bubble(LB) + path('M84,100 V88 M104,100 V88 M124,100 V88', BL, 5), 96);

  /* learning part 2 */
  var figCushion = centred(bubble(LB) + path('M104,14 V26 M97,20 L104,27 L111,20', RD, 4), 96);
  var figSeal = centred(bubble(LB) + '<circle cx="66" cy="46" r="5" fill="' + GN + '"/><circle cx="76" cy="30" r="5" fill="' + GN + '"/><circle cx="134" cy="32" r="5" fill="' + GN + '"/><circle cx="144" cy="50" r="5" fill="' + GN + '"/>', 96);
  var figNew = centred(rect(56, 78, 96, 28, SK) + rect(72, 62, 64, 16, '#fecdd3') + path('M104,54 V34 M95,43 L104,33 L113,43', GN, 5), 96);

  /* learning part 3 */
  var figPrevent = centred(shoe('#bfdbfe') + path('M108,40 L120,52 L144,24', GN, 7), 94);
  var figSick = centred(rect(56, 78, 96, 28, '#fca5a5') + '<path d="M72,77 Q104,22 136,77 Z" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + path('M62,68 L56,58 M146,68 L152,58', RD, 5), 96);

  /* questions */
  var figC1 = card('<path d="M76,58 Q58,42 76,18 Q94,42 76,58 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="3"/>' + ball(124, 38, 15, '#fde047') + path('M58,92 H150', SK, 16) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(56, 78, 96, 28, SK) + '<path d="M72,77 Q104,62 136,77 Z" fill="' + LS + '" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figP1 = card(bubble(LB) + path('M150,18 L124,48', '#64748b', 5) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(56, 30, 96, 18, LS) + rect(56, 82, 96, 24, SK) + sep(172) + ques(286, 84), 126);
  var figP3 = card(path('M66,106 L140,24', BR, 7) + '<path d="M130,16 L150,24 L142,48 L126,38 Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP4 = card('<ellipse cx="78" cy="82" rx="12" ry="20" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/><ellipse cx="106" cy="52" rx="12" ry="20" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/><ellipse cx="136" cy="82" rx="12" ry="20" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M104,20 Q136,62 136,80 Q134,106 104,106 Q74,106 72,80 Q72,62 104,20 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(56, 78, 96, 28, '#fca5a5') + '<path d="M72,77 Q104,42 136,77 Z" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(60, 44, 74, 50, '#ffffff', 1) + rect(74, 30, 74, 50, '#fef9c3', 1) + sep(172) + ques(286, 84), 126);
  var figA3 = card(path('M62,84 H132 M62,84 Q52,72 64,62 H140', '#64748b', 5) + ball(138, 74, 10, GY) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(bubble(LB), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-blister',
    version: 1,
    minutes: 45,
    summary: q('Cọ nhiều lần làm hai lớp da rời nhau, dịch trong thấm từ máu vào khe. Da ngoài còn nguyên là miếng băng tốt nhất, nên đừng chọc, hãy che và nghỉ cọ.', 'Repeated rubbing parts two skin layers, and clear fluid seeps in from the blood. Unbroken skin is the best dressing: do not pop it; cover it and stop the rubbing.'),
    terms: [q('phồng rộp', 'blister'), q('biểu bì', 'epidermis'), q('ma sát', 'friction'), q('nhiễm trùng', 'infection')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ra là vậy', verified: '2026-12-27', title: q('Phồng rộp chân: nước ở đâu ra?', 'Foot blisters: where does the water come from? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=VrC497YFNzM' },
      { kind: 'video', lang: 'en', source: 'Operation Ouch', verified: '2026-12-27', title: q('Bọng nước trên da là gì? (tiếng Anh)', 'What are blisters?'), url: 'https://www.youtube.com/watch?v=WtGJ9INpxow' }
    ],
    steps: {
      hook: {
        scenario: q('Mùng Một Tết, Lan mang đôi giày mới đi chúc họ hàng. Tới nhà bà Ngoại thì gót chân nóng rát. Cởi giày ra, trên gót nổi một cái bọng tròn, trong veo, lùng bùng nước. Giày thì khô ran.', 'On New Year’s Day Lan wears new shoes to visit relatives. By Grandma’s house one heel burns. Off comes the shoe, and there on the heel is a round, clear, wobbly bubble of water. The shoe is bone dry.'),
        prompt: q('Giày khô, vậy nước trong bọng ở đâu ra?', 'The shoe is dry, so where did the water come from?'),
        figure: { svg: figHook, alt: q('Đôi giày mới.', 'A new shoe.') },
        options: [
          { text: q('Mồ hôi bị dồn ngược vào dưới da', 'Sweat was forced back under the skin') },
          { text: q('Hơi nước trong không khí đọng lại', 'Moisture from the air collected there') },
          { text: q('Từ chính máu của Lan thấm ra', 'It seeped out of Lan’s own blood') }
        ],
        answer: 2,
        reveal: q('Giày cọ hoài làm lớp da ngoài trượt trên lớp trong, tới khi hai lớp rời nhau. Trong khe hở ấy, phần nước của máu thấm ra lấp đầy, còn hồng cầu ở lại trong mạch nên nước trong veo. Nó lót êm cho da mới mọc bên dưới.', 'The shoe kept rubbing until the outer skin slid over the inner and the two came apart. The watery part of blood seeped in to fill the gap, while red cells stayed in the vessels, so it is clear. It cushions the new skin below.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-blister/rub-lab',
        tasks: [
          { id: 'b11bl-t1', auto: true, text: q('Mở Dễ phồng hay không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Likely to blister. Get 4 cases right on the first guess.') },
          { id: 'b11bl-t2', auto: true, text: q('Mở Chăm chỗ phồng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Caring for it. Get 4 cases right on the first guess.') },
          { id: 'b11bl-t3', auto: false, text: q('Lấy đôi giày hay mang, sờ bên trong chỗ gót. Tìm mép cứng, chỗ sờn hay nếp gấp. Kể rồi đánh dấu.', 'Take the shoes you wear most and feel inside the heel. Look for stiff edges, worn spots or folds. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao da phồng', 'Why skin blisters'), items: [
              { svg: figLayers, alt: q('Ba lớp da.', 'Layers of skin.'), text: q('Da có **nhiều lớp** dính chặt nhau. Lớp **ngoài cùng** là tế bào chết, dai và khô.', 'Skin has **many layers** held tightly together. The **outermost** is dead cells, tough and dry.') },
              { svg: figRub, alt: q('Lớp ngoài bị kéo qua lại.', 'The outer layer pulled to and fro.'), text: q('Giày **kéo lớp ngoài** qua lại, trong khi lớp trong **đứng yên**. Lâu dần **chỗ nối bị rách**.', 'The shoe **drags the outer layer** to and fro while the inner **stays put**. In time **the joins tear**.') },
              { svg: figFill, alt: q('Dịch thấm vào khe.', 'Fluid seeping into the gap.'), text: q('Phần nước của **máu** thấm qua thành **mạch nhỏ**, lấp đầy **khe hở**.', 'The watery part of **blood** seeps through **tiny vessel** walls and fills the **gap**.') }
          ] },
          { type: 'check', question: mc('b11bl-c1', 'predict',
            q('Lan và Nam đi cùng quãng đường, giày như nhau. Vớ Lan khô, vớ Nam ẩm mồ hôi. Gót ai dễ phồng hơn?', 'Lan and Nam walk the same way in the same shoes. Lan’s socks are dry, Nam’s are damp with sweat. Whose heel blisters more easily?'),
            [
              [q('Lan, vì vải khô thì ráp', 'Lan, as dry cloth is rough'), q('Da ẩm với da khô, thứ nào dính vải hơn?', 'Which grips cloth more, damp skin or dry?')],
              [q('Nam, vì da ẩm bị vải níu mạnh hơn', 'Nam, as cloth grips damp skin harder'), q('Da ẩm còn mềm ra, dễ rách lớp trong.', 'Damp skin is softer too and tears inside.'), true],
              [q('Như nhau, vì giày giống nhau', 'The same, as the shoes match'), q('Ngoài giày ra, còn cái gì chạm vào da?', 'Besides the shoe, what touches the skin?')],
              [q('Ai đi nhanh về trước thì gót giày thương hơn, nên sẽ tha cho người đó', 'Whoever gets home first, for shoes are fond of winners and spare them'), q('Giày có biết thương ai không?', 'Can shoes be fond of anyone?')]
            ],
            q('Vì vậy người chạy đường dài mang vớ mau khô và đổi vớ dọc đường.', 'So long-distance runners wear quick-drying socks and change them on the way.'),
            { svg: figC1, alt: q('Giọt mồ hôi và nắng khô.', 'A sweat drop and dry sunshine.') }) },
          { type: 'chain', title: q('Bọng nước làm gì', 'What a blister does'), items: [
              { svg: figCushion, alt: q('Bọng nước lót êm.', 'The bubble as a cushion.'), text: q('Lớp dịch như **miếng đệm nước**, đỡ lực ép lên phần da non bên dưới.', 'The fluid is a **water cushion**, taking pressure off the tender skin below.') },
              { svg: figSeal, alt: q('Vi khuẩn ở ngoài.', 'Germs kept outside.'), text: q('Da ngoài còn **kín** thì **vi khuẩn** không vào được. Đó là hàng rào **miễn dịch** đầu tiên.', 'While the outer skin is **sealed**, **germs** stay out. It is the first **immune** barrier.') },
              { svg: figNew, alt: q('Da mới mọc lên.', 'New skin growing.'), text: q('Bên dưới, tế bào **phân chia** tạo **da mới**. Xong việc, lớp cũ **khô và bong**.', 'Below, cells **divide** to make **new skin**. When it is ready, the old layer **dries and peels**.') }
          ] },
          { type: 'check', question: mc('b11bl-c2', 'explain',
            q('Năm hôm sau, chỗ phồng xẹp hẳn. Không ai chọc, da ngoài vẫn kín. Nước bên trong đi đâu?', 'Five days later the bump is flat. Nobody pricked it and the skin is unbroken. Where did the fluid go?'),
            [
              [q('Bay hơi hết qua lỗ thủng', 'It dried out through a hole'), q('Đề nói lớp da ngoài ra sao?', 'What does the question say about the skin?')],
              [q('Đông lại thành xương gót', 'It set into heel bone'), q('Xương có mọc ngay dưới da ngoài không?', 'Does bone form just under the outer skin?')],
              [q('Cơ thể hút trở lại dần dần', 'The body slowly took it back'), q('Dịch trở về mạch máu và mạch bạch huyết.', 'It returned to blood and lymph vessels.'), true],
              [q('Nó nhớ nhà nên đêm khuya rón rén mở cửa đi về, sợ con thức nên không chào', 'It was homesick and tiptoed off at night, too shy to wake you and say goodbye'), q('Nước có biết nhớ nhà không?', 'Can water be homesick?')]
            ],
            q('Cơ thể vẫn làm vậy với chỗ sưng do va đập, chỉ cần chờ.', 'The body does the same with swelling after a knock. It just needs time.'),
            { svg: figC2, alt: q('Chỗ phồng đã xẹp.', 'A bump gone flat.') }) },
          { type: 'chain', title: q('Phòng và chăm', 'Prevent and care'), items: [
              { svg: figPrevent, alt: q('Giày vừa chân.', 'Shoes that fit.'), text: q('Mang **giày vừa**, **vớ khô**. Thấy **nóng rát** thì dừng, dán băng ngay.', 'Wear **shoes that fit** and **dry socks**. If a spot feels **hot and sore**, stop and tape it.') },
              { svg: figSick, alt: q('Đỏ, có mủ.', 'Red, with pus.'), text: q('**Đỏ lan, nóng, mủ, sốt** là dấu hiệu **nhiễm trùng**: phải đi **khám**.', '**Spreading redness, heat, pus, fever** are signs of **infection**: see a **doctor**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ ba lớp cho dễ thấy. Khe hở thật nằm ngay trong lớp biểu bì, mỏng hơn hình nhiều.', 'We draw three clear layers. The real gap lies inside the epidermis and is far thinner than shown.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chỗ này còn bị cọ không, và da ngoài còn kín không?', 'Ask: is it still being rubbed, and is the outer skin still sealed?') },
        keyPoints: [
          { svg: figRub, alt: q('Cọ nhiều lần làm lớp da rời nhau.', 'Repeated rubbing parts the layers.'), text: q('Da ẩm càng dễ bị.', 'Damp skin suffers more.') },
          { svg: figFill, alt: q('Nước trong bọng là từ máu.', 'The water comes from blood.'), text: q('Không phải mồ hôi.', 'It is not sweat.') },
          { svg: figSeal, alt: q('Để nguyên da ngoài, che lại.', 'Leave the outer skin, cover it.'), text: q('Có mủ, sốt thì đi khám.', 'Pus or fever: see a doctor.') }
        ],
        links: [
          { lesson: 'b11-immunity', note: q('Con đã biết da là hàng rào đầu tiên của cơ thể. Bọng nước còn kín thì hàng rào ấy vẫn còn.', 'You know skin is the body’s first barrier. While a blister stays sealed, the barrier still stands.') }
        ]
      },
      practice: {
        questions: [
          mc('b11bl-p1', 'find-error',
            q('Bạn nói: “Phồng thì phải chọc cho hết nước, vậy mới mau lành.” Nhầm ở đâu?', 'A friend says, “You must prick a blister and drain it; that heals it faster.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Chọc xong thì cái gì có thể chui vào?', 'Once pricked, what can get in?')],
              [q('Phải chọc hai lỗ mới đúng', 'It should say two holes'), q('Thêm lỗ thì vi khuẩn dễ hay khó vào?', 'Do more holes make it harder for germs?')],
              [q('Phải nói là hát ru cho cái bọng ngủ, nó ngủ say thì tự biến thành da', 'It should say sing it to sleep, and it dreams itself into skin'), q('Bọng nước có tai không?', 'Has a blister got ears?')],
              [q('Lớp da còn nguyên chính là miếng băng sạch nhất', 'The unbroken skin is the cleanest dressing there is'), q('Chọc thủng là mở cửa cho vi khuẩn.', 'A hole opens the door to germs.'), true]
            ],
            q('Bọng quá to, quá căng, đi không nổi thì để nhân viên y tế xử lí.', 'If it is huge, tight and you cannot walk, let a health worker deal with it.'),
            { svg: figP1, alt: q('Cây kim và bọng nước.', 'A needle and a blister.') }),
          mc('b11bl-p2', 'what-if',
            q('Giả sử các lớp da chỉ dính nhau rất lỏng. Một cái ôm mạnh sẽ gây ra chuyện gì?', 'Suppose the skin’s layers were held together very loosely. What would a big hug do?'),
            [
              [q('Da sẽ dẻo dai hơn', 'Skin would be tougher'), q('Dính lỏng thì chịu cọ tốt hơn hay kém hơn?', 'Does loose holding resist rubbing better?')],
              [q('Không có gì khác', 'Nothing special'), q('Cái gì giữ lớp ngoài khỏi trượt đi?', 'What keeps the outer layer from sliding?')],
              [q('Chỗ bị cọ sẽ phồng lên', 'The rubbed places would blister'), q('Chạm nhẹ cũng đủ làm các lớp rời nhau.', 'Even a light rub would part the layers.'), true],
              [q('Da tuột ra như áo khoác, treo lên móc, tối về mặc lại cho ấm', 'Skin would slip off like a coat to hang on a hook and wear again at night'), q('Có ai cởi da ra được không?', 'Can anyone take off their skin?')]
            ],
            q('Có thật một bệnh di truyền hiếm như vậy. Các bạn ấy cần được chạm rất nhẹ, và cần bạn bè.', 'A rare inherited illness is really like this. Those children need a very gentle touch, and friends.'),
            { svg: figP2, alt: q('Hai lớp da rời nhau.', 'Two layers of skin apart.') }),
          mc('b11bl-p3', 'explain',
            q('Lần đầu chèo thuyền, tay Lan phồng ngay. Bác lái đò chèo mỗi ngày mà tay không sao. Vì sao?', 'Lan’s hands blister on the first day of rowing. The ferry rower does it daily with no trouble. Why?'),
            [
              [q('Bác ấy không có dây thần kinh', 'The rower has no nerves'), q('Không đau với không phồng có giống nhau không?', 'Is no pain the same as no blister?')],
              [q('Da tay bác dày và chai lên sau nhiều lần cọ nhẹ', 'Many light rubs have thickened that skin'), q('Cọ từ từ thì da kịp đắp thêm lớp.', 'With gradual rubbing, skin has time to add layers.'), true],
              [q('Mái chèo của bác nhẹ hơn', 'That oar is lighter'), q('Nếu đổi mái chèo thì tay Lan có hết phồng không?', 'Would swapping oars save Lan’s hands?')],
              [q('Bác ấy lớn tuổi nên máu ít', 'Older people have little blood'), q('Người lớn tuổi có hết máu không?', 'Do older people run out of blood?')]
            ],
            q('Muốn tập môn mới thì tăng từng chút, cho da có thời gian.', 'When starting a new sport, build up slowly and give your skin time.'),
            { svg: figP3, alt: q('Mái chèo.', 'An oar.') }),
          {
            id: 'b11bl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nam đi bộ 3 km, mỗi bước 0,6 m. Chân trái chỉ bước một nửa số bước. Gót trái bị giày cọ mấy lần?', 'Nam walks 3 km with steps of 0.6 m. The left foot takes just half the steps. How many times does the shoe rub the left heel?'),
            figure: { svg: figP4, alt: q('Dấu chân.', 'Footprints.') },
            answer: 2500, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 5000, feedback: q('Đó là số bước của cả hai chân. Đề hỏi mấy chân?', 'That is steps for both feet. How many feet does the question ask about?') },
              { value: 2.5, feedback: q('Con đã đổi kilômét ra mét chưa?', 'Did you change kilometres to metres?') }
            ],
            wrongFeedback: q('Đổi quãng đường ra mét trước.', 'Change the distance to metres first.'),
            hint: q('Tìm tổng số bước rồi chia đôi.', 'Find the total steps, then halve.'),
            explain: q('Mỗi lần cọ chỉ nhẹ thôi, nhưng ngần ấy lần thì da chịu không nổi.', 'Each rub is light, but skin cannot take that many.')
          },
          {
            id: 'b11bl-p5', type: 'order', kind: 'predict',
            prompt: q('Một chỗ phồng từ đầu tới cuối: xếp thứ tự.', 'A blister from start to finish: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Giày cọ đi cọ lại vào gót', 'The shoe rubs the heel again and again') },
              { text: q('Hai lớp da rời nhau, hở ra một khe', 'Two layers of skin part, leaving a gap') },
              { text: q('Dịch trong thấm vào đầy khe', 'Clear fluid seeps in and fills it') },
              { text: q('Da mới mọc xong, lớp cũ bong ra', 'New skin is ready and the old layer peels') }
            ],
            wrongFeedback: q('Phải có khe hở rồi mới có chỗ cho nước.', 'There must be a gap before fluid can fill it.'),
            hint: q('Cọ, hở, đầy, bong.', 'Rub, part, fill, peel.'),
            explain: q('Dừng ngay từ lúc thấy nóng rát thì những bước sau không xảy ra.', 'Stop when it first feels hot and sore, and the later steps never happen.')
          },
          mc('b11bl-p6', 'compute',
            q('Một bọng chứa 1,5 mL dịch. Mỗi ngày cơ thể hút lại 0,3 mL. Mấy ngày thì hết?', 'A blister holds 1.5 mL of fluid. The body takes back 0.3 mL a day. How many days until it is empty?'),
            [
              [q('5 ngày', '5 days'), q('Đếm coi có bao nhiêu phần nhỏ trong cả bọng.', 'Count how many small shares fit in the whole.'), true],
              [q('1,2 ngày', '1.2 days'), q('Con trừ hai số. Đơn vị có ra ngày không?', 'You subtracted. Does that give days?')],
              [q('1,8 ngày', '1.8 days'), q('Con cộng hai số. Vậy bọng đầy thêm hay vơi đi?', 'You added. Is it filling or emptying?')],
              [q('0,45 ngày', '0.45 days'), q('Chưa tới nửa ngày. Hút mỗi ngày một chút có kịp không?', 'Under half a day. Could small daily shares do that?')]
            ],
            q('Đây là số ví dụ. Bọng thật lành nhanh hay chậm tuỳ kích thước và có được nghỉ cọ hay không.', 'These are example numbers. Real healing depends on size and on resting it from rubbing.'),
            { svg: figP6, alt: q('Một giọt dịch.', 'A drop of fluid.') })
        ]
      },
      apply: {
        intro: q('Gót chân đỏ và nóng, hai tờ giấy dán hồ, và cây kim băng.', 'A hot red heel, two glued sheets, and a safety pin.'),
        questions: [
          mc('b11bl-a1', 'real-world',
            q('Chỗ phồng ở gót bạn con hôm nay đỏ lan rộng, nóng, chảy mủ vàng, người hâm hấp sốt. Bạn tính im luôn. Con làm gì?', 'Your friend’s heel blister is now red and spreading, hot, oozing yellow pus, and they feel feverish. They plan to keep quiet. What do you do?'),
            [
              [q('Cùng bạn báo người lớn để đi khám ngay hôm nay', 'Go with them to tell an adult and see a doctor today'), q('Đó là dấu hiệu nhiễm trùng, đừng để qua đêm.', 'Those are signs of infection; do not leave it overnight.'), true],
              [q('Bóp cho ra hết mủ', 'Squeeze out all the pus'), q('Bóp mạnh thì vi khuẩn bị đẩy đi đâu?', 'Where does squeezing push the germs?')],
              [q('Lấy thuốc kháng sinh cũ cho bạn uống', 'Give them old antibiotics'), q('Ai biết thuốc đó hợp với bạn không?', 'Who knows if that medicine suits them?')],
              [q('Vẽ mặt cười lên gót cho cái chân vui, chân vui thì vi khuẩn xấu hổ bỏ đi', 'Draw a smiley on the heel; a happy foot shames the germs into leaving'), q('Vi khuẩn có biết xấu hổ không?', 'Can germs feel shame?')]
            ],
            q('Bạn bị tiểu đường mà chân phồng thì phải báo ngay, dù chưa thấy đỏ.', 'Anyone with diabetes should report a foot blister straight away, even before it reddens.'),
            { svg: figA1, alt: q('Chỗ phồng bị nhiễm trùng.', 'An infected blister.') }),
          mc('b11bl-a2', 'connect',
            q('Nam dán hai tờ giấy bằng hồ, rồi miết tờ trên qua lại mãi. Một lúc sau hai tờ rời ra, ở giữa hở. Giống điều gì trong bài?', 'Nam glues two sheets of paper, then keeps pushing the top one to and fro. After a while they part, with a gap between. What in the lesson is this like?'),
            [
              [q('Da mới mọc lên thay', 'New skin growing in'), q('Giấy có tự mọc thêm không?', 'Does paper grow?')],
              [q('Vớ khô giúp bớt cọ', 'Dry socks easing the rub'), q('Ở đây có gì làm bớt cọ không?', 'Is anything easing the rub here?')],
              [q('Da còn nguyên chắn vi khuẩn', 'Whole skin blocking germs'), q('Có con vi khuẩn nào bị chắn không?', 'Is any germ being kept out?')],
              [q('Xô qua đẩy lại nhiều lần thì chỗ dính bị đứt', 'Shoved about enough, the bond gives way'), q('Mỗi lần một chút, cộng lại thì rời.', 'A little each time adds up until they part.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: khe giấy cứ hở hoài, còn da thì đổ đầy dịch rồi tự lành.', 'The picture breaks at one point: the paper gap stays, while skin fills with fluid and heals itself.'),
            { svg: figA2, alt: q('Hai tờ giấy.', 'Two sheets of paper.') }),
          {
            id: 'b11bl-a3', type: 'open', kind: 'explain',
            prompt: q('Sắp đá banh, gót con phồng. Bạn đưa cây kim băng: “Chọc lẹ đi rồi ra sân!” Con nói gì?', 'Just before a match your heel has a blister. A friend offers a safety pin: “Pop it quick and play!” What do you say?'),
            figure: { svg: figA3, alt: q('Cây kim băng.', 'A safety pin.') },
            points: [
              q('Không chọc: kim dơ, da kín đang che vi khuẩn.', 'Do not pop it: the pin is dirty and whole skin keeps germs out.'),
              q('Che băng, đổi giày hoặc nghỉ trận này.', 'Cover it, change shoes or sit this match out.'),
              q('Đau nhiều thì báo thầy cô, ba mẹ.', 'If it hurts a lot, tell a teacher or parent.')
            ],
            model: q('Con nói: “Cảm ơn bạn, mà mình không chọc đâu.” Kim trong cặp đầy vi khuẩn, da còn nguyên thì đang che giùm mình. Mình dán băng, coi có đôi giày nào khác không. Còn đau thì trận này mình làm trọng tài, tuần sau đá bù.', 'I say, “Thanks, but I will not pop it.” A pin from a bag is full of germs, and the whole skin is guarding me. I will put on a plaster and look for other shoes. If it still hurts, I will referee today and play next week.'),
            explain: q('Nghỉ một trận còn hơn nhiễm trùng rồi nghỉ cả tháng.', 'Better to miss one match than a whole month with an infection.')
          }
        ],
        mission: q('Dán hai mảnh giấy bằng hồ khô, thêm hai mảnh nữa y vậy. Một cặp để yên, cặp kia miết qua lại năm chục lần. Đoán trước cặp nào dễ tách hơn, rồi gỡ thử.', 'Glue two bits of paper with a glue stick, and two more the same way. Leave one pair alone and push the other to and fro fifty times. Guess first which comes apart more easily, then peel them.')
      },
      review: {
        cards: [
          { id: 'b11bl-r1', front: q('Vì sao da phồng lên?', 'Why does skin blister?'), back: q('Cọ nhiều làm hai lớp da rời nhau.', 'Rubbing parts two layers of skin.') },
          { id: 'b11bl-r2', front: q('Nước trong bọng từ đâu?', 'Where is the water from?'), back: q('Phần nước của máu thấm ra.', 'The watery part of blood.') },
          { id: 'b11bl-r3', front: q('Vì sao đừng chọc?', 'Why not pop it?'), back: q('Da còn kín chắn vi khuẩn.', 'Unbroken skin keeps germs out.') },
          { id: 'b11bl-r4', front: q('Chăm chỗ phồng thế nào?', 'How do you care for it?'), back: q('Rửa nhẹ, che băng, nghỉ cọ.', 'Wash gently, cover, stop the rubbing.') },
          { id: 'b11bl-r5', front: q('Khi nào đi khám?', 'When to see a doctor?'), back: q('Đỏ lan, nóng, mủ hay sốt.', 'Spreading redness, heat, pus or fever.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
