/* Lesson: b11-clotting — Đông máu và cục máu đông (Sinh học 11, tuần hoàn). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-clotting/plug'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }
  function tube(cut) { return '<rect x="56" y="46" width="96" height="36" fill="#fecaca"/>' + path('M56,46 H152', INK, 4) + (cut ? path('M56,82 H88 M120,82 H152', INK, 4) : path('M56,82 H152', INK, 4)); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(66, 34, 28, 60, '#fed7aa', 13) + path('M72,60 L88,54', RD, 5) + sep(114) + big(257, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPlug = centred(tube(true) + ball(94, 80, 6, '#fde68a') + ball(105, 82, 6, '#fde68a') + ball(115, 79, 6, '#fde68a'), 96);
  var figNet = centred(tube(true) + path('M88,70 L120,90 M88,90 L120,70 M88,80 H120 M98,68 V92 M110,68 V92', OR, 3), 96);
  var figChain = centred(ball(64, 64, 9, '#93c5fd') + path('M76,64 H86 M80,58 L87,64 L80,70', INK, 3) + ball(99, 64, 9, '#86efac') + path('M111,64 H121 M115,58 L122,64 L115,70', INK, 3) + ball(134, 64, 9, '#fdba74'), 101);

  /* learning part 2 */
  var figSmooth = centred(tube(false) + ball(74, 64, 7, '#f87171') + ball(102, 64, 7, '#f87171') + ball(130, 64, 7, '#f87171'), 96);
  var figBad = centred(tube(false) + rect(84, 50, 38, 28, '#b91c1c', 11), 96);
  var figMelt = centred(rect(58, 48, 34, 30, '#b91c1c', 11) + path('M100,64 H116 M110,57 L118,64 L110,71', INK, 4) + ball(130, 54, 4, '#b91c1c') + ball(138, 70, 4, '#b91c1c'), 100);

  /* learning part 3 */
  var figPress = centred(rect(56, 72, 74, 20, '#fed7aa', 8) + rect(74, 56, 38, 14, '#fff', 2) + path('M93,34 V48 M85,42 L93,50 L101,42', RD, 5), 107);
  var figPill = centred(ball(78, 64, 14, '#fff') + path('M68,64 H88', INK, 3) + ball(116, 64, 14, '#fca5a5'), 103);

  /* questions */
  var figC1 = card(rect(60, 38, 44, 50, '#fca5a5', 9) + path('M82,88 V95', INK, 4) + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figC2 = card(rect(74, 34, 20, 60, '#e0f2fe', 9) + '<rect x="77" y="60" width="14" height="30" rx="6" fill="#ef4444"/>' + sep(114) + big(257, 84, '?', RED, 54), 126);
  var figP1 = card(rect(56, 72, 74, 20, '#fed7aa', 8) + path('M72,62 L104,46', INK, 9) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figP2 = card(tube(false) + rect(84, 50, 38, 28, '#b91c1c', 11) + sep(170) + big(284, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M56,50 Q90,34 134,46 Q134,64 104,72 Q80,90 62,80 Q52,66 56,50 Z" fill="#b45309" stroke="' + INK + '" stroke-width="3"/>' + sep(152) + big(276, 84, '?', RED, 54), 126);
  var figP4 = card(path('M66,64 L84,64 M96,64 H114', INK, 3) + ball(90, 64, 7, '#64748b') + path('M88,58 L76,42 M94,58 L108,42 M88,70 L78,86 M94,70 L106,86', INK, 3) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ball(68, 50, 7, '#fde68a') + ball(90, 66, 7, '#fde68a') + ball(112, 48, 7, '#fde68a') + ball(72, 82, 7, '#fde68a') + ball(116, 82, 7, '#fde68a') + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M60,90 L70,40 L92,58 L104,36 L118,90 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figA2 = card(rect(56, 66, 28, 20, '#d6b27c', 7) + rect(88, 66, 28, 20, '#d6b27c', 7) + rect(72, 43, 28, 20, '#d6b27c', 7) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figA3 = card(person(72, '#e2e8f0') + ball(108, 70, 11, '#fff') + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figSummary = centred(tube(true) + path('M88,70 L120,90 M88,90 L120,70 M88,80 H120 M98,68 V92 M110,68 V92', OR, 3), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-clotting',
    version: 1,
    minutes: 45,
    summary: q('Mạch rách thì tiểu cầu dính vào bịt lại, lưới sợi giữ cho chắc. Đông đúng chỗ là cứu mạng, đông sai chỗ là nguy hiểm.', 'Where a vessel tears, platelets plug it and a net of fibres holds them. A clot in the right place saves life; in the wrong place it is dangerous.'),
    terms: [q('đông máu', 'blood clotting'), q('tiểu cầu', 'platelet'), q('sợi fibrin', 'fibrin'), q('cục máu đông', 'blood clot')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Dấu Chấm Thang', verified: '2026-12-27', title: q('Quá trình đông máu diễn ra như thế nào?', 'How does blood clot? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=nMvl0hHmH6k' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Tiểu cầu và đông máu (tiếng Anh)', 'Platelets and blood clotting'), url: 'https://www.youtube.com/watch?v=gExUCrpAKyQ' }
    ],
    steps: {
      hook: {
        scenario: q('Con lật sách, mép giấy cứa ngón tay, máu rịn ra. Ép một chút thì ngừng. Vậy mà mấy lít máu đang chạy khắp người con thì cả đời vẫn lỏng.', 'You turn a page and the paper cuts your finger. Blood oozes; a little pressure and it stops. Yet the litres running round your body stay liquid all your life.'),
        prompt: q('Sao máu biết chỗ nào thì đông?', 'How does blood know where to clot?'),
        figure: { svg: figHook, alt: q('Ngón tay bị cứa.', 'A finger with a cut.') },
        options: [
          { text: q('Gặp không khí thì máu khô lại', 'It dries when it meets the air') },
          { text: q('Não ra lệnh cho máu ở ngón tay đông lại', 'The brain orders the blood in that finger to set') },
          { text: q('Chỗ rách lộ ra thứ mà máu bình thường không chạm tới', 'A tear bares something blood does not normally touch') }
        ],
        answer: 2,
        reveal: q('Bên trong mạch máu lót một lớp tế bào trơn láng. Khi rách, lớp sợi nằm dưới lộ ra. Tiểu cầu chạm vào đó thì dính lại và gọi thêm bạn. Dưới miếng băng kín, hay ở sâu trong bụng không có không khí, máu vẫn đông được như vậy.', 'Vessels are lined with smooth cells. A tear bares the fibres beneath. Platelets that touch them stick and call for more. Blood clots like this even under a sealed plaster, or deep in the belly where there is no air.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-clotting/plug',
        tasks: [
          { id: 'b11dm-t1', auto: true, text: q('Mở Dễ đông hay khó đông. Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or less clotting. Get 4 cases right on the first guess.') },
          { id: 'b11dm-t2', auto: true, text: q('Mở Vết thương này thì sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this wound need. Get 4 cases right on the first guess.') },
          { id: 'b11dm-t3', auto: false, text: q('Tập ép: đặt khăn sạch lên cẳng tay người nhà, ép đều tay và đếm tới sáu mươi mà không nhấc ra. Kể rồi đánh dấu.', 'Practise: lay a clean cloth on someone’s forearm, press steadily and count to sixty without lifting. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vá chỗ rách', 'Mending the tear'), items: [
              { svg: figPlug, alt: q('Mạch máu rách, tiểu cầu bám ở chỗ rách.', 'A torn vessel with platelets at the gap.'), text: q('Mạch **co lại**. **Tiểu cầu** dính vào chỗ rách, phồng lên, gọi thêm: thành **cái nút tạm**.', 'The vessel **narrows**. **Platelets** stick to the tear, swell and call others: a **temporary plug**.') },
              { svg: figNet, alt: q('Lưới sợi phủ chỗ rách.', 'A net of fibres across the gap.'), text: q('Các sợi **fibrin** đan thành **lưới**, giữ tiểu cầu và hồng cầu lại. Nút giờ mới **chắc**.', '**Fibrin** threads weave a **net** that traps platelets and red cells. Now the plug is **firm**.') },
              { svg: figChain, alt: q('Ba quả tròn nối nhau bằng mũi tên.', 'Three balls linked by arrows.'), text: q('Để có fibrin, hơn chục **yếu tố đông máu** bật nhau **như dây chuyền**. Cần cả **calcium** và **vitamin K**.', 'To make fibrin, a dozen or so **clotting factors** switch each other on **in a chain**. It needs **calcium** and **vitamin K**.') }
          ] },
          { type: 'check', question: mc('b11dm-c1', 'predict',
            q('Túi đựng máu hiến có pha chất giữ chặt hết calcium. Máu trong túi sẽ ra sao?', 'The bag for donated blood holds a substance that locks up all the calcium. What happens to the blood inside?'),
            [
              [q('Đông cứng lại ngay trong túi', 'It sets solid right there in the bag'), q('Nếu vậy thì truyền cho người khác bằng cách nào?', 'Then how could it be given to anyone?')],
              [q('Lỏng nhiều ngày, vì chuỗi đông máu thiếu một mắt xích', 'Liquid for days, as the clotting chain lacks a link'), q('Không có calcium thì các yếu tố đông máu đứng yên.', 'Without calcium the clotting factors stand still.'), true],
              [q('Chuyển sang màu xanh vì calcium đã bị lấy đi khỏi hồng cầu rồi', 'It turns blue, since the calcium has now been taken out of the red cells'), q('Màu đỏ của máu là nhờ calcium hay nhờ sắt?', 'Is blood red thanks to calcium or to iron?')],
              [q('Mất hết hồng cầu', 'It loses all its red cells'), q('Chất ấy bắt calcium hay bắt tế bào?', 'Does it catch calcium, or cells?')]
            ],
            q('Vào người nhận, máu gặp lại calcium nên đông được bình thường. Một ý nhỏ mà nhờ đó có ngân hàng máu.', 'In the patient the blood meets calcium again and can clot as usual. That small idea made blood banks possible.'),
            { svg: figC1, alt: q('Túi máu.', 'A blood bag.') }) },
          { type: 'chain', title: q('Khi máu đông sai chỗ', 'Clots in the wrong place'), items: [
              { svg: figSmooth, alt: q('Mạch máu trơn, hồng cầu chạy qua.', 'A smooth vessel with red cells.'), text: q('Bình thường, thành mạch **trơn** và tiết chất **chống đông**, nên máu chạy mãi mà vẫn lỏng.', 'Normally the wall is **smooth** and gives off **anti-clotting** substances, so blood flows on, still liquid.') },
              { svg: figBad, alt: q('Cục đông trong mạch máu.', 'A clot inside a vessel.'), text: q('Ngồi yên quá lâu, hút thuốc, thành mạch có mảng mỡ thì **cục đông** có thể **nghẹt mạch** chân, tim, não.', 'Sitting too long, smoking or fatty walls can let a **clot block** a vessel in leg, heart or brain.') },
              { svg: figMelt, alt: q('Cục đông tan ra thành mảnh nhỏ.', 'A clot breaking up.'), text: q('Xong việc, cơ thể có **enzyme làm tan** cục đông. **Đông và tan** luôn giữ **thế cân bằng**.', 'When its job is done, an **enzyme dissolves** the clot. **Forming and dissolving** are kept in **balance**.') }
          ] },
          { type: 'check', question: mc('b11dm-c2', 'explain',
            q('Một người bị rắn cắn. Bác sĩ để ít máu trong ống thuỷ tinh hai mươi phút, thấy vẫn lỏng. Vì sao?', 'Someone is bitten by a snake. The doctor leaves a little blood in a glass tube for twenty minutes: still liquid. Why?'),
            [
              [q('Vì ống thuỷ tinh lạnh quá', 'Because the glass is too cold'), q('Máu người khoẻ trong ống ấy có đông không?', 'Would healthy blood clot in that tube?')],
              [q('Vì máu đã bị nước pha loãng', 'Because water has thinned the blood'), q('Rắn bơm nước hay bơm nọc?', 'Does a snake inject water, or venom?')],
              [q('Vì nọc đã dùng cạn chất làm nên lưới sợi', 'Because the venom has used up what the net is made from'), q('Hết nguyên liệu thì vết thương nào cũng rỉ máu mãi.', 'With no raw material left, any wound keeps oozing.'), true],
              [q('Vì sợ quá nên máu chạy hết về tim, trong ống chỉ còn nước', 'Because fright sends all the blood to the heart and leaves the tube with water'), q('Vậy thứ màu đỏ trong ống là gì?', 'Then what is the red stuff in the tube?')]
            ],
            q('Vì vậy bị rắn cắn phải tới bệnh viện có huyết thanh, giữ chân tay nằm yên. Đừng rạch, đừng nặn, đừng hút nọc.', 'So a snakebite needs a hospital with antivenom, and a limb kept still. Do not cut, squeeze or suck the wound.'),
            { svg: figC2, alt: q('Ống nghiệm có máu.', 'A tube of blood.') }) },
          { type: 'chain', title: q('Giúp máu làm việc', 'Helping it along'), items: [
              { svg: figPress, alt: q('Bàn tay ép khăn lên vết thương.', 'Pressing a cloth on a wound.'), text: q('Chảy máu: **ép chặt bằng khăn sạch**, liền **mười phút**. Máu phun hay không cầm: gọi **115**.', 'Bleeding: **press hard with a clean cloth** for a full **ten minutes**. If it spurts or will not stop: call **115**.') },
              { svg: figPill, alt: q('Hai viên thuốc.', 'Two tablets.'), text: q('**Thuốc chống đông** giúp người dễ có cục đông. Uống **đúng liều**, **không tự ngừng**, báo với nha sĩ.', '**Blood thinners** help people prone to clots. Take the **right dose**, **do not stop** alone, and tell the dentist.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta kể như từng bước nối nhau. Thật ra tiểu cầu và chuỗi yếu tố đông máu chạy cùng lúc, bên này đẩy bên kia.', 'We told it step by step. Really the platelets and the chain of factors run at once, each driving the other.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cục đông này đang bịt chỗ rách, hay đang chặn đường máu?', 'Ask: is this clot plugging a tear, or blocking the road?') },
        keyPoints: [
          { svg: figPlug, alt: q('Tiểu cầu ở chỗ rách.', 'Platelets at the tear.'), text: q('Tiểu cầu dính vào chỗ rách, bịt tạm.', 'Platelets stick to the tear and plug it.') },
          { svg: figNet, alt: q('Lưới sợi.', 'A net of fibres.'), text: q('Lưới fibrin giữ cho nút chắc.', 'A fibrin net makes the plug firm.') },
          { svg: figPress, alt: q('Ép khăn.', 'Pressing a cloth.'), text: q('Ép chặt liền mười phút, đừng nhấc ra coi.', 'Press for ten minutes without peeking.') }
        ],
        links: [
          { lesson: 'b11-circulation', note: q('Con đã biết máu chạy trong mạch kín. Bài này xem khi cái ống ấy rách thì ai vá, và vá bằng gì.', 'You know blood runs in closed vessels. This lesson shows who mends the pipe when it tears, and with what.') }
        ]
      },
      practice: {
        questions: [
          mc('b11dm-p1', 'find-error',
            q('Bạn con đứt tay. Cứ nửa phút bạn lại mở khăn ra coi máu cầm chưa. Nhầm ở đâu?', 'Your friend cuts a finger and lifts the cloth each half-minute to see whether it has stopped. Where is the slip?'),
            [
              [q('Phải mở khăn ra liên tục hơn nữa, cho gió vào thì máu mới khô được', 'The cloth should come off even more often, since blood dries just by getting air'), q('Dưới miếng băng kín, vết thương có cầm máu không?', 'Does a wound stop bleeding under a sealed plaster?')],
              [q('Không được đụng vào, cứ để máu chảy cho sạch rồi thôi', 'Do not touch it, but let it bleed until it is clean'), q('Cơ thể có dư máu để chảy không?', 'Has the body blood to spare?')],
              [q('Phải nhúng tay vào nước nóng thì máu mới cầm', 'The hand must go into hot water to stop it'), q('Nóng làm mạch máu nở ra hay co lại?', 'Does heat widen vessels, or narrow them?')],
              [q('Mỗi lần mở là bong cái nút vừa mới bịt', 'Each look tears off the plug that has just formed'), q('Ép liền một mạch chừng mười phút rồi hãy xem.', 'Press without a break for about ten minutes, then look.'), true]
            ],
            q('Dùng khăn sạch, ép thẳng lên chỗ chảy máu. Ướt thì đè thêm lớp nữa lên trên.', 'Use a clean cloth and press straight on the spot. If it soaks through, add another layer on top.'),
            { svg: figP1, alt: q('Khăn bị nhấc lên khỏi vết thương.', 'A cloth lifted off a wound.') }),
          mc('b11dm-p2', 'what-if',
            q('Nếu cơ thể làm được cục máu đông nhưng không bao giờ làm tan được nó thì sao?', 'What if the body could form clots but never dissolve them?'),
            [
              [q('Vết thương mau lành hơn', 'Wounds would heal faster'), q('Da mới mọc lên thì cái nút cũ còn cần không?', 'Once new skin is there, is the old plug needed?')],
              [q('Không ai bị chảy máu nữa', 'Nobody would ever bleed again'), q('Dao cắt thì mạch có rách không?', 'Does a knife still cut a vessel?')],
              [q('Mạch máu nghẹt dần dù đã lành', 'Vessels would clog little by little though healed'), q('Nút xong việc thì phải dọn, không thì thành vật cản.', 'A plug whose job is over must go, or it blocks the way.'), true],
              [q('Máu sẽ biến thành màu đen và đặc lại trong một ngày', 'All the blood would turn black and go thick within a single day'), q('Cục đông chỉ có ở đâu?', 'Where do clots form, everywhere?')]
            ],
            q('Bác sĩ có thuốc tan cục máu, lấy theo đúng chất cơ thể vẫn dùng. Tiêm sớm cho người đột quỵ thì cứu được một phần não.', 'Doctors have clot-busting drugs copied from the body’s own. Given early in a stroke, they can save part of the brain.'),
            { svg: figP2, alt: q('Cục đông trong mạch máu.', 'A clot inside a vessel.') }),
          mc('b11dm-p3', 'explain',
            q('Người bị bệnh gan nặng hay bầm tím và chảy máu chân răng. Vì sao?', 'People with bad liver disease often bruise and have bleeding gums. Why?'),
            [
              [q('Vì gan to ra rồi đè lên răng và da, làm các mạch máu ở đó vỡ hết', 'Because a swollen liver presses on teeth and skin and bursts the vessels there'), q('Gan nằm ở đâu trong người?', 'Where in the body is the liver?')],
              [q('Vì gan làm ra phần lớn yếu tố đông máu', 'Because the liver makes most of the clotting factors'), q('Xưởng hỏng thì thiếu mắt xích cho chuỗi đông máu.', 'With the workshop broken, links go missing.'), true],
              [q('Vì người bệnh gan có quá nhiều máu', 'Because they have too much blood'), q('Dư máu thì có làm máu khó đông không?', 'Would extra blood stop it clotting?')],
              [q('Vì họ quên đánh răng', 'Because they forget to brush'), q('Vết bầm trên tay có dính tới răng không?', 'Do bruises on an arm have to do with teeth?')]
            ],
            q('Vàng da, bụng to, hay bầm là dấu hiệu nên đi khám gan. Tiêm ngừa viêm gan B từ sơ sinh giúp tránh được phần lớn.', 'Yellow skin, a swollen belly and easy bruising call for a liver check. A hepatitis B vaccine at birth prevents much of it.'),
            { svg: figP3, alt: q('Lá gan.', 'A liver.') }),
          {
            id: 'b11dm-p4', type: 'numeric', kind: 'compute',
            prompt: q('Người khoẻ có 250 nghìn tiểu cầu trong một giọt đo. Bạn bị sốt xuất huyết chỉ còn 60 nghìn. Tiểu cầu đã giảm bao nhiêu phần trăm?', 'A healthy person has 250 thousand platelets in a test drop. A friend with dengue has 60 thousand left. By what percentage have they fallen?'),
            figure: { svg: figP4, alt: q('Con muỗi.', 'A mosquito.') },
            answer: 76, tolerance: 0, unit: q('phần trăm', 'percent'),
            commonErrors: [
              { value: 24, feedback: q('Đó là phần còn lại. Đề hỏi phần đã giảm.', 'That is the share left. The drop is asked.') },
              { value: 190, feedback: q('Đó là số nghìn đã giảm. Đổi ra phần trăm đi con.', 'That is the drop in thousands. Turn it into a percentage.') }
            ],
            wrongFeedback: q('Tính số đã mất rồi so với lúc đầu.', 'Find how many were lost and compare with the start.'),
            hint: q('250 − 60 = 190 nghìn.', '250 − 60 = 190 thousand.'),
            explain: q('190 : 250 = 76 phần trăm. Vì vậy sốt nghi do muỗi thì đừng uống aspirin hay ibuprofen: chúng làm dễ chảy máu thêm.', '190 ÷ 250 = 76 percent. So with a fever that may be dengue, do not take aspirin or ibuprofen: they make bleeding worse.')
          },
          {
            id: 'b11dm-p5', type: 'order', kind: 'predict',
            prompt: q('Con bị dao cứa nhẹ. Vết thương tự vá thế nào? Xếp thứ tự.', 'A knife nicks you. How does the wound mend itself? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tiểu cầu dính vào chỗ rách', 'Platelets stick to the tear') },
              { text: q('Lưới sợi đan lên trên', 'A net of fibres is woven over them') },
              { text: q('Mặt ngoài khô lại thành vảy', 'The outside dries into a scab') },
              { text: q('Da mới mọc kín, vảy rụng', 'New skin closes up and the scab drops off') }
            ],
            wrongFeedback: q('Lưới sợi cần có tiểu cầu ở đó trước.', 'The net needs platelets in place first.'),
            hint: q('Dính, đan, khô, rụng.', 'Stick, weave, dry, drop.'),
            explain: q('Đừng cạy vảy: dưới nó da chưa kín, cạy ra là phải làm lại từ đầu và dễ để sẹo.', 'Do not pick the scab: the skin beneath is not ready, and picking means starting over, with a likelier scar.')
          },
          mc('b11dm-p6', 'compute',
            q('Giả sử trong người có 900 tỉ tiểu cầu, mỗi cái sống 9 ngày. Mỗi ngày tuỷ xương phải làm mới bao nhiêu?', 'Suppose a body has 900 billion platelets, each living 9 days. How many must the marrow make each day?'),
            [
              [q('100 tỉ', '100 billion'), q('900 : 9 = 100.', '900 ÷ 9 = 100.'), true],
              [q('8100 tỉ', '8100 billion'), q('Con nhân lên. Làm mỗi ngày nhiều hơn cả số đang có sao?', 'You multiplied. More each day than there are in all?')],
              [q('891 tỉ', '891 billion'), q('Con trừ. Muốn chia đều cho các ngày thì làm phép gì?', 'You subtracted. How do you share them over the days?')],
              [q('10 tỉ', '10 billion'), q('Con rớt một chữ số không. Nhân lại thử xem.', 'You dropped a zero. Multiply back and see.')]
            ],
            q('Hơn một triệu cái mỗi giây, ngay cả lúc con ngủ. Vì vậy người hiến tiểu cầu hồi lại rất nhanh.', 'That is over a million a second, even while you sleep. So platelet donors recover very fast.'),
            { svg: figP6, alt: q('Các tiểu cầu.', 'Platelets.') })
        ]
      },
      apply: {
        intro: q('Cửa kính vỡ, con đê thủng, và vết bầm của ông.', 'A broken door, a breached dyke, and Grandpa’s bruises.'),
        questions: [
          mc('b11dm-a1', 'real-world',
            q('Bạn vấp vào cửa kính. Cánh tay bị cắt sâu, máu chảy nhiều, một mảnh kính còn cắm trong đó. Con làm gì trước?', 'A friend trips into a glass door. The arm is cut deep and bleeding fast, with a piece of glass still in it. What comes first?'),
            [
              [q('Để yên mảnh kính, ép chặt hai bên, gọi 115', 'Leave the glass, press hard on both sides, call 115'), q('Mảnh kính đang bịt bớt chỗ rách.', 'The glass is partly plugging the tear.'), true],
              [q('Rút mảnh kính ra cho sạch rồi rửa dưới vòi nước thật lâu', 'Pull the glass out to clean it, then rinse under the tap for a long time'), q('Rút ra rồi thì cái gì còn bịt mạch máu?', 'Once it is out, what plugs the vessel?')],
              [q('Rắc thuốc lào hay bột cà phê lên', 'Sprinkle tobacco or ground coffee on it'), q('Bột ấy có sạch không? Bác sĩ rửa ra bằng cách nào?', 'Is that clean? How would a doctor wash it out?')],
              [q('Chạy đi tìm miếng băng cá nhân', 'Run off to find a sticking plaster'), q('Miếng nhỏ vậy có ngăn nổi không?', 'Could so small a thing hold it?')]
            ],
            q('Đỡ tay cao hơn tim, cho bạn nằm xuống. Đeo bao tay hay lót túi ni lông nếu có, để không đụng máu người khác.', 'Hold the arm above the heart and lay your friend down. Use gloves or a plastic bag if you can, to avoid touching another person’s blood.'),
            { svg: figA1, alt: q('Mảnh kính vỡ.', 'Broken glass.') }),
          mc('b11dm-a2', 'connect',
            q('Đê bị thủng. Dân quăng bao cát bịt tạm, rồi giăng lưới thép giữ các bao cho chắc. Giống điều gì trong bài?', 'A dyke is breached. People throw in sandbags, then stretch steel mesh over them to hold them. What in the lesson is this like?'),
            [
              [q('Máu chảy chậm khi ngồi lâu', 'Blood slowing when you sit for long'), q('Đó là máu đọng. Ở đây người ta đang vá cái gì?', 'That is pooling. What is being mended here?')],
              [q('Cục đông tan ra khi xong việc', 'A clot dissolving once its job is done'), q('Lúc này đê đã xong việc chưa?', 'Is the dyke finished yet?')],
              [q('Thành mạch trơn láng', 'The smooth vessel wall'), q('Chỗ đê thủng có còn trơn láng không?', 'Is the breach still smooth?')],
              [q('Tiểu cầu bịt trước, sợi giữ sau', 'Platelets first, then fibres to hold'), q('Bịt nhanh trước, chắc sau.', 'Fast first, firm later.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người ta phải chạy tới. Còn tiểu cầu thì luôn có sẵn, trôi ngang chỗ rách bất cứ lúc nào.', 'The picture breaks at one point: people have to run there. Platelets are always at hand, drifting past at any moment.'),
            { svg: figA2, alt: q('Các bao cát chồng lên nhau.', 'A stack of sandbags.') }),
          {
            id: 'b11dm-a3', type: 'open', kind: 'explain',
            prompt: q('Ông uống thuốc chống đông đã một năm. Thấy tay hay bầm, ông tính ngừng luôn. Con nói gì với ông?', 'Grandpa has taken blood thinners for a year. His arms bruise, so he means to stop. What do you say?'),
            figure: { svg: figA3, alt: q('Ông và viên thuốc.', 'Grandpa and a tablet.') },
            points: [
              q('Hiểu là ông lo vì vết bầm.', 'See that the bruises worry him.'),
              q('Tự ngừng thì cục máu đông dễ quay lại.', 'Stopping by himself may let clots return.'),
              q('Gọi bác sĩ, kể vết bầm, hỏi chỉnh liều.', 'Call the doctor about the bruises and dose.')
            ],
            model: q('Ông ơi, thấy bầm vậy con cũng xót. Nhưng thuốc này giữ cho máu không kết cục chạy lên não. Mình tự ngừng là nguy hiểm lắm. Hôm nay con chụp hình vết bầm, gọi bác sĩ hỏi có cần chỉnh liều không, rồi mình làm theo nha ông. Từ giờ tới lúc đó ông cứ uống như cũ.', 'Grandpa, those bruises upset me too. But this medicine stops clots from travelling to your brain, and stopping by yourself is very dangerous. Let me take a photo and ring the doctor today to ask whether the dose needs changing. Until then please take it as before.'),
            explain: q('Té đập đầu, đi ngoài phân đen, hay máu cam chảy hoài khi đang uống thuốc này thì đi cấp cứu ngay.', 'With this medicine, a knock on the head, black stool or a nosebleed that will not stop means emergency at once.')
          }
        ],
        mission: q('Mở hộp cứu thương ở nhà với ba mẹ. Có khăn hay gạc sạch, băng cuộn, bao tay, băng keo cá nhân không? Cái nào hết hạn thì ghi lại để mua. Dán số 115 lên nắp hộp.', 'Open the first-aid box with a parent. Is there clean gauze or cloth, a roll of bandage, gloves and plasters? Note what is out of date and needs buying. Stick the number 115 on the lid.')
      },
      review: {
        cards: [
          { id: 'b11dm-r1', front: q('Vì sao máu đông ở chỗ rách?', 'Why does blood clot at a tear?'), back: q('Tiểu cầu chạm vào lớp sợi lộ ra thì dính lại.', 'Platelets stick to the bared fibres.') },
          { id: 'b11dm-r2', front: q('Fibrin làm gì?', 'What does fibrin do?'), back: q('Đan thành lưới giữ cái nút cho chắc.', 'It weaves a net that holds the plug.') },
          { id: 'b11dm-r3', front: q('Chuỗi đông máu cần gì?', 'What does the clotting chain need?'), back: q('Yếu tố đông máu, calcium, vitamin K.', 'Clotting factors, calcium and vitamin K.') },
          { id: 'b11dm-r4', front: q('Đang chảy máu thì ép thế nào?', 'How do you press a bleeding wound?'), back: q('Chặt, liền mười phút, không nhấc ra coi.', 'Hard, for ten minutes, without peeking.') },
          { id: 'b11dm-r5', front: q('Mảnh kính còn cắm trong tay?', 'Glass still in the arm?'), back: q('Để yên, ép hai bên, gọi 115.', 'Leave it, press either side, call 115.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
