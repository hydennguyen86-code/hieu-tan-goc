/* Lesson: b11-taste — Vị giác và khứu giác (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-taste/tongue-nose'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', PK = '#fb7185';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function tongue(x) { return '<path d="M' + x + ',36 H' + (x + 48) + ' V66 Q' + (x + 48) + ',94 ' + (x + 24) + ',94 Q' + x + ',94 ' + x + ',66 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function nose(x) { return '<path d="M' + (x + 26) + ',34 Q' + (x + 22) + ',56 ' + (x + 4) + ',72 Q' + x + ',86 ' + (x + 20) + ',86 Q' + (x + 36) + ',86 ' + (x + 36) + ',74" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>'; }
  function chilli(x) { return '<path d="M' + x + ',48 Q' + (x + 16) + ',40 ' + (x + 26) + ',52 Q' + (x + 40) + ',74 ' + (x + 50) + ',92 Q' + (x + 8) + ',84 ' + x + ',48 Z" fill="#ef4444" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 10) + ',44 L' + (x + 4) + ',34', GN, 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(nose(56) + path('M50,62 L62,68 M104,62 L94,68', RD, 5) + sep(122) + big(261, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figBud = centred(tongue(58) + '<circle cx="72" cy="52" r="3" fill="#be123c"/><circle cx="92" cy="52" r="3" fill="#be123c"/><circle cx="72" cy="68" r="3" fill="#be123c"/><circle cx="92" cy="68" r="3" fill="#be123c"/><circle cx="82" cy="82" r="3" fill="#be123c"/>', 118);
  var figFive = centred(ball(62, 64, 8, '#f9a8d4') + ball(84, 64, 8, '#fde047') + ball(106, 64, 8, '#e2e8f0') + ball(128, 64, 8, '#4d7c0f') + ball(150, 64, 8, '#b45309'), 94);
  var figSignal = centred(ball(66, 64, 12, PK) + path('M80,64 H108 M100,56 L109,64 L100,72', '#ca8a04', 4) + ball(134, 64, 18, '#fbcfe8'), 97);

  /* learning part 2 */
  var figNose = centred(nose(58) + path('M106,88 Q118,70 106,54 M99,62 L106,53 L114,60', BL, 4), 112);
  var figMix = centred(ball(64, 48, 9, PK) + ball(64, 80, 9, '#fed7aa') + path('M78,50 L100,60 M78,78 L100,68', INK, 3) + ball(120, 64, 16, '#fbcfe8'), 105);
  var figHot = centred(chilli(56), 119);

  /* learning part 3 */
  var figNew = centred(ball(66, 64, 9, '#e2e8f0') + path('M82,64 H102 M95,57 L103,64 L95,71', GN, 4) + ball(120, 64, 9, PK), 107);
  var figCare = centred(nose(58) + '<circle cx="118" cy="50" r="5" fill="' + GN + '"/><circle cx="118" cy="72" r="5" fill="' + GN + '"/>', 109);

  /* questions */
  var figC1 = card(tongue(58) + path('M124,50 L110,56', INK, 4) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figC2 = card(chilli(56) + '<path d="M118,48 H144 L140,92 H122 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figP1 = card('<path d="M56,56 H116 Q114,92 86,92 Q58,92 56,56 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M74,46 V38 M86,46 V36 M98,46 V38', '#94a3b8', 3) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP2 = card(ball(86, 68, 22, '#fdba74') + path('M68,54 L68,36 L80,46 M104,54 L104,36 L92,46', INK, 3) + '<circle cx="79" cy="66" r="3" fill="' + INK + '"/><circle cx="93" cy="66" r="3" fill="' + INK + '"/>' + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M84,92 Q52,72 84,36 Q116,72 84,92 Z" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>' + path('M84,46 V88', INK, 2) + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figP4 = card(rect(64, 34, 36, 60, '#f87171', 6) + path('M66,46 H98', '#fff', 4) + sep(120) + big(260, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M84,36 Q112,54 104,80 Q84,96 64,80 Q56,54 84,36 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>' + path('M84,42 V86 M74,50 Q68,66 76,84 M94,50 Q100,66 92,84', INK, 2) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figA1 = card(rect(56, 62, 60, 28, '#cbd5e1', 4) + path('M66,60 H106', INK, 5) + path('M74,52 V42 M86,52 V38 M98,52 V42', BL, 4) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figA2 = card(path('M70,84 V42 L104,36 V76', INK, 4) + ball(63, 84, 7, INK) + ball(97, 77, 7, INK) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M58,82 Q70,40 112,44 Q116,76 66,92 Z" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>' + path('M70,82 Q82,60 104,54', '#166534', 3) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figSummary = centred(ball(64, 48, 9, PK) + ball(64, 80, 9, '#fed7aa') + path('M78,50 L100,60 M78,78 L100,68', INK, 3) + ball(120, 64, 16, '#fbcfe8'), 105);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-taste',
    version: 1,
    minutes: 45,
    summary: q('Lưỡi chỉ nhận năm vị. Mùi thơm lên mũi mới cho biết đang ăn gì. Cay và the mát là do dây báo nóng, lạnh. Não ghép tất cả lại.', 'The tongue knows five tastes. Aroma in the nose tells you what the food is. Hot and minty come from heat and cold nerves. The brain joins them all.'),
    terms: [q('nụ vị giác', 'taste bud'), q('khứu giác', 'sense of smell'), q('thụ thể', 'receptor'), q('hương vị', 'flavour')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vũ Trụ Tri Thức', verified: '2026-12-27', title: q('Bản đồ vị giác trên lưỡi có thật không?', 'Is the tongue taste map real? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=CAaVmyYW_XU' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Khoa học về vị cay (tiếng Anh)', 'The science of spiciness'), url: 'https://www.youtube.com/watch?v=qD0_yWgifDM' }
    ],
    steps: {
      hook: {
        scenario: q('Con nhắm mắt, bịt chặt mũi, rồi nhờ bạn đút cho một viên kẹo dẻo. Bạn không nói đó là kẹo vị gì.', 'You shut your eyes, pinch your nose tight, and a friend pops a gummy sweet into your mouth. They do not say which flavour.'),
        prompt: q('Con có đoán được là kẹo dâu hay kẹo cam không?', 'Can you tell whether it is strawberry or orange?'),
        figure: { svg: figHook, alt: q('Mũi bị kẹp.', 'A pinched nose.') },
        options: [
          { text: q('Đoán được liền, vì lưỡi nếm ra dâu với cam', 'At once: the tongue can taste strawberry and orange') },
          { text: q('Không thấy vị gì hết, như nhai cục cao su', 'No taste whatever, like chewing rubber') },
          { text: q('Chỉ thấy ngọt với hơi chua, không biết dâu hay cam', 'Sweet and a bit sour, but no idea which') }
        ],
        answer: 2,
        reveal: q('Lưỡi nhận ra ngọt và chua. Còn “dâu” hay “cam” là mùi. Lúc nhai, hơi thơm đi từ trong miệng vòng lên mũi. Con bịt mũi thì không khí đứng yên, mùi không lên được. Thả tay ra, vị dâu bỗng ùa tới.', 'The tongue notices sweet and sour. “Strawberry” and “orange” are smells. As you chew, scent travels from the mouth up behind the nose. Pinch it and the air stands still, so no scent arrives. Let go and strawberry floods in.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-taste/tongue-nose',
        tasks: [
          { id: 'b11vg-t1', auto: true, text: q('Mở Ai báo cho con biết. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who tells you. Get 4 cases right on the first guess.') },
          { id: 'b11vg-t2', auto: true, text: q('Mở Vị này nói gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What this taste says. Get 4 cases right on the first guess.') },
          { id: 'b11vg-t3', auto: false, text: q('Bịt mũi, nếm thử một miếng táo rồi một miếng lê, mắt nhắm. Đoán xem miếng nào. Kể rồi đánh dấu.', 'Nose pinched and eyes shut, taste a bit of apple, then pear. Guess which is which. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lưỡi nhận được gì', 'What the tongue can catch'), items: [
              { svg: figBud, alt: q('Lưỡi có nhiều nụ nhỏ.', 'A tongue with many small buds.'), text: q('Trên lưỡi có hàng nghìn **nụ vị giác**. Mỗi nụ là một chùm **tế bào vị**, đủ loại nằm chung.', 'The tongue holds thousands of **taste buds**. Each is a cluster of **taste cells**, all kinds side by side.') },
              { svg: figFive, alt: q('Năm chấm tròn năm màu.', 'Five dots in five colours.'), text: q('Chúng chỉ nhận **năm vị**: ngọt, chua, mặn, đắng và **umami**, vị của nước hầm.', 'They catch just **five tastes**: sweet, sour, salty, bitter and **umami**, the taste of broth.') },
              { svg: figSignal, alt: q('Tế bào vị báo lên não.', 'A taste cell signalling the brain.'), text: q('Chất tan trong nước bọt gắn vào **thụ thể** trên tế bào. Tế bào báo qua **dây thần kinh** lên **não**.', 'Stuff dissolved in saliva attaches to **receptors** on the cell. The cell signals the **brain** through **nerves**.') }
          ] },
          { type: 'check', question: mc('b11vg-c1', 'predict',
            q('Chấm một giọt nước đường lên mép bên của lưỡi, không cho chạm đầu lưỡi. Con thấy gì?', 'Dab a drop of sugar water on the side of your tongue, keeping it off the tip. What do you notice?'),
            [
              [q('Không thấy gì, vì chỉ đầu lưỡi mới có chỗ nhận ra vị ngọt', 'Nothing, since just the tip has the parts that notice sweetness'), q('Con đã thử chưa, hay chỉ thấy hình vẽ?', 'Have you tried it, or just seen a drawing?')],
              [q('Vẫn thấy ngọt', 'Still sweet'), q('Nụ vị ở mép lưỡi cũng có tế bào nhận đường.', 'Buds at the side also have cells that catch sugar.'), true],
              [q('Thấy chua', 'Sour'), q('Đường có biến thành acid ngay trên lưỡi không?', 'Does sugar turn to acid on the tongue at once?')],
              [q('Thấy đắng, vì mép lưỡi là nơi dành riêng cho vị đắng thôi', 'Bitter, because the side of the tongue is kept for bitter things'), q('Uống trà đắng, con thấy đắng ở một chỗ thôi sao?', 'Does bitter tea taste bitter in one spot alone?')]
            ],
            q('“Bản đồ lưỡi” chia mỗi vị một vùng là hiểu lầm từ một nghiên cứu năm 1901. Các vùng chỉ nhạy hơn kém nhau chút xíu.', 'The “tongue map” with one zone per taste grew from a misread 1901 study. Areas differ in keenness just a tiny bit.'),
            { svg: figC1, alt: q('Cái lưỡi được chấm bên mép.', 'A tongue being dabbed at the side.') }) },
          { type: 'chain', title: q('Hai kẻ góp tay', 'Two helpers'), items: [
              { svg: figNose, alt: q('Mũi tên từ miệng lên mũi.', 'An arrow from mouth to nose.'), text: q('Lúc nhai, hơi thơm đi từ cuống họng **lên mũi**. Mũi phân biệt được **rất nhiều mùi**, hơn hẳn năm vị.', 'As you chew, scent rises from the throat **to the nose**. It tells apart **very many smells**, far more than five.') },
              { svg: figMix, alt: q('Hai nguồn nhập vào não.', 'Two sources joining in the brain.'), text: q('**Não** gộp vị, mùi, độ nóng và độ giòn thành **hương vị** của món ăn.', 'The **brain** blends taste, smell, warmth and crunch into the food’s **flavour**.') },
              { svg: figHot, alt: q('Trái ớt.', 'A chilli.'), text: q('**Capsaicin** trong ớt bật đúng **thụ thể báo nóng và đau**. Miệng không nóng lên, mà não tưởng là bỏng.', '**Capsaicin** in chilli switches on the **receptor for heat and pain**. The mouth gets no hotter, yet the brain thinks it burns.') }
          ] },
          { type: 'check', question: mc('b11vg-c2', 'explain',
            q('Ăn phải trái ớt cay xé, con uống liền ly nước lọc. Vài giây sau vẫn cay y nguyên. Vì sao?', 'You bite a fierce chilli and drink a glass of water at once. Seconds later it burns just the same. Why?'),
            [
              [q('Vì nước làm ớt cay thêm', 'Because water makes chilli hotter'), q('Nước có tạo thêm chất cay không?', 'Does water make more of the hot stuff?')],
              [q('Vì lưỡi đã bị phỏng', 'Because the tongue is scalded'), q('Trái ớt có nóng tới mức làm phỏng da không?', 'Is a chilli hot enough to scald?')],
              [q('Vì chất cay hầu như không tan trong nước', 'Because the hot substance hardly dissolves in water'), q('Nước chảy qua mà không cuốn nó theo.', 'Water runs past without carrying it off.'), true],
              [q('Vì con uống ít quá, phải uống cỡ ba lít thì mới hết cay được', 'Because you drank too little; it takes three litres or so to stop it'), q('Dầu dính tay thì xả nhiều nước lạnh có sạch không?', 'Does lots of cold water wash oil off hands?')]
            ],
            q('Sữa đỡ hơn nhờ protein và chất béo cuốn chất cay đi. Lỡ dính ớt vào mắt thì rửa thật nhiều nước sạch và gọi người lớn.', 'Milk helps more: its protein and fat carry the hot stuff off. If chilli gets in an eye, rinse with plenty of clean water and call an adult.'),
            { svg: figC2, alt: q('Trái ớt và ly nước.', 'A chilli and a glass of water.') }) },
          { type: 'chain', title: q('Giữ cho còn ngon', 'Keeping it tasty'), items: [
              { svg: figNew, alt: q('Tế bào cũ được thay.', 'An old cell being replaced.'), text: q('Tế bào vị **được thay mới** hoài, chừng mười ngày một lượt. **Khói thuốc lá** làm vị giác kém đi.', 'Taste cells are **replaced** all the time, in about ten days. **Tobacco smoke** dulls taste.') },
              { svg: figCare, alt: q('Mũi khoẻ.', 'A healthy nose.'), text: q('Mất mùi do cảm thường **tự hết**. **Kéo dài hơn hai tuần** thì nên đi khám.', 'Smell lost to a cold usually **comes back**. If it **lasts over two weeks**, see a doctor.') }
          ] },
          { type: 'callout', kind: 'model', text: q('“Năm vị” là cách chia đang dùng. Các nhà khoa học còn bàn xem chất béo có phải là vị thứ sáu không.', '“Five tastes” is the current count. Scientists still debate whether fat is a sixth.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cái này do lưỡi, do mũi, hay do dây báo nóng lạnh?', 'Ask: is this from the tongue, the nose, or the heat and cold nerves?') },
        keyPoints: [
          { svg: figFive, alt: q('Năm vị.', 'Five tastes.'), text: q('Lưỡi chỉ nhận năm vị, vùng nào cũng nhận được.', 'The tongue knows five tastes, in every area.') },
          { svg: figNose, alt: q('Mùi lên mũi.', 'Scent reaching the nose.'), text: q('Biết đang ăn món gì phần lớn là nhờ mũi.', 'Knowing the food is mostly the nose’s work.') },
          { svg: figHot, alt: q('Trái ớt.', 'A chilli.'), text: q('Cay là báo nóng và đau, không phải một vị.', 'Spicy is a heat and pain alarm, not a taste.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết thụ thể nhận kích thích rồi dây thần kinh báo lên não. Bài này xem điều ấy diễn ra trên lưỡi và trong mũi.', 'You know receptors catch a stimulus and nerves tell the brain. This lesson watches that happen on the tongue and in the nose.') }
        ]
      },
      practice: {
        questions: [
          mc('b11vg-p1', 'find-error',
            q('Ông bị nghẹt mũi, chê tô canh nhạt nhẽo rồi rót thêm nước mắm. Cả nhà nếm thấy vừa miệng. Ông nhầm ở đâu?', 'Grandpa has a blocked nose, calls the soup dull and pours in more fish sauce. To everyone else it tasted right. Where is the slip?'),
            [
              [q('Ông phải nêm bằng đường, vì khi nghẹt mũi thì lưỡi chỉ còn nhận vị ngọt', 'He should add sugar, since a blocked nose leaves the tongue just sweetness'), q('Nghẹt mũi có làm hỏng lưỡi không?', 'Does a blocked nose harm the tongue?')],
              [q('Không nhầm, ai thấy nhạt thì cứ nêm thêm', 'No slip: if it seems dull, add more'), q('Ăn mặn nhiều thì huyết áp ông ra sao?', 'What does much salt do to his blood pressure?')],
              [q('Ông nên ăn canh nguội hẳn', 'He should eat it quite cold'), q('Canh nguội thì mùi bay lên nhiều hơn hay ít hơn?', 'Does cold soup give off more scent, or less?')],
              [q('Canh đủ mặn rồi, ông chỉ đang thiếu mùi thơm', 'It is salty enough; what he lacks is the aroma'), q('Mũi nghẹt thì hơi thơm không lên tới nơi.', 'With a blocked nose the scent cannot get there.'), true]
            ],
            q('Lúc cảm, thêm gừng, chanh, hành cho dậy vị thì hơn là thêm mặn. Hết nghẹt mũi, món ăn lại ngon như cũ.', 'With a cold, lift the dish with ginger, lime or onion, not salt. Once the nose clears, food tastes good again.'),
            { svg: figP1, alt: q('Tô canh bốc hơi.', 'A steaming bowl of soup.') }),
          mc('b11vg-p2', 'what-if',
            q('Mèo đã mất gene làm ra thụ thể vị ngọt. Nếu nó liếm phải một viên kẹo đường thì sao?', 'Cats have lost the gene for the sweet receptor. What if a cat licks a plain sugar sweet?'),
            [
              [q('Nó thấy ngọt gấp đôi', 'It tastes twice as sweet'), q('Không có thụ thể thì tín hiệu bắt đầu từ đâu?', 'With no receptor, where would a signal start?')],
              [q('Nó thấy viên kẹo mặn', 'The sweet tastes salty'), q('Đường có chạm được vào thụ thể mặn không?', 'Would sugar fit a salt receptor?')],
              [q('Nó không nhận ra vị ngọt nào', 'It notices no sweetness at all'), q('Thiếu thụ thể thì não không được báo.', 'No receptor, so no message to the brain.'), true],
              [q('Nó vẫn thấy ngọt như người, vì đường ở đâu thì cũng là đường', 'It finds it as sweet as we do, since sugar is sugar wherever it is'), q('Vị nằm trong viên kẹo hay trong não?', 'Is the taste in the sweet or in the brain?')]
            ],
            q('Mèo ăn thịt nên mất vị ấy cũng không thiệt. Đừng cho mèo ăn kẹo, nhất là sô-cô-la: nó độc với mèo.', 'Cats live on meat, so the loss did no harm. Do not give cats sweets, above all chocolate: it is poisonous to them.'),
            { svg: figP2, alt: q('Con mèo.', 'A cat.') }),
          mc('b11vg-p3', 'explain',
            q('Ngậm xong viên kẹo bạc hà, con uống nước để trong phòng mà thấy lạnh buốt. Nước không hề lạnh hơn. Vì sao?', 'After a mint sweet, water left in the room feels icy, yet it is no colder than before. Why?'),
            [
              [q('Bạc hà hút hết nhiệt trong nước nên nước lạnh đi thật', 'Mint soaks up all the heat in the water, so the water really turns colder'), q('Cắm nhiệt kế vào ly thì số có đổi không?', 'Would a thermometer in the glass change?')],
              [q('Chất the làm cảm biến lạnh trong miệng dễ bật hơn', 'The minty stuff makes the mouth’s cold sensors easier to set off'), q('Cảm biến đã gần bật sẵn, gặp nước mát là báo ngay.', 'They are primed, so cool water sets them off.'), true],
              [q('Răng con bị ê', 'Your teeth are sore'), q('Không ngậm kẹo thì uống nước ấy có buốt không?', 'Is that water icy without the sweet?')],
              [q('Kẹo làm lưỡi tê hẳn', 'The sweet numbs the tongue'), q('Lưỡi đã tê thì có thấy lạnh được không?', 'Could a numb tongue feel cold?')]
            ],
            q('Dầu gió cũng vậy: thấy mát chứ da không lạnh đi. Đừng bôi dầu bạc hà cho em bé dưới hai tuổi, dễ làm bé khó thở.', 'Balm oils do the same: they feel cool but do not chill the skin. Never put mint oil on children under two; it can trouble their breathing.'),
            { svg: figP3, alt: q('Lá bạc hà.', 'A mint leaf.') }),
          {
            id: 'b11vg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nước ngọt có 11 g đường trong mỗi 100 mL. Một lon có 320 mL. Mỗi muỗng nhỏ chứa 4 g đường. Một lon bằng bao nhiêu muỗng đường?', 'A soft drink has 11 g of sugar per 100 mL. A can holds 320 mL. A small spoon holds 4 g of sugar. How many spoons of sugar are in one can?'),
            figure: { svg: figP4, alt: q('Lon nước ngọt.', 'A can of soft drink.') },
            answer: 8.8, tolerance: 0, unit: q('muỗng', 'spoons'),
            commonErrors: [
              { value: 35.2, feedback: q('Đó là số gam đường. Đổi ra muỗng thì làm gì nữa?', 'That is the grams of sugar. How do you turn it into spoons?') },
              { value: 2.8, feedback: q('Con mới tính cho 100 mL. Cả lon có mấy lần 100 mL?', 'That is for 100 mL. How many lots of 100 mL are in the can?') }
            ],
            wrongFeedback: q('Tìm số gam đường trong cả lon trước.', 'First find the grams of sugar in the whole can.'),
            hint: q('320 : 100 × 11 = 35,2 g.', '320 ÷ 100 × 11 = 35.2 g.'),
            explain: q('35,2 : 4 = 8,8 muỗng. Uống lạnh thì thấy đỡ ngọt nên dễ uống nhiều. Để ấm mà nếm, con sẽ thấy ngọt gắt.', '35.2 ÷ 4 = 8.8 spoons. Chilled, it seems less sweet, so it is easy to drink a lot. Taste it warm and it is cloying.')
          },
          {
            id: 'b11vg-p5', type: 'order', kind: 'predict',
            prompt: q('Con cắn một miếng xoài. Tín hiệu vị đi thế nào? Xếp thứ tự.', 'You bite a piece of mango. How does the taste signal travel? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nước bọt hoà tan đường và acid trong xoài', 'Saliva dissolves the sugar and acid in the mango') },
              { text: q('Chất đã tan gắn vào tế bào trong nụ vị', 'The dissolved stuff attaches to cells in the taste buds') },
              { text: q('Sợi thần kinh mang tín hiệu lên não', 'Nerve fibres take the signal up to the brain') },
              { text: q('Não nhận ra vừa ngọt vừa chua', 'The brain recognises sweet and sour together') }
            ],
            wrongFeedback: q('Chất khô thì lưỡi chưa nếm được. Phải tan trước đã.', 'The tongue cannot taste dry stuff. It must dissolve first.'),
            hint: q('Tan, gắn, truyền, nhận ra.', 'Dissolve, attach, send, recognise.'),
            explain: q('Lau khô lưỡi rồi đặt vài hạt đường lên, con sẽ thấy chưa ngọt ngay.', 'Dry your tongue and place a few grains of sugar on it: the sweetness is late to come.')
          },
          mc('b11vg-p6', 'compute',
            q('Một nụ vị có chừng 80 tế bào. Cứ 10 ngày thì thay hết một lượt. Trung bình mỗi ngày thay mấy tế bào?', 'A taste bud has about 80 cells. Every 10 days they are all replaced. On average how many are replaced each day?'),
            [
              [q('8 tế bào', '8 cells'), q('80 : 10 = 8.', '80 ÷ 10 = 8.'), true],
              [q('800 tế bào', '800 cells'), q('Con nhân. Mỗi ngày thay nhiều hơn cả nụ sao?', 'You multiplied. More than the whole bud each day?')],
              [q('70 tế bào', '70 cells'), q('Con trừ. Chia đều cho mười ngày thì dùng phép gì?', 'You subtracted. What shares things over ten days?')],
              [q('90 tế bào', '90 cells'), q('Con cộng. Tế bào với ngày cộng được không?', 'You added. Can cells and days be added?')]
            ],
            q('Vì vậy lỡ phỏng lưỡi vì súp nóng thì chừng một, hai tuần là nếm lại bình thường.', 'So a tongue burnt by hot soup usually tastes properly again in a week or two.'),
            { svg: figP6, alt: q('Một nụ vị phóng to.', 'A taste bud, enlarged.') })
        ]
      },
      apply: {
        intro: q('Bếp gas của bà, bài hát chỉ có tiếng trống, và em sợ khổ qua.', 'Grandma’s gas stove, a song of drums alone, and a brother who fears bitter melon.'),
        questions: [
          mc('b11vg-a1', 'real-world',
            q('Bà con mất khứu giác, nấu ăn bằng bếp gas và hay ở nhà một mình. Nhà mình nên làm gì?', 'Your grandmother has lost her sense of smell, cooks on gas and is often home alone. What should the family do?'),
            [
              [q('Gắn máy báo gas, ghi ngày mở lên hộp đồ ăn, đưa bà đi khám', 'Fit a gas alarm, write opening dates on food, take her to a doctor'), q('Không ngửi được thì phải có thứ khác báo thay.', 'If she cannot smell, something else must warn her.'), true],
              [q('Dặn bà nếm thử từng món, thấy vị lạ thì mới bỏ, khỏi phải tốn tiền mua máy', 'Tell her to taste each dish and throw out what is odd, saving the cost of an alarm'), q('Đồ ôi có khi nào nếm chưa ra mà đã hại không?', 'Can spoiled food harm before it tastes odd?')],
              [q('Không cần làm gì, già ai cũng vậy', 'Nothing; it happens to all old people'), q('Gas rò thì bà biết bằng cách nào?', 'How would she know of a leak?')],
              [q('Xịt nước hoa trong bếp', 'Spray perfume in the kitchen'), q('Mùi thơm có báo được gas rò không?', 'Would perfume reveal a leak?')]
            ],
            q('Nghi gas rò: khoá bình, mở cửa, đừng bật tắt điện, ra ngoài rồi gọi 114. Mất mùi quá hai tuần, hoặc mất đột ngột, thì đi khám.', 'If you suspect a leak: shut the valve, open doors, touch no switches, go out and call 114. See a doctor if smell is lost suddenly or for over two weeks.'),
            { svg: figA1, alt: q('Bếp gas.', 'A gas stove.') }),
          mc('b11vg-a2', 'connect',
            q('Tắt hết, chỉ để tiếng trống, con biết nhịp mà chưa biết bài gì. Thêm tiếng hát, con nhận ra ngay. Giống điều gì trong bài?', 'With just the drums on, you know the beat but not the song. Add the singing and you know it at once. What in the lesson is this like?'),
            [
              [q('Tế bào vị được thay mới', 'Taste cells being replaced'), q('Ở đây có thứ gì cũ bị thay không?', 'Is anything old replaced here?')],
              [q('Ớt làm miệng thấy nóng', 'Chilli making the mouth feel hot'), q('Tiếng hát có đánh lừa con không?', 'Does the singing trick you?')],
              [q('Nước bọt làm tan đường', 'Saliva dissolving sugar'), q('Đó là một bước nhỏ. Ở đây là hai nguồn gộp lại.', 'That is one small step. Here two sources join.')],
              [q('Lưỡi cho vài vị, thêm mũi mới biết món gì', 'The tongue gives a few tastes; add the nose and you know the dish'), q('Trống là lưỡi, tiếng hát là mũi.', 'The drums are the tongue, the singing the nose.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nghe nhạc thì con tách được trống với tiếng hát. Còn khi ăn, con cứ tưởng tất cả đến từ lưỡi.', 'The picture breaks at one point: in music you can tell drums from voice. When eating, you think it all comes from the tongue.'),
            { svg: figA2, alt: q('Nốt nhạc.', 'A musical note.') }),
          {
            id: 'b11vg-a3', type: 'open', kind: 'explain',
            prompt: q('Em con năm tuổi, cứ thấy khổ qua là khóc, nhất định không ăn. Con giúp em và mẹ thế nào?', 'Your five-year-old brother cries at the sight of bitter melon and will not eat it. How do you help him and Mum?'),
            figure: { svg: figA3, alt: q('Lá rau xanh.', 'A green leaf.') },
            points: [
              q('Không ép, không chê em nhõng nhẽo.', 'Do not force him or call him fussy.'),
              q('Nói lí do: trẻ nhỏ thấy đắng rõ hơn.', 'Give the reason: small children taste bitter more.'),
              q('Đổi rau khác, cho thử lại từng chút.', 'Offer other greens; retry in tiny bites.')
            ],
            model: q('Mẹ ơi, đừng ép em. Con nít nếm vị đắng rõ hơn người lớn, vì cơ thể sợ đồ độc. Bữa nay mình cho em ăn bí với cải ngọt nha. Khổ qua thì mỗi lần em thử một miếng nhỏ xíu, không thích thì thôi. Nhiều lần rồi em quen dần.', 'Mum, let us not force him. Small children taste bitter more strongly than adults, because the body fears poison. Today he can have squash and sweet greens. With bitter melon, one tiny bite each time, and no matter if he dislikes it. After many tries he may get used to it.'),
            explain: q('Trẻ có khi phải thử cả chục lần mới chịu một món. Em chê gần hết các món hay sụt cân thì nên hỏi bác sĩ.', 'A child may need ten tries or more to accept a food. If he refuses nearly all foods or loses weight, ask a doctor.')
          }
        ],
        mission: q('Pha nước đường, nước chanh, nước muối thật loãng, nhờ người nhà bịt mắt nếm. Rồi cho nếm nước ép táo và nước ép nho, lần đầu bịt mũi, lần sau không. Lần nào đoán đúng nhiều hơn?', 'Make very weak sugar, lemon and salt water and let a blindfolded relative taste them. Then try apple and grape juice, first with nose pinched, then without. When are more guesses right?')
      },
      review: {
        cards: [
          { id: 'b11vg-r1', front: q('Lưỡi nhận mấy vị cơ bản?', 'How many basic tastes are there?'), back: q('Năm: ngọt, chua, mặn, đắng, umami.', 'Five: sweet, sour, salty, bitter, umami.') },
          { id: 'b11vg-r2', front: q('Bản đồ chia vùng trên lưỡi có đúng không?', 'Is the tongue map true?'), back: q('Không. Chỗ nào có nụ vị cũng nhận đủ các vị.', 'No. Wherever there are buds, all tastes are caught.') },
          { id: 'b11vg-r3', front: q('Vì sao nghẹt mũi thì ăn không ngon?', 'Why is food dull with a blocked nose?'), back: q('Hơi thơm không lên tới mũi được.', 'The scent cannot reach the nose.') },
          { id: 'b11vg-r4', front: q('Cay có phải là vị không?', 'Is spicy a taste?'), back: q('Không, đó là thụ thể báo nóng và đau.', 'No, it is the heat and pain receptor.') },
          { id: 'b11vg-r5', front: q('Mất mùi lâu thì làm gì?', 'What if smell stays lost?'), back: q('Quá hai tuần thì đi khám, nhà gắn máy báo gas.', 'After two weeks see a doctor; fit a gas alarm.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
