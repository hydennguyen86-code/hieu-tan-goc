/* Lesson: c12-glaze — Men gốm: silica, chất trợ chảy, ion màu, lửa khử (Hoá học 12, kim loại chuyển tiếp, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-glaze/kiln-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', CL = '#c2703d', GL = '#99f6e4';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bowl(x, y, c) { return '<path d="M' + (x - 26) + ',' + (y - 16) + ' H' + (x + 26) + ' Q' + (x + 22) + ',' + (y + 16) + ' ' + (x + 10) + ',' + (y + 18) + ' H' + (x - 10) + ' Q' + (x - 22) + ',' + (y + 16) + ' ' + (x - 26) + ',' + (y - 16) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function drop(x, y, c) { return '<path d="M' + x + ',' + (y - 9) + ' Q' + (x + 9) + ',' + (y + 4) + ' ' + x + ',' + (y + 9) + ' Q' + (x - 9) + ',' + (y + 4) + ' ' + x + ',' + (y - 9) + ' Z" fill="' + (c || '#60a5fa') + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function flame(x, y) { return '<path d="M' + x + ',' + (y - 16) + ' Q' + (x + 13) + ',' + (y + 2) + ' ' + (x + 8) + ',' + (y + 11) + ' Q' + x + ',' + (y + 18) + ' ' + (x - 8) + ',' + (y + 11) + ' Q' + (x - 13) + ',' + (y + 2) + ' ' + x + ',' + (y - 16) + ' Z" fill="#fb923c" stroke="' + INK + '" stroke-width="2"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bowl(84, 48, CL) + drop(76, 84) + drop(94, 94) + bowl(146, 48, GL) + sep(188) + ques(294, 84), 126);

  /* learning part 1 */
  var figPore = centred(rect(58, 34, 92, 58, CL, 4) + ball(76, 50, 5, '#fff') + ball(98, 62, 5, '#fff') + ball(122, 46, 5, '#fff') + ball(82, 78, 5, '#fff') + ball(112, 80, 5, '#fff') + ball(138, 68, 5, '#fff'), 96);
  var figMix = centred(ball(72, 40, 12, '#e2e8f0') + ball(104, 40, 12, '#fde68a') + ball(136, 40, 12, '#fdba74') + path('M104,58 V70 M97,64 L104,71 L111,64', INK, 4) + bowl(104, 92, GL), 96);
  var figMelt = centred(rect(58, 72, 92, 22, CL, 3) + rect(58, 60, 92, 12, GL, 5) + flame(80, 36) + flame(128, 36), 96);

  /* learning part 2 */
  var figGreen = centred(bowl(92, 62, '#22c55e') + ball(136, 34, 7, '#f87171') + ball(148, 34, 7, '#f87171') + ball(136, 92, 7, '#f87171') + ball(148, 92, 7, '#f87171'), 90);
  var figRed = centred(bowl(92, 62, '#b91c1c') + path('M132,48 Q142,40 152,48 M132,64 Q142,56 152,64 M132,80 Q142,72 152,80', GY, 5), 91);
  var figIron = centred(bowl(84, 42, '#a16207') + bowl(124, 88, '#86cbb0'), 96);

  /* learning part 3 */
  var figCraze = centred(bowl(102, 62, GL) + path('M88,50 L96,62 L88,74 M96,62 L112,60 L118,50 M112,60 L108,76', INK, 2.5), 98);
  var figLead = centred(bowl(92, 72, '#fde047') + drop(92, 38, '#a3e635') + path('M126,72 H150 M142,64 L151,72 L142,80', RD, 4), 91);

  /* questions */
  var figC1 = card(bowl(84, 80, CL) + ball(74, 46, 6, '#e2e8f0') + ball(92, 40, 6, '#e2e8f0') + flame(138, 74) + sep(166) + ques(283, 84), 126);
  var figC2 = card(flame(76, 72) + rect(104, 36, 46, 62, '#94a3b8', 3) + path('M112,52 H142 M112,67 H142 M112,82 H142', INK, 3) + sep(170) + ques(285, 84), 126);
  var figP1 = card(bowl(84, 76, CL) + path('M112,54 L142,26', INK, 6) + path('M104,62 L114,50', '#fbbf24', 12) + sep(162) + ques(281, 84), 126);
  var figP2 = card(bowl(102, 60, GL) + rect(62, 82, 82, 12, '#cbd5e1', 2) + sep(164) + ques(282, 84), 126);
  var figP3 = card(rect(58, 58, 92, 34, CL, 3) + rect(58, 46, 92, 12, GL, 2) + path('M84,44 V60 M118,44 V60', INK, 4) + drop(84, 28) + drop(118, 28) + sep(168) + ques(284, 84), 126);
  var figP4 = card(rect(60, 52, 40, 40, '#e2e8f0', 4) + path('M110,72 H126 M119,65 L127,72 L119,79', INK, 4) + rect(134, 66, 24, 26, '#fef3c7', 4) + sep(176) + ques(288, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 36, 58, 60, GL, 8) + ball(140, 82, 9, '#111827') + sep(168) + ques(284, 84), 126);
  var figA1 = card(rect(60, 28, 34, 68, '#dbeafe', 4) + path('M60,52 H94 M88,36 V46 M88,60 V74', INK, 3) + bowl(134, 76, GL) + path('M126,48 Q120,40 126,32 M142,48 Q136,40 142,32', OR, 4) + sep(178) + ques(289, 84), 126);
  var figA2 = card(rect(62, 60, 80, 34, '#fde68a', 5) + rect(62, 48, 80, 13, '#b45309', 5) + sep(162) + ques(281, 84), 126);
  var figA3 = card('<path d="M74,40 H124 Q142,66 126,98 H72 Q56,66 74,40 Z" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>' + rect(70, 28, 58, 12, '#a16207', 3) + ball(88, 72, 9, '#a3e635') + ball(110, 78, 9, '#a3e635') + sep(162) + ques(281, 84), 126);
  var figSummary = centred(rect(58, 72, 92, 22, CL, 3) + rect(58, 60, 92, 12, GL, 5) + flame(80, 36) + flame(128, 36), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-glaze',
    version: 1,
    minutes: 45,
    summary: q('Men gốm là một lớp thuỷ tinh. Chất trợ chảy giúp silica chảy trong lò. Ion kim loại cho màu, lò đủ hay thiếu khí thì màu khác nhau.', 'A glaze is a skin of glass. Flux helps silica melt in the kiln. Metal ions give the colour, which depends on how much air the kiln gets.'),
    terms: [q('men gốm', 'glaze'), q('silica (SiO₂)', 'silica (SiO₂)'), q('chất trợ chảy', 'flux'), q('lửa khử', 'reduction firing')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nghề & Nghệ TV Gốm Sứ', verified: '2026-12-27', title: q('Men gốm sứ là gì?', 'What is a ceramic glaze? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=6SRfzKqWOEg' },
      { kind: 'video', lang: 'en', source: 'Blick Art Materials', verified: '2026-12-27', title: q('Men gốm hoạt động thế nào? (tiếng Anh)', 'How do ceramic glazes work?'), url: 'https://www.youtube.com/watch?v=ku1vwWJVGdc' }
    ],
    steps: {
      hook: {
        scenario: q('Chậu đất nung đỏ đựng nước thì mặt ngoài cứ ẩm rịn. Tô ăn cơm cũng nặn từ đất, mà đựng canh cả buổi vẫn khô, lại bóng láng.', 'A red clay pot full of water stays damp on the outside. Your rice bowl is made of clay too, yet it holds soup for hours, dry and shiny.'),
        prompt: q('Lớp bóng trên tô là gì?', 'What is the shiny layer on the bowl?'),
        figure: { svg: figHook, alt: q('Chậu đất rịn nước và tô bóng.', 'A dripping clay pot and a shiny bowl.') },
        options: [
          { text: q('Một lớp sơn bóng', 'A coat of gloss paint') },
          { text: q('Một lớp nhựa trong', 'A film of clear plastic') },
          { text: q('Một lớp thuỷ tinh', 'A layer of glass') }
        ],
        answer: 2,
        reveal: q('Một lớp thuỷ tinh. Thợ tráng lên tô một lớp bột đá hoà nước, rồi đưa vào lò. Bột chảy ra, lấp hết lỗ nhỏ trên mặt đất, nguội lại thành một lớp thuỷ tinh mỏng. Nước không còn đường để rịn.', 'A layer of glass. Potters coat the bowl with powdered rock in water and put it in the kiln. The powder melts, fills every tiny hole in the clay and cools to a thin sheet of glass. Water has no way through.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-glaze/kiln-lab',
        tasks: [
          { id: 'c12gz-t1', auto: true, text: q('Mở Việc của từng chất. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who does what. Get 4 cases right on the first guess.') },
          { id: 'c12gz-t2', auto: true, text: q('Mở Mẻ lò bị lỗi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open A batch gone wrong. Get 4 cases right on the first guess.') },
          { id: 'c12gz-t3', auto: false, text: q('Lật ba cái chén, tô, ly sứ trong nhà lên xem đáy. Sờ vành đáy và lòng tô: chỗ nào nhám, chỗ nào trơn? Kể rồi đánh dấu.', 'Turn over three cups, bowls or mugs at home. Feel the ring at the foot and then the inside: which is rough and which is smooth? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ bột đá thành thuỷ tinh', 'From rock powder to glass'), items: [
              { svg: figPore, alt: q('Đất nung đầy lỗ nhỏ.', 'Fired clay full of tiny holes.'), text: q('**Đất nung** có vô số **lỗ li ti**. Nước rịn qua đó, nên chậu cây lúc nào cũng ẩm.', '**Fired clay** is full of **tiny holes**. Water seeps through, which is why flower pots feel damp.') },
              { svg: figMix, alt: q('Ba loại bột trộn lại.', 'Three powders mixed.'), text: q('**Men** gồm **silica** SiO₂ làm thuỷ tinh, **alumina** giữ cho sánh, và **chất trợ chảy**.', '**Glaze** has **silica**, SiO₂, to make glass, **alumina** to keep it thick, and a **flux**.') },
              { svg: figMelt, alt: q('Lửa làm lớp men chảy ra.', 'Fire melting the coat.'), text: q('**Chất trợ chảy** là oxide như Na₂O, K₂O, CaO. Chúng chen vào mạng silica, làm nó **chảy sớm hơn** nhiều.', '**Fluxes** are oxides like Na₂O, K₂O and CaO. They push into the silica network so it **melts far sooner**.') }
          ] },
          { type: 'check', question: mc('c12gz-c1', 'predict',
            q('Thợ mới quên hết các chất khác, chỉ tráng mỗi bột cát thạch anh lên tô rồi nung 1250 °C. Lấy ra thấy gì?', 'A new potter forgets everything else, coats a bowl with plain quartz powder and fires it at 1250 °C. What comes out?'),
            [
              [q('Lớp men bóng loáng', 'A glossy glaze'), q('Silica một mình chảy ở nhiệt độ nào?', 'At what temperature does silica alone melt?')],
              [q('Lớp bột vẫn là bột', 'The powder is still powder'), q('Lò chưa đủ nóng để riêng silica chảy.', 'The kiln is not hot enough for silica alone.'), true],
              [q('Cái tô biến mất', 'The bowl is gone'), q('Đất nung có bay hơi ở nhiệt độ ấy không?', 'Does fired clay evaporate at that heat?')],
              [q('Một lớp cát biển ướt, vì cát nào cũng nhớ biển nên hễ gặp nóng là nó tự ứa nước mặn ra để làm mát cho mình', 'A coat of wet beach sand, since all sand misses the sea and when it gets hot it sweats salt water to cool itself down'), q('Trong SiO₂ có nguyên tử hydrogen nào không?', 'Is there any hydrogen in SiO₂?')]
            ],
            q('Muốn silica một mình chảy ra phải nóng hơn 1700 °C. Lò gốm thường không tới đó.', 'Silica alone needs more than 1700 °C to melt. Pottery kilns do not normally go that high.'),
            { svg: figC1, alt: q('Bột trắng rơi lên tô, bên cạnh là lửa.', 'White powder falling on a bowl, next to a flame.') }) },
          { type: 'chain', title: q('Một kim loại, nhiều màu', 'One metal, several colours'), items: [
              { svg: figGreen, alt: q('Tô lục, quanh có nhiều oxygen.', 'A green bowl with plenty of oxygen.'), text: q('Thêm chút **oxide đồng**. Lò **đủ oxygen** thì đồng ở dạng **Cu²⁺**, men ra màu **lục**.', 'Add a little **copper oxide**. With **plenty of oxygen** copper stays as **Cu²⁺** and the glaze is **green**.') },
              { svg: figRed, alt: q('Tô đỏ trong khói.', 'A red bowl in smoke.'), text: q('Lò **thiếu oxygen** thì đồng **bị khử**. Cũng chậu men ấy lại ra màu **đỏ**.', 'In a kiln **short of oxygen**, copper is **reduced**. The very same glaze comes out **red**.') },
              { svg: figIron, alt: q('Một tô nâu, một tô xanh ngọc.', 'A brown bowl and a jade one.'), text: q('**Sắt** cũng vậy: đủ khí thì **nâu, vàng**; thiếu khí thì **xanh ngọc**, gọi là men **celadon**.', '**Iron** does this too: **brown or yellow** with air, **jade green** without. That is **celadon**.') }
          ] },
          { type: 'check', question: mc('c12gz-c2', 'explain',
            q('Muốn men đồng ra màu đỏ, giữa chừng thợ thêm củi rồi đóng bớt cửa gió. Lửa đầy khói. Việc ấy giúp gì?', 'To turn a copper glaze red, the potter adds wood halfway and shuts the air vents. The fire gets smoky. How does that help?'),
            [
              [q('Khói nhuộm đỏ men', 'Smoke dyes it red'), q('Khói màu gì?', 'What colour is smoke?')],
              [q('Cho lò sáng hơn', 'It makes the kiln brighter'), q('Ánh sáng có đổi được ion đồng không?', 'Does light change the copper ions?')],
              [q('Thiếu khí, lửa sinh CO; CO giật oxygen khỏi oxide đồng', 'Short of air, the fire makes CO, and CO takes oxygen away from copper oxide'), q('Đồng nhận lại electron: bị khử.', 'Copper gets electrons back: it is reduced.'), true],
              [q('Cửa đóng thì cái tô thấy mắc cỡ vì phải ở một mình trong bóng tối lâu quá, cho nên mặt nó từ từ đỏ lên', 'With the vents shut the bowl grows shy from being left alone in the dark for too long, and so its face slowly turns red'), q('Cái tô có biết mắc cỡ không?', 'Can a bowl be shy?')]
            ],
            q('CO không màu, không mùi và rất độc. Vì vậy lò gốm phải đặt chỗ thoáng, có người lớn trông.', 'CO has no colour or smell and is very poisonous, so kilns stand in open, airy places with adults in charge.'),
            { svg: figC2, alt: q('Lửa và cửa gió đóng.', 'A flame and closed vents.') }) },
          { type: 'chain', title: q('Khi men không ngoan', 'When glaze misbehaves'), items: [
              { svg: figCraze, alt: q('Men có vết rạn.', 'A glaze with cracks.'), text: q('Lúc **nguội**, men và đất cùng **co lại**. Men co nhiều hơn thì bị kéo căng và **rạn**.', 'While **cooling**, glaze and clay both **shrink**. If the glaze shrinks more, it is stretched and **cracks**.') },
              { svg: figLead, alt: q('Giọt chua và mũi tên ra khỏi tô vàng.', 'A sour drop and an arrow leaving a yellow bowl.'), text: q('**Oxide chì** trợ chảy rất giỏi. Nhưng đồ **chua** có thể kéo **chì** ra, mà chì thì **độc**.', '**Lead oxide** is a superb flux. But **sour** food can draw the **lead** out, and lead is **poisonous**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể một lần nung cho gọn. Nhiều lò nung hai lần: nung đất trước, tráng men rồi nung lại.', 'We tell it as one firing. Many potters fire twice: the clay first, then again with its glaze.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất nào làm thuỷ tinh, chất nào giúp chảy, và lò có đủ khí không?', 'Ask: what makes the glass, what helps it melt, and does the kiln get enough air?') },
        keyPoints: [
          { svg: figMelt, alt: q('Chảy ra.', 'It melts.'), text: q('Chất trợ chảy giúp silica chảy trong lò.', 'Flux lets silica melt in the kiln.') },
          { svg: figRed, alt: q('Đổi màu.', 'Colour change.'), text: q('Đủ khí hay thiếu khí cho màu khác nhau.', 'More or less air gives different colours.') },
          { svg: figCraze, alt: q('Co lại.', 'It shrinks.'), text: q('Men và đất co lệch nhau thì rạn.', 'Uneven shrinking makes cracks.') }
        ],
        links: [
          { lesson: 'c12-transition', note: q('Con đã biết ion kim loại chuyển tiếp có màu và có nhiều số oxi hoá. Người thợ gốm dùng lửa để chọn số oxi hoá.', 'You know transition metal ions are coloured and have several oxidation states. A potter picks the state with fire.') },
          { lesson: 'c12-ruby', note: q('Con đã biết một ít ion lạ nhuộm đỏ cả viên hồng ngọc. Men cũng cần rất ít oxide để có màu.', 'You know a few foreign ions redden a whole ruby. A glaze also needs very little oxide for its colour.') }
        ]
      },
      practice: {
        questions: [
          mc('c12gz-p1', 'find-error',
            q('Bạn nói: “Men là lớp sơn quét lên sau khi tô đã nung xong.” Nhầm ở đâu?', 'A friend says, “Glaze is paint put on after the bowl has been fired.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Sơn có chịu được lửa bếp không?', 'Can paint take a kitchen flame?')],
              [q('Phải nói là quét trước khi nặn', 'It goes on before shaping'), q('Chưa có tô thì quét lên đâu?', 'With no bowl yet, where would it go?')],
              [q('Men là do cái tô tự tiết ra, giống như da mình ra mồ hôi mỗi khi ở trong phòng nóng quá lâu vậy đó', 'The bowl makes the glaze by itself, just as our skin gives off sweat whenever we stay in a hot room for too long'), q('Tô không tráng gì thì nung ra có bóng không?', 'Does an uncoated bowl come out shiny?')],
              [q('Men phải vào lò: nó chảy ra và bám liền vào đất', 'Glaze has to go in the kiln: it melts and fuses to the clay'), q('Chảy rồi đông thành một lớp thuỷ tinh.', 'It melts, then sets as a skin of glass.'), true]
            ],
            q('Sơn thì cạo được. Men đã hoà vào lớp đất bên dưới nên chỉ có thể vỡ.', 'Paint can be scraped off. Glaze has merged with the clay beneath, so it can just break.'),
            { svg: figP1, alt: q('Cây cọ và cái tô.', 'A brush and a bowl.') }),
          mc('c12gz-p2', 'what-if',
            q('Thợ thường lau sạch men ở vành đáy tô. Nếu quên lau rồi đặt tô lên kệ lò thì sao?', 'Potters wipe the glaze off the foot of a bowl. What if they forget and set it on the kiln shelf?'),
            [
              [q('Đáy tô bóng đẹp hơn', 'The foot is shinier'), q('Men chảy ra rồi đông lại thì chạm vào cái gì?', 'When the glaze melts and sets, what is it touching?')],
              [q('Chẳng sao cả', 'Nothing happens'), q('Thuỷ tinh lỏng có dính không?', 'Is liquid glass sticky?')],
              [q('Tô dính chặt vào kệ', 'It sticks fast to the shelf'), q('Men chảy, chạm kệ, rồi đông: thành keo.', 'It melts, meets the shelf and sets like glue.'), true],
              [q('Cái kệ sẽ biến thành cái tô, vì trong lò cái nào ở dưới thì phải bắt chước theo hình của cái ở trên', 'The shelf turns into a bowl, for in a kiln whatever is underneath must copy the shape of the thing on top of it'), q('Kệ lò có mềm ra ở nhiệt độ ấy không?', 'Does the shelf go soft at that heat?')]
            ],
            q('Lật cái tô ở nhà lên xem: vành đáy nhám, không bóng, chính là chỗ được lau.', 'Turn over a bowl at home: the dull, rough ring at the foot is where the glaze was wiped off.'),
            { svg: figP2, alt: q('Tô đặt trên kệ lò.', 'A bowl on a kiln shelf.') }),
          mc('c12gz-p3', 'explain',
            q('Tô đất nung cũ có men rạn khắp lòng. Rửa kĩ rồi mà để lâu vẫn có mùi canh. Vì sao?', 'An old earthenware bowl has cracks all over its glaze. Even well washed, it smells of soup after a while. Why?'),
            [
              [q('Men tự sinh mùi', 'The glaze makes smells'), q('Thuỷ tinh có mùi không?', 'Does glass smell?')],
              [q('Nước canh theo vết rạn ngấm vào lớp đất xốp bên trong', 'Soup seeps through the cracks into the porous clay inside'), q('Chỗ ấy khăn rửa chén không với tới.', 'No sponge can reach in there.'), true],
              [q('Nước rửa chén bị hết hạn', 'The washing-up liquid is old'), q('Cái tô không rạn rửa cùng loại ấy có mùi không?', 'Does an uncracked bowl washed the same way smell?')],
              [q('Do cái tô còn đói', 'The bowl is still hungry'), q('Tô có ăn canh không?', 'Do bowls eat soup?')]
            ],
            q('Vi khuẩn cũng trú được trong đó. Tô rạn nên để chưng, đừng đựng đồ ăn ướt.', 'Bacteria can live in there too. Keep a crazed bowl for show, not for wet food.'),
            { svg: figP3, alt: q('Vết rạn và giọt nước.', 'Cracks and drops of water.') }),
          {
            id: 'c12gz-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một mẻ men có 25 kg đá vôi CaCO₃ (100 g/mol). Trong lò, nó mất CO₂ và còn lại CaO (56 g/mol). Thu được bao nhiêu kilôgam CaO?', 'A batch of glaze holds 25 kg of limestone, CaCO₃ (100 g/mol). In the kiln it loses CO₂ and leaves CaO (56 g/mol). How many kilograms of CaO are left?'),
            figure: { svg: figP4, alt: q('Khối bột lớn thành khối nhỏ hơn.', 'A large lump becoming a smaller one.') },
            answer: 14, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 11, feedback: q('Đó là khối lượng CO₂ bay đi. Phần ở lại là bao nhiêu?', 'That is the CO₂ that left. How much stays?') },
              { value: 25, feedback: q('Có khí bay ra thì khối lượng còn nguyên được không?', 'If gas leaves, can the mass stay the same?') }
            ],
            wrongFeedback: q('Mỗi 100 kg CaCO₃ cho mấy kg CaO?', 'How much CaO comes from 100 kg of CaCO₃?'),
            hint: q('Lấy 25 nhân 56 rồi chia 100.', '25 times 56, divided by 100.'),
            explain: q('Khí thoát ra có thể để lại bọt trong men. Vì vậy thợ tăng nhiệt từ từ.', 'The escaping gas can leave bubbles in the glaze, so potters raise the heat slowly.')
          },
          {
            id: 'c12gz-p5', type: 'order', kind: 'predict',
            prompt: q('Từ cục đất tới cái tô bóng: xếp thứ tự.', 'From a lump of clay to a shiny bowl: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nặn tô rồi phơi cho khô', 'Shape the bowl and let it dry') },
              { text: q('Nhúng tô vào nước men', 'Dip the bowl in liquid glaze') },
              { text: q('Nung cho men chảy ra', 'Fire it until the glaze melts') },
              { text: q('Để lò nguội từ từ rồi mới mở', 'Let the kiln cool slowly before opening') }
            ],
            wrongFeedback: q('Đất còn ướt có nhúng men được không?', 'Can you glaze clay that is still wet?'),
            hint: q('Khô, nhúng, nung, nguội.', 'Dry, dip, fire, cool.'),
            explain: q('Mở lò sớm thì khí lạnh ùa vào, men và đất co đột ngột nên dễ nứt.', 'Open too early and cold air rushes in; glaze and clay shrink suddenly and may crack.')
          },
          mc('c12gz-p6', 'compute',
            q('Men lục cần 2% oxide đồng theo khối lượng. Pha 45 kg men thì cần bao nhiêu oxide đồng?', 'A green glaze needs 2% copper oxide by mass. How much copper oxide goes into 45 kg of glaze?'),
            [
              [q('0,9 kg', '0.9 kg'), q('45 × 2 : 100.', '45 × 2 ÷ 100.'), true],
              [q('9 kg', '9 kg'), q('Lệch một hàng. 1% của 45 kg là bao nhiêu?', 'One place out. What is 1% of 45 kg?')],
              [q('22,5 kg', '22.5 kg'), q('Con chia đôi. 2% có phải là một nửa không?', 'You halved it. Is 2% a half?')],
              [q('43 kg', '43 kg'), q('Con lấy 45 trừ 2. Phần trăm không phải là kilôgam.', 'You took 2 from 45. Per cent are not kilograms.')]
            ],
            q('Chỉ một chút ion kim loại là đủ nhuộm cả lớp men, giống như trong hồng ngọc.', 'A little metal ion colours the whole glaze, just as in a ruby.'),
            { svg: figP6, alt: q('Khối men và một chấm đen nhỏ.', 'A block of glaze and a small black dot.') })
        ]
      },
      apply: {
        intro: q('Cái tô vừa ra khỏi tủ lạnh, lớp đường bánh flan, và hũ chanh muối của ngoại.', 'A bowl fresh from the fridge, caramel on a flan, and Grandma’s salted lemons.'),
        questions: [
          mc('c12gz-a1', 'real-world',
            q('Con lấy tô sứ dày để trong tủ lạnh ra, định rót nước mới sôi vào nấu mì liền. Nên làm sao?', 'You take a thick china bowl out of the fridge and want to pour in boiling water for noodles right away. What is best?'),
            [
              [q('Để tô về nhiệt độ phòng, tráng nước ấm trước', 'Let it reach room temperature and rinse it with warm water first'), q('Đổi nhiệt từ từ thì các lớp nở đều.', 'With a slow change, all layers expand together.'), true],
              [q('Rót thật nhanh cho tô không kịp biết là nóng, vì đồ sứ phải mất vài phút mới nhận ra nước sôi', 'Pour very fast so that the bowl has no time to notice, since china needs a few minutes to find out that water is hot'), q('Mặt trong nở ngay, mặt ngoài còn lạnh thì sao?', 'The inside swells at once. What about the cold outside?')],
              [q('Bỏ thêm đá vào tô trước', 'Put ice in the bowl first'), q('Làm vậy chênh lệch nóng lạnh lớn hơn hay nhỏ đi?', 'Does that make the jump bigger, or smaller?')],
              [q('Rót từ trên cao', 'Pour from high up'), q('Độ cao có làm nước bớt sôi nhiều không?', 'Does height take much heat out of the water?')]
            ],
            q('Tô nứt đôi lúc đầy nước sôi thì bỏng nặng. Lỡ bỏng, xả nước mát 20 phút.', 'A bowl that splits while full of boiling water means a bad burn. Cool a burn under running water for 20 minutes.'),
            { svg: figA1, alt: q('Tủ lạnh và tô nóng.', 'A fridge and a hot bowl.') }),
          mc('c12gz-a2', 'connect',
            q('Thắng đường làm bánh flan: đường cát trắng gặp nóng thì chảy ra, đổ vào khuôn, nguội lại thành lớp trong và cứng. Giống điều gì trong bài?', 'Making caramel for a flan: white sugar melts in the heat, is poured in a mould and cools to a clear hard layer. What in the lesson is this like?'),
            [
              [q('Lò thiếu khí làm đồng đỏ lên', 'A smoky kiln turning copper red'), q('Đường ở đây có đổi màu vì thiếu khí không?', 'Does the sugar change colour for lack of air?')],
              [q('Nước rịn qua chậu đất', 'Water seeping through a clay pot'), q('Khuôn bánh có bị rịn không?', 'Is the mould leaking?')],
              [q('Chất chua kéo chì ra', 'Acid drawing out lead'), q('Có chất chua nào ở đây không?', 'Is there any acid here?')],
              [q('Bột men chảy ra rồi đông thành lớp thuỷ tinh', 'Glaze powder melting, then setting as a layer of glass'), q('Từ bột rời thành một lớp liền, trong.', 'Loose grains turn into one clear sheet.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: lớp đường gặp nước là tan. Men gốm tốt thì ngâm nước bao lâu cũng còn nguyên.', 'The picture breaks at one point: caramel dissolves in water. A sound glaze stays whole however long it soaks.'),
            { svg: figA2, alt: q('Bánh flan có lớp đường.', 'A flan with a layer of caramel.') }),
          {
            id: 'c12gz-a3', type: 'open', kind: 'explain',
            prompt: q('Nhà ngoại có cái hũ gốm cũ, men vàng bóng, không rõ ai làm. Ngoại ngâm chanh muối trong đó nhiều tháng, em bé trong nhà uống mỗi ngày. Con nói gì với ngoại?', 'Grandma has an old pot with a shiny yellow glaze; nobody knows who made it. She keeps salted lemons in it for months, and a small child drinks from it daily. What do you tell her?'),
            figure: { svg: figA3, alt: q('Hũ gốm vàng đựng chanh.', 'A yellow pot holding lemons.') },
            points: [
              q('Nêu nghi ngờ: men cũ, không rõ nguồn, có thể chứa chì.', 'The suspicion: old glaze of unknown origin may contain lead.'),
              q('Nói vì sao nguy: đồ chua ngâm lâu kéo chì ra, hại não trẻ nhỏ.', 'Why it matters: long contact with acid draws lead out; it harms young brains.'),
              q('Đề nghị: ngưng uống, đổi hũ thuỷ tinh, đưa bé đi thử chì trong máu.', 'Suggest: stop, use a glass jar, and have the child’s blood tested for lead.')
            ],
            model: q('Ngoại ơi, hũ này đẹp nhưng mình không biết men có chì không. Chanh chua ngâm lâu sẽ kéo chì ra nước, mà mắt không thấy, lưỡi không biết. Chì hại não em bé nhất. Mình đổ mẻ này đi, ngâm mẻ mới trong hũ thuỷ tinh nha ngoại. Rồi mình đưa em đi bác sĩ thử chì trong máu cho yên tâm.', 'Grandma, the pot is lovely, but we cannot tell whether its glaze has lead. Sour lemons left for months draw lead into the drink, and no one can see or taste it. It harms small children’s brains most. Let us throw this batch out and make a new one in a glass jar. Then a doctor can test the little one’s blood for lead.'),
            explain: q('Rửa hay luộc hũ không làm hết chì. Trẻ nhiễm chì thường trông vẫn khoẻ, nên phải thử máu mới biết.', 'Washing or boiling the pot does not remove lead. Children with lead in them often look well, so a blood test is needed.')
          }
        ],
        mission: q('Nhỏ một giọt nước lên vành đáy nhám của cái chén, một giọt lên lòng chén. Đoán trước: giọt nào thấm hoặc lan ra, giọt nào đứng tròn? Đợi vài phút rồi thử với chậu đất nung.', 'Put a drop of water on the rough foot of a cup and another on its smooth inside. Guess first: which soaks in or spreads, and which sits as a bead? Wait a few minutes, then try it on a clay flower pot.')
      },
      review: {
        cards: [
          { id: 'c12gz-r1', front: q('Men gốm là gì?', 'What is a glaze?'), back: q('Một lớp thuỷ tinh chảy bám lên gốm.', 'A skin of glass melted onto clay.') },
          { id: 'c12gz-r2', front: q('Chất trợ chảy làm gì?', 'What does flux do?'), back: q('Giúp silica chảy ở nhiệt độ thấp hơn.', 'Lets silica melt at a lower temperature.') },
          { id: 'c12gz-r3', front: q('Men đồng ra lục hay đỏ là do đâu?', 'What decides green or red copper glaze?'), back: q('Lò đủ oxygen hay thiếu oxygen.', 'Whether the kiln has enough oxygen.') },
          { id: 'c12gz-r4', front: q('Vì sao men bị rạn?', 'Why does glaze craze?'), back: q('Khi nguội, men co nhiều hơn đất.', 'On cooling it shrinks more than the clay.') },
          { id: 'c12gz-r5', front: q('Vì sao đừng ngâm đồ chua trong hũ men lạ?', 'Why keep sour food out of unknown glazed pots?'), back: q('Chất chua có thể kéo chì ra.', 'Acid may draw out lead.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
