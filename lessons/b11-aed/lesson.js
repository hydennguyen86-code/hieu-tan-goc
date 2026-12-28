/* Lesson: b11-aed — Điện tim, ép tim và máy sốc tim (Sinh học 11, tuần hoàn, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-aed/rhythm-rescue'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', YL = '#facc15';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function heart(x) { return '<path d="M' + x + ',90 Q' + (x - 32) + ',66 ' + (x - 24) + ',48 Q' + (x - 12) + ',34 ' + x + ',50 Q' + (x + 12) + ',34 ' + (x + 24) + ',48 Q' + (x + 32) + ',66 ' + x + ',90 Z" fill="#f87171" stroke="' + INK + '" stroke-width="3"/>'; }
  function box(x) { return rect(x, 40, 44, 48, '#86efac', 6) + path('M' + (x + 26) + ',46 L' + (x + 14) + ',66 H' + (x + 24) + ' L' + (x + 18) + ',82', INK, 4); }
  function steady(x) { return path('M' + x + ',68 H' + (x + 12) + ' L' + (x + 18) + ',40 L' + (x + 25) + ',88 L' + (x + 30) + ',68 H' + (x + 44) + ' L' + (x + 50) + ',40 L' + (x + 57) + ',88 L' + (x + 62) + ',68 H' + (x + 74), GN, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M56,66 H122', '#64748b', 5) + sep(140) + big(270, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figNode = centred(heart(86) + '<circle cx="76" cy="54" r="5" fill="' + YL + '" stroke="' + INK + '" stroke-width="2"/>', 114);
  var figTogether = centred(heart(86) + path('M46,64 H54 M126,64 H118', BL, 5), 114);
  var figEcg = centred(steady(56), 107);

  /* learning part 2 */
  var figChaos = centred(path('M56,66 L64,50 L72,82 L82,44 L90,76 L100,56 L108,88 L118,48 L126,66', RD, 4), 109);
  var figBrain = centred(ball(84, 64, 24, '#e2e8f0') + path('M70,58 Q78,50 84,58 Q90,50 98,58 M72,72 Q84,64 96,72', INK, 3), 116);
  var figShock = centred(heart(86) + path('M92,46 L80,64 H92 L82,82', YL, 6), 114);

  /* learning part 3 */
  var figPress = centred(rect(56, 74, 74, 18, '#fed7aa', 9) + path('M93,34 V66 M84,57 L93,68 L102,57', RD, 5), 107);
  var figAed = centred(box(60), 118);

  /* questions */
  var figC1 = card(path('M56,84 H92 Q104,84 112,74', '#fdba74', 14) + rect(66, 76, 14, 14, BL, 3) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figC2 = card(rect(56, 74, 74, 18, '#fed7aa', 9) + path('M93,34 V66 M84,57 L93,68 L102,57', RD, 5) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figP1 = card(ball(66, 80, 11, '#fed7aa') + rect(80, 72, 50, 18, '#93c5fd', 9) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figP2 = card(steady(56) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M84,36 Q112,66 84,90 Q56,66 84,36 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>' + sep(120) + big(260, 84, '?', RED, 54), 126);
  var figP4 = card(ball(84, 64, 25, '#fff') + path('M84,64 V48 M84,64 L95,70', INK, 4) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(56, 36, 76, 56, '#fff', 4) + path('M62,68 H74 L80,46 L87,84 L92,68 H100 L106,46 L113,84 L118,68 H126', RD, 3) + sep(150) + big(275, 84, '?', RED, 54), 126);
  var figA1 = card(rect(66, 36, 32, 56, '#1e293b', 6) + rect(71, 43, 22, 36, '#e0f2fe', 2) + sep(116) + big(258, 84, '?', RED, 54), 126);
  var figA2 = card(path('M66,84 L78,52 M78,52 L92,48 M104,84 L96,56', '#fdba74', 11) + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figA3 = card(ball(72, 48, 10, '#fed7aa') + rect(61, 62, 22, 32, '#ddd6fe', 7) + rect(96, 52, 34, 36, '#86efac', 5) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figSummary = centred(path('M56,66 L62,50 L68,82 L76,44 L82,76 L88,66', RD, 4) + path('M96,64 H112 M106,57 L113,64 L106,71', INK, 4) + path('M122,68 H132 L138,42 L145,88 L150,68 H160', GN, 4), 92);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-aed',
    version: 1,
    minutes: 45,
    summary: q('Tim bơm được nhờ các tế bào cơ co cùng lúc theo điện. Điện loạn thì tim rung mà không bơm. Ép tim giữ máu lên não, cú sốc cho nhịp bắt đầu lại.', 'A heart pumps because its cells squeeze together on an electrical cue. In chaos it quivers and pumps nothing. Pressing feeds the brain; a shock lets it restart.'),
    terms: [q('rung thất', 'ventricular fibrillation'), q('điện tâm đồ', 'electrocardiogram (ECG)'), q('ép tim ngoài lồng ngực', 'chest compressions'), q('máy khử rung tim tự động', 'automated external defibrillator (AED)')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kiến Thức Mỗi Ngày Official', verified: '2026-12-27', title: q('Vì sao tim tự đập mà không cần não ra lệnh?', 'Why does the heart beat without orders from the brain? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=I1ybeBLp2yU' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Trái tim bơm máu ra sao (tiếng Anh)', 'How the heart actually pumps blood'), url: 'https://www.youtube.com/watch?v=ruM4Xxhx32U' }
    ],
    steps: {
      hook: {
        scenario: q('Trong phim, đường điện tim nằm ngang, máy kêu tít dài. Bác sĩ hô “Tránh ra!”, sốc một cái, tim đập lại.', 'In films the heart line goes flat with one long beep. The doctor shouts “Clear!”, gives one shock, and the heart beats again.'),
        prompt: q('Ngoài đời, khi đường điện tim đã phẳng, máy sốc tim tự động sẽ làm gì?', 'In real life, with a flat line, what will an automatic shock machine do?'),
        figure: { svg: figHook, alt: q('Đường điện tim nằm ngang.', 'A flat heart line.') },
        options: [
          { text: q('Sốc thật mạnh cho tim đập lại, y như phim', 'Give a big shock to restart it, just like in films') },
          { text: q('Sốc nhẹ nhiều lần cho tim quen dần', 'Give many small shocks so the heart gets used to it') },
          { text: q('Không sốc, bảo mình cứ ép tim tiếp', 'Give no shock and tell you to keep pressing') }
        ],
        answer: 2,
        reveal: q('Đường phẳng nghĩa là tim không còn tín hiệu điện nào. Cú sốc không châm điện mới cho tim. Nó chỉ dẹp yên những xung đang chạy loạn, để nhịp đúng có cơ hội trở lại. Không có gì để dẹp thì sốc vô ích. Lúc ấy phải ép tim, đợi cấp cứu dùng thuốc.', 'A flat line means the heart has no electrical signal left. A shock does not pour new electricity in. It just quiets pulses that run wild, so the proper beat can return. With nothing to quiet, it is useless. Then you must keep pressing until the medics come with drugs.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-aed/rhythm-rescue',
        tasks: [
          { id: 'b11hb-t1', auto: true, text: q('Mở Trái tim này ra sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How is this heart. Get 4 cases right on the first guess.') },
          { id: 'b11hb-t2', auto: true, text: q('Mở Làm gì bây giờ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What now. Get 4 cases right on the first guess.') },
          { id: 'b11hb-t3', auto: false, text: q('Tìm một bài hát chừng 110 nhịp mỗi phút. Nắm tay ép xuống gối ôm theo nhịp trong một phút. Có mệt không? Kể rồi đánh dấu.', 'Find a song of about 110 beats a minute. Press a pillow in time with it for one minute. Tired? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Điện đi trước, cơ co sau', 'Electricity first, squeeze second'), items: [
              { svg: figNode, alt: q('Chấm vàng trong tim.', 'A yellow dot in the heart.'), text: q('**Nút xoang** phát một **xung điện**. Xung lan khắp cơ tim, tới đâu cơ **co** tới đó.', 'The **sinus node** fires an **electrical pulse**. It spreads through the heart, and muscle **squeezes** as it passes.') },
              { svg: figTogether, alt: q('Hai bên tim cùng ép vào.', 'Both sides of the heart pressing in.'), text: q('Hàng tỉ tế bào phải co **gần như cùng lúc** thì mới ép được máu **ra khỏi tim**.', 'Billions of cells must squeeze **almost together** to push blood **out of the heart**.') },
              { svg: figEcg, alt: q('Đường vẽ có hai đỉnh nhọn.', 'A line with two sharp peaks.'), text: q('**Điện tâm đồ** vẽ lại tín hiệu ấy. **Đỉnh nhọn** cao nhất là lúc hai **tâm thất** nhận xung.', 'An **electrocardiogram** draws that signal. The tallest **sharp peak** is the pulse reaching the **ventricles**.') }
          ] },
          { type: 'check', question: mc('b11hb-c1', 'predict',
            q('Người ta dán miếng điện cực lên cổ tay con, xa trái tim. Máy vẫn vẽ được nhịp tim. Con đoán nhờ đâu?', 'A sticky sensor goes on your wrist, far from the heart, yet the machine still draws your heartbeat. How, do you think?'),
            [
              [q('Nhờ máy nghe được tiếng tim đập vọng qua xương cánh tay', 'The machine hears the sound of the heart echoing down the arm bones'), q('Miếng dán ấy đo tiếng động hay đo điện?', 'Does that sensor pick up sound or electricity?')],
              [q('Nhờ điện của tim lan ra khắp người', 'The heart’s electricity spreads through the body'), q('Người con chứa nhiều nước muối nên dẫn điện.', 'Your body holds salty water, so it conducts.'), true],
              [q('Nhờ máu đỏ', 'Because blood is red'), q('Miếng dán có nhìn thấy màu máu không?', 'Can the sensor see the colour of blood?')],
              [q('Nhờ ở cổ tay cũng có một trái tim nhỏ tự đập', 'There is a second, smaller heart beating by itself in the wrist'), q('Mạch ở cổ tay do cái gì đẩy tới?', 'What pushes the pulse to your wrist?')]
            ],
            q('Điện ấy yếu lắm, chừng một phần nghìn vôn. Vì vậy lúc đo phải nằm yên: cơ tay co cũng tạo điện và làm đường vẽ bị nhiễu.', 'It is very weak, about a thousandth of a volt. So lie still: arm muscles make electricity too and blur the line.'),
            { svg: figC1, alt: q('Cổ tay dán điện cực.', 'A wrist with a sensor.') }) },
          { type: 'chain', title: q('Khi nhịp bị loạn', 'When the rhythm goes wild'), items: [
              { svg: figChaos, alt: q('Đường lởm chởm.', 'A jagged line.'), text: q('**Rung thất**: nhiều xung chạy lung tung. Tim **run bần bật** mà **không đẩy được máu**.', '**Ventricular fibrillation**: pulses run everywhere. The heart **shivers** but **pushes no blood**.') },
              { svg: figBrain, alt: q('Bộ não.', 'A brain.'), text: q('Vài giây sau người ấy **ngất** và **ngừng thở**. Chừng **bốn, năm phút** là não bắt đầu hỏng.', 'Within seconds the person **faints** and **stops breathing**. After about **four or five minutes** the brain starts to be damaged.') },
              { svg: figShock, alt: q('Tia điện qua tim.', 'A bolt through the heart.'), text: q('**Máy khử rung** cho dòng điện mạnh chạy qua tim. Mọi tế bào **bị đặt lại cùng lúc**.', 'A **defibrillator** sends a strong current through the heart. Every cell is **reset at the same moment**.') }
          ] },
          { type: 'check', question: mc('b11hb-c2', 'explain',
            q('Máy sốc tim chưa tới. Người ta bảo cứ ép ngực thật mạnh, thật đều. Ép như vậy để làm gì?', 'The shock machine has not come. People say to press the chest hard and steadily. What is the pressing for?'),
            [
              [q('Để người ấy tỉnh vì đau', 'So the pain wakes them'), q('Người có tim ngừng bơm thì não còn thấy đau không?', 'With the heart not pumping, can the brain feel pain?')],
              [q('Để xương ngực mềm ra', 'To soften the breastbone'), q('Xương mềm thì có ích gì cho não?', 'How would a soft bone help the brain?')],
              [q('Để máu vẫn lên não, dù ít', 'So some blood still reaches the brain'), q('Bàn tay làm thay việc bơm trong lúc chờ.', 'Your hands do the pumping for a while.'), true],
              [q('Để trái tim nóng dần lên, tới khi đủ nóng thì nó sẽ tự đập lại', 'To warm the heart up until it is hot enough to start beating by itself'), q('Tim cần nóng hay cần tín hiệu điện?', 'Does a heart need warmth, or an electrical signal?')]
            ],
            q('Vì vậy đừng ngưng tay giữa chừng để đi tìm máy. Nhờ người khác tìm, còn mình ép tiếp. Mệt thì đổi người, nghỉ thật ngắn.', 'So do not stop pressing to go and look for a machine. Send someone else while you keep on. When tired, swap over with the shortest pause.'),
            { svg: figC2, alt: q('Mũi tên ép xuống ngực.', 'An arrow pressing on a chest.') }) },
          { type: 'chain', title: q('Ai cũng cứu được', 'Anyone can help'), items: [
              { svg: figPress, alt: q('Ép xuống ngực.', 'Pressing on a chest.'), text: q('Gọi **115**, ép **mạnh** ở **giữa ngực**, **100 tới 120 lần** mỗi phút, không ngưng.', 'Call **115**, press **hard** in the **middle of the chest**, **100 to 120 times** a minute, without stopping.') },
              { svg: figAed, alt: q('Hộp máy sốc tim.', 'A shock machine box.'), text: q('**Máy sốc tim tự động** (AED) có ở sân bay, nhà ga. **Bật lên**, nó nói từng bước.', 'An **automatic shock machine** (AED) is found at airports and stations. **Turn it on** and it speaks each step.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chỉ kể rung thất. Tim ngừng còn nhiều nguyên nhân khác, và bài này không thay được một buổi học sơ cứu.', 'This covers ventricular fibrillation alone. Hearts stop for other reasons too, and this is no substitute for a first-aid class.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: người này có trả lời không, có thở bình thường không?', 'Ask: does this person answer, and are they breathing normally?') },
        keyPoints: [
          { svg: figTogether, alt: q('Tim ép vào.', 'A heart squeezing.'), text: q('Tim bơm được vì mọi tế bào co cùng lúc.', 'A heart pumps because all its cells squeeze together.') },
          { svg: figChaos, alt: q('Đường lởm chởm.', 'A jagged line.'), text: q('Rung thất: có điện mà không có máu đi.', 'Fibrillation: electricity, but no blood moving.') },
          { svg: figPress, alt: q('Ép tim.', 'Pressing.'), text: q('Không đáp, không thở: gọi 115, ép tim.', 'No answer, no breath: call 115 and press.') }
        ],
        links: [
          { lesson: 'b11-circulation', note: q('Con đã biết nút xoang nhĩ giữ nhịp cho tim. Bài này xem điều gì xảy ra khi các xung không còn theo nút ấy nữa.', 'You know the sinus node keeps the heart in time. This lesson asks what happens when pulses no longer follow it.') }
        ]
      },
      practice: {
        questions: [
          mc('b11hb-p1', 'find-error',
            q('Một người ngã xuống, không thở. Bạn con nói: “Đừng đụng vô! Mình không phải bác sĩ, lỡ ép gãy xương thì chết người ta.” Nhầm ở đâu?', 'Someone has collapsed and is not breathing. Your friend says, “Do not touch! We are not doctors; we might break a rib and kill them.” Where is the slip?'),
            [
              [q('Phải đợi đủ mười phút xem người ta có tự tỉnh dậy hay không rồi mới ép', 'You should wait a full ten minutes to see if they wake by themselves'), q('Não chịu thiếu oxygen được bao lâu?', 'How long can a brain last without oxygen?')],
              [q('Không nhầm, việc này chỉ bác sĩ mới được làm', 'No slip: this is for doctors alone'), q('Bác sĩ tới nơi mất bao nhiêu phút?', 'How many minutes until a doctor comes?')],
              [q('Phải cho người ta uống nước trước', 'They should be given water first'), q('Người bất tỉnh có nuốt được không?', 'Can someone out cold swallow?')],
              [q('Tim đã ngừng bơm thì đứng nhìn mới là nguy nhất', 'With no heart pumping, just watching is the greatest danger'), q('Xương gãy thì lành, não chết thì không.', 'A rib heals; a dead brain does not.'), true]
            ],
            q('Người nghe máy 115 có thể hướng dẫn con qua điện thoại. Nên học ép tim trên hình nộm một lần, vài chục phút là biết.', 'The 115 operator may be able to guide you over the phone. Learn it once on a dummy; it takes well under an hour.'),
            { svg: figP1, alt: q('Người nằm trên đất.', 'A person lying on the ground.') }),
          mc('b11hb-p2', 'what-if',
            q('Nếu ai đó nghịch, dán máy sốc tim tự động lên một bạn đang khoẻ, tim đập đều, rồi bật máy thì sao?', 'What if someone, fooling about, sticks an automatic shock machine on a healthy friend with a steady heart and turns it on?'),
            [
              [q('Bạn ấy khoẻ hơn hẳn', 'The friend becomes much fitter'), q('Tim đang đều thì cần sửa gì?', 'What needs mending in a steady heart?')],
              [q('Máy sốc liền một cái', 'It gives a shock at once'), q('Trước khi sốc, máy phải làm việc gì đã?', 'What does it do before any shock?')],
              [q('Máy đọc thấy nhịp đều nên không cho sốc', 'It reads a steady rhythm and refuses to shock'), q('Nó phân tích trước, thấy cần mới nạp điện.', 'It analyses first and charges just when needed.'), true],
              [q('Tim bạn ấy ngừng hẳn vì cái máy hút hết điện ở trong người bạn ra', 'The heart stops for good as the machine drains all the electricity out of the body'), q('Miếng dán lúc đọc là để đo hay để hút?', 'While reading, do the pads measure or drain?')]
            ],
            q('Nhờ vậy người chưa học vẫn dùng được. Nhưng đừng bao giờ đem máy ra đùa: người cần thật có thể đang ở ngay gần đó.', 'That is why untrained people can use one. But never play with it: somebody nearby may truly need it.'),
            { svg: figP2, alt: q('Đường nhịp tim đều.', 'A steady heart trace.') }),
          mc('b11hb-p3', 'explain',
            q('Cứu một người vừa vớt từ hồ bơi lên bờ, phải lau khô ngực rồi mới dán máy sốc tim. Vì sao?', 'Someone was just pulled from a pool. Their chest must be wiped dry before the shock pads go on. Why?'),
            [
              [q('Vì ngực khô thì ấm hơn, mà tim chỉ chịu đập lại khi da ngực đã ấm lên', 'A dry chest is warmer, and a heart will not restart until the skin over it is warm'), q('Miếng dán đưa nhiệt hay đưa điện vào người?', 'Do the pads send in heat or electricity?')],
              [q('Vì nước làm điện chạy ngoài da, ít qua tim', 'Because water lets current run over the skin and miss the heart'), q('Miếng dán cũng khó dính trên da ướt.', 'Pads also stick badly to wet skin.'), true],
              [q('Vì nước hồ bơi dơ', 'Because pool water is dirty'), q('Lúc này điều gì gấp nhất?', 'What is most urgent right now?')],
              [q('Để người ấy khỏi lạnh', 'So they do not feel cold'), q('Người bất tỉnh có đang thấy lạnh không?', 'Is someone out cold feeling chilly?')]
            ],
            q('Người bị đuối nước cần thêm hơi thở: ai đã học thì thổi ngạt kèm ép tim. Kéo người ấy ra khỏi vũng nước trước khi bật máy.', 'Someone who nearly drowned needs breaths too: if trained, give them along with pressing. Move them out of the puddle before using the machine.'),
            { svg: figP3, alt: q('Giọt nước.', 'A drop of water.') }),
          {
            id: 'b11hb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Hai người thay nhau ép tim, 110 lần mỗi phút. Xe cấp cứu tới sau 12 phút. Hai người làm bằng nhau. Mỗi người đã ép bao nhiêu lần?', 'Two people take turns pressing at 110 a minute. The ambulance comes after 12 minutes. They share the work equally. How many presses did each one do?'),
            figure: { svg: figP4, alt: q('Đồng hồ.', 'A clock.') },
            answer: 660, tolerance: 0, unit: q('lần', 'presses'),
            commonErrors: [
              { value: 1320, feedback: q('Đó là của cả hai người gộp lại.', 'That is both people together.') },
              { value: 220, feedback: q('Con nhân với số người. Phải nhân với số phút chứ?', 'You multiplied by the people. Should it not be the minutes?') }
            ],
            wrongFeedback: q('Tìm tổng số lần ép trong cả thời gian chờ trước.', 'First find all the presses during the wait.'),
            hint: q('110 × 12 = 1320 lần.', '110 × 12 = 1320 presses.'),
            explain: q('1320 : 2 = 660 lần. Ép mệt lắm nên cứ chừng 2 phút phải đổi người, kẻo tay yếu đi mà không hay.', '1320 ÷ 2 = 660 presses. It is tiring, so swap about every 2 minutes, before your arms weaken unnoticed.')
          },
          {
            id: 'b11hb-p5', type: 'order', kind: 'predict',
            prompt: q('Đang đi chợ, thấy một chú ngã xuống nằm im. Làm gì trước, gì sau? Xếp thứ tự.', 'At the market a man falls and lies still. What comes first, what next? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lay vai, gọi to xem có trả lời, có thở không', 'Shake his shoulder, call loudly, check for an answer and breathing') },
              { text: q('Không đáp, không thở: nhờ gọi 115 và tìm máy sốc tim', 'No answer, no breath: have someone call 115 and find a shock machine') },
              { text: q('Ép mạnh và đều ở giữa ngực', 'Press hard and steadily in the middle of the chest') },
              { text: q('Máy tới thì bật lên và làm theo lời máy', 'When the machine comes, turn it on and do as it says') }
            ],
            wrongFeedback: q('Phải biết người ấy có cần cứu không trước đã.', 'First find out whether he needs saving.'),
            hint: q('Kiểm tra, gọi, ép, sốc.', 'Check, call, press, shock.'),
            explain: q('Chỉ có một mình thì tự gọi 115, bật loa ngoài, đặt điện thoại xuống đất rồi ép ngay.', 'If alone, call 115 yourself on speaker, put the phone on the ground and start pressing.')
          },
          mc('b11hb-p6', 'compute',
            q('Trên giấy ghi điện tim, trong 15 giây có 23 đỉnh nhọn cách đều. Tim đập bao nhiêu nhịp mỗi phút?', 'On a heart trace there are 23 evenly spaced peaks in 15 seconds. How many beats a minute is that?'),
            [
              [q('92 nhịp', '92 beats'), q('23 × 4 = 92.', '23 × 4 = 92.'), true],
              [q('345 nhịp', '345 beats'), q('Con nhân hai số có sẵn. Một phút có mấy lần 15 giây?', 'You multiplied the two numbers. How many lots of 15 seconds in a minute?')],
              [q('38 nhịp', '38 beats'), q('Con cộng nhịp với giây. Cộng được không?', 'You added beats to seconds. Does that make sense?')],
              [q('23 nhịp', '23 beats'), q('Đó mới là trong 15 giây.', 'That is just for 15 seconds.')]
            ],
            q('Người lớn lúc nghỉ thường từ 60 tới 100. Con tự đếm mạch ở cổ tay cũng được. Lúc nghỉ mà nhanh quá, hoặc lúc đều lúc không, thì đi khám.', 'Adults at rest are usually from 60 to 100. You can count your own pulse at the wrist. If it is very fast at rest, or uneven, see a doctor.'),
            { svg: figP6, alt: q('Giấy ghi điện tim.', 'A heart trace on paper.') })
        ]
      },
      apply: {
        intro: q('Sân bóng vắng, tiếng vỗ tay loạn xạ, và cái máy ở sảnh nhà bà.', 'An empty pitch, wild clapping, and the machine in Grandma’s lobby.'),
        questions: [
          mc('b11hb-a1', 'real-world',
            q('Sân bóng vắng, chỉ có con với chú. Chú ngã xuống, không đáp, không thở. Con có điện thoại. Làm gì?', 'An empty pitch, just you and your uncle. He falls, does not answer, does not breathe. You have a phone. What do you do?'),
            [
              [q('Gọi 115, bật loa ngoài, ép tim luôn, vừa ép vừa nghe chỉ dẫn', 'Call 115 on speaker and press at once, following their directions'), q('Hai việc làm cùng lúc, không mất phút nào.', 'Both at the same time, with no minute lost.'), true],
              [q('Chạy bộ thật nhanh về nhà kêu ba mẹ ra, vì chuyện này trẻ con không nên tự làm', 'Run home as fast as you can for your parents, since children should not do this alone'), q('Đi về mất mấy phút, lúc ấy ai bơm máu cho chú?', 'How many minutes is that, and who pumps his blood?')],
              [q('Tạt nước lạnh vào mặt chú', 'Splash cold water on his face'), q('Nước lạnh có làm tim bơm lại không?', 'Does cold water make a heart pump?')],
              [q('Quay phim lại gửi cho bác sĩ', 'Film it and send it to a doctor'), q('Trong lúc quay thì não chú nhận được gì?', 'What is his brain getting while you film?')]
            ],
            q('Tay thẳng, ép ở giữa ngực, sâu chừng 5 cm, để ngực nảy lên hết rồi ép tiếp. Con nhỏ sức thì dồn cả thân người. Hét to gọi người tới.', 'Arms straight, middle of the chest, about 5 cm deep, letting it rise fully each time. If you are small, use your body weight. Shout for help.'),
            { svg: figA1, alt: q('Điện thoại.', 'A phone.') }),
          mc('b11hb-a2', 'connect',
            q('Cả lớp vỗ tay loạn xạ. Cô hô “Dừng!”, im phăng phắc một giây, rồi cả lớp vỗ đều theo lớp trưởng. Giống điều gì trong bài?', 'The class is clapping wildly. The teacher calls “Stop!”, a second of silence, then all clap in time with the class leader. What in the lesson is this like?'),
            [
              [q('Ép ngực giữ máu lên não', 'Pressing keeps blood going to the brain'), q('Ở đây có ai làm thay việc của lớp trưởng không?', 'Is anyone doing the leader’s job here?')],
              [q('Tim đập nhanh khi chạy', 'A heart racing during a run'), q('Lúc chạy thì nhịp có loạn không?', 'Is the rhythm wild during a run?')],
              [q('Lau khô ngực trước khi dán', 'Wiping the chest dry before the pads'), q('Đó là chuẩn bị. Tiếng hô là lúc nào?', 'That is getting ready. When is the shout?')],
              [q('Cú sốc cho mọi xung loạn im lại, nút xoang bắt nhịp lần nữa', 'The shock hushes all the wild pulses and the sinus node takes up the beat again'), q('Cô là cú sốc, lớp trưởng là nút xoang.', 'The teacher is the shock, the leader is the sinus node.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: lớp nào nghe cô cũng dừng được. Còn tim thì có khi phải sốc nhiều lần, có khi không cứu được.', 'The picture breaks at one point: a class can always stop when told. A heart may need several shocks, and at times it cannot be saved.'),
            { svg: figA2, alt: q('Bàn tay vỗ.', 'Clapping hands.') }),
          {
            id: 'b11hb-a3', type: 'open', kind: 'explain',
            prompt: q('Chung cư vừa gắn máy sốc tim ở sảnh. Bà nói: “Đừng ai đụng vô, nó giật chết người đó!” Con nói gì với bà?', 'Your building has put a shock machine in the lobby. Grandma says, “Nobody touch it, it will electrocute people!” What do you tell her?'),
            figure: { svg: figA3, alt: q('Bà và cái máy.', 'Grandma and the machine.') },
            points: [
              q('Hiểu bà sợ là có lí do.', 'See that her fear makes sense.'),
              q('Máy tự đọc nhịp, cần mới sốc.', 'It reads the rhythm and shocks just if needed.'),
              q('Rủ bà học: gọi 115, bật máy, nghe lời máy.', 'Learn with her: call 115, turn it on, obey it.')
            ],
            model: q('Bà cẩn thận là đúng, điện thì phải sợ. Mà máy này khôn lắm bà: nó đọc nhịp tim trước, tim đang đập đều thì nó không sốc. Lúc nó sắp sốc nó sẽ nói to để ai nấy lùi ra. Chiều nay con với bà xuống xem người ta chỉ cách dùng nha, lỡ có ai ngã thì mình biết đường.', 'You are right to be careful with electricity. But this machine is clever, Grandma: it reads the heart first and will not shock a steady one. Before a shock it says so aloud, so that all step back. Shall we go down this afternoon and see how it works? Then we will know what to do if someone falls.'),
            explain: q('Hỏi xem trường con, sân bay, bể bơi gần nhà có máy không và đặt ở đâu. Biết trước thì lúc cần khỏi mất thời gian tìm.', 'Ask whether your school, airport or nearby pool has one and where. Knowing beforehand saves time when it matters.')
          }
        ],
        mission: q('Hỏi trường, phường hoặc bệnh viện gần nhà xem ở đâu dạy sơ cứu miễn phí. Rủ cả nhà đi học ép tim trên hình nộm. Viết số 115 và địa chỉ nhà con lên một tờ giấy, dán cạnh cửa.', 'Ask your school, ward or nearest hospital where first aid is taught for free. Take the family to practise on a dummy. Write 115 and your home address on a sheet and stick it by the door.')
      },
      review: {
        cards: [
          { id: 'b11hb-r1', front: q('Rung thất là gì?', 'What is ventricular fibrillation?'), back: q('Xung điện chạy loạn, tim run mà không bơm máu.', 'Pulses run wild; the heart shivers and pumps no blood.') },
          { id: 'b11hb-r2', front: q('Cú sốc điện làm gì?', 'What does the shock do?'), back: q('Dẹp yên xung loạn để nút xoang giữ nhịp lại.', 'It quiets wild pulses so the sinus node can lead again.') },
          { id: 'b11hb-r3', front: q('Đường điện tim phẳng thì có sốc không?', 'Do you shock a flat line?'), back: q('Không. Phải ép tim tiếp và đợi cấp cứu.', 'No. Keep pressing and wait for medics.') },
          { id: 'b11hb-r4', front: q('Khi nào cần ép tim?', 'When must you press the chest?'), back: q('Người ấy không đáp và không thở bình thường.', 'When they do not answer or breathe normally.') },
          { id: 'b11hb-r5', front: q('Ép nhanh cỡ nào?', 'How fast?'), back: q('100 tới 120 lần mỗi phút, ở giữa ngực.', '100 to 120 a minute, in the middle of the chest.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
