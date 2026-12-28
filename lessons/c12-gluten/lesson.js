/* Lesson: c12-gluten — Gluten và cầu nối disulfide (Hoá học 12, protein, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-gluten/net'].model, D = M.draw;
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
  var RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GN = '#16a34a', DO = '#fde68a';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function net(x) { return path('M' + x + ',44 L' + (x + 60) + ',84 M' + x + ',84 L' + (x + 60) + ',44 M' + x + ',64 H' + (x + 60) + ' M' + (x + 16) + ',40 V88 M' + (x + 44) + ',40 V88', OR, 4); }
  function dough(x) { return '<path d="M' + x + ',84 Q' + (x + 2) + ',46 ' + (x + 34) + ',46 Q' + (x + 66) + ',46 ' + (x + 68) + ',84 Z" fill="' + DO + '" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card('<path d="M56,54 Q70,46 84,60 Q98,68 112,60 Q126,46 140,54 V76 Q126,84 112,70 Q98,62 84,70 Q70,84 56,76 Z" fill="' + DO + '" stroke="' + INK + '" stroke-width="3"/>' + sep(158) + big(279, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPair = centred(path('M58,50 Q66,40 74,50 Q82,60 90,50 Q98,40 106,50 Q114,60 122,50', BL, 5) + ball(70, 80, 8, '#86efac') + ball(92, 80, 8, '#86efac') + ball(114, 80, 8, '#86efac'), 110);
  var figNet = centred(net(58), 112);
  var figBridge = centred(path('M58,46 H126 M58,82 H126', BL, 5) + path('M76,49 V79 M106,49 V79', '#eab308', 5), 108);

  /* learning part 2 */
  var figGas = centred(dough(56) + '<circle cx="78" cy="68" r="6" fill="#fff"/><circle cx="98" cy="62" r="7" fill="#fff"/><circle cx="108" cy="76" r="4" fill="#fff"/><circle cx="90" cy="77" r="4" fill="#fff"/>', 110);
  var figBake = centred('<path d="M56,80 Q56,48 90,48 Q124,48 124,80 Z" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>' + path('M74,60 L82,70 M90,57 L98,67', DO, 4), 110);
  var figButter = centred(rect(58, 52, 36, 26, '#fef08a', 3) + ball(116, 66, 13, '#d6a25e'), 107);

  /* learning part 3 */
  var figGut = centred(path('M58,88 V56 Q62,42 66,56 V84 H74 V56 Q78,42 82,56 V84 H90', '#f87171', 5) + path('M108,88 V80 Q112,74 116,80 V86 H122 V80 Q126,74 130,80 V88', '#f87171', 5), 106);
  var figLabel = centred(rect(62, 36, 48, 56, '#fff', 4) + path('M70,50 H102 M70,62 H102 M70,74 H92', '#64748b', 4), 114);

  /* questions */
  var figC1 = card('<path d="M56,58 H126 Q124,92 91,92 Q58,92 56,58 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M60,55 Q74,42 91,46 Q110,42 122,55 Z" fill="' + DO + '"/>' + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M58,86 V60 Q90,40 122,60 V86 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figP1 = card(rect(64, 40, 44, 54, '#fff', 5) + path('M72,40 Q86,30 100,40', INK, 3) + path('M86,86 V50 M86,58 L78,51 M86,58 L94,51 M86,68 L77,61 M86,68 L95,61 M86,78 L77,71 M86,78 L95,71', '#ca8a04', 4) + sep(128) + big(264, 84, '?', RED, 54), 126);
  var figP2 = card(path('M60,38 H86 V50', '#64748b', 7) + path('M86,56 V66', '#38bdf8', 5) + ball(86, 82, 11, DO) + sep(118) + big(259, 84, '?', RED, 54), 126);
  var figP3 = card(dough(56) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP4 = card('<path d="M74,45 Q90,28 106,45 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M56,47 H124 L114,57 H66 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/><path d="M76,58 H104 L114,94 H66 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/><circle cx="90" cy="77" r="10" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M90,77 L95,71', '#dc2626', 3) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M60,40 H112 L106,92 H66 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/><path d="M64,62 H108 L105,89 H67 Z" fill="#38bdf8"/>' + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figA1 = card(rect(58, 60, 64, 30, '#f9a8d4', 5) + path('M76,57 V44 M90,57 V44 M104,57 V44', OR, 4) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA2 = card(path('M58,42 L122,88 M58,88 L122,42 M58,65 H122 M90,40 V90', '#64748b', 3) + ball(76, 65, 5, '#38bdf8') + ball(104, 65, 5, '#38bdf8') + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA3 = card(rect(64, 34, 32, 60, '#1e293b', 5) + '<path d="M74,52 V74 L88,63 Z" fill="#fff"/>' + sep(114) + big(257, 84, '?', RED, 54), 126);
  var figSummary = centred(net(58), 112);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-gluten',
    version: 1,
    minutes: 45,
    summary: q('Bột mì gặp nước, hai loại protein nối nhau thành lưới gluten vừa dai vừa đàn hồi. Lưới ấy giữ khí nên bánh mì phồng.', 'When wheat flour meets water, two proteins join into a gluten net, both stretchy and springy. The net holds gas, so bread rises.'),
    terms: [q('gluten', 'gluten'), q('cầu nối disulfide', 'disulfide bridge'), q('biến tính', 'denaturation'), q('bệnh celiac', 'coeliac disease')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nguyễn Hoàng Thiện', verified: '2026-12-27', title: q('Thực nghiệm: gluten được tạo ra thế nào?', 'An experiment: how gluten forms (Vietnamese)'), url: 'https://www.youtube.com/watch?v=6-24eQQV0Ug' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Gluten có gì mà ồn ào? (tiếng Anh)', 'What’s the big deal with gluten?'), url: 'https://www.youtube.com/watch?v=uEM2iDT-VAk' }
    ],
    steps: {
      hook: {
        scenario: q('Hai cục bột, một từ bột mì, một từ bột gạo, cùng thêm nước rồi nhào kĩ. Cục bột mì kéo ra được thành tấm mỏng. Cục bột gạo vừa kéo đã đứt.', 'Two lumps of dough, one of wheat flour, one of rice flour, both wetted and well kneaded. The wheat one pulls out into a thin sheet. The rice one breaks at once.'),
        prompt: q('Bột mì có gì mà kéo được vậy?', 'What does wheat flour have that lets it stretch?'),
        figure: { svg: figHook, alt: q('Cục bột đang được kéo dài.', 'Dough being stretched.') },
        options: [
          { text: q('Hạt bột mì xay mịn hơn', 'Wheat flour is ground finer') },
          { text: q('Bột mì có nhiều tinh bột nên dính hơn', 'Wheat has more starch, so it is stickier') },
          { text: q('Protein của bột mì nối nhau thành lưới', 'Wheat proteins link up into a net') }
        ],
        answer: 2,
        reveal: q('Gạo xay mịn tới đâu cũng không kéo dài được, mà gạo còn nhiều tinh bột hơn lúa mì. Khác nhau nằm ở protein. Hai loại protein trong bột mì gặp nước thì duỗi ra, bám nhau thành tấm lưới. Lưới ấy tên là gluten.', 'However finely ground, rice will not stretch, and rice has even more starch than wheat. The difference is protein. Two wheat proteins uncoil in water and hold on to each other as a net. Its name is gluten.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-gluten/net',
        tasks: [
          { id: 'c12gn-t1', auto: true, text: q('Mở Bột này có lưới không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does this dough have a net. Get 4 cases right on the first guess.') },
          { id: 'c12gn-t2', auto: true, text: q('Mở Người bệnh celiac ăn gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Eating with coeliac disease. Get 4 cases right on the first guess.') },
          { id: 'c12gn-t3', auto: false, text: q('Trộn hai muỗng bột mì với một muỗng nước, nhào năm phút, kéo thử. Làm lại với bột gạo. Cục nào đứt trước? Kể rồi đánh dấu.', 'Mix two spoons of wheat flour with one of water, knead for five minutes and stretch. Repeat with rice flour. Which breaks first? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai protein gặp nước', 'Two proteins meet water'), items: [
              { svg: figPair, alt: q('Một sợi xoắn và ba viên tròn.', 'A coiled strand and three balls.'), text: q('Bột mì có **glutenin** dài, làm bột **đàn hồi**, và **gliadin** tròn gọn, làm bột **kéo giãn** được.', 'Wheat has long **glutenin**, which makes dough **springy**, and compact **gliadin**, which lets it **flow and stretch**.') },
              { svg: figNet, alt: q('Tấm lưới.', 'A net.'), text: q('Thêm **nước** và **nhào**: chúng duỗi ra, bám nhau thành **lưới gluten**. Càng nhào, lưới càng **đều**.', 'Add **water** and **knead**: they uncoil and cling into a **gluten net**. More kneading, a more **even** net.') },
              { svg: figBridge, alt: q('Hai sợi nối nhau bằng hai cầu.', 'Two strands joined by two bridges.'), text: q('Chỗ bám chắc nhất là **cầu nối S–S** giữa các gốc **cysteine**. Còn lại là liên kết hydrogen, yếu hơn.', 'The strongest links are **S–S bridges** between **cysteine** units. The rest are weaker, such as hydrogen bonds.') }
          ] },
          { type: 'check', question: mc('c12gn-c1', 'predict',
            q('Trộn bột mì, nước, men cho vừa ướt rồi quên nhào, để qua đêm. Sáng mai cục bột ra sao?', 'Mix flour, water and yeast till just wet, forget to knead, and leave it overnight. What is the dough like next morning?'),
            [
              [q('Y như tối qua, vì không ai nhào thì chẳng có gì nối lại', 'The same as last night, for with no kneading nothing can join up'), q('Các phân tử trong bột ướt có đứng yên không?', 'Do molecules in wet dough stand still?')],
              [q('Vẫn nở và dai, vì lưới tự nối chậm', 'Risen and stretchy, as the net joins up slowly by itself'), q('Có nước và thời gian, protein tự tìm nhau.', 'With water and time the proteins find one another.'), true],
              [q('Tan hết thành nước', 'All turned to water'), q('Tinh bột và protein biến đi đâu được?', 'Where could the starch and protein go?')],
              [q('Cứng như đá', 'Hard as rock'), q('Nước trong cục bột đã đi đâu?', 'Where has the water gone?')]
            ],
            q('Có cả một kiểu bánh mì không cần nhào làm theo cách này. Nhào chỉ là cho nhanh.', 'There is a whole style of no-knead bread made this way. Kneading just speeds things up.'),
            { svg: figC1, alt: q('Tô bột ướt.', 'A bowl of wet dough.') }) },
          { type: 'chain', title: q('Lưới dùng làm gì?', 'What does the net do?'), items: [
              { svg: figGas, alt: q('Cục bột có bọt khí.', 'Dough with bubbles.'), text: q('**Men** ăn đường, nhả khí **CO₂**. Lưới **giữ khí** lại nên bột **phồng**.', '**Yeast** feeds on sugar and gives off **CO₂**. The net **holds the gas**, so the dough **swells**.') },
              { svg: figBake, alt: q('Ổ bánh mì đã nướng.', 'A baked loaf.'), text: q('Vào lò, protein **biến tính** và đông lại, tinh bột **nở ra**: bánh **giữ dáng**, không xẹp.', 'In the oven the proteins **denature** and set and the starch **swells**: the loaf **keeps its shape**.') },
              { svg: figButter, alt: q('Miếng bơ và cái bánh quy.', 'Butter and a biscuit.'), text: q('**Bơ, dầu** bọc quanh bột, lưới chỉ nối được **từng đoạn ngắn**: bánh quy **bở, giòn**.', '**Butter or oil** coats the flour, so the net forms in **short pieces**: biscuits are **crumbly and crisp**.') }
          ] },
          { type: 'check', question: mc('c12gn-c2', 'explain',
            q('Công thức bánh bông lan dặn: cho bột vào thì trộn thật nhẹ, vừa đều là dừng. Vì sao?', 'A sponge cake recipe says: once the flour goes in, fold gently and stop as soon as it is even. Why?'),
            [
              [q('Vì trộn lâu thì bột bị nóng chín', 'Because long mixing cooks the flour'), q('Tay trộn có nóng bằng lò không?', 'Is your hand as hot as an oven?')],
              [q('Vì trộn lâu thì mất hết đường', 'Because long mixing destroys the sugar'), q('Đường tan rồi thì có biến mất không?', 'Is dissolved sugar gone?')],
              [q('Vì trộn lâu thì bánh dai, không còn xốp mềm', 'Because long mixing makes it chewy, not soft'), q('Càng trộn, lưới càng dày. Bánh bông lan không cần vậy.', 'More mixing, more net. A sponge does not want that.'), true],
              [q('Vì trộn lâu thì cái tô bị mòn rồi vụn sứ rơi vào trong bánh', 'Because long mixing wears the bowl away and drops bits of china in the cake'), q('Tô có mòn sau mỗi lần làm bánh không?', 'Does a bowl wear away with each cake?')]
            ],
            q('Cũng vì vậy người ta bán bột nhiều protein để làm bánh mì, bột ít protein để làm bánh bông lan. Coi số trên bao là biết.', 'That is also why shops sell high-protein flour for bread and low-protein flour for cakes. The number is on the bag.'),
            { svg: figC2, alt: q('Cái bánh bông lan.', 'A sponge cake.') }) },
          { type: 'chain', title: q('Ai phải tránh?', 'Who must avoid it?'), items: [
              { svg: figGut, alt: q('Lông ruột cao và lông ruột bị mòn.', 'Tall gut villi and worn ones.'), text: q('Chừng **một trong trăm người** trên thế giới bị **bệnh celiac**: gặp gluten, hệ miễn dịch **phá lông ruột**.', 'About **one in a hundred people** worldwide has **coeliac disease**: gluten makes the immune system **damage the gut lining**.') },
              { svg: figLabel, alt: q('Nhãn thực phẩm.', 'A food label.'), text: q('Người bệnh phải **tránh hẳn**, luôn **đọc nhãn**. Người khác ăn **bình thường**. Nghi thì **khám trước khi kiêng**.', 'They must **avoid it fully** and **read labels**. Others eat it **as usual**. If in doubt, **see a doctor before cutting it out**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta vẽ lưới phẳng cho dễ hình dung. Thật ra nó là khối ba chiều rối, các mối nối đứt rồi nối lại liên tục.', 'We draw a flat net to picture it. In truth it is a tangled 3D mass whose links keep breaking and joining again.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: bột này có protein nối được thành lưới không, và nối tới đâu?', 'Ask: can this flour’s proteins form a net, and how far has it gone?') },
        keyPoints: [
          { svg: figNet, alt: q('Tấm lưới.', 'A net.'), text: q('Bột mì, nước và nhào: ra lưới gluten.', 'Wheat flour, water and kneading give a gluten net.') },
          { svg: figGas, alt: q('Bột có bọt khí.', 'Bubbly dough.'), text: q('Lưới giữ khí của men, bánh mới phồng.', 'The net holds the yeast’s gas and bread rises.') },
          { svg: figLabel, alt: q('Nhãn thực phẩm.', 'A food label.'), text: q('Người bệnh celiac phải tránh hẳn gluten.', 'People with coeliac disease must avoid gluten fully.') }
        ],
        links: [
          { lesson: 'c12-protein', note: q('Con đã biết protein là chuỗi amino acid cuộn lại, và gặp nóng thì biến tính. Bài này xem nhiều chuỗi nối nhau thì làm được gì.', 'You know proteins are folded chains of amino acids that heat can denature. This lesson shows what many chains can do when joined.') }
        ]
      },
      practice: {
        questions: [
          mc('c12gn-p1', 'find-error',
            q('Bạn con kéo cục bột thấy dai, liền nói: “Chắc người ta trộn hoá chất vào bột mì!” Nhầm ở đâu?', 'Your friend stretches the dough and says, “They must have put chemicals in this flour!” Where is the slip?'),
            [
              [q('Bột mì vốn không dai, dai là do tay người nhào có mồ hôi mặn', 'Flour is never stretchy; it comes from the salty sweat on people’s hands'), q('Đeo bao tay nhào thì bột có dai không?', 'Does it work with gloves on?')],
              [q('Nước máy làm bột dai, dùng nước lọc thì bột sẽ hết dai ngay', 'Tap water does it, and with filtered water the stretch would go at once'), q('Nước lọc có làm mất protein trong bột không?', 'Would filtered water take the protein away?')],
              [q('Bột dai là do để lâu bị hỏng', 'It is stretchy because it has gone off'), q('Bột mới mở bao có dai không?', 'Does fresh flour stretch?')],
              [q('Độ dai có sẵn từ protein của hạt lúa mì', 'The stretch comes from the wheat’s own protein'), q('Chỉ cần bột, nước và đôi tay.', 'Just flour, water and hands will do.'), true]
            ],
            q('Nghi ngờ là tốt, nhưng phải thử: nhào bột với nước, không thêm gì, xem có dai không. Bột có pha thêm thì nhãn phải ghi.', 'Doubt is good, but test it: knead flour with water alone and see. Anything added must be named on the label.'),
            { svg: figP1, alt: q('Bao bột mì.', 'A bag of wheat flour.') }),
          mc('c12gn-p2', 'what-if',
            q('Con đem cục bột mì đã nhào, bóp dưới vòi nước thật lâu tới khi nước hết đục. Còn lại gì?', 'You squeeze kneaded wheat dough under running water until the water is no longer cloudy. What is left?'),
            [
              [q('Không còn gì', 'Nothing'), q('Có phần nào trong bột không tan, không trôi không?', 'Is there a part that neither dissolves nor washes off?')],
              [q('Cục bột y như cũ', 'The same lump'), q('Vậy cái gì đã làm nước đục?', 'Then what clouded the water?')],
              [q('Một cục dai như kẹo cao su', 'A lump as chewy as gum'), q('Tinh bột trôi đi, lưới protein ở lại.', 'The starch washes away; the protein net stays.'), true],
              [q('Một nắm bột trắng khô, mịn và rời như lúc mới mở bao ra', 'A handful of dry white powder, as fine and loose as when the bag was opened'), q('Rửa dưới vòi thì có khô được không?', 'Can it be dry after rinsing?')]
            ],
            q('Đó chính là mì căn, món chay quen thuộc. Nhà chùa làm vậy từ lâu trước khi có ai biết protein là gì.', 'That is seitan, a favourite in vegetarian cooking. People made it long before anyone knew what protein was.'),
            { svg: figP2, alt: q('Cục bột dưới vòi nước.', 'Dough under a tap.') }),
          mc('c12gn-p3', 'explain',
            q('Bột vừa nhào xong, cán ra là co lại. Để nghỉ nửa tiếng thì cán dễ. Vì sao?', 'Just-kneaded dough springs back when rolled. After half an hour’s rest it rolls easily. Why?'),
            [
              [q('Vì bột ngủ một giấc nên nước trong đó bay hết, cục bột nhẹ đi', 'Because while it rests all the water flies off and the lump gets much lighter'), q('Bột khô thì dễ cán hay dễ nứt?', 'Does dry dough roll well or crack?')],
              [q('Vì lưới đang căng kịp chùng xuống', 'Because the stretched net has time to slacken'), q('Các mối nối yếu đứt ra rồi nối lại chỗ khác.', 'Weak links let go and join again elsewhere.'), true],
              [q('Vì bột lạnh đi', 'Because it cools'), q('Để nghỉ ở chỗ ấm thì có dễ cán không?', 'Does resting in the warm work too?')],
              [q('Vì lưới đã tan hết', 'Because the net is gone'), q('Nướng lên bánh còn dai không?', 'Is the bread still chewy later?')]
            ],
            q('Thợ làm pizza, làm mì kéo đều để bột nghỉ. Bột co lại hoài thì đừng ráng cán: phủ khăn, đi chơi một lát.', 'Pizza and noodle makers all rest their dough. If it keeps shrinking, do not fight it: cover it and take a break.'),
            { svg: figP3, alt: q('Cục bột.', 'A lump of dough.') }),
          {
            id: 'c12gn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Bao bột nặng 500 gam, protein chiếm 12%. Trong số protein ấy, 80% là loại làm nên gluten. Bao bột có bao nhiêu gam loại này?', 'A 500 gram bag of flour is 12% protein. Of that protein, 80% is the kind that makes gluten. How many grams of that kind are in the bag?'),
            figure: { svg: figP4, alt: q('Cái cân và bột.', 'Scales and flour.') },
            answer: 48, tolerance: 0, unit: q('gam', 'grams'),
            commonErrors: [
              { value: 60, feedback: q('Đó là toàn bộ protein. Loại làm nên gluten chỉ là một phần.', 'That is all the protein. The gluten kind is a part of it.') },
              { value: 400, feedback: q('Con lấy phần trăm của cả bao. Phải tìm số protein trước.', 'You took the share of the full bag. Find the protein first.') }
            ],
            wrongFeedback: q('Tìm số gam protein trong bao trước.', 'First find the grams of protein in the bag.'),
            hint: q('500 × 12 : 100 = 60 gam.', '500 × 12 ÷ 100 = 60 grams.'),
            explain: q('60 × 80 : 100 = 48 gam. Chưa tới một phần mười bao bột mà quyết định cả ổ bánh dai hay bở.', '60 × 80 ÷ 100 = 48 grams. Less than a tenth of the bag, yet it decides if the bread is chewy or crumbly.')
          },
          {
            id: 'c12gn-p5', type: 'order', kind: 'predict',
            prompt: q('Làm một ổ bánh mì theo cách thường. Xếp thứ tự.', 'Making a loaf the usual way. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Trộn bột với nước và men', 'Mix flour with water and yeast') },
              { text: q('Nhào tới khi bột mịn và dai', 'Knead until smooth and stretchy') },
              { text: q('Ủ cho bột phồng gấp đôi', 'Leave it to double in size') },
              { text: q('Nướng cho ruột bánh đông lại', 'Bake until the crumb sets') }
            ],
            wrongFeedback: q('Chưa có lưới dai thì khí thoát hết.', 'With no tough net the gas would escape.'),
            hint: q('Trộn, nhào, ủ, nướng.', 'Mix, knead, rise, bake.'),
            explain: q('Mở lò lúc bánh mới phồng dễ làm bánh xẹp: lưới chưa kịp đông mà khí đã co lại.', 'Opening the oven early can make bread sink: the gas shrinks before the net has set.')
          },
          mc('c12gn-p6', 'compute',
            q('Người thợ tính nước theo bột: cứ 100 phần bột thì 65 phần nước. Có 400 g bột thì cần bao nhiêu nước?', 'Bakers measure water against flour: for 100 parts of flour, 65 parts of water. How much water goes with 400 g of flour?'),
            [
              [q('260 g', '260 g'), q('400 × 65 : 100 = 260.', '400 × 65 ÷ 100 = 260.'), true],
              [q('26 g', '26 g'), q('Con rớt một số không. Từng ấy có đủ ướt không?', 'You dropped a zero. Would that wet the flour?')],
              [q('465 g', '465 g'), q('Con cộng gam với phần. Hai thứ ấy cộng được không?', 'You added grams to parts. Can those be added?')],
              [q('140 g', '140 g'), q('Con tính phần còn thiếu cho đủ trăm. Đề hỏi phần nước.', 'You worked out what is left of a hundred. The water is asked.')]
            ],
            q('Tính theo tỉ lệ thì làm một ổ hay trăm ổ cũng ra vị như nhau. Thêm nước thì ruột bánh thưa, bớt nước thì đặc.', 'With ratios, one loaf or a hundred come out alike. More water gives an open crumb, less a dense one.'),
            { svg: figP6, alt: q('Ly nước.', 'A cup of water.') })
        ]
      },
      apply: {
        intro: q('Tiệc sinh nhật, tấm lưới cá, và chị con xem mạng.', 'A birthday party, a fishing net, and your sister’s video.'),
        questions: [
          mc('c12gn-a1', 'real-world',
            q('Sinh nhật con, có một bạn bị bệnh celiac. Con chuẩn bị món cho bạn ấy thế nào?', 'A guest at your birthday has coeliac disease. How do you prepare food for them?'),
            [
              [q('Hỏi bạn trước, làm món gạo, dùng dao thớt riêng', 'Ask them first, serve rice dishes, use a clean separate knife'), q('Vài vụn bánh mì cũng đủ gây hại.', 'Even a few crumbs can do harm.'), true],
              [q('Cho bạn ăn bánh kem như mọi người, chỉ cần cắt miếng thật nhỏ thôi', 'Give them the same cake as the others, just cut into a really tiny slice'), q('Miếng nhỏ có còn bột mì không?', 'Does a small slice still hold wheat?')],
              [q('Gạt lớp kem ra, chỉ đưa phần kem', 'Scrape off the cream and give just that'), q('Kem dính vụn bánh thì sao?', 'What about crumbs in the cream?')],
              [q('Đừng mời bạn nữa', 'Do not invite them'), q('Bạn sẽ thấy thế nào?', 'How would they feel?')]
            ],
            q('Bún, phở, xôi, bánh bèo làm từ gạo đều hợp, miễn nước chấm không có bột mì. Đọc nhãn nước tương với gói gia vị.', 'Rice noodles, sticky rice and rice cakes all suit, as long as the sauce has no wheat. Read the labels on soy sauce and spice packs.'),
            { svg: figA1, alt: q('Bánh sinh nhật.', 'A birthday cake.') }),
          mc('c12gn-a2', 'connect',
            q('Một mớ sợi chỉ rời thì cá lọt qua hết. Đan chúng thành lưới, cá bị giữ lại. Giống điều gì trong bài?', 'Fish slip through a heap of loose threads. Weave the threads into a net and the fish are caught. What in the lesson is this like?'),
            [
              [q('Nướng cho ruột bánh đông', 'Baking until the crumb sets'), q('Đông lại là chuyện sau. Lúc này đang đan hay đang nướng?', 'Setting comes later. Are we weaving or baking?')],
              [q('Tinh bột trôi theo nước', 'Starch washing away'), q('Ở đây có gì bị rửa trôi không?', 'Is anything being rinsed away here?')],
              [q('Bơ bọc quanh hạt bột', 'Butter coating the flour'), q('Bơ giúp đan hay cản đan?', 'Does butter help the weaving or hinder it?')],
              [q('Protein nối nhau rồi giữ được bọt khí', 'Proteins join up and then hold gas bubbles'), q('Rời thì vô ích, nối lại mới giữ được.', 'Loose they are useless; joined they hold.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: lưới cá có lỗ, nước chảy qua. Lưới trong bột có tinh bột ướt lấp kín, nên khí không lọt.', 'The picture breaks at one point: a fishing net has holes and water passes. In dough, wet starch fills the gaps, so gas stays in.'),
            { svg: figA2, alt: q('Tấm lưới đánh cá.', 'A fishing net.') }),
          {
            id: 'c12gn-a3', type: 'open', kind: 'explain',
            prompt: q('Chị con xem mạng, tính bỏ hẳn gluten “cho khoẻ”, dù dạo này chị hay đau bụng. Con nói gì với chị?', 'Your sister saw online that cutting out gluten is “healthy”. She plans to, though she often has tummy aches. What do you say?'),
            figure: { svg: figA3, alt: q('Video trên điện thoại.', 'A video on a phone.') },
            points: [
              q('Nghe chị kể đau bụng ra sao.', 'Listen to how her tummy hurts.'),
              q('Người không bệnh thì khỏi cần kiêng.', 'Those without the illness need not avoid it.'),
              q('Đi khám trước, đừng bỏ rồi mới khám.', 'See a doctor first, before cutting it out.')
            ],
            model: q('Chị đau bụng lâu chưa, đau lúc nào? Gluten chỉ hại người bị bệnh celiac hay dị ứng lúa mì thôi, người khác ăn bình thường. Mà nếu chị nghi thì đi khám trước đã. Bỏ gluten rồi mới thử máu thì kết quả dễ sai. Để em nói mẹ đưa chị đi nha.', 'How long has it hurt, and when? Gluten harms people with coeliac disease or a wheat allergy; others can eat it as usual. If you suspect it, see a doctor first. Blood tests can come out wrong once you have stopped eating it. Shall I ask Mum to take you?'),
            explain: q('Đau bụng kéo dài, tiêu chảy hoài, sụt cân hay thiếu máu thì nên đi khám. Có nhiều nguyên nhân, đừng tự đoán theo video.', 'Lasting tummy pain, constant diarrhoea, weight loss or anaemia call for a doctor. There are many causes, so do not guess from a video.')
          }
        ],
        mission: q('Nhào một cục bột mì với nước, để nghỉ nửa tiếng rồi bóp trong tô nước, thay nước tới khi trong. Còn lại cục gì? Kéo thử xem. Nhờ người lớn hấp chín rồi xào: con vừa làm mì căn đó.', 'Knead wheat flour and water, rest it half an hour, then squeeze it in bowls of water until the water stays clear. What is left? Stretch it. Ask an adult to steam and fry it: you have just made seitan.')
      },
      review: {
        cards: [
          { id: 'c12gn-r1', front: q('Gluten là gì?', 'What is gluten?'), back: q('Lưới do hai protein của bột mì nối nhau.', 'A net of two linked wheat proteins.') },
          { id: 'c12gn-r2', front: q('Chỗ nối chắc nhất là gì?', 'What are its strongest links?'), back: q('Cầu nối S–S giữa các cysteine.', 'S–S bridges between cysteine units.') },
          { id: 'c12gn-r3', front: q('Vì sao bánh mì phồng?', 'Why does bread rise?'), back: q('Lưới giữ khí CO₂ của men.', 'The net holds the yeast’s CO₂.') },
          { id: 'c12gn-r4', front: q('Vì sao bánh quy bở?', 'Why are biscuits crumbly?'), back: q('Bơ ngăn lưới nối dài.', 'Butter keeps the net from growing long.') },
          { id: 'c12gn-r5', front: q('Nghi bị bệnh celiac thì làm gì?', 'What if you suspect coeliac disease?'), back: q('Đi khám trước, chưa kiêng vội.', 'See a doctor first; do not cut it out yet.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
