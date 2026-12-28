/* Lesson: b11-pitcher — Cây nắp ấm và dinh dưỡng nitrogen (Sinh học 11, dinh dưỡng khoáng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-pitcher/trap-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LF = '#86efac', BR = '#b45309';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function jug(x) { return '<path d="M' + x + ',52 Q' + (x - 3) + ',93 ' + (x + 20) + ',95 Q' + (x + 43) + ',93 ' + (x + 40) + ',52 Z" fill="' + LF + '" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + (x + 20) + '" cy="52" rx="21" ry="5" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 40) + ',50 Q' + (x + 36) + ',34 ' + (x + 8) + ',35', GN, 5); }
  function fly(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="8" ry="5" fill="' + INK + '"/><ellipse cx="' + (x - 5) + '" cy="' + (y - 7) + '" rx="5" ry="3" fill="#94a3b8"/><ellipse cx="' + (x + 5) + '" cy="' + (y - 7) + '" rx="5" ry="3" fill="#94a3b8"/>'; }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 11) + ' Q' + (x + 9) + ',' + (y + 1) + ' ' + x + ',' + (y + 7) + ' Q' + (x - 9) + ',' + (y + 1) + ' ' + x + ',' + (y - 11) + ' Z" fill="#38bdf8"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(jug(60) + fly(122, 52) + sep(146) + big(273, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figLeaf = centred(jug(60), 120);
  var figRim = centred('<ellipse cx="88" cy="70" rx="31" ry="10" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + drop(74, 50) + drop(102, 50), 112);
  var figJuice = centred(rect(58, 42, 52, 50, '#d9f99d', 9) + fly(84, 72), 116);

  /* learning part 2 */
  var figPoor = centred(rect(58, 70, 60, 22, '#e7e5e4', 2) + path('M88,70 V46 M88,56 L76,46 M88,58 L100,48', GN, 4) + path('M80,78 L96,86', RD, 3), 112);
  var figSun = centred(ball(76, 50, 13, '#fde047') + '<path d="M98,90 Q94,62 124,56 Q128,84 98,90 Z" fill="' + LF + '" stroke="' + INK + '" stroke-width="3"/>', 106);
  var figCost = centred('<path d="M58,82 Q54,54 82,46 Q88,74 58,82 Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="3"/>' + jug(106), 98);

  /* learning part 3 */
  var figSnap = centred('<path d="M88,92 Q56,86 58,48 Q82,54 88,92 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/><path d="M88,92 Q120,86 118,48 Q94,54 88,92 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>', 112);
  var figShrew = centred(jug(60) + '<ellipse cx="136" cy="66" rx="17" ry="10" fill="' + BR + '"/><circle cx="155" cy="60" r="7" fill="' + BR + '"/>' + path('M119,68 Q112,76 114,86', BR, 4), 90);

  /* questions */
  var figC1 = card(ball(74, 52, 13, '#fde047') + drop(108, 54) + drop(122, 70) + drop(106, 80) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figC2 = card(jug(60) + rect(114, 58, 30, 34, '#fff', 4) + big(129, 83, 'N', INK, 22) + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figP1 = card(jug(60) + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figP2 = card(rect(74, 32, 14, 42, '#fed7aa', 7) + path('M56,84 Q82,76 108,84', BL, 4) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M88,92 Q56,86 58,48 Q82,54 88,92 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/><path d="M88,92 Q120,86 118,48 Q94,54 88,92 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP4 = card(fly(68, 54) + fly(98, 54) + fly(82, 82) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<ellipse cx="88" cy="74" rx="31" ry="10" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/><circle cx="74" cy="52" r="4" fill="' + INK + '"/><circle cx="82" cy="52" r="5" fill="' + INK + '"/><circle cx="92" cy="52" r="6" fill="' + INK + '"/>' + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figA1 = card(path('M70,92 V62 M106,92 V54', BR, 6) + ball(70, 50, 15, GN) + ball(106, 44, 15, GN) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA2 = card(rect(58, 78, 64, 13, '#cbd5e1', 2) + path('M70,66 L104,56', '#f97316', 9) + drop(112, 66) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figA3 = card(path('M58,92 V54 Q88,24 118,54 V92 M58,54 H118', '#60a5fa', 4) + rect(66, 78, 44, 12, '#fde68a', 3) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figSummary = centred(jug(60) + fly(122, 52), 105);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-pitcher',
    version: 1,
    minutes: 45,
    summary: q('Cây nắp ấm vẫn quang hợp. Nó bẫy côn trùng để lấy nitrogen mà đất nghèo không có. Miệng bình ướt thì trơn, enzyme trong dịch lo phần tiêu hoá.', 'Pitcher plants still photosynthesise. They trap insects for the nitrogen poor soil lacks. The wet rim is slippery; enzymes in the juice digest.'),
    terms: [q('cây ăn côn trùng', 'carnivorous plant'), q('lá biến dạng', 'modified leaf'), q('miệng bình', 'peristome'), q('tiêu hoá ngoại bào', 'extracellular digestion')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bí Ẩn Thực Vật', verified: '2026-12-27', title: q('Cây nắp ấm: chiếc bẫy khiến côn trùng khó thoát', 'The pitcher plant: a trap insects can hardly escape (Vietnamese)'), url: 'https://www.youtube.com/watch?v=5_OlGWJ9rm0' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Thế giới hoang dã của cây ăn thịt (tiếng Anh)', 'The wild world of carnivorous plants'), url: 'https://www.youtube.com/watch?v=ee7muQ_qKU0' }
    ],
    steps: {
      hook: {
        scenario: q('Trên đồng cát ẩm ở Phú Quốc có loài cây treo những cái bình xinh xinh. Con nhìn vào: dưới đáy là xác kiến, xác ruồi đang tan dần.', 'On damp sandy ground in Phu Quoc grows a plant hung with pretty jugs. You look inside: at the bottom, ants and flies are slowly dissolving.'),
        prompt: q('Cây bắt chúng để lấy gì?', 'What does it catch them for?'),
        figure: { svg: figHook, alt: q('Cái bình và con ruồi.', 'A jug and a fly.') },
        options: [
          { text: q('Lấy năng lượng, vì nó không quang hợp được', 'Energy, as it cannot photosynthesise') },
          { text: q('Lấy nước, vì chỗ nó mọc rất khô', 'Water, as it grows in a very dry place') },
          { text: q('Lấy đạm, vì đất ở đó quá nghèo', 'Nitrogen, as the soil there is so poor') }
        ],
        answer: 2,
        reveal: q('Lá nó vẫn xanh, vẫn tự làm đường từ nắng như mọi cây. Chỗ nó mọc lại ẩm ướt, nên cũng chẳng thiếu nước. Cái thiếu là nitrogen để làm protein: mưa rửa trôi gần hết khỏi lớp cát. Thân con côn trùng thì đầy nitrogen. Bẫy được chúng là có phân bón.', 'Its leaves are green and make sugar from sunlight like any plant. The ground is damp, so water is not short either. What it lacks is nitrogen to build protein: rain has washed most of it from the sand. An insect’s body is full of nitrogen. A catch is as good as fertiliser.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-pitcher/trap-lab',
        tasks: [
          { id: 'b11nt-t1', auto: true, text: q('Mở Lấy đạm từ đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where the nitrogen comes from. Get 4 cases right on the first guess.') },
          { id: 'b11nt-t2', auto: true, text: q('Mở Bẫy kiểu gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What kind of trap. Get 4 cases right on the first guess.') },
          { id: 'b11nt-t3', auto: false, text: q('Rắc vài hạt tiêu lên một cái đĩa khô rồi nghiêng đĩa. Làm lại với đĩa tráng nước. Lần nào hạt trượt dễ hơn? Kể rồi đánh dấu.', 'Scatter peppercorns on a dry plate and tilt it. Repeat with a plate rinsed in water. When do they slide more easily? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cái bẫy là một chiếc lá', 'The trap is a leaf'), items: [
              { svg: figLeaf, alt: q('Bình có nắp treo ở đầu lá.', 'A lidded jug at a leaf’s tip.'), text: q('Cái bình là **phần đầu của chiếc lá** phồng ra. Cái **nắp** che cho mưa khỏi **đổ đầy**.', 'The jug is the **tip of a leaf** swollen out. Its **lid** keeps rain from **filling** it.') },
              { svg: figRim, alt: q('Miệng bình ướt.', 'A wet rim.'), text: q('**Miệng bình** có rãnh nhỏ giữ một **lớp nước mỏng**. Côn trùng tới liếm **mật**, trượt chân.', 'The **rim** has fine grooves that hold a **thin film of water**. Insects come for **nectar** and slip.') },
              { svg: figJuice, alt: q('Con ruồi trong dịch.', 'A fly in the juice.'), text: q('Dịch trong bình có **enzyme** cắt protein thành **amino acid**. Thành bình **hút lấy** chúng.', 'The juice holds **enzymes** that cut protein into **amino acids**. The jug’s wall **absorbs** them.') }
          ] },
          { type: 'check', question: mc('b11nt-c1', 'predict',
            q('Người ta đếm kiến rơi vào bình cây nắp ấm suốt cả ngày. Lúc nào bẫy được nhiều nhất?', 'Someone counts ants falling into a pitcher all day. When does it catch the most?'),
            [
              [q('Giữa trưa nắng gắt, vì trời nóng làm cho kiến mệt và chóng mặt mà rơi xuống bình', 'In the fierce midday sun, because the heat makes ants tired and dizzy so they fall in'), q('Trưa nắng thì miệng bình khô hay ướt?', 'Is the rim dry or wet at midday?')],
              [q('Sau cơn mưa hay sáng đẫm sương', 'After rain or on a dewy morning'), q('Miệng bình ướt thì chân kiến hết chỗ bám.', 'On a wet rim ants’ feet find no grip.'), true],
              [q('Lúc nào cũng như nhau', 'Always the same'), q('Con đi sàn khô với sàn ướt có như nhau không?', 'Is a dry floor the same as a wet one for you?')],
              [q('Chỉ vào những đêm trăng tròn vì khi đó cây mới chịu mở nắp ra để đón mồi vào', 'Just on full-moon nights, because that is when the plant opens its lid to let prey in'), q('Cái nắp ấy có đóng mở không?', 'Does that lid open and close?')]
            ],
            q('Lúc khô, kiến đi qua an toàn, uống mật rồi về rủ cả đàn. Tới khi miệng bình ướt, cả đàn cùng sập bẫy.', 'When it is dry, ants walk across safely, sip nectar and fetch their friends. When the rim turns wet, the whole party slides in.'),
            { svg: figC1, alt: q('Nắng và mưa.', 'Sun and rain.') }) },
          { type: 'chain', title: q('Vì sao phải đi săn', 'Why go hunting'), items: [
              { svg: figPoor, alt: q('Cây trên đất nghèo.', 'A plant on poor soil.'), text: q('Nó mọc ở **đất cát, đất chua ngập nước**, nơi rất ít **nitrogen** cho rễ hút.', 'It grows in **sandy or acid boggy soil**, where roots find very little **nitrogen**.') },
              { svg: figSun, alt: q('Mặt Trời và chiếc lá.', 'The Sun and a leaf.'), text: q('**Năng lượng** vẫn đến từ **quang hợp**. Côn trùng chỉ thay cho **phân bón**.', 'Its **energy** still comes from **photosynthesis**. Insects just stand in for **fertiliser**.') },
              { svg: figCost, alt: q('Lá thường và cái bình.', 'An ordinary leaf and a jug.'), text: q('Làm bẫy **tốn kém**: lá bẫy quang hợp **kém** lá thường. Ở đất tốt, cây thường **thắng ngay**.', 'Traps are **costly**: a trap leaf photosynthesises **poorly**. On good soil, ordinary plants **soon win**.') }
          ] },
          { type: 'check', question: mc('b11nt-c2', 'explain',
            q('Có người thương cây nắp ấm trong chậu nên bón thật nhiều phân đạm. Vài tháng sau cây ra sao?', 'Someone feels sorry for a potted pitcher plant and gives it plenty of nitrogen fertiliser. What happens after a few months?'),
            [
              [q('Bình to gấp đôi', 'The jugs double in size'), q('Đã đủ đạm rồi thì cần bẫy để làm gì?', 'With plenty of it, why build traps?')],
              [q('Cây chuyển sang ăn thịt', 'It turns to eating meat'), q('Trước giờ nó đã bắt gì rồi?', 'What has it been catching all along?')],
              [q('Ít ra bình, rễ còn dễ bị hỏng', 'It makes fewer jugs, and its roots may be harmed'), q('Bẫy tốn công nuôi, dư đạm thì cây bớt làm.', 'Traps are costly, so with plenty it makes fewer.'), true],
              [q('Chẳng có gì khác vì cây nắp ấm không có rễ nên không thể nào lấy phân ở trong đất', 'Nothing changes, as a pitcher plant has no roots and so cannot take up any fertiliser'), q('Nhổ một chậu lên con có thấy rễ không?', 'Lift one from its pot. Do you see roots?')]
            ],
            q('Vì vậy trồng cây này phải dùng đất nghèo, tưới nước mưa. Chăm kiểu cây thường là làm hại nó.', 'So grow it in poor soil and water it with rain. Caring for it like an ordinary plant does harm.'),
            { svg: figC2, alt: q('Cây nắp ấm và gói phân đạm.', 'A pitcher plant and nitrogen fertiliser.') }) },
          { type: 'chain', title: q('Họ hàng và bạn bè', 'Relatives and friends'), items: [
              { svg: figSnap, alt: q('Lá hai mảnh.', 'A two-part leaf.'), text: q('**Cây bắt ruồi** khép lá nhờ **tín hiệu điện** chạy trong lá, hơi giống dây thần kinh, dù nó **không có não**.', 'A **Venus flytrap** shuts by an **electrical signal** in the leaf, a bit like a nerve, though it has **no brain**.') },
              { svg: figShrew, alt: q('Con chuột chù bên bình.', 'A tree shrew by a jug.'), text: q('Ở Borneo có loài nắp ấm mời **chuột chù cây** tới ăn mật. Con vật **đi vệ sinh vào bình**: cây được **phân**.', 'One Borneo pitcher feeds **tree shrews** with nectar. They **use the jug as a toilet**, and the plant gets **manure**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Trong bình còn có vi khuẩn và ấu trùng sống nhờ, chúng cùng phân giải con mồi. Bài chỉ kể phần của cây.', 'Bacteria and larvae also live in the jugs and help break prey down. This tells just the plant’s part.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cây này thiếu gì, và cái bẫy bù cho nó thứ đó ra sao?', 'Ask: what does this plant lack, and how does the trap make up for it?') },
        keyPoints: [
          { svg: figPoor, alt: q('Đất nghèo.', 'Poor soil.'), text: q('Đất nghèo nitrogen nên cây bẫy côn trùng.', 'Soil poor in nitrogen drives plants to trap insects.') },
          { svg: figSun, alt: q('Nắng và lá.', 'Sun and leaf.'), text: q('Năng lượng vẫn do quang hợp.', 'Energy still comes from photosynthesis.') },
          { svg: figRim, alt: q('Miệng ướt.', 'A wet rim.'), text: q('Miệng bình ướt mới trơn.', 'The rim is slippery when wet.') }
        ],
        links: [
          { lesson: 'b11-minerals', note: q('Con đã biết thiếu nitrogen thì lá vàng, cây còi. Bài này xem một loài cây tự xoay xở thế nào ở đất nghèo.', 'You know a lack of nitrogen yellows leaves and stunts plants. This lesson sees how one plant copes on poor soil.') },
          { lesson: 'b11-photosynthesis', note: q('Con đã biết lá xanh tự làm đường từ ánh sáng. Cây nắp ấm vẫn làm việc ấy, côn trùng không thay được.', 'You know green leaves make sugar from light. Pitcher plants still do; insects cannot replace that.') }
        ]
      },
      practice: {
        questions: [
          mc('b11nt-p1', 'find-error',
            q('Bạn con kể: “Con ruồi vừa đậu vào là cái nắp sập xuống, nhốt nó lại!” Nhầm ở đâu?', 'Your friend says, “The fly lands and the lid slams down and locks it in!” Where is the slip?'),
            [
              [q('Nắp có sập thật, nhưng chỉ sập khi có ít nhất mười con ruồi cùng đậu vào một lúc', 'The lid does slam, but it takes at least ten flies landing on it at the same time'), q('Quay phim cả ngày có thấy nắp nhúc nhích không?', 'Would a day of filming show it move?')],
              [q('Không nhầm, cây nào ăn sâu bọ cũng sập', 'No slip: all insect-eating plants slam shut'), q('Cây gọng vó có gì để sập không?', 'What could a sundew slam?')],
              [q('Nắp sập để giữ ấm cho dịch', 'The lid shuts to keep the juice warm'), q('Xứ nóng có cần giữ ấm không?', 'Does a hot land need that?')],
              [q('Nắp không động đậy; con mồi tự trượt xuống', 'The lid never moves; prey slips in by itself'), q('Nó như mái che, để nước mưa khỏi làm loãng dịch.', 'It is a roof, so rain does not thin the juice.'), true]
            ],
            q('Cây có lá sập được là cây bắt ruồi, họ hàng xa, quê ở nước Mỹ. Hai cây hay bị lẫn với nhau.', 'The one that does snap is the Venus flytrap, a distant relative from America. The two are often mixed up.'),
            { svg: figP1, alt: q('Cái bình có nắp.', 'A jug with a lid.') }),
          mc('b11nt-p2', 'what-if',
            q('Nếu con nhúng đầu ngón tay vào dịch trong bình một lát rồi rút ra thì sao?', 'What if you dip a fingertip into the juice in a pitcher for a moment, then take it out?'),
            [
              [q('Ngón tay bị tiêu mất một đốt', 'You lose the tip'), q('Con ruồi bé xíu còn mất mấy ngày. Ngón tay thì sao?', 'A tiny fly takes days. What about a finger?')],
              [q('Cây hút máu con', 'It sucks your blood'), q('Cây có kim để chích không?', 'Has it any needle?')],
              [q('Không sao cả, chỉ ướt tay', 'Nothing, just a wet finger'), q('Dịch tác dụng rất chậm, da con lại dày.', 'The juice is very slow and your skin is thick.'), true],
              [q('Cây sẽ lập tức khép chặt miệng bình lại và giữ ngón tay con ở trong đó tới sáng', 'The plant shuts the mouth of the jug tight at once and holds your finger until morning'), q('Miệng bình có phần nào cử động được không?', 'Is any part of the rim able to move?')]
            ],
            q('Dù vậy trong bình đầy xác côn trùng và vi khuẩn, đừng nếm. Chạm xong thì rửa tay.', 'Still, a jug is full of dead insects and bacteria, so never taste it. Wash your hands after touching.'),
            { svg: figP2, alt: q('Ngón tay và mặt nước.', 'A finger and a surface.') }),
          mc('b11nt-p3', 'explain',
            q('Lá cây bắt ruồi có mấy sợi lông nhỏ. Chạm một lần nó thường đứng im, chạm lần nữa ngay sau đó nó mới khép. Đòi hai lần để làm gì?', 'A Venus flytrap has a few small hairs. One touch usually does nothing; a second soon after shuts it. Why ask for two?'),
            [
              [q('Để cho con ruồi có đủ thời gian đẻ trứng xong rồi cây mới bắt đầu ăn thịt nó', 'To give the fly enough time to finish laying its eggs before the plant starts to eat it'), q('Cây được lợi gì khi chờ ruồi đẻ?', 'What would the plant gain by waiting?')],
              [q('Để khỏi khép nhầm vì một giọt mưa', 'So a single raindrop does not fool it'), q('Khép rồi mở lại mất cả ngày, sai thì phí lắm.', 'Reopening takes a day or so, so mistakes are costly.'), true],
              [q('Vì lá bị điếc', 'Because it is deaf'), q('Lá nhận biết bằng tiếng động hay bằng lông?', 'Does it sense by sound, or by hairs?')],
              [q('Vì chạm một lần thì lá đau', 'Because one touch hurts'), q('Cây có não để thấy đau không?', 'Has it a brain to feel pain?')]
            ],
            q('Hai lần chạm phải cách nhau không quá chừng 20 giây. Khép rồi, con mồi giãy thêm vài lần nữa cây mới tiết enzyme.', 'The two touches must come within about 20 seconds. Once shut, a few more struggles are needed before it releases enzymes.'),
            { svg: figP3, alt: q('Lá cây bắt ruồi mở ra.', 'An open flytrap leaf.') }),
          {
            id: 'b11nt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một cây nắp ấm cần 12 mg nitrogen mỗi tháng, rễ chỉ lấy được 3 mg. Mỗi con ruồi cho cây 1,5 mg. Mỗi tháng nó cần bắt mấy con ruồi?', 'Suppose a pitcher plant needs 12 mg of nitrogen a month and its roots supply just 3 mg. Each fly gives it 1.5 mg. How many flies a month does it need?'),
            figure: { svg: figP4, alt: q('Mấy con ruồi.', 'Some flies.') },
            answer: 6, tolerance: 0, unit: q('con', 'flies'),
            commonErrors: [
              { value: 8, feedback: q('Con quên phần rễ đã lấy được rồi.', 'You left out what the roots already bring.') },
              { value: 2, feedback: q('Đó là phần của rễ. Phần còn thiếu là bao nhiêu?', 'That is the roots’ share. How much is missing?') }
            ],
            wrongFeedback: q('Tìm phần còn thiếu trước.', 'Find what is missing first.'),
            hint: q('12 − 3 = 9 mg còn thiếu.', '12 − 3 = 9 mg missing.'),
            explain: q('9 : 1,5 = 6 con. Cây này nhịn vài tuần cũng không chết, chỉ lớn chậm đi.', '9 ÷ 1.5 = 6 flies. A few weeks without food will not kill it; it just grows more slowly.')
          },
          {
            id: 'b11nt-p5', type: 'order', kind: 'predict',
            prompt: q('Một con kiến thành bữa ăn của cây nắp ấm như thế nào? Xếp thứ tự.', 'How does an ant become a pitcher plant’s meal? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Kiến bò tới liếm mật quanh miệng bình', 'The ant comes to lick nectar round the rim') },
              { text: q('Chân trượt trên miệng ướt, rơi vào dịch', 'Its feet slip on the wet rim and it falls into the juice') },
              { text: q('Enzyme cắt nhỏ protein của kiến', 'Enzymes cut up the ant’s proteins') },
              { text: q('Thành bình hút các chất nhỏ chứa đạm', 'The jug’s wall takes in the small nitrogen-rich pieces') }
            ],
            wrongFeedback: q('Mảnh to thì không chui qua thành bình được.', 'Big pieces cannot pass through the wall.'),
            hint: q('Dụ, trượt, cắt, hút.', 'Lure, slip, cut, absorb.'),
            explain: q('Ruột của con cũng làm hai bước cuối: enzyme cắt nhỏ rồi thành ruột hút. Khác là bình nằm ngoài trời.', 'Your gut does the last two steps too: enzymes cut, the wall absorbs. The jug just does it outdoors.')
          },
          mc('b11nt-p6', 'compute',
            q('Trong một thí nghiệm giả định, 200 con kiến đi qua miệng bình. Lúc khô có 5% bị trượt, lúc ướt có 80%. Lúc ướt bắt được nhiều hơn mấy con?', 'In an imagined test, 200 ants cross the rim. When dry 5% slip; when wet 80% do. How many more are caught when wet?'),
            [
              [q('150 con', '150 ants'), q('160 con lúc ướt trừ 10 con lúc khô.', '160 when wet, minus 10 when dry.'), true],
              [q('160 con', '160 ants'), q('Đó là số bắt được lúc ướt. Đề hỏi nhiều hơn bao nhiêu?', 'That is the wet catch. How many more is it?')],
              [q('75 con', '75 ants'), q('Đó là hiệu của hai số phần trăm. Tính trên mấy con?', 'That is a difference in percent. Percent of how many?')],
              [q('16 con', '16 ants'), q('Con chia 80 cho 5. Đó là gấp mấy lần.', 'You divided 80 by 5. That says how many times.')]
            ],
            q('Gấp mười sáu lần, chỉ nhờ một lớp nước mỏng. Kĩ sư đang bắt chước miệng bình để làm mặt chai không dính sốt.', 'Sixteen times as many, thanks to a thin film of water. Engineers now copy the rim to make bottles that sauce slides out of.'),
            { svg: figP6, alt: q('Kiến trên miệng bình.', 'An ant on the rim.') })
        ]
      },
      apply: {
        intro: q('Bụi cây trong rừng, sàn nhà ướt, và bà định bỏ mùng.', 'A clump in the forest, a wet floor, and Grandma’s net.'),
        questions: [
          mc('b11nt-a1', 'real-world',
            q('Đi rừng ở Phú Quốc, con gặp một bụi nắp ấm thật đẹp. Bạn rủ: “Đào về trồng đi!” Con làm gì?', 'On a forest walk in Phu Quoc you find a lovely clump of pitcher plants. A friend says, “Let us dig one up!” What do you do?'),
            [
              [q('Chụp hình, để nguyên đó; muốn trồng thì mua cây vườn', 'Take a photo, leave it; to grow one, buy a nursery plant'), q('Cây rừng đào về thường chết vì đất nhà quá giàu.', 'Wild ones often die in rich garden soil.'), true],
              [q('Đào về rồi trồng vào đất vườn thật tốt có bón phân, vì đất rừng nghèo tội nghiệp cây', 'Dig it up and plant it in rich fertilised garden soil, as poor forest soil is unkind to it'), q('Đất giàu thì tốt hay hại cho cây này?', 'Is rich soil good or bad for this plant?')],
              [q('Hái vài cái bình về chơi', 'Pick a few jugs to play with'), q('Cây mất bình thì lấy đạm bằng gì?', 'How would it get nitrogen without them?')],
              [q('Đổ nước ngọt vào bình cho cây uống', 'Pour fizzy drink into a jug for it'), q('Cây tự làm đường được không?', 'Can it make sugar itself?')]
            ],
            q('Nhiều loài nắp ấm đang hiếm dần vì bị đào bán và mất đất ngập nước. Trong vườn quốc gia, lấy cây là phạm luật.', 'Many pitcher plants are growing rare from digging and loss of wetland. Taking plants from a national park is against the law.'),
            { svg: figA1, alt: q('Khu rừng.', 'A forest.') }),
          mc('b11nt-a2', 'connect',
            q('Mang dép bước lên sàn gạch vừa lau còn ướt, con trượt một cái. Sàn khô thì không sao. Giống điều gì trong bài?', 'In flip-flops you step on a freshly mopped tile floor and slip. When it is dry you are fine. What in the lesson is this like?'),
            [
              [q('Enzyme cắt nhỏ protein', 'Enzymes cutting up proteins'), q('Sàn có tiêu hoá con không?', 'Does the floor digest you?')],
              [q('Lá khép lại khi bị chạm', 'A leaf closing when touched'), q('Sàn nhà có nhúc nhích không?', 'Did the floor move?')],
              [q('Cây tự làm đường nhờ nắng', 'A plant making sugar in sunlight'), q('Ở đây có cần ánh nắng không?', 'Does light matter here?')],
              [q('Kiến mất chỗ bám vì miệng bình phủ một lớp nước mỏng', 'Ants lose their grip as a thin film of water coats the rim'), q('Nước chen vào giữa chân và mặt sàn.', 'Water gets between foot and floor.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: miệng bình có rãnh li ti để kéo nước phủ đều. Gạch chống trơn thì có gờ để đẩy nước đi.', 'The picture breaks at one point: the rim has tiny grooves that spread water evenly. Non-slip tiles have ridges that push water away.'),
            { svg: figA2, alt: q('Chiếc dép trên sàn ướt.', 'A flip-flop on a wet floor.') }),
          {
            id: 'b11nt-a3', type: 'open', kind: 'explain',
            prompt: q('Bà mua hai chậu nắp ấm: “Cây này bắt muỗi, từ nay khỏi mắc mùng!” Con nói gì với bà?', 'Grandma buys two pitcher plants: “These catch mosquitoes, so no more nets!” What do you say?'),
            figure: { svg: figA3, alt: q('Cái mùng.', 'A bed net.') },
            points: [
              q('Khen cây đẹp, vui cùng bà.', 'Praise the plants and share her joy.'),
              q('Nói: nó bắt chủ yếu là kiến, muỗi rất ít.', 'Say it catches mostly ants, few mosquitoes.'),
              q('Vẫn mắc mùng, đổ hết nước đọng.', 'Keep the net and empty standing water.')
            ],
            model: q('Cây bà mua đẹp ghê, để con tưới nước mưa cho nó nha. Mà bà ơi, nó bắt toàn kiến thôi, muỗi thì được mấy con. Muỗi vằn chích ban ngày nữa, lỡ sốt xuất huyết thì khổ. Mình cứ mắc mùng như cũ, chiều con đi úp hết mấy cái chậu có nước đọng.', 'What lovely plants! Let me give them rainwater. But Grandma, they catch mostly ants and hardly any mosquitoes. The striped ones bite in the daytime too, and dengue is awful. Let us keep the net, and this afternoon I will turn over every pot that holds water.'),
            explain: q('Có loài muỗi còn đẻ trứng ngay trong bình nắp ấm. Sốt cao đột ngột, đau đầu, đau người thì đi khám, đừng tự uống aspirin hay ibuprofen.', 'Some mosquitoes even lay eggs inside pitchers. Sudden high fever with headache and body pain needs a doctor; do not take aspirin or ibuprofen on your own.')
          }
        ],
        mission: q('Chọn ba cây quanh nhà. Mỗi cây tìm hiểu: nó lấy nitrogen từ đâu, đất nó mọc giàu hay nghèo, lá vàng hay xanh. Vẽ thành một trang, thêm cây nắp ấm vào để so.', 'Pick three plants near home. For each, find out where its nitrogen comes from, whether its soil is rich or poor, and whether its leaves are yellow or green. Draw one page and add a pitcher plant to compare.')
      },
      review: {
        cards: [
          { id: 'b11nt-r1', front: q('Cây nắp ấm bẫy côn trùng để lấy gì?', 'Why does a pitcher plant trap insects?'), back: q('Lấy nitrogen mà đất nghèo không có.', 'For nitrogen that poor soil lacks.') },
          { id: 'b11nt-r2', front: q('Năng lượng của nó từ đâu?', 'Where does its energy come from?'), back: q('Từ quang hợp, như cây khác.', 'From photosynthesis, like other plants.') },
          { id: 'b11nt-r3', front: q('Khi nào miệng bình trơn nhất?', 'When is the rim most slippery?'), back: q('Khi ướt, sau mưa hay sương.', 'When wet, after rain or dew.') },
          { id: 'b11nt-r4', front: q('Cái nắp để làm gì?', 'What is the lid for?'), back: q('Che mưa, nó không sập xuống.', 'To keep rain out; it does not slam.') },
          { id: 'b11nt-r5', front: q('Vì sao đất tốt ít có cây ăn côn trùng?', 'Why are carnivorous plants rare on good soil?'), back: q('Bẫy tốn kém nên thua cây thường.', 'Traps are costly, so ordinary plants win.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
