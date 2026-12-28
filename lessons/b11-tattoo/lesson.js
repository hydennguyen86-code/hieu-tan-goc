/* Lesson: b11-tattoo — Hình xăm: da, đại thực bào giữ mực (Sinh học 11, miễn dịch, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-tattoo/ink-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', EP = '#fed7aa', DE = '#fecaca', MA = '#e9d5ff', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function spk(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 5) + '" fill="' + INK + '"/>'; }
  function skin(x, w) { return rect(x, 42, w, 14, EP) + rect(x, 56, w, 36, DE); }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 7) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 7) + ',' + (y + 7), c || INK, 3); }
  function mac(x, ink) { return ball(x, 64, 24, MA) + (ink ? spk(x - 8, 58) + spk(x + 7, 56) + spk(x, 72) : ''); }
  function arm(x) { return rect(x, 50, 78, 30, SK, 14); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(arm(60) + path('M80,70 L90,58 L98,70 L108,58 L118,70', INK, 4) + sep(158) + big(279, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figLayers = centred(skin(62, 80) + path('M72,78 Q92,68 112,78 Q124,84 134,78', RD, 4), 98);
  var figNeedle = centred(skin(62, 80) + path('M102,30 V70', INK, 5) + spk(94, 74) + spk(110, 74) + spk(102, 82), 98);
  var figEat = centred(mac(88, 0) + spk(122, 54) + spk(130, 66) + spk(120, 78), 101);

  /* learning part 2 */
  var figRelay = centred(mac(86, 1) + arr(116, 134, 64) + mac(166, 1), 74);
  var figNode = centred(path('M58,64 H104', GN, 6) + '<path d="M106,64 Q106,42 130,42 Q154,42 154,64 Q154,86 130,86 Q106,86 106,64 Z" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3"/>' + spk(122, 60) + spk(136, 66) + spk(128, 74), 95);
  var figBlur = centred(path('M64,46 V82', INK, 4) + arr(78, 96, 64) + path('M118,46 V82', GY, 16), 106);

  /* learning part 3 */
  var figRisk = centred(path('M66,40 L104,78 M60,46 L72,34', INK, 5) + '<path d="M120,56 Q132,72 120,80 Q108,72 120,56 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="2.5"/>' + path('M142,46 V68 M142,78 V84', RD, 6), 99);
  var figWait = centred(ball(84, 64, 25, '#fff') + path('M84,48 V64 L96,70', INK, 4), 116);

  /* questions */
  var figC1 = card(mac(88, 1) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figC2 = card(path('M62,34 L92,64', RD, 7) + ball(108, 74, 15, INK) + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP1 = card(arm(60) + path('M76,40 L84,34 M94,40 L102,34 M112,40 L120,34', BL, 4) + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figP2 = card(mac(88, 1) + path('M66,42 L110,86 M110,42 L66,86', RD, 5) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP3 = card(rect(64, 42, 40, 44, '#fff', 3) + '<path d="M84,50 L90,62 L98,64 L90,70 L92,80 L84,74 L76,80 L78,70 L70,64 L78,62 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="2"/>' + sep(124) + big(262, 84, '?', RED, 54), 126);
  var figP4 = card(path('M70,36 V84 M62,46 H78', INK, 5) + path('M94,46 V80 M106,46 V80 M118,46 V80', GY, 4) + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(66, 42, 56, 48, '#fff', 4) + path('M68,54 H120', RD, 6) + spk(80, 68, 4) + spk(94, 68, 4) + spk(108, 68, 4) + spk(80, 80, 4) + spk(94, 80, 4) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figA1 = card(path('M66,86 L104,44', GY, 5) + ball(108, 40, 5, '#fff') + rect(126, 52, 20, 38, BL, 4) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figA2 = card(ball(104, 42, 9, '#fff') + ball(76, 72, 9, SK) + ball(132, 72, 9, SK) + path('M80,62 L92,50 M128,62 L116,50 M76,82 V92 M132,82 V92', INK, 4) + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figA3 = card(arm(60) + '<path d="M99,76 L86,62 Q88,54 99,60 Q110,54 112,62 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="2.5"/>' + sep(158) + big(279, 84, '?', RED, 54), 126);
  var figSummary = centred(mac(86, 1) + arr(116, 134, 64) + mac(166, 1), 74);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-tattoo',
    version: 1,
    minutes: 45,
    summary: q('Mực xăm nằm ở trung bì, trong bụng đại thực bào. Tế bào già chết thì nhả mực, tế bào mới nuốt lại, nên hình ở mãi.', 'Tattoo ink sits in the dermis inside macrophages. Old cells die and drop it, new ones swallow it again, so the picture stays.'),
    terms: [q('đại thực bào', 'macrophage'), q('biểu bì', 'epidermis'), q('trung bì', 'dermis'), q('hạch bạch huyết', 'lymph node')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'What Is That ???', verified: '2026-12-27', title: q('Vì sao hình xăm tồn tại nhiều năm? Nhờ tế bào miễn dịch', 'Why do tattoos last for years? Immune cells (Vietnamese)'), url: 'https://www.youtube.com/watch?v=5XN3IQwaP4g' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Điều gì khiến hình xăm ở lại mãi? (tiếng Anh)', 'What makes tattoos permanent?'), url: 'https://www.youtube.com/watch?v=DMuBif1mJz0' }
    ],
    steps: {
      hook: {
        scenario: q('Lớp da ngoài của ta thay mới khoảng mỗi tháng. Vậy mà con rồng trên vai ông vẫn nằm đó sau bốn mươi năm.', 'Our outer skin renews about once a month. Yet the dragon on Grandpa’s shoulder is still there after forty years.'),
        prompt: q('Ai đã giữ mực lại?', 'What has been holding the ink?'),
        figure: { svg: figHook, alt: q('Cánh tay có hình vẽ.', 'An arm with a drawing.') },
        options: [
          { text: q('Mực đã ngấm vào xương', 'It has soaked into the bone') },
          { text: q('Lớp da ngoài cùng', 'The outermost skin') },
          { text: q('Những tế bào đi tuần của cơ thể', 'The body’s own patrol cells') }
        ],
        answer: 2,
        reveal: q('Kim đưa mực xuống lớp da bên dưới. Đại thực bào, loại tế bào chuyên dọn vật lạ, nuốt hạt mực nhưng không tiêu được. Con này chết thì con khác nhặt lại. Hình trên vai ông được cả một đội tế bào thay ca nhau giữ.', 'The needle put ink in the lower skin. Macrophages, cells that clear foreign matter, swallow the grains but cannot digest them. When one dies, another picks them up. A whole team working in shifts holds Grandpa’s dragon.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-tattoo/ink-lab',
        tasks: [
          { id: 'b11tt-t1', auto: true, text: q('Mở Màu nằm ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is the colour. Get 4 cases right on the first guess.') },
          { id: 'b11tt-t2', auto: true, text: q('Mở Tế bào ăn được không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Can the cell eat it. Get 4 cases right on the first guess.') },
          { id: 'b11tt-t3', auto: false, text: q('Hỏi ba người lớn: nếu được quay lại năm 16 tuổi, họ có mừng vì đã xăm (hoặc đã không xăm) hình họ thích hồi đó không? Kể rồi đánh dấu.', 'Ask three adults: looking back to age 16, are they glad they did (or did not) tattoo what they liked then? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Kim đi tới đâu', 'How deep the needle goes'), items: [
              { svg: figLayers, alt: q('Hai lớp da.', 'Two skin layers.'), text: q('**Biểu bì** ở ngoài thay mới khoảng **mỗi tháng**. **Trung bì** bên dưới có mạch máu, thần kinh và **ít thay đổi**.', 'The outer **epidermis** renews about **monthly**. The **dermis** below has vessels and nerves and **changes little**.') },
              { svg: figNeedle, alt: q('Kim đưa mực xuống dưới.', 'A needle takes ink down.'), text: q('Kim xăm đưa mực xuống **trung bì**, sâu chừng **1 đến 2 mm**. Vì vậy mới chảy máu và đau.', 'A tattoo needle takes ink to the **dermis**, about **1 to 2 mm** deep. That is why it bleeds and hurts.') },
              { svg: figEat, alt: q('Tế bào tới chỗ hạt mực.', 'A cell comes to the grains.'), text: q('Cơ thể coi hạt mực là **vật lạ**. **Đại thực bào** kéo tới và **nuốt**, như với vi khuẩn.', 'The body treats ink as **foreign**. **Macrophages** arrive and **swallow** it, as they do bacteria.') }
          ] },
          { type: 'check', question: mc('b11tt-c1', 'predict',
            q('Với vi khuẩn, đại thực bào nuốt vào rồi dùng enzyme cắt nhỏ. Nuốt phải hạt mực làm từ carbon hay oxide kim loại thì sao?', 'A macrophage swallows bacteria and cuts them up with enzymes. What if it swallows ink grains of carbon or metal oxide?'),
            [
              [q('Cắt nhỏ được luôn', 'It cuts them up as well'), q('Enzyme có cắt được viên than không?', 'Can an enzyme cut a lump of coal?')],
              [q('Ngậm hạt mực trong bụng, vì enzyme không phá được', 'It keeps the grains inside, as enzymes cannot break them'), q('Rất nhiều tế bào ngậm mực làm thành hình vẽ.', 'Countless ink-filled cells make up the picture.'), true],
              [q('Nhả ra ngoài da', 'It spits them out through the skin'), q('Muốn ra ngoài phải đi qua lớp nào?', 'Which layer would they have to cross?')],
              [q('Biến mực thành máu, vì cả hai cùng là chất lỏng có màu nên tế bào dễ dàng đổi thứ này ra thứ kia', 'It turns ink into blood, since both are coloured liquids and a cell can easily change one into the other'), q('Trong mực có hồng cầu không?', 'Are there red cells in ink?')]
            ],
            q('Vậy hình xăm không phải là vết nhuộm. Nó là một đám đông tế bào đang giữ hộ mực.', 'So a tattoo is not a stain. It is a crowd of cells holding the ink.'),
            { svg: figC1, alt: q('Tế bào có hạt mực bên trong.', 'A cell with grains inside.') }) },
          { type: 'chain', title: q('Thay ca nhau giữ', 'Holding in shifts'), items: [
              { svg: figRelay, alt: q('Tế bào cũ, tế bào mới.', 'Old cell, new cell.'), text: q('Đại thực bào già **chết và nhả mực**. Con **mới tới nuốt lại** ngay tại chỗ, nên hình gần như đứng yên.', 'An old macrophage **dies and drops its ink**. A **new one swallows it** on the spot, so the picture hardly moves.') },
              { svg: figNode, alt: q('Mực đi tới hạch.', 'Ink reaching a lymph node.'), text: q('Một ít mực theo **bạch huyết** tới **hạch** gần đó và nằm lại. Ảnh hưởng lâu dài **còn đang được nghiên cứu**.', 'Some ink rides the **lymph** to a nearby **node** and stays. Its long-term effects **are still being studied**.') },
              { svg: figBlur, alt: q('Nét mảnh thành nét nhoè.', 'A fine line turning blurry.'), text: q('Qua nhiều năm, hạt mực **xích đi từng chút**. Nét mảnh **nhoè** ra, nhất là chỗ hay phơi nắng.', 'Over the years grains **creep a little**. Fine lines **blur**, most of all where the sun hits.') }
          ] },
          { type: 'check', question: mc('b11tt-c2', 'explain',
            q('Mỗi xung laser xoá xăm chỉ dài vài phần tỉ giây hoặc ngắn hơn. Nó làm hình nhạt đi bằng cách nào?', 'A tattoo-removal laser pulse lasts a few billionths of a second or less. How does it make the picture fade?'),
            [
              [q('Đốt cháy cả mảng da', 'It burns the whole patch away'), q('Nếu vậy chỗ đó còn da không?', 'Would there be skin left?')],
              [q('Sơn màu da đè lên', 'It paints skin colour on top'), q('Ánh sáng có mang theo sơn không?', 'Does light carry paint?')],
              [q('Đập hạt mực thành mảnh vụn để cơ thể dọn dần', 'It shatters ink grains into bits the body can clear away'), q('Mảnh nhỏ thì trôi theo bạch huyết được.', 'Bits that small can leave with the lymph.'), true],
              [q('Làm đại thực bào sợ ánh sáng nên chúng kéo nhau chạy sang chỗ khác và mang hết mực theo', 'It frightens the macrophages, so they all run off elsewhere and take the ink along with them'), q('Hình có hiện ra ở chỗ khác không?', 'Does the picture turn up elsewhere?')]
            ],
            q('Phải làm nhiều lần, cách nhau vài tuần, để cơ thể kịp dọn. Có màu gần như không xoá nổi.', 'It takes many sessions weeks apart, so the body can tidy up. Some colours hardly go at all.'),
            { svg: figC2, alt: q('Tia laser và hạt mực.', 'A laser beam and an ink grain.') }) },
          { type: 'chain', title: q('Nghĩ trước khi xăm', 'Think before ink'), items: [
              { svg: figRisk, alt: q('Kim, giọt máu, dấu chấm than.', 'A needle, a blood drop, a warning.'), text: q('Kim **không vô trùng** có thể truyền **viêm gan B, C và HIV**. Mực cũng có khi gây **dị ứng, nhiễm trùng**.', 'An **unsterile** needle can pass on **hepatitis B, C and HIV**. Ink can also cause **allergy or infection**.') },
              { svg: figWait, alt: q('Chiếc đồng hồ.', 'A clock.'), text: q('Hình xăm ở lại **cả đời**, xoá thì **đau và tốn kém**. Chưa trưởng thành thì cứ **đợi đã**.', 'A tattoo is **for life**, and removal **hurts and costs a lot**. Until you are grown up, **wait**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chỉ nói tới đại thực bào. Thật ra một phần mực nằm trong nguyên bào sợi và kẹt giữa các sợi collagen.', 'We mention just macrophages. Some ink also sits in fibroblasts and is trapped among collagen fibres.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: thứ này nằm ở lớp nào, và tế bào có tiêu được nó không?', 'Ask: which layer is it in, and can cells digest it?') },
        keyPoints: [
          { svg: figNeedle, alt: q('Mực ở trung bì.', 'Ink in the dermis.'), text: q('Mực nằm dưới lớp da hay thay.', 'Ink lies beneath the layer that renews.') },
          { svg: figRelay, alt: q('Thay ca.', 'Taking shifts.'), text: q('Tế bào mới nhặt lại mực của tế bào cũ.', 'New cells pick up the old cells’ ink.') },
          { svg: figRisk, alt: q('Kim bẩn.', 'A dirty needle.'), text: q('Kim dùng chung có thể truyền bệnh qua máu.', 'A shared needle can pass on blood diseases.') }
        ],
        links: [
          { lesson: 'b11-immunity', note: q('Con đã biết đại thực bào nuốt kẻ lạ. Hạt mực là một “kẻ lạ” mà nó không tiêu nổi.', 'You know macrophages swallow intruders. Ink is an intruder they cannot digest.') },
          { lesson: 'b11-circulation', note: q('Con đã biết máu đi khắp cơ thể. Vì vậy kim dính máu người khác là đường lây bệnh.', 'You know blood reaches everywhere. So a needle with someone’s blood is a route for disease.') }
        ]
      },
      practice: {
        questions: [
          mc('b11tt-p1', 'find-error',
            q('Bạn nói: “Da mình thay hoài mà. Kì thật mạnh vài tháng là hình xăm trôi hết.” Nhầm ở đâu?', 'A friend says, “Skin keeps renewing. Scrub hard for a few months and a tattoo washes off.” Where is the slip?'),
            [
              [q('Phải kì bằng nước nóng, vì mực xăm là chất béo giống như mỡ heo nên chỉ tan ra khi gặp nước thật nóng', 'You need hot water, since tattoo ink is a fat like lard and just melts when the water is really hot'), q('Mực xăm có chảy ra khi con tắm nước ấm không?', 'Does a tattoo run in a warm shower?')],
              [q('Không nhầm', 'There is no slip'), q('Người xăm có tắm mỗi ngày không?', 'Do tattooed people shower daily?')],
              [q('Da không hề thay', 'Skin never renews'), q('Vảy da bong ra là gì?', 'Then what are skin flakes?')],
              [q('Lớp hay thay là lớp ngoài; mực nằm sâu hơn', 'The layer that renews is the outer one; the ink lies deeper'), q('Kì mạnh chỉ làm trầy lớp ngoài.', 'Hard scrubbing just grazes the top.'), true]
            ],
            q('Các loại kem “xoá xăm tại nhà” có thể chứa acid mạnh, gây phỏng và sẹo mà mực vẫn còn.', '“Home removal” creams may hold strong acid: burns and scars, with the ink still there.'),
            { svg: figP1, alt: q('Cánh tay và vết kì.', 'An arm and scrub marks.') }),
          mc('b11tt-p2', 'what-if',
            q('Năm 2018, các nhà khoa học diệt hết đại thực bào ở mảng da xăm của chuột. Hình xăm ra sao?', 'In 2018 scientists killed every macrophage in a tattooed patch of mouse skin. What happened to the tattoo?'),
            [
              [q('Biến mất trong một ngày', 'It vanished in a day'), q('Tế bào chết thì hạt mực đi đâu?', 'When a cell dies, where do its grains go?')],
              [q('Đổi màu', 'It changed colour'), q('Hạt mực có bị thay bằng hạt khác không?', 'Were the grains swapped for others?')],
              [q('Gần như y nguyên, vì tế bào mới tới nhặt lại hạt mực', 'Almost unchanged, as new cells came and picked the grains up'), q('Đó là bằng chứng của chuyện chuyền tay.', 'This is the evidence for the hand-over.'), true],
              [q('Lan ra khắp mình chuột, vì không còn ai canh giữ nên mực chảy theo lông tới tận chót đuôi', 'It spread over the whole mouse: with no guards left the ink ran along the fur to the tip of the tail'), q('Hạt mực có tự bơi được không?', 'Can a grain of ink swim?')]
            ],
            q('Nhóm này gợi ý: vừa bắn laser vừa chặn tế bào mới thì có thể xoá sạch hơn. Đó mới là ý tưởng, chưa thành cách chữa.', 'The team suggested laser plus blocking new cells might clear ink better. It is an idea so far, not a treatment.'),
            { svg: figP2, alt: q('Đại thực bào bị gạch.', 'A crossed-out macrophage.') }),
          mc('b11tt-p3', 'explain',
            q('Hình dán nước ở cánh tay bong sau vài ngày, dù con không kì. Vì sao?', 'A water transfer on your arm comes off in a few days, even unscrubbed. Why?'),
            [
              [q('Vì keo hết hạn', 'The glue expired'), q('Hình mới mua có bong không?', 'Does a fresh one come off too?')],
              [q('Nó bám trên tế bào chết, lớp này bong ra mỗi ngày', 'It clings to dead cells, which flake off every day'), q('Bong theo từng mảng nhỏ, bắt đầu từ mép.', 'It goes in small patches, from the edges.'), true],
              [q('Vì đại thực bào ăn mất', 'Macrophages ate it'), q('Trên mặt da có đại thực bào không?', 'Are there macrophages on the surface?')],
              [q('Vì màu trong hình dán sợ mồ hôi nên cứ mỗi lần con chạy là nó tự rút vào trong tĩnh mạch để trốn', 'Because its colours fear sweat, so each time you run they slip into your veins to hide'), q('Tĩnh mạch có đổi màu không?', 'Do your veins change colour?')]
            ],
            q('Muốn vui một bữa tiệc thì hình dán là vừa đẹp: hết tiệc vài hôm là da sạch lại.', 'For one party a transfer is just right: a few days later the skin is clean.'),
            { svg: figP3, alt: q('Hình dán ngôi sao.', 'A star transfer.') }),
          {
            id: 'b11tt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Máy xăm đâm kim 80 lần mỗi giây. Vẽ một nét mất 15 giây thì kim đâm bao nhiêu lần?', 'A tattoo machine jabs 80 times a second. One line takes 15 seconds. How many jabs is that?'),
            figure: { svg: figP4, alt: q('Kim xăm và các lần đâm.', 'A needle and its jabs.') },
            answer: 1200, tolerance: 0, unit: q('lần', 'jabs'),
            commonErrors: [
              { value: 95, feedback: q('Con cộng. Mỗi giây đều có chừng ấy lần đâm.', 'You added. Every second has that many jabs.') },
              { value: 72000, feedback: q('Con đổi thêm ra phút. Cả hai số đều đã theo giây.', 'You converted to minutes as well. Both numbers are already in seconds.') }
            ],
            wrongFeedback: q('Một giây 80 lần, hai giây bao nhiêu?', '80 in one second; how many in two?'),
            hint: q('80 nhân 15.', '80 times 15.'),
            explain: q('Ngần ấy vết thương nhỏ cho một nét. Vì vậy kim và mực phải vô trùng.', 'That many tiny wounds for a single line. That is why needle and ink must be sterile.')
          },
          {
            id: 'b11tt-p5', type: 'order', kind: 'predict',
            prompt: q('Hành trình của hạt mực: xếp thứ tự.', 'The journey of an ink grain: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Kim đưa mực xuống trung bì', 'The needle carries ink to the dermis') },
              { text: q('Đại thực bào nuốt hạt mực', 'A macrophage swallows the grain') },
              { text: q('Nó già, chết và nhả mực', 'It ages, dies and lets go') },
              { text: q('Tế bào mới nuốt lại', 'A new cell swallows it again') }
            ],
            wrongFeedback: q('Phải có người nhả thì mới có người nhặt.', 'Somebody must drop it before another picks it up.'),
            hint: q('Vào, nuốt, nhả, nuốt lại.', 'In, swallowed, dropped, swallowed.'),
            explain: q('Vòng này lặp suốt đời người mang hình xăm.', 'This loop repeats for the wearer’s whole life.')
          },
          mc('b11tt-p6', 'compute',
            q('Một hình xăm cần 8 lần laser, lần sau cách lần trước 6 tuần. Từ lần đầu tới lần cuối là bao lâu?', 'A tattoo needs 8 laser sessions, each 6 weeks after the last. How long from the first to the final one?'),
            [
              [q('42 tuần', '42 weeks'), q('8 lần thì có 7 khoảng nghỉ.', '8 sessions have 7 gaps.'), true],
              [q('48 tuần', '48 weeks'), q('Con đếm dư một khoảng nghỉ.', 'You counted one gap too many.')],
              [q('14 tuần', '14 weeks'), q('Con cộng số lần với số tuần.', 'You added sessions to weeks.')],
              [q('54 tuần', '54 weeks'), q('Con đếm dư hai khoảng nghỉ.', 'You counted two gaps too many.')]
            ],
            q('Gần một năm, đau và tốn tiền hơn nhiều so với lúc xăm. Mà nhiều hình vẫn còn vết mờ.', 'Nearly a year, more painful and far dearer than the tattoo itself. And many still leave a shadow.'),
            { svg: figP6, alt: q('Tờ lịch.', 'A calendar.') })
        ]
      },
      apply: {
        intro: q('Cây kim may ở giờ ra chơi, trò tâng bóng, và cái tên trên cánh tay.', 'A sewing needle at break, a keep-it-up game, and a name on an arm.'),
        questions: [
          mc('b11tt-a1', 'real-world',
            q('Giờ ra chơi, một nhóm bạn tự xăm cho nhau bằng kim may và mực bút bi, dùng chung một cây kim. Họ rủ con. Con làm gì?', 'At break some classmates are tattooing each other with a sewing needle and pen ink, all sharing one needle. They invite you. What do you do?'),
            [
              [q('Từ chối, khuyên dừng ngay, và báo thầy cô để các bạn được đưa đi khám', 'Refuse, tell them to stop now, and tell a teacher so they get to a clinic'), q('Báo không phải là mách lẻo khi có máu và kim chung.', 'Telling is not snitching when blood and a shared needle are involved.'), true],
              [q('Tham gia, vì mực bút bi con viết mỗi ngày mà có sao đâu, vậy thì đưa vô da cũng hiền lành y như viết lên giấy', 'Join in: you write with pen ink daily and nothing happens, so under the skin it must be just as harmless as on paper'), q('Giấy có mạch máu không?', 'Does paper have blood vessels?')],
              [q('Hơ kim qua bật lửa rồi làm', 'Pass the needle through a lighter first'), q('Mực và tay có sạch theo không?', 'Are the ink and hands clean as well?')],
              [q('Quay phim lại', 'Film it'), q('Đoạn phim có chặn được máu lây không?', 'Would a video stop blood-borne disease?')]
            ],
            q('Đã lỡ dùng chung kim: rửa bằng xà phòng và nước, tới bệnh viện ngay trong ngày. Có thuốc ngừa HIV phải uống trong 72 giờ, càng sớm càng tốt.', 'Already shared a needle? Wash with soap and water and go to hospital that same day. Medicine to prevent HIV must start within 72 hours, the sooner the better.'),
            { svg: figA1, alt: q('Kim may và cây bút.', 'A sewing needle and a pen.') }),
          mc('b11tt-a2', 'connect',
            q('Đội tâng bóng: ai mệt thì ra, người mới vào đỡ ngay, quả bóng không chạm đất suốt cả buổi. Giống điều gì trong bài?', 'In a keep-it-up game, tired players step out, fresh ones step in, and the ball never lands all afternoon. What in the lesson is this like?'),
            [
              [q('Laser đập vụn hạt mực', 'A laser shattering grains'), q('Quả bóng có bị vỡ không?', 'Does the ball break?')],
              [q('Lớp da ngoài bong ra', 'The outer skin flaking off'), q('Quả bóng có rơi ra ngoài không?', 'Does the ball drop out?')],
              [q('Kim đưa mực xuống', 'A needle carrying ink down'), q('Có ai đang ném bóng vào không?', 'Is someone throwing a ball in?')],
              [q('Tế bào này thay tế bào kia mà mực vẫn ở yên chỗ cũ', 'Cells take turns while the ink stays where it was'), q('Người chơi là tế bào, bóng là hạt mực.', 'Players are cells; the ball is the ink.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người chơi chuyền bóng có chủ ý. Tế bào chỉ nhặt thứ rơi ngay cạnh mình.', 'The picture breaks at one point: players pass on purpose. A cell just picks up what falls beside it.'),
            { svg: figA2, alt: q('Hai người tâng bóng.', 'Two players and a ball.') }),
          {
            id: 'b11tt-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn cùng lớp định trốn nhà đi xăm tên người yêu: “Sau này chán thì xoá, công nghệ giờ xịn lắm.” Con nói gì?', 'A classmate plans to sneak off and get a sweetheart’s name tattooed: “If I get bored I’ll remove it, the tech is great now.” What do you say?'),
            figure: { svg: figA3, alt: q('Cánh tay và trái tim.', 'An arm and a heart.') },
            points: [
              q('Không chê tình cảm của bạn, nhưng khuyên đợi.', 'Respect the feeling, but advise waiting.'),
              q('Nói thật về xoá: nhiều lần, đau, tốn tiền, có thể để lại sẹo hoặc vết mờ.', 'Be honest about removal: many sessions, pain, cost, maybe a scar or shadow.'),
              q('Đưa cách khác: vòng tay, hình dán; sau này đủ tuổi thì chọn nơi vô trùng.', 'Offer another way: a bracelet or transfer; when old enough, pick a sterile studio.')
            ],
            model: q('Mình hiểu bạn thương người ta thật. Mà xoá xăm không như xoá bảng đâu: bắn laser cả năm, đau, mắc tiền, có khi còn sẹo. Tiệm chịu xăm lén cho tụi mình thì kim chắc gì sạch. Hay làm cặp vòng tay đi. Đủ tuổi mà còn muốn, mình đi coi tiệm đàng hoàng với bạn.', 'I can see you really care. But removal is not like wiping a board: a year of laser, pain, a lot of money, maybe a scar. And a shop that inks us in secret may not have clean needles. How about matching bracelets? If you still want it when you are old enough, I will help you find a proper studio.'),
            explain: q('Chỗ xăm đỏ lan rộng, có mủ, sốt hoặc nổi hạch đau là dấu hiệu nhiễm trùng: đi khám ngay.', 'Spreading redness, pus, fever or sore lumps nearby mean infection: see a doctor at once.')
          }
        ],
        mission: q('Chấm một chấm bằng bút lông rửa được lên mu bàn tay và một chấm ở mặt trong cánh tay. Mỗi tối ghi độ đậm từ 0 tới 5. Mấy ngày thì mất? Chấm nào mất trước, vì sao?', 'Make a dot with a washable marker on the back of your hand and one inside your forearm. Each evening score its darkness from 0 to 5. How many days until it goes? Which goes first, and why?')
      },
      review: {
        cards: [
          { id: 'b11tt-r1', front: q('Mực xăm nằm ở lớp da nào?', 'Which skin layer holds tattoo ink?'), back: q('Trung bì.', 'The dermis.') },
          { id: 'b11tt-r2', front: q('Tế bào nào nuốt mực?', 'Which cells swallow the ink?'), back: q('Đại thực bào.', 'Macrophages.') },
          { id: 'b11tt-r3', front: q('Đại thực bào chết thì mực ra sao?', 'What happens to the ink when one dies?'), back: q('Tế bào mới nuốt lại.', 'A new cell swallows it.') },
          { id: 'b11tt-r4', front: q('Laser xoá xăm làm gì?', 'What does a removal laser do?'), back: q('Đập hạt mực thành mảnh nhỏ cho cơ thể dọn.', 'Shatters grains so the body can clear them.') },
          { id: 'b11tt-r5', front: q('Dùng chung kim nguy ở đâu?', 'Why is a shared needle dangerous?'), back: q('Lây viêm gan và HIV qua máu.', 'It spreads hepatitis and HIV through blood.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
