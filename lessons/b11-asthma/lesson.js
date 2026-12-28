/* Lesson: b11-asthma — Hen suyễn (Sinh học 11, hô hấp). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-asthma/airway'].model, D = M.draw;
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
  function ball(x, y, r, c, k) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (k || 3) + '"/>'; }
  function person(x, c) { return ball(x, 44, 9, '#fed7aa') + rect(x - 11, 56, 22, 38, c || '#93c5fd', 7); }
  function lungs(x) { return path('M' + x + ',34 V54', INK, 6) + '<path d="M' + (x - 5) + ',50 Q' + (x - 28) + ',50 ' + (x - 28) + ',92 Q' + (x - 14) + ',96 ' + (x - 5) + ',86 Z M' + (x + 5) + ',50 Q' + (x + 28) + ',50 ' + (x + 28) + ',92 Q' + (x + 14) + ',96 ' + (x + 5) + ',86 Z" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>'; }
  function spray(x) { return rect(x - 8, 34, 16, 26, '#94a3b8', 3) + '<path d="M' + (x - 12) + ',54 H' + (x + 12) + ' V78 H' + (x + 26) + ' V94 H' + (x - 12) + ' Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(person(72) + path('M94,40 Q104,34 114,40 M94,50 Q104,44 114,50', GY, 4) + sep(134) + big(266, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figMuscle = centred(ball(82, 64, 27, '#fda4af', 8) + ball(82, 64, 13, '#fff'), 118);
  var figSwell = centred(ball(82, 64, 27, '#fb7185') + ball(82, 64, 8, '#fff'), 118);
  var figMucus = centred(ball(82, 64, 27, '#fda4af') + ball(82, 64, 15, '#fff') + '<path d="M69,66 Q76,58 82,66 Q90,72 95,64 Q94,77 82,77 Q71,77 69,66 Z" fill="#fde047"/>', 118);

  /* learning part 2 */
  var figTouchy = centred(lungs(84) + path('M122,40 L132,30 M126,52 H140', RD, 4), 102);
  var figTrigger = centred(rect(58, 48, 44, 32, '#e2e8f0', 12) + sep(118) + path('M150,94 V66 M150,58 Q140,50 150,42 Q160,36 150,30', GY, 4), 93);
  var figFamily = centred(person(66, '#fca5a5') + person(98, '#93c5fd') + person(130, '#86efac'), 102);

  /* learning part 3 */
  var figRelief = centred(spray(74) + sep(116) + ball(146, 64, 19, '#fda4af') + ball(146, 64, 11, '#fff'), 87);
  var figSteps = centred(person(70, '#93c5fd') + rect(56, 88, 30, 8, '#a16207', 2) + sep(98) + spray(126), 96);

  /* questions */
  var figC1 = card(lungs(84) + sep(126) + big(262, 84, '?', RED, 54), 126);
  var figC2 = card(rect(56, 38, 54, 52, '#fff', 4) + rect(56, 38, 54, 12, '#ef4444', 4) + path('M66,64 L70,68 L78,59 M88,64 L92,68 L100,59 M66,80 L70,84 L78,75', GN, 3) + sep(126) + big(262, 84, '?', RED, 54), 126);
  var figP1 = card(spray(74) + sep(116) + big(256, 84, '?', RED, 54), 126);
  var figP2 = card(ball(80, 64, 24, '#fed7aa') + ball(72, 56, 2, INK) + ball(88, 56, 2, INK) + rect(74, 68, 12, 8, '#7f1d1d', 3) + sep(122) + big(260, 84, '?', RED, 54), 126);
  var figP3 = card(ball(76, 64, 16, '#fff') + path('M66,64 H86', INK, 3) + sep(108) + big(254, 84, '?', RED, 54), 126);
  var figP4 = card(rect(56, 54, 66, 20, '#e2e8f0', 6) + path('M66,60 V68 M78,60 V68 M90,60 V68 M102,60 V68', INK, 3) + sep(138) + big(268, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(spray(74) + sep(116) + big(256, 84, '?', RED, 54), 126);
  var figA1 = card(person(72, '#86efac') + rect(98, 68, 26, 26, '#a78bfa', 5) + sep(140) + big(270, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M56,92 V62 Q56,36 90,36 Q124,36 124,62 V92 Z" fill="#475569" stroke="' + INK + '" stroke-width="3"/>' + rect(66, 76, 20, 12, '#93c5fd', 3) + rect(94, 76, 20, 12, '#f87171', 3) + sep(142) + big(270, 84, '?', RED, 54), 126);
  var figA3 = card(person(72, '#fcd34d') + sep(98) + big(248, 84, '?', RED, 54), 126);
  var figSummary = centred(lungs(84) + sep(126) + spray(156), 81);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-asthma',
    version: 1,
    minutes: 45,
    summary: q('Lên cơn hen là lúc ống thở siết lại, sưng lên và đọng đàm. Thuốc cắt cơn mở ống ra, thuốc ngừa làm dịu chỗ sưng.', 'In an asthma attack the airways tighten, swell and fill with mucus. Rescue spray opens them; the preventer calms the swelling.'),
    terms: [q('hen suyễn', 'asthma'), q('cơn hen', 'asthma attack'), q('thuốc cắt cơn', 'reliever'), q('thuốc ngừa', 'preventer')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'BV Hoan My Saigon', verified: '2026-12-27', title: q('Hen phế quản ở trẻ em', 'Asthma in children (Vietnamese)'), url: 'https://www.youtube.com/watch?v=_rjBtRimBAA' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Hen suyễn xảy ra thế nào? (tiếng Anh)', 'How does asthma work?'), url: 'https://www.youtube.com/watch?v=PzfLDi-sL3w' }
    ],
    steps: {
      hook: {
        scenario: q('Nửa đêm, bạn cùng phòng ngồi bật dậy, ngực rít như có ai huýt sáo. Bạn hít vào còn được, mà thở ra thì dài và rất cực.', 'At midnight your roommate sits up, chest whistling as if there were a flute inside. Breathing in is just possible; breathing out is long and hard.'),
        prompt: q('Vì sao thở ra lại khó hơn hít vào?', 'Why is breathing out harder than breathing in?'),
        figure: { svg: figHook, alt: q('Một bạn thở ra rất khó.', 'Someone struggling to breathe out.') },
        options: [
          { text: q('Vì khí thở ra nặng hơn khí hít vào', 'Because the air going out is heavier') },
          { text: q('Vì ban đêm phổi ngủ nên yếu đi', 'Because lungs sleep at night and weaken') },
          { text: q('Vì lúc thở ra, ống dẫn khí đã hẹp lại bị ép hẹp thêm', 'Because breathing out squeezes tubes that are already narrow') }
        ],
        answer: 2,
        reveal: q('Hít vào thì ngực nở, kéo các ống dẫn khí rộng ra một chút. Thở ra thì ngực ép lại, ống cũng bị ép theo. Ở người đang lên cơn, ống vốn đã hẹp nên khí phải rít qua khe nhỏ, phát ra tiếng khò khè. Khí ra không kịp nên kẹt lại bên trong.', 'Breathing in widens the chest and pulls the tubes slightly open. Breathing out presses the chest and the tubes with it. In an attack they are already narrow, so air whistles through a slit: the wheeze. It cannot leave fast enough and gets stuck.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-asthma/airway',
        tasks: [
          { id: 'b11hs-t1', auto: true, text: q('Mở Ống thở rộng hay hẹp. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Wider or narrower. Get 4 cases right on the first guess.') },
          { id: 'b11hs-t2', auto: true, text: q('Mở Cần làm gì đây. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is needed. Get 4 cases right on the first guess.') },
          { id: 'b11hs-t3', auto: false, text: q('Thổi hơi qua ống hút to, rồi qua ống hút nhỏ, mỗi lần một hơi thôi. So xem cái nào lâu hết hơi hơn. Kể rồi đánh dấu.', 'Blow one breath through a wide straw, then one through a thin straw. Which takes longer to empty your lungs? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ba chuyện cùng xảy ra trong ống thở', 'Three things happen in the airways'), items: [
              { svg: figMuscle, alt: q('Vòng cơ dày bao quanh lối khí nhỏ.', 'A thick ring of muscle round a small opening.'), text: q('Quanh ống thở có **lớp cơ**. Lên cơn thì cơ **siết lại**, như nắm tay bóp ống hút.', 'Airways are wrapped in **muscle**. In an attack it **tightens**, like a fist round a straw.') },
              { svg: figSwell, alt: q('Thành ống dày lên, lối khí còn rất nhỏ.', 'A thick wall, a very small opening.'), text: q('Lớp lót bên trong **sưng dày lên**, lấn vào lối đi của khí.', 'The lining inside **swells** and pushes into the path of the air.') },
              { svg: figMucus, alt: q('Chất nhầy vàng đọng trong ống.', 'Yellow mucus lying in the tube.'), text: q('Ống tiết thêm **chất nhầy đặc**. Đàm đọng lại, nên người bệnh **ho hoài**, hay ho về đêm.', 'The tube makes extra **thick mucus**. It collects, so the person **keeps coughing**, often at night.') }
          ] },
          { type: 'check', question: mc('b11hs-c1', 'predict',
            q('Đang lên cơn, bạn ấy cố hít thật sâu mà vào thêm được rất ít khí. Vì sao?', 'In an attack your friend tries a deep breath, yet very little more goes in. Why?'),
            [
              [q('Vì phổi bị teo nhỏ lại ngay lúc đó', 'Because the lungs shrink right then'), q('Lồng ngực lúc lên cơn xẹp xuống hay căng phồng?', 'In an attack, is the chest sunken or puffed up?')],
              [q('Vì khí cũ còn kẹt bên trong, ngực đã căng sẵn', 'Because old air is stuck inside and the chest is already full'), q('Phải cho khí cũ ra được thì khí mới mới vào.', 'Old air must get out before new air can come in.'), true],
              [q('Vì không khí quanh bạn ấy đã bị hút hết oxygen rồi', 'Because the air around your friend has been drained of all its oxygen by then'), q('Người đứng cạnh có thấy khó thở không?', 'Is the person standing next to them short of breath?')],
              [q('Vì mũi bị nghẹt', 'Because of a blocked nose'), q('Thở bằng miệng thì có hết cơn không?', 'Does breathing through the mouth end the attack?')]
            ],
            q('Vì vậy bác sĩ chỉ cách thở ra chậm qua môi chúm, như thổi nguội bát cháo. Cách này đỡ mệt, còn thuốc vẫn phải dùng.', 'So doctors teach a slow breath out through pursed lips, like cooling soup. It eases the strain, but medicine is still needed.'),
            { svg: figC1, alt: q('Hai lá phổi.', 'A pair of lungs.') }) },
          { type: 'chain', title: q('Vì sao chỉ một số người bị?', 'Why just some people?'), items: [
              { svg: figTouchy, alt: q('Hai lá phổi có vạch đỏ báo động.', 'Lungs with red alarm marks.'), text: q('Ống thở của họ **rất nhạy**. Thứ người khác hít vào không sao thì nó đã **phản ứng**.', 'Their airways are **very touchy**. They **react** to things others breathe with no trouble.') },
              { svg: figTrigger, alt: q('Cái gối và cây nhang có khói.', 'A pillow and smoking incense.'), text: q('Thứ gây cơn hay gặp: **mạt bụi, khói, cảm cúm**, khí lạnh, lông thú, phấn hoa. Mỗi người mỗi khác.', 'Common triggers: **dust mites, smoke, colds**, chilly air, fur, pollen. Each person has their own.') },
              { svg: figFamily, alt: q('Ba người trong một nhà.', 'Three people in a family.'), text: q('Hen hay gặp **trong cùng gia đình**, và **không lây**. Rất nhiều trẻ em có hen.', 'Asthma often **runs in families** and is **not catching**. Very many children have it.') }
          ] },
          { type: 'check', question: mc('b11hs-c2', 'explain',
            q('Cả tháng bạn ấy khoẻ re. Bác sĩ vẫn dặn hít thuốc ngừa mỗi ngày. Vì sao?', 'Your friend has felt well all month. The doctor still says: breathe in the preventer daily. Why?'),
            [
              [q('Vì hít thuốc cho quen, đến lúc lên cơn khỏi bỡ ngỡ', 'To get used to it, so an attack is no surprise'), q('Tập cho quen thì có cần thuốc thật không?', 'Would practice need real medicine?')],
              [q('Vì ngừng một ngày là lên cơn ngay', 'Because skipping one day brings an attack at once'), q('Quên một hôm thì chuyện gì thường xảy ra?', 'What mostly happens after one missed day?')],
              [q('Vì lớp lót bên trong vẫn sưng âm ỉ, gặp khói bụi là bùng lên', 'Because the lining is still quietly swollen and flares up when smoke or dust comes'), q('Thuốc ngừa làm dịu chỗ sưng ấy, từ từ từng ngày.', 'The preventer calms that swelling, day by day.'), true],
              [q('Vì thuốc ngừa giúp phổi to ra', 'Because the preventer makes lungs grow bigger'), q('Hen là do phổi nhỏ hay do ống dẫn khí?', 'Is asthma about small lungs or about the tubes?')]
            ],
            q('Hít xong thì súc miệng rồi nhổ ra, để khỏi bị nấm miệng. Muốn giảm hay ngừng thuốc thì bàn với bác sĩ trước.', 'Afterwards rinse the mouth and spit, to avoid thrush. Talk to the doctor before cutting down or stopping.'),
            { svg: figC2, alt: q('Tờ lịch có nhiều dấu đúng.', 'A calendar full of ticks.') }) },
          { type: 'chain', title: q('Thuốc đi thẳng vào ống thở', 'Medicine straight to the airways'), items: [
              { svg: figRelief, alt: q('Bình xịt xanh và ống thở rộng ra.', 'A blue spray and an open airway.'), text: q('**Thuốc cắt cơn** làm **cơ giãn ra** sau vài phút. Bình này phải **luôn mang theo người**.', 'The **rescue spray** **relaxes the muscle** within minutes. It must **always be carried**.') },
              { svg: figSteps, alt: q('Người ngồi thẳng và bình xịt.', 'A person sitting upright and a spray.'), text: q('Lên cơn: **ngồi thẳng**, xịt thuốc qua **bầu đệm**, giữ bình tĩnh. Không đỡ thì **gọi 115**.', 'In an attack: **sit upright**, spray through a **spacer**, stay calm. If it does not ease, **call 115**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta vẽ một ống thở. Thật ra phổi có hàng nghìn nhánh, và mỗi người có hen lại hẹp ở chỗ khác nhau.', 'We drew one airway. Lungs really have thousands of branches, and each person narrows in different places.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cần mở ống ngay, hay cần làm dịu chỗ sưng?', 'Ask: open the tubes now, or calm the swelling?') },
        keyPoints: [
          { svg: figMuscle, alt: q('Cơ siết quanh ống.', 'Muscle tight round the tube.'), text: q('Cơ siết, lớp lót sưng, đàm đọng.', 'Muscle tightens, lining swells, mucus gathers.') },
          { svg: figRelief, alt: q('Bình xịt và ống mở.', 'A spray and an open tube.'), text: q('Cắt cơn thì mở ống, ngừa thì dịu sưng.', 'Relievers open tubes; preventers calm swelling.') },
          { svg: figSteps, alt: q('Ngồi thẳng và xịt.', 'Sit up and spray.'), text: q('Ngồi thẳng, xịt, chưa đỡ thì gọi 115.', 'Sit up, spray, and call 115 if no better.') }
        ],
        links: [
          { lesson: 'b11-breathing', note: q('Con đã biết khí mới phải tới phế nang liên tục. Bài này xem chuyện gì xảy ra khi đường dẫn tới đó bị hẹp.', 'You know fresh air must keep reaching the air sacs. This lesson looks at what happens when the way there narrows.') }
        ]
      },
      practice: {
        questions: [
          mc('b11hs-p1', 'find-error',
            q('Bạn con khoe: “Ngày nào tớ cũng xịt cắt cơn, xịt là hết. Hen của tớ ổn lắm.” Nhầm ở đâu?', 'Your friend boasts: “I use the rescue spray daily and it works each time. My asthma is fine.” Where is the slip?'),
            [
              [q('Thuốc cắt cơn xịt vào thì không bao giờ có tác dụng cả', 'Rescue spray never has any effect on anybody at all'), q('Bạn ấy xịt xong có dễ thở hơn không?', 'Does your friend breathe better afterwards?')],
              [q('Phải nhịn, để cơn tự hết cho phổi khoẻ lên', 'You should hold out and let attacks pass to toughen the lungs'), q('Nhịn thuốc lúc lên cơn thì chuyện gì có thể xảy ra?', 'What could happen if you hold out in an attack?')],
              [q('Chỉ được xịt vào buổi tối', 'You may spray in the evening and at no other time'), q('Cơn hen có chọn giờ không?', 'Do attacks pick their hour?')],
              [q('Cần xịt hằng ngày nghĩa là hen chưa được giữ yên', 'Needing it daily means the asthma is not under control'), q('Thuốc ấy mở ống ra chứ không chữa chỗ sưng.', 'It opens the tubes but does not treat the swelling.'), true]
            ],
            q('Hướng dẫn quốc tế khuyên không chữa hen chỉ bằng thuốc cắt cơn. Phải dùng hơn hai ngày mỗi tuần thì nên đi khám lại.', 'World guidelines advise against treating asthma with rescue spray alone. If it is needed on more than two days a week, go back to the doctor.'),
            { svg: figP1, alt: q('Bình xịt.', 'A spray inhaler.') }),
          mc('b11hs-p2', 'what-if',
            q('Nếu xịt thuốc vào miệng mà quên hít vào cùng lúc thì sao?', 'What if you spray into your mouth but forget to breathe in at that moment?'),
            [
              [q('Thuốc tự bay xuống phổi', 'The medicine flies down to the lungs by itself'), q('Không có luồng khí thì cái gì chở thuốc đi?', 'With no air moving, what carries it?')],
              [q('Tác dụng mạnh gấp đôi', 'It works twice as strongly'), q('Thuốc nằm trên lưỡi thì có tới ống thở không?', 'Does medicine on the tongue reach the airways?')],
              [q('Thuốc dính lại ở lưỡi và họng, tới phổi rất ít', 'It sticks to the tongue and throat, and little reaches the lungs'), q('Vì vậy trẻ em nên xịt qua bầu đệm.', 'That is why children should use a spacer.'), true],
              [q('Không sao, nuốt cũng vậy', 'No matter, swallowing does the same'), q('Nuốt vào thì thuốc đi xuống phổi hay dạ dày?', 'Swallowed, does it go to lungs or stomach?')]
            ],
            q('Bầu đệm là cái ống nhựa rỗng giữ đám sương thuốc lại, để con hít từ từ mà không cần canh đúng lúc.', 'A spacer is a hollow plastic tube that holds the mist, so you can breathe it slowly with no need for perfect timing.'),
            { svg: figP2, alt: q('Khuôn mặt há miệng.', 'A face with an open mouth.') }),
          mc('b11hs-p3', 'explain',
            q('Vì sao thuốc hen thường là loại hít, mà không phải viên uống cho tiện?', 'Why is asthma medicine mostly breathed in, and not a handy pill?'),
            [
              [q('Vì thuốc hen ở dạng viên thì bị dạ dày phá huỷ hết sạch, không còn gì', 'Because in pill form asthma medicine is all destroyed in the stomach, with nothing left to do the job'), q('Có loại thuốc hen dạng viên được bác sĩ kê không?', 'Do doctors ever give asthma pills?')],
              [q('Vì hít thì thuốc tới đúng chỗ, liều nhỏ nên ít tác dụng phụ', 'Because it lands right where it is needed, so a tiny dose will do and side effects are few'), q('Uống thì thuốc phải đi khắp cơ thể rồi mới tới phổi.', 'A pill has to travel the whole body to reach the lungs.'), true],
              [q('Vì thuốc hít có mùi thơm dễ chịu', 'Because the spray has a pleasant smell'), q('Mùi thơm có mở được ống thở không?', 'Can a nice smell open airways?')],
              [q('Vì viên thuốc quá to so với cổ họng trẻ em', 'Because the pill is too large for a child’s throat'), q('Có làm viên nhỏ hay siro được không?', 'Could it be a small pill or a syrup?')]
            ],
            q('Nhiều nhà sợ thuốc ngừa có corticoid. Ở dạng hít, liều tính bằng phần triệu gam. Lo thì hỏi bác sĩ, đừng tự bỏ.', 'Many families fear the steroid in preventers. Breathed in, the dose is in millionths of a gram. If worried, ask the doctor; do not just stop.'),
            { svg: figP3, alt: q('Viên thuốc.', 'A pill.') }),
          {
            id: 'b11hs-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lúc khoẻ, bạn ấy thổi máy đo được 400 lít mỗi phút. Sáng nay còn 260. Còn bao nhiêu phần trăm so với lúc khoẻ?', 'When well, your friend blows 400 litres a minute on the meter. This morning it is 260. What percentage of the usual is that?'),
            figure: { svg: figP4, alt: q('Máy đo sức thổi.', 'A meter that measures how hard you blow.') },
            answer: 65, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 140, feedback: q('Đó là phần bị tụt, tính bằng lít. Đề hỏi phần trăm còn lại.', 'That is the drop in litres. What is left, in percent, is asked.') },
              { value: 35, feedback: q('Đó là phần trăm bị mất. Còn lại bao nhiêu?', 'That is the percentage lost. How much remains?') }
            ],
            wrongFeedback: q('Chia số sáng nay cho số lúc khoẻ.', 'Divide this morning by the usual.'),
            hint: q('260 : 400 rồi nhân 100.', '260 ÷ 400, then times 100.'),
            explain: q('260 : 400 = 0,65, tức là 65%. Số thổi có thể tụt trước khi người ta thấy mệt, nên đo mỗi sáng giúp biết sớm.', '260 ÷ 400 = 0.65, which is 65%. The reading can fall before you feel unwell, so a daily check gives early warning.')
          },
          {
            id: 'b11hs-p5', type: 'order', kind: 'predict',
            prompt: q('Xịt thuốc qua bầu đệm. Xếp các bước theo thứ tự.', 'Using a spray with a spacer. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lắc kĩ bình xịt', 'Shake the spray well') },
              { text: q('Gắn bình vào bầu đệm, ngậm kín đầu kia', 'Fit it to the spacer and seal your lips on the other end') },
              { text: q('Xịt một nhát vào bầu', 'Spray one puff into it') },
              { text: q('Hít thở chậm bốn hơi', 'Take four slow breaths') }
            ],
            wrongFeedback: q('Chưa ngậm kín mà đã xịt thì thuốc bay đi đâu?', 'If you spray before sealing your lips, where does it go?'),
            hint: q('Lắc, gắn, xịt, hít.', 'Shake, fit, spray, breathe.'),
            explain: q('Cần thêm nhát nữa thì làm lại từ đầu, từng nhát một. Xịt liền mấy nhát thì sương thuốc dính vào thành bầu, phí mất.', 'For another puff, go through it again, one at a time. Several at once just coat the wall of the spacer and are wasted.')
          },
          mc('b11hs-p6', 'compute',
            q('Bình thuốc ngừa có 200 nhát. Mỗi sáng hít 2 nhát, mỗi tối hít 2 nhát. Dùng được bao nhiêu ngày?', 'A preventer holds 200 puffs. You take 2 each morning and 2 each evening. How many days does it last?'),
            [
              [q('50 ngày', '50 days'), q('Mỗi ngày 4 nhát, 200 : 4 = 50.', 'That is 4 puffs a day, 200 ÷ 4 = 50.'), true],
              [q('100 ngày', '100 days'), q('Con mới tính một buổi. Mỗi ngày mấy buổi?', 'You counted one session. How many a day?')],
              [q('196 ngày', '196 days'), q('Con lấy trừ. Muốn biết chia được mấy ngày thì sao?', 'You subtracted. How do you share puffs into days?')],
              [q('800 ngày', '800 days'), q('Con nhân lên. Dùng càng nhiều thì được lâu hơn à?', 'You multiplied. Does using more make it last longer?')]
            ],
            q('Bình hết thuốc vẫn có thể phì ra khí, nên nhìn hay nghe không biết được. Ghi ngày bắt đầu lên bình cho chắc.', 'An empty spray can still puff out gas, so you cannot tell by looking or listening. Write the start date on it.'),
            { svg: figP6, alt: q('Bình xịt thuốc.', 'A medicine spray.') })
        ]
      },
      apply: {
        intro: q('Giờ thể dục, hầm chui ngày mưa, và bình xịt giấu dưới cặp.', 'A PE lesson, an underpass in the rain, and a hidden spray.'),
        questions: [
          mc('b11hs-a1', 'real-world',
            q('Giờ thể dục, bạn con ngồi thụp xuống, thở khò khè, nói đứt từng chữ. Bình xịt của bạn ở trong cặp. Con làm gì?', 'In PE your friend sinks down wheezing, getting out one word at a time. The spray is in the school bag. What do you do?'),
            [
              [q('Đỡ bạn ngồi thẳng, lấy bình xịt, gọi thầy cô', 'Help them sit upright, fetch the spray, call a teacher'), q('Ngồi thẳng thì ngực dễ nở hơn nằm.', 'Sitting lets the chest open better than lying.'), true],
              [q('Cho bạn nằm thẳng ra đất rồi kê hai chân lên cao', 'Lay them flat on the ground with their feet raised up high'), q('Nằm ngửa thì thở dễ hơn hay khó hơn?', 'Is it easier or harder to breathe flat on your back?')],
              [q('Bảo bạn chạy tiếp cho quen', 'Tell them to keep running and get used to it'), q('Ống thở đang siết, chạy thêm thì cần khí nhiều hay ít?', 'With tight airways, does running need more air or less?')],
              [q('Đưa bạn ly nước đá', 'Hand them a glass of iced water'), q('Nước đi vào dạ dày hay vào ống thở?', 'Does water go to the stomach or the airways?')]
            ],
            q('Xịt bốn nhát, từng nhát một, mỗi nhát thở bốn hơi. Chờ bốn phút, chưa đỡ thì làm lại và gọi 115. Môi tím hay không nói nổi thì gọi 115 ngay từ đầu.', 'Give four puffs, one at a time, four breaths each. Wait four minutes; if no better, repeat and call 115. With blue lips or no speech, call 115 from the start.'),
            { svg: figA1, alt: q('Một bạn và chiếc cặp.', 'A friend and a school bag.') }),
          mc('b11hs-a2', 'connect',
            q('Mưa lớn, hầm chui ngập một phần, xe trú mưa đậu kín hai bên. Xe cũ chưa thoát ra thì xe mới không vào được. Giống điều gì trong bài?', 'In heavy rain an underpass is partly flooded and vehicles shelter along both sides. Until those inside get out, none can come in. What in the lesson is this like?'),
            [
              [q('Thuốc ngừa dùng mỗi ngày', 'The preventer taken daily'), q('Thuốc ngừa làm đường thông hay làm đường kẹt?', 'Does the preventer clear the way or jam it?')],
              [q('Bầu đệm giữ đám sương thuốc', 'The spacer holding the mist'), q('Bầu đệm có làm ai khó thở không?', 'Does the spacer make breathing hard?')],
              [q('Hen gặp nhiều trong một nhà', 'Asthma running in a family'), q('Chuyện di truyền có giống một chỗ kẹt không?', 'Is inheritance like a jam?')],
              [q('Khí bị nhốt trong phổi lúc lên cơn', 'Air trapped in the lungs in an attack'), q('Lối hẹp thì chỗ khó nhất là đường ra.', 'When the way is narrow, getting out is the hardest part.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hầm chui không tự siết lại. Ống thở có lớp cơ bao quanh nên siết được, và thuốc cũng nhắm vào lớp cơ ấy.', 'The picture breaks at one point: an underpass does not squeeze itself. Airways are wrapped in muscle that can, and that muscle is what the medicine aims at.'),
            { svg: figA2, alt: q('Hầm chui có hai xe.', 'An underpass with two cars.') }),
          {
            id: 'b11hs-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con giấu bình xịt dưới đáy cặp: “Lấy ra tụi nó cười, bảo tớ yếu.” Con nói gì với bạn?', 'Your friend hides the spray at the bottom of the bag: “If I take it out they laugh and call me weak.” What do you say?'),
            figure: { svg: figA3, alt: q('Một bạn học sinh.', 'A student.') },
            points: [
              q('Hen là do ống thở nhạy, không phải do yếu.', 'Asthma is touchy airways, not weakness.'),
              q('Để bình ở chỗ lấy được ngay.', 'Keep the spray where you can grab it.'),
              q('Cho mình và thầy cô biết để giúp.', 'Tell me and a teacher so we can help.')
            ],
            model: q('Ống thở của cậu nhạy hơn người khác thôi, có vận động viên Olympic cũng bị hen mà. Để bình ở ngăn ngoài, lúc cần là lấy được liền. Cậu chỉ tớ chỗ để với cách xịt, rồi mình nói cô biết. Đứa nào cười thì tớ giải thích cho nó hiểu.', 'Your airways are just touchier than most. Some Olympic athletes have asthma. Keep the spray in the outside pocket so it is quick to reach. Show me where it is and how it works, and let us tell our teacher. If they laugh, I will explain it to them.'),
            explain: q('Người có hen được giữ yên vẫn chơi thể thao bình thường. Bơi hay chạy đều được, miễn mang theo thuốc.', 'With asthma under control you can do sport as usual. Swimming and running are both fine, as long as the medicine comes along.')
          }
        ],
        mission: q('Đi một vòng nhà tìm thứ dễ làm người có hen lên cơn: gối cũ, thú bông, khói nhang, bụi trên quạt, tường mốc. Chọn một thứ rồi cùng ba mẹ dọn. Gối và ga nên giặt nước nóng hằng tuần, phần nước nóng để người lớn làm.', 'Walk round the house looking for things that set off asthma: old pillows, stuffed toys, incense smoke, dusty fans, mouldy walls. Pick one and clean it with a parent. Bedding is best washed hot each week; leave the hot water to an adult.')
      },
      review: {
        cards: [
          { id: 'b11hs-r1', front: q('Ba chuyện gì xảy ra lúc lên cơn?', 'Which three things happen in an attack?'), back: q('Cơ siết, lớp lót sưng, đàm đọng.', 'Muscle tightens, lining swells, mucus gathers.') },
          { id: 'b11hs-r2', front: q('Vì sao thở ra khó hơn?', 'Why is breathing out harder?'), back: q('Ngực ép lại làm ống đã hẹp càng hẹp.', 'The chest presses narrow tubes narrower still.') },
          { id: 'b11hs-r3', front: q('Thuốc cắt cơn làm gì?', 'What does a rescue spray do?'), back: q('Giãn cơ quanh ống thở trong vài phút.', 'It relaxes the airway muscle within minutes.') },
          { id: 'b11hs-r4', front: q('Thuốc ngừa làm gì?', 'What does a preventer do?'), back: q('Làm dịu chỗ sưng, dùng đều cả lúc khoẻ.', 'It calms the swelling and is taken even when well.') },
          { id: 'b11hs-r5', front: q('Khi nào gọi 115?', 'When do you call 115?'), back: q('Môi tím, không nói nổi, hoặc xịt mà chưa đỡ.', 'Blue lips, no speech, or no better after the spray.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
