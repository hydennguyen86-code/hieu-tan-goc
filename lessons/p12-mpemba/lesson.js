/* Lesson: p12-mpemba — Hiệu ứng Mpemba: bay hơi, chậm đông, thí nghiệm công bằng (Vật lí 12, nhiệt chuyển thể, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-mpemba/fair-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bfdbfe', GY = '#cbd5e1', DG = '#64748b', PK = '#fecaca', SK = '#fed7aa', YL = '#facc15';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function cup(x, y, c) { return '<path d="M' + (x - 17) + ',' + y + ' H' + (x + 17) + ' L' + (x + 13) + ',' + (y + 44) + ' H' + (x - 13) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function steam(x, y) { return path('M' + x + ',' + y + ' Q' + (x - 8) + ',' + (y - 8) + ' ' + x + ',' + (y - 16) + ' Q' + (x + 8) + ',' + (y - 24) + ' ' + x + ',' + (y - 32), '#94a3b8', 4); }
  function therm(x, y, h) { return rect(x - 4, y, 8, h, '#ffffff', 4) + ball(x, y + h + 3, 6, RD); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cup(80, 56, PK) + steam(80, 48) + cup(128, 56, LB) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figPath = centred(path('M60,24 V106 H150', INK, 4) + path('M64,28 Q80,82 146,96', RD, 5) + path('M64,70 Q96,92 146,100', BL, 5), 95);
  var figLess = centred(cup(76, 60, PK) + steam(70, 50) + steam(84, 50) + path('M100,82 H116 M109,75 L117,82 L109,89', INK, 4) + '<path d="M121,60 H155 L151,104 H125 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/><path d="M124,76 H152 L150,102 H126 Z" fill="' + PK + '"/>', 93);
  var figFrost = centred(cup(104, 34, PK) + rect(56, 94, 96, 12, GY, 1) + '<path d="M58,86 H82 V94 H58 Z M126,86 H150 V94 H126 Z" fill="#ffffff" stroke="' + BL + '" stroke-width="3"/>', 96);

  /* learning part 2 */
  var figSuper = centred(cup(76, 50, LB) + cup(132, 50, '#ffffff') + path('M132,62 V84 M122,67 L142,79 M142,67 L122,79', BL, 4), 96);
  var figPlace = centred('<path d="M72,30 H136 L130,106 H78 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="4"/>' + therm(92, 14, 30) + therm(116, 14, 66), 96);
  var figDebate = centred(rect(58, 28, 42, 30, '#ffffff', 8) + rect(108, 28, 42, 30, '#ffffff', 8) + path('M68,43 L76,50 L90,36', GN, 5) + path('M121,36 L137,50 M137,36 L121,50', RD, 5) + ball(80, 80, 9, SK) + ball(128, 80, 9, SK) + path('M64,106 Q66,92 80,92 Q94,92 96,106 M112,106 Q114,92 128,92 Q142,92 144,106', INK, 4), 96);

  /* learning part 3 */
  var figFair = centred(cup(80, 34, PK) + cup(128, 34, LB) + path('M58,88 H150 M58,98 H150', GN, 5), 96);
  var figLog = centred(rect(68, 20, 72, 88, '#ffffff', 3) + path('M78,38 L84,44 L94,32 M78,60 L84,66 L94,54 M80,80 L92,92 M92,80 L80,92', BL, 4) + path('M102,40 H130 M102,62 H130 M102,86 H130', DG, 4), 96);

  /* questions */
  var figC1 = card(cup(104, 48, PK) + rect(80, 36, 48, 11, DG, 3) + sep(172) + ques(286, 84), 126);
  var figC2 = card(cup(76, 44, PK) + cup(76 + 54, 44, PK) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(62, 32, 42, 68, '#ffffff', 2) + rect(104, 32, 42, 68, '#ffffff', 2) + path('M70,48 H96 M70,62 H96 M70,76 H90 M112,48 H138 M112,62 H138 M112,76 H132', DG, 4) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(60, 18, 90, 90, '#ffffff', 6) + ball(84, 38, 11, GY) + path('M78,38 H90 M84,32 V44', INK, 3) + '<path d="M66,62 H92 L89,98 H69 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/><path d="M118,62 H144 L141,98 H121 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(104, 48, 24, SK) + rect(76, 40, 56, 14, INK, 2) + path('M66,106 Q70,82 104,82 Q138,82 142,106', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP4 = card(cup(94, 50, PK) + therm(130, 34, 56) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(72, 20, 64, 88, '#ffffff', 3) + path('M82,38 H126 M82,54 H126 M82,70 H126 M82,86 H112', DG, 4) + sep(172) + ques(286, 84), 126);
  var figA1 = card('<path d="M58,50 H100 Q104,84 92,98 H66 Q54,84 58,50 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + path('M100,58 L116,44', INK, 5) + '<path d="M120,60 H150 L147,104 H123 Z" fill="#ffffff" stroke="' + BL + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M64,56 H132 Q130,98 98,102 Q66,98 64,56 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/><path d="M84,46 Q96,18 122,24 Q118,48 84,46 Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(78, 18, 52, 90, '#1e293b', 8) + rect(85, 28, 38, 66, LB, 2) + '<path d="M97,48 L115,61 L97,74 Z" fill="#ffffff"/>' + sep(172) + ques(286, 84), 126);
  var figSummary = centred(cup(80, 34, PK) + cup(128, 34, LB) + path('M58,88 H150 M58,98 H150', GN, 5), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-mpemba',
    version: 1,
    minutes: 45,
    summary: q('Có lúc nước nóng đông trước nước lạnh, có lúc không. Bay hơi, tuyết dưới đáy, lúc kết tinh đều ảnh hưởng. Muốn biết thì so sánh công bằng và đo nhiều lần.', 'Hot water sometimes freezes before cold, sometimes not. Evaporation, frost and when crystals start all matter. To find out, test fairly and often.'),
    terms: [q('hiệu ứng Mpemba', 'Mpemba effect'), q('chậm đông', 'supercooling'), q('biến kiểm soát', 'controlled variable'), q('lặp lại', 'replication')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'ScienceLore VI', verified: '2026-12-27', title: q('Tại sao nước nóng đông nhanh hơn nước lạnh?', 'Why might hot water freeze faster? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=ICOLlt3Dw0g' },
      { kind: 'video', lang: 'en', source: 'Sciencium', verified: '2026-12-27', title: q('Nước nóng có đông nhanh hơn không? (tiếng Anh)', 'Does hot water freeze faster than cold water?'), url: 'https://www.youtube.com/watch?v=SkH2iX0rx8U' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1963, ở Tanzania, cậu học trò Mpemba làm kem. Các bạn chờ sữa nguội, còn cậu bỏ luôn sữa nóng vào ngăn đá. Kem của cậu đông trước! Cậu kể lại, ai cũng cười, bảo không thể nào.', 'In 1963, in Tanzania, a schoolboy named Mpemba made ice cream. Others let their milk cool; he put his in the freezer hot. His set first! When he told people, they laughed and said it was impossible.'),
        prompt: q('Làm sao biết Mpemba nói đúng hay sai?', 'How could we find out if Mpemba was right?'),
        figure: { svg: figHook, alt: q('Ly sữa nóng và ly sữa nguội.', 'A hot cup and a cool cup.') },
        options: [
          { text: q('Hỏi người lớn tuổi nhất trường', 'Ask the oldest person at school') },
          { text: q('Cho cả lớp giơ tay bỏ phiếu', 'Have the class vote by raising hands') },
          { text: q('Đem hai ly ra thử, thử thật nhiều lần', 'Test two cups, again and again') }
        ],
        answer: 2,
        reveal: q('Mpemba không bỏ cuộc. Về sau cậu cùng một nhà vật lí đo đi đo lại và in thành bài báo. Từ đó nhiều nhóm làm lại: có nhóm thấy, có nhóm không. Năm 2016, một nhóm chỉ ra: đặt nhiệt kế lệch chừng một centimét là kết quả đổi. Tới nay vẫn chưa ngã ngũ.', 'Mpemba did not give up. Later he and a physicist measured it over and over and published a paper. Many teams have since tried: some see it, some do not. In 2016 one team showed that moving the thermometer about a centimetre changes the result. It is still not settled.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-mpemba/fair-lab',
        tasks: [
          { id: 'p12mp-t1', auto: true, text: q('Mở Nguội nhanh hay chậm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fast or slow to cool. Get 4 cases right on the first guess.') },
          { id: 'p12mp-t2', auto: true, text: q('Mở So sánh cho công bằng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open A fair test. Get 4 cases right on the first guess.') },
          { id: 'p12mp-t3', auto: false, text: q('Nghĩ một chuyện con hay nghe nói mà chưa ai trong nhà thử. Viết ra cách thử công bằng rồi đánh dấu.', 'Think of something people say that nobody at home has tested. Write down a fair way to test it, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ly nóng có thể gỡ lại nhờ đâu', 'How the hot cup might catch up'), items: [
              { svg: figPath, alt: q('Hai đường nguội dần.', 'Two cooling curves.'), text: q('Bình thường ly nóng **phải đi qua** nhiệt độ của ly lạnh, nên đáng lẽ **về sau**.', 'Normally the hot cup **must pass through** the cold cup’s temperature, so it should **come second**.') },
              { svg: figLess, alt: q('Nước bay hơi, còn ít hơn.', 'Water evaporates, less remains.'), text: q('Nước nóng **bay hơi mạnh**: mang nhiệt đi, và **lượng nước còn lại ít hơn**.', 'Hot water **evaporates strongly**: heat leaves, and **less water remains**.') },
              { svg: figFrost, alt: q('Tuyết dưới đáy ly tan.', 'Frost melts under the cup.'), text: q('Đáy ly nóng làm **tan lớp tuyết** bên dưới. Ly chạm **mặt lạnh** sát hơn, nhiệt thoát nhanh.', 'The hot base **melts the frost** beneath. The cup sits closer to the **cold plate** and heat escapes fast.') }
          ] },
          { type: 'check', question: mc('p12mp-c1', 'predict',
            q('Ly nước nóng được đậy nắp thật kín rồi mới bỏ vào ngăn đá. So với để hở, nó mất đi lợi thế nào?', 'The hot cup gets a tight lid before going into the freezer. Compared with an open cup, which advantage does it lose?'),
            [
              [q('Nước hết chỗ để thở', 'The water cannot breathe'), q('Nước có phổi không?', 'Has water got lungs?')],
              [q('Nước không vơi bớt được nữa', 'The water can no longer dwindle'), q('Còn nguyên chừng ấy nước thì phải làm lạnh nhiều hơn.', 'With all of it still there, more must be cooled.'), true],
              [q('Ly nặng hơn nên nóng hơn', 'A heavier cup is hotter'), q('Cái nắp có làm nước nóng thêm không?', 'Does a lid warm the water?')],
              [q('Nó không còn nhìn thấy đường để chạy đua với ly lạnh, nên ngồi chờ cho đỡ mỏi chân', 'It cannot see the track to race the cold cup, so it sits and rests its feet'), q('Ly nước có chân không?', 'Has a cup got feet?')]
            ],
            q('Làm thử cả hai kiểu, có nắp và không nắp, là biết bay hơi góp bao nhiêu phần.', 'Try it with and without a lid, and you learn how much evaporation matters.'),
            { svg: figC1, alt: q('Ly đậy nắp.', 'A cup with a lid.') }) },
          { type: 'chain', title: q('Vì sao khó kết luận', 'Why it is hard to settle'), items: [
              { svg: figSuper, alt: q('Một ly còn lỏng, một ly có đá.', 'One still liquid, one icy.'), text: q('Nước có khi xuống **dưới 0 °C mà vẫn lỏng**, gọi là **chậm đông**. Phải có **mầm đá** thì mới đông.', 'Water may fall **below 0 °C yet stay liquid**: **supercooling**. It needs a **seed of ice** to freeze.') },
              { svg: figPlace, alt: q('Hai nhiệt kế khác độ sâu.', 'Thermometers at two depths.'), text: q('Trong ly, chỗ trên chỗ dưới **không đều nhiệt**. Đặt **nhiệt kế lệch** một chút là số khác liền.', 'Top and bottom of a cup **differ in temperature**. Shift the **thermometer** slightly and the number changes.') },
              { svg: figDebate, alt: q('Hai nhà khoa học bất đồng.', 'Two scientists disagree.'), text: q('Ngay chữ “**đông**” cũng chưa thống nhất: lúc **chạm 0 °C**, hay lúc **có tinh thể**?', 'Even “**frozen**” is not agreed: **reaching 0 °C**, or the **first crystal**?') }
          ] },
          { type: 'check', question: mc('p12mp-c2', 'explain',
            q('Nam bỏ hai ly giống hệt nhau vào ngăn đá, cùng độ ấm, cùng chỗ. Ly này đông trước ly kia nửa tiếng. Vì sao?', 'Nam freezes two identical cups, equally warm, in the same place. One sets half an hour before the other. Why?'),
            [
              [q('Ly đông sau làm bằng nước giả', 'The late one held fake water'), q('Hai ly rót từ một bình mà?', 'Both came from one jug, right?')],
              [q('Tủ lạnh ghét ly đó', 'The freezer disliked it'), q('Tủ lạnh có biết ghét không?', 'Can a freezer dislike?')],
              [q('Lúc tinh thể đầu tiên xuất hiện là hên xui', 'When the first crystal appears is down to chance'), q('Chỉ cần một hạt bụi là đủ mồi cho đá.', 'One speck of dust is enough to start the ice.'), true],
              [q('Ly thứ hai mải kể chuyện cổ tích cho mấy viên đá nghe nên quên mất giờ đông', 'The second got so caught up telling fairy tales to the ice cubes that it forgot to freeze'), q('Nước có kể chuyện được không?', 'Can water tell stories?')]
            ],
            q('Đã hên xui thì đo một lần chẳng nói lên gì. Phải đo nhiều lần.', 'If chance plays a part, one run says little. You need many.'),
            { svg: figC2, alt: q('Hai ly giống nhau.', 'Two cups alike.') }) },
          { type: 'chain', title: q('Thử cho công bằng', 'Test it fairly'), items: [
              { svg: figFair, alt: q('Hai ly giống nhau.', 'Two matching cups.'), text: q('**Chỉ đổi một điều**: nhiệt độ lúc đầu. Ly, lượng nước, chỗ đặt đều **giữ nguyên**.', '**Change one thing**: the starting temperature. Cup, amount and place all **stay the same**.') },
              { svg: figLog, alt: q('Bảng ghi đủ mọi lần.', 'A log of every run.'), text: q('**Lặp lại nhiều lần**, ghi **mọi kết quả**, kể cả lần **trái ý mình**.', '**Repeat many times** and write down **every result**, even those you **do not like**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi hai ly chỉ khác nhiệt độ. Tủ lạnh thật lúc chạy lúc nghỉ, nên hai ly khó mà giống hẳn.', 'We pretend the cups differ just in temperature. Real freezers switch on and off, so no two cups match fully.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chỉ một điều khác nhau chưa, và đã đo nhiều lần chưa?', 'Ask: does just one thing differ, and has it been repeated?') },
        keyPoints: [
          { svg: figLess, alt: q('Ly nóng bay hơi, vơi bớt nước.', 'The hot cup evaporates and dwindles.'), text: q('Đó là một lợi thế.', 'That is one advantage.') },
          { svg: figSuper, alt: q('Lúc bắt đầu đông có phần hên xui.', 'When freezing starts is partly chance.'), text: q('Một lần đo chưa đủ.', 'One run is not enough.') },
          { svg: figFair, alt: q('Mỗi lần chỉ đổi một điều.', 'Change one thing at a time.'), text: q('Rồi lặp lại nhiều lần.', 'Then repeat many times.') }
        ],
        links: [
          { lesson: 'p12-latent', note: q('Con đã biết bay hơi và đông đặc đều kèm theo nhiệt. Cả hai có mặt trong cuộc đua này.', 'You know evaporating and freezing both involve heat. Both take part in this race.') }
        ]
      },
      practice: {
        questions: [
          mc('p12mp-p1', 'find-error',
            q('Bạn nói: “Sách ghi rồi, nước nóng lúc nào cũng đông trước nước lạnh.” Nhầm ở đâu?', 'A friend says, “It is in a book: hot water always freezes before cold.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Có ai đo mà ra khác không?', 'Has nobody measured otherwise?')],
              [q('Phải nói là không bao giờ', 'It should say never'), q('Có người từng thấy ly nóng thắng mà?', 'Some have seen the hot cup win, have they not?')],
              [q('Phải nói là nước nóng chỉ đông trước vào ngày sinh nhật của tủ lạnh', 'It should say just on the freezer’s birthday'), q('Tủ lạnh sinh ngày mấy?', 'When is a freezer’s birthday?')],
              [q('Có nhóm đo thấy, có nhóm đo không thấy', 'Some teams saw it, others did not'), q('Chữ “lúc nào cũng” cần bằng chứng rất mạnh.', '“Always” needs very strong evidence.'), true]
            ],
            q('Sách cũng do người viết. Câu hỏi hay là: họ đo mấy lần, đo bằng cách nào?', 'People write books. The good question is: how often did they measure, and how?'),
            { svg: figP1, alt: q('Quyển sách mở.', 'An open book.') }),
          mc('p12mp-p2', 'what-if',
            q('Nam để ly nóng sát quạt gió lạnh, ly lạnh ở góc xa. Ly nóng đông trước. Nam kết luận được gì?', 'Nam puts the hot cup by the cold fan and the cold cup in a far corner. The hot one sets first. What can Nam conclude?'),
            [
              [q('Nước nóng đông nhanh hơn', 'Hot water freezes faster'), q('Nếu đổi chỗ hai ly thì sao?', 'What if the cups swapped places?')],
              [q('Tủ lạnh bị hư', 'The freezer is broken'), q('Cả hai ly đều đông mà?', 'Both froze, did they not?')],
              [q('Chưa kết luận được, vì khác nhau tới hai điều', 'Nothing yet, as two things differed'), q('Không biết do nhiệt độ hay do chỗ đặt.', 'It could be the temperature or the spot.'), true],
              [q('Ly nóng quen biết anh quạt nên được ưu tiên xếp hàng trước', 'The hot cup knows the fan and gets to jump the queue'), q('Quạt có nhận người quen không?', 'Does a fan do favours?')]
            ],
            q('Muốn biết nhờ đâu thì mỗi lần chỉ đổi một điều.', 'To find the cause, change one thing at a time.'),
            { svg: figP2, alt: q('Hai ly trong ngăn đá có quạt.', 'Two cups in a freezer with a fan.') }),
          mc('p12mp-p3', 'explain',
            q('Lan rót nước, còn Nam bấm giờ. Lan không cho Nam biết ly nào từng nóng. Làm vậy để chi?', 'Lan pours; Nam times. Lan does not tell Nam which cup had been hot. What is the point?'),
            [
              [q('Để trêu Nam cho vui', 'Just to tease Nam'), q('Nếu Nam biết trước thì kết quả có thể bị sao?', 'If Nam knew, what might happen to the result?')],
              [q('Để lòng mong đợi không làm lệch mắt nhìn', 'So that hoping does not sway the eye'), q('Ai cũng dễ thấy điều mình muốn thấy.', 'We all tend to see what we want to see.'), true],
              [q('Để nước khỏi mắc cỡ', 'To spare the water’s blushes'), q('Nước có biết đỏ mặt không?', 'Can water blush?')],
              [q('Để Nam khỏi phải ghi chép', 'So Nam need not take notes'), q('Nam vẫn bấm giờ thì ghi vào đâu?', 'If timing, where do the times go?')]
            ],
            q('Thử thuốc mới cũng làm vậy: bác sĩ đo mà không biết ai uống thuốc thật.', 'New medicines are tested this way: doctors measure without knowing who got the real one.'),
            { svg: figP3, alt: q('Người bịt mắt.', 'A blindfolded person.') }),
          {
            id: 'p12mp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ly có 0,3 kg nước ở 80 °C. Làm nguội tới 20 °C thì nước toả ra bao nhiêu kJ? Lấy c = 4,2 kJ/(kg·K).', 'A cup holds 0.3 kg of water at 80 °C. How many kJ does it give out in cooling to 20 °C? Take c = 4.2 kJ/(kg·K).'),
            figure: { svg: figP4, alt: q('Ly nước và nhiệt kế.', 'A cup and a thermometer.') },
            answer: 75.6, tolerance: 0, unit: q('kJ', 'kJ'),
            commonErrors: [
              { value: 100.8, feedback: q('Con dùng nhiệt độ lúc đầu. Nước giảm bao nhiêu độ?', 'You used the starting temperature. By how many degrees did it fall?') },
              { value: 252, feedback: q('Con quên khối lượng nước rồi?', 'Did you leave out the mass of water?') }
            ],
            wrongFeedback: q('Tính độ giảm nhiệt độ trước.', 'Find the drop in temperature first.'),
            hint: q('Nhân khối lượng, nhiệt dung riêng và độ giảm.', 'Multiply mass, specific heat and the drop.'),
            explain: q('Đó là phần ly nóng phải trả thêm trước khi đuổi kịp ly lạnh. Vì vậy nó thắng được mới lạ.', 'That is the extra the hot cup must lose before it even draws level. So any win is surprising.')
          },
          {
            id: 'p12mp-p5', type: 'order', kind: 'predict',
            prompt: q('Kiểm tra một điều lạ: xếp thứ tự.', 'Testing an odd claim: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nghe chuyện lạ, đặt câu hỏi', 'Hear something odd and ask a question') },
              { text: q('Nghĩ ra cách so sánh công bằng', 'Plan a fair comparison') },
              { text: q('Đo và ghi hết các lần', 'Measure and record every run') },
              { text: q('Nhìn cả bảng số rồi mới kết luận', 'Look at all the numbers, then conclude') }
            ],
            wrongFeedback: q('Chưa có câu hỏi thì đo cái gì?', 'With no question, what would you measure?'),
            hint: q('Hỏi, tính cách, đo, kết luận.', 'Ask, plan, measure, conclude.'),
            explain: q('Kết luận rồi mới đi tìm số cho khớp là làm ngược.', 'Concluding first, then hunting for numbers to fit, is backwards.')
          },
          mc('p12mp-p6', 'compute',
            q('Một lớp thử 25 lần. Ly nóng đông trước 9 lần. Ly nóng thắng bao nhiêu phần trăm?', 'A class runs the test 25 times. The hot cup sets first 9 times. What percentage did it win?'),
            [
              [q('36%', '36%'), q('Lấy số lần thắng chia cho tổng số lần.', 'Divide wins by the total number of runs.'), true],
              [q('9%', '9%'), q('Đó là số lần. Nếu thử đúng một trăm lần thì mới nói vậy được.', 'That is a count. It would fit just if there were a hundred runs.')],
              [q('64%', '64%'), q('Đó là phần của ly nào?', 'Whose share is that?')],
              [q('16%', '16%'), q('Con vừa trừ hai số. Trừ có ra phần trăm không?', 'You subtracted. Does that give a percentage?')]
            ],
            q('Không phải “luôn luôn”, cũng không phải “không bao giờ”. Con số nói rõ hơn lời đồn.', 'Not “always”, not “never”. A number says more than a rumour.'),
            { svg: figP6, alt: q('Bảng ghi kết quả.', 'A results sheet.') })
        ]
      },
      apply: {
        intro: q('Ly thuỷ tinh mỏng, chén nước lá, và một clip lan truyền.', 'A thin glass, a bowl of leaf tea, and a viral clip.'),
        questions: [
          mc('p12mp-a1', 'real-world',
            q('Nam nôn nóng thử liền: tính rót nước đang sôi vào ly thuỷ tinh mỏng rồi nhét ngay vào ngăn đá. Con khuyên gì?', 'Nam cannot wait: the plan is to pour boiling water into a thin glass and push it straight into the freezer. What do you advise?'),
            [
              [q('Dùng nước ấm vừa tay, ly nhựa bền, có người lớn đứng cạnh', 'Use hand-warm water, sturdy plastic cups and an adult beside you'), q('Ấm vừa tay với mát là đủ khác để so sánh.', 'Hand-warm against cool is enough of a difference.'), true],
              [q('Rót cho lẹ để khỏi nguội', 'Pour fast before it cools'), q('Rót lẹ nước sôi thì tay con ở đâu?', 'Pouring boiling water fast, where is your hand?')],
              [q('Quấn khăn ướt quanh ly rồi bỏ vào', 'Wrap it in a wet cloth first'), q('Khăn ướt trong ngăn đá sẽ ra sao?', 'What becomes of a wet cloth in the freezer?')],
              [q('Cho cả ấm nước đang cắm điện vào tủ, vừa đun vừa đông, coi bên nào chịu thua trước', 'Put the whole plugged-in kettle inside, boiling and freezing at once, to see which gives up'), q('Điện với nước đá ở chung được không?', 'Do electricity and ice belong together?')]
            ],
            q('Thuỷ tinh đang nóng gặp lạnh đột ngột dễ nứt. Nước sôi còn làm ấm đồ ăn bên cạnh.', 'Hot glass that chills suddenly may crack. Boiling water also warms the food beside it.'),
            { svg: figA1, alt: q('Ấm nước và ly mỏng.', 'A kettle and a thin glass.') }),
          mc('p12mp-a2', 'connect',
            q('Bạn bị cảm, uống nước lá, ba hôm sau khoẻ. Bạn nói lá trị được cảm. Nhưng cảm thường cũng tự hết. Giống điều gì trong bài?', 'A friend with a cold drank a leaf tea and was well in three days. They say the leaves cured it. But colds usually pass anyway. What in the lesson is this like?'),
            [
              [q('Nước bay hơi mang nhiệt đi', 'Vapour carrying off heat'), q('Trong chuyện này nhiệt có quan trọng không?', 'Does heat matter in this story?')],
              [q('Lớp tuyết dưới đáy ly tan', 'Frost melting under the cup'), q('Có tuyết ở đâu trong ly nước lá?', 'Where is the frost in the tea?')],
              [q('Nước dưới 0 °C mà chưa đông', 'Water below 0 °C, not yet ice'), q('Ở đây có gì bị làm lạnh không?', 'Is anything being chilled?')],
              [q('Thấy một lần thì chưa biết nhờ đâu', 'One case does not show the cause'), q('Cần nhiều người, có uống và không uống.', 'You need many people, with and without the tea.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: thử trên người phải xin phép và lo an toàn, không dễ như thử nước.', 'The picture breaks at one point: tests on people need consent and care, unlike tests on water.'),
            { svg: figA2, alt: q('Chén nước lá.', 'A bowl of leaf tea.') }),
          {
            id: 'p12mp-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn gửi clip: “Đổ nước sôi vào khay, đá đông nhanh gấp đôi, đỡ tốn điện!” rồi rủ con chia sẻ. Con trả lời sao?', 'A friend sends a clip: “Pour boiling water in the tray: ice twice as fast, less power!” and asks you to share it. How do you reply?'),
            figure: { svg: figA3, alt: q('Điện thoại có clip.', 'A phone with a clip.') },
            points: [
              q('Chưa chắc đúng: các nhà khoa học còn tranh luận.', 'It may not be true: scientists still argue about it.'),
              q('Nước sôi mang thêm nhiệt vào tủ, tủ phải chạy nhiều hơn.', 'Boiling water brings extra heat, so the freezer works harder.'),
              q('Dễ bỏng; hỏi xem họ đo mấy lần rồi hãy chia sẻ.', 'It may scald you; ask how often they tested before sharing.')
            ],
            model: q('Con nhắn: “Khoan chia sẻ nha, mình thấy chưa chắc.” Chuyện này có người đo thấy, có người đo không thấy. Còn chuyện đỡ điện thì ngược lại, nước sôi đem thêm nhiệt vào tủ. Clip không nói thử mấy lần. Mình thử bằng nước ấm, ghi bảng rồi hãy đăng.', 'I write, “Let us not share yet; I am not sure.” Some have measured it and some have not. The power claim is backwards, as boiling water brings more heat in. The clip does not say how many runs. Let us test with warm water, keep a table, then post that.'),
            explain: q('Chia sẻ chậm lại một chút là đã giúp nhiều người khỏi bỏng.', 'Sharing a little more slowly can save people from burns.')
          }
        ],
        mission: q('Nhờ người lớn cùng làm: hai ly nhựa giống nhau, cùng lượng nước, một ly ấm vừa tay, một ly mát. Đặt cạnh nhau trong ngăn đá. Đoán trước ly nào đông trước. Cứ hai chục phút xem một lần, ghi lại. Hôm sau đổi chỗ, làm lại.', 'With an adult: two matching plastic cups, equal water, one hand-warm and one cool. Set them side by side in the freezer. Guess first which will freeze first. Look every twenty minutes and note it. Next day swap places and repeat.')
      },
      review: {
        cards: [
          { id: 'p12mp-r1', front: q('Hiệu ứng Mpemba là gì?', 'What is the Mpemba effect?'), back: q('Có lúc nước nóng đông trước nước lạnh.', 'Hot water sometimes freezes before cold.') },
          { id: 'p12mp-r2', front: q('Bay hơi giúp ly nóng thế nào?', 'How does evaporation help?'), back: q('Mang nhiệt đi và bớt nước.', 'It removes heat and some water.') },
          { id: 'p12mp-r3', front: q('Chậm đông là gì?', 'What is supercooling?'), back: q('Dưới 0 °C mà nước vẫn lỏng.', 'Water still liquid below 0 °C.') },
          { id: 'p12mp-r4', front: q('Thí nghiệm công bằng là gì?', 'What is a fair test?'), back: q('Chỉ đổi một điều.', 'One that changes one thing.') },
          { id: 'p12mp-r5', front: q('Vì sao phải làm lại nhiều lần?', 'Why repeat many times?'), back: q('Để biết có phải do hên xui.', 'To see whether it was chance.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
