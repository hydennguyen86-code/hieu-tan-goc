/* Lesson: p11-sensors — Cảm biến và mạch tự động (Chuyên đề Vật lí 11). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-sensors/sensor-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', YE = '#fde047';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ldr(x, y) { return ball(x, y, 19, '#fef08a') + path('M' + (x - 9) + ',' + (y + 8) + ' V' + (y - 8) + ' H' + (x - 3) + ' V' + (y + 7) + ' H' + (x + 3) + ' V' + (y - 8) + ' H' + (x + 9) + ' V' + (y + 8), INK, 3); }
  function moon(x) { return '<path d="M' + (x + 14) + ',38 Q' + (x - 20) + ',42 ' + (x - 20) + ',66 Q' + (x - 20) + ',90 ' + (x + 14) + ',94 Q' + (x - 4) + ',84 ' + (x - 4) + ',66 Q' + (x - 4) + ',48 ' + (x + 14) + ',38 Z" fill="' + YE + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function lamp(x, on) { return path('M' + (x - 24) + ',104 V40 Q' + (x - 24) + ',28 ' + (x - 6) + ',28 H' + (x + 4), '#64748b', 6) + rect(x - 2, 24, 28, 12, on ? YE : '#94a3b8', 4) + (on ? path('M' + (x + 2) + ',44 L' + (x - 4) + ',60 M' + (x + 12) + ',44 V62 M' + (x + 22) + ',44 L' + (x + 28) + ',60', '#eab308', 4) : ''); }
  function therm(x, h, c) { return rect(x - 8, 26, 16, 64, '#fff', 8) + '<rect x="' + (x - 4) + '" y="' + (88 - h) + '" width="8" height="' + h + '" fill="' + c + '"/>' + ball(x, 92, 11, c); }
  function res(x, w, c) { return path('M' + x + ',64 H' + (x + 8) + ' M' + (x + 8 + w) + ',64 H' + (x + 16 + w), INK, 4) + rect(x + 8, 52, w, 24, c, 2); }
  function clock(x) { return '<circle cx="' + x + '" cy="64" r="22" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M' + x + ',52 V64 H' + (x + 9), INK, 4); }
  function alarm(x) { return '<ellipse cx="' + x + '" cy="52" rx="34" ry="16" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + ball(x, 54, 5, RD) + path('M' + (x - 24) + ',34 H' + (x + 24), INK, 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(ball(70, 64, 21, YE) + sep(104) + lamp(150, true) + sep(192) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figLdr = centred(ball(62, 38, 11, YE) + res(42, 26, '#fef08a') + sep(106) + '<path d="M150,18 Q132,22 132,36 Q132,48 150,50 Q142,44 142,34 Q142,24 150,18 Z" fill="' + YE + '" stroke="' + INK + '" stroke-width="3"/>' + res(122, 74, '#fef08a'), 73);
  var figNtc = centred(therm(56, 52, RD) + res(76, 18, '#fecaca') + sep(124) + therm(148, 16, BL) + res(168, 70, '#fecaca'), 50);
  var figDivider = card(res(44, 60, '#fecaca') + res(120, 20, '#cbd5e1') + path('M52,92 H112 M52,86 V98 M112,86 V98', RD, 4) + path('M128,92 H148 M128,86 V98 M148,86 V98', BL, 4) + sep(172) + tick(206, 62), 126);

  /* learning part 2 */
  var figCompare = centred(rect(48, 42, 20, 58, BL, 2) + rect(80, 54, 20, 46, OR, 2) + sep(118) + '<path d="M138,34 V94 L186,64 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + sep(204) + path('M220,94 H246 V36 H274', GN, 6), 38);
  var figRelay = centred(path('M44,64 H58', BL, 4) + rect(58, 44, 28, 40, '#bfdbfe', 3) + path('M60,54 H84 M60,64 H84 M60,74 H84', BL, 4) + sep(104) + path('M120,82 H138 L164,58 M168,82 H188', RD, 8) + sep(204) + ball(240, 66, 21, '#fca5a5') + path('M232,78 V56 L240,68 L248,56 V78', INK, 4), 48);
  var figKnob = centred(ball(74, 64, 24, '#cbd5e1') + path('M74,64 L88,48', INK, 6) + sep(114) + path('M136,40 V96', INK, 4) + path('M126,82 H148', '#94a3b8', 6) + path('M126,52 H148', OR, 6) + sep(164) + lamp(212, true), 55);

  /* where you meet it */
  var figHouse = centred(rect(46, 26, 44, 76, '#e0f2fe', 5) + path('M46,52 H90 M82,34 V44 M82,60 V76', INK, 4) + sep(108) + rect(124, 38, 66, 26, '#fff', 5) + path('M136,74 V86 M157,74 V86 M178,74 V86', '#38bdf8', 4) + sep(206) + lamp(248, true), 39);
  var figSmoke = card(alarm(82) + path('M62,96 Q54,86 62,76 M82,98 Q74,88 82,78 M102,96 Q94,86 102,76', '#64748b', 4) + sep(134) + path('M156,40 Q168,64 156,88 M174,30 Q192,64 174,98', RD, 6) + sep(204) + tick(238, 62), 126);

  /* questions */
  var figC1 = card(therm(68, 34, RD) + sep(98) + rect(114, 48, 70, 30, '#e2e8f0', 14) + rect(124, 56, 30, 14, '#bbf7d0', 2) + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(moon(72) + sep(104) + ball(142, 56, 18, '#fff') + rect(134, 74, 16, 12, '#94a3b8', 2) + path('M180,64 H164', INK, 0) + ldr(192, 60) + sep(226) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(rect(44, 38, 80, 30, '#fff', 5) + path('M58,78 V92 M84,78 V92 M110,78 V92', '#38bdf8', 4) + sep(142) + therm(170, 30, RD) + sep(198) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(rect(44, 44, 80, 54, '#bae6fd', 3) + '<path d="M66,72 Q82,56 98,72 Q82,88 66,72 Z M98,72 L110,62 V82 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(142) + path('M158,64 H178 M196,64 H216', INK, 6) + sep(232) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(lamp(74, false) + sep(114) + clock(150) + sep(186) + ldr(220, 64) + sep(252) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(res(44, 26, '#cbd5e1') + ldr(114, 64) + path('M133,64 H146', INK, 4) + sep(162) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M48,48 H112 L106,96 Q104,102 96,102 H64 Q56,102 54,96 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(130) + therm(158, 36, RD) + sep(186) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(alarm(82) + sep(134) + clock(170) + sep(206) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(ball(70, 70, 18, '#cbd5e1') + rect(80, 50, 30, 14, '#cbd5e1', 3) + sep(130) + ball(160, 46, 9, '#fcd9b6') + path('M160,56 V78 M160,78 L150,98 M160,78 L172,96 M148,66 H174', INK, 4) + ball(200, 46, 9, '#fcd9b6') + path('M200,56 V78 M200,78 L190,98 M200,78 L212,96 M188,66 H214', INK, 4) + sep(234) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M48,58 L84,30 L120,58 V100 H48 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + rect(76, 74, 18, 26, '#93c5fd', 1) + sep(140) + ldr(174, 64) + sep(208) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ldr(68, 64) + sep(100) + '<path d="M118,36 V92 L164,64 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + sep(182) + path('M198,82 H214 L240,58 M244,82 H262', RD, 8) + sep(278) + lamp(330, true), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-sensors',
    version: 1,
    minutes: 45,
    summary: q('Cảm biến đổi sáng tối, nóng lạnh thành số vôn. Mạch so số vôn ấy với mức đặt sẵn, rồi rơ le đóng ngắt dòng lớn cho đèn, máy bơm.', 'Sensors turn light or heat into volts. A circuit compares them with a set level, then a relay switches the big current for lamps and pumps.'),
    terms: [q('cảm biến', 'sensor'), q('bộ khuếch đại thuật toán', 'operational amplifier'), q('rơ le', 'relay'), q('mạch chia thế', 'voltage divider')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VQT GV', verified: '2026-12-27', title: q('Chuyên đề Vật lí 11, Bài 7: Cảm biến', 'Grade 11 special topic: sensors (Vietnamese)'), url: 'https://www.youtube.com/watch?v=eNjGRo-RMUc' },
      { kind: 'video', lang: 'en', source: 'JRoc Physics', verified: '2026-12-27', title: q('Mạch chia thế đo nhiệt độ (tiếng Anh)', 'Potential Dividers: Temperature Sensing Circuits'), url: 'https://www.youtube.com/watch?v=y0qZ663Gl2Y' }
    ],
    steps: {
      hook: {
        scenario: q('Giữa trưa nắng chang chang, cả dãy đèn đường đều tắt. Riêng một cây vẫn sáng trưng. Thợ điện trèo lên, thấy một chiếc lá khô dính trên nóc đèn.', 'At blazing noon every street lamp is off but one, which is shining bright. An electrician climbs up and finds a dry leaf stuck on top.'),
        prompt: q('Chiếc lá làm gì mà đèn sáng?', 'How did a leaf light the lamp?'),
        figure: { svg: figHook, alt: q('Mặt trời và cây đèn đang sáng.', 'The Sun and a lit lamp.') },
        options: [
          { text: q('Lá khô dẫn điện sang bóng đèn', 'The dry leaf conducted electricity') },
          { text: q('Lá che mất mắt cảm biến', 'The leaf covered the sensor') },
          { text: q('Lá giữ nóng nên đèn tự bật', 'The leaf held heat in') }
        ],
        answer: 2,
        reveal: q('Trên nóc đèn có một quang trở nhìn lên trời. Lá che kín, nó thấy tối. Trong tối, điện trở của nó tăng vọt, số vôn trên nó tăng theo và vượt mức đã đặt. Mạch bèn đóng rơ le, bật đèn. Mạch không biết trưa hay tối. Nó chỉ biết con mắt ấy sáng hay tối.', 'A light sensor on top looks at the sky. Covered by the leaf, it sees dark. Its resistance shoots up, its volts rise past the set level, and the circuit closes a relay. It does not know noon from night. It knows just whether that eye is lit.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-sensors/sensor-lab',
        tasks: [
          { id: 'p11sn-t1', auto: true, text: q('Mở Số vôn đổi sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How the volts change. Get 4 cases right on the first guess.') },
          { id: 'p11sn-t2', auto: true, text: q('Mở Máy sẽ làm gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What the machine does. Get 4 cases right on the first guess.') },
          { id: 'p11sn-t3', auto: false, text: q('Bật chế độ tự chỉnh độ sáng trên điện thoại, rồi lấy tay che mép trên màn hình. Màn hình có tối đi không? Làm xong thì đánh dấu.', 'Turn on auto-brightness on a phone, then cover the top edge of the screen. Does it dim? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đổi thế giới ra số vôn', 'Turning the world into volts'), items: [
              { svg: figLdr, alt: q('Sáng: điện trở ngắn. Tối: điện trở dài.', 'Light: a short resistor. Dark: a long one.'), text: q('**Quang trở**: trời **sáng**, điện trở **nhỏ**. Trời **tối**, điện trở **lớn** gấp hàng trăm lần.', '**Light sensor (LDR)**: in **light**, **small** resistance. In the **dark** it is hundreds of times **larger**.') },
              { svg: figNtc, alt: q('Nóng: điện trở ngắn. Lạnh: điện trở dài.', 'Hot: a short resistor. Cold: a long one.'), text: q('**Nhiệt điện trở NTC**: càng **nóng** thì điện trở càng **nhỏ**. Lạnh đi thì ngược lại.', '**NTC thermistor**: the **hotter** it is, the **smaller** its resistance. Cooling does the opposite.') },
              { svg: figDivider, alt: q('Hai điện trở nối tiếp, cái dài giữ nhiều vôn.', 'Two resistors in series; the long one holds more volts.'), text: q('Nối tiếp cảm biến với một điện trở cố định. **Điện trở lớn hơn** thì **giữ nhiều vôn hơn**.', 'Put the sensor in series with a fixed resistor. The **larger resistance holds more volts**.') }
          ] },
          { type: 'check', question: mc('p11sn-c1', 'explain',
            q('Nhiệt kế điện tử có NTC nối tiếp một điện trở cố định. Người sốt ngậm vào, số vôn trên NTC giảm. Vì sao?', 'A digital thermometer has an NTC in series with a fixed resistor. With a fever, the volts across the NTC drop. Why?'),
            [
              [q('Nước bọt làm pin của nhiệt kế yếu hẳn đi', 'Saliva makes the thermometer’s battery go weak'), q('Lau khô rồi áp vào cốc nước ấm thì sao?', 'Dry it and touch a warm cup: what then?')],
              [q('NTC nóng nên điện trở nhỏ, phần vôn nó giữ ít đi', 'The hot NTC resists less, so its share is smaller'), q('Tổng số vôn vẫn vậy, chỉ chia lại.', 'The total is unchanged, just shared afresh.'), true],
              [q('NTC nóng nên bị đứt, dòng điện không qua được', 'The hot NTC snaps and no current can get through'), q('Đứt rồi thì lần sau còn đo được không?', 'If it snapped, could you use it again?')],
              [q('Điện trở cố định bị nóng chảy ở bên trong máy', 'The fixed resistor melts inside the thermometer'), q('Điện trở ấy nằm ở đầu ngậm hay trong thân?', 'Is that resistor in the tip, or in the body?')]
            ],
            q('Chip trong máy đổi số vôn ấy ra độ C bằng một bảng đã đo sẵn ở nhà máy.', 'A chip turns those volts into °C with a table measured at the factory.'),
            { svg: figC1, alt: q('Nhiệt kế và cây đo điện tử.', 'A thermometer and an electronic one.') }) },
          { type: 'chain', title: q('Từ số vôn tới việc làm', 'From volts to action'), items: [
              { svg: figCompare, alt: q('Hai cột so nhau, tam giác, bậc nhảy lên.', 'Two bars compared, a triangle, a step up.'), text: q('**Bộ khuếch đại thuật toán** so hai số vôn. Hơn **một chút** thôi, đầu ra **nhảy hẳn** sang mức khác.', 'An **op-amp** compares two voltages. Just **a little more** and its output **jumps** to the other level.') },
              { svg: figRelay, alt: q('Cuộn dây nhỏ, công tắc, động cơ.', 'A small coil, a switch, a motor.'), text: q('Đầu ra quá yếu để chạy máy bơm. Nó đóng **rơ le**: **dòng nhỏ** điều khiển **dòng lớn**.', 'That output is too weak for a pump. It closes a **relay**: a **small current** controls a **big one**.') },
              { svg: figKnob, alt: q('Núm vặn, mức nâng lên, đèn sáng.', 'A knob, a raised level, a lit lamp.'), text: q('Vặn **biến trở** là dời **mức so sánh**. Muốn đèn bật **sớm hay muộn** đều được.', 'Turning a **variable resistor** moves the **set level**, so the lamp can come on **earlier or later**.') }
          ] },
          { type: 'check', question: mc('p11sn-c2', 'predict',
            q('Đèn cảm biến ánh sáng bị lắp sai: mắt cảm biến nhìn thẳng vào chính bóng đèn. Trời tối thì sao?', 'A light-sensing lamp is fitted wrongly: its sensor faces its own bulb. What happens at dusk?'),
            [
              [q('Đèn vẫn sáng yên suốt cả đêm', 'It stays lit all night'), q('Bóng sáng thì mắt cảm biến thấy gì?', 'Once lit, what does the sensor see?')],
              [q('Đèn không bật lần nào', 'It never comes on'), q('Lúc trời vừa tối, bóng còn tắt, cảm biến thấy gì?', 'At dusk, bulb still off, what does the sensor see?')],
              [q('Đèn cứ bật rồi lại tắt', 'It keeps going on and off'), q('Bật thì thấy sáng nên tắt, tắt thì thấy tối nên bật.', 'Lit it sees light and stops; off it sees dark and starts.'), true],
              [q('Đèn sáng gấp đôi', 'It shines twice as bright'), q('Mạch này chỉnh độ sáng hay chỉ bật tắt?', 'Does this circuit dim, or just switch?')]
            ],
            q('Thợ lắp để mắt cảm biến ngửa lên trời hoặc che khỏi bóng. Mạch tốt còn đợi vài phút mới đổi.', 'Fitters point the sensor at the sky or shield it from the bulb. Good circuits also wait a few minutes before switching.'),
            { svg: figC2, alt: q('Trăng, bóng đèn và mắt cảm biến.', 'The Moon, a bulb and a sensor.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figHouse, alt: q('Tủ lạnh, máy lạnh, đèn hành lang.', 'A fridge, an air conditioner, a hall lamp.'), text: q('**Tủ lạnh, máy lạnh, nồi cơm, đèn hành lang**: máy nào tự bật tắt cũng có **cảm biến**.', '**Fridge, air conditioner, rice cooker, hall lamp**: whatever switches itself has a **sensor**.') },
              { svg: figSmoke, alt: q('Máy báo khói kêu.', 'A smoke alarm sounding.'), text: q('**Máy báo khói, báo rò gas** canh lúc cả nhà ngủ. Mỗi tháng **bấm nút thử** một lần.', '**Smoke and gas alarms** keep watch while you sleep. **Press the test button** once a month.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây coi cảm biến phản ứng tức thì. Thật ra nó cần vài giây, và mỗi chiếc lệch nhau một ít.', 'Here sensors react at once. Really they need seconds, and each one differs a little.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Mắt cảm biến, mạch so sánh, rơ le, đèn.', 'A sensor, a comparer, a relay, a lamp.') },
        keyPoints: [
          { svg: figLdr, alt: q('Cảm biến đổi điện trở.', 'Sensors change resistance.'), text: q('Tối hay lạnh thì điện trở lớn.', 'Dark or cold means large resistance.') },
          { svg: figCompare, alt: q('Mạch so với mức đặt sẵn.', 'The circuit compares.'), text: q('Hơn một chút là nhảy hẳn.', 'A little over and it jumps.') },
          { svg: figRelay, alt: q('Rơ le ra tay.', 'The relay acts.'), text: q('Dòng nhỏ đóng ngắt dòng lớn.', 'A small current switches a big one.') }
        ],
        links: [
          { lesson: 'p11-resistance', note: q('Quang trở và nhiệt điện trở đã gặp ở đó. Ở đây chúng được giao việc.', 'You met light and heat sensors there. Here they are put to work.') },
          { lesson: 'p11-emf', note: q('Số vôn của nguồn được chia cho các điện trở nối tiếp, cái lớn được phần lớn.', 'A supply’s volts are shared among series resistors, the larger getting more.') }
        ]
      },
      practice: {
        questions: [
          mc('p11sn-p1', 'find-error',
            q('Một bạn viết: “Máy lạnh mát được là nhờ cảm biến nhiệt thổi hơi lạnh ra.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “An air conditioner cools because its heat sensor blows cold air.” Where is the slip?'),
            [
              [q('Máy lạnh không có cảm biến nào', 'Air conditioners have no sensors'), q('Vậy làm sao máy biết đã đủ mát mà nghỉ?', 'Then how does it know when to rest?')],
              [q('Phải nói là cảm biến thổi hơi nóng mới đúng', 'The sensor really blows hot air, not cold air'), q('Một hạt nhỏ xíu có thổi được gió không?', 'Can a tiny bead blow air?')],
              [q('Máy mát là nhờ vỏ sơn màu trắng', 'It cools thanks to its white case'), q('Rút điện ra thì vỏ trắng còn làm mát không?', 'Unplugged, does the case still cool?')],
              [q('Cảm biến chỉ đo, máy nén mới làm lạnh', 'It just measures; the compressor cools'), q('Nó báo số đo, phần khác ra tay.', 'It reports; another part does the work.'), true]
            ],
            q('Vì vậy cảm biến hỏng thì máy vẫn chạy được, nhưng chạy mãi hoặc nghỉ sai lúc. Thợ thay cảm biến rẻ hơn thay máy nén nhiều.', 'So with a bad sensor the machine still runs, but nonstop or at wrong times. A new sensor costs far less than a new compressor.'),
            { svg: figP1, alt: q('Máy lạnh và nhiệt kế.', 'An air conditioner and a thermometer.') }),
          mc('p11sn-p2', 'what-if',
            q('Bể cá nhiệt đới có máy sưởi điều khiển bằng NTC. Nếu dây tới NTC bị đứt, mạch hiểu là điện trở cực lớn. Nước sẽ ra sao?', 'A tropical tank’s heater is run by an NTC. If the wire to it breaks, the circuit reads a huge resistance. What happens to the water?'),
            [
              [q('Mát dần, vì máy sưởi nghỉ luôn', 'It cools, since the heater now stops for good'), q('Điện trở lớn nghĩa là mạch tưởng nước thế nào?', 'What does huge resistance say about the water?')],
              [q('Giữ y nguyên như lúc dây chưa đứt', 'It stays just as before the break'), q('Mạch còn biết nhiệt độ thật không?', 'Does the circuit still know the true warmth?')],
              [q('Nóng mãi, vì mạch tưởng nước rất lạnh', 'Ever hotter, as it thinks the water is icy'), q('Với NTC, điện trở lớn là dấu hiệu lạnh.', 'For an NTC, huge resistance is a sign of cold.'), true],
              [q('Bị nhiễm điện nhẹ khắp cả bể cá', 'It becomes slightly electrified'), q('Dây đứt thì dòng điện qua đó còn không?', 'With the wire broken, does current flow there?')]
            ],
            q('Người thiết kế giỏi luôn hỏi “hỏng thì hỏng kiểu nào”. Họ lắp thêm bộ ngắt riêng khi quá nóng. Ấm và nồi cơm điện cũng có.', 'Good designers always ask “how will it fail?” They add a separate cut-out for overheating. Kettles and rice cookers have one too.'),
            { svg: figP2, alt: q('Bể cá và sợi dây bị đứt.', 'A fish tank and a broken wire.') }),
          mc('p11sn-p3', 'explain',
            q('Đèn đường có thể hẹn 18 giờ là bật. Vì sao nhiều nơi vẫn chọn cảm biến ánh sáng?', 'Street lamps could simply switch on at 18:00. Why do many places still choose light sensors?'),
            [
              [q('Vì đồng hồ hẹn giờ không chạy được vào ban đêm', 'Timers are unable to run during the night'), q('Đồng hồ nhà con đêm có đứng không?', 'Does your clock stop at night?')],
              [q('Vì mùa đông tối sớm, hôm giông trời sầm lại giữa ngày', 'Winter dusk is early, and storms can darken midday'), q('Trời tối lúc nào thì đèn sáng lúc đó.', 'Lamps come on whenever it is dark.'), true],
              [q('Vì cảm biến làm cho bóng đèn sáng hơn bình thường nhiều', 'Sensors make the bulbs shine far brighter than normal'), q('Cảm biến bật tắt hay cấp thêm điện?', 'Does a sensor switch, or add power?')],
              [q('Vì ánh đèn đường làm cho cảm biến khỏi bị nước mưa ướt', 'Lamp light keeps the sensors from getting wet in the rain'), q('Ánh sáng có che được mưa không?', 'Can light keep rain off?')]
            ],
            q('Nhiều thành phố dùng cả hai: đồng hồ tính giờ mặt trời lặn, cảm biến lo những hôm thời tiết lạ.', 'Many cities use both: a clock that knows sunset, and sensors for odd weather.'),
            { svg: figP3, alt: q('Đèn đường, đồng hồ, cảm biến.', 'A street lamp, a clock, a sensor.') }),
          {
            id: 'p11sn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nguồn 9 V. Điện trở 1 kΩ nối tiếp quang trở, lúc này là 5 kΩ. Quang trở giữ bao nhiêu vôn?', 'A 9 V supply. A 1 kΩ resistor is in series with a light sensor, now 5 kΩ. How many volts does the sensor hold?'),
            figure: { svg: figP4, alt: q('Điện trở nối tiếp quang trở.', 'A resistor in series with a light sensor.') },
            answer: 7.5, tolerance: 0, unit: q('V', 'V'),
            commonErrors: [
              { value: 1.5, feedback: q('Đó là phần của điện trở kia. Cái nào lớn hơn thì giữ nhiều hơn chứ?', 'That is the other resistor’s share. Should the larger one not hold more?') },
              { value: 1.8, feedback: q('Con chia cho 5. Cả mạch có bao nhiêu kΩ?', 'You divided by 5. How many kΩ has the whole circuit?') }
            ],
            wrongFeedback: q('Cả mạch có tất cả mấy kΩ?', 'How many kΩ in all?'),
            hint: q('Chia nguồn cho tổng, rồi nhân phần quang trở.', 'Divide the supply by the total, then take the sensor’s part.'),
            explain: q('9 : (1 + 5) = 1,5 (V) cho mỗi kΩ; 1,5 × 5 = 7,5 (V). Trưa nắng quang trở còn vài trăm ôm, số vôn này tụt gần về không.', '9 : (1 + 5) = 1.5 (V) for each kΩ; 1.5 × 5 = 7.5 (V). At bright noon the sensor falls to a few hundred ohms and its volts drop almost to zero.')
          },
          {
            id: 'p11sn-p5', type: 'order', kind: 'predict',
            prompt: q('Chiều xuống, đèn đường tự bật qua các bước nào?', 'Dusk falls. By what steps does a street lamp switch itself on?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ánh sáng yếu dần', 'The light fades') },
              { text: q('Điện trở quang trở tăng', 'The sensor’s resistance rises') },
              { text: q('Số vôn vượt mức đã đặt', 'Its volts pass the set level') },
              { text: q('Rơ le đóng, đèn sáng', 'The relay closes, the lamp lights') }
            ],
            wrongFeedback: q('Cảm biến đổi trước, hay mạch so sánh đổi trước?', 'Which changes first: the sensor or the comparison?'),
            hint: q('Ánh sáng, điện trở, số vôn, rơ le.', 'Light, resistance, volts, relay.'),
            explain: q('Mạch tự động nào cũng có ba khâu: cảm nhận, so sánh, ra tay.', 'Every automatic circuit has three stages: sense, compare, act.')
          },
          mc('p11sn-p6', 'compute',
            q('Một cảm biến cho 0 mV ở 0 °C, cứ nóng thêm một độ thì tăng 5 mV. Cắm vào nồi sữa chua đo được 210 mV. Sữa bao nhiêu độ?', 'A sensor gives 0 mV at 0 °C and 5 mV more for each degree. In a yoghurt pot it reads 210 mV. How warm is the milk?'),
            [
              [q('42 °C', '42 °C'), q('210 : 5 = 42.', '210 : 5 = 42.'), true],
              [q('21 °C', '21 °C'), q('Mỗi độ là 5 mV hay 10 mV?', 'Is it 5 mV a degree, or 10?')],
              [q('205 °C', '205 °C'), q('Con trừ rồi. Sữa có nóng hơn nước sôi không?', 'You subtracted. Can milk be hotter than boiling water?')],
              [q('1050 °C', '1050 °C'), q('Con nhân rồi. Ở độ đó nồi còn nguyên không?', 'You multiplied. Would the pot survive that?')]
            ],
            q('Chừng ấy là vừa cho men sữa chua. Nóng quá thì men chết, nguội quá thì men ngủ.', 'That suits yoghurt bacteria. Too hot kills them; too cool and they rest.'),
            { svg: figP6, alt: q('Nồi sữa và nhiệt kế.', 'A milk pot and a thermometer.') })
        ]
      },
      apply: {
        intro: q('Tiếng tít trên trần, tiếng còi trọng tài, và ngôi nhà “hiểu ý”.', 'A chirp on the ceiling, a referee’s whistle, and a home that “understands”.'),
        questions: [
          mc('p11sn-a1', 'real-world',
            q('Máy báo khói nhà con cứ chừng một phút kêu “tít” một tiếng, không thấy khói đâu. Bố định tháo cất đi. Con khuyên gì?', 'Your smoke alarm chirps about once a minute, with no smoke anywhere. Dad wants to take it down. Your advice?'),
            [
              [q('Thay pin mới, bấm nút thử, máy cũ quá mười năm thì mua cái khác', 'Fit a new battery, press test, and replace it if over ten years old'), q('Tiếng tít thưa thường là máy báo pin yếu.', 'A lone chirp usually means a weak battery.'), true],
              [q('Cứ tháo cất đi, nhà mình có thấy cháy bao giờ đâu mà phải lo xa', 'Take it down; our home has never burnt, so why worry at all'), q('Lửa có báo trước ngày nào sẽ tới không?', 'Does fire tell you which day it will come?')],
              [q('Dán băng dính kín các khe của máy lại để khỏi nghe thấy tiếng nữa', 'Tape over all its slits so that nobody has to hear that noise again'), q('Khói thật muốn báo thì vào bằng đường nào?', 'How would real smoke get in?')],
              [q('Đốt giấy ở ngay dưới máy, để xem nó kêu to hơn hay là nhỏ đi', 'Burn paper right under it to see if it gets louder or softer'), q('Máy có nút thử rồi, cần gì tới lửa?', 'It has a test button. Why use fire?')]
            ],
            q('Nếu máy kêu dồn dập liên tục thì coi như cháy thật: gọi mọi người ra ngoài, rồi gọi 114.', 'If it sounds loudly without stopping, treat it as real: get everyone outside, then call 114.'),
            { svg: figA1, alt: q('Máy báo khói và đồng hồ.', 'A smoke alarm and a clock.') }),
          mc('p11sn-a2', 'connect',
            q('Trọng tài thổi một tiếng còi nhỏ. Hai mươi hai cầu thủ ào ào chạy. Giống ý nào trong bài?', 'The referee gives one small whistle. Twenty-two players charge. Which idea here is that like?'),
            [
              [q('NTC nóng thì dẫn tốt', 'A hot NTC conducts well'), q('Có ai nóng lên mà đổi tính không?', 'Does anyone change by getting hot?')],
              [q('Tối thì quang trở tăng', 'Dark raises resistance'), q('Còi có liên quan tới sáng tối không?', 'Is the whistle about light or dark?')],
              [q('Vặn núm để bật sớm hơn', 'Turn the knob to start early'), q('Có ai đổi luật bật lúc nào không?', 'Did anyone change when it starts?')],
              [q('Dòng nhỏ gọi dòng lớn', 'Small current calls big one'), q('Tín hiệu yếu ra lệnh, sức mạnh lấy từ chỗ khác.', 'A weak signal commands; the power comes from elsewhere.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cầu thủ có thể nghe rồi vẫn đứng yên, còn tiếp điểm rơ le thì bị nam châm kéo, không cãi được.', 'The picture breaks at one point: a player may hear and stand still, while a magnet pulls the relay contact and it cannot refuse.'),
            { svg: figA2, alt: q('Chiếc còi và các cầu thủ.', 'A whistle and players.') }),
          {
            id: 'p11sn-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn khoe: “Nhà mình là nhà thông minh, nó hiểu mình muốn gì.” Con giải thích sao cho đúng?', 'A friend boasts: “We have a smart home. It understands what we want.” How would you put it right?'),
            figure: { svg: figA3, alt: q('Ngôi nhà và mắt cảm biến.', 'A house and a sensor.') },
            points: [
              q('Cảm biến chỉ đo một thứ, như sáng hay nóng.', 'A sensor just measures one thing, like light or heat.'),
              q('Mạch so số đo với mức người ta đặt.', 'The circuit compares it with a level people set.'),
              q('Che mắt cảm biến là nó làm sai ngay.', 'Cover the sensor and it goes wrong at once.')
            ],
            model: q('Mình nói nhà bạn hay thật, nhưng nó không hiểu gì đâu. Cảm biến chỉ đo sáng, đo nóng, rồi mạch so với mức người ta đặt sẵn: quá mức thì bật. Bạn thử lấy tay che mắt cảm biến giữa trưa xem, đèn bật ngay. Thông minh là ở người đặt mức.', 'I would say your home is neat, but it understands nothing. Sensors measure light or heat, and a circuit compares that with a level somebody set. Cover the sensor at noon and the lamp comes on. The smart one is whoever set the level.'),
            explain: q('Camera và loa trong nhà cũng là cảm biến. Nên hỏi bố mẹ dữ liệu được gửi đi đâu, và đừng đặt camera ở phòng ngủ, phòng tắm.', 'Home cameras and speakers are sensors too. Ask your parents where the data goes, and keep cameras out of bedrooms and bathrooms.')
          }
        ],
        mission: q('Đi một vòng nhà, đếm những máy tự bật tự tắt. Mỗi máy đang đo thứ gì?', 'Walk round your home and count machines that switch themselves. What does each one measure?')
      },
      review: {
        cards: [
          { id: 'p11sn-r1', front: q('Trời tối, quang trở thế nào?', 'What does an LDR do in the dark?'), back: q('Điện trở tăng rất lớn.', 'Its resistance grows very large.') },
          { id: 'p11sn-r2', front: q('NTC nóng lên thì sao?', 'What if an NTC heats up?'), back: q('Điện trở giảm.', 'Its resistance falls.') },
          { id: 'p11sn-r3', front: q('Nối tiếp, cái nào giữ nhiều vôn?', 'In series, which holds more volts?'), back: q('Cái có điện trở lớn hơn.', 'The one with larger resistance.') },
          { id: 'p11sn-r4', front: q('Bộ khuếch đại thuật toán làm gì ở đây?', 'What does the op-amp do here?'), back: q('So số vôn đo được với mức đặt sẵn.', 'Compares the volts with a set level.') },
          { id: 'p11sn-r5', front: q('Rơ le để làm gì?', 'What is a relay for?'), back: q('Dùng dòng nhỏ đóng ngắt dòng lớn.', 'Using a small current to switch a big one.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
