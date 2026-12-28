/* Lesson: b11-sleep — Giấc ngủ, adenosine và nhịp sinh học (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-sleep/night-lab'].model, D = M.draw;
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
  function moon(x) { return '<path d="M' + x + ',38 Q' + (x - 26) + ',46 ' + (x - 22) + ',70 Q' + (x - 14) + ',92 ' + (x + 12) + ',86 Q' + (x - 8) + ',76 ' + (x - 8) + ',60 Q' + (x - 8) + ',46 ' + x + ',38 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>'; }
  function sun(x) { return ball(x, 65, 13, '#fde047') + path('M' + x + ',46 V38 M' + x + ',84 V92 M' + (x - 19) + ',65 H' + (x - 27) + ' M' + (x + 19) + ',65 H' + (x + 27), OR, 4); }
  function bed(x) { return path('M' + x + ',44 V92 M' + x + ',80 H' + (x + 66) + ' V92', '#b45309', 5) + ball(x + 15, 66, 8, '#fed7aa') + rect(x + 26, 62, 38, 14, '#93c5fd', 6); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(sun(86) + moon(146) + sep(176) + big(288, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPile = centred(rect(60, 72, 18, 20, '#fdba74') + rect(88, 56, 18, 36, '#fb923c') + rect(116, 38, 18, 54, OR), 103);
  var figClock = centred(ball(86, 65, 28, '#fff') + path('M86,65 V46 M86,65 L98,73', BL, 4), 114);
  var figLight = centred(rect(60, 36, 34, 56, '#1e293b', 6) + rect(66, 44, 22, 36, '#e0f2fe', 1) + path('M104,50 L122,44 M106,65 H126 M104,80 L122,86', '#38bdf8', 4), 107);

  /* learning part 2 */
  var figDeep = centred(path('M56,65 Q68,26 80,65 Q92,104 104,65 Q116,26 128,65 Q140,104 152,65', BL, 5), 96);
  var figRem = centred(path('M58,64 Q90,92 122,64 M70,74 L64,83 M90,79 V89 M110,74 L116,83', INK, 4) + path('M74,48 H106 M80,42 L73,48 L80,54 M100,42 L107,48 L100,54', OR, 3), 110);
  var figRounds = centred(path('M56,46 V86 H72 V52 H88 V78 H104 V48 H120 V66 H136 V44 H158', BL, 5), 93);

  /* learning part 3 */
  var figFile = centred(rect(60, 38, 50, 54, '#e2e8f0', 3) + path('M60,56 H110 M60,74 H110 M80,47 H90 M80,65 H90 M80,83 H90', INK, 3), 115);
  var figRepair = centred(rect(64, 34, 22, 58, '#fde68a', 1) + path('M64,46 H74 M64,58 H78 M64,70 H74 M64,82 H78', INK, 3) + path('M108,88 V42 M100,51 L108,41 L116,51', GN, 5), 110);

  /* questions */
  var figC1 = card('<path d="M88,52 L104,34 L106,54 Z" fill="#64748b" stroke="' + INK + '" stroke-width="3"/><path d="M54,74 L66,68 Q74,50 98,50 Q120,52 134,74 L148,72 L138,82 L130,92 L126,80 Q110,72 92,80 Q76,82 66,76 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/><circle cx="78" cy="64" r="3" fill="' + INK + '"/>' + sep(168) + big(284, 84, '?', RED, 54), 126);
  var figC2 = card(bed(60) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figP1 = card(rect(60, 40, 56, 50, '#fff', 4) + path('M60,54 H116', RD, 5) + path('M70,66 H78 M84,66 H92 M98,66 H106 M70,78 H78 M84,78 H92', INK, 4) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figP2 = card(path('M82,34 V46', INK, 3) + '<path d="M66,64 Q68,46 82,46 Q96,46 98,64 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + path('M70,74 L64,86 M82,74 V90 M94,74 L100,86', '#eab308', 4) + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figP3 = card(ball(76, 46, 11, '#fed7aa') + rect(64, 60, 24, 32, '#86efac', 7) + rect(106, 48, 34, 34, '#fff', 17) + path('M123,65 V54 M123,65 L131,69', BL, 3) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figP4 = card(moon(84) + sep(116) + big(258, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 42, 52, 46, '#1e293b', 6) + path('M72,56 H84 M72,74 H84 M94,56 H102 M94,74 H102', '#4ade80', 4) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figA1 = card(path('M58,82 V62 H72 L82,44 H112 L122,62 H140 V82 Z', INK, 4) + ball(78, 84, 8, GY) + ball(122, 84, 8, GY) + sep(160) + big(280, 84, '?', RED, 54), 126);
  var figA2 = card(path('M58,46 H126 V60 H58 Z', RD, 5) + path('M64,60 V92 H120 V60', INK, 4) + rect(82, 70, 20, 22, '#cbd5e1', 1) + sep(146) + big(273, 84, '?', RED, 54), 126);
  var figA3 = card(rect(62, 34, 36, 58, '#1e293b', 6) + rect(68, 42, 24, 38, '#fff', 1) + path('M73,52 H87 M73,62 H83', BL, 3) + sep(118) + big(259, 84, '?', RED, 54), 126);
  var figSummary = centred(path('M56,46 V86 H72 V52 H88 V78 H104 V48 H120 V66 H136 V44 H158', BL, 5), 93);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-sleep',
    version: 1,
    minutes: 45,
    summary: q('Thức lâu thì adenosine dồn lại, đồng hồ trong não báo giờ: hai thứ ấy làm con buồn ngủ. Khi ngủ, não cất kí ức, cơ thể lớn lên.', 'Adenosine piles up while you wake and the brain’s clock tells the hour: both bring sleep. Asleep, the brain files memories and you grow.'),
    terms: [q('ngủ sâu', 'deep sleep'), q('ngủ mơ (REM)', 'REM sleep'), q('nhịp sinh học', 'circadian rhythm'), q('củng cố trí nhớ', 'memory consolidation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'SỰ THẬT THÚ VỊ Official', verified: '2026-12-27', title: q('Tại sao chúng ta phải ngủ?', 'Why do we have to sleep? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=WdNAnCUJr0o' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Lợi ích của một đêm ngon giấc (tiếng Anh)', 'The benefits of a good night’s sleep'), url: 'https://www.youtube.com/watch?v=gedoSfZvBgE' }
    ],
    steps: {
      hook: {
        scenario: q('Hai bạn cùng học 20 từ mới, cùng được hỏi lại sau 12 giờ. Một bạn học buổi sáng rồi chơi cả ngày. Bạn kia học buổi tối rồi đi ngủ.', 'Two friends each learn 20 new words and are tested 12 hours later. One studies in the morning and plays all day. The other studies in the evening and goes to bed.'),
        prompt: q('Ai nhớ nhiều hơn?', 'Who remembers more?'),
        figure: { svg: figHook, alt: q('Mặt trời và mặt trăng.', 'A sun and a moon.') },
        options: [
          { text: q('Bạn học buổi sáng, vì đầu óc còn tươi', 'The morning one, whose mind was fresh') },
          { text: q('Như nhau, vì cùng chờ 12 giờ', 'The same, as both waited 12 hours') },
          { text: q('Bạn học buổi tối', 'The evening one') }
        ],
        answer: 2,
        reveal: q('Nhiều thí nghiệm cho kết quả nghiêng về bạn đi ngủ. Lúc ngủ, não phát lại những điều vừa học và chuyển chúng sang chỗ cất lâu dài. Lúc thức, chuyện mới cứ đổ vào, chen lấn chuyện cũ. Vì vậy ngủ là một phần của việc học, chứ không phải giờ nghỉ học.', 'Many experiments favour the one who slept. In sleep the brain replays what it has just learned and moves it to lasting storage. Awake, new things keep pouring in and jostle the old. So sleep is part of studying, not time off from it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-sleep/night-lab',
        tasks: [
          { id: 'b11sl-t1', auto: true, text: q('Mở Vì đâu buồn ngủ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What makes you sleepy. Get 4 cases right on the first guess.') },
          { id: 'b11sl-t2', auto: true, text: q('Mở Đang ở đâu trong đêm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where in the night. Get 4 cases right on the first guess.') },
          { id: 'b11sl-t3', auto: false, text: q('Ghi giờ ngủ và giờ dậy ba đêm liền. Đêm nào ngủ nhiều nhất, hôm sau con thấy sao? Kể rồi đánh dấu.', 'Note when you fall asleep and wake for three nights. After the longest night, how did you feel? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai sức kéo vào giấc ngủ', 'Two pulls towards sleep'), items: [
              { svg: figPile, alt: q('Ba cột cao dần.', 'Three bars growing taller.'), text: q('Não càng làm việc càng tích **adenosine**. Thức **càng lâu**, chất ấy càng nhiều, con càng **buồn ngủ**. Ngủ thì nó **vơi đi**.', 'A working brain builds up **adenosine**. The **longer** you wake, the more there is and the **sleepier** you feel. Sleep **clears** it.') },
              { svg: figClock, alt: q('Một chiếc đồng hồ.', 'A clock.'), text: q('Sâu trong não có **đồng hồ** chừng **24 giờ**. Trời tối, nó cho tiết **melatonin**: tín hiệu “đêm rồi”.', 'Deep in the brain is a **clock** of about **24 hours**. When it gets dark it releases **melatonin**: the signal for night.') },
              { svg: figLight, alt: q('Điện thoại phát sáng.', 'A glowing phone.'), text: q('**Ánh sáng mạnh** buổi tối làm melatonin ra **trễ**. Nắng **buổi sáng** thì chỉnh đồng hồ cho **đúng giờ**.', '**Bright light** in the evening **delays** melatonin. **Morning** sun sets the clock **right**.') }
          ] },
          { type: 'check', question: mc('b11sl-c1', 'predict',
            q('Cá heo sống dưới nước nhưng phải ngoi lên thở. Nó ngủ bằng cách nào?', 'Dolphins live underwater yet must surface to breathe. How do they sleep?'),
            [
              [q('Nó nín thở ngủ say một mạch tám tiếng dưới đáy biển rồi sáng ra mới ngoi lên thở', 'They hold their breath, sleep eight hours on the seabed and come up in the morning'), q('Cá heo nín thở được mấy phút?', 'How many minutes can a dolphin hold its breath?')],
              [q('Từng nửa bộ não thay phiên ngủ', 'Half the brain at a time'), q('Nửa còn thức lo chuyện ngoi lên thở.', 'The waking half takes care of surfacing.'), true],
              [q('Nó không cần ngủ', 'They need no sleep'), q('Có loài thú nào bỏ hẳn được giấc ngủ không?', 'Does any mammal go wholly without sleep?')],
              [q('Nó bò lên bờ mỗi đêm giống như con rùa biển, ngủ trên bãi cát tới sáng rồi mới về', 'They crawl ashore each night like sea turtles and sleep on the sand until morning'), q('Con có thấy cá heo mắc cạn có ổn không?', 'Does a stranded dolphin do well?')]
            ],
            q('Chịu khó tới mức chia đôi bộ não chứ không bỏ ngủ: giấc ngủ hẳn phải rất cần. Nhiều loài chim cũng ngủ kiểu này.', 'Splitting the brain rather than giving up sleep: it must matter a great deal. Many birds do the same.'),
            { svg: figC1, alt: q('Một con cá heo.', 'A dolphin.') }) },
          { type: 'chain', title: q('Một đêm đi qua mấy chặng', 'A night in stages'), items: [
              { svg: figDeep, alt: q('Sóng chậm và cao.', 'Slow, tall waves.'), text: q('**Ngủ sâu**: sóng não **chậm, cao**. Con khó bị đánh thức nhất. Phần này nhiều ở **đầu đêm**.', '**Deep sleep**: **slow, tall** brain waves. You are hardest to wake. There is more of it **early in the night**.') },
              { svg: figRem, alt: q('Mắt nhắm, mũi tên qua lại.', 'A shut eye with arrows to and fro.'), text: q('**Ngủ mơ (REM)**: mắt đảo nhanh, não **bận rộn gần như lúc thức**. Phần lớn giấc mơ **sống động** nằm ở đây.', '**REM sleep**: eyes dart and the brain is **almost as busy as awake**. Most **vivid** dreams happen here.') },
              { svg: figRounds, alt: q('Đường lên xuống mấy lần.', 'A line going up and down.'), text: q('Mỗi vòng chừng **90 phút**, một đêm **4 tới 6 vòng**. Càng về sáng, phần **ngủ mơ** càng **dài**.', 'Each round takes about **90 minutes**, with **4 to 6 rounds** a night. Towards dawn the **dreaming** part gets **longer**.') }
          ] },
          { type: 'check', question: mc('b11sl-c2', 'explain',
            q('Trong mơ con chạy trốn con cọp, chạy hết sức. Vậy mà chân con ngoài đời vẫn nằm yên. Vì sao?', 'In a dream you flee a tiger, running with all your might. Yet your real legs lie still. Why?'),
            [
              [q('Vì mền nặng', 'Because of a heavy blanket'), q('Trời nóng không đắp mền thì sao?', 'And on a hot night with no blanket?')],
              [q('Vì chân đã ngủ trước', 'Because the legs fell asleep first'), q('Chân có tự ngủ riêng được không?', 'Can legs sleep on their own?')],
              [q('Vì lúc mơ, não tạm khoá lệnh tới cơ', 'Because while dreaming the brain blocks orders to the muscles'), q('Nhờ khoá ấy mà con không ngã khỏi giường.', 'That lock keeps you from falling out of bed.'), true],
              [q('Vì trong mơ con chạy rất chậm nên chân ngoài đời chỉ nhúc nhích một chút rất khó thấy', 'Because you run so slowly in dreams that your real legs move just a little, hard to notice'), q('Mơ bay lên trời thì tay con có vẫy không?', 'If you dream of flying, do your arms flap?')]
            ],
            q('Đôi khi con tỉnh rồi mà khoá chưa mở: nằm cứng đờ vài phút, thấy như bị đè. Người ta gọi là bóng đè. Đáng sợ nhưng tự hết.', 'Sometimes you wake before the lock opens: you lie stiff for a minute or so, as if pressed down. It is called sleep paralysis: scary, but it passes.'),
            { svg: figC2, alt: q('Người đang ngủ.', 'Someone asleep.') }) },
          { type: 'chain', title: q('Ngủ để làm gì', 'What sleep is for'), items: [
              { svg: figFile, alt: q('Ngăn tủ đựng hồ sơ.', 'A filing cabinet.'), text: q('Lúc ngủ, não **ôn lại** việc trong ngày và **củng cố trí nhớ**: từ vựng, bản nhạc, cú đá bóng.', 'Asleep, the brain **goes over** the day and **strengthens memory**: words, a tune, a football kick.') },
              { svg: figRepair, alt: q('Cây thước và mũi tên lên.', 'A ruler and an upward arrow.'), text: q('Trong ngủ sâu, **hormone tăng trưởng** tiết ra nhiều. Cơ thể **sửa chữa** và **lớn lên**.', 'In deep sleep plenty of **growth hormone** is released. The body **repairs itself** and **grows**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Người ta vẫn chưa hiểu hết vì sao phải ngủ. Nhu cầu mỗi người cũng khác nhau: có người 8 giờ đã đủ, có người cần 10.', 'We still do not fully know why we sleep. Needs differ too: some do well on 8 hours, others need 10.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: đã thức bao lâu, đồng hồ trong người đang chỉ mấy giờ?', 'Ask: how long awake, and what time does the body clock say?') },
        keyPoints: [
          { svg: figPile, alt: q('Cột cao dần.', 'Growing bars.'), text: q('Thức càng lâu, adenosine càng nhiều.', 'The longer awake, the more adenosine.') },
          { svg: figClock, alt: q('Đồng hồ.', 'A clock.'), text: q('Đồng hồ trong não và ánh sáng định giờ ngủ.', 'The brain’s clock and light set bedtime.') },
          { svg: figFile, alt: q('Tủ hồ sơ.', 'A filing cabinet.'), text: q('Ngủ giúp cất kí ức và lớn lên.', 'Sleep files memories and helps you grow.') }
        ],
        links: [
          { lesson: 'b11-synapse', note: q('Con đã biết chất hoá học ở synapse làm nơron bớt hay thêm hưng phấn. Adenosine là một chất như vậy, nó làm não chậm lại.', 'You know chemicals at synapses excite or calm neurons. Adenosine is one of them, and it slows the brain.') },
          { lesson: 'b11-nerve', note: q('Con đã biết não gửi lệnh theo dây thần kinh tới cơ. Bài này xem lúc mơ thì lệnh ấy bị chặn lại.', 'You know the brain sends orders along nerves to muscles. This lesson sees them blocked during dreams.') }
        ]
      },
      practice: {
        questions: [
          mc('b11sl-p1', 'find-error',
            q('Bạn con tính: “Cả tuần ngủ năm tiếng, chủ nhật ngủ bù một ngày là huề!” Nhầm ở đâu?', 'Your friend reckons, “Five hours a night all week, then sleep all Sunday, and we are even!” Where is the slip?'),
            [
              [q('Phải ngủ bù vào thứ bảy chứ không phải chủ nhật, vì thứ bảy não mới chịu mở kho nhớ', 'You must catch up on Saturday, not Sunday, as that is when the brain opens its store'), q('Não có biết hôm nay là thứ mấy không?', 'Does the brain know what day it is?')],
              [q('Không nhầm, thiếu bao nhiêu bù bấy nhiêu', 'No slip: pay back what you owe'), q('Bài học hôm thứ ba có quay lại vào chủ nhật không?', 'Does Tuesday’s lesson return on Sunday?')],
              [q('Ngủ bù làm mập', 'Catching up makes you fat'), q('Bạn ấy đang nói về cân nặng à?', 'Was your friend talking about weight?')],
              [q('Người bớt mệt, nhưng cả tuần lơ mơ thì không lấy lại được', 'You feel better, but the foggy week is gone'), q('Ngủ nướng còn làm tối chủ nhật khó ngủ.', 'A long lie-in also makes Sunday night harder.'), true]
            ],
            q('Ngủ bù một chút vẫn hơn không. Tốt nhất là giờ dậy cuối tuần chỉ trễ hơn ngày thường chừng một tiếng.', 'A little catching up beats none. Best keep weekend waking within about an hour of school days.'),
            { svg: figP1, alt: q('Tờ lịch.', 'A calendar.') }),
          mc('b11sl-p2', 'what-if',
            q('Nếu con để đèn trần sáng trưng suốt đêm khi ngủ thì sao?', 'What if you leave a bright ceiling light on all night while you sleep?'),
            [
              [q('Con sẽ mơ thấy ban ngày', 'You will dream of daytime'), q('Giấc mơ có chép y nguyên căn phòng không?', 'Do dreams copy the room exactly?')],
              [q('Không sao vì mắt đã nhắm', 'No matter, since your eyes are shut'), q('Nhắm mắt lại nhìn về phía đèn, con thấy gì?', 'Shut your eyes and face a lamp. What do you see?')],
              [q('Con dễ ngủ chập chờn hơn', 'Your sleep is likely to be more broken'), q('Ánh sáng lọt qua mí, báo cho não là trời còn sáng.', 'Light leaks through the lids and tells the brain it is day.'), true],
              [q('Con sẽ ngủ sâu hơn mọi khi, vì ánh sáng làm ấm phòng mà phòng ấm thì ai cũng dễ ngủ', 'You will sleep deeper than ever, as light warms the room and warmth helps all to sleep'), q('Đêm nóng con có ngủ ngon không?', 'Do you sleep well on hot nights?')]
            ],
            q('Sợ tối thì dùng đèn ngủ nhỏ, ánh vàng cam, để sát sàn. Vậy là đủ thấy đường mà não vẫn biết là đêm.', 'If the dark scares you, use a small orange night light near the floor. You can see your way and the brain still knows it is night.'),
            { svg: figP2, alt: q('Đèn trần đang sáng.', 'A bright ceiling light.') }),
          mc('b11sl-p3', 'explain',
            q('Hồi tiểu học, bạn ấy chín giờ là gục. Lên lớp 8, mười một giờ vẫn tỉnh, sáng gọi mãi không dậy. Phần lớn là vì đâu?', 'In primary school your friend dropped off at nine. In grade 8 they are awake at eleven and impossible to wake. What is much of the reason?'),
            [
              [q('Vì bạn ấy lười và muốn cãi lời cha mẹ, chỉ cần la thật to vài hôm là lại ngủ sớm ngay', 'Because they are lazy and defiant; a few days of loud scolding will bring early nights back'), q('Sao tuổi này ở nước nào cũng vậy?', 'Why is it so at this age in every country?')],
              [q('Vì tới tuổi dậy thì, đồng hồ trong người chạy trễ đi', 'Because at puberty the body clock shifts later'), q('Melatonin bắt đầu tiết muộn hơn hồi nhỏ.', 'Melatonin begins to flow later than in childhood.'), true],
              [q('Vì ăn nhiều hơn', 'Because they eat more'), q('Bữa tối có quyết định giờ ngủ không?', 'Does supper set the hour of sleep?')],
              [q('Vì xương dài ra', 'Because their bones grow'), q('Xương dài có báo giờ cho não không?', 'Do bones tell the brain the time?')]
            ],
            q('Nhưng tuổi này vẫn cần ngủ nhiều hơn người lớn. Cất điện thoại sớm và ra nắng buổi sáng giúp kéo đồng hồ sớm lại.', 'Yet this age still needs more sleep than adults. Putting the phone away early and getting morning sun help pull the clock back.'),
            { svg: figP3, alt: q('Bạn học sinh và chiếc đồng hồ.', 'A student and a clock.') }),
          {
            id: 'b11sl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Con cần 9 giờ ngủ mỗi đêm. Năm đêm đi học, đêm nào cũng chỉ ngủ 7 giờ. Tới sáng thứ bảy con thiếu tổng cộng mấy giờ?', 'You need 9 hours of sleep a night. On five school nights you get just 7 each time. How many hours are you short by Saturday morning?'),
            figure: { svg: figP4, alt: q('Mặt trăng.', 'A moon.') },
            answer: 10, tolerance: 0, unit: q('giờ', 'hours'),
            commonErrors: [
              { value: 2, feedback: q('Đó là thiếu của một đêm. Có mấy đêm?', 'That is one night’s shortage. How many nights?') },
              { value: 35, feedback: q('Đó là số giờ đã ngủ. Đề hỏi số giờ thiếu.', 'That is how long you slept. How much was missing?') }
            ],
            wrongFeedback: q('Tính thiếu của một đêm trước.', 'Find one night’s shortage first.'),
            hint: q('9 − 7 = 2 giờ mỗi đêm, có 5 đêm.', '9 − 7 = 2 hours a night, for 5 nights.'),
            explain: q('2 × 5 = 10 giờ, hơn cả một đêm ngủ. Vì vậy tới cuối tuần con hay cáu và học trước quên sau.', '2 × 5 = 10 hours, more than a whole night. No wonder you are cross and forgetful by the weekend.')
          },
          {
            id: 'b11sl-p5', type: 'order', kind: 'predict',
            prompt: q('Vòng ngủ đầu tiên của một đêm diễn ra thế nào? Xếp thứ tự.', 'How does the first round of the night go? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nằm nhắm mắt, còn nghe tiếng quạt', 'Lying with eyes shut, still hearing the fan') },
              { text: q('Ngủ nông, một tiếng động là giật mình', 'Light sleep: one noise and you start') },
              { text: q('Ngủ sâu, gọi khó dậy', 'Deep sleep: hard to wake') },
              { text: q('Giấc mơ đầu tiên, khá ngắn', 'The first dream, quite short') }
            ],
            wrongFeedback: q('Từ nông tới sâu rồi mới mơ.', 'From light to deep, and then the dream.'),
            hint: q('Nhắm mắt, nông, sâu, mơ.', 'Shut eyes, light, deep, dream.'),
            explain: q('Mơ xong lại quay về ngủ nông, và vòng mới bắt đầu. Giữa các vòng con hay trở mình hoặc tỉnh vài giây mà không nhớ.', 'After the dream you go back to light sleep and a new round begins. Between rounds you often turn over or wake for seconds without recalling it.')
          },
          mc('b11sl-p6', 'compute',
            q('Giả sử mỗi vòng ngủ dài đúng 90 phút. Con ngủ thiếp lúc 23 giờ và ngủ trọn 6 vòng. Lúc đó là mấy giờ sáng?', 'Suppose each round of sleep lasts exactly 90 minutes. You drop off at 23h and sleep 6 full rounds. What time in the morning is it?'),
            [
              [q('8 giờ sáng', '8 a.m.'), q('540 phút là chín tiếng, cộng vào lúc đi ngủ.', '540 minutes is nine hours, added to your bedtime.'), true],
              [q('9 giờ sáng', '9 a.m.'), q('Đó là thời gian đã ngủ. Con bắt đầu lúc mấy giờ?', 'That is how long you slept. When did you start?')],
              [q('14 giờ', '14h'), q('Con đã trừ. Ngủ xong thì trễ hơn hay sớm hơn?', 'You subtracted. Is waking later or earlier than bedtime?')],
              [q('5 giờ sáng', '5 a.m.'), q('Con lấy mỗi vòng một tiếng. Vòng dài bao nhiêu?', 'You took an hour a round. How long is each?')]
            ],
            q('Thật ra vòng ngủ mỗi người mỗi khác, từ 80 tới 120 phút. Đừng canh từng phút, cứ ngủ đủ giờ là được.', 'In truth rounds vary from person to person, from 80 to 120 minutes. Do not time them; just get enough hours.'),
            { svg: figP6, alt: q('Đồng hồ điện tử.', 'A digital clock.') })
        ]
      },
      apply: {
        intro: q('Chuyến xe đêm, quán phở đóng cửa, và tin nhắn lúc một giờ sáng.', 'A night drive, a closed pho shop, and a text at one in the morning.'),
        questions: [
          mc('b11sl-a1', 'real-world',
            q('Khuya, cả nhà đi xe về quê. Con thấy ba cầm lái mà cứ gật gù, xe hơi lệch làn. Con làm gì?', 'Late at night you are driving to the countryside. You see Dad nodding at the wheel, the car drifting out of lane. What do you do?'),
            [
              [q('Nói ngay, xin ba tấp vào chỗ an toàn ngủ một lát', 'Speak up at once and ask to stop somewhere safe for a nap'), q('Gật gù vài giây là xe đã chạy cả trăm mét.', 'In a few seconds’ nod a car covers a hundred metres.'), true],
              [q('Mở nhạc thật to và hạ kính xuống cho gió lùa vào, vậy là ba tỉnh ngủ chạy tiếp tới nơi', 'Turn the music right up and open the windows, and Dad will stay awake all the way there'), q('Nhạc to có làm vơi cơn buồn ngủ đã tích lại không?', 'Does loud music drain the sleepiness built up?')],
              [q('Im lặng kẻo ba giận', 'Keep quiet so Dad is not cross'), q('Ba giận với cả nhà bị nạn, cái nào nặng hơn?', 'Which is worse: a cross Dad or a crash?')],
              [q('Ngủ tiếp cho đỡ sợ', 'Go back to sleep'), q('Lúc đó còn ai canh đường không?', 'Then who would be watching the road?')]
            ],
            q('Ngủ gật khi lái xe nguy hiểm chẳng kém say rượu. Dừng, ngủ chừng 20 phút, uống nước rồi mới đi, hay đổi người lái.', 'Dozing at the wheel is about as dangerous as drink-driving. Stop, nap for about 20 minutes, have some water, then go on or change drivers.'),
            { svg: figA1, alt: q('Chiếc xe hơi.', 'A car.') }),
          mc('b11sl-a2', 'connect',
            q('Quán phở đóng cửa lúc nửa đêm. Khách không thấy gì, nhưng bên trong người ta xếp lại kho, bỏ đồ thừa, ghi sổ. Sáng ra bán trơn tru. Giống điều gì trong bài?', 'A pho shop shuts at midnight. Customers see nothing, but inside they sort the store, throw out leftovers and do the books. Morning runs smoothly. What in the lesson is this like?'),
            [
              [q('Đồng hồ trong người chạy trễ', 'A body clock running late'), q('Quán có mở cửa trễ không?', 'Did the shop open late?')],
              [q('Caffeine chen ngang', 'Caffeine barging in'), q('Có ai phá giấc ở đây không?', 'Is anyone spoiling the rest here?')],
              [q('Cơ bị khoá lúc mơ', 'Muscles locked in dreams'), q('Người trong quán đứng yên hay đang làm việc?', 'Are they still, or at work?')],
              [q('Lúc con ngủ, não lọc và cất những điều đã học trong ngày', 'As you sleep, the brain sifts and stores what the day taught you'), q('Bên ngoài im ắng, bên trong rất bận.', 'Quiet outside, very busy inside.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: quán có thể thuê người dọn ban ngày. Còn não thì chưa ai tìm ra cách làm việc ấy mà không ngủ.', 'The picture breaks at one point: a shop could hire cleaners by day. Nobody has found how a brain can do this without sleep.'),
            { svg: figA2, alt: q('Quán ăn đóng cửa.', 'A closed shop.') }),
          {
            id: 'b11sl-a3', type: 'open', kind: 'explain',
            prompt: q('Một giờ sáng, bạn thân nhắn: “Mai thi rồi, tụi mình thức học tới sáng luôn đi!” Con nhắn lại gì?', 'At one in the morning your best friend texts, “Exam tomorrow, let us study right through till dawn!” What do you text back?'),
            figure: { svg: figA3, alt: q('Tin nhắn trên điện thoại.', 'A text on a phone.') },
            points: [
              q('Hiểu bạn đang lo.', 'Show that you see they are worried.'),
              q('Nói rõ: ngủ thì mới nhớ được bài.', 'Say plainly that sleep is what makes it stick.'),
              q('Đưa ra kế hoạch gọn cho sáng mai.', 'Offer a small plan for the morning.')
            ],
            model: q('Mình cũng lo muốn xỉu nè. Mà giờ học thêm vô đầu chẳng được bao nhiêu, mai lại lơ mơ đọc sai đề. Ngủ đi, não nó cất bài giùm mình. Sáu giờ mình gọi bạn, hai đứa ôn lại một trang công thức thôi nha. Tắt máy đây!', 'I am worried sick too. But little more will go in now, and tomorrow we would be foggy and misread the questions. Go to sleep; the brain files it for us. I will call you at six and we will go over one page of formulas. Phone off!'),
            explain: q('Khó ngủ nhiều tuần liền, hay ngáy to rồi ngưng thở, hoặc thấy buồn bã kéo dài thì nói với người lớn để đi khám.', 'If you sleep badly for weeks, snore loudly with pauses in breath, or feel low for a long time, tell an adult and see a doctor.')
          }
        ],
        mission: q('Một tuần thử ba việc: cất điện thoại trước khi ngủ một tiếng, tắt đèn trần, ra nắng mười phút buổi sáng. Mỗi sáng chấm điểm tỉnh táo từ 1 tới 5. So với tuần trước.', 'For a week try three things: phone away an hour before bed, ceiling light off, ten minutes of morning sun. Score your alertness from 1 to 5 each morning. Compare with the week before.')
      },
      review: {
        cards: [
          { id: 'b11sl-r1', front: q('Chất nào tích lại khi con thức lâu?', 'What builds up the longer you are awake?'), back: q('Adenosine.', 'Adenosine.') },
          { id: 'b11sl-r2', front: q('Melatonin báo điều gì?', 'What does melatonin signal?'), back: q('Báo với cơ thể là trời đã tối.', 'That night has come.') },
          { id: 'b11sl-r3', front: q('Phần nào nhiều ở đầu đêm, phần nào nhiều về sáng?', 'Which stage is common early, and which near dawn?'), back: q('Đầu đêm ngủ sâu, về sáng ngủ mơ.', 'Deep sleep early, dreaming near dawn.') },
          { id: 'b11sl-r4', front: q('Vì sao ngủ là một phần của việc học?', 'Why is sleep part of studying?'), back: q('Lúc ngủ, não củng cố trí nhớ.', 'In sleep the brain strengthens memory.') },
          { id: 'b11sl-r5', front: q('Tuổi 13 tới 18 cần ngủ mấy giờ?', 'How long should ages 13 to 18 sleep?'), back: q('8 tới 10 giờ mỗi đêm.', '8 to 10 hours a night.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
