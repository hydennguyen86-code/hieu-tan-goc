/* Lesson: p11-loadcell — Cân điện tử: lá điện trở, R = ρl/S, mạch cầu (Vật lí 11, dòng điện, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-loadcell/scale-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', AL = '#cbd5e1', EG = '#fde68a';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function egg(x, y) { return '<path d="M' + x + ',' + (y - 17) + ' C' + (x + 8) + ',' + (y - 17) + ' ' + (x + 14) + ',' + (y - 5) + ' ' + (x + 14) + ',' + (y + 3) + ' C' + (x + 14) + ',' + (y + 11) + ' ' + (x + 8) + ',' + (y + 15) + ' ' + x + ',' + (y + 15) + ' C' + (x - 8) + ',' + (y + 15) + ' ' + (x - 14) + ',' + (y + 11) + ' ' + (x - 14) + ',' + (y + 3) + ' C' + (x - 14) + ',' + (y - 5) + ' ' + (x - 8) + ',' + (y - 17) + ' ' + x + ',' + (y - 17) + ' Z" fill="' + EG + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function scale(x) { return rect(x, 74, 74, 7, AL, 3) + rect(x + 8, 81, 58, 13, '#fff', 3); }
  function foil(x, y) { return path('M' + x + ',' + y + ' H' + (x + 8) + ' V' + (y - 14) + ' H' + (x + 16) + ' V' + (y + 14) + ' H' + (x + 24) + ' V' + (y - 14) + ' H' + (x + 32) + ' V' + (y + 14) + ' H' + (x + 40) + ' V' + (y - 14) + ' H' + (x + 48) + ' V' + y + ' H' + (x + 56), OR, 3.5); }
  function bent(k) { return path('M64,60 Q100,58 142,' + (60 + k), AL, 13) + rect(56, 42, 9, 48, INK, 1); }
  function bridge() { return path('M100,30 L134,62 L100,94 L66,62 L100,30', INK, 3) + rect(75, 40, 14, 12, '#fdba74', 2, INK, 2.5) + rect(111, 40, 14, 12, '#93c5fd', 2, INK, 2.5) + rect(75, 72, 14, 12, '#93c5fd', 2, INK, 2.5) + rect(111, 72, 14, 12, '#fdba74', 2, INK, 2.5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(egg(97, 56) + scale(60) + sep(156) + big(278, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figBend = centred(bent(18) + path('M140,30 V56 M133,49 L140,56 L147,49', RD, 4), 98);
  var figFoil = centred(foil(70, 64), 102);
  var figStretch = centred(path('M62,46 H140', OR, 9) + path('M62,82 H156', OR, 4), 92);

  /* learning part 2 */
  var figSmall = centred(path('M62,92 V60 M76,92 V60 M90,92 V60 M104,92 V60 M118,92 V60', GY, 9) + path('M136,92 V59', RD, 9), 101);
  var figBridge = centred(bridge(), 100);
  var figRead = centred(path('M58,64 H80 M74,58 L80,64 L74,70', INK, 3.5) + '<path d="M86,42 L118,64 L86,86 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M120,64 H132', INK, 3.5) + rect(134, 50, 28, 28, '#dcfce7', 4), 90);

  /* learning part 3 */
  var figTare = centred('<path d="M68,48 H126 Q124,72 97,72 Q70,72 68,48 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + scale(60), 103);
  var figOver = centred(bent(34) + path('M110,34 L118,46 L112,52 L122,62', RD, 3.5), 99);

  /* questions */
  var figC1 = card(foil(70, 64) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figC2 = card(ball(80, 60, 13, '#fde047') + path('M80,38 V32 M80,82 V88 M58,60 H54 M102,60 H108 M64,44 L60,40 M96,44 L100,40 M64,76 L60,80 M96,76 L100,80', OR, 3) + rect(122, 40, 9, 46, '#fca5a5', 4) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figP1 = card('<path d="M68,48 H126 Q124,72 97,72 Q70,72 68,48 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + scale(60) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figP2 = card(ball(92, 62, 28, '#e7e5e4') + ball(82, 54, 5, AL) + ball(102, 70, 6, AL) + ball(98, 48, 3, AL) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figP3 = card(rect(66, 56, 66, 12, AL, 3) + path('M58,84 V70 M68,84 V74 M78,84 V74 M88,84 V74 M98,84 V74 M108,84 V74 M118,84 V74 M128,84 V74 M138,84 V70 M56,88 H142', '#a16207', 4) + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figP4 = card(rect(74, 52, 46, 24, '#fdba74', 3) + path('M58,64 H72 M122,64 H138', INK, 4) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M62,34 V92 H148', INK, 3) + path('M64,90 L142,40', GN, 5) + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figA1 = card(ball(84, 58, 10, '#fb923c') + ball(106, 58, 10, '#fb923c') + scale(60) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figA2 = card(path('M58,40 H88 L98,54 H146 M58,88 H88 L98,74 H146', INK, 4) + ball(72, 64, 6, BL) + ball(118, 64, 6, BL) + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figA3 = card(ball(97, 32, 7, '#fcd9b6') + path('M97,40 V54 M86,46 H108 M97,54 L88,64 M97,54 L106,64', INK, 3.5) + scale(60) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figSummary = centred(bent(18) + path('M140,30 V56 M133,49 L140,56 L147,49', RD, 4), 98);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-loadcell',
    version: 1,
    minutes: 45,
    summary: q('Vật đè làm thanh kim loại cong một chút. Lá dán trên đó dài ra hay ngắn lại nên đổi điện trở. Mạch cầu biến thay đổi ấy thành số.', 'A load bends a metal bar slightly. Foils glued on it stretch or shrink and change resistance. A bridge circuit turns that into a number.'),
    terms: [q('điện trở', 'resistance'), q('lá điện trở', 'strain gauge'), q('mạch cầu', 'bridge circuit'), q('biến dạng đàn hồi', 'elastic deformation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cân điện tử Quốc Thịnh', verified: '2026-12-27', title: q('Cân điện tử hoạt động như thế nào?', 'How do electronic scales work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=H6atDPz9ITA' },
      { kind: 'video', lang: 'en', source: 'Kiankiankian ken', verified: '2026-12-27', title: q('Cân điện tử đo khối lượng thế nào (tiếng Anh)', 'How a digital scale measures weight'), url: 'https://www.youtube.com/watch?v=vmQam_d8mA4' }
    ],
    steps: {
      hook: {
        scenario: q('Đặt quả trứng lên cân bếp, nó hiện 58 g. Tháo ra không thấy lò xo hay kim, chỉ có một thanh nhôm dán mấy lá mỏng.', 'Put an egg on a kitchen scale and it says 58 g. Inside there is no spring or needle, just an aluminium bar with thin foils glued on.'),
        prompt: q('Thanh nhôm báo tin bằng cách nào?', 'How does the bar pass on the news?'),
        figure: { svg: figHook, alt: q('Quả trứng trên cân.', 'An egg on a scale.') },
        options: [
          { text: q('Nó kêu to hay nhỏ', 'By how loudly it creaks') },
          { text: q('Nó nóng lên nhiều hay ít', 'By how warm it gets') },
          { text: q('Nó cong, lá dán đổi điện trở', 'It bends and the foils’ resistance shifts') }
        ],
        answer: 2,
        reveal: q('Quả trứng làm thanh nhôm cong một chút, mắt không thấy được. Lá dán trên thanh bị kéo dài hay ép ngắn, nên điện trở đổi theo. Mạch điện so các lá với nhau, phóng to chênh lệch rồi đổi ra gam.', 'The egg bends the bar by an amount too small to see. Foils on it are stretched or squeezed, so their resistance shifts. A circuit compares the foils, magnifies the difference and turns it into grams.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-loadcell/scale-lab',
        tasks: [
          { id: 'p11lc-t1', auto: true, text: q('Mở Lá dán đổi ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What the foil does. Get 4 cases right on the first guess.') },
          { id: 'p11lc-t2', auto: true, text: q('Mở Số này đúng không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is the number right. Get 4 cases right on the first guess.') },
          { id: 'p11lc-t3', auto: false, text: q('Tìm ba chiếc cân: ở nhà, ở chợ, ở tiệm thuốc. Cái nào có kim, cái nào hiện số? Mức nặng nhất ghi trên cân là bao nhiêu? Kể rồi đánh dấu.', 'Find three scales: at home, at a market, at a chemist’s. Which have a needle and which show digits? What is the greatest load printed on each? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cong rồi căng', 'Bend, then stretch'), items: [
              { svg: figBend, alt: q('Thanh nhôm cong vì vật đè.', 'An aluminium bar bending under a load.'), text: q('Vật đè lên đầu **thanh nhôm**, thanh **cong** đi một chút. Bỏ vật ra, nó **thẳng lại**.', 'A load presses on an **aluminium bar** and it **bends** slightly. Take it off and the bar **springs back**.') },
              { svg: figFoil, alt: q('Lá dán có dây gấp khúc.', 'A foil with a folded wire.'), text: q('Trên thanh dán **lá điện trở**: một sợi dây kim loại rất mảnh, **gấp khúc** trên miếng nhựa.', 'Glued to the bar are **strain gauges**: a very fine metal wire **folded** on a plastic film.') },
              { svg: figStretch, alt: q('Dây ngắn dày, dây dài mảnh.', 'A short thick wire and a long thin one.'), text: q('Dây bị kéo thì **dài ra, mảnh đi**. Theo **R = ρ·l/S**, điện trở **tăng**. Bị ép thì ngược lại.', 'A pulled wire gets **longer and thinner**. By **R = ρ·l/S** its resistance **rises**. Squeezed, the reverse.') }
          ] },
          { type: 'check', question: mc('p11lc-c1', 'predict',
            q('Trên lá dán, sợi dây kim loại không thẳng mà gấp qua gấp lại rất nhiều lần. Để làm gì?', 'On the foil, the metal wire is not straight but folded back and forth many times. What for?'),
            [
              [q('Để dễ dán hơn', 'To glue it more easily'), q('Dây thẳng có khó dán hơn không?', 'Is a straight wire harder to glue?')],
              [q('Nhiều đoạn cùng bị kéo thì thay đổi cộng lại lớn hơn', 'Many lengths stretch at once, so the changes add up'), q('Mỗi đoạn góp thêm một ít ôm.', 'Each length adds a few more ohms.'), true],
              [q('Cho đẹp', 'For looks'), q('Nằm kín trong cân thì ai nhìn?', 'Hidden in a scale, who would see it?')],
              [q('Để dòng điện chạy vòng vèo bị chóng mặt, đi chậm lại, nhờ vậy máy mới có đủ thời giờ mà đếm từng electron', 'So that the current gets dizzy on the bends and slows down, giving the machine time to count electrons one by one'), q('Electron có biết chóng mặt không?', 'Can electrons get dizzy?')]
            ],
            q('Dây dài nằm gọn trên miếng bằng móng tay. Các đoạn nằm cùng hướng với chiều kéo.', 'A long wire fits on a patch the size of a fingernail. Its lengths all lie along the stretch.'),
            { svg: figC1, alt: q('Sợi dây gấp khúc.', 'A folded wire.') }) },
          { type: 'chain', title: q('Bắt một thay đổi bé xíu', 'Catching a tiny change'), items: [
              { svg: figSmall, alt: q('Sáu cột gần như bằng nhau.', 'Six bars almost alike.'), text: q('Điện trở chỉ đổi cỡ **vài phần nghìn**. Đo từng lá thì khó mà thấy.', 'Resistance shifts by just **a few thousandths**. Measuring one foil, you would hardly see it.') },
              { svg: figBridge, alt: q('Bốn điện trở nối thành vòng.', 'Four resistors in a ring.'), text: q('Người ta nối **bốn lá** thành **mạch cầu**. Khi chưa có vật, hai điểm giữa có **điện thế bằng nhau**.', '**Four foils** are joined into a **bridge circuit**. With no load, its two midpoints are at **equal potential**.') },
              { svg: figRead, alt: q('Tín hiệu qua bộ khuếch đại tới màn hình.', 'A signal through an amplifier to a display.'), text: q('Có vật, **hai lá tăng, hai lá giảm**. Hai điểm giữa lệch nhau **vài mV**, được **khuếch đại** rồi đổi thành số.', 'Under load **two rise and two fall**. The midpoints differ by **a few mV**, which is **amplified** and turned into digits.') }
          ] },
          { type: 'check', question: mc('p11lc-c2', 'explain',
            q('Buổi trưa nóng làm điện trở của cả bốn lá cùng tăng một chút. Vậy mà cân vẫn chỉ số 0. Vì sao?', 'At hot midday the resistance of all four foils rises a little. Yet the scale still shows 0. Why?'),
            [
              [q('Cân đã tắt', 'The scale is off'), q('Tắt rồi thì có hiện số 0 không?', 'Would it show 0 if it were off?')],
              [q('Kim loại không sợ nóng', 'Metal does not mind heat'), q('Đề nói điện trở có đổi không?', 'Does the question say resistance changed?')],
              [q('Cả bốn đổi như nhau nên hai điểm giữa vẫn bằng nhau', 'All four change alike, so the midpoints stay equal'), q('Cầu chỉ báo khi có bên lệch bên không.', 'A bridge speaks up just when the sides differ.'), true],
              [q('Vì người ta đặt sẵn một cục nước đá nhỏ xíu trong mỗi cái cân để giữ cho nó mát suốt cả năm trời không tan', 'Because every scale is built with a tiny block of ice inside that keeps it cool all year long and never melts'), q('Mở cân ra có thấy nước chảy không?', 'Open a scale and is there water running out?')]
            ],
            q('So sánh hai bên với nhau thay vì đo một bên: mẹo này giúp bỏ được nhiều thứ gây nhiễu.', 'Comparing two sides instead of measuring one is a trick that cancels many disturbances.'),
            { svg: figC2, alt: q('Mặt trời và nhiệt kế.', 'The sun and a thermometer.') }) },
          { type: 'chain', title: q('Để số đáng tin', 'A number to trust'), items: [
              { svg: figTare, alt: q('Cái tô trên cân.', 'A bowl on a scale.'), text: q('Nhà máy đặt **quả cân chuẩn** để dạy máy đổi mV ra gam. Nút **TARE** đặt lại **mốc 0**.', 'The factory uses **standard weights** to teach it mV to grams. The **TARE** button sets a new **zero**.') },
              { svg: figOver, alt: q('Thanh cong quá mức.', 'A bar bent too far.'), text: q('Đè quá mức cho phép, thanh **cong luôn**, không thẳng lại được. Từ đó cân **sai mãi**.', 'Overloaded, the bar **stays bent** and cannot spring back. From then on the scale is **always wrong**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài giải thích bằng dài và mảnh. Thật ra khi bị kéo, điện trở suất của kim loại cũng đổi một chút.', 'We explain it by length and thinness. In fact a metal’s resistivity also shifts a little when stretched.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cả sức nặng có đi qua thanh không, và mốc 0 đặt ở đâu?', 'Ask: does all the weight pass through the bar, and where is zero set?') },
        keyPoints: [
          { svg: figBend, alt: q('Cong một chút.', 'A slight bend.'), text: q('Vật càng nặng, thanh càng cong.', 'The heavier the load, the more it bends.') },
          { svg: figStretch, alt: q('Điện trở đổi.', 'Resistance shifts.'), text: q('Dây dài và mảnh hơn thì điện trở lớn hơn.', 'A longer, thinner wire has more resistance.') },
          { svg: figBridge, alt: q('Mạch cầu so sánh.', 'A bridge compares.'), text: q('Mạch cầu bắt được chênh lệch rất nhỏ.', 'A bridge picks up very small differences.') }
        ],
        links: [
          { lesson: 'p11-resistance', note: q('Con đã biết R = ρ·l/S. Ở đây chính chiều dài và tiết diện thay đổi khi dây bị kéo.', 'You know R = ρ·l/S. Here length and cross-section themselves change as the wire is pulled.') },
          { lesson: 'p11-potential', note: q('Con đã biết hiệu điện thế là chênh lệch giữa hai điểm. Mạch cầu đo đúng chênh lệch ấy.', 'You know voltage is the difference between two points. A bridge measures just that.') }
        ]
      },
      practice: {
        questions: [
          mc('p11lc-p1', 'find-error',
            q('Bạn đặt tô lên cân, bấm TARE, thấy số 0 rồi nói: “Bấm nút này làm cái tô nhẹ đi.” Nhầm ở đâu?', 'A friend puts a bowl on the scale, presses TARE, sees 0 and says, “This button makes the bowl lighter.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Nhấc tô lên tay thấy nhẹ hơn không?', 'Pick up the bowl: does it feel lighter?')],
              [q('TARE làm tô nặng thêm', 'TARE makes it heavier'), q('Nặng thêm thì số phải tăng chứ?', 'Then would the number not go up?')],
              [q('Nút này bơm một lớp hơi mỏng xuống dưới tô để nâng nó lên khỏi mặt cân, nên cân không còn thấy cái tô nữa', 'The button blows a thin cushion of air under the bowl that lifts it off the plate, so the scale no longer notices it'), q('Dưới tô có khe hở nào không?', 'Is there any gap under the bowl?')],
              [q('Tô vẫn đè như cũ; máy nhớ số đó rồi trừ ra', 'The bowl presses as before; the scale remembers that and subtracts it'), q('Nhấc tô đi, cân hiện số âm.', 'Take the bowl off and it shows a negative number.'), true]
            ],
            q('Vì vậy cân có giới hạn chung: tô nặng thì phần còn lại để cân bột sẽ ít đi.', 'So the limit is shared: a heavy bowl leaves less room for the flour.'),
            { svg: figP1, alt: q('Cái tô trên cân.', 'A bowl on a scale.') }),
          mc('p11lc-p2', 'what-if',
            q('Mang chiếc cân bếp và quả trứng lên Mặt Trăng, nơi trọng lực chỉ bằng một phần sáu. Cân hiện số thế nào?', 'Take the kitchen scale and an egg to the Moon, where gravity is one sixth as strong. What does it show?'),
            [
              [q('Y như ở nhà', 'The same as at home'), q('Thanh nhôm cong vì khối lượng hay vì lực đè?', 'Does mass or push bend the bar?')],
              [q('Lớn gấp sáu lần', 'Six times as much'), q('Trên đó trứng đè mạnh hơn hay nhẹ hơn?', 'Does the egg press harder or more gently there?')],
              [q('Chỉ bằng khoảng một phần sáu, dù trứng vẫn là quả trứng ấy', 'About one sixth, though the egg is the very same egg'), q('Cân đo lực rồi đoán ra khối lượng.', 'A scale feels force and works out mass.'), true],
              [q('Số nhảy lung tung không dừng, vì trên Mặt Trăng dòng điện cũng nhẹ đi nên cứ bay lên khỏi dây trong mạch', 'The digits never settle, because on the Moon electricity also weighs less and keeps floating up out of the wires'), q('Phi hành gia dùng máy điện trên đó được không?', 'Did astronauts use electrical gear there?')]
            ],
            q('Ngay trên Trái Đất trọng lực cũng khác nhau chút ít. Cân thật chính xác phải chỉnh lại ở nơi dùng.', 'Even on Earth gravity varies slightly. Very precise scales are adjusted where they are used.'),
            { svg: figP2, alt: q('Mặt Trăng.', 'The Moon.') }),
          mc('p11lc-p3', 'explain',
            q('Đặt cân sức khoẻ lên thảm dày, số hiện ra hay bị thấp. Vì sao?', 'A bathroom scale on a thick carpet often reads low. Why?'),
            [
              [q('Vì thảm ấm hơn sàn', 'Carpet is warmer'), q('Bốn lá cùng ấm thì cầu có lệch không?', 'If all foils warm alike, does the bridge tip?')],
              [q('Đáy cân lún chạm thảm, một phần sức nặng không đi qua chân cảm biến', 'The base sinks onto the carpet, so part of the weight bypasses the sensor feet'), q('Cảm biến chỉ thấy phần đi qua nó.', 'Sensors feel just what passes through them.'), true],
              [q('Vì thảm hút điện', 'Carpet soaks up electricity'), q('Thảm khô có dẫn điện không?', 'Does dry carpet conduct?')],
              [q('Vì sợi thảm đẩy ngược lên lòng bàn chân của mình qua lớp kính, làm cơ thể mình nhẹ đi thật chứ cân không sai', 'Carpet fibres push up through the glass against the soles of your feet, so you truly get lighter and the scale is right'), q('Bước xuống thảm con có thấy mình nhẹ đi không?', 'Do you feel lighter when you stand on a carpet?')]
            ],
            q('Bốn chân nhỏ dưới cân chính là chỗ đặt cảm biến. Cân trên sàn cứng, phẳng mới đúng.', 'Those four little feet are where the sensors sit. Use the scale on a hard, flat floor.'),
            { svg: figP3, alt: q('Cân đặt trên thảm.', 'A scale on carpet.') }),
          {
            id: 'p11lc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một lá dán có điện trở 350 Ω. Đặt vật nặng lên, điện trở tăng 0,2%. Nó tăng thêm bao nhiêu ôm?', 'A foil gauge has a resistance of 350 Ω. Under a heavy load it rises by 0.2%. By how many ohms does it rise?'),
            figure: { svg: figP4, alt: q('Một điện trở trong mạch.', 'A resistor in a circuit.') },
            answer: 0.7, tolerance: 0, unit: q('Ω', 'Ω'),
            commonErrors: [
              { value: 70, feedback: q('Con nhân thẳng 0,2. Còn dấu phần trăm nữa.', 'You multiplied by 0.2 straight. Mind the percent sign.') },
              { value: 7, feedback: q('Lệch mười lần. 1% của 350 là 3,5.', 'Out by ten. 1% of 350 is 3.5.') }
            ],
            wrongFeedback: q('1% của 350 là bao nhiêu?', 'What is 1% of 350?'),
            hint: q('350 nhân 0,2 rồi chia 100.', '350 times 0.2, then divided by 100.'),
            explain: q('Chưa tới một ôm trên mấy trăm ôm. Đo thẳng thì dễ chìm trong sai số, nên người ta phải dùng cầu.', 'Under one ohm in hundreds. Measured directly it would drown in error, which is why a bridge is used.')
          },
          {
            id: 'p11lc-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc đặt trứng tới lúc hiện số: xếp thứ tự.', 'From egg to number: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Trứng đè, thanh nhôm cong đi', 'The egg presses and the bar bends') },
              { text: q('Sợi dây trên lá dán dài ra hoặc ngắn lại', 'Wires on the foils stretch or shrink') },
              { text: q('Điện trở đổi, cầu bị lệch vài mV', 'Resistances change and the bridge tips by a few mV') },
              { text: q('Mạch khuếch đại rồi đổi ra gam', 'The circuit amplifies this and turns it into grams') }
            ],
            wrongFeedback: q('Cơ trước, điện sau, số cuối cùng.', 'Mechanical first, electrical next, number last.'),
            hint: q('Cong, căng, lệch, số.', 'Bend, stretch, tip, number.'),
            explain: q('Cân xe tải cũng đi đúng các bước này, chỉ khác là thanh thép to hơn nhiều.', 'Truck scales follow the same steps with a much bigger steel bar.')
          },
          mc('p11lc-p6', 'compute',
            q('Một chiếc cân chỉnh bằng quả cân chuẩn: 500 g cho 4 mV. Điện áp tăng đều theo vật nặng. Hiện đang là 6 mV. Vật nặng bao nhiêu?', 'A scale is set with a standard weight: 500 g gives 4 mV. Voltage rises in step with load. It now reads 6 mV. How heavy is the object?'),
            [
              [q('750 g', '750 g'), q('Mỗi mV ứng với 125 g, nhân 6.', 'Each mV stands for 125 g; multiply by 6.'), true],
              [q('502 g', '502 g'), q('Con cộng thêm 2. Đơn vị mV đâu cộng được với gam.', 'You added 2. Millivolts cannot be added to grams.')],
              [q('3000 g', '3000 g'), q('Con nhân 500 với 6 mà quên chia cho 4.', 'You multiplied 500 by 6 and forgot to divide by 4.')],
              [q('125 g', '125 g'), q('Đó là giá trị của một mV.', 'That is what one mV stands for.')]
            ],
            q('Cân cũ có thể lệch dần. Muốn kiểm tra ở nhà: một lít nước nặng gần đúng một ki-lô-gam, nhớ trừ vỏ chai.', 'Old scales drift. A home check: a litre of water weighs very nearly one kilogram, minus the bottle.'),
            { svg: figP6, alt: q('Đường thẳng đi lên.', 'A rising straight line.') })
        ]
      },
      apply: {
        intro: q('Cân cam ngoài chợ, con hẻm hẹp, và cú nhảy lên cân.', 'Oranges at the market, a narrow alley, and a jump on the scale.'),
        questions: [
          mc('p11lc-a1', 'real-world',
            q('Mẹ nhờ con mua cam. Cân điện tử của người bán chưa đặt gì mà đã hiện 0,15 kg. Con làm gì?', 'You are sent to buy oranges. The seller’s digital scale shows 0.15 kg with nothing on it. What do you do?'),
            [
              [q('Lễ phép nhờ họ bấm về 0 rồi mới cân, còn ngờ thì ra cân đối chứng', 'Politely ask them to set it to 0 before weighing, and use the check scale if in doubt'), q('Có thể họ quên, cứ nói nhẹ nhàng.', 'They may have forgotten; ask kindly.'), true],
              [q('La lớn cho cả chợ biết người này gian, vì cân đã lệch thì chắc chắn là họ cố ý chứ không có lí do nào khác', 'Shout to the whole market that they cheat, since a scale that is off must be on purpose and nothing else explains it'), q('Còn lí do nào làm cân chưa về 0 nữa không?', 'What else could leave a scale off zero?')],
              [q('Mua luôn, có bao nhiêu đâu', 'Just buy, it is hardly anything'), q('Mua mười lần thì lệch bao nhiêu?', 'What does it come to over ten trips?')],
              [q('Tự lấy bớt tiền trả', 'Quietly pay less'), q('Làm vậy có công bằng với họ không?', 'Is that fair to them?')]
            ],
            q('Nhiều chợ có cân đối chứng miễn phí để người mua cân lại.', 'Many markets have a free check scale so that buyers can weigh again.'),
            { svg: figA1, alt: q('Hai quả cam trên cân.', 'Two oranges on a scale.') }),
          mc('p11lc-a2', 'connect',
            q('Một con hẻm vừa bị kéo dài thêm vừa hẹp lại. Dòng người đi qua chậm hơn hẳn. Giống điều gì trong bài?', 'An alley is made both longer and narrower. The crowd passes through far more slowly. What in the lesson is this like?'),
            [
              [q('Máy trừ cái tô', 'The scale subtracting a bowl'), q('Trừ số có làm đường hẹp lại không?', 'Does subtracting narrow a path?')],
              [q('Mạch khuếch đại', 'The amplifier'), q('Khuếch đại làm lớn lên hay cản lại?', 'Does an amplifier enlarge or hold back?')],
              [q('Cầu đang cân bằng', 'A balanced bridge'), q('Cân bằng là hai bên thế nào với nhau?', 'Balance says what about the two sides?')],
              [q('Sợi dây trên lá dán bị kéo, electron khó qua hơn', 'The foil wire being pulled, so electrons find it harder'), q('Dài hơn, mảnh hơn thì cản nhiều hơn.', 'Longer and thinner means more hindrance.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người chen nhau. Electron thì va vào các ion của kim loại.', 'The picture breaks at one point: people jostle each other. Electrons run into the metal’s ions.'),
            { svg: figA2, alt: q('Con hẻm bị thắt lại.', 'An alley getting narrower.') }),
          {
            id: 'p11lc-a3', type: 'open', kind: 'explain',
            prompt: q('Em con nhảy thật mạnh lên cân sức khoẻ mặt kính để “coi ai lên 80 kg trước”. Con nói gì với em?', 'Your sibling keeps jumping hard onto the glass bathroom scale “to see who hits 80 kg first”. What do you tell them?'),
            figure: { svg: figA3, alt: q('Bạn nhỏ đứng trên cân.', 'A child on a scale.') },
            points: [
              q('Giải thích số ấy: lúc nhảy, chân ép mạnh hơn sức nặng, nên không phải cân nặng thật.', 'Explain the number: on landing, feet press harder than your weight, so it is not your mass.'),
              q('Nói hại cho cân: ép quá mức, thanh cong luôn, về sau cân nào cũng sai.', 'Say what it does: pushed too far, the bars stay bent and every reading is off.'),
              q('Nói nguy hiểm: mặt kính trơn, dễ té hoặc vỡ; bày trò khác an toàn hơn.', 'Name the danger: glass is slippery and may break; offer a safer game.')
            ],
            model: q('Khoan nhảy em. Lúc em đáp xuống, chân ép mạnh hơn sức nặng nên số mới vọt lên, chứ em đâu có nặng vậy. Ép quá là mấy thanh trong cân cong luôn, sau này cả nhà cân sai hết. Mặt kính trơn nữa, té hay vỡ là đứt chân. Ra sân nhảy xa đi, anh chị đo cho.', 'Hold on, no jumping. When you land, your feet press harder than your weight, so the number shoots up; you are not that heavy. Push too hard and the bars inside stay bent, and everyone’s reading will be wrong. The glass is slippery too, and if it breaks it cuts. Let’s do long jump outside and I will measure.'),
            explain: q('Muốn thấy số vọt lên một cách an toàn: đứng yên trên cân, nhún gối thật nhẹ và nhìn số.', 'To see the number jump safely: stand on the scale and bend your knees very gently.')
          }
        ],
        mission: q('Kê hai đầu cây thước nhựa lên hai chồng sách. Đặt lần lượt 1, 2, 3, 4 đồng xu vào giữa, đo thước võng mấy mm. Đoán trước: võng có tăng đều không? Đó là chiếc cân đầu tiên của con.', 'Rest a plastic ruler across two stacks of books. Put 1, 2, 3, then 4 coins in the middle and measure the sag in mm. Guess first: does it grow evenly? That is your first scale.')
      },
      review: {
        cards: [
          { id: 'p11lc-r1', front: q('Trong cân điện tử, cái gì cong?', 'What bends in a digital scale?'), back: q('Một thanh kim loại.', 'A metal bar.') },
          { id: 'p11lc-r2', front: q('Vì sao lá dán đổi điện trở?', 'Why does a foil’s resistance change?'), back: q('Dây dài ra, mảnh đi hoặc ngược lại.', 'Its wire gets longer and thinner, or the reverse.') },
          { id: 'p11lc-r3', front: q('Mạch cầu để làm gì?', 'What is the bridge for?'), back: q('Bắt chênh lệch rất nhỏ, bỏ ảnh hưởng nóng lạnh.', 'To catch tiny differences and cancel heat.') },
          { id: 'p11lc-r4', front: q('Bấm TARE là làm gì?', 'What does TARE do?'), back: q('Nhớ số hiện tại và trừ ra.', 'Remembers the present reading and subtracts it.') },
          { id: 'p11lc-r5', front: q('Vì sao đừng nhảy lên cân?', 'Why not jump on a scale?'), back: q('Thanh cong luôn, cân sai; còn dễ té.', 'The bar stays bent; you may fall too.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
