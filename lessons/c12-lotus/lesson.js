/* Lesson: c12-lotus — Lá sen: sáp là ester mạch dài, kị nước, gò nhỏ, tự làm sạch (Hoá học 12, ester và lipid, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-lotus/drop-lab'].model, D = M.draw;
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
  var GN = '#16a34a', LG = '#86efac', RD = '#dc2626', BL = '#60a5fa', DB = '#2563eb', YL = '#facc15', SK = '#fed7aa', GY = '#cbd5e1', DU = '#78350f';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function speck(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + DU + '"/>'; }
  function bumps() { return '<path d="M56,108 V98 Q64,78 72,98 Q80,78 88,98 Q96,78 104,98 Q112,78 120,98 Q128,78 136,98 Q144,78 152,98 V108 Z" fill="' + LG + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function leaf() { return '<ellipse cx="104" cy="70" rx="46" ry="30" fill="' + LG + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(leaf() + ball(92, 64, 9, BL) + ball(118, 76, 7, BL) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figWax = centred(rect(58, 84, 92, 20, LG, 2) + path('M66,82 L72,68 L66,54 L72,40 L66,26 M88,82 L94,68 L88,54 L94,40 L88,26 M110,82 L116,68 L110,54 L116,40 L110,26 M132,82 L138,68 L132,54 L138,40 L132,26', '#a16207', 5), 96);
  var figPull = centred(ball(104, 62, 40, '#dbeafe') + path('M104,36 V54 M97,47 L104,55 L111,47 M104,88 V70 M97,77 L104,69 L111,77 M78,62 H96 M89,55 L97,62 L89,69 M130,62 H112 M119,55 L111,62 L119,69', DB, 4), 96);
  var figBumps = centred(bumps() + ball(104, 53, 34, BL), 96);

  /* learning part 2 */
  var figRoll = centred('<path d="M56,54 L152,98 V108 H56 Z" fill="' + LG + '" stroke="' + INK + '" stroke-width="3"/>' + ball(92, 48, 18, BL) + path('M118,44 Q138,48 144,68 M134,60 L145,70 L151,56', INK, 4), 96);
  var figDust = centred(rect(56, 90, 96, 16, LG, 2) + ball(88, 64, 24, BL) + speck(80, 56) + speck(94, 52) + speck(92, 74) + speck(126, 85) + speck(142, 85), 96);
  var figClean = centred(leaf() + path('M84,70 L98,84 L126,54', '#ffffff', 8), 96);

  /* learning part 3 */
  var figCopy = centred('<path d="M80,30 L94,22 Q104,34 114,22 L128,30 L150,52 L136,66 L128,58 V106 H80 V58 L72,66 L58,52 Z" fill="' + DB + '" stroke="' + INK + '" stroke-width="4"/>' + ball(96, 74, 6, '#ffffff') + ball(114, 88, 6, '#ffffff'), 96);
  var figSpray = centred(rect(66, 44, 34, 62, GY, 4) + rect(76, 30, 14, 14, RD, 2) + path('M100,34 L118,24 M102,38 H124 M100,42 L118,52', DB, 4) + path('M128,68 L150,90 M150,68 L128,90', RD, 7), 91);

  /* questions */
  var figC1 = card('<path d="M90,18 H106 V34 L118,48 V104 H78 V48 L90,34 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(56, 84, 96, 20, LG, 2) + '<path d="M66,20 L116,72" fill="none" stroke="' + INK + '" stroke-width="22" stroke-linecap="round"/><path d="M66,20 L116,72" fill="none" stroke="' + SK + '" stroke-width="15" stroke-linecap="round"/>' + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(70, 26, 68, 76, '#e0f2fe', 3) + path('M84,86 L122,42 M100,88 L126,58', '#ffffff', 5) + sep(172) + ques(286, 84), 126);
  var figP2 = card(ball(82, 74, 20, '#ffffff') + ball(114, 80, 15, '#ffffff') + ball(104, 46, 15, '#ffffff') + ball(130, 54, 9, '#ffffff') + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(104, 64, 34, '#e2e8f0') + path('M86,50 Q94,40 106,40', '#ffffff', 7) + sep(172) + ques(286, 84), 126);
  var figP4 = card(ball(104, 64, 34, BL) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(62, 44, 84, 46, YL, 6) + path('M76,58 H132 M76,74 H118', '#a16207', 4) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(68, 48, 30, 56, GY, 4) + rect(77, 36, 12, 12, RD, 2) + path('M98,40 L116,30 M100,44 H122 M98,48 L116,58', DB, 4) + ball(136, 82, 14, SK) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M58,46 H150', '#92400e', 12) + path('M78,50 V88 M130,50 V88', '#92400e', 10) + path('M54,98 Q70,90 86,98 Q102,106 118,98 Q134,90 152,98', DU, 5) + sep(172) + ques(286, 84), 126);
  var figA3 = card('<path d="M80,30 L94,22 Q104,34 114,22 L128,30 L150,52 L136,66 L128,58 V106 H80 V58 L72,66 L58,52 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figSummary = centred(bumps() + ball(104, 53, 34, BL), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-lotus',
    version: 1,
    minutes: 45,
    summary: q('Lá sen có gò tí hon phủ sáp kị nước. Giọt nước chỉ chạm đỉnh gò nên vo tròn, lăn đi và cuốn theo bụi. Chà mạnh hay xà phòng làm mất tài ấy.', 'A lotus leaf has tiny bumps coated in water-hating wax. Drops touch just the tips, so they bead, roll off and take dust along. Rubbing or soap ruins it.'),
    terms: [q('hiệu ứng lá sen', 'lotus effect'), q('kị nước', 'hydrophobic'), q('sáp', 'wax'), q('sức căng bề mặt', 'surface tension')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nghịch Lý Thú Vị', verified: '2026-12-27', title: q('Hiệu ứng lá sen là gì?', 'What is the lotus effect? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=W0lyp6sdAa4' },
      { kind: 'video', lang: 'en', source: 'Stories behind them', verified: '2026-12-27', title: q('Vì sao lá sen tự làm sạch? (tiếng Anh)', 'Why lotus leaves clean themselves'), url: 'https://www.youtube.com/watch?v=SClXUxofq3U' }
    ],
    steps: {
      hook: {
        scenario: q('Hôm qua gió tung bụi đường, lá sen nào cũng xám xịt. Đêm mưa. Sáng nay Lan ra hồ: lá xanh bóng như ai vừa lau. Vài giọt nước còn đọng, tròn như viên bi, chạm nhẹ là chạy vòng vòng.', 'Yesterday the wind blew road dust over every lotus leaf. It rained at night. This morning the leaves gleam as if freshly wiped. A few drops remain, round as marbles, racing about at a touch.'),
        prompt: q('Sao lá sen không ướt mà còn tự sạch?', 'Why does the leaf stay dry and clean itself?'),
        figure: { svg: figHook, alt: q('Lá sen có giọt nước.', 'A lotus leaf with drops.') },
        options: [
          { text: q('Lá hút hết nước và bụi vào trong', 'The leaf drinks up both water and dust') },
          { text: q('Cá trong hồ lên liếm sạch', 'Fish come up and lick it clean') },
          { text: q('Mặt lá có lớp phủ rất đặc biệt', 'The leaf has a very special coat') }
        ],
        answer: 2,
        reveal: q('Mặt lá phủ một lớp sáp không ưa nước, lại nổi đầy gò nhỏ xíu mắt không thấy. Nước nằm trên đỉnh gò, bên dưới là không khí, nên không bám được. Lá rung nhẹ là giọt lăn đi, gặp bụi thì mang theo luôn.', 'The leaf wears a coat of wax that water dislikes, dotted with bumps too small to see. Water perches on the tips with air below, so it cannot cling. A slight shake sends the drop rolling, and any dust it meets goes along.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-lotus/drop-lab',
        tasks: [
          { id: 'c12sn-t1', auto: true, text: q('Mở Giọt nước ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What becomes of the drop. Get 4 cases right on the first guess.') },
          { id: 'c12sn-t2', auto: true, text: q('Mở Lá còn tài không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Has the leaf kept its trick. Get 4 cases right on the first guess.') },
          { id: 'c12sn-t3', auto: false, text: q('Nhỏ một giọt nước lên tay, lên áo mưa, lên giấy. Giọt nào tròn nhất? Kể rồi đánh dấu.', 'Put a drop of water on your hand, a raincoat and some paper. Which drop is roundest? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao nước không bám', 'Why water will not cling'), items: [
              { svg: figWax, alt: q('Mạch sáp trên mặt lá.', 'Wax chains on the leaf.'), text: q('Mặt lá phủ **sáp**: phân tử có **mạch carbon rất dài**, **kị nước**, họ hàng với chất béo.', 'The leaf is coated in **wax**: molecules with **very long carbon chains** that are **hydrophobic**, cousins of fats.') },
              { svg: figPull, alt: q('Các phân tử nước hút nhau.', 'Water molecules pulling together.'), text: q('Phân tử nước **hút nhau** mạnh hơn hút sáp, nên giọt nước **co tròn** lại.', 'Water molecules **pull on each other** more than on wax, so the drop **draws into a ball**.') },
              { svg: figBumps, alt: q('Giọt nước trên đỉnh các gò.', 'A drop on top of bumps.'), text: q('Mặt lá có vô số **gò tí hon**. Giọt nước chỉ **chạm đỉnh gò**, bên dưới là **không khí**.', 'The leaf has countless **tiny bumps**. A drop **touches the tips**, with **air** underneath.') }
          ] },
          { type: 'check', question: mc('c12sn-c1', 'predict',
            q('Nước lên lá sen thì vo tròn. Giờ Lan nhỏ một giọt dầu ăn lên lá. Chuyện gì xảy ra?', 'Water beads up on a lotus leaf. Now Lan puts a drop of cooking oil on it. What happens?'),
            [
              [q('Dầu cũng vo tròn rồi lăn', 'Oil beads and rolls too'), q('Dầu với sáp có ưa nhau không?', 'Do oil and wax like each other?')],
              [q('Dầu loang ra, bám vào lá', 'Oil spreads and clings'), q('Dầu và sáp đều có mạch carbon dài, hợp nhau lắm.', 'Oil and wax both have long carbon chains and get on well.'), true],
              [q('Dầu bốc khói', 'Oil starts to smoke'), q('Có ai đốt nóng không?', 'Is anyone heating it?')],
              [q('Lá sen tưởng sắp bị đem chiên, hoảng quá cuộn tròn lại rồi lặn một hơi xuống đáy hồ', 'The leaf thinks it is about to be fried, rolls up in panic and dives to the bottom'), q('Lá có biết sợ không?', 'Can a leaf be scared?')]
            ],
            q('Vì vậy dầu loang ra hồ rất hại: lá dính dầu thì mất tài chống nước.', 'That is why oil spilt on a pond is so harmful: oily leaves can no longer shed water.'),
            { svg: figC1, alt: q('Chai dầu ăn.', 'A bottle of cooking oil.') }) },
          { type: 'chain', title: q('Tự rửa bằng mưa', 'Washed by the rain'), items: [
              { svg: figRoll, alt: q('Giọt nước lăn trên lá nghiêng.', 'A drop rolling on a tilted leaf.'), text: q('Chạm rất ít nên **dính rất yếu**. Lá **nghiêng một chút** là giọt nước **lăn đi**.', 'So little contact means **very weak sticking**. A **slight tilt** and the drop **rolls away**.') },
              { svg: figDust, alt: q('Giọt nước cuốn bụi.', 'A drop picking up dust.'), text: q('Bụi cũng chỉ nằm **trên đỉnh gò**. Giọt lăn qua, bụi **dính vào nước** rồi đi theo.', 'Dust also rests **on the tips**. As a drop rolls by, dust **sticks to the water** and leaves.') },
              { svg: figClean, alt: q('Lá sạch.', 'A clean leaf.'), text: q('Lá sạch thì **đón nắng** tốt hơn, và **nấm, vi khuẩn** khó bám hơn.', 'A clean leaf **catches more light**, and **fungi and bacteria** find it harder to settle.') }
          ] },
          { type: 'check', question: mc('c12sn-c2', 'explain',
            q('Lan chà mạnh ngón tay lên một chỗ trên lá sen. Nhỏ nước vào đó, giọt bẹt ra và bám lại. Vì sao?', 'Lan rubs one spot of a lotus leaf hard with a finger. A drop put there flattens and sticks. Why?'),
            [
              [q('Ngón tay làm lá nóng quá', 'The finger overheated the leaf'), q('Tay có nóng tới mức ấy không?', 'Is a finger that hot?')],
              [q('Lá bị đau nên không làm việc', 'The leaf is hurt and stops working'), q('Chống nước là nhờ cây ra sức, hay nhờ bề mặt?', 'Is it the plant’s effort, or the surface?')],
              [q('Lớp sáp và gò nhỏ bị chà bẹp', 'The wax and bumps got crushed'), q('Mặt lá ở đó giờ gần như phẳng.', 'The surface there is now almost flat.'), true],
              [q('Giọt nước ngửi thấy mùi tay Lan, thích quá nên quyết định ở lại chơi tới chiều mới về', 'The drop smells Lan’s hand, loves it and decides to stay and play till evening'), q('Giọt nước có mũi không?', 'Has a drop got a nose?')]
            ],
            q('Lá còn non có thể tiết sáp bù lại. Vết hỏng nhỏ có khi lành sau ít ngày.', 'A growing leaf can lay down new wax, so small damage may mend in some days.'),
            { svg: figC2, alt: q('Ngón tay chà lên lá.', 'A finger rubbing a leaf.') }) },
          { type: 'chain', title: q('Người bắt chước lá', 'People copy the leaf'), items: [
              { svg: figCopy, alt: q('Áo có giọt nước.', 'A jacket with drops.'), text: q('Người ta làm **sơn tường, vải, kính** có lớp phủ **nhám và kị nước**. Chúng **mòn dần**.', 'People make **paints, fabrics and glass** with **rough, hydrophobic** coats. They **wear away**.') },
              { svg: figSpray, alt: q('Bình xịt và dấu cấm.', 'A spray can and a cross.'), text: q('**Bình xịt chống thấm** hít vào có thể **hại phổi**. Người lớn xịt, và chỉ **ngoài trời**.', '**Waterproofing spray** can **harm lungs** if inhaled. An adult sprays it, and always **outdoors**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ gò trơn. Thật ra trên mỗi gò còn có vô số ống sáp nhỏ hơn nữa, nên nhám hai tầng.', 'We draw smooth bumps. In fact each bump bristles with far smaller wax tubes, so it is rough twice over.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: bề mặt này ưa nước hay kị nước, và giọt nước chạm nhiều hay ít?', 'Ask: does this surface like water, and how much of the drop touches it?') },
        keyPoints: [
          { svg: figBumps, alt: q('Sáp và gò nhỏ giữ giọt nước tròn.', 'Wax and bumps keep the drop round.'), text: q('Bên dưới là không khí.', 'There is air underneath.') },
          { svg: figDust, alt: q('Giọt lăn đi mang theo bụi.', 'A rolling drop takes dust along.'), text: q('Mưa là đủ rửa lá.', 'Rain is enough to wash it.') },
          { svg: figSpray, alt: q('Lớp phủ nhân tạo mòn, và cần dùng an toàn.', 'Man-made coats wear off and need care.'), text: q('Đừng xịt trong phòng.', 'Never spray indoors.') }
        ],
        links: [
          { lesson: 'c12-ester', note: q('Con đã biết ester là gì. Sáp là ester của acid béo và một alcohol mạch dài.', 'You know what esters are. A wax is the ester of a fatty acid and a long-chain alcohol.') }
        ]
      },
      practice: {
        questions: [
          mc('c12sn-p1', 'find-error',
            q('Bạn nói: “Lá sen không dính nước vì nó trơn láng như kính.” Nhầm ở đâu?', 'A friend says, “Water does not stick to a lotus leaf because it is as smooth as glass.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Nước trên kính sạch thì lăn hay loang?', 'Does water roll or spread on clean glass?')],
              [q('Phải nói là trơn như băng', 'It should say as smooth as ice'), q('Trơn hơn nữa có đúng hơn không?', 'Would smoother be any truer?')],
              [q('Phải nói là lá sen bật quạt nhỏ dưới gân lá, thổi giọt nước bay lơ lửng cả ngày', 'It should say tiny fans under the veins keep drops floating all day'), q('Lá có cắm điện không?', 'Is the leaf plugged in?')],
              [q('Dưới kính hiển vi, mặt lá gồ ghề lại có sáp', 'Under a microscope it is rough, and waxy too'), q('Mắt thường không thấy các gò ấy.', 'The bumps are too small for the naked eye.'), true]
            ],
            q('Các gò chỉ cao chừng một phần trăm milimét. Ngón tay sờ vẫn thấy mịn.', 'The bumps are about a hundredth of a millimetre high, so it still feels soft.'),
            { svg: figP1, alt: q('Tấm kính.', 'A pane of glass.') }),
          mc('c12sn-p2', 'what-if',
            q('Giả sử một hôm trời mưa toàn nước xà phòng. Lá sen sẽ ra sao?', 'Suppose one day it rains soapy water. How would the lotus leaf fare?'),
            [
              [q('Sạch bóng hơn mọi ngày', 'Cleaner than ever'), q('Nước xà phòng còn vo tròn được không?', 'Can soapy water still form beads?')],
              [q('Chẳng khác gì', 'No different'), q('Xà phòng làm gì với sức căng của nước?', 'What does soap do to water’s surface tension?')],
              [q('Bị ướt đẫm, nước bám khắp lá', 'It gets soaked and stays wet'), q('Xà phòng làm nước dễ loang và bám vào sáp.', 'Soap lets water spread and cling to wax.'), true],
              [q('Lá sẽ xin thêm khăn tắm, nghêu ngao hát rồi trách ếch sao không kì lưng giùm cho sạch', 'It would ask for a towel, sing in the shower and scold the frogs for not scrubbing its back'), q('Lá có biết hát không?', 'Can a leaf sing?')]
            ],
            q('Nước giặt đổ ra ao hồ hại lá, hại cả cá và côn trùng đi trên mặt nước.', 'Washing water poured into ponds harms leaves, fish and the insects that walk on water.'),
            { svg: figP2, alt: q('Bọt xà phòng.', 'Soap bubbles.') }),
          mc('c12sn-p3', 'explain',
            q('Nhìn nghiêng, đáy giọt nước trên lá sen sáng lấp lánh như bạc. Màu bạc ấy từ đâu?', 'Seen from the side, the bottom of a drop on a lotus leaf shines like silver. Where does the silver come from?'),
            [
              [q('Lá sen có bạc thật', 'There is real silver in the leaf'), q('Lau khô thì màu bạc còn không?', 'Is it still silver once dry?')],
              [q('Ánh sáng dội lại ở lớp khí mỏng dưới giọt', 'Light bounces off the thin air layer below'), q('Từ nước ra khí, tia sáng xiên bị phản xạ gần hết.', 'Going from water to air, slanted light is mostly reflected.'), true],
              [q('Nước hồ có pha sơn', 'The pond water has paint in it'), q('Múc nước ấy vào ly thì có màu bạc không?', 'Is it silver in a glass?')],
              [q('Giọt nước bị đông đá', 'The drop has frozen'), q('Nó đang lăn, vậy là lỏng hay rắn?', 'It is rolling: liquid or solid?')]
            ],
            q('Màu bạc là bằng chứng: dưới giọt nước thật sự có không khí.', 'The silver is evidence that there really is air under the drop.'),
            { svg: figP3, alt: q('Giọt nước ánh bạc.', 'A silvery drop.') }),
          {
            id: 'c12sn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giọt nước che 25 mm² mặt lá. Nhưng nó chỉ thật sự chạm vào 0,6% chỗ ấy. Phần chạm rộng bao nhiêu mm²?', 'A drop covers 25 mm² of leaf. Yet it truly touches just 0.6% of that. How many mm² does it touch?'),
            figure: { svg: figP4, alt: q('Giọt nước tròn.', 'A round drop.') },
            answer: 0.15, tolerance: 0, unit: q('mm²', 'mm²'),
            commonErrors: [
              { value: 15, feedback: q('Con quên chia cho một trăm. Phần trăm nghĩa là gì?', 'You forgot to divide by a hundred. What does percent mean?') },
              { value: 41.7, feedback: q('Phần chạm có thể rộng hơn cả giọt nước không?', 'Can the touching part be larger than the drop?') }
            ],
            wrongFeedback: q('Đổi phần trăm ra số thập phân trước.', 'Turn the percentage into a decimal first.'),
            hint: q('Nhân diện tích che với tỉ lệ chạm.', 'Multiply the covered area by the fraction touching.'),
            explain: q('Nhỏ hơn đầu cây kim. Vì vậy lá chỉ hơi nghiêng là giọt lăn đi.', 'Smaller than a pinhead. So the slightest tilt sends the drop rolling.')
          },
          {
            id: 'c12sn-p5', type: 'order', kind: 'predict',
            prompt: q('Mưa rơi trên lá đầy bụi: xếp thứ tự.', 'Rain on a dusty leaf: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Giọt mưa rơi xuống lá', 'A raindrop lands on the leaf') },
              { text: q('Nước vo tròn trên đỉnh các gò', 'Water beads on top of the bumps') },
              { text: q('Lá nghiêng, giọt lăn qua đám bụi', 'The leaf tilts and the drop rolls over dust') },
              { text: q('Bụi theo giọt nước rơi xuống hồ', 'Dust drops into the pond with the water') }
            ],
            wrongFeedback: q('Nước tới trước.', 'Water comes first.'),
            hint: q('Rơi, vo, lăn, cuốn.', 'Land, bead, roll, carry.'),
            explain: q('Trên lá thường, nước chảy loang nên bụi ở lại thành vệt.', 'On an ordinary leaf the water spreads and leaves dust behind in streaks.')
          },
          mc('c12sn-p6', 'compute',
            q('Một loại sáp là ester của acid C₁₅H₃₁COOH và alcohol C₃₀H₆₁OH. Mỗi phân tử sáp có bao nhiêu nguyên tử carbon?', 'One wax is the ester of the acid C₁₅H₃₁COOH and the alcohol C₃₀H₆₁OH. How many carbon atoms are in each wax molecule?'),
            [
              [q('46 nguyên tử', '46 atoms'), q('Mười lăm, thêm một ở nhóm COO, thêm ba mươi.', 'Fifteen, plus one in the COO group, plus thirty.'), true],
              [q('45 nguyên tử', '45 atoms'), q('Nhóm COO có carbon nào không?', 'Is there a carbon in the COO group?')],
              [q('30 nguyên tử', '30 atoms'), q('Đó mới là phần alcohol.', 'That is the alcohol part.')],
              [q('92 nguyên tử', '92 atoms'), q('Con vừa đếm nguyên tử gì?', 'Which atoms did you count?')]
            ],
            q('Toàn mạch dài kị nước, chỉ có một nhóm ester nhỏ. Sáp ong có nhiều loại này.', 'Long water-hating chains with one small ester group. Beeswax is rich in this kind.'),
            { svg: figP6, alt: q('Miếng sáp vàng.', 'A yellow block of wax.') })
        ]
      },
      apply: {
        intro: q('Bình xịt trong phòng kín, đôi guốc trên bùn, và một lời quảng cáo.', 'A spray can in a closed room, clogs in mud, and an advert.'),
        questions: [
          mc('c12sn-a1', 'real-world',
            q('Trong phòng ngủ đóng cửa, anh đang xịt bình chống thấm lên giày. Con ngồi cạnh thấy tức ngực, ho. Con làm gì?', 'In a closed bedroom your brother sprays waterproofer on his shoes. Beside him you cough and your chest feels tight. What do you do?'),
            [
              [q('Bảo anh ngưng, cả hai ra chỗ thoáng, báo người lớn', 'Tell him to stop, both go to fresh air and tell an adult'), q('Khó thở thì gọi 115 ngay, mang theo tên bình xịt.', 'If breathing is hard, call 115 at once and have the product name ready.'), true],
              [q('Ngồi yên chờ hết mùi', 'Sit still until the smell goes'), q('Trong lúc chờ, con hít thêm gì?', 'What do you breathe in while waiting?')],
              [q('Bật quạt thổi khắp phòng', 'Turn on a fan to spread it about'), q('Hạt sương bay đi đâu nếu cửa đóng?', 'With the door shut, where does the mist go?')],
              [q('Xin anh xịt luôn cho con một lớp, để từ nay khỏi tắm, mưa xuống là tự sạch như lá sen', 'Ask him to spray you too, so you never need a bath and rain keeps you clean like a lotus'), q('Chất ấy có dành cho da và phổi không?', 'Is it meant for skin and lungs?')]
            ],
            q('Sương chống thấm có thể làm hại phổi. Nhãn thường ghi: chỉ dùng ngoài trời.', 'Waterproofing mist can harm the lungs. Labels often say: use outdoors.'),
            { svg: figA1, alt: q('Bình xịt trong phòng.', 'A spray can in a room.') }),
          mc('c12sn-a2', 'connect',
            q('Bà đi guốc gỗ qua sân bùn: chỉ hai thanh guốc chạm bùn, nhấc chân nhẹ hơn đi dép bệt. Giống điều gì trong bài?', 'Grandma crosses a muddy yard in wooden clogs. Just two bars touch the mud, and her feet lift more easily than in flat sandals. What in the lesson is this like?'),
            [
              [q('Dầu hợp với sáp', 'Oil gets on with wax'), q('Trong bùn có dầu không?', 'Is there oil in the mud?')],
              [q('Bụi trôi theo nước', 'Dust leaving with water'), q('Guốc có cuốn bùn đi cho sạch không?', 'Do clogs carry the mud away?')],
              [q('Sáp là một ester', 'Wax is an ester'), q('Guốc làm bằng gì?', 'What are the clogs made of?')],
              [q('Chạm ít chỗ thì ít bị níu lại', 'Fewer contact points, less clinging'), q('Diện tích tiếp xúc nhỏ thì lực dính nhỏ.', 'A small contact area means a small sticking force.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: guốc vẫn dính bùn, còn lá sen có thêm sáp nên nước không bám.', 'The picture breaks at one point: clogs still get muddy, while the leaf’s wax keeps water from clinging.'),
            { svg: figA2, alt: q('Đôi guốc trên bùn.', 'A clog on mud.') }),
          {
            id: 'c12sn-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn khoe quảng cáo: “Xịt lớp phủ lá sen lên áo, cả đời khỏi giặt!” và muốn góp tiền mua. Con nói gì?', 'A friend shows an advert: “Lotus coating for shirts, never wash again!” and wants to chip in to buy it. What do you say?'),
            figure: { svg: figA3, alt: q('Cái áo trắng.', 'A white shirt.') },
            points: [
              q('Lớp phủ có thật nhưng mòn dần khi mặc, chà, giặt.', 'Such coatings are real but wear off with use and washing.'),
              q('Mồ hôi, dầu da vẫn bám bên trong, áo vẫn phải giặt.', 'Sweat and skin oil still build up inside, so shirts need washing.'),
              q('Đọc nhãn, hỏi người lớn, đừng tin chữ “cả đời”.', 'Read the label, ask an adult, doubt the word “never”.')
            ],
            model: q('Con nói: “Lớp phủ kiểu lá sen có thật, nhưng không có chuyện cả đời.” Mặc rồi chà vài lần là mòn. Mồ hôi và dầu da nằm bên trong áo thì nó cũng không lo được. Mình đọc nhãn, hỏi ba mẹ, coi người ta nói xịt ở đâu cho an toàn đã.', 'I say, “Lotus-style coatings are real, but not for life.” Wearing and rubbing wear them away. Nor can they deal with sweat and skin oil inside the shirt. Let us read the label, ask our parents and see where it is safe to spray first.'),
            explain: q('Lá sen thật thì tự tiết sáp mới. Cái áo không làm được vậy.', 'A real lotus leaf makes fresh wax. A shirt cannot.')
          }
        ],
        mission: q('Xin một lá bắp cải tươi. Nhỏ nước lên, nghiêng thử, coi giọt lăn hay bám. Chà mạnh một chỗ rồi nhỏ lại. Đoán trước chỗ nào khác đi. Rắc chút tiêu xem nước có cuốn không.', 'Ask for a fresh cabbage leaf. Drip water on it, tilt it and see whether drops roll or cling. Rub one spot hard and try again. Guess first what will change. Add a pinch of pepper and see if the water takes it.')
      },
      review: {
        cards: [
          { id: 'c12sn-r1', front: q('Sáp thuộc loại hợp chất nào?', 'What kind of compound is wax?'), back: q('Ester mạch dài.', 'A long-chain ester.') },
          { id: 'c12sn-r2', front: q('Vì sao giọt nước vo tròn?', 'Why does water bead?'), back: q('Nước hút nhau mạnh hơn hút sáp.', 'Water pulls on itself more than on wax.') },
          { id: 'c12sn-r3', front: q('Dưới giọt nước có gì?', 'What is under the drop?'), back: q('Đỉnh các gò và không khí.', 'The tips of bumps, and air.') },
          { id: 'c12sn-r4', front: q('Lá sạch nhờ đâu?', 'How does the leaf get clean?'), back: q('Giọt lăn cuốn bụi đi.', 'Rolling drops carry dust away.') },
          { id: 'c12sn-r5', front: q('Điều gì làm lá mất tài ấy?', 'What ruins the trick?'), back: q('Chà xát, dầu, xà phòng.', 'Rubbing, oil and soap.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
