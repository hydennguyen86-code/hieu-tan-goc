/* Lesson: b11-synapse — Thuốc, chất gây nghiện và synapse (Sinh học 11, cảm ứng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-synapse/gap'].model, D = M.draw;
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
  function tooth(x) { return '<path d="M' + (x - 18) + ',44 Q' + (x - 10) + ',34 ' + x + ',42 Q' + (x + 10) + ',34 ' + (x + 18) + ',44 Q' + (x + 20) + ',62 ' + (x + 12) + ',94 Q' + (x + 6) + ',94 ' + x + ',74 Q' + (x - 6) + ',94 ' + (x - 12) + ',94 Q' + (x - 20) + ',62 ' + (x - 18) + ',44 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>'; }
  function gate(x, c) { return rect(x - 26, 32, 52, 14, '#fde68a', 6) + '<path d="M' + (x - 26) + ',96 V80 H' + (x - 9) + ' V88 H' + (x + 9) + ' V80 H' + (x + 26) + ' V96 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(tooth(78) + sep(112) + person(138) + sep(164) + big(280, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figKey = centred(gate(84, '#86efac') + ball(84, 78, 7, '#f97316'), 116);
  var figCopy = centred(gate(84, '#86efac') + rect(77, 71, 14, 14, '#a855f7', 2), 116);
  var figBlock = centred(gate(84, '#cbd5e1') + rect(77, 71, 14, 14, '#475569', 2) + ball(112, 63, 7, '#f97316'), 112);

  /* learning part 2 */
  var figJoy = centred(rect(58, 58, 44, 28, '#fef3c7', 12) + path('M68,50 Q64,42 70,36 M88,50 Q84,42 90,36', GY, 3) + sep(120) + ball(146, 64, 16, '#fff') + '<path d="M146,55 L154,61 L151,71 H141 L138,61 Z" fill="' + INK + '"/>', 90);
  var figFlood = centred(gate(84, '#86efac') + ball(68, 60, 6, '#f97316') + ball(84, 56, 6, '#f97316') + ball(100, 60, 6, '#f97316') + ball(76, 72, 6, '#f97316') + ball(92, 72, 6, '#f97316'), 116);
  var figAdjust = centred(path('M56,94 V44 M78,94 V52 M100,94 V66 M122,94 V80', RD, 12), 111);

  /* learning part 3 */
  var figTeen = centred(person(74, '#a7f3d0') + sep(100) + path('M118,94 H140 V78 H162 V62 H184', BL, 5), 76);
  var figHelp = centred(person(74, '#93c5fd') + person(104, '#fff') + sep(130) + path('M148,66 L160,80 L184,50', GN, 6), 76);

  /* questions */
  var figC1 = card(rect(56, 74, 60, 18, '#93c5fd', 8) + ball(66, 62, 9, '#fed7aa') + sep(134) + big(266, 84, '?', RED, 54), 126);
  var figC2 = card(rect(56, 60, 50, 10, '#fff', 2) + rect(106, 60, 12, 10, '#f97316', 2) + sep(136) + person(162) + sep(188) + big(292, 84, '?', RED, 54), 126);
  var figP1 = card(rect(56, 53, 48, 22, '#fff', 11) + path('M80,53 V75', INK, 3) + sep(122) + big(260, 84, '?', RED, 54), 126);
  var figP2 = card(rect(60, 44, 34, 52, '#a3e635', 6) + rect(68, 34, 18, 10, '#475569', 2) + sep(112) + big(256, 84, '?', RED, 54), 126);
  var figP3 = card(tooth(78) + sep(112) + rect(130, 62, 44, 24, '#fcd34d', 11) + sep(192) + big(296, 84, '?', RED, 54), 126);
  var figP4 = card('<path d="M56,46 H96 L90,92 H62 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/><path d="M60,58 H92 L88,88 H64 Z" fill="#78350f"/>' + sep(116) + big(258, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(62, 40, 34, 54, '#fecaca', 3) + path('M62,56 H96', INK, 3) + sep(114) + big(258, 84, '?', RED, 54), 126);
  var figA1 = card(rect(74, 74, 60, 18, '#fca5a5', 8) + ball(64, 82, 9, '#fed7aa') + sep(152) + person(178) + sep(204) + big(302, 84, '?', RED, 54), 126);
  var figA2 = card(rect(58, 36, 36, 58, '#475569', 4) + ball(76, 74, 12, '#cbd5e1') + ball(76, 50, 6, '#cbd5e1') + sep(112) + person(138) + sep(164) + big(280, 84, '?', RED, 54), 126);
  var figA3 = card(rect(60, 44, 22, 52, '#f9a8d4', 5) + rect(66, 34, 10, 10, '#475569', 2) + sep(102) + big(252, 84, '?', RED, 54), 126);
  var figSummary = centred(gate(84, '#86efac') + ball(84, 78, 7, '#f97316') + sep(126) + person(152), 90);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-synapse',
    version: 1,
    minutes: 45,
    summary: q('Thuốc chữa bệnh và chất gây nghiện đều can thiệp vào tin nhắn của thần kinh. Hiểu chỗ ấy thì hiểu vì sao nghiện khó bỏ.', 'Medicines and addictive drugs both meddle with nerve messages. See where, and you see why addiction is hard to leave.'),
    terms: [q('synapse', 'synapse'), q('thụ thể', 'receptor'), q('dopamine', 'dopamine'), q('nghiện', 'addiction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV4', verified: '2026-12-27', title: q('Kiến thức về ma tuý và điều cần lưu ý', 'What to know about illegal drugs (Vietnamese)'), url: 'https://www.youtube.com/watch?v=zBZm0gXJF2E' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Ma tuý tác động lên não ra sao? (tiếng Anh)', 'How do drugs affect the brain?'), url: 'https://www.youtube.com/watch?v=8qK0hxuXOC8' }
    ],
    steps: {
      hook: {
        scenario: q('Nha sĩ tiêm một mũi vào nướu. Ít phút sau con vẫn tỉnh, vẫn nói chuyện, vậy mà nhổ răng không thấy đau.', 'The dentist gives a small injection in your gum. Minutes later you are wide awake and talking, yet the tooth comes out without pain.'),
        prompt: q('Mũi thuốc đã làm gì?', 'What did the injection do?'),
        figure: { svg: figHook, alt: q('Cái răng và một người.', 'A tooth and a person.') },
        options: [
          { text: q('Làm chỗ nướu ấy cứng như gỗ', 'Made the gum as hard as wood') },
          { text: q('Làm con quên mất cơn đau', 'Made you forget the pain') },
          { text: q('Chặn tin báo đau giữa đường lên não', 'Stopped the pain message on its way to the brain') }
        ],
        answer: 2,
        reveal: q('Răng và nướu vẫn bị kéo thật, nhưng đau chỉ có khi tin nhắn tới được não. Thuốc tê đóng các cổng cho ion đi qua trên dây thần kinh ở chỗ ấy, nên xung không chạy tiếp. Rất nhiều thuốc khác, và cả chất gây nghiện, cũng can thiệp vào đường tin này, thường là ở khe synapse.', 'The tooth and gum really are being pulled, but pain exists just when the message reaches the brain. The drug shuts the gates for ions on the nerve there, so the impulse cannot go on. Many other medicines, and addictive drugs too, meddle with this route, mostly at the synapse.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-synapse/gap',
        tasks: [
          { id: 'b11sy-t1', auto: true, text: q('Mở Chất này làm gì tin nhắn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What it does to the message. Get 4 cases right on the first guess.') },
          { id: 'b11sy-t2', auto: true, text: q('Mở Dùng chất gây nghiện lâu ngày. Đoán đúng ngay lần đầu ở 4 câu.', 'Open After long use of an addictive drug. Get 4 cases right on the first guess.') },
          { id: 'b11sy-t3', auto: false, text: q('Hỏi một người lớn hay uống cà phê: bỏ một ngày thì thấy sao? Có nhức đầu không? Kể rồi đánh dấu.', 'Ask an adult who drinks coffee: what happens if they skip a day? Any headache? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ba cách can thiệp vào khe', 'Three ways to meddle at the gap'), items: [
              { svg: figKey, alt: q('Chấm cam nằm trong hõm.', 'An orange dot sitting in a slot.'), text: q('**Chất truyền tin** khớp vào **thụ thể** như chìa vào ổ. Xong việc nó được **dọn đi** ngay, tin tắt.', 'The **messenger** fits its **receptor** like a key in a lock. Then it is **cleared away** at once and the message ends.') },
              { svg: figCopy, alt: q('Khối tím nằm trong hõm.', 'A purple block in the slot.'), text: q('Có thuốc là **chìa giả mà mở được**. **Morphine** giống endorphin của cơ thể, bật chỗ giảm đau.', 'Some drugs are **copied keys that work**. **Morphine** resembles the body’s own endorphins and switches on pain relief.') },
              { svg: figBlock, alt: q('Khối xám chiếm hõm, chấm cam ở ngoài.', 'A grey block in the slot, the orange dot outside.'), text: q('Có thuốc chỉ **ngồi chiếm chỗ**. Chất truyền tin tới mà không vào được, tin bị **chặn**.', 'Some just **take the seat**. The messenger arrives but cannot get in, and the message is **blocked**.') }
          ] },
          { type: 'check', question: mc('b11sy-c1', 'predict',
            q('Một người quá liều thuốc nhóm morphine, thở rất yếu. Bác sĩ tiêm naloxone: chất này bám cùng thụ thể, chặt hơn, mà không bật. Chuyện gì xảy ra?', 'Someone overdosed on a morphine-type drug and barely breathes. The doctor injects naloxone: it grips the same receptor, tighter, without switching it on. What happens?'),
            [
              [q('Người ấy ngủ sâu hơn nữa, vì có tới hai thứ thuốc cùng lúc', 'They sleep even more deeply, as there are two drugs in them at once'), q('Thứ thuốc sau có bật thụ thể không?', 'Does the second drug switch the receptor on?')],
              [q('Người ấy thở lại được, vì morphine bị đẩy khỏi chỗ bám', 'They breathe again, as the morphine is pushed off its seat'), q('Một chỗ thì chỉ một chất ngồi được.', 'A seat holds one at a time.'), true],
              [q('Không có gì, vì morphine đã vào máu rồi', 'Nothing, since the morphine is already in the blood'), q('Morphine tác động ở trong máu hay ở thụ thể?', 'Does morphine act in the blood or at the receptor?')],
              [q('Cơn đau biến mất hẳn', 'The pain goes away for good'), q('Chỗ giảm đau bị chiếm thì đau nhiều hơn hay ít đi?', 'If the pain-killing seat is taken, more pain or less?')]
            ],
            q('Naloxone hết tác dụng sau chừng một tiếng, có khi trước cả morphine, nên người bệnh có thể ngưng thở lại. Phải ở trong bệnh viện để canh.', 'Naloxone wears off in about an hour, sometimes before the morphine does, so breathing can stop again. The patient has to be watched in hospital.'),
            { svg: figC1, alt: q('Người bệnh đang nằm.', 'A patient lying down.') }) },
          { type: 'chain', title: q('Khi não bị dội quá mạnh', 'When the brain is flooded'), items: [
              { svg: figJoy, alt: q('Bát cơm nóng và quả bóng.', 'A hot bowl and a football.'), text: q('Ăn ngon, chơi vui thì não thả một chút **dopamine**, như lời nhắc: **chuyện này đáng làm lại**.', 'Good food or a good game releases a little **dopamine**, like a note: **this is worth doing again**.') },
              { svg: figFlood, alt: q('Rất nhiều chấm cam ở khe.', 'Many orange dots in the gap.'), text: q('**Nicotine, rượu, ma tuý** làm dopamine **tràn lên** nhiều hơn hoặc lâu hơn hẳn chuyện vui thường ngày.', '**Nicotine, alcohol and illegal drugs** make dopamine **flood** far more, or far longer, than everyday joys.') },
              { svg: figAdjust, alt: q('Bốn cột thấp dần.', 'Four bars getting shorter.'), text: q('Não tự **vặn nhỏ lại** cho đỡ ồn. Từ đó chuyện vui thường ngày **thấy nhạt**, thiếu chất kia thì **khổ sở**.', 'The brain **turns itself down** against the noise. Now everyday joys **feel flat**, and going without is **misery**.') }
          ] },
          { type: 'check', question: mc('b11sy-c2', 'explain',
            q('Chú hút thuốc biết rõ là hại, đã hứa bỏ ba lần mà chưa được. Vì sao khó vậy?', 'An uncle knows smoking harms him. He has promised to quit three times and failed. Why is it so hard?'),
            [
              [q('Vì chú không thương gia đình', 'Because he does not love his family'), q('Người rất thương con có ai nghiện thuốc không?', 'Do some loving parents smoke?')],
              [q('Vì thuốc lá làm chú quên lời hứa', 'Because smoking makes him forget the promise'), q('Chú có nhớ là mình đang cố bỏ không?', 'Does he know he is trying to quit?')],
              [q('Vì não chú đã tự chỉnh theo nicotine, cần thời gian để chỉnh lại', 'Because his brain has set itself around nicotine and needs time to reset'), q('Trong lúc chờ, thuốc cai và người thân giúp rất nhiều.', 'Meanwhile, quit-smoking medicine and family help a lot.'), true],
              [q('Vì chưa ai nói cho chú biết tác hại của thuốc', 'Because nobody has told him what smoking does'), q('Đề nói chú đã biết gì rồi?', 'What does the question say he knows?')]
            ],
            q('Nhiều người phải thử vài lần mới bỏ hẳn được. Lỡ hút lại không phải là thua. Khen mỗi ngày chú nhịn được thì có ích hơn la.', 'Many people need several tries before they stop for good. A slip is not defeat. Praise for each smoke-free day helps more than scolding.'),
            { svg: figC2, alt: q('Điếu thuốc và một người.', 'A cigarette and a person.') }) },
          { type: 'chain', title: q('Vì sao tuổi này phải tránh?', 'Why stay away at this age?'), items: [
              { svg: figTeen, alt: q('Một bạn và bậc thang đang xây.', 'A young person and stairs being built.'), text: q('Phần não lo việc **dừng lại suy nghĩ** còn xây tới khoảng **25 tuổi**. Vì vậy tuổi teen **nghiện nhanh hơn**.', 'The part of the brain for **stopping to think** is being built until about **25**. So teenagers **get hooked faster**.') },
              { svg: figHelp, alt: q('Hai người và dấu đúng.', 'Two people and a tick.'), text: q('**Nghiện là một bệnh**, và có cách chữa. Lỡ vướng thì nói với người lớn tin cậy, hoặc gọi **111**.', '**Addiction is an illness**, and it can be treated. If caught in it, tell an adult you trust, or call **111**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Dopamine không phải “chất gây vui”. Nó giống lời nhắc hơn, và mỗi chất gây nghiện còn tác động nhiều đường khác.', 'Dopamine is not a “joy chemical”. It is more of a reminder, and each drug works along other routes too.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất này bật tin, chặn tin, hay để tin kẹt lại?', 'Ask: does it start, block or trap the message?') },
        keyPoints: [
          { svg: figKey, alt: q('Chất truyền tin trong hõm.', 'The messenger in its slot.'), text: q('Chất truyền tin khớp thụ thể rồi được dọn.', 'The messenger fits its receptor, then is cleared.') },
          { svg: figBlock, alt: q('Khối xám chiếm chỗ.', 'A grey block taking the seat.'), text: q('Thuốc có thể bật tin hoặc chặn tin.', 'A drug can start or block a message.') },
          { svg: figAdjust, alt: q('Các cột thấp dần.', 'Bars getting shorter.'), text: q('Bị dội nhiều, não bớt nhạy: thành nghiện.', 'Flooded often, the brain dulls: addiction.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết xung điện chạy trên sợi và chất truyền tin bơi qua khe. Bài này xem ai có thể chen vào hai chỗ ấy.', 'You know the impulse on the fibre and the messenger across the gap. This lesson asks who can meddle at those two places.') }
        ]
      },
      practice: {
        questions: [
          mc('b11sy-p1', 'find-error',
            q('Một bạn bị bong gân, uống thuốc giảm đau rồi đi đá bóng tiếp: “Hết đau là lành rồi.” Bạn ấy nhầm ở đâu?', 'A classmate with a sprain takes a painkiller and goes on playing football: “No pain means it has healed.” Where is the slip?'),
            [
              [q('Thuốc giảm đau phải uống gấp đôi mới lành', 'Painkillers heal when you take double'), q('Uống quá liều thì gan chịu nổi không?', 'Can the liver cope with an overdose?')],
              [q('Bong gân thì tuyệt đối không được uống bất cứ loại thuốc giảm đau nào', 'With a sprain you must never take a painkiller of any kind at all'), q('Bác sĩ có khi nào cho thuốc giảm đau không?', 'Do doctors ever give painkillers for it?')],
              [q('Đá bóng làm thuốc tan nhanh hơn', 'Football makes the drug wear off sooner'), q('Vấn đề nằm ở thuốc hay ở cổ chân?', 'Is the problem the drug or the ankle?')],
              [q('Thuốc chỉ làm tin báo đau yếu đi, dây chằng vẫn còn tổn thương', 'It just turned down the pain message; the ligament is still hurt'), q('Chuông tắt nhưng cháy chưa dập.', 'The bell is off but the fire is not out.'), true]
            ],
            q('Đau là lời nhắc “đừng dùng chỗ này”. Bong gân thì nghỉ, chườm lạnh, băng ép, kê cao chân. Không đứng nổi thì đi khám.', 'Pain is a note saying “do not use this”. For a sprain: rest, cool it, wrap it, raise it. If you cannot stand on it, see a doctor.'),
            { svg: figP1, alt: q('Viên thuốc.', 'A tablet.') }),
          mc('b11sy-p2', 'what-if',
            q('Một số thuốc trừ sâu làm hỏng enzyme dọn chất truyền tin ở chỗ thần kinh gặp cơ. Nếu ngấm nhiều thì cơ sẽ thế nào?', 'Some insecticides ruin the enzyme that clears the messenger where nerve meets muscle. What do muscles do after a big dose?'),
            [
              [q('Khoẻ hơn, vì có nhiều tin nhắn hơn', 'They get stronger, with more messages'), q('Cơ bị gọi không ngừng thì có được nghỉ không?', 'Does a muscle that is called nonstop ever rest?')],
              [q('Không sao cả, vì chất đó làm ra chỉ để hại sâu bọ', 'Nothing at all, as the stuff was made to harm insects alone'), q('Sâu và người có dùng chung loại chất truyền tin không?', 'Do insects and people share that messenger?')],
              [q('Giật liên tục rồi kiệt sức, có thể ngưng thở', 'They twitch nonstop, then give out, and breathing may stop'), q('Tin cũ không được dọn nên cơ không lúc nào được thả lỏng.', 'The old message is never cleared, so they cannot relax.'), true],
              [q('Dài ra vì bị kéo giãn', 'They grow longer from the stretching'), q('Cơ co lại hay giãn ra khi nhận tin?', 'Does a message make a muscle shorten or stretch?')]
            ],
            q('Ai phun thuốc mà chảy nước dãi, vã mồ hôi, đồng tử nhỏ xíu, giật cơ: ra chỗ thoáng, cởi đồ dính thuốc, rửa da, gọi 115 và mang theo nhãn chai.', 'If someone spraying starts to drool, sweat, twitch or has tiny pupils: move to fresh air, take off soaked clothes, wash the skin, call 115 and bring the label.'),
            { svg: figP2, alt: q('Chai thuốc trừ sâu.', 'A bottle of insecticide.') }),
          mc('b11sy-p3', 'explain',
            q('Nhổ răng xong, nha sĩ dặn đừng ăn gì cho tới khi hết tê. Vì sao?', 'After pulling a tooth, the dentist says not to eat until the numbness is gone. Why?'),
            [
              [q('Vì thức ăn sẽ làm thuốc tê ngấm vào máu nhiều hơn', 'Because food would drive more of the drug into the blood'), q('Thuốc đã tiêm vào nướu thì thức ăn có đẩy nó đi được không?', 'Can food push a drug that was injected in the gum?')],
              [q('Vì mất tin báo đau, con cắn nát má hay bị bỏng mà không hay', 'Because with no pain message you could bite your cheek or get burned unaware'), q('Nhiều bạn nhỏ cắn sưng môi vì chuyện này.', 'Many children bite their lips badly this way.'), true],
              [q('Vì lúc đang tê thì răng còn lại rất dễ gãy', 'Because while numb, your other teeth break easily'), q('Thuốc tê tác động lên răng hay lên dây thần kinh?', 'Does it act on teeth or on nerves?')],
              [q('Vì đang tê thì dạ dày cũng ngừng tiêu hoá thức ăn', 'Because while you are numb the stomach stops working too'), q('Tiêm ở nướu thì chỗ nào tê?', 'Injected in the gum, what goes numb?')]
            ],
            q('Tê kéo dài chừng hai tới bốn tiếng. Thèm quá thì uống nước mát, đừng dùng ống hút, vì sức hút có thể làm bong cục máu đông.', 'Numbness lasts some two to four hours. If you must, sip cool water, but not with a straw: the suction can pull the clot loose.'),
            { svg: figP3, alt: q('Cái răng và ổ bánh.', 'A tooth and a bun.') }),
          {
            id: 'b11sy-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ly cà phê có 160 mg caffeine. Cứ 5 giờ cơ thể dọn đi một nửa lượng còn lại. Sau 15 giờ trong người còn bao nhiêu mg?', 'A coffee holds 160 mg of caffeine. Every 5 hours the body clears half of what is left. How many mg remain after 15 hours?'),
            figure: { svg: figP4, alt: q('Ly cà phê.', 'A cup of coffee.') },
            answer: 20, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 80, feedback: q('Mới qua 5 giờ đầu thôi. Có mấy lần 5 giờ trong 15 giờ?', 'That is just the first 5 hours. How many lots of 5 are in 15?') },
              { value: 40, feedback: q('Còn thiếu một lần chia đôi nữa.', 'One more halving to go.') }
            ],
            wrongFeedback: q('Đếm số lần chia đôi trước.', 'Count the halvings first.'),
            hint: q('15 : 5 = 3 lần.', '15 : 5 = 3 times.'),
            explain: q('15 : 5 = 3 lần chia đôi: 160, 80, 40 rồi 20 mg. Uống lúc xế chiều thì tới giờ ngủ trong người vẫn còn gần phân nửa.', '15 : 5 = 3 halvings: 160, 80, 40, then 20 mg. Drink it in the late afternoon and nearly half is still in you at bedtime.')
          },
          {
            id: 'b11sy-p5', type: 'order', kind: 'predict',
            prompt: q('Nghiện hình thành thế nào? Xếp theo thứ tự.', 'How does addiction build up? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chất ấy làm dopamine tràn lên lần đầu', 'The drug makes dopamine flood for the first time') },
              { text: q('Bị dội nhiều lần, não giảm bớt độ nhạy', 'Flooded again and again, the brain turns itself down') },
              { text: q('Chuyện vui thường ngày bỗng thấy nhạt', 'Everyday joys now feel flat') },
              { text: q('Tìm tới chất ấy chỉ để bớt khổ', 'The drug is now sought just to feel less bad') }
            ],
            wrongFeedback: q('Não chưa bị dội lần nào thì có lí do gì để đổi không?', 'Before any flood, does the brain have a reason to change?'),
            hint: q('Tràn, giảm nhạy, nhạt, tìm.', 'Flood, turning down, flat, seeking.'),
            explain: q('Tới bước cuối, người ta không còn dùng để vui nữa. Vì vậy câu “thích thì mới dùng” không đúng với người đã nghiện.', 'By the last step it is no longer used for fun. So “they do it because they like it” is untrue of someone addicted.')
          },
          mc('b11sy-p6', 'compute',
            q('Anh họ hút mỗi ngày một gói, giá 30 nghìn đồng. Anh bỏ được 90 ngày thì để dành được bao nhiêu?', 'A cousin smoked a pack a day at 30 thousand dong. After quitting for 90 days, how much has been saved?'),
            [
              [q('2,7 triệu đồng', '2.7 million dong'), q('30 × 90 = 2700 nghìn. Đủ một đôi giày đá bóng xịn.', '30 × 90 = 2700 thousand. That buys good football boots.'), true],
              [q('120 nghìn đồng', '120 thousand dong'), q('Con cộng giá tiền với số ngày. Cộng được không?', 'You added a price to a number of days. Is that allowed?')],
              [q('27 triệu đồng', '27 million dong'), q('Một nghìn nghìn là một triệu. Con dư một số không.', 'A thousand thousands make a million. You have a zero too many.')],
              [q('270 nghìn đồng', '270 thousand dong'), q('Chín ngày đã hết từng ấy rồi. Còn những ngày kia?', 'Nine days alone cost that. What about the rest?')]
            ],
            q('Chưa kể tiền khám bệnh. Và mùi vị món ăn thường rõ trở lại chỉ sau ít tuần.', 'And that leaves out doctors’ bills. Food often tastes sharper again within weeks, too.'),
            { svg: figP6, alt: q('Bao thuốc lá.', 'A pack of cigarettes.') })
        ]
      },
      apply: {
        intro: q('Bữa tiệc có người gục, tiếng nhạc nhà bên, và cây thuốc vị dâu.', 'A friend slumped at a party, music next door, a strawberry vape.'),
        questions: [
          mc('b11sy-a1', 'real-world',
            q('Ở bữa tiệc, một bạn dùng thứ gì đó lạ rồi nằm gục, lay không tỉnh, thở chậm và khò khè. Có người nói: “Kệ, ngủ là khỏi, gọi là bị la đó.” Con làm gì?', 'At a party someone took an unknown substance and slumped. They cannot be woken, and breathe slowly with a rattle. Another says: “Leave them, they will sleep it off. Call and we are in trouble.” What do you do?'),
            [
              [q('Gọi 115 và người lớn ngay, đặt bạn nằm nghiêng, ở lại canh', 'Call 115 and an adult at once, roll them on their side, stay and watch'), q('Lay không tỉnh là cấp cứu. Bị la còn hơn mất bạn.', 'Someone who cannot be woken is an emergency. Trouble is better than losing a friend.'), true],
              [q('Để bạn ngủ, sáng mai tính', 'Let them sleep and see in the morning'), q('Thở đang chậm dần thì sáng mai ra sao?', 'If breathing keeps slowing, what about the morning?')],
              [q('Dội nước lạnh cho tỉnh', 'Throw cold water on them'), q('Nước lạnh có đẩy được chất kia khỏi thụ thể không?', 'Can cold water push the drug off its receptors?')],
              [q('Cho uống cà phê đậm', 'Give them strong coffee'), q('Người không tỉnh mà đổ nước vào miệng thì nước đi đâu?', 'Pour a drink into someone unconscious, and where does it go?')]
            ],
            q('Nói thật với nhân viên cấp cứu bạn đã dùng gì, càng rõ càng cứu được nhanh. Nếu bạn ngưng thở thì ép tim theo lời người trực điện thoại.', 'Tell the ambulance crew truthfully what was taken: the clearer you are, the faster they can help. If breathing stops, do chest compressions as the operator tells you.'),
            { svg: figA1, alt: q('Bạn nằm gục và một người ở lại.', 'A friend slumped and a person staying.') }),
          mc('b11sy-a2', 'connect',
            q('Nhà bên mở nhạc ầm cả tháng, con đeo nút tai cho quen. Hôm nhạc tắt, con vẫn đeo nên mẹ gọi nhỏ không nghe. Giống ai trong bài?', 'Next door blasts music for a month, so you wear earplugs. When it stops you still have them in and miss Mum’s soft call. Who in the lesson is that like?'),
            [
              [q('Người vừa được tiêm tê ở nướu', 'Someone just numbed at the dentist'), q('Thuốc tê chặn tin trên dây. Còn đây ai tự bịt tai?', 'That drug blocks the wire. Who plugged the ears here?')],
              [q('Người bị dị ứng, cứ gặp phấn hoa là hắt hơi', 'Someone with an allergy who sneezes at pollen each time'), q('Ở đó cơ thể phản ứng quá mạnh hay quá yếu?', 'Is that reaction too strong or too weak?')],
              [q('Người mới uống ly cà phê đầu tiên', 'Someone who just had a first coffee'), q('Mới lần đầu thì đã kịp đeo nút tai chưa?', 'After one time, are the earplugs in yet?')],
              [q('Người mới cai, ăn món ngon mà thấy nhạt', 'Someone newly off a drug, finding good food bland'), q('Não còn đang vặn nhỏ, tin vui thường ngày chưa lọt vào.', 'The brain is still turned down, so everyday joy does not get in yet.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nút tai thì rút ra trong một giây. Não cần nhiều tuần tới nhiều tháng mới nhạy lại.', 'The picture breaks at one point: earplugs come out in a second. The brain takes weeks to months to regain its sensitivity.'),
            { svg: figA2, alt: q('Cái loa và một người.', 'A loudspeaker and a person.') }),
          {
            id: 'b11sy-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thân đưa con cây thuốc lá điện tử: “Vị dâu, thơm lắm. Một hai hơi không nghiện đâu, muốn bỏ lúc nào chẳng được.” Con nói gì?', 'A close friend hands you a vape: “Strawberry, smells lovely. A puff or two will not hook you, you can stop any time.” What do you say?'),
            figure: { svg: figA3, alt: q('Cây thuốc lá điện tử.', 'A vape.') },
            points: [
              q('Từ chối thẳng và ngắn gọn.', 'Say no, short and clear.'),
              q('Có nicotine, não tuổi teen dễ nghiện.', 'It has nicotine, and teen brains hook easily.'),
              q('Rủ bạn làm chuyện khác, hoặc nói với người lớn.', 'Suggest something else, or tell an adult.')
            ],
            model: q('Thôi, tớ không hút. Thơm vị dâu nhưng bên trong thường có nicotine, mà não tuổi mình dễ nghiện hơn người lớn. Ai nghiện lúc đầu cũng nghĩ bỏ lúc nào cũng được. Đi đá cầu với tớ đi. Nếu cậu lỡ khó bỏ rồi thì mình cùng nói với cô y tế, không ai cười cậu đâu.', 'No thanks, I do not vape. It smells of strawberry but mostly has nicotine, and brains our age hook faster than adults’. All who got hooked thought they could stop any time. Come and play instead. If it is already hard to stop, let us talk to the school nurse together. Nobody will laugh at you.'),
            explain: q('Từ chối một câu ngắn dễ hơn giải thích dài. Bạn thật sự quý con thì sẽ không giận vì chuyện này.', 'One short no is easier than a long speech. A friend who truly cares will not be angry over it.')
          }
        ],
        mission: q('Chọn một thứ con khó rời tay, như điện thoại hay trà sữa. Nghỉ một ngày, ghi lại lúc nào thấy thèm nhất và kéo dài mấy phút. Thèm thường lên rồi tự xuống. Chuyện này nhẹ hơn nghiện ma tuý nhiều, nhưng cho con hiểu vì sao người ta cần được giúp.', 'Pick something you find hard to put down, like your phone or milk tea. Go a day without, and note when you want it most and for how many minutes. The urge mostly rises, then fades. This is far milder than drug addiction, but it shows why people need help.')
      },
      review: {
        cards: [
          { id: 'b11sy-r1', front: q('Thụ thể là gì?', 'What is a receptor?'), back: q('Chỗ trên tế bào mà chất truyền tin bám vào.', 'The spot on a cell where the messenger fits.') },
          { id: 'b11sy-r2', front: q('Thuốc tê làm gì?', 'What does a local anaesthetic do?'), back: q('Chặn xung thần kinh ở chỗ được tiêm.', 'It stops nerve impulses where it is injected.') },
          { id: 'b11sy-r3', front: q('Naloxone cứu người bằng cách nào?', 'How does naloxone save people?'), back: q('Đẩy thuốc nhóm morphine khỏi thụ thể.', 'It pushes morphine-type drugs off the receptor.') },
          { id: 'b11sy-r4', front: q('Dung nạp là gì?', 'What is tolerance?'), back: q('Dùng lâu thì phải tăng lượng mới thấy như cũ.', 'After long use it takes more to feel the same.') },
          { id: 'b11sy-r5', front: q('Vì sao nghiện khó bỏ?', 'Why is addiction hard to leave?'), back: q('Não đã tự chỉnh theo chất ấy, cần thời gian và giúp đỡ.', 'The brain has set itself around the drug. It takes time and help.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
