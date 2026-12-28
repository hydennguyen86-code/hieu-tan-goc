/* Lesson: b11-earwax — Ráy tai: tuyến, hàng rào bảo vệ, da ống tai trôi ra ngoài, vì sao không ngoáy (Sinh học 11, miễn dịch, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-earwax/canal-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', WX = '#d97706', SK = '#fed7aa', GY = '#cbd5e1', FL = '#c2410c';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function canal() { return path('M58,40 H148 M58,88 H148', FL, 7) + path('M148,40 V88', INK, 5); }
  function bud() { return path('M54,64 H92', '#94a3b8', 6) + '<ellipse cx="102" cy="64" rx="15" ry="11" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/>'; }
  function ear() { return '<path d="M84,100 Q74,84 72,56 Q74,20 106,20 Q138,22 136,54 Q134,72 120,80 Q112,86 110,98 Q100,114 84,100 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + path('M90,58 Q90,36 106,36 Q122,38 118,54 Q114,64 104,68', INK, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(62, 36, 84, 66, '#dbeafe', 6) + path('M78,30 V52 M92,30 V52 M106,30 V52 M120,30 V52 M132,30 V52', '#94a3b8', 5) + path('M80,72 H128 M80,86 H114', INK, 4) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figGland = centred(canal() + ball(78, 24, 6, WX) + ball(100, 24, 6, WX) + ball(78, 104, 6, WX) + ball(100, 104, 6, WX) + ball(78, 54, 5, WX) + ball(100, 74, 5, WX), 97);
  var figGuard = centred(canal() + ball(90, 52, 6, WX) + ball(90, 64, 6, WX) + ball(90, 76, 6, WX) + '<circle cx="66" cy="56" r="4" fill="#475569"/><circle cx="70" cy="72" r="4" fill="#475569"/><circle cx="76" cy="62" r="4" fill="#475569"/>', 97);
  var figBelt = centred(canal() + path('M138,54 H72 M82,46 L71,54 L82,62 M138,76 H72 M82,68 L71,76 L82,84', GN, 4), 97);

  /* learning part 2 */
  var figPack = centred(canal() + bud() + ball(130, 56, 6, WX) + ball(130, 72, 6, WX) + ball(138, 64, 6, WX), 99);
  var figHurt = centred(path('M58,40 H148 M58,88 H148', FL, 7) + path('M148,40 V54 M148,74 V88', INK, 5) + path('M56,64 H142', '#94a3b8', 6) + path('M134,54 L144,46 M134,74 L144,82', RD, 4), 98);
  var figPlug = centred(canal() + rect(108, 46, 22, 36, WX, 6) + path('M66,54 Q74,64 66,74 M80,50 Q90,64 80,78', BL, 4), 97);

  /* learning part 3 */
  var figWipe = centred(ear() + '<path d="M118,92 Q140,82 152,96 V112 H112 Z" fill="#bfdbfe" stroke="' + INK + '" stroke-width="3"/>', 88);
  var figDoctor = centred(path('M78,22 V48 Q78,70 98,70 Q118,70 118,48 V22', BL, 6) + path('M98,70 V86 Q98,104 116,104 Q134,104 134,88', BL, 6) + ball(134, 80, 8, '#ffffff'), 91);

  /* questions */
  var figC1 = card(canal() + '<circle cx="136" cy="80" r="5" fill="' + BL + '"/>' + sep(172) + ques(286, 84), 126);
  var figC2 = card(ball(84, 46, 16, SK) + path('M58,84 Q72,74 86,84 Q100,94 114,84 Q128,74 144,84 M58,102 Q72,92 86,102 Q100,112 114,102 Q128,92 144,102', BL, 5) + path('M98,58 L128,68', INK, 6) + sep(172) + ques(286, 84), 126);
  var figP1 = card(ear() + sep(172) + ques(286, 84), 126);
  var figP2 = card(canal() + path('M88,64 H118', '#94a3b8', 7) + sep(172) + ques(286, 84), 126);
  var figP3 = card(path('M70,30 V62 Q70,106 104,106 Q138,106 138,62 V30', INK, 4) + ball(70, 34, 11, '#ffffff') + ball(138, 34, 11, '#ffffff') + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(60, 50, 88, 26, '#fde68a', 2) + path('M74,50 V62 M88,50 V62 M102,50 V62 M116,50 V62 M130,50 V62', INK, 3) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(76, 48, 14, SK) + ball(104, 48, 14, SK) + ball(132, 48, 14, SK) + path('M62,100 Q62,72 76,72 Q90,72 90,100 M90,100 Q90,72 104,72 Q118,72 118,100 M118,100 Q118,72 132,72 Q146,72 146,100', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA1 = card(ear() + ball(104, 58, 7, RD) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M60,104 H84 V84 H104 V64 H124 V44 H148', INK, 6) + path('M98,28 L68,56 M71,41 L67,57 L83,55', GN, 5) + sep(172) + ques(286, 84), 126);
  var figA3 = card(path('M68,100 L132,36', '#94a3b8', 7) + path('M132,36 Q146,24 148,38', '#94a3b8', 6) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(canal() + path('M138,54 H72 M82,46 L71,54 L82,62 M138,76 H72 M82,68 L71,76 L82,84', GN, 4), 97);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-earwax',
    version: 1,
    minutes: 45,
    summary: q('Ráy tai là chất dầu trộn da chết, che chở ống tai. Da trong tai trôi dần ra ngoài, chở ráy theo. Tăm bông đẩy ngược vào nên dễ bít và đau tai.', 'Earwax is oil mixed with dead skin that shields the canal. Canal skin drifts outwards and carries it along. Cotton buds push it back, blocking and hurting.'),
    terms: [q('ráy tai', 'earwax'), q('ống tai', 'ear canal'), q('màng nhĩ', 'eardrum'), q('hàng rào bảo vệ', 'protective barrier')],
    videos: [
      { kind: 'video', lang: 'vi', source: '5G TV', verified: '2026-12-27', title: q('Ráy tai có tác dụng gì?', 'What is earwax for? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=yQE9yFpQDII' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Ráy tai là gì, có nên lấy không? (tiếng Anh)', 'What is earwax, and should you get rid of it?'), url: 'https://www.youtube.com/watch?v=4HZCPTiyAVY' }
    ],
    steps: {
      hook: {
        scenario: q('Mẹ mua hộp tăm bông. Nam đọc chữ nhỏ bên hông hộp: “Không đưa vào trong ống tai.” Nam ngạc nhiên. Cả nhà vẫn dùng nó để ngoáy tai mà? Hãng làm ra tăm bông lại dặn đừng ngoáy tai.', 'Mum buys a box of cotton buds. Nam reads the small print: “Do not insert into the ear canal.” He is puzzled. Does the whole family not use them for ears? The very makers say not to.'),
        prompt: q('Sao hãng tăm bông lại dặn như vậy?', 'Why would the makers say that?'),
        figure: { svg: figHook, alt: q('Hộp tăm bông.', 'A box of cotton buds.') },
        options: [
          { text: q('Để mình phải mua thêm thứ khác', 'To make you buy something else') },
          { text: q('Vì tăm bông mau hết', 'Because the buds run out fast') },
          { text: q('Vì ngoáy là đẩy ráy vào sâu hơn', 'Because poking drives wax deeper') }
        ],
        answer: 2,
        reveal: q('Ống tai có lớp da biết trôi: mỗi ngày nó nhích ra ngoài một chút, mang ráy theo. Tăm bông vào thì lấy được chút xíu, còn phần lớn bị ấn sâu vào, nơi không tự ra được. Lỡ tay còn chạm màng nhĩ. Vì vậy hãng phải dặn.', 'The canal has skin that travels: each day it edges outwards, taking wax along. A bud picks up a little, but most is pressed deep, where it cannot leave by itself. A slip can also hit the eardrum. Hence the warning.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-earwax/canal-lab',
        tasks: [
          { id: 'b11rt-t1', auto: true, text: q('Mở Ráy đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way does wax go. Get 4 cases right on the first guess.') },
          { id: 'b11rt-t2', auto: true, text: q('Mở Chăm tai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Ear care. Get 4 cases right on the first guess.') },
          { id: 'b11rt-t3', auto: false, text: q('Đặt ngón tay ngay trước lỗ tai, đừng cho vào trong. Há miệng rồi ngậm lại vài lần. Con thấy gì động đậy? Kể rồi đánh dấu.', 'Rest a finger just in front of your ear, not inside. Open and close your mouth a few times. What moves? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ráy tai để làm gì', 'What earwax is for'), items: [
              { svg: figGland, alt: q('Tuyến ở phần ngoài ống tai.', 'Glands in the outer canal.'), text: q('**Tuyến** ở phần ngoài ống tai tiết **chất dầu**. Nó trộn với **da chết** thành **ráy tai**.', '**Glands** in the outer canal release an **oily stuff**. Mixed with **dead skin**, it becomes **earwax**.') },
              { svg: figGuard, alt: q('Ráy tai giữ bụi lại.', 'Wax holding back dust.'), text: q('Ráy **giữ bụi**, **chặn nước**, giữ da khỏi khô, và làm **vi khuẩn** khó sống.', 'Wax **traps dust**, **repels water**, keeps skin from drying and makes life hard for **bacteria**.') },
              { svg: figBelt, alt: q('Da trôi ra ngoài.', 'Skin moving outwards.'), text: q('**Da ống tai** mọc **trôi dần ra ngoài**, như **băng chuyền**. **Hàm cử động** cũng giúp.', '**Canal skin** grows **steadily outwards**, like a **conveyor belt**. A **moving jaw** helps too.') }
          ] },
          { type: 'check', question: mc('b11rt-c1', 'predict',
            q('Bác sĩ chấm một đốm mực an toàn lên da ống tai, sát màng nhĩ. Vài tháng sau, đốm mực ở đâu?', 'A doctor puts a safe ink dot on the canal skin, right by the eardrum. Where is the dot some months later?'),
            [
              [q('Vẫn y chỗ cũ', 'Exactly where it was'), q('Lớp da ấy có đứng yên không?', 'Does that skin stand still?')],
              [q('Gần cửa tai hơn', 'Nearer the ear opening'), q('Da ở đó mọc trôi ra ngoài, chở theo đốm mực.', 'The skin there grows outwards and carries the dot.'), true],
              [q('Chui vào trong não', 'Inside the brain'), q('Màng nhĩ có kín không?', 'Is the eardrum closed?')],
              [q('Đi du lịch sang tai bên kia, chụp hình lưu niệm rồi gửi bưu thiếp về cho bác sĩ', 'On holiday in the other ear, taking photos and sending the doctor a postcard'), q('Hai ống tai có thông nhau không?', 'Are the two canals joined?')]
            ],
            q('Người ta đã đo thật bằng đốm mực: da đi chừng một phần mười milimét mỗi ngày.', 'This has really been measured with ink dots: the skin moves about a tenth of a millimetre a day.'),
            { svg: figC1, alt: q('Đốm mực trong ống tai.', 'An ink dot in the ear canal.') }) },
          { type: 'chain', title: q('Khi ta đẩy ngược lại', 'When we push it back'), items: [
              { svg: figPack, alt: q('Tăm bông dồn ráy vào sâu.', 'A bud packing wax deep.'), text: q('**Tăm bông** to gần bằng ống tai, nên **dồn ráy vào sâu**, qua khỏi chỗ có tuyến.', 'A **cotton bud** nearly fills the canal, so it **packs wax deep**, beyond where it is made.') },
              { svg: figHurt, alt: q('Que chạm màng nhĩ.', 'A stick hitting the eardrum.'), text: q('Da ở đó **rất mỏng**, dễ **trầy, nhiễm trùng**. Sâu nữa là **màng nhĩ**, có thể **thủng**.', 'Skin there is **very thin** and easily **scratched or infected**. Further in, the **eardrum** may **tear**.') },
              { svg: figPlug, alt: q('Nút ráy chặn âm thanh.', 'A plug blocking sound.'), text: q('Ráy ùn lại thành **nút**: **nghe nhỏ, ù, đầy tai**, có khi **chóng mặt**.', 'Packed wax forms a **plug**: **dull hearing, ringing, fullness**, at times **dizziness**.') }
          ] },
          { type: 'check', question: mc('b11rt-c2', 'explain',
            q('Đi bơi về, Lan tự nhiên nghe nhỏ hẳn một bên tai, không đau. Trước đó vẫn bình thường. Thường là vì sao?', 'Back from the pool, Lan suddenly hears poorly in one ear, without pain. It was fine before. What is a common reason?'),
            [
              [q('Tai bị mòn vì nước', 'Water wore the ear down'), q('Một buổi bơi có mòn được tai không?', 'Can one swim wear an ear away?')],
              [q('Nước chảy tuốt vào não', 'Water ran into the brain'), q('Màng nhĩ chắn ở đâu?', 'Where does the eardrum stand?')],
              [q('Ráy tai ngấm nước, phồng lên và bịt kín', 'Wax soaked up water, swelled and sealed it'), q('Trước đó còn một khe nhỏ cho âm thanh đi qua.', 'There had been a small gap for sound before.'), true],
              [q('Cái tai giận vì bị ngâm lạnh, nên chỉ chịu nghe mấy câu khen, còn câu la thì giả điếc', 'The ear is cross at its cold soak and will hear praise, but plays deaf to scolding'), q('Tai có chọn câu để nghe được không?', 'Can an ear pick what to hear?')]
            ],
            q('Báo ba mẹ ngay hôm đó. Hôm sau vẫn nghe kém, hoặc đau, chảy nước, chóng mặt thì đi khám liền, đừng chờ.', 'Tell your parents that day. If it is still dull the next day, or it hurts, leaks or you feel dizzy, see a doctor without waiting.'),
            { svg: figC2, alt: q('Người đang bơi.', 'A swimmer.') }) },
          { type: 'chain', title: q('Chăm tai cho đúng', 'Caring for ears properly'), items: [
              { svg: figWipe, alt: q('Lau vành tai bằng khăn.', 'Wiping the outer ear.'), text: q('**Lau vành tai** bằng khăn là đủ. Ráy **khô hay ướt** là do **gene**, kiểu nào cũng bình thường.', '**Wipe the outer ear** with a cloth. Wax is **dry or wet** because of a **gene**; both are normal.') },
              { svg: figDoctor, alt: q('Ống nghe của bác sĩ.', 'A doctor’s stethoscope.'), text: q('**Đau, chảy mủ, chảy máu**, hay **nghe kém**: đi **khám**. Đừng tự nhỏ thuốc.', '**Pain, pus, blood** or **dull hearing**: see a **doctor**. Do not use drops by yourself.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ ống tai thẳng. Ống tai thật cong hình chữ S, nên que cứng càng dễ đâm vào thành.', 'We draw a straight canal. A real one bends like an S, so a stiff stick hits the wall even more easily.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: ráy đang được đưa ra hay bị đẩy vào?', 'Ask: is the wax being carried out or pushed in?') },
        keyPoints: [
          { svg: figGuard, alt: q('Ráy tai là lớp bảo vệ.', 'Earwax is a shield.'), text: q('Không phải đồ dơ.', 'It is not dirt.') },
          { svg: figBelt, alt: q('Da tai tự chở ráy ra ngoài.', 'Ear skin carries wax out by itself.'), text: q('Chậm mà đều.', 'Slow but steady.') },
          { svg: figPack, alt: q('Tăm bông đẩy ráy vào sâu.', 'Cotton buds push wax deeper.'), text: q('Chỉ lau vành tai.', 'Just wipe the outer ear.') }
        ],
        links: [
          { lesson: 'b11-immunity', note: q('Con đã biết da và chất tiết là hàng rào đầu tiên. Ráy tai là hàng rào ấy trong ống tai.', 'You know skin and secretions are the first barrier. Earwax is that barrier in the ear canal.') }
        ]
      },
      practice: {
        questions: [
          mc('b11rt-p1', 'find-error',
            q('Bạn nói: “Ráy tai là đồ dơ, càng lấy sạch càng khoẻ.” Nhầm ở đâu?', 'A friend says, “Earwax is dirt. The cleaner you scrape, the healthier.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Vậy cơ thể tốn công làm ra nó để làm gì?', 'Then why does the body bother making it?')],
              [q('Phải lấy bằng kim cho kĩ', 'It should say use a needle'), q('Kim gần màng nhĩ thì sao?', 'A needle near the eardrum?')],
              [q('Phải nói đó là mật ong của một bầy ong tí hon mướn tai mình làm nhà', 'It should say it is honey from a tiny swarm renting your ear as a home'), q('Có con ong nào bay ra không?', 'Has any bee flown out?')],
              [q('Nó che chở da ống tai; hết sạch thì tai khô, ngứa', 'It shields the canal skin; strip it all and the ear gets dry and itchy'), q('Lấy hết thì vi khuẩn cũng dễ vào hơn.', 'Without it germs get in more easily.'), true]
            ],
            q('Chỉ khi ráy làm nghe kém, đau hay ù thì mới cần lấy, và để bác sĩ làm.', 'Wax needs removing just when it dulls hearing, hurts or rings, and by a doctor.'),
            { svg: figP1, alt: q('Cái tai.', 'An ear.') }),
          mc('b11rt-p2', 'what-if',
            q('Giả sử da trong ống tai đứng yên một chỗ như da lòng bàn tay. Vài năm sau tai ra sao?', 'Suppose the canal skin stayed in place like the skin of your palm. What would the ear be like after some years?'),
            [
              [q('Sạch hơn bây giờ', 'Cleaner than now'), q('Da chết ở đó đi ra bằng đường nào?', 'How would dead skin get out?')],
              [q('Không khác gì', 'No different'), q('Ráy và da chết mỗi ngày đi đâu?', 'Where would each day’s wax and skin go?')],
              [q('Ráy và da chết ùn lại, bịt dần', 'Wax and dead skin pile up and block it'), q('Ống tai là ngõ cụt, chỉ có một lối ra.', 'The canal is a dead end with one way out.'), true],
              [q('Tai dài ra như tai thỏ để có thêm chỗ chứa, rồi phải mua nón có hai cái lỗ to', 'Ears grow long like a rabbit’s for storage, and hats need two big holes'), q('Tai có tự dài ra để chứa đồ không?', 'Do ears stretch for storage?')]
            ],
            q('Có bệnh làm da trong tai trôi sai đường, ùn lại thành khối, phải mổ. Hiếm, nhưng có thật.', 'In one real but rare illness, ear skin moves the wrong way, piles into a lump and needs surgery.'),
            { svg: figP2, alt: q('Ống tai.', 'An ear canal.') }),
          mc('b11rt-p3', 'explain',
            q('Người đeo tai nghe nhét tai cả ngày hay bị ù vì ráy hơn người khác. Vì sao?', 'People who wear in-ear buds all day get blocked by wax more than others. Why?'),
            [
              [q('Nhạc làm ráy sinh thêm', 'Music makes more wax'), q('Bài hát có chạm vào tuyến nào không?', 'Does a song touch any gland?')],
              [q('Nó chắn lối ra, còn dồn ráy ngược lại', 'They block the way out and press wax back'), q('Đường ra bị bít thì ráy ở lại.', 'With the exit shut, wax stays.'), true],
              [q('Pin tai nghe chảy ra', 'The battery leaks'), q('Ráy tai có làm từ pin không?', 'Is wax made of battery?')],
              [q('Tai nghe hút không khí ra hết', 'The buds suck out all the air'), q('Tai nghe có máy hút không?', 'Is there a pump in them?')]
            ],
            q('Cho tai nghỉ giữa giờ, lau sạch đầu tai nghe, đừng dùng chung, và vặn nhỏ thôi.', 'Give your ears breaks, wipe the tips, do not share them, and keep the volume low.'),
            { svg: figP3, alt: q('Tai nghe.', 'Earphones.') }),
          {
            id: 'b11rt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Da trong ống tai trôi ra ngoài 0,1 mm mỗi ngày. Từ màng nhĩ ra tới cửa tai dài 25 mm. Mất bao nhiêu ngày?', 'Canal skin drifts outwards by 0.1 mm a day. From eardrum to opening is 25 mm. How many days does it take?'),
            figure: { svg: figP4, alt: q('Cây thước.', 'A ruler.') },
            answer: 250, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 2.5, feedback: q('Con đang nhân. Đi chậm thì mất nhiều hay ít ngày?', 'You multiplied. Does slow travel take more days or fewer?') },
              { value: 24.9, feedback: q('Con trừ hai số. Phép nào cho biết có bao nhiêu bước nhỏ trong cả quãng?', 'You subtracted. Which operation tells how many small steps fit?') }
            ],
            wrongFeedback: q('Mỗi ngày đi một đoạn nhỏ. Có bao nhiêu đoạn như vậy?', 'Each day is one small step. How many steps are there?'),
            hint: q('Lấy quãng đường chia cho tốc độ.', 'Divide the distance by the speed.'),
            explain: q('Hơn tám tháng! Cái băng chuyền này chậm mà không bao giờ nghỉ.', 'Over eight months! This conveyor is slow but never stops.')
          },
          {
            id: 'b11rt-p5', type: 'order', kind: 'predict',
            prompt: q('Một mẩu ráy tai từ lúc sinh ra: xếp thứ tự.', 'The life of a bit of earwax: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tuyến tiết ra chất dầu', 'Glands release an oily stuff') },
              { text: q('Chất dầu trộn với da chết và bụi', 'It mixes with dead skin and dust') },
              { text: q('Da trôi dần, chở nó ra cửa tai', 'Moving skin carries it to the opening') },
              { text: q('Nó khô lại và rơi ra', 'It dries and falls out') }
            ],
            wrongFeedback: q('Phải có chất dầu đã.', 'The oily stuff comes first.'),
            hint: q('Tiết, trộn, chở, rơi.', 'Release, mix, carry, drop.'),
            explain: q('Nó thường rơi ra lúc con ngủ hay tắm, nên con không để ý.', 'It often drops out as you sleep or wash, so you never notice.')
          },
          mc('b11rt-p6', 'compute',
            q('Khám tai cho 360 học sinh. Cứ mười em thì một em có nút ráy. Một phần ba số em có nút bị nghe kém. Mấy em nghe kém?', 'In a check of 360 pupils, one in ten has a wax plug. A third of those hear less well. How many hear less well?'),
            [
              [q('12 em', '12 pupils'), q('Chia mười, rồi chia ba.', 'Divide by ten, then by three.'), true],
              [q('36 em', '36 pupils'), q('Đó là số em có nút ráy. Em nào cũng nghe kém sao?', 'Those are all with plugs. Does each hear poorly?')],
              [q('24 em', '24 pupils'), q('Đó là số em có nút mà vẫn nghe tốt.', 'Those have a plug yet still hear well.')],
              [q('120 em', '120 pupils'), q('Con lấy một phần ba của ai?', 'A third of whom?')]
            ],
            q('Vì vậy bạn hay hỏi “hả?” có khi không phải lơ đãng. Nhắc bạn đi kiểm tra tai.', 'So a friend who keeps saying “what?” may not be daydreaming. Suggest an ear check.'),
            { svg: figP6, alt: q('Ba học sinh.', 'Three pupils.') })
        ]
      },
      apply: {
        intro: q('Hạt cườm trong tai em, thang cuốn bị kẹt, và lời rủ của ông.', 'A bead in a small ear, a jammed escalator, and Grandpa’s invitation.'),
        questions: [
          mc('b11rt-a1', 'real-world',
            q('Em bốn tuổi nhét hạt cườm vào tai, chưa lấy ra được. Con làm gì?', 'A four-year-old has pushed a bead into their ear and it will not come out. What do you do?'),
            [
              [q('Dặn em đừng đụng vào, báo người lớn đưa đi khám', 'Tell the child not to touch it; have an adult take them to a doctor'), q('Nếu là pin cúc áo thì phải đi cấp cứu ngay.', 'If it is a button battery, go to emergency at once.'), true],
              [q('Lấy nhíp gắp thử', 'Try with tweezers'), q('Hạt tròn, trơn, gắp trượt thì nó đi đâu?', 'If tweezers slip on a round bead, where does it go?')],
              [q('Đổ nước vào cho trôi ra', 'Pour in water to float it out'), q('Con có chắc màng nhĩ còn lành và vật ấy không nở không?', 'Are you sure the eardrum is whole and it will not swell?')],
              [q('Nhét thêm một hạt bên tai kia cho cân, rồi khen em đeo bông tai đẹp nhất xóm', 'Add one to the other side for balance and praise the prettiest earrings on the street'), q('Vậy là mấy tai cần bác sĩ?', 'How many ears need a doctor then?')]
            ],
            q('Đừng la em. Bị la thì lần sau em giấu, mà giấu mới nguy.', 'Do not scold. A scolded child hides it next time, and hiding is the real danger.'),
            { svg: figA1, alt: q('Hạt cườm trong tai.', 'A bead in an ear.') }),
          mc('b11rt-a2', 'connect',
            q('Thang cuốn chở khách ra cửa. Một người quay đầu chen ngược vào, cả đám dồn cục. Giống điều gì trong bài?', 'An escalator carries shoppers to the exit. One turns and shoves back in, and everyone jams. What in the lesson is this like?'),
            [
              [q('Tuyến tiết ra chất dầu', 'Glands making oil'), q('Thang cuốn có tiết ra gì không?', 'Does an escalator release anything?')],
              [q('Ráy tai chặn bụi', 'Wax trapping dust'), q('Ở đây ai đang chặn bụi?', 'Who is catching dust here?')],
              [q('Lau vành tai bằng khăn', 'Wiping the outer ear'), q('Có ai lau gì không?', 'Is anyone wiping?')],
              [q('Dòng đang tự ra, đẩy ngược thì kẹt', 'A flow is leaving; push back and it jams'), q('Cứ để yên thì ai cũng ra được.', 'Left alone, everyone gets out.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: thang cuốn chạy bằng điện, còn da tai trôi đi nhờ tế bào mới mọc.', 'The picture breaks at one point: escalators run on power; ear skin moves because new cells grow.'),
            { svg: figA2, alt: q('Thang cuốn đi xuống.', 'An escalator going down.') }),
          {
            id: 'b11rt-a3', type: 'open', kind: 'explain',
            prompt: q('Ông rủ con ra tiệm hớt tóc lấy ráy tai cho “đã”, dùng bộ đồ chung cho mọi khách. Con nói gì?', 'Grandpa invites you to the barber’s for a pleasant ear cleaning, with one set of tools for all customers. What do you say?'),
            figure: { svg: figA3, alt: q('Cây móc ráy tai.', 'An ear pick.') },
            points: [
              q('Nói lễ phép, cảm ơn ông, không chê ông.', 'Be polite, thank Grandpa and do not mock him.'),
              q('Nêu lí do: dễ trầy, thủng màng nhĩ, đồ chung lây bệnh.', 'Give reasons: scratches, a torn eardrum, germs on shared tools.'),
              q('Gợi ý: hớt tóc thôi, hoặc nhờ bác sĩ nếu ông nghe kém.', 'Offer a haircut, or a doctor if Grandpa hears poorly.')
            ],
            model: q('Con nói: “Con cảm ơn ông, mình hớt tóc thôi ông nha.” Móc sâu dễ trầy da, lỡ tay là thủng màng nhĩ, mà đồ dùng chung có thể lây bệnh. Tai tự đẩy ráy ra được mà ông. Ông thấy ù hay nghe nhỏ thì cả nhà đưa ông đi bác sĩ, vừa êm vừa sạch.', 'I say, “Thank you, Grandpa. Let us just get haircuts.” Deep picking can scratch, one slip can tear the eardrum, and shared tools may pass on germs. Ears push wax out by themselves. If yours feel blocked or dull, we will take you to a doctor, gentle and clean.'),
            explain: q('Thói quen lâu năm khó bỏ ngay. Nói nhẹ nhàng thì người lớn dễ nghe hơn.', 'Old habits are hard to drop. Gentle words are easier to hear.')
          }
        ],
        mission: q('Trải tờ giấy lên bàn, đặt vài hạt gạo lên. Kéo giấy từ từ về phía con: gạo đi đâu? Rồi lấy đầu ngón tay đẩy ngược lại trong lúc kéo. Đoán trước gạo sẽ ra sao. Giống gì trong tai?', 'Lay a sheet of paper on a table with some rice grains on it. Pull the paper slowly towards you: where does the rice go? Then push back with a fingertip as you pull. Guess first what the rice will do. What is this like in the ear?')
      },
      review: {
        cards: [
          { id: 'b11rt-r1', front: q('Ráy tai làm từ gì?', 'What is earwax made of?'), back: q('Chất dầu từ tuyến và da chết.', 'Oil from glands and dead skin.') },
          { id: 'b11rt-r2', front: q('Ráy tự ra bằng cách nào?', 'How does wax leave by itself?'), back: q('Da ống tai trôi dần ra ngoài.', 'Canal skin moves outwards.') },
          { id: 'b11rt-r3', front: q('Vì sao không ngoáy tăm bông?', 'Why no cotton buds inside?'), back: q('Dồn ráy vào, dễ trầy, thủng màng nhĩ.', 'They pack wax in, scratch and may tear the eardrum.') },
          { id: 'b11rt-r4', front: q('Lau tai chỗ nào?', 'Where should you wipe?'), back: q('Chỉ vành tai bên ngoài.', 'Just the outer ear.') },
          { id: 'b11rt-r5', front: q('Khi nào đi khám?', 'When to see a doctor?'), back: q('Đau, chảy mủ, chảy máu, nghe kém.', 'Pain, pus, blood or dull hearing.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
