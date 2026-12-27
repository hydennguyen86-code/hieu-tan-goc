/* Lesson: p12-magnetic-force — Lực từ tác dụng lên dây dẫn mang dòng điện, cảm ứng từ (Vật lí 12, Chương III, Bài 15). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-magnetic-force/force-lab'].model, D = M.draw;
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
  function hand(x, y) { return tile(x - 16, y - 8, 34, 34, '#fcd9b6') + path('M' + (x - 10) + ',' + (y - 8) + ' V' + (y - 28) + ' M' + (x + 1) + ',' + (y - 8) + ' V' + (y - 32) + ' M' + (x + 12) + ',' + (y - 8) + ' V' + (y - 28), INK, 8) + path('M' + (x - 10) + ',' + (y - 6) + ' V' + (y - 27) + ' M' + (x + 1) + ',' + (y - 6) + ' V' + (y - 31) + ' M' + (x + 12) + ',' + (y - 6) + ' V' + (y - 27), '#fcd9b6', 5); }
  function gap(x, y) { return tile(x - 62, y - 28, 34, 56, RED) + tile(x + 28, y - 28, 34, 56, '#2563eb') + big(x - 45, y + 9, 'N', '#fff', 24) + big(x + 45, y + 9, 'S', '#fff', 24); }
  function wireEnd(x, y, out) { return dot(x, y, 13, '#fbbf24') + (out ? dot(x, y, 4, INK) : path('M' + (x - 5) + ',' + (y - 5) + ' L' + (x + 5) + ',' + (y + 5) + ' M' + (x + 5) + ',' + (y - 5) + ' L' + (x - 5) + ',' + (y + 5), INK, 4)); }
  function cell(x, y) { return tile(x - 17, y - 32, 34, 64, '#facc15') + tile(x - 7, y - 42, 14, 10, '#94a3b8'); }
  function fan(x, y) { return [[0, -22], [19, 11], [-19, 11]].map(function (p) { return '<ellipse cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" rx="14" ry="14" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>'; }).join('') + dot(x, y, 8, '#475569'); }
  function speaker(x, y) { return tile(x - 34, y - 20, 22, 40, '#475569') + '<path d="M' + (x - 10) + ',' + (y - 16) + ' L' + (x + 22) + ',' + (y - 44) + ' V' + (y + 44) + ' L' + (x - 10) + ',' + (y + 16) + ' Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>'; }
  function frame(x, y) { return path('M' + (x - 26) + ',' + (y - 30) + ' H' + (x + 26) + ' V' + (y + 30) + ' H' + (x - 26) + ' Z', '#b45309', 8); }
  function plug(x, y) { return tile(x - 18, y - 16, 36, 32, '#475569') + path('M' + (x + 20) + ',' + (y - 8) + ' H' + (x + 36) + ' M' + (x + 20) + ',' + (y + 8) + ' H' + (x + 36), INK, 5); }

  var figHook = card(cell(84, 56) + tile(62, 90, 44, 20, '#94a3b8') + path('M84,10 H38 V100 M84,10 H130 V100', '#b45309', 7) + path('M158,40 Q190,62 158,84 M158,84 L176,84 M158,84 L164,66', RED, 6) + big(316, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPush = card(gap(96, 62) + wireEnd(96, 40, false) + go(96, 60, 96, 106, RED) + sep(188) + gap(294, 62) + wireEnd(294, 88, true) + go(294, 68, 294, 20, RED), 124);
  var figLeft = card(hand(66, 62) + go(20, 104, 20, 30, '#b45309') + sep(130) + path('M170,62 H270', '#b45309', 9) + go(200, 62, 244, 62, '#fff') + go(220, 50, 220, 16, RED) + wireEnd(330, 62, false), 124);
  var figFormula = card(big(200, 78, 'F = B·I·L', INK, 48), 124);

  /* learning part 2 */
  var figTesla = card(big(134, 76, 'B = F/(I·L)', INK, 34) + sep(262) + big(330, 78, '1 T', BLUE, 40), 124);
  var figRange = card(tile(40, 98, 48, 10, '#60a5fa') + tile(150, 74, 48, 34, '#facc15') + tile(260, 16, 48, 92, '#ef4444') + dot(64, 72, 18, '#38bdf8') + path('M20,110 H380', INK, 4), 124);
  var figTurn = card(tile(16, 34, 34, 56, RED) + big(33, 71, 'N', '#fff', 24) + tile(162, 34, 34, 56, '#2563eb') + big(179, 71, 'S', '#fff', 24) + path('M76,62 H136', '#b45309', 6) + wireEnd(76, 62, false) + wireEnd(136, 62, true) + go(76, 80, 76, 114, RED) + go(136, 44, 136, 10, RED) + sep(216) + path('M336,36 Q268,20 262,78 M262,78 L278,66 M262,78 L250,62', INK, 7), 126);

  /* learning part 3 */
  var figFan = card(fan(74, 56) + path('M74,92 V112', INK, 6) + sep(136) + frame(204, 62) + sep(272) + path('M296,84 V46 H332 M332,46 V84', '#2563eb', 7) + dot(300, 88, 12, '#334155') + dot(344, 88, 12, '#334155'), 124);
  var figSpeaker = card(speaker(74, 62) + go(116, 46, 152, 46, RED) + go(152, 78, 116, 78, RED) + sep(186) + path('M214,62 Q232,10 250,62 Q268,114 286,62 Q304,10 322,62 Q340,114 358,62', BLUE, 7), 124);

  /* questions */
  var figC1 = card(path('M66,8 V54 M146,8 V54 M66,54 H146', '#b45309', 7) + tile(82, 74, 48, 34, RED) + big(106, 100, 'N', '#fff', 24) + big(326, 84, '?', RED, 54), 126);
  var figC2 = card(frame(80, 62) + go(130, 48, 170, 48, INK) + go(170, 78, 130, 78, INK) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(go(24, 24, 222, 24, '#0f766e') + go(24, 100, 222, 100, '#0f766e') + path('M50,62 H196', '#b45309', 13) + go(90, 62, 152, 62, '#fff') + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(gap(96, 62) + wireEnd(96, 62, true) + path('M186,46 H216 M216,46 L206,36 M186,78 H216 M186,78 L196,88', INK, 6) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(speaker(76, 62) + path('M130,62 Q142,24 154,62 Q166,100 178,62 Q190,24 202,62', BLUE, 6) + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(gap(96, 62) + path('M96,14 V110', '#b45309', 10) + big(200, 72, '15 A', INK, 28) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(path('M40,62 H200', '#b45309', 12) + go(120, 74, 120, 112, INK) + go(120, 50, 120, 12, RED) + big(326, 84, '?', RED, 54), 126);
  var figA1 = card(fan(66, 58) + path('M36,30 Q66,62 98,92', '#f472b6', 13) + sep(130) + fire(178, 92, 1.4) + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(path('M56,14 V110', '#a16207', 14) + go(130, 34, 74, 34, INK) + sep(160) + path('M206,14 V110', '#a16207', 14) + go(236, 96, 236, 34, INK) + big(330, 84, '?', RED, 54), 126);
  var figA3 = card(cell(66, 66) + path('M66,20 H112 V110 H66', '#b45309', 7) + sep(142) + fire(192, 92, 1.4) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(gap(80, 62) + wireEnd(80, 40, false) + go(80, 60, 80, 106, RED) + sep(168) + big(284, 74, 'F = B·I·L', INK, 36), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-magnetic-force',
    version: 1,
    minutes: 45,
    summary: q('Từ trường đẩy vào dây có dòng điện. Con tìm hướng đẩy bằng bàn tay trái, tính độ lớn, rồi thấy nó làm quay quạt và rung loa ra sao.', 'A magnetic field pushes on a wire with current. Find the direction with your left hand, work out the size, then see how it spins fans and shakes speakers.'),
    terms: [q('lực từ', 'magnetic force'), q('cảm ứng từ (tesla)', 'magnetic flux density (tesla)'), q('quy tắc bàn tay trái', 'left-hand rule')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Vũ Tuấn Anh - Vật Lý', verified: '2026-12-27', title: q('Vật lí 12, Bài 15: Lực từ, cảm ứng từ', 'Grade 12 physics: magnetic force and flux density (Vietnamese)'), url: 'https://www.youtube.com/watch?v=D-kzTbOIPv4' },
      { kind: 'video', lang: 'en', source: 'The Organic Chemistry Tutor', verified: '2026-12-27', title: q('Lực từ lên dây dẫn (tiếng Anh)', 'Magnetic Force on a Current Carrying Wire'), url: 'https://www.youtube.com/watch?v=nv28Cp-ILJ0' }
    ],
    steps: {
      hook: {
        scenario: q('Anh con gắn một nam châm tròn dưới đáy cục pin, rồi uốn sợi dây đồng úp lên. Buông tay ra, sợi dây quay tít, không cần động cơ nào.', 'Your brother puts a round magnet under a cell and sets a bent copper wire over it. He lets go and the wire whirls round, with no motor in sight.'),
        prompt: q('Cái gì làm sợi dây quay?', 'What makes the wire spin?'),
        figure: { svg: figHook, alt: q('Pin, nam châm và sợi dây đồng quay.', 'A cell, a magnet and a spinning copper wire.') },
        options: [
          { text: q('Nam châm hút sợi dây chạy vòng vòng', 'The magnet pulls the wire round and round') },
          { text: q('Pin nóng thổi khí làm quay sợi dây', 'Warm air from the cell blows it round') },
          { text: q('Từ trường đẩy vào dòng điện trong dây', 'The field pushes on current in the wire') }
        ],
        answer: 2,
        reveal: q('Đồng không bị nam châm hút. Nhưng dây chạm hai đầu pin nên có dòng điện chạy qua, và dòng điện này nằm trong từ trường. Từ trường đẩy ngang vào hai bên dây, một bên tới, một bên lui, nên cả sợi dây quay.', 'Magnets do not pull copper. But the wire touches both ends of the cell, so current flows through it inside the magnet’s field. The field pushes the two sides sideways, one forward and one back, so the whole wire turns.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-magnetic-force/force-lab',
        tasks: [
          { id: 'p12mg-t1', auto: true, text: q('Mở Bàn tay trái. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Left hand. Get 4 cases right on the first guess.') },
          { id: 'p12mg-t2', auto: true, text: q('Mở Lực lớn cỡ nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How big a force. Get 4 cases right on the first guess.') },
          { id: 'p12mg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong nhà con có bao nhiêu món đồ có động cơ điện?', 'Answer for yourself, then tick: how many things at home have an electric motor?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ trường đẩy dòng điện', 'A field pushes a current'), items: [
              { svg: figPush, alt: q('Dây giữa hai cực bị đẩy xuống, đẩy lên.', 'A wire between poles pushed down, then up.'), text: q('Dây có dòng điện trong từ trường chịu **lực từ**. Đảo chiều dòng điện thì lực **đảo chiều**.', 'A wire carrying current in a field feels a **magnetic force**. Reverse the current and the force **reverses**.') },
              { svg: figLeft, alt: q('Bàn tay trái; dòng điện, từ trường và lực.', 'A left hand; current, field and force.'), text: q('**Bàn tay trái**: từ trường xuyên vào lòng bàn tay, bốn ngón theo dòng điện, **ngón cái chỉ lực**.', '**Left hand**: the field enters the palm, four fingers follow the current, and the **thumb shows the force**.') },
              { svg: figFormula, alt: q('Công thức F = B·I·L.', 'The formula F = B·I·L.'), text: q('Dây **vuông góc** với từ trường: **F = B·I·L**. Nếu lệch góc α thì nhân thêm sin α; nằm dọc thì bằng 0.', 'Wire at **right angles** to the field: **F = B·I·L**. At an angle α multiply by sin α; along the field it is 0.') }
          ] },
          { type: 'check', question: mc('p12mg-c1', 'predict',
            q('Treo một đoạn dây đồng giữa hai cực của nam châm chữ U, rồi đóng mạch cho dòng điện chạy qua. Đoạn dây thế nào?', 'A piece of copper wire hangs between the poles of a U-shaped magnet. You close the circuit so current flows. What does the wire do?'),
            [
              [q('Nằm yên, vì đồng không bị nam châm hút', 'It hangs still, as magnets ignore copper'), q('Lúc chưa có điện thì vậy. Còn khi có dòng điện?', 'True with no current. And once it flows?')],
              [q('Văng sang một bên rồi giữ ở đó', 'It swings aside and stays there'), q('Từ trường đẩy vào dòng điện đang chạy trong dây.', 'The field pushes on the current in the wire.'), true],
              [q('Bị cực Bắc hút tới dính chặt', 'The north pole pulls it in until it sticks'), q('Lực này hướng về phía cực từ, hay vuông góc?', 'Does this force point to a pole, or at right angles?')],
              [q('Tự xoắn lại thành một lò xo', 'It twists itself up into a spring'), q('Lực đẩy đều dọc đoạn dây thì dây có xoắn không?', 'If each part is pushed equally, does it twist?')]
            ],
            q('Đảo hai đầu pin, dây văng về phía ngược lại. Người ta dùng chuyện này để làm động cơ.', 'Swap the battery ends and it swings the other way. This is what motors are built on.'),
            { svg: figC1, alt: q('Đoạn dây treo phía trên cực nam châm.', 'A wire hanging over a magnet pole.') }) },
          { type: 'chain', title: q('Đo từ trường mạnh yếu', 'Measuring field strength'), items: [
              { svg: figTesla, alt: q('B = F/(I·L), đơn vị tesla.', 'B = F/(I·L), in teslas.'), text: q('**Cảm ứng từ B** đo bằng **tesla (T)**: 1 T đẩy 1 m dây mang dòng 1 A bằng lực 1 N.', '**Flux density B** is measured in **teslas (T)**: 1 T pushes 1 m of wire carrying 1 A with 1 N.') },
              { svg: figRange, alt: q('Ba cột: Trái Đất, nam châm tủ lạnh, máy MRI.', 'Three bars: Earth, a fridge magnet, an MRI scanner.'), text: q('Trái Đất khoảng **50 µT**, nam châm tủ lạnh khoảng **5 mT**, máy MRI tới **3 T**. Hình không theo tỉ lệ.', 'Earth is about **50 µT**, a fridge magnet about **5 mT**, an MRI scanner up to **3 T**. The picture is not to scale.') },
              { svg: figTurn, alt: q('Khung dây, một cạnh lên một cạnh xuống.', 'A coil, one side up and one side down.'), text: q('Trong **khung dây**, hai cạnh có dòng ngược chiều nên một bên bị đẩy lên, một bên bị đẩy xuống: khung **quay**.', 'In a **coil**, the two sides carry opposite currents, so one is pushed up and one down: it **turns**.') }
          ] },
          { type: 'check', question: mc('p12mg-c2', 'explain',
            q('Trong động cơ điện một chiều có bộ phận cứ nửa vòng lại đảo chiều dòng điện trong khung dây. Vì sao phải đảo?', 'A direct-current motor has a part that reverses the current in its coil every half turn. Why reverse it?'),
            [
              [q('Để pin đỡ hao điện hơn', 'So the battery drains less'), q('Đảo chiều có làm dòng điện nhỏ đi không?', 'Does reversing make the current smaller?')],
              [q('Để khung dây khỏi bị nóng', 'So the coil will not heat up'), q('Dòng chạy chiều nào thì dây cũng nóng như nhau.', 'A wire heats the same either way.')],
              [q('Để lực luôn đẩy quay một chiều', 'So the push always turns it one way'), q('Qua nửa vòng, hai cạnh đổi chỗ; không đảo thì bị kéo ngược lại.', 'After half a turn the sides swap; without it they would be pulled back.'), true],
              [q('Để nam châm khỏi mất từ tính', 'So the magnet keeps its strength'), q('Khung dây quay có làm nam châm yếu đi không?', 'Does a turning coil weaken the magnet?')]
            ],
            q('Bộ phận đó gọi là cổ góp. Động cơ xe đạp điện đời mới dùng mạch điện tử để đảo dòng thay cho nó.', 'That part is the commutator. Newer e-bike motors use electronics to do the switching instead.'),
            { svg: figC2, alt: q('Khung dây và dòng điện đổi chiều.', 'A coil and a current that reverses.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figFan, alt: q('Quạt, khung dây, xe điện.', 'A fan, a coil, an electric bike.'), text: q('**Động cơ điện**: quạt, máy giặt, xe điện đều quay nhờ lực từ lên các khung dây.', '**Electric motors**: fans, washing machines and e-bikes all turn by magnetic force on coils.') },
              { svg: figSpeaker, alt: q('Loa và sóng âm.', 'A speaker and a sound wave.'), text: q('**Loa**: lực từ đẩy kéo cuộn dây gắn vào màng, làm màng rung thành tiếng.', '**Speakers**: the force pushes and pulls a coil on the cone, and the shaking cone makes sound.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Công thức này dùng cho đoạn dây thẳng trong từ trường đều. Từ trường gần nam châm thật thay đổi theo chỗ, nên kết quả chỉ gần đúng.', 'The formula is for a straight wire in an even field. Near a real magnet the field varies from place to place, so results are approximate.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Dây bị đẩy và công thức F = B·I·L.', 'A wire being pushed and the formula F = B·I·L.') },
        keyPoints: [
          { svg: figPush, alt: q('Từ trường đẩy dòng điện.', 'A field pushes a current.'), text: q('Dây có dòng điện trong từ trường thì bị đẩy.', 'A wire with current in a field gets pushed.') },
          { svg: figLeft, alt: q('Bàn tay trái.', 'Left hand.'), text: q('Bàn tay trái cho hướng: ngón cái là lực.', 'The left hand gives direction: thumb is force.') },
          { svg: figFormula, alt: q('Độ lớn.', 'Size.'), text: q('F = B·I·L khi dây vuông góc với từ trường.', 'F = B·I·L when wire and field are at right angles.') }
        ],
        links: [
          { lesson: 'p12-magnetic-field', note: q('Từ trường có hướng, và vẽ bằng đường sức từ.', 'A field has a direction and is drawn with field lines.') }
        ]
      },
      practice: {
        questions: [
          mc('p12mg-p1', 'find-error',
            q('Tú nói: “Dây dài, dòng điện lớn, từ trường mạnh, nên lực từ chắc chắn lớn.” Nhìn hình, Tú quên điều gì?', 'Tu says: “Long wire, big current, strong field, so the force must be large.” Look at the picture. What did Tu forget?'),
            [
              [q('Dây đồng thì không bao giờ chịu lực', 'Copper never feels any force at all'), q('Dây đồng treo giữa hai cực có văng đi không?', 'Did the hanging copper wire swing?')],
              [q('Dòng càng lớn thì lực càng nhỏ', 'A bigger current means less force'), q('F = B·I·L: I tăng thì F tăng hay giảm?', 'In F = B·I·L, if I grows, what does F do?')],
              [q('Từ trường chỉ tác dụng lên nam châm', 'A field acts on magnets and nothing else'), q('Hai dây có dòng điện đặt gần nhau có đẩy, hút không?', 'Do two wires with currents push or pull?')],
              [q('Sợi dây song song với từ trường', 'The wire runs parallel to the field'), q('Góc bằng 0 thì lực bằng 0, dù các số khác lớn tới đâu.', 'At an angle of 0 the force is 0, however large the rest.'), true]
            ],
            q('Người thiết kế động cơ luôn đặt dây vuông góc với từ trường để không phí chút lực nào.', 'Motor designers set the wires at right angles to the field, so none of the push is wasted.'),
            { svg: figP1, alt: q('Dây dẫn nằm giữa các đường sức.', 'A wire among the field lines.') }),
          mc('p12mg-p2', 'what-if',
            q('Một đoạn dây giữa hai cực nam châm đang bị đẩy lên. Con đảo cả hai đầu pin lẫn hai cực nam châm. Lực từ bây giờ thế nào?', 'A wire between two magnet poles is being pushed up. You swap both the battery ends and the magnet poles. What is the force like now?'),
            [
              [q('Đẩy xuống, mạnh gấp đôi', 'Pushed down, twice as hard'), q('Đảo chiều có làm số A hay số T lớn hơn không?', 'Does reversing make the amps or teslas larger?')],
              [q('Biến mất vì hai lần đảo huỷ nhau', 'Gone, since the two swaps cancel'), q('Dây còn vuông góc với từ trường không?', 'Is the wire still at right angles to the field?')],
              [q('Vẫn đẩy lên y như lúc đầu', 'Still pushed up, just as before'), q('Đảo một lần thì ngược, đảo lần nữa thì về như cũ.', 'One swap flips it; the second flips it back.'), true],
              [q('Đẩy ngang về phía cực Bắc', 'Pushed sideways, to the north pole'), q('Lực từ có bao giờ hướng dọc theo từ trường không?', 'Does this force ever point along the field?')]
            ],
            q('Nhờ vậy, máy trộn hay máy khoan dùng cuộn dây thay nam châm vẫn quay một chiều với điện xoay chiều.', 'That is why mixers and drills, with coils in place of magnets, turn one way on alternating current.'),
            { svg: figP2, alt: q('Dây giữa hai cực và hai lần đảo.', 'A wire between poles, and two swaps.') }),
          mc('p12mg-p3', 'explain',
            q('Trong loa có cuộn dây nhỏ gắn vào màng giấy, đặt giữa nam châm. Dòng điện âm thanh đổi chiều hàng trăm lần mỗi giây. Vì sao loa kêu?', 'Inside a speaker a small coil is fixed to a paper cone and sits in a magnet. The sound current reverses hundreds of times a second. Why does it make sound?'),
            [
              [q('Cuộn dây nóng lên làm khí nổ lách tách', 'The coil heats up and the air crackles'), q('Loa bị nóng có làm ra đúng giọng hát không?', 'Would mere heating copy a singer’s voice?')],
              [q('Lực từ đổi chiều, làm màng rung theo', 'The force flips and shakes the cone'), q('Màng đẩy và kéo không khí, tạo thành sóng âm.', 'The cone pushes and pulls the air, making sound waves.'), true],
              [q('Nam châm tự rung khi có dòng điện', 'The magnet itself hums with current'), q('Nam châm nặng và gắn cứng, còn cuộn dây thì sao?', 'The magnet is heavy and fixed. What about the coil?')],
              [q('Dòng điện bay thẳng ra tới tai mình', 'The current flies straight to your ear'), q('Thứ tới tai con là dòng điện hay sóng trong không khí?', 'What reaches your ear: current, or waves in air?')]
            ],
            q('Tai nghe cũng vậy, chỉ nhỏ hơn. Vì thế tai nghe hút được kẹp giấy.', 'Headphones work the same way, just smaller. That is why they can pick up a paper clip.'),
            { svg: figP3, alt: q('Loa và dòng điện lên xuống.', 'A speaker and a current going up and down.') }),
          {
            id: 'p12mg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đoạn dây dài 20 cm mang dòng 15 A, đặt vuông góc với từ trường 2 T. Lực từ lên dây là bao nhiêu niutơn?', 'A wire 20 cm long carries 15 A at right angles to a 2 T field. What is the force on it, in newtons?'),
            figure: { svg: figP4, alt: q('Dây giữa hai cực nam châm.', 'A wire between magnet poles.') },
            answer: 6, tolerance: 0, unit: q('N', 'N'),
            commonErrors: [
              { value: 600, feedback: q('Con đã đổi xăng-ti-mét ra mét chưa?', 'Did you change centimetres to metres?') },
              { value: 37, feedback: q('Ba số này phải nhân với nhau hay cộng?', 'Should these three be multiplied or added?') }
            ],
            wrongFeedback: q('Đổi chiều dài ra mét trước.', 'First change the length to metres.'),
            hint: q('F = B·I·L.', 'F = B·I·L.'),
            explain: q('20 cm là một phần năm mét. 2 × 15 = 30, rồi 30 : 5 = 6 N, bằng sức nặng của một chai nước nhỏ.', '20 cm is a fifth of a metre. 2 × 15 = 30, then 30 : 5 = 6 N, about the weight of a small bottle of water.')
          },
          {
            id: 'p12mg-p5', type: 'order', kind: 'predict',
            prompt: q('Con đo cảm ứng từ của một nam châm bằng cân điện tử. Xếp thứ tự các bước.', 'You measure the field of a magnet with a digital scale. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đặt nam châm lên cân, bấm cho cân về 0', 'Put the magnet on the scale and set it to 0') },
              { text: q('Kẹp cố định đoạn dây ở giữa hai cực', 'Clamp the wire so it sits between the poles') },
              { text: q('Cho dòng điện chạy, đọc số gam hiện ra', 'Turn the current on and read the grams shown') },
              { text: q('Đổi gam ra niutơn, rồi chia cho I và L', 'Change grams to newtons, then divide by I and L') }
            ],
            wrongFeedback: q('Muốn số gam chỉ do lực từ thì phải làm gì đầu tiên?', 'To make the grams show just the magnetic force, what comes first?'),
            hint: q('Về 0, kẹp dây, bật điện, tính.', 'Zero, clamp, switch on, work out.'),
            explain: q('Nam châm đẩy dây thì dây cũng đẩy lại nam châm, nên cân đo được lực. Đó là định luật III Newton.', 'The magnet pushes the wire and the wire pushes back, so the scale feels it. That is Newton’s third law.')
          },
          mc('p12mg-p6', 'compute',
            q('Thanh đồng dài 50 cm, khối lượng 20 g, nằm ngang và vuông góc với từ trường 100 mT. Lấy g = 10 m/s². Dòng điện bao nhiêu thì lực từ vừa đủ nâng nó lên?', 'A copper rod 50 cm long, mass 20 g, lies level at right angles to a 100 mT field. Take g = 10 m/s². What current just lifts it?'),
            [
              [q('4 A', '4 A'), q('Trọng lượng 200 mN, mỗi ampe cho 50 mN.', 'It weighs 200 mN, and each amp gives 50 mN.'), true],
              [q('40 A', '40 A'), q('Đổi lại 20 g ra kilôgam thử xem.', 'Try changing 20 g to kilograms again.')],
              [q('1 A', '1 A'), q('Con nhân hay chia cho chiều dài?', 'Did you multiply or divide by the length?')],
              [q('20 A', '20 A'), q('Đó mới là số gam. Trọng lượng là bao nhiêu?', 'That is just the grams. What is the weight?')]
            ],
            q('Mỗi ampe: 100 mT × nửa mét = 50 mN. 200 : 50 = 4. Tàu đệm từ cũng nâng bằng lực từ, nhưng dùng từ trường mạnh hơn nhiều.', 'Each amp: 100 mT × half a metre = 50 mN. 200 : 50 = 4. Maglev trains also lift by magnetic force, with far stronger fields.'),
            { svg: figP6, alt: q('Thanh đồng, trọng lực và lực từ.', 'A copper rod, its weight and the lift.') })
        ]
      },
      apply: {
        intro: q('Quạt bị kẹt, cánh cửa, và sợi dây quay trên cục pin.', 'A jammed fan, a door, and a wire spinning on a cell.'),
        questions: [
          mc('p12mg-a1', 'real-world',
            q('Khăn bị cuốn vào quạt điện, cánh kẹt cứng, quạt kêu ù ù và có mùi khét. Con làm gì trước tiên?', 'A cloth gets caught in an electric fan. The blades jam, it hums and smells of burning. What do you do first?'),
            [
              [q('Rút phích cắm, rồi mới gỡ khăn', 'Unplug it, then free the cloth'), q('Động cơ kẹt hút dòng rất lớn, dây quấn nóng nhanh.', 'A jammed motor draws a large current and overheats fast.'), true],
              [q('Dùng tay kéo mạnh khăn ra ngay', 'Pull the cloth out hard at once'), q('Khăn vừa ra thì cánh quạt làm gì với tay con?', 'Once it is free, what will the blades do to your hand?')],
              [q('Bật số lớn nhất cho quạt tự quay', 'Turn it up high so it frees itself'), q('Thêm điện vào động cơ đang kẹt thì nó nóng thêm hay bớt?', 'More power into a jammed motor: hotter or cooler?')],
              [q('Đứng chờ nó tự nhả khăn ra thôi', 'Wait for it to let the cloth go'), q('Mùi khét cho thấy điều gì đang xảy ra?', 'What does the burning smell tell you?')]
            ],
            q('Khi quay, động cơ tự tạo ra điện áp ngược để hạn dòng. Đứng yên thì mất phần này nên dòng tăng vọt. Có lửa thì báo người lớn, đừng tạt nước.', 'A turning motor makes a back voltage that limits its current. Stopped, it loses that and the current soars. If there are flames, call an adult and never use water.'),
            { svg: figA1, alt: q('Quạt bị khăn quấn và nóng lên.', 'A fan caught in cloth and heating up.') }),
          mc('p12mg-a2', 'connect',
            q('Đẩy cửa thẳng góc với cánh cửa thì cửa quay dễ. Đẩy dọc theo mép cửa, về phía bản lề, thì mạnh mấy cửa cũng không nhúc nhích. Giống ý nào trong bài?', 'Push a door squarely and it swings easily. Push along its edge, towards the hinge, and it will not budge however hard you try. Which idea here is like that?'),
            [
              [q('Từ trường mạnh gấp đôi thì lực gấp đôi', 'Twice the field gives twice the force'), q('Trong ví dụ, độ mạnh hay hướng đẩy thay đổi?', 'In the example, does strength or direction change?')],
              [q('Đảo dòng điện thì lực đảo chiều', 'Reverse the current and the force flips'), q('Ví dụ có đẩy ngược lại không?', 'Does the example push the opposite way?')],
              [q('Dây dài hơn thì lực lớn hơn', 'A longer wire feels a larger force'), q('Cánh cửa trong ví dụ có dài thêm không?', 'Does the door in the example get longer?')],
              [q('Lực từ tuỳ theo góc đặt dây', 'The force depends on the wire’s angle'), q('Vuông góc thì lớn nhất, nằm dọc thì bằng 0.', 'Largest at right angles, 0 when along it.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cửa đi theo tay đẩy, còn dây dẫn bị đẩy vuông góc với cả dòng điện lẫn từ trường.', 'The picture breaks at one point: a door follows your hand, while a wire is pushed at right angles to both current and field.'),
            { svg: figA2, alt: q('Hai kiểu đẩy cánh cửa.', 'Two ways of pushing a door.') }),
          {
            id: 'p12mg-a3', type: 'open', kind: 'explain',
            prompt: q('Em con xem video làm dây đồng tự quay trên cục pin. Em định dùng pin sạc lithium của đồ chơi và để dây quay cả buổi. Con khuyên em thế nào, và vì sao?', 'Your sibling saw a video of copper wire spinning on a cell. They plan to use a rechargeable lithium cell from a toy and leave it spinning all afternoon. What do you advise, and why?'),
            figure: { svg: figA3, alt: q('Pin nối thẳng với dây đồng và lửa.', 'A cell joined straight to copper wire, and fire.') },
            points: [
              q('Dây đồng nối thẳng hai đầu pin là chập mạch.', 'Copper joining both ends is a short circuit.'),
              q('Dòng rất lớn làm nóng; pin lithium có thể cháy.', 'The large current heats it; lithium may catch fire.'),
              q('Dùng pin AA, chạy vài giây, có người lớn.', 'Use an AA cell, a few seconds, with an adult.')
            ],
            model: q('Em đừng dùng pin sạc lithium. Dây đồng nối thẳng hai đầu pin là chập mạch, dòng rất lớn làm dây và pin nóng bỏng; pin lithium có thể phồng, cháy. Muốn thử thì dùng pin AA thường, có người lớn, chạy vài giây rồi gỡ dây ra ngay.', 'Do not use a lithium cell. Copper joining both ends is a short circuit: a very large current makes the wire and cell burning hot, and lithium cells can swell and catch fire. To try it, use a plain AA cell with an adult, for a few seconds, then take the wire off.'),
            explain: q('Pin đang nóng hay phồng thì đừng cầm, để xa đồ dễ cháy và gọi người lớn.', 'Do not pick up a hot or swollen cell; keep it away from things that burn and call an adult.')
          }
        ],
        mission: q('Đặt loa bluetooth nằm ngửa, phủ tờ giấy mỏng lên, rắc vài hạt gạo. Mở bài có tiếng trống. Hạt gạo nhảy mạnh nhất lúc nào, khi tiếng trầm hay tiếng cao?', 'Lay a bluetooth speaker face up, cover it with thin paper and drop on a few rice grains. Play a tune with drums. When do they jump most: on low or high sounds?')
      },
      review: {
        cards: [
          { id: 'p12mg-r1', front: q('Lực từ lên dây tính thế nào?', 'How do you work out the force on a wire?'), back: q('F = B·I·L khi dây vuông góc với từ trường.', 'F = B·I·L when the wire is at right angles.') },
          { id: 'p12mg-r2', front: q('Khi nào dây có dòng điện mà không chịu lực từ?', 'When does a wire with current feel no force?'), back: q('Khi nó nằm dọc theo từ trường.', 'When it lies along the field.') },
          { id: 'p12mg-r3', front: q('Bàn tay trái: ngón cái chỉ gì?', 'Left hand: what does the thumb show?'), back: q('Chỉ hướng của lực từ.', 'The direction of the force.') },
          { id: 'p12mg-r4', front: q('Đơn vị của cảm ứng từ?', 'What is the unit of flux density?'), back: q('Tesla, viết tắt là T.', 'The tesla, written T.') },
          { id: 'p12mg-r5', front: q('Quạt kẹt cánh thì làm gì trước?', 'A fan jams: what comes first?'), back: q('Rút phích cắm, vì động cơ kẹt nóng rất nhanh.', 'Unplug it, since a jammed motor heats up fast.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
