/* Lesson: b10-cancer — Ung thư và cách phòng tránh (Sinh học 10). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-cancer/brake-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', PK = '#fecdd3';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function cell(x, y, r, bad) { return ball(x, y, r, bad ? '#f87171' : PK) + ball(x, y, r / 3, bad ? '#7f1d1d' : '#be123c'); }
  function cig(x, y) { return rect(x, y, 46, 12, '#fff', 2) + rect(x + 46, y, 14, 12, '#fb923c', 2) + path('M' + (x + 64) + ',' + (y - 8) + ' Q' + (x + 74) + ',' + (y - 18) + ' ' + (x + 64) + ',' + (y - 28) + ' Q' + (x + 56) + ',' + (y - 36) + ' ' + (x + 64) + ',' + (y - 44), GY, 4); }
  function jab(x, y) { return rect(x, y - 9, 46, 18, '#bfdbfe', 3) + path('M' + (x + 46) + ',' + y + ' H' + (x + 68) + ' M' + x + ',' + y + ' H' + (x - 12) + ' M' + (x - 12) + ',' + (y - 9) + ' V' + (y + 9), INK, 3); }
  function phant(x, y) { return '<path d="M' + (x - 34) + ',' + (y + 34) + ' V' + (y - 4) + ' Q' + (x - 32) + ',' + (y - 30) + ' ' + (x - 4) + ',' + (y - 30) + ' H' + (x + 20) + ' Q' + (x + 44) + ',' + (y - 28) + ' ' + (x + 44) + ',' + y + ' V' + (y + 30) + ' H' + (x + 34) + ' V' + (y + 8) + ' H' + (x + 18) + ' V' + (y + 34) + ' H' + (x + 4) + ' V' + (y + 16) + ' H' + (x - 16) + ' V' + (y + 34) + ' Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 10) + ',' + (y - 20) + ' Q' + (x - 6) + ',' + (y - 6) + ' ' + (x + 10) + ',' + (y + 2), INK, 3) + ball(x + 28, y - 12, 2, INK); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(phant(92, 60) + sep(154) + ball(184, 48, 9, '#fed7aa') + path('M184,58 V80 M184,66 L172,74 M184,66 L196,74 M184,80 L176,100 M184,80 L192,100', INK, 4) + sep(214) + big(302, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figHits = centred(cell(72, 64, 18, false) + arr(96, 116, 64, INK) + cell(140, 64, 18, false) + path('M130,50 L138,58', RD, 5) + arr(164, 184, 64, INK) + cell(208, 64, 18, true), 60);
  var figAge = centred(path('M56,96 H164 M56,96 V34', INK, 4) + path('M60,92 Q120,90 158,38', RD, 5), 90);
  var figGuard = centred(cell(78, 64, 18, true) + path('M58,44 L98,84 M98,44 L58,84', INK, 5) + sep(116) + ball(160, 64, 28, '#e0e7ff') + ball(168, 64, 10, '#f87171') + ball(148, 56, 5, '#6366f1'), 78);

  /* learning part 2 */
  var figSmoke = centred(cig(52, 76) + sep(136) + path('M156,46 Q170,64 184,46 Q198,28 212,46 M156,82 Q170,64 184,82 Q198,100 212,82', BL, 4) + ball(184, 64, 7, '#475569'), 68);
  var figVirus = centred(ball(82, 64, 18, '#c084fc') + path('M82,46 V34 M82,82 V94 M64,64 H52 M100,64 H112', INK, 4) + sep(130) + jab(164, 64), 58);
  var figMix = centred(rect(56, 44, 34, 50, '#fde68a', 4) + path('M91,56 H104 V82 H91', INK, 4) + sep(120) + ball(160, 64, 17, '#facc15') + path('M160,38 V30 M160,90 V98 M134,64 H128 M186,64 H192', OR, 4), 76);

  /* learning part 3 */
  var figEarly = centred(cell(70, 64, 12, true) + path('M96,64 L104,74 L122,50', GN, 6) + sep(138) + cell(170, 50, 13, true) + cell(196, 44, 13, true) + cell(184, 72, 13, true) + cell(212, 70, 13, true), 59);
  var figTreat = centred(path('M54,92 L92,54', INK, 5) + path('M92,54 L108,34 L112,46 Q106,56 92,54', GY, 4) + sep(128) + rect(150, 32, 32, 44, '#dbeafe', 6) + path('M166,78 V100', BL, 4) + sep(204) + ball(232, 64, 15, '#e0e7ff') + arr(252, 270, 64, INK) + cell(290, 64, 12, true), 23);

  /* questions */
  var figC1 = card(rect(60, 44, 30, 40, '#4ade80', 6) + rect(100, 44, 30, 40, '#e2e8f0', 6) + path('M107,56 L123,72', RD, 4) + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figC2 = card(cig(52, 76) + sep(142) + big(270, 84, '?', RED, 54), 126);
  var figP1 = card(ball(88, 64, 32, '#fff') + path('M70,68 Q76,50 86,66 Q92,46 104,66', GN, 5) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP2 = card(cell(64, 44, 9, true) + cell(90, 44, 9, true) + cell(116, 44, 9, true) + cell(64, 82, 9, true) + cell(90, 82, 9, true) + cell(116, 82, 9, true) + sep(144) + rect(166, 54, 40, 20, '#fff', 10) + sep(226) + big(310, 84, '?', RED, 54), 126);
  var figP3 = card(ball(78, 64, 24, '#e0e7ff') + ball(70, 58, 5, '#6366f1') + ball(86, 66, 5, '#6366f1') + sep(118) + cell(152, 64, 18, true) + sep(186) + big(290, 84, '?', RED, 54), 126);
  var figP4 = card(cell(66, 64, 10, true) + arr(82, 102, 64, INK) + cell(120, 50, 10, true) + cell(120, 78, 10, true) + sep(148) + big(276, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(72, 46, 9, '#fed7aa') + rect(60, 60, 24, 34, '#bfdbfe', 8) + ball(106, 46, 9, '#fed7aa') + rect(94, 60, 24, 34, '#bbf7d0', 8) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA1 = card(rect(62, 30, 46, 70, '#1e293b', 8) + rect(67, 38, 36, 52, '#fff', 2) + path('M74,76 Q74,50 96,48 Q98,72 74,76', GN, 4) + sep(134) + big(268, 84, '?', RED, 54), 126);
  var figA2 = card(rect(58, 50, 60, 46, '#fde68a', 3) + path('M50,52 L88,28 L126,52', RD, 6) + sep(150) + rect(176, 44, 22, 52, '#ef4444', 6) + path('M187,42 V32 H200', INK, 4) + sep(222) + big(308, 84, '?', RED, 54), 126);
  var figA3 = card(ball(86, 46, 15, '#fed7aa') + rect(66, 66, 40, 32, '#cbd5e1', 10) + sep(134) + cig(154, 78) + sep(242) + big(318, 84, '?', RED, 54), 126);
  var figSummary = centred(cell(70, 64, 16, false) + arr(94, 112, 64, INK) + cell(136, 64, 16, true) + sep(168) + jab(200, 64), 39);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-cancer',
    version: 1,
    minutes: 45,
    summary: q('Phải hỏng nhiều gene mới thành ung thư. Nhiều ca tránh được, và tìm sớm thì dễ chữa hơn.', 'Many genes must break before cancer forms. Many cases can be avoided, and finding it early makes it easier to treat.'),
    terms: [q('ung thư', 'cancer'), q('đột biến', 'mutation'), q('tầm soát', 'screening'), q('nguy cơ', 'risk')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện Vinmec', verified: '2026-12-27', title: q('Ung thư phát triển trong cơ thể ra sao?', 'How does cancer develop in the body? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=HA4__SCKOMM' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vì sao ung thư khó chữa? (tiếng Anh)', 'Why is it so hard to cure cancer?'), url: 'https://www.youtube.com/watch?v=h2rR77VsF5c' }
    ],
    steps: {
      hook: {
        scenario: q('Con voi nặng gấp mấy chục lần con người, nên cũng nhiều tế bào hơn chừng ấy. Mỗi tế bào đều có thể hỏng thành ung thư. Vậy mà voi chết vì ung thư ít hơn người.', 'An elephant weighs dozens of times more than a person, so it has that many more cells. Any cell might turn into cancer. Yet elephants die of cancer less often than people.'),
        prompt: q('Voi có bí quyết gì?', 'What is the elephant’s secret?'),
        figure: { svg: figHook, alt: q('Một con voi và một người.', 'An elephant and a person.') },
        options: [
          { text: q('Voi ăn lá, mà lá thì trị được ung thư', 'It eats leaves, and leaves cure cancer') },
          { text: q('Tế bào voi không bao giờ chép sai', 'Its cells never make a copying slip') },
          { text: q('Voi mang nhiều bản phanh dự phòng', 'It carries many spare brakes') }
        ],
        answer: 2,
        reveal: q('Người có một gene phanh tên là p53, voi có tới 20 gene kiểu ấy. Tế bào voi vừa hỏng DNA là dễ tự huỷ, chưa kịp gây chuyện. Đó mới là một phần câu trả lời, các nhà khoa học còn tìm tiếp.', 'People have a single brake gene called p53, while elephants have as many as 20 of that sort. An elephant cell with damaged DNA readily destroys itself before it makes trouble. That is just part of the answer, and scientists are still looking.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-cancer/brake-lab',
        tasks: [
          { id: 'b10ca-t1', auto: true, text: q('Mở Tăng hay giảm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Up or down. Get 4 cases right on the first guess.') },
          { id: 'b10ca-t2', auto: true, text: q('Mở Khám một tế bào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Check a cell. Get 4 cases right on the first guess.') },
          { id: 'b10ca-t3', auto: false, text: q('Tìm một biển cấm hút thuốc ở nơi con hay tới. Biển ấy bảo vệ những ai? Kể ra rồi đánh dấu.', 'Find a no-smoking sign somewhere you often go. Whom does it protect? Say it, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Phải hỏng nhiều thứ', 'Many things must break'), items: [
              { svg: figHits, alt: q('Tế bào lành, tế bào có một vết hỏng, tế bào hỏng nặng.', 'A healthy cell, a cell with a scratch, a badly broken cell.'), text: q('Một lỗi chưa đủ. Cùng một dòng tế bào phải **kẹt ga**, **đứt phanh**, và thường mất cả đội sửa DNA.', 'A single fault is not enough. The same line of cells must have a **stuck accelerator**, **lost brakes** and often no DNA repair.') },
              { svg: figAge, alt: q('Đường cong dốc lên theo tuổi.', 'A curve climbing with age.'), text: q('Mỗi lần chép DNA là thêm một dịp sai. Lỗi **cộng dồn**, nên **tuổi càng cao** càng hay gặp ung thư.', 'Each DNA copy is a new chance to slip. Faults **add up**, so cancer is commoner at **older ages**.') },
              { svg: figGuard, alt: q('Tế bào hỏng tự huỷ; bạch cầu nuốt tế bào hỏng.', 'A broken cell destroys itself; a white cell swallows another.'), text: q('Phần lớn tế bào hỏng **tự huỷ** hoặc bị **bạch cầu** dọn. Lọt qua hết các cửa ấy là chuyện hiếm.', 'Most broken cells **destroy themselves** or are cleared by **white blood cells**. Slipping past every guard is rare.') }
          ] },
          { type: 'check', question: mc('b10ca-c1', 'predict',
            q('Có người sinh ra đã mang sẵn một bản phanh hỏng trong mọi tế bào. Chuyện gì dễ xảy ra?', 'Some people are born with a broken brake copy in every cell. What is likely?'),
            [
              [q('Mắc ung thư ngay lúc chào đời', 'Cancer from the day of birth'), q('Bản phanh thứ hai của họ còn tốt không?', 'Is their second copy still fine?')],
              [q('Dễ mắc hơn, nhưng chưa chắc sẽ mắc', 'A higher risk, yet no certainty'), q('Họ đi trước người khác một bước, còn những bước sau thì chưa.', 'They are a step ahead of others, but the later steps have not come.'), true],
              [q('Không khác gì người bình thường cả', 'No difference at all from others'), q('Người khác cần hỏng mấy bản, người này cần mấy bản?', 'How many must break in others, and how many here?')],
              [q('Lây bản hỏng ấy cho bạn cùng lớp', 'Passing it on to classmates'), q('Gene truyền qua đường nào?', 'By what route are genes passed on?')]
            ],
            q('Nhà có nhiều người mắc cùng một loại ung thư khi còn trẻ thì nên hỏi bác sĩ. Biết trước để đi khám sớm hơn, không phải để sợ.', 'If several relatives had the same cancer while young, it is worth asking a doctor. Knowing early means earlier check-ups, not fear.'),
            { svg: figC1, alt: q('Một bản phanh lành và một bản có vết hỏng.', 'A good brake copy and a broken one.') }) },
          { type: 'chain', title: q('Cái gì đẩy thêm lỗi', 'What adds more faults'), items: [
              { svg: figSmoke, alt: q('Điếu thuốc; hạt khói bám vào DNA.', 'A cigarette; a smoke particle stuck to DNA.'), text: q('**Khói thuốc** bám vào DNA, làm chép sai. Nó là nguyên nhân **tránh được** lớn nhất trên thế giới.', '**Tobacco smoke** sticks to DNA and causes copying slips. It is the world’s largest **avoidable** cause.') },
              { svg: figVirus, alt: q('Virus và mũi tiêm.', 'A virus and an injection.'), text: q('Virus **HPV** và **viêm gan B** phá phanh của tế bào nhiễm. Cả hai đều có **vaccine**.', '**HPV** and **hepatitis B** viruses wreck the brakes of the cells they infect. Both have **vaccines**.') },
              { svg: figMix, alt: q('Ly bia và Mặt Trời.', 'A mug of beer and the Sun.'), text: q('**Rượu bia**, nắng gắt, amiăng, thừa cân cũng góp phần. Tính chung, gần **bốn phần mười** số ca là tránh được.', '**Alcohol**, strong sun, asbestos and excess weight add to it. In all, nearly **four tenths** of cases are avoidable.') }
          ] },
          { type: 'check', question: mc('b10ca-c2', 'explain',
            q('Chú An hút thuốc hai mươi năm, nói: “Phổi hỏng rồi, giờ bỏ cũng vậy.” Con trả lời sao?', 'Uncle An has smoked for twenty years: “My lungs are ruined, quitting is pointless.” What do you answer?'),
            [
              [q('Chú nói đúng, thôi chú cứ hút tiếp đi', 'You are right, just carry on smoking'), q('Mỗi điếu nữa có làm hỏng thêm không?', 'Does each new cigarette do more harm?')],
              [q('Chú đổi sang loại có đầu lọc là an toàn', 'Switch to filter tips, they are safe'), q('Khói đi qua đầu lọc có hết sạch chất độc không?', 'Does a filter remove all the poison?')],
              [q('Bỏ lúc nào cũng có lợi, nguy cơ xuống dần', 'Quitting always helps; the risk slowly falls'), q('Bớt thêm lỗi mới, và phổi có dịp dọn dẹp.', 'Fewer new faults, and the lungs get to clean up.'), true],
              [q('Chú chỉ cần uống thêm nhiều vitamin thôi', 'Just take plenty of vitamins instead'), q('Vitamin có gỡ được khói bám trong phổi không?', 'Can vitamins take smoke out of lungs?')]
            ],
            q('Bỏ thuốc rất khó vì nicotine gây nghiện, không phải vì chú kém. Bác sĩ có thuốc và cách giúp, nhiều người phải thử vài lần mới bỏ được.', 'Quitting is hard because nicotine is addictive, not because he is weak. Doctors have medicines and methods, and many people need several tries.'),
            { svg: figC2, alt: q('Điếu thuốc đang cháy.', 'A burning cigarette.') }) },
          { type: 'chain', title: q('Tìm sớm, chữa đúng', 'Find early, treat right'), items: [
              { svg: figEarly, alt: q('Một tế bào u với dấu tích; một đám lớn.', 'A lone tumour cell with a tick; a large group.'), text: q('Khối u nhỏ, còn nằm **một chỗ** thì dễ chữa hơn nhiều. **Tầm soát** là đi tìm lúc **chưa thấy đau**.', 'A small tumour still in **its own place** is far easier to treat. **Screening** means looking **before it hurts**.') },
              { svg: figTreat, alt: q('Dao mổ, máy chiếu tia, bạch cầu nhắm khối u.', 'A scalpel, a ray machine, a white cell aiming at a tumour.'), text: q('**Mổ** lấy khối u, **tia xạ** và **hoá chất** diệt tế bào đang chia, **thuốc miễn dịch** giúp bạch cầu nhận mặt nó.', '**Surgery** removes the tumour, **rays** and **drugs** kill dividing cells, **immune drugs** help white cells recognise it.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ví gene như ga và phanh cho dễ hiểu. Thật ra có hàng trăm gene liên quan, mỗi loại ung thư hỏng một kiểu.', 'Genes as pedals is a simple picture. In truth hundreds of genes are involved, and each cancer breaks differently.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Nghe tin về ung thư, hỏi: đếm trên bao nhiêu người, và ai được lợi khi mình tin?', 'Hearing a claim on cancer, ask: how many people were counted, and who gains if we believe it?') },
        keyPoints: [
          { svg: figHits, alt: q('Tế bào hỏng dần từng bước.', 'A cell breaking step by step.'), text: q('Nhiều gene hỏng dồn lại mới thành.', 'It takes many broken genes piled up.') },
          { svg: figVirus, alt: q('Virus và mũi tiêm.', 'A virus and an injection.'), text: q('Bỏ khói thuốc, tiêm vaccine, che nắng.', 'Drop tobacco, get vaccines, cover up.') },
          { svg: figEarly, alt: q('Khối u nhỏ dễ chữa.', 'A small tumour is easier.'), text: q('Đi tìm khi chưa đau.', 'Look before it hurts.') }
        ],
        links: [
          { lesson: 'b10-cell-cycle', note: q('Con đã biết ba chốt kiểm soát và chuyện hỏng phanh. Nay con xem phải hỏng bao nhiêu, vì đâu, và làm sao giảm.', 'You know the checkpoints and what a lost brake does. Now see how much must break, why, and how to lower the odds.') }
        ]
      },
      practice: {
        questions: [
          mc('b10ca-p1', 'find-error',
            q('Một bạn viết: “Ai ăn ở sạch sẽ thì không bao giờ bị ung thư. Ai bị là do sống sai.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Clean living means never getting cancer. Those who get it lived wrongly.” Where is the slip?'),
            [
              [q('Ung thư chỉ do ma quỷ gây ra mà thôi', 'Cancer is just the work of evil spirits'), q('Trong bài, cái gì bị hỏng?', 'What gets broken in this lesson?')],
              [q('Ăn ở sạch sẽ lại càng dễ mắc bệnh hơn', 'Clean living makes it even likelier'), q('Bớt khói thuốc thì lỗi tăng hay giảm?', 'With less smoke, do faults rise or fall?')],
              [q('Ai cũng sẽ bị, không cách nào tránh được', 'Everyone gets it and nothing helps'), q('Con nhớ lại hai mũi vaccine xem?', 'Remember the two vaccines?')],
              [q('Có ca do lỗi ngẫu nhiên, chẳng do ai', 'Some cases are chance, nobody’s fault'), q('Chép hàng tỉ lần thì thế nào cũng có chỗ sai.', 'Copy billions of times and some slips will happen.'), true]
            ],
            q('Vì vậy đừng hỏi người bệnh “sao lại để bị”. Một lời hỏi thăm, hay ngồi chơi với họ một lúc, giúp được nhiều hơn.', 'So never ask a patient “how did you let this happen”. Asking how they feel, or sitting with them a while, helps far more.'),
            { svg: figP1, alt: q('Một đĩa rau.', 'A plate of greens.') }),
          mc('b10ca-p2', 'what-if',
            q('Nếu truyền thuốc một lần, gần hết tế bào khối u chết, rồi ngừng chữa luôn thì sao?', 'What if a single dose kills nearly all the tumour cells and treatment then stops for good?'),
            [
              [q('Khối u sợ thuốc nên không dám mọc nữa', 'The tumour is scared and stays away'), q('Tế bào có biết sợ không?', 'Can cells feel fear?')],
              [q('Tế bào chết sẽ sống lại sau vài tuần', 'The dead cells revive in a few weeks'), q('Con đã thấy tế bào chết sống lại bao giờ chưa?', 'Have you ever seen a dead cell revive?')],
              [q('Số ít còn sót chia tiếp, u mọc lại', 'The few left keep dividing and it regrows'), q('Mà mấy tế bào sót lại thường là loại lì thuốc nhất.', 'And those left are often the ones that resist the drug best.'), true],
              [q('Bạch cầu biến thành khối u thay thế', 'White cells turn into a new tumour'), q('Bạch cầu đang đứng về phe nào?', 'Whose side are white cells on?')]
            ],
            q('Vì thế bác sĩ chia thành nhiều đợt, đổi hay phối nhiều loại thuốc. Thấy khoẻ rồi vẫn phải theo đủ lịch.', 'So doctors plan several rounds and switch or combine drugs. Even when feeling well, the full schedule must be kept.'),
            { svg: figP2, alt: q('Đám tế bào khối u và một viên thuốc.', 'A group of tumour cells and a pill.') }),
          mc('b10ca-p3', 'explain',
            q('Bạch cầu diệt vi khuẩn rất giỏi. Vì sao tế bào khối u hay lọt qua mắt chúng?', 'White blood cells are great at killing bacteria. Why do tumour cells often slip past them?'),
            [
              [q('Vì khối u nằm sâu quá nên bạch cầu không bao giờ tới', 'Because tumours lie so deep that white cells never reach them'), q('Khối u có cần mạch máu nuôi không?', 'Does a tumour need blood vessels to feed it?')],
              [q('Vì nó từ tế bào của mình mà ra, trông rất giống', 'Because it came from our own cells and looks alike'), q('Vi khuẩn thì lạ hoắc, nhìn là biết.', 'Bacteria look foreign at a glance.'), true],
              [q('Vì bạch cầu chỉ làm việc vào những lúc con đang sốt cao', 'Because white cells work just while you have a high fever'), q('Ngày thường ai dọn vi khuẩn ở vết xước?', 'Who clears germs from a scratch on a normal day?')],
              [q('Vì tế bào khối u bé hơn vi khuẩn nên không ai nhìn ra được', 'Because tumour cells are smaller than bacteria and go unseen'), q('Vi khuẩn với tế bào người, bên nào to hơn?', 'Which is larger, a bacterium or a human cell?')]
            ],
            q('Có tế bào khối u còn giơ “thẻ người nhà” cho bạch cầu đi qua. Thuốc miễn dịch che tấm thẻ ấy lại; hai nhà khoa học tìm ra lối này đã được giải Nobel.', 'Some tumour cells even hold up a “family pass” so white cells walk by. Immune drugs cover that pass; two scientists who opened this path won a Nobel Prize.'),
            { svg: figP3, alt: q('Bạch cầu và một tế bào khối u.', 'A white blood cell and a tumour cell.') }),
          {
            id: 'b10ca-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một tế bào nhân đôi 10 lần thì thành khoảng 1000 tế bào. Khối u cỡ hạt đậu có chừng 1 tỉ tế bào. Nó đã nhân đôi khoảng bao nhiêu lần?', 'A cell that doubles 10 times becomes about 1000 cells. A pea-sized tumour has about 1 billion cells. About how many times has it doubled?'),
            figure: { svg: figP4, alt: q('Một tế bào thành hai.', 'A cell becoming two.') },
            answer: 30, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 3, feedback: q('Đó là số chặng, mỗi chặng gấp 1000. Mỗi chặng có mấy lần nhân đôi?', 'That is the number of stages of 1000. How many doublings are in each stage?') },
              { value: 20, feedback: q('Con mới tới 1 triệu. Còn thiếu một chặng nữa không?', 'That reaches 1 million. Is another stage missing?') }
            ],
            wrongFeedback: q('Lấy 1000 nhân với 1000 mấy lần thì tới 1 tỉ?', 'How many factors of 1000 make 1 billion?'),
            hint: q('1000 × 1000 × 1000 = 1 tỉ: ba chặng.', '1000 × 1000 × 1000 = 1 billion: three stages.'),
            explain: q('Ba chặng, mỗi chặng 10 lần: 3 × 10 = 30 lần. Khối u lớn âm thầm rất lâu trước khi chụp thấy được, nên mới cần đi tìm sớm.', 'Three stages of 10 doublings: 3 × 10 = 30. A tumour goes unseen for a very long time before a scan can show it, which is why looking early matters.')
          },
          {
            id: 'b10ca-p5', type: 'order', kind: 'predict',
            prompt: q('Ung thư ruột già thường lớn lên chậm. Xếp các bước cho đúng thứ tự.', 'Colon cancer usually grows slowly. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Một tế bào lót ruột bị hỏng một gene', 'A cell of the gut lining gets a broken gene') },
              { text: q('Nó chia thành một cục thịt nhỏ còn lành', 'It divides into a small, still harmless lump') },
              { text: q('Trong cục ấy, có tế bào hỏng nốt phanh', 'Inside the lump, a cell loses its brakes too') },
              { text: q('Tế bào ấy lấn xuyên qua thành ruột', 'That cell’s offspring push through the gut wall') }
            ],
            wrongFeedback: q('Lành trước hay ác trước? Muốn lấn qua thành ruột thì phải hỏng thêm gì?', 'Harmless first or harmful first? What more must break before it can push through?'),
            hint: q('Hỏng một gene, thành cục lành, hỏng thêm, lấn sâu.', 'A broken gene, a harmless lump, more damage, spreading.'),
            explain: q('Cục lành ấy gọi là polyp. Soi ruột mà gặp thì bác sĩ cắt luôn, thế là chặn được từ giữa đường.', 'That harmless lump is called a polyp. If a doctor finds it with a camera, it is snipped off there and then, stopping things halfway.')
          },
          mc('b10ca-p6', 'compute',
            q('Nước ta có khoảng 180 nghìn ca ung thư mới trong một năm. Giả sử 40% là tránh được. Đó là bao nhiêu ca?', 'Viet Nam has about 180 thousand new cancer cases in a year. Say 40% could be avoided. How many cases is that?'),
            [
              [q('72 nghìn ca', '72 thousand'), q('Bằng dân của cả một thị xã nhỏ.', 'That is the population of a small town.'), true],
              [q('108 nghìn ca', '108 thousand'), q('Đó là phần còn lại. Đề hỏi phần nào?', 'That is the remainder. Which part is asked for?')],
              [q('140 nghìn ca', '140 thousand'), q('Con lấy 180 trừ 40. Nhưng 40 ở đây có phải số ca không?', 'You took 40 from 180. But is this 40 a count of cases?')],
              [q('45 nghìn ca', '45 thousand'), q('Con chia cho 4. 40% là mấy phần mười?', 'You divided by 4. How many tenths is 40%?')]
            ],
            q('Nên bỏ thuốc lá, tiêm vaccine và khám sớm không phải chuyện riêng của bác sĩ. Cả nhà, cả trường đều góp được.', 'So quitting tobacco, vaccines and early check-ups are not just a doctor’s business. Families and schools can all do their part.'),
            { svg: figP6, alt: q('Hai người đứng cạnh nhau.', 'Two people side by side.') })
        ]
      },
      apply: {
        intro: q('Lời quảng cáo nước lá, quán ăn bị cháy, và ông cụ hút thuốc.', 'A leaf juice advert, a burned restaurant, and an old smoker.'),
        questions: [
          mc('b10ca-a1', 'real-world',
            q('Cô hàng xóm mới biết có khối u nhỏ. Cô xem quảng cáo “nước lá này trị dứt ung thư, khỏi mổ” và định thôi đi viện. Con nói gì?', 'A neighbour has just learned she has a small tumour. An advert says “this leaf juice cures cancer, no surgery” and she plans to leave hospital. What do you say?'),
            [
              [q('Cô cứ chữa ở viện, muốn uống thêm gì thì hỏi bác sĩ', 'Stay with the hospital, and ask the doctor before adding anything'), q('Khối u đang nhỏ là lúc dễ chữa nhất, đừng để lỡ.', 'While it is small is the easiest time to treat it.'), true],
              [q('Cô uống thử vài tháng đi, không đỡ thì hãy quay lại viện', 'Try it for a few months, and go back if it does not help'), q('Vài tháng ấy khối u có đứng yên chờ cô không?', 'Will the tumour wait during those months?')],
              [q('Cô mua nhiều vào, nhiều người khen trên mạng lắm', 'Buy plenty, lots of people online praise it'), q('Lời khen trên mạng có ai kiểm tra không?', 'Has anyone checked those online reviews?')],
              [q('Cô nhịn ăn đi cho khối u chết đói', 'Stop eating so that the tumour starves'), q('Lúc đang chữa bệnh, cơ thể cô cần gì?', 'What does her body need during treatment?')]
            ],
            q('Dấu hiệu lừa đảo: hứa khỏi hẳn, chữa được mọi loại, bảo bỏ thuốc bác sĩ. Nhà con gặp quảng cáo như vậy thì cùng nhau hỏi bác sĩ.', 'Signs of a scam: a sure cure, for every kind, and telling you to drop the doctor’s treatment. If your family sees such an advert, ask a doctor together.'),
            { svg: figA1, alt: q('Điện thoại hiện quảng cáo chiếc lá.', 'A phone showing a leaf advert.') }),
          mc('b10ca-a2', 'connect',
            q('Quán ăn cháy rụi vì ba thứ hỏng cùng lúc: dây điện chập, bình chữa cháy hết hơi, chuông báo câm. Giống chuyện nào?', 'A restaurant burned down as three things failed at once: a wire shorted, the extinguisher was empty, the alarm was silent. Which story is that like?'),
            [
              [q('Vaccine chặn virus ở cửa', 'A vaccine stopping a virus at the door'), q('Trong quán có ai chặn được gì không?', 'Did anything get stopped in the restaurant?')],
              [q('Tìm ra khối u khi còn nhỏ', 'Finding a tumour while it is small'), q('Đám cháy có được phát hiện sớm không?', 'Was the fire noticed early?')],
              [q('Người bệnh theo đủ đợt thuốc', 'A patient keeping to every round'), q('Chuyện này nói về lúc hỏng hay lúc chữa?', 'Is this about things breaking or about curing?')],
              [q('Tế bào hỏng dần nhiều gene', 'A cell with many broken genes'), q('Hỏng riêng một thứ thì quán vẫn còn.', 'With just a single failure the restaurant would still stand.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: quán hỏng ba thứ trong một đêm, còn tế bào thường mất nhiều năm. Nhà con thử kiểm tra bình chữa cháy xem còn hạn không nhé.', 'The picture breaks at one point: the restaurant lost three things in a night, while a cell usually takes years. Why not check that your extinguisher at home is still in date?'),
            { svg: figA2, alt: q('Quán ăn và bình chữa cháy.', 'A restaurant and an extinguisher.') }),
          {
            id: 'b10ca-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn nói: “Ông tớ hút thuốc cả đời, 80 tuổi vẫn khoẻ. Vậy thuốc lá đâu có hại!” Con giải thích sao?', 'A friend says: “My grandpa has smoked all his life and is well at 80. So tobacco does no harm!” How do you explain it?'),
            figure: { svg: figA3, alt: q('Một ông cụ và điếu thuốc.', 'An old man and a cigarette.') },
            points: [
              q('Nguy cơ cao không phải là chắc chắn.', 'High risk is not certainty.'),
              q('Một người chưa đủ để kết luận.', 'A single person proves nothing.'),
              q('Phải so hàng nghìn người hút và không hút.', 'Compare thousands who smoke and who do not.')
            ],
            model: q('Mừng cho ông bạn! Nhưng hút thuốc làm tăng nguy cơ chứ không phải ai hút cũng bệnh. Một người may mắn thì chưa nói lên gì. Phải đếm hàng nghìn người: nhóm hút mắc ung thư phổi nhiều hơn hẳn nhóm không hút. Những người đã mất thì đâu còn kể chuyện được.', 'Good for your grandpa! But smoking raises the risk; it does not make every smoker ill. A single lucky person proves nothing. Count thousands: far more smokers than non-smokers get lung cancer. And those who died are not here to tell their story.'),
            explain: q('Ai mời hút thử, kể cả thuốc lá điện tử, con cứ nói “không” rồi đi chỗ khác. Nicotine bắt người trẻ nghiện rất nhanh.', 'If anyone offers you a try, vapes included, say “no” and walk off. Nicotine hooks young people very quickly.')
          }
        ],
        mission: q('Chơi trò “cộng dồn”: mỗi người tung một con xúc xắc, mỗi lượt là vài năm. Ra mặt một chấm thì ghi một lỗi. Ai đủ ba lỗi thì dừng. Mỗi người mất bao nhiêu lượt? Vì sao có người lâu, có người nhanh?', 'Play “adding up”: everyone rolls a die, each turn standing for a few years. A single dot means a fault. Three faults and you stop. How many turns did each person last? Why were some quick and some slow?')
      },
      review: {
        cards: [
          { id: 'b10ca-r1', front: q('Vì sao một lỗi trong gene chưa thành ung thư?', 'Why is a single gene fault not yet cancer?'), back: q('Còn phanh, còn đội sửa, còn bạch cầu.', 'Brakes, repair and white cells are still there.') },
          { id: 'b10ca-r2', front: q('Vì sao người già hay gặp hơn người trẻ?', 'Why is it commoner in older people?'), back: q('Lỗi khi chép DNA cộng dồn qua nhiều năm.', 'Copying faults add up over many years.') },
          { id: 'b10ca-r3', front: q('Nguyên nhân tránh được lớn nhất là gì?', 'What is the largest avoidable cause?'), back: q('Khói thuốc lá.', 'Tobacco smoke.') },
          { id: 'b10ca-r4', front: q('Hai loại vaccine nào giúp ngừa ung thư?', 'Which two vaccines help prevent cancer?'), back: q('Vaccine HPV và viêm gan B.', 'HPV and hepatitis B vaccines.') },
          { id: 'b10ca-r5', front: q('Tầm soát là gì?', 'What is screening?'), back: q('Đi tìm bệnh lúc chưa thấy triệu chứng.', 'Looking for illness before any symptoms.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
