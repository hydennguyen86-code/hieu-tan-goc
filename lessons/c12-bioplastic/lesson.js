/* Lesson: c12-bioplastic — Nhựa sinh học và sự phân huỷ (Hoá học 12, polymer, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-bioplastic/compost-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', BR = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function cup(x, c) { return '<path d="M' + x + ',42 H' + (x + 38) + ' L' + (x + 32) + ',92 H' + (x + 6) + ' Z" fill="' + (c || '#e0f2fe') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bag(x, c) { return rect(x, 54, 40, 38, c || '#93c5fd', 4) + path('M' + (x + 10) + ',54 V46 Q' + (x + 20) + ',34 ' + (x + 30) + ',46 V54', INK, 3); }
  function leaf(x, y) { return '<path d="M' + x + ',' + (y + 16) + ' Q' + (x - 4) + ',' + (y - 12) + ' ' + (x + 24) + ',' + (y - 14) + ' Q' + (x + 26) + ',' + (y + 14) + ' ' + x + ',' + (y + 16) + ' Z" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>'; }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 11) + ' Q' + (x + 9) + ',' + (y + 1) + ' ' + x + ',' + (y + 7) + ' Q' + (x - 9) + ',' + (y + 1) + ' ' + x + ',' + (y - 11) + ' Z" fill="#38bdf8"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M56,82 Q68,70 80,82 Q92,94 104,82 Q116,70 128,82', BL, 4) + rect(76, 38, 32, 26, '#93c5fd', 4) + sep(148) + big(274, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPe = centred(path('M58,74 L74,56 L90,74 L106,56 L122,74 L138,56', INK, 6), 102);
  var figPla = centred(path('M58,65 H84 M100,65 H126 M142,65 H168', INK, 6) + ball(92, 65, 7, '#fca5a5') + ball(134, 65, 7, '#fca5a5') + drop(92, 46), 87);
  var figEat = centred(path('M58,58 H72 M60,74 H74', INK, 6) + '<ellipse cx="104" cy="66" rx="17" ry="11" fill="#86efac" stroke="' + INK + '" stroke-width="3"/>' + path('M132,66 H152 M145,59 L153,66 L145,73', GN, 4), 95);

  /* learning part 2 */
  var figOrigin = centred(leaf(62, 64) + path('M96,65 H112 M105,58 L113,65 L105,72', INK, 4) + bag(124), 87);
  var figHot = centred('<path d="M56,92 Q88,42 120,92 Z" fill="' + BR + '"/>' + path('M74,48 Q68,41 74,34 M88,46 Q82,39 88,32 M102,48 Q96,41 102,34', RD, 3), 112);
  var figCold = centred(path('M58,46 H116 M58,58 H116 M58,70 H116 M58,82 H116', INK, 5), 113);

  /* learning part 3 */
  var figCrumb = centred(rect(60, 42, 14, 12, '#93c5fd', 1) + rect(88, 38, 12, 14, '#93c5fd', 1) + rect(112, 48, 13, 11, '#93c5fd', 1) + rect(70, 70, 12, 13, '#93c5fd', 1) + rect(98, 72, 14, 12, '#93c5fd', 1), 108);
  var figMix = centred(rect(60, 48, 22, 44, '#bae6fd', 4) + rect(66, 36, 10, 10, BL, 1) + big(103, 78, '+', INK, 30) + cup(122, '#fde68a'), 90);

  /* questions */
  var figC1 = card(rect(58, 56, 32, 20, '#d6b98c', 3) + rect(104, 56, 32, 20, '#fff', 3) + path('M54,86 H140', BR, 7) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figC2 = card(path('M56,65 H122', '#fb7185', 9) + path('M66,52 L76,78 M84,52 L94,78 M102,52 L112,78', INK, 3) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP1 = card(cup(62) + leaf(74, 68) + sep(120) + big(260, 84, '?', RED, 54), 126);
  var figP2 = card(rect(56, 58, 52, 14, GY, 2) + drop(118, 68) + drop(118, 90) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP3 = card(cup(62, '#fed7aa') + path('M118,82 V46', RD, 7) + ball(118, 84, 7, RD) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP4 = card(path('M58,65 H136', INK, 4) + ball(66, 65, 8, '#fca5a5') + ball(88, 65, 8, '#fca5a5') + ball(110, 65, 8, '#fca5a5') + ball(132, 65, 8, '#fca5a5') + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(cup(58) + cup(108) + sep(164) + big(282, 84, '?', RED, 54), 126);
  var figA1 = card(cup(62, '#fbcfe8') + path('M84,38 L92,30', INK, 5) + ball(75, 80, 4, INK) + ball(86, 80, 4, INK) + sep(120) + big(260, 84, '?', RED, 54), 126);
  var figA2 = card(path('M56,56 H82 M96,56 H122', BR, 6) + ball(89, 56, 7, '#fdba74') + path('M56,82 H122', GY, 7) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figA3 = card(bag(62, '#86efac') + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figSummary = centred(path('M58,65 H84 M100,65 H126 M142,65 H168', INK, 6) + ball(92, 65, 7, '#fca5a5') + ball(134, 65, 7, '#fca5a5') + drop(92, 46), 87);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-bioplastic',
    version: 1,
    minutes: 45,
    summary: q('Nhựa tan được hay không tuỳ mạch có chỗ cho nước cắt, và có đủ nóng, ẩm, vi khuẩn. Làm từ cây chưa chắc đã tự tan.', 'Whether plastic vanishes depends on links that water can cut, plus heat, damp and microbes. Made from plants does not mean it goes.'),
    terms: [q('nhựa sinh học', 'bioplastic'), q('thuỷ phân ester', 'ester hydrolysis'), q('phân huỷ sinh học', 'biodegradation'), q('ủ công nghiệp', 'industrial composting')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sinh Vũ Studio', verified: '2026-12-27', title: q('Nhựa sinh học và vật liệu phân huỷ: sự thật đằng sau nhãn xanh', 'Bioplastics and degradable materials: the truth behind green labels (Vietnamese)'), url: 'https://www.youtube.com/watch?v=nmnx2ib5Keg' },
      { kind: 'video', lang: 'en', source: 'Microbe Minute with Dr. Samuel', verified: '2026-12-27', title: q('Vi khuẩn làm ra nhựa phân huỷ được? (tiếng Anh)', 'Can Bacteria Make Biodegradable Plastic?'), url: 'https://www.youtube.com/watch?v=AoiVbs_3L9s' }
    ],
    steps: {
      hook: {
        scenario: q('Các nhà khoa học ở Anh nhúng một chiếc túi in chữ “phân huỷ sinh học” xuống nước biển. Hơn ba năm sau họ vớt nó lên.', 'Scientists in England hung a bag marked “biodegradable” in the sea. More than three years later they pulled it out.'),
        prompt: q('Chiếc túi ra sao?', 'What was the bag like?'),
        figure: { svg: figHook, alt: q('Chiếc túi dưới nước.', 'A bag in the water.') },
        options: [
          { text: q('Đã tan hết', 'All gone') },
          { text: q('Chỉ còn vụn nhỏ', 'Just tiny bits') },
          { text: q('Vẫn đựng được đồ đi chợ', 'It could still carry shopping') }
        ],
        answer: 2,
        reveal: q('Chữ trên túi không nói tan ở đâu, trong bao lâu. Dưới biển nước mát, ít vi khuẩn hợp với nó, nên túi gần như không đổi. Một chiếc túi khác, loại ủ được, thì biến mất sau ba tháng ngâm biển. Vậy phải hỏi cho rõ: mạch của nó là gì, và nó cần điều kiện nào.', 'The word on the bag did not say where or how fast. The sea is cool with few microbes to suit it, so the bag hardly changed. Another bag, a compostable kind, was gone after three months in the sea. So ask clearly: what is its chain, and what conditions does it need?')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-bioplastic/compost-lab',
        tasks: [
          { id: 'c12bp-t1', auto: true, text: q('Mở Sáu tháng trong lò ủ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Six months in hot compost. Get 4 cases right on the first guess.') },
          { id: 'c12bp-t2', auto: true, text: q('Mở Một cái ly bắp. Đoán đúng ngay lần đầu ở 4 câu.', 'Open One corn cup. Get 4 cases right on the first guess.') },
          { id: 'c12bp-t3', auto: false, text: q('Tìm ba món nhựa ở nhà, đọc kí hiệu và chữ nhỏ dưới đáy. Món nào ghi PLA, món nào ghi cách ủ? Kể rồi đánh dấu.', 'Find three plastic things at home and read the marks and small print underneath. Does any say PLA, or how to compost it? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chỗ yếu của mạch dài', 'The weak spot in a long chain'), items: [
              { svg: figPe, alt: q('Mạch gãy khúc liền nhau.', 'An unbroken zigzag chain.'), text: q('Túi nilông là **polyethylene**: mạch **toàn carbon** nối nhau. Nước và phần lớn enzyme **không có chỗ cắt**.', 'Carrier bags are **polyethylene**: chains of **nothing but carbon** links. Water and most enzymes find **nowhere to cut**.') },
              { svg: figPla, alt: q('Mạch có hai chỗ nối đỏ, một giọt nước.', 'A chain with two red joints and a water drop.'), text: q('**PLA** nối các mắt xích bằng **liên kết ester**. Nước **cắt được** chỗ ấy: phản ứng **thuỷ phân**.', '**PLA** joins its links by **ester bonds**. Water **can cut** there: that is **hydrolysis**.') },
              { svg: figEat, alt: q('Đoạn ngắn và một vi khuẩn.', 'Short pieces and a bacterium.'), text: q('Mạch đã **ngắn** thì **vi khuẩn** nuốt vào, biến thành **CO₂, nước**. Tới đó mới là **phân huỷ sinh học**.', 'Once pieces are **short**, **bacteria** take them in and make **CO₂ and water**. That is true **biodegradation**.') }
          ] },
          { type: 'check', question: mc('c12bp-c1', 'predict',
            q('Con chôn hai hộp cơm ngoài vườn ẩm: một hộp bã mía không tráng gì, một hộp xốp trắng. Một năm sau đào lên, con thấy gì?', 'You bury two lunch boxes in a damp garden: one of uncoated cane pulp, one of white foam. A year later you dig them up. What do you see?'),
            [
              [q('Cả hai đều còn y nguyên, vì đất ở trong vườn không có con gì ăn được mấy thứ hộp này', 'Both are still whole, as nothing living in garden soil can eat boxes of either kind'), q('Lá mía rụng xuống ruộng rồi đi đâu?', 'Where do fallen cane leaves go?')],
              [q('Bã mía nát rồi, xốp còn nguyên', 'Pulp gone to bits, foam whole'), q('Nấm có enzyme cắt cellulose, còn xốp thì chịu.', 'Fungi have enzymes for cellulose, not for foam.'), true],
              [q('Cả hai đều mục', 'Both have rotted'), q('Bãi rác cũ mấy chục năm có còn hộp xốp không?', 'Do old dumps still hold foam boxes?')],
              [q('Hộp xốp mục trước vì nó nhẹ và nhiều lỗ, còn bã mía thì cứng hơn nên phải lâu hơn nhiều', 'The foam rots first as it is light and full of holes, while pulp is harder and takes longer'), q('Nhẹ với dễ bị ăn có phải là một không?', 'Is being light the same as being easy to eat?')]
            ],
            q('Cellulose có trên Trái Đất hàng trăm triệu năm nên nấm đã quen ăn. Nhựa mới có chừng trăm năm.', 'Cellulose has been here for hundreds of millions of years, so fungi learnt to eat it. Plastic is about a century old.'),
            { svg: figC1, alt: q('Hai chiếc hộp trên mặt đất.', 'Two boxes on the ground.') }) },
          { type: 'chain', title: q('Gốc gác và điều kiện', 'Where it began, what it needs'), items: [
              { svg: figOrigin, alt: q('Từ chiếc lá thành cái túi.', 'From a leaf to a bag.'), text: q('Mía cũng làm ra được polyethylene **y hệt** loại từ dầu mỏ. **Từ cây** và **tự tan** là **hai chuyện khác nhau**.', 'Sugar cane can make polyethylene **identical** to that from oil. **From plants** and **able to rot** are **two different things**.') },
              { svg: figHot, alt: q('Đống ủ bốc hơi.', 'A steaming compost heap.'), text: q('PLA cần chừng **60 độ**, **ẩm**, đầy **vi khuẩn**: đó là **nhà máy ủ**, không phải góc vườn.', 'PLA needs about **60 degrees**, **damp**, and plenty of **microbes**: a **composting plant**, not a garden corner.') },
              { svg: figCold, alt: q('Các mạch xếp sát nhau.', 'Chains packed side by side.'), text: q('**Lạnh** thì các mạch **xếp chặt, đứng yên**, nước khó chen vào. Dưới biển, PLA **hơn một năm** vẫn gần như **không đổi**.', 'When **cool**, chains sit **packed and still**, and water can hardly get in. At sea PLA is almost **unchanged** after **over a year**.') }
          ] },
          { type: 'check', question: mc('c12bp-c2', 'explain',
            q('Bác sĩ khâu bằng loại chỉ tự tiêu, họ hàng gần của PLA. Vài tháng sau chỉ biến mất. Vì sao trong người thì tan mà ngoài biển lại không?', 'A surgeon stitches with thread that vanishes, a close relative of PLA. It is gone in a few months. Why does it go in the body but a cup does not at sea?'),
            [
              [q('Vì máu ăn được nhựa', 'Because blood eats plastic'), q('Vậy ống nhựa truyền máu có bị ăn không?', 'Then would blood eat the plastic drip tube?')],
              [q('Vì bác sĩ rút ra', 'Because the surgeon pulls it out'), q('Người bệnh có phải quay lại rút chỉ không?', 'Do patients come back to have it removed?')],
              [q('Vì chỉ mảnh, lại luôn ấm và ướt', 'Because thread is thin and always warm and wet'), q('Nước ngấm vào sợi mảnh mau, cắt dần từng mạch.', 'Water soaks thin thread quickly and cuts chain by chain.'), true],
              [q('Vì nước biển mặn nên muối bọc kín cái ly lại, không cho một giọt nước nào chạm vào nhựa', 'Because the salt in the sea wraps the cup up so that not a drop of water can touch it'), q('Đồ rơi xuống biển có khô không?', 'Do things in the sea stay dry?')]
            ],
            q('Loại chỉ khâu còn được chọn sao cho dễ bị nước cắt hơn PLA làm ly. Đổi công thức là đổi được thời gian tan.', 'Suture plastics are also chosen to be cut by water more easily than cup PLA. Change the recipe and you change the time.'),
            { svg: figC2, alt: q('Vết khâu.', 'Stitches.') }) },
          { type: 'chain', title: q('Hai cái bẫy của nhãn xanh', 'Two traps in green labels'), items: [
              { svg: figCrumb, alt: q('Nhiều mảnh vụn.', 'Many small bits.'), text: q('Có loại túi “tự huỷ” chỉ là nilông pha chất cho **mau vỡ**. Mảnh nhỏ **nằm lại** trong đất, trong nước.', 'Some “self-destructing” bags are ordinary plastic made to **crumble fast**. The bits **stay** in soil and water.') },
              { svg: figMix, alt: q('Chai và ly đặt chung.', 'A bottle and a cup together.'), text: q('PLA trông **giống PET** nhưng chảy ở nhiệt độ khác. Lẫn vào nhau là **hỏng mẻ tái chế**.', 'PLA **looks like PET** but melts at a different heat. Mix them and the **recycled batch is spoilt**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Một số vi khuẩn, nấm cắt được cả polyethylene hay PET, nhưng rất chậm. Bài nói về những gì xảy ra ngoài đời thường.', 'A few microbes can cut even polyethylene or PET, but very slowly. This tells what happens in everyday life.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi ba câu: mạch gì, cần nóng ẩm cỡ nào, và gần đây có chỗ ủ không?', 'Ask three things: what chain, how hot and damp, and is there a plant nearby?') },
        keyPoints: [
          { svg: figPla, alt: q('Chỗ nối ester.', 'Ester joints.'), text: q('Có chỗ nước cắt được thì mạch mới ngắn dần.', 'Chains shorten just where water can cut.') },
          { svg: figOrigin, alt: q('Lá và túi.', 'Leaf and bag.'), text: q('Làm từ cây chưa chắc đã tự tan.', 'Made from plants does not mean it rots.') },
          { svg: figHot, alt: q('Đống ủ nóng.', 'A hot heap.'), text: q('PLA cần nóng, ẩm và vi khuẩn.', 'PLA needs heat, damp and microbes.') }
        ],
        links: [
          { lesson: 'c12-polymer', note: q('Con đã biết polymer là mạch dài do nhiều mắt xích nối lại. Bài này nhìn kĩ chỗ nối.', 'You know polymers are long chains of links. This lesson looks closely at the joints.') },
          { lesson: 'c12-materials', note: q('Con đã biết chất dẻo tiện dụng mà rác nhựa nằm lại rất lâu. Bài này hỏi vì sao có loại nằm lại, có loại không.', 'You know plastics are handy but linger as waste. This lesson asks why some linger and some do not.') }
        ]
      },
      practice: {
        questions: [
          mc('c12bp-p1', 'find-error',
            q('Bạn con đọc nhãn: “Làm từ bắp, vậy uống xong quăng xuống mương cũng được!” Nhầm ở đâu?', 'Your friend reads a label: “Made from corn, so I can just toss it in the ditch!” Where is the slip?'),
            [
              [q('Bắp chỉ tan ở dưới biển chứ không tan được dưới mương, nên phải đem quăng ra tận biển', 'Corn dissolves in the sea but never in a ditch, so you must take it out to the sea instead'), q('Cái ly đã còn là hạt bắp chưa hay thành thứ khác?', 'Is the cup still corn, or something else now?')],
              [q('Không nhầm, bắp thì phải mục', 'No slip: corn is bound to rot'), q('Xăng cũng có gốc từ sinh vật. Nó có mục không?', 'Petrol began as living things too. Does it rot?')],
              [q('Ly đó làm từ lúa', 'It is made from rice'), q('Đổi cây khác thì chuyện có khác không?', 'Would another crop change anything?')],
              [q('Nhãn kể gốc gác, chưa nói nó sẽ tan', 'The label tells its past, not whether it will vanish'), q('Mạch nhựa thế nào mới là điều đáng hỏi.', 'What matters is how the chain is built.'), true]
            ],
            q('Tìm thêm dòng chữ nhỏ: thường ghi “ủ công nghiệp”. Có dòng đó thì phải có nhà máy ủ mới đúng.', 'Look for the small print: it often says “industrial compost”. Then it takes a composting plant to do the job.'),
            { svg: figP1, alt: q('Chiếc ly in hình lá.', 'A cup with a leaf on it.') }),
          mc('c12bp-p2', 'what-if',
            q('Nếu mọi loại nhựa trên đời đều tự tan trong một tháng thì sao?', 'What if every plastic in the world dissolved within a month?'),
            [
              [q('Trái Đất hết rác ngay', 'No more rubbish on Earth'), q('Người ta có ngừng vứt đồ không?', 'Would people stop throwing things out?')],
              [q('Không ảnh hưởng gì', 'Nothing would change'), q('Nhà con có ống nước bằng nhựa không?', 'Are there plastic pipes in your home?')],
              [q('Ống nước vỡ, dây điện hở, ống truyền bệnh viện hỏng', 'Burst pipes, bare wires, ruined hospital tubes'), q('Có chỗ cần bền, có chỗ cần mau tan.', 'Some jobs need lasting, some need vanishing.'), true],
              [q('Mọi thứ sẽ rẻ hơn rất nhiều, vì người ta không còn phải tốn tiền để đem nhựa đi chôn nữa', 'Everything would be far cheaper, as nobody would have to pay to bury plastic any more'), q('Tháng nào cũng phải thay ống nước thì có rẻ không?', 'Is new piping each month cheap?')]
            ],
            q('Nhựa bền là món quà khi dùng mấy chục năm, là tai hoạ khi chỉ dùng năm phút. Chọn đúng việc cho đúng nhựa.', 'Lasting plastic is a gift when used for decades and a curse when used for five minutes. Match the plastic to the job.'),
            { svg: figP2, alt: q('Ống nước rò rỉ.', 'A leaking pipe.') }),
          mc('c12bp-p3', 'explain',
            q('Quán rót trà nóng vào ly PLA trong suốt. Ly nhũn ra và méo. Vì sao?', 'A shop pours hot tea into a clear PLA cup. It sags and bends. Why?'),
            [
              [q('Vì trà đã ăn mòn cái ly, chất chát trong trà cắt đứt hết các mạch nhựa trong vài giây', 'Because the tea corroded it, its bitter stuff cutting all the chains within seconds'), q('Rót nước nóng không có trà thì ly có méo không?', 'Would plain hot water bend it too?')],
              [q('Vì nóng quá 60 độ thì các mạch trượt lên nhau', 'Because above about 60 degrees the chains slide past each other'), q('Mạch chưa đứt, chỉ là hết giữ chặt nhau.', 'The chains are not cut; they just lose their grip.'), true],
              [q('Vì ly làm từ đồ ăn', 'Because it is made of food'), q('Ly còn là đồ ăn không?', 'Is the cup still food?')],
              [q('Vì hơi nước đẩy', 'Because steam pushes it'), q('Ly để hở miệng thì hơi có đẩy méo ly không?', 'Can steam bend an open cup?')]
            ],
            q('PLA là polymer nhiệt dẻo. Ly nóng phải dùng loại PLA đã xử lí cho kết tinh, hay ly sứ. Đừng uống khi ly đã nhũn, dễ bỏng.', 'PLA is a thermoplastic. Hot drinks need specially crystallised PLA, or a china cup. Do not drink from a sagging cup: you may scald yourself.'),
            { svg: figP3, alt: q('Chiếc ly và nhiệt kế.', 'A cup and a thermometer.') }),
          {
            id: 'c12bp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một mạch PLA có phân tử khối 144 000. Mỗi mắt xích (C₃H₄O₂) có khối lượng 72. Mạch này có bao nhiêu mắt xích?', 'A PLA chain has a molecular mass of 144 000. Each link (C₃H₄O₂) has a mass of 72. How many links are in the chain?'),
            figure: { svg: figP4, alt: q('Một chuỗi hạt.', 'A string of beads.') },
            answer: 2000, tolerance: 0, unit: q('mắt xích', 'links'),
            commonErrors: [
              { value: 200, feedback: q('Con rớt mất một số 0.', 'You dropped a zero.') },
              { value: 143928, feedback: q('Con đã trừ. Mấy lần 72 thì ra cả mạch?', 'You subtracted. How many times 72 makes the chain?') }
            ],
            wrongFeedback: q('Cả mạch chia cho một mắt xích.', 'Divide the whole chain by one link.'),
            hint: q('144 : 72 = 2, rồi thêm ba số 0.', '144 ÷ 72 = 2, then add three zeros.'),
            explain: q('144 000 : 72 = 2000. Nước chỉ cần cắt vài chục chỗ là nhựa đã giòn, dễ vỡ.', '144 000 ÷ 72 = 2000. Water needs to cut just a few dozen places before the plastic turns brittle.')
          },
          {
            id: 'c12bp-p5', type: 'order', kind: 'predict',
            prompt: q('Trong nhà máy ủ, một chiếc ly PLA biến mất như thế nào? Xếp thứ tự.', 'How does a PLA cup vanish in a composting plant? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hơi nóng làm các mạch lỏng ra', 'Heat loosens the chains') },
              { text: q('Nước chen vào, cắt mạch dài thành đoạn ngắn', 'Water gets in and cuts long chains into short pieces') },
              { text: q('Đoạn ngắn nhất tan ra thành lactic acid', 'The shortest pieces dissolve as lactic acid') },
              { text: q('Vi khuẩn ăn lactic acid, nhả CO₂ và nước', 'Bacteria eat the lactic acid and give off CO₂ and water') }
            ],
            wrongFeedback: q('Vi khuẩn chỉ nuốt được miếng rất nhỏ.', 'Bacteria can swallow just tiny pieces.'),
            hint: q('Lỏng, cắt, tan, ăn.', 'Loosen, cut, dissolve, eat.'),
            explain: q('Lactic acid cũng có trong sữa chua. Người ta cho vi khuẩn lên men đường bắp ra chính chất này rồi nối lại thành PLA.', 'Lactic acid is in yoghurt too. Makers let bacteria ferment corn sugar into it, then join it up into PLA.')
          },
          mc('c12bp-p6', 'compute',
            q('Giả sử một thành phố dùng 40 000 ly PLA mỗi ngày, chỉ 15% tới được nhà máy ủ. Mỗi ngày bao nhiêu ly đi lạc?', 'Suppose a city uses 40 000 PLA cups a day and just 15% reach a composting plant. How many cups a day go astray?'),
            [
              [q('34 000 ly', '34 000 cups'), q('85% của 40 000.', '85% of 40 000.'), true],
              [q('6000 ly', '6000 cups'), q('Đó là số ly tới đúng chỗ. Đề hỏi số ly đi lạc.', 'Those got there. How many did not?')],
              [q('25 000 ly', '25 000 cups'), q('Con đã trừ 15 000. 15% của 40 000 là bao nhiêu?', 'You took off 15 000. What is 15% of 40 000?')],
              [q('39 985 ly', '39 985 cups'), q('Con trừ 15 cái ly. Phần trăm của cái gì?', 'You took off 15 cups. Percent of what?')]
            ],
            q('Vì vậy vật liệu tốt thôi chưa đủ. Phải có thùng riêng, xe gom và nhà máy ủ đi cùng.', 'So a good material is not enough. It needs its own bins, collection and composting plants.'),
            { svg: figP6, alt: q('Hai chiếc ly.', 'Two cups.') })
        ]
      },
      apply: {
        intro: q('Ly trà sữa, sợi dây cột nơ, và lốc túi mẹ mới mua.', 'A milk tea cup, a rope of bows, and Mum’s new bags.'),
        questions: [
          mc('c12bp-a1', 'real-world',
            q('Quán trà sữa gần trường đổi sang “ly bắp” và hỏi học sinh góp ý. Thành phố chưa có nhà máy ủ. Con góp ý sao?', 'The milk tea shop near school switches to “corn cups” and asks students for ideas. Your city has no composting plant. What do you suggest?'),
            [
              [q('Bớt tiền cho ai mang ly riêng', 'Money off for those who bring their own cup'), q('Ly dùng lại trăm lần thì khỏi lo nó đi đâu.', 'Reuse it a hundred times and nobody asks where it goes.'), true],
              [q('Khen quán và uống nhiều gấp đôi, vì mỗi cái ly bắp vứt đi là một lần giúp Trái Đất', 'Praise the shop and drink twice as much, as each corn cup thrown out helps the Earth'), q('Không có chỗ ủ thì ly nằm ở đâu?', 'With no plant, where do the cups lie?')],
              [q('Kêu quán quay về ly xốp', 'Go back to foam cups'), q('Xốp nằm dưới đất bao lâu?', 'How long does foam lie in the ground?')],
              [q('Chôn ly sau sân trường', 'Bury the cups behind the school'), q('Đất sân trường nóng được 60 độ không?', 'Does school soil reach 60 degrees?')]
            ],
            q('Thứ tự nên nhớ: bớt dùng, dùng lại, rồi mới tới tái chế và ủ. Ly riêng nhớ rửa bằng xà phòng mỗi ngày.', 'The order to remember: use less, use again, and then recycle or compost. Wash your own cup with soap each day.'),
            { svg: figA1, alt: q('Ly trà sữa.', 'A cup of milk tea.') }),
          mc('c12bp-a2', 'connect',
            q('Hai sợi dây dài: một sợi do nhiều khúc cột nơ lại, một sợi đúc liền. Có người đi dọc theo, gặp nơ nào kéo nơ đó. Giống điều gì trong bài?', 'Two long ropes: one made of pieces tied with bows, one cast whole. Someone walks along tugging each bow. What in the lesson is this like?'),
            [
              [q('Ly méo vì trà nóng', 'A cup bent by hot tea'), q('Có sức nóng nào ở đây không?', 'Is any heat at work here?')],
              [q('Nhựa vỡ thành mảnh vụn', 'Plastic crumbling into bits'), q('Dây đứt lung tung hay đứt đúng chỗ?', 'Does the rope break anywhere, or at set places?')],
              [q('Rác lẫn vào nhau', 'Rubbish mixed together'), q('Hai sợi dây có bị trộn không?', 'Were the ropes mixed up?')],
              [q('Nước gỡ được chỗ nối ester, còn mạch toàn carbon thì không có chỗ gỡ', 'Water can undo ester links, while an all-carbon chain offers nothing to undo'), q('Có chỗ nối yếu thì mới gỡ được.', 'You can undo just what has a weak joint.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nơ kéo cái là tuột. Nối ester thì phải có nước, đủ nóng và nhiều tuần.', 'The picture breaks at one point: a bow slips at one tug. An ester link needs water, enough heat and many weeks.'),
            { svg: figA2, alt: q('Hai sợi dây.', 'Two ropes.') }),
          {
            id: 'c12bp-a3', type: 'open', kind: 'explain',
            prompt: q('Mẹ mua một lốc túi in chữ “tự huỷ”: “Loại này tự tan, xài xong cứ bỏ ngoài vườn!” Con nói gì với mẹ?', 'Mum buys a pack of bags printed “self-destructing”: “These vanish by themselves, so just leave them in the garden!” What do you say?'),
            figure: { svg: figA3, alt: q('Một chiếc túi.', 'A bag.') },
            points: [
              q('Khen mẹ quan tâm tới môi trường.', 'Praise Mum for caring about the environment.'),
              q('Nói: nhiều loại chỉ vỡ vụn, không biến mất.', 'Say many of them just crumble, not vanish.'),
              q('Đề nghị dùng giỏ đi chợ, túi cũ dùng lại.', 'Suggest a shopping basket and reusing old bags.')
            ],
            model: q('Mẹ lựa đồ đỡ hại môi trường, con thấy vui ghê. Mà mẹ ơi, nhiều loại túi này chỉ vỡ thành miếng li ti rồi nằm lại trong đất trồng rau nhà mình. Để con xem trên bao có ghi chỗ ủ không. Mai đi chợ con xách giỏ cho, còn lốc này mình để dành đựng rác nha mẹ.', 'I am so glad you choose things that harm less, Mum. But many of these bags just break into tiny bits and stay in the soil where our vegetables grow. Let me check the pack for a compost mark. Tomorrow I will carry the basket to market, and we can keep these for rubbish.'),
            explain: q('Đừng đốt túi nhựa ngoài vườn: khói có chất độc, hại phổi. Bỏ vào thùng rác vẫn hơn đốt.', 'Never burn plastic bags in the garden: the smoke holds poisons that harm the lungs. The bin beats burning.')
          }
        ],
        mission: q('Chôn vào hai chậu đất ẩm một miếng vỏ chuối và một miếng túi ghi “phân huỷ”. Mỗi tháng đào lên chụp hình. Ghi lại ngày vỏ chuối biến mất và xem miếng túi lúc ấy ra sao.', 'In two pots of damp soil bury a piece of banana skin and a piece of a “degradable” bag. Dig up and photograph monthly. Note when the skin is gone and what the bag looks like then.')
      },
      review: {
        cards: [
          { id: 'c12bp-r1', front: q('Vì sao nước không cắt được polyethylene?', 'Why can water not cut polyethylene?'), back: q('Mạch toàn carbon, không có chỗ để cắt.', 'Its chain is all carbon, with nowhere to cut.') },
          { id: 'c12bp-r2', front: q('PLA nối các mắt xích bằng gì?', 'What joins the links in PLA?'), back: q('Liên kết ester.', 'Ester bonds.') },
          { id: 'c12bp-r3', front: q('Nhựa làm từ mía có chắc tự tan không?', 'Is plastic made from cane sure to rot?'), back: q('Không, tuỳ mạch nhựa là loại nào.', 'No, it depends on the kind of chain.') },
          { id: 'c12bp-r4', front: q('PLA cần gì để phân huỷ nhanh?', 'What does PLA need to break down fast?'), back: q('Nóng chừng 60 độ, ẩm, nhiều vi khuẩn.', 'About 60 degrees, damp, many microbes.') },
          { id: 'c12bp-r5', front: q('Vì sao đừng bỏ ly PLA chung với chai PET?', 'Why keep PLA cups out of the PET bottles?'), back: q('Lẫn vào nhau thì hỏng mẻ tái chế.', 'Mixing them spoils the recycled batch.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
