/* Lesson: p12-quantum — Vật lí lượng tử (Chuyên đề Vật lí 12). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-quantum/photon-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', VI = '#7c3aed', EL = '#60a5fa', MT = '#94a3b8', YL = '#fde047';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, y1, x2, y2, c) { var L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)), u = (x2 - x1) / L, v = (y2 - y1) / L, r = function (n) { return Math.round(n * 10) / 10; }; return path('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + r(x2 - 8 * u + 6 * v) + ',' + r(y2 - 8 * v - 6 * u) + ' L' + x2 + ',' + y2 + ' L' + r(x2 - 8 * u - 6 * v) + ',' + r(y2 - 8 * v + 6 * u), c, 4); }
  function metal(x, w) { return rect(x, 82, w, 20, MT, 3); }
  function wave(x, y, k, c) { var s = 'M' + x + ',' + y, i; for (i = 0; i < k; i++) s += ' Q' + (x + i * 16 + 4) + ',' + (y - 14) + ' ' + (x + i * 16 + 8) + ',' + y + ' Q' + (x + i * 16 + 12) + ',' + (y + 14) + ' ' + (x + i * 16 + 16) + ',' + y; return path(s, c, 4); }
  function man(x, c) { return ball(x, 38, 9, c) + path('M' + x + ',49 V74 M' + (x - 13) + ',58 H' + (x + 13) + ' M' + x + ',74 L' + (x - 9) + ',98 M' + x + ',74 L' + (x + 9) + ',98', INK, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(48, 34, 50, 64, '#7f1d1d', 6) + path('M58,46 V86 M73,46 V86 M88,46 V86', '#f97316', 5) + sep(120) + ball(164, 64, 24, YL) + sep(210) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPacket = card(ball(56, 64, 7, YL) + ball(80, 50, 7, YL) + ball(84, 78, 7, YL) + ball(108, 64, 7, YL) + sep(132) + big(200, 78, 'E=h×f', INK, 36) + sep(268) + tick(302, 62), 126);
  var figColour = centred(ball(72, 64, 9, '#ef4444') + ball(112, 64, 14, '#22c55e') + ball(162, 64, 20, VI) + sep(198) + path('M218,92 L268,36 M252,38 L268,36 L268,52', INK, 5), 34);
  var figOne = centred(metal(48, 96) + ball(96, 92, 7, EL) + arr(62, 30, 88, 74, VI) + sep(162) + metal(180, 96) + ball(258, 40, 7, EL) + arr(230, 76, 248, 52, EL), 38);

  /* learning part 2 */
  var figEin = centred(rect(48, 26, 26, 76, VI, 3) + sep(92) + rect(110, 60, 26, 42, MT, 3) + rect(110, 26, 26, 34, EL, 3) + sep(154) + ball(184, 64, 8, EL) + arr(200, 64, 236, 64, EL), 58);
  var figDual = centred(wave(48, 64, 4, VI) + sep(130) + ball(156, 64, 8, VI) + ball(184, 64, 8, VI) + sep(212) + ball(240, 64, 8, EL) + wave(258, 64, 2, EL), 31);
  var figLevel = card(path('M48,94 H118 M48,60 H118 M48,36 H118', INK, 4) + ball(66, 36, 7, EL) + arr(92, 38, 92, 88, RD) + sep(138) + wave(158, 64, 3, '#f97316') + sep(224) + rect(244, 44, 62, 40, NT(), 3) + path('M260,46 V82 M274,46 V82 M294,46 V82', '#f97316', 4), 126);
  function NT() { return '#0f172a'; }

  /* where you meet it */
  var figPv = centred(ball(60, 40, 13, YL) + arr(74, 52, 94, 70, '#f59e0b') + rect(80, 78, 62, 18, '#1d4ed8', 3) + sep(162) + rect(188, 34, 52, 64, '#e2e8f0', 4) + path('M214,36 V96', INK, 4), 57);
  var figLed = centred('<path d="M52,86 V62 Q52,38 74,38 Q96,38 96,62 V86 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M64,88 V104 M84,88 V104', INK, 4) + sep(118) + big(158, 74, 'UV', VI, 32) + sep(198) + path('M218,64 Q246,38 274,64 Q246,90 218,64 Z', INK, 4) + ball(246, 64, 7, BL) + path('M222,94 L270,34', RD, 6), 37);

  /* questions */
  var figC1 = card(metal(48, 88) + arr(56, 28, 66, 74, '#ef4444') + arr(84, 28, 94, 74, '#ef4444') + arr(112, 28, 122, 74, '#ef4444') + sep(158) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(ball(60, 64, 7, EL) + arr(74, 64, 98, 64, EL) + path('M116,24 V44 M116,56 V72 M116,84 V104', INK, 6) + sep(142) + rect(166, 24, 16, 80, '#fff', 2) + sep(206) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(ball(62, 50, 8, '#3b82f6') + ball(84, 66, 8, '#3b82f6') + ball(62, 82, 8, '#3b82f6') + ball(106, 50, 8, '#3b82f6') + ball(106, 82, 8, '#3b82f6') + sep(130) + ball(162, 64, 8, VI) + sep(194) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(wave(46, 46, 4, '#ef4444') + metal(46, 66) + sep(132) + '<circle cx="168" cy="64" r="22" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M168,52 V64 H177', INK, 4) + sep(206) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(rect(48, 42, 62, 46, '#fff', 2) + path('M56,80 L72,60 L84,72 L94,62 L104,80', '#64748b', 4) + sep(130) + '<path d="M150,30 H186 L196,66 H140 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(metal(48, 84) + arr(58, 28, 80, 74, VI) + ball(118, 40, 7, EL) + sep(154) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(wave(48, 44, 4, VI) + path('M48,86 Q64,62 80,86 Q96,110 112,86', '#ef4444', 4) + sep(134) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(rect(48, 36, 70, 14, '#c4b5fd', 5) + path('M58,58 L52,72 M83,58 V72 M108,58 L114,72', VI, 4) + rect(48, 84, 70, 14, '#93c5fd', 5) + sep(140) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(rect(50, 24, 54, 80, '#fca5a5', 6) + rect(60, 36, 24, 32, '#fff', 3) + path('M62,86 H86', INK, 5) + sep(126) + rect(148, 50, 44, 26, '#86efac', 3) + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(rect(50, 70, 56, 22, '#e2e8f0', 5) + path('M60,68 V44 M96,68 V44 M68,34 Q78,24 88,34', INK, 4) + sep(128) + man(160, '#fcd9b6') + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(metal(48, 96) + ball(96, 92, 7, EL) + arr(62, 30, 88, 74, VI) + sep(162) + ball(188, 64, 8, VI) + wave(206, 64, 2, VI) + sep(258) + tick(292, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-quantum',
    version: 1,
    minutes: 45,
    summary: q('Ánh sáng đi thành từng gói gọi là photon. Tần số cao thì mỗi gói mạnh. Một photon chỉ bứt được electron khi riêng nó đã đủ năng lượng.', 'Light comes in packets called photons. Higher frequency, stronger packet. One photon frees an electron just when it alone has enough energy.'),
    terms: [q('photon (lượng tử ánh sáng)', 'photon'), q('hiệu ứng quang điện', 'photoelectric effect'), q('công thoát', 'work function'), q('lưỡng tính sóng – hạt', 'wave–particle duality')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'CƯỜNG DT', verified: '2026-12-27', title: q('Chuyên đề Vật lí 12, Bài 9: Hiệu ứng quang điện', 'Grade 12 special topic: the photoelectric effect (Vietnamese)'), url: 'https://www.youtube.com/watch?v=pL_VD-Du7Fk' },
      { kind: 'video', lang: 'en', source: 'Perimeter Institute for Theoretical Physics', verified: '2026-12-27', title: q('Giải thích hiệu ứng quang điện (tiếng Anh)', 'Photoelectric Effect Explained'), url: 'https://www.youtube.com/watch?v=jWbwDTPju-M' }
    ],
    steps: {
      hook: {
        scenario: q('Ngồi cạnh lò sưởi đỏ rực cả buổi tối, da nóng ran nhưng không bị cháy nắng. Trưa hè ở biển, chỉ nửa giờ là vai đỏ rát, tối về bong da.', 'Sit by a glowing red heater all evening: your skin is hot, but never sunburnt. At a summer beach, half an hour at noon leaves shoulders red and later peeling.'),
        prompt: q('Nắng có gì mà lò sưởi không có?', 'What does sunlight have that the heater lacks?'),
        figure: { svg: figHook, alt: q('Lò sưởi đỏ rực và Mặt Trời.', 'A glowing heater and the Sun.') },
        options: [
          { text: q('Nắng nóng hơn lò sưởi nhiều', 'Sunshine is much hotter') },
          { text: q('Nắng có gió biển mang muối', 'Sunshine comes with salty wind') },
          { text: q('Nắng có những hạt sáng mạnh hơn', 'Sunshine has stronger bits of light') }
        ],
        answer: 2,
        reveal: q('Ánh sáng đến thành từng hạt gọi là photon. Photon đỏ và hồng ngoại của lò sưởi chỉ làm da ấm. Trong nắng có photon tử ngoại, mỗi hạt đủ sức làm hỏng DNA. Đông hạt yếu cũng không bằng một hạt đủ mạnh. Vì thế trời mát vẫn có thể cháy nắng.', 'Light arrives in bits called photons. The heater’s red and infrared photons just warm the skin. Sunlight has ultraviolet photons, each strong enough to damage DNA. A crowd of weak ones cannot do what one strong one can. That is why you can burn even on a cool day.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-quantum/photon-lab',
        tasks: [
          { id: 'p12qu-t1', auto: true, text: q('Mở Bật ra hay không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Out or not. Get 4 cases right on the first guess.') },
          { id: 'p12qu-t2', auto: true, text: q('Mở Photon nào mạnh. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which photon is stronger. Get 4 cases right on the first guess.') },
          { id: 'p12qu-t3', auto: false, text: q('Chiếu điều khiển ti vi vào camera điện thoại rồi bấm nút. Màn hình có thấy đốm sáng mà mắt không thấy không? Làm xong thì đánh dấu.', 'Point a TV remote at a phone camera and press a button. Does the screen show a glow your eyes miss? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ánh sáng đi thành gói', 'Light comes in packets'), items: [
              { svg: figPacket, alt: q('Bốn hạt sáng, công thức E bằng h nhân f.', 'Four bits of light; E equals h times f.'), text: q('Ánh sáng gồm những **gói** gọi là **photon**. Mỗi gói mang năng lượng **E = h × f**.', 'Light is made of **packets** called **photons**. Each one carries energy **E = h × f**.') },
              { svg: figColour, alt: q('Hạt đỏ nhỏ, hạt lục vừa, hạt tím to.', 'A small red dot, a medium green, a large violet.'), text: q('**Tần số** càng cao, gói càng **mạnh**: đỏ yếu, tím mạnh, tử ngoại và tia X mạnh hơn nữa.', 'The higher the **frequency**, the **stronger** the packet: red weak, violet strong, ultraviolet and X-rays more so.') },
              { svg: figOne, alt: q('Một tia tới, một electron bay ra.', 'One ray in, one electron out.'), text: q('**Hiệu ứng quang điện**: ánh sáng làm electron bật khỏi kim loại. Mỗi electron nhận **đúng một photon**.', '**Photoelectric effect**: light knocks electrons out of metal. Each electron takes **exactly one photon**.') }
          ] },
          { type: 'check', question: mc('p12qu-c1', 'explain',
            q('Chiếu đèn đỏ vào tấm kẽm, không electron nào bật ra. Tăng sáng gấp 100 lần vẫn không có gì. Vì sao?', 'Red light on zinc frees no electrons. Make it 100 times brighter and still nothing. Why?'),
            [
              [q('Tấm kẽm phản xạ hết ánh sáng đỏ đi', 'The zinc reflects all the red light away'), q('Kẽm để lâu dưới đèn mạnh có ấm lên không?', 'Does zinc warm up under a strong lamp?')],
              [q('Hạt thì đông hơn, nhưng hạt nào cũng yếu', 'There are more photons, but each is too weak'), q('Electron chỉ gặp từng hạt một.', 'An electron meets just one at a time.'), true],
              [q('Phải chiếu thật lâu mới gom đủ năng lượng', 'It takes a long time to collect enough energy'), q('Tia tử ngoại có cần chờ không?', 'Does ultraviolet need any waiting?')],
              [q('Kẽm không có electron nào để bật ra cả', 'Zinc has no electrons that could come out'), q('Kẽm dẫn điện nhờ cái gì?', 'What lets zinc conduct electricity?')]
            ],
            q('Đây là điều sóng không giải thích được. Einstein giải bằng “gói” ánh sáng năm 1905, và nhận giải Nobel nhờ việc đó.', 'Waves could not explain this. Einstein did it with “packets” of light in 1905, and his Nobel Prize was for that work.'),
            { svg: figC1, alt: q('Ánh sáng đỏ rọi vào tấm kim loại.', 'Red light on a metal plate.') }) },
          { type: 'chain', title: q('Sổ thu chi của electron', 'The electron’s accounts'), items: [
              { svg: figEin, alt: q('Cột photon bằng cột công thoát cộng động năng.', 'The photon bar equals work function plus kinetic energy.'), text: q('Photon trả **công thoát** để kéo electron ra. Phần **còn dư** thành **động năng**.', 'The photon pays the **work function** to pull the electron out. The **rest** becomes **kinetic energy**.') },
              { svg: figDual, alt: q('Sóng, hạt, và electron cũng có sóng.', 'A wave, particles, and an electron with a wave.'), text: q('Ánh sáng **vừa là sóng, vừa là hạt**. Lạ hơn nữa, **electron cũng có bước sóng**.', 'Light is **both wave and particle**. Stranger still, **electrons have a wavelength too**.') },
              { svg: figLevel, alt: q('Electron rơi mức, phát sóng cam, ba vạch cam.', 'An electron drops a level; an orange wave; three orange lines.'), text: q('Trong nguyên tử, electron chỉ ở những **mức** nhất định. Rơi xuống mức thấp thì phát ra **đúng một màu**.', 'In atoms electrons sit just at certain **levels**. Dropping to a lower one gives off **one exact colour**.') }
          ] },
          { type: 'check', question: mc('p12qu-c2', 'predict',
            q('Bắn từng electron một qua hai khe rất hẹp, bắn thật lâu. Các chấm trên màn cuối cùng xếp thành hình gì?', 'Electrons are fired one by one through two very narrow slits, for a long time. What do the dots on the screen form?'),
            [
              [q('Đúng hai vạch, ngay sau hai khe', 'Just two bands, right behind the slits'), q('Nếu electron chỉ là viên bi thì sao?', 'What if electrons were just little balls?')],
              [q('Một chấm duy nhất ở chính giữa', 'One single dot in the very middle'), q('Bắn hàng nghìn lần mà lần nào cũng trúng một chỗ?', 'Thousands of shots, all landing on one spot?')],
              [q('Nhiều vạch dày, thưa xen kẽ nhau', 'Many bands, crowded and empty by turns'), q('Đó là hình giao thoa, dấu vết của sóng.', 'That is an interference pattern, the mark of a wave.'), true],
              [q('Chấm rải đều khắp cả tấm màn', 'Dots spread evenly over the screen'), q('Sóng qua hai khe thì có chỗ nào mạnh, chỗ nào yếu?', 'When waves pass two slits, are all places alike?')]
            ],
            q('Từng chấm là hạt, còn cả bức tranh là sóng. Thí nghiệm này đã làm được thật với electron, cả với phân tử lớn.', 'Each dot is a particle; the whole picture is a wave. This has really been done, with electrons and even with large molecules.'),
            { svg: figC2, alt: q('Electron, hai khe và tấm màn trống.', 'An electron, two slits and an empty screen.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figPv, alt: q('Pin mặt trời và cửa kính tự mở.', 'A solar panel and a sliding glass door.'), text: q('**Pin mặt trời**, **camera** và nhiều **cửa tự động** đều đổi photon thành dòng điện.', '**Solar cells**, **cameras** and many **automatic doors** turn photons into electric current.') },
              { svg: figLed, alt: q('Đèn LED, chữ UV, con mắt bị gạch.', 'An LED, the letters UV, a crossed-out eye.'), text: q('**Đèn LED** làm ngược lại: electron rơi mức, **phát photon**. Đừng nhìn thẳng vào đèn **UV** hay **laser**.', 'An **LED** does the reverse: electrons drop and **give off photons**. Never look into a **UV** lamp or a **laser**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Vẽ photon như viên bi chỉ để dễ đếm. Thật ra nó không có hình dạng hay màu sắc như vậy.', 'Photons are drawn as balls just for counting. They have no such shape or colour.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Một photon, một electron, và sóng.', 'A photon, an electron and a wave.') },
        keyPoints: [
          { svg: figColour, alt: q('Tần số quyết định sức mạnh.', 'Frequency sets strength.'), text: q('Độ sáng chỉ cho biết có bao nhiêu hạt.', 'Brightness just tells how many.') },
          { svg: figOne, alt: q('Một đổi một.', 'One for one.'), text: q('Không cộng dồn nhiều photon yếu.', 'Weak photons do not add up.') },
          { svg: figEin, alt: q('Trả rồi mới dư.', 'Pay first, then keep.'), text: q('Photon trừ công thoát ra động năng.', 'Photon minus work function is kinetic energy.') }
        ],
        links: [
          { lesson: 'p12-em-waves', note: q('Thang sóng điện từ xếp theo tần số cũng là xếp theo sức mạnh của photon.', 'Ordering electromagnetic waves by frequency also orders their photons by strength.') },
          { lesson: 'p12-radioactivity', note: q('Tia gamma là photon rất mạnh, mỗi hạt đủ làm ion hoá tế bào.', 'Gamma rays are very strong photons, each able to ionise cells.') }
        ]
      },
      practice: {
        questions: [
          mc('p12qu-p1', 'find-error',
            q('Một bạn viết: “Đèn xanh lam này sáng chói hơn đèn tím, nên mỗi photon của nó mạnh hơn.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “This blue lamp outshines the violet one, so each of its photons is stronger.” Where is the slip?'),
            [
              [q('Đèn tím lúc nào cũng sáng hơn đèn xanh', 'Violet lamps always outshine blue ones'), q('Độ sáng do màu hay do công suất đèn?', 'Is brightness set by colour, or by the lamp’s power?')],
              [q('Photon nào trên đời cũng mạnh bằng nhau', 'All photons in the world are equally strong'), q('Tia X và sóng radio có giống nhau không?', 'Are X-rays and radio alike?')],
              [q('Đèn không phát ra photon, chỉ phát ra nhiệt', 'Lamps give off heat, not photons'), q('Vậy mắt con nhận được cái gì?', 'Then what reaches your eyes?')],
              [q('Sáng là nhiều photon; mạnh yếu là do tần số', 'Bright means many; strength depends on frequency'), q('Tần số tím cao hơn nên từng hạt mạnh hơn.', 'Violet has the higher frequency, so each is stronger.'), true]
            ],
            q('Giống mưa: mưa to là nhiều giọt, còn hạt mưa đá thì mỗi viên nặng hơn hẳn.', 'Like weather: heavy rain means many drops, while in hail each single piece hits harder.'),
            { svg: figP1, alt: q('Nhiều hạt xanh lam và một hạt tím.', 'Many blue dots and one violet dot.') }),
          mc('p12qu-p2', 'what-if',
            q('Nếu ánh sáng chỉ là sóng chứ không có hạt, thì chiếu đèn đỏ yếu vào kẽm thật lâu sẽ ra sao?', 'If light were just a wave with no particles, what would a weak red lamp on zinc do after a long time?'),
            [
              [q('Không có gì, dù chờ cả năm trời', 'Nothing, even after waiting a year'), q('Sóng có rót năng lượng vào liên tục không?', 'Does a wave keep pouring energy in?')],
              [q('Kẽm sẽ đổi hẳn sang màu đỏ', 'The zinc would turn red for good'), q('Chiếu đèn màu có nhuộm được kim loại không?', 'Does coloured light dye metal?')],
              [q('Electron gom dần cho đủ rồi bật ra', 'Electrons would save up, then come out'), q('Thực tế không thấy vậy, nên ánh sáng phải có hạt.', 'In reality this never happens, so light must have particles.'), true],
              [q('Electron bật ra ngay từ giây đầu', 'Electrons would come out at once'), q('Sóng yếu thì năng lượng đến nhanh hay chậm?', 'Does a weak wave bring energy fast, or slowly?')]
            ],
            q('Khoa học hay làm thế: giả sử ý cũ đúng, suy ra phải thấy gì, rồi đi đo. Đo khác thì phải sửa ý cũ.', 'Science often works so: suppose the old idea is right, work out what you should see, then measure. If it differs, mend the idea.'),
            { svg: figP2, alt: q('Sóng đỏ, tấm kẽm và đồng hồ.', 'A red wave, a zinc plate and a clock.') }),
          mc('p12qu-p3', 'explain',
            q('Ngày trước, phòng tráng ảnh đen trắng chỉ thắp đèn đỏ mờ. Vì sao đèn đỏ thì được mà đèn trắng thì hỏng ảnh?', 'Old darkrooms for black-and-white photos used just a dim red lamp. Why was red fine, while white light spoiled the picture?'),
            [
              [q('Vì đèn đỏ ấm hơn nên làm thuốc tráng ảnh chạy nhanh hơn', 'Red lamps are warmer, so the chemicals work much faster'), q('Nếu cần ấm thì sao không bật thêm đèn trắng?', 'If warmth was needed, why not add white light?')],
              [q('Vì photon đỏ quá yếu, không làm giấy ảnh đổi được', 'Red photons are too weak to change the paper at all'), q('Đèn trắng có lẫn xanh và tím, đủ sức.', 'White light holds blue and violet, which are strong enough.'), true],
              [q('Vì mắt người nhìn màu đỏ rõ nhất khi ở trong bóng tối', 'Human eyes see red best of all when they are in the dark'), q('Trong tối, mắt nhạy màu đỏ hay kém hơn?', 'In the dark, are eyes better or worse at red?')],
              [q('Vì giấy ảnh thời đó được làm ra từ loại giấy màu đỏ', 'Photo paper in those days was made out of red paper'), q('Ảnh đen trắng thì giấy màu gì?', 'What colour is the paper of such photos?')]
            ],
            q('Phim màu thì nhạy với cả ánh sáng đỏ, nên phải làm trong bóng tối hoàn toàn.', 'Colour film reacts to red light too, so it had to be handled in complete darkness.'),
            { svg: figP3, alt: q('Tấm ảnh và ngọn đèn đỏ.', 'A photo and a red lamp.') }),
          {
            id: 'p12qu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Photon 310 nm có năng lượng 1240 : 310 (eV). Kim loại giữ electron bằng 2,3 eV. Electron bật ra mang nhiều nhất bao nhiêu eV?', 'A 310 nm photon has energy 1240 : 310 (eV). The metal holds electrons with 2.3 eV. At most how many eV does a freed electron carry?'),
            figure: { svg: figP4, alt: q('Tia tím, tấm kim loại, electron bay ra.', 'A violet ray, a metal plate, an electron flying out.') },
            answer: 1.7, tolerance: 0, unit: q('eV', 'eV'),
            commonErrors: [
              { value: 4, feedback: q('Đó là năng lượng của photon. Electron phải trả phần nào để thoát?', 'That is the photon’s energy. What must the electron pay to leave?') },
              { value: 6.3, feedback: q('Con đang cộng. Kim loại cho thêm, hay lấy bớt?', 'You added. Does the metal give energy, or take it?') }
            ],
            wrongFeedback: q('Tính năng lượng photon trước.', 'Find the photon’s energy first.'),
            hint: q('4 trừ 2,3.', '4 minus 2.3.'),
            explain: q('1240 : 310 = 4 (eV); 4 − 2,3 = 1,7 (eV). Electron nằm sâu hơn thì phải trả thêm, nên đây là mức nhiều nhất.', '1240 : 310 = 4 (eV); 4 − 2.3 = 1.7 (eV). Electrons from deeper pay more, so this is the most.')
          },
          {
            id: 'p12qu-p5', type: 'order', kind: 'predict',
            prompt: q('Tia tử ngoại rọi vào kẽm. Xếp lại chuyện của một electron.', 'Ultraviolet falls on zinc. Put one electron’s story in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Một photon tới tấm kim loại', 'A photon reaches the metal') },
              { text: q('Một electron nuốt trọn photon ấy', 'One electron swallows it whole') },
              { text: q('Electron trả công để thoát ra', 'It pays the price of leaving') },
              { text: q('Phần còn dư thành động năng', 'What is left becomes kinetic energy') }
            ],
            wrongFeedback: q('Electron lấy đâu ra năng lượng để trả?', 'Where does it get the energy to pay?'),
            hint: q('Tới, nuốt, trả, dư.', 'Arrive, swallow, pay, left over.'),
            explain: q('Photon không chia lẻ được: electron nhận cả gói, hoặc không nhận gì.', 'A photon cannot be split: the electron takes the whole packet or nothing.')
          },
          mc('p12qu-p6', 'compute',
            q('Năng lượng photon tỉ lệ nghịch với bước sóng. Photon 250 nm mạnh gấp mấy lần photon 1000 nm?', 'A photon’s energy goes inversely with wavelength. How many times stronger is a 250 nm photon than a 1000 nm one?'),
            [
              [q('4 lần', '4 times'), q('1000 : 250 = 4: sóng ngắn thì mạnh.', '1000 : 250 = 4: short waves are strong.'), true],
              [q('750 lần', '750 times'), q('Trừ cho nhau thì ra số lần được không?', 'Does taking one from the other tell how many times?')],
              [q('0,25 lần', '0.25 times'), q('Sóng ngắn hơn thì mạnh hơn hay yếu hơn?', 'Is a shorter wave stronger, or weaker?')],
              [q('16 lần', '16 times'), q('Tỉ lệ nghịch có cần bình phương không?', 'Does “inversely” need squaring?')]
            ],
            q('250 nm là tử ngoại diệt khuẩn, 1000 nm là hồng ngoại của điều khiển ti vi. Một bên phá được DNA, một bên thì không.', '250 nm is germ-killing ultraviolet; 1000 nm is near what TV remotes use. One can break DNA, the other cannot.'),
            { svg: figP6, alt: q('Một sóng ngắn và một sóng dài.', 'A short wave and a long wave.') })
        ]
      },
      apply: {
        intro: q('Đèn diệt khuẩn của mẹ, máy bán nước, và bộ phát Wi-Fi của bà.', 'Mum’s germ lamp, a drinks machine, and Grandma’s Wi-Fi worry.'),
        questions: [
          mc('p12qu-a1', 'real-world',
            q('Mẹ con mua đèn tử ngoại diệt khuẩn, định bật suốt đêm trong phòng khi cả nhà ngủ. Con khuyên gì?', 'Mum bought an ultraviolet germ-killing lamp and plans to leave it on all night while you sleep. Your advice?'),
            [
              [q('Chỉ bật khi phòng không có ai, vì tia này hại da và mắt', 'Use it just in an empty room, as it harms skin and eyes'), q('Photon đủ sức phá DNA vi khuẩn thì cũng phá DNA của ta.', 'Photons that break germ DNA break ours too.'), true],
              [q('Bật cũng được, miễn là cả nhà nhắm mắt lại khi ngủ', 'It is fine, as long as everyone keeps their eyes shut'), q('Còn da mặt, da tay thì che bằng gì?', 'And what covers your face and hands?')],
              [q('Cứ bật, vì ánh sáng tím mờ thế kia thì có hại gì đâu', 'Go ahead, what harm could such a dim violet glow do'), q('Mắt có thấy được phần tử ngoại không?', 'Can eyes see the ultraviolet part?')],
              [q('Để đèn sát giường cho sạch hơn, vì ta quen nắng rồi', 'Put it right by the bed, since we are used to sunshine'), q('Tia 250 nm của Mặt Trời có xuống tới đất không?', 'Does the Sun’s 250 nm light reach the ground?')]
            ],
            q('Tầng ozone chặn hết loại tia này của Mặt Trời nên da ta chưa từng quen. Lỡ nhìn vào mà mắt đỏ, cộm, chảy nước thì đi khám mắt.', 'The ozone layer stops all of this kind from the Sun, so our skin has never met it. If eyes turn red, gritty and watery after exposure, see an eye doctor.'),
            { svg: figA1, alt: q('Đèn tử ngoại phía trên chiếc giường.', 'An ultraviolet lamp above a bed.') }),
          mc('p12qu-a2', 'connect',
            q('Máy bán nước chỉ nhận một tờ mỗi lần và tờ ấy phải từ 10 nghìn. Có cả xấp tiền lẻ cũng chịu. Giống ý nào trong bài?', 'A drinks machine takes one note at a time, and it must be 10 thousand or more. A stack of small notes is no use. Which idea is that like?'),
            [
              [q('Electron cũng có bước sóng', 'Electrons have wavelengths too'), q('Tờ tiền có đang giao thoa không?', 'Are the notes interfering?')],
              [q('Màu tím có tần số cao', 'Violet has a high frequency'), q('Ở đây nói về màu, hay về cách nhận?', 'Is this about colour, or about how it is taken?')],
              [q('Mức năng lượng của nguyên tử', 'Energy levels in an atom'), q('Máy có nhảy từ mức này xuống mức kia không?', 'Does the machine drop between levels?')],
              [q('Từng electron, từng photon', 'One electron, one photon'), q('Không cộng dồn: một gói phải đủ ngay.', 'No saving up: one packet must be enough.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: máy thối lại tiền thừa, còn electron giữ luôn phần dư để bay nhanh hơn.', 'The picture breaks at one point: a machine gives change, while the electron keeps the extra and flies faster.'),
            { svg: figA2, alt: q('Máy bán nước và tờ tiền.', 'A drinks machine and a note.') }),
          {
            id: 'p12qu-a3', type: 'open', kind: 'explain',
            prompt: q('Bà không cho đặt bộ phát Wi-Fi trong nhà: “Sóng ấy chiếu ngày đêm, lâu dần cũng hại như tia X.” Con giải thích sao?', 'Grandma wants no Wi-Fi box at home: “Those waves hit us day and night, and in time they harm like X-rays.” How do you explain?'),
            figure: { svg: figA3, alt: q('Bộ phát Wi-Fi và một người.', 'A Wi-Fi box and a person.') },
            points: [
              q('Photon Wi-Fi yếu hơn ánh sáng cả trăm nghìn lần.', 'Wi-Fi photons are about 100 000 times weaker than light.'),
              q('Yếu thì không bứt được electron, dù chiếu lâu.', 'Weak ones free no electrons, however long they shine.'),
              q('Tia X thì mỗi photon đã đủ mạnh.', 'With X-rays every single photon is strong enough.')
            ],
            model: q('Con nói bà ơi, sóng Wi-Fi giống mưa bụi, còn tia X giống mưa đá. Mưa bụi cả năm cũng không làm vỡ ngói. Từng hạt Wi-Fi yếu hơn cả ánh đèn trong nhà trăm nghìn lần, không phá được DNA. Tia X thì mỗi hạt đã đủ sức, nên mới phải hạn chế.', 'I would say Wi-Fi is like drizzle and X-rays like hail. A year of drizzle breaks no roof tile. Each Wi-Fi photon is about 100 000 times weaker than those from our lamp, and cannot break DNA. With X-rays each one is strong enough, so we limit them.'),
            explain: q('Sóng vô tuyến rất mạnh có thể làm nóng, như trong lò vi sóng, nên thiết bị có giới hạn công suất. Bộ phát ở nhà thấp hơn mức ấy rất nhiều.', 'Very strong radio waves can heat things, as in a microwave oven, so devices have power limits. A home box is far below them.')
          }
        ],
        mission: q('Nhìn quanh nhà: chỗ nào đang biến ánh sáng thành điện, chỗ nào biến điện thành ánh sáng?', 'Look round your home: what turns light into electricity, and what turns electricity into light?')
      },
      review: {
        cards: [
          { id: 'p12qu-r1', front: q('Photon là gì?', 'What is a photon?'), back: q('Một gói năng lượng ánh sáng.', 'One packet of light energy.') },
          { id: 'p12qu-r2', front: q('Photon mạnh hay yếu do đâu?', 'What makes a photon strong?'), back: q('Do tần số.', 'Its frequency.') },
          { id: 'p12qu-r3', front: q('Đèn sáng hơn nghĩa là gì?', 'What does a brighter lamp mean?'), back: q('Nhiều photon hơn mỗi giây.', 'More photons each second.') },
          { id: 'p12qu-r4', front: q('Công thoát là gì?', 'What is the work function?'), back: q('Năng lượng ít nhất để electron rời kim loại.', 'The least energy an electron needs to leave the metal.') },
          { id: 'p12qu-r5', front: q('Ánh sáng là sóng hay hạt?', 'Is light a wave or particles?'), back: q('Cả hai, tuỳ cách ta quan sát.', 'Both, depending on how we look.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
