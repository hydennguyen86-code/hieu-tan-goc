/* Lesson: c12-polymer — Đại cương về polymer (Hoá học 12, Chương 4, Bài 12). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-polymer/link-lab'].model, D = M.draw;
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
  function bead(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function beads(x, y, r, cs, hot) { var s = '', d = 2 * r + 12, i; for (i = 0; i < cs.length - 1; i += 1) s += path('M' + (x + i * d + r) + ',' + y + ' H' + (x + (i + 1) * d - r), hot ? '#dc2626' : INK, hot ? 7 : 4); for (i = 0; i < cs.length; i += 1) s += bead(x + i * d, y, r, cs[i]); return s; }
  var G = '#fde68a', A = '#86efac', V = '#fca5a5', L = '#a5b4fc';
  function dbl(x, y, r) { return bead(x, y, r, G) + path('M' + (x - 9) + ',' + (y - 5) + ' H' + (x + 9) + ' M' + (x - 9) + ',' + (y + 6) + ' H' + (x + 9), '#dc2626', 4); }
  function mesh(x, on) { return path('M' + x + ',38 H' + (x + 100) + ' M' + x + ',64 H' + (x + 100) + ' M' + x + ',90 H' + (x + 100), '#7c3aed', 6) + (on ? path('M' + (x + 20) + ',38 V64 M' + (x + 74) + ',38 V64 M' + (x + 46) + ',64 V90 M' + (x + 90) + ',64 V90', '#eab308', 6) : ''); }
  function tube(x) { return '<path d="M' + (x - 16) + ',104 V56 L' + (x - 5) + ',42 V24 H' + (x + 5) + ' V42 L' + (x + 16) + ',56 V104 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>'; }
  function cup(x, c) { return '<path d="M' + (x - 24) + ',34 H' + (x + 24) + ' L' + (x + 17) + ',102 H' + (x - 17) + ' Z" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function wheel(x) { return bead(x, 62, 36, '#1e293b') + bead(x, 62, 18, '#cbd5e1'); }

  var figHook = card(tube(54) + drop(100, 74) + sep(134) + tile(160, 48, 100, 22, '#fcd9b6') + tile(160, 72, 100, 22, '#fcd9b6') + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figMono = card(bead(44, 62, 18, G) + go(78, 62, 122, 62, INK) + beads(146, 62, 15, [G, G, G, G, G, G]), 126);
  var figAdd = card(dbl(40, 62, 20) + dbl(90, 62, 20) + dbl(140, 62, 20) + go(174, 62, 214, 62, INK) + beads(246, 62, 18, [G, G, G], 1), 126);
  var figCond = card(beads(36, 62, 18, [A, L]) + go(116, 62, 156, 62, INK) + beads(188, 62, 18, [A, L, A], 1) + sep(318) + drop(354, 62), 126);

  /* learning part 2 */
  var figProp = card(mesh(30) + sep(152) + thermo(196, 40) + sep(240) + path('M264,64 Q290,34 316,64 Q342,94 374,64', '#7c3aed', 7), 126);
  var figPlastic = card(mesh(30) + go(146, 62, 190, 62, INK) + fire(226, 80, 1) + sep(262) + path('M282,50 Q304,30 326,50 Q348,70 374,50 M282,86 Q304,66 326,86 Q348,106 374,86', '#7c3aed', 7), 126);
  var figSet = card(mesh(30, 1) + go(146, 62, 190, 62, INK) + fire(226, 80, 1) + sep(262) + tile(288, 38, 78, 48, '#1e293b'), 126);

  /* where you meet it */
  var figUse = card(cup(52) + sep(96) + tile(120, 34, 60, 64, '#e0f2fe') + path('M134,34 Q150,10 166,34', INK, 4) + sep(204) + wheel(256) + sep(308) + path('M328,40 H376 M328,60 H376 M328,80 H376', '#ec4899', 7), 126);
  var figNature = card(leaf(58, 62) + sep(108) + beads(132, 62, 12, [G, G, G, G]) + sep(260) + beads(284, 62, 9, [V, G, L, A]), 126);

  /* questions */
  var figC1 = card(beads(28, 32, 9, [G, G, G]) + beads(28, 62, 9, [G, G, G, G, G, G]) + beads(28, 92, 9, [G, G, G, G]) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(cup(60, '#fef9c3') + sep(106) + drop(150, 74) + steam(150, 28) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(beads(44, 62, 18, [G, G, G]) + sep(180) + big(238, 74, 'Br₂', '#b45309', 32) + big(344, 84, '?', RED, 54), 126);
  var figP2 = card(beads(36, 62, 18, [A, L, A]) + sep(168) + drop(200, 62) + drop(228, 42) + drop(234, 82) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(mesh(28) + sep(150) + mesh(172, 1) + big(344, 84, '?', RED, 54), 126);
  var figP4 = card(beads(34, 62, 15, [G, G, G, G]) + sep(196) + big(250, 74, 'PVC', INK, 32) + big(350, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(dbl(54, 62, 24) + go(92, 62, 136, 62, INK) + beads(166, 62, 14, [G, G, G]) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(tile(34, 50, 88, 44, '#fff') + path('M34,66 H122', INK, 3) + sep(146) + tile(170, 32, 100, 66, '#475569') + tile(178, 40, 62, 50, '#e0f2fe') + dot(256, 52, 5, '#fff') + dot(256, 74, 5, '#fff') + big(344, 84, '?', RED, 54), 126);
  var figA2 = card(man(50) + man(98) + man(146) + sep(186) + man(222) + path('M236,54 H260', RED, 6) + man(274) + big(350, 84, '?', RED, 54), 126);
  var figA3 = card(tube(50) + sep(88) + tile(110, 44, 110, 18, '#fcd9b6') + tile(110, 64, 110, 18, '#fcd9b6') + sep(244) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(dbl(40, 62, 18) + go(68, 62, 104, 62, INK) + beads(130, 62, 14, [G, G, G]) + sep(238) + mesh(262, 1), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-polymer',
    version: 1,
    minutes: 45,
    summary: q('Hàng nghìn phân tử nhỏ nắm tay nhau thành một mạch khổng lồ: đó là polymer. Mạch rời thì hơ nóng là mềm. Mạch khâu thành lưới thì không.', 'Thousands of small molecules hold hands in one giant chain: a polymer. Separate chains soften in heat. Chains stitched into a net do not.'),
    terms: [q('monomer', 'monomer'), q('trùng hợp', 'addition polymerisation'), q('trùng ngưng', 'condensation polymerisation'), q('nhựa nhiệt dẻo', 'thermoplastic')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 12: Đại cương về polymer', 'Grade 12 chemistry: polymers, an overview (Vietnamese)'), url: 'https://www.youtube.com/watch?v=vqvsMYOylZ4' },
      { kind: 'video', lang: 'en', source: 'CrashCourse', verified: '2026-12-27', title: q('Polymer là gì (tiếng Anh)', 'Polymers: Crash Course Chemistry #45'), url: 'https://www.youtube.com/watch?v=rHxxLYzJ8Sw' }
    ],
    steps: {
      hook: {
        scenario: q('Keo 502 trong tuýp lỏng như nước. Nhỏ một giọt lên tay, ép hai ngón lại, đếm chưa tới mười thì đã cứng ngắc, gỡ không ra.', 'Superglue is as runny as water in its tube. Put a drop on your finger, press two together, and before you count to ten it is rock hard and will not let go.'),
        prompt: q('Vì sao giọt keo cứng lại nhanh vậy?', 'Why does the drop set so fast?'),
        figure: { svg: figHook, alt: q('Tuýp keo và hai ngón tay.', 'A glue tube and two fingers.') },
        options: [
          { text: q('Nước trong keo bay hơi hết', 'The water in it evaporated') },
          { text: q('Hàng nghìn phân tử nắm tay nhau', 'Thousands of molecules held hands') },
          { text: q('Keo nguội đi rồi đông lại', 'It cooled down and froze') }
        ],
        answer: 2,
        reveal: q('Trong tuýp là những phân tử nhỏ, rời nhau, nên keo lỏng. Gặp chút hơi ẩm trên da, chúng mở nối đôi và nối nhau thành mạch rất dài chỉ trong vài giây. Mạch dài rối vào nhau và bám vào da. Vì vậy phải đậy kín tuýp keo, hơi ẩm lọt vào là hỏng.', 'In the tube are small, separate molecules, so it is runny. With a trace of moisture from skin, they open their double bonds and join into very long chains within seconds. The chains tangle and grip the skin. So keep the cap on tight: moisture ruins the tube.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-polymer/link-lab',
        tasks: [
          { id: 'c12po-t1', auto: true, text: q('Mở Nối kiểu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way to join. Get 4 cases right on the first guess.') },
          { id: 'c12po-t2', auto: true, text: q('Mở Hơ nóng thì sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open When it heats up. Get 4 cases right on the first guess.') },
          { id: 'c12po-t3', auto: false, text: q('Lật đáy năm món đồ nhựa trong nhà, tìm số trong hình tam giác. Số nào nhiều nhất? Làm xong thì đánh dấu.', 'Turn over five plastic items at home and find the number in the triangle. Which number is most common? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nối thành mạch khổng lồ', 'Joining into a giant chain'), items: [
              { svg: figMono, alt: q('Một phân tử nhỏ và một chuỗi dài.', 'One small molecule and a long chain.'), text: q('Nhiều phân tử nhỏ, gọi là **monomer**, nối nhau thành **polymer**. Số mắt xích **n** là hệ số polymer hoá.', 'Many small molecules, **monomers**, join into a **polymer**. The number of units, **n**, is the degree of polymerisation.') },
              { svg: figAdd, alt: q('Nối đôi mở ra, nối thành mạch.', 'Double bonds open and join.'), text: q('**Trùng hợp**: monomer có **nối đôi** mở ra rồi cộng vào nhau, không nhả ra gì. Ví dụ PE, PVC, PS.', '**Addition**: monomers with a **double bond** open up and add together, giving off nothing. PE, PVC and PS form this way.') },
              { svg: figCond, alt: q('Hai loại hạt nối nhau, nhả ra nước.', 'Two kinds of bead join and give off water.'), text: q('**Trùng ngưng**: monomer có **hai đầu phản ứng**, mỗi lần nối nhả ra phân tử nhỏ như nước. Ví dụ nylon.', '**Condensation**: monomers with **two reactive ends** join and give off a small molecule such as water. Nylon is one.') }
          ] },
          { type: 'check', question: mc('c12po-c1', 'explain',
            q('Trên chai nước tinh khiết ghi được M = 18. Còn bao hạt nhựa PE, nhà máy chỉ ghi khối lượng phân tử trung bình. Vì sao?', 'A bottle of pure water can state M = 18. On a sack of PE pellets, the factory can just give an average molecular mass. Why?'),
            [
              [q('Vì PE chứa nhiều nguyên tố chưa biết tên', 'PE holds elements nobody has named'), q('PE được làm từ ethylene. Ethylene gồm những nguyên tố nào?', 'PE is made from ethylene. Which elements is that?')],
              [q('Vì các mạch trong bao dài ngắn khác nhau', 'Chains in the sack differ in length'), q('Mạch nối tới đâu thì dừng là chuyện ngẫu nhiên.', 'Where each chain stops growing is a matter of chance.'), true],
              [q('Vì cân của nhà máy không đủ chính xác', 'The factory scales are not precise enough'), q('Cân tốt hơn thì các mạch có bằng nhau không?', 'Would better scales make the chains equal?')],
              [q('Vì khối lượng của PE đổi theo thời tiết', 'The mass of PE changes with the weather'), q('Trời nóng thì phân tử có thêm nguyên tử không?', 'Does a molecule gain atoms on a hot day?')]
            ],
            q('Mạch dài thì nhựa dai và chắc hơn. Nhà máy chỉnh độ dài trung bình để làm túi mỏng hay ống cứng.', 'Longer chains make tougher plastic. Factories tune the average length for thin bags or hard pipes.'),
            { svg: figC1, alt: q('Những mạch dài ngắn khác nhau.', 'Chains of different lengths.') }) },
          { type: 'chain', title: q('Mạch dài thì cư xử thế nào', 'How long chains behave'), items: [
              { svg: figProp, alt: q('Các mạch dài và nhiệt kế.', 'Long chains and a thermometer.'), text: q('Polymer **không bay hơi**, phần lớn không tan trong nước, và **không có nhiệt độ nóng chảy xác định**.', 'Polymers **do not evaporate**, most do not dissolve in water, and they have **no sharp melting point**.') },
              { svg: figPlastic, alt: q('Mạch rời, gặp nóng thì trượt.', 'Separate chains slide when heated.'), text: q('**Nhựa nhiệt dẻo** có mạch rời nhau: nóng thì mềm, nguội thì cứng, **đúc lại được**.', '**Thermoplastics** have separate chains: soft when hot, hard when cool, and they **can be remoulded**.') },
              { svg: figSet, alt: q('Mạch lưới, gặp nóng thì không mềm.', 'A net of chains does not soften.'), text: q('**Nhựa nhiệt rắn** có mạch nối thành **lưới**: nóng không mềm, nóng quá thì phân huỷ.', '**Thermosets** have chains joined in a **net**: heat does not soften them, and too much breaks them down.') }
          ] },
          { type: 'check', question: mc('c12po-c2', 'predict',
            q('Rót nước sôi vào một chiếc ly nhựa mỏng loại dùng một lần. Chuyện gì dễ xảy ra nhất?', 'Pour boiling water into a thin disposable plastic cup. What is most likely to happen?'),
            [
              [q('Ly cứng hơn, vì nhựa được nấu chín', 'It gets harder, as the plastic is cooked'), q('Loại nhựa này là lưới hay là các mạch rời?', 'Is this plastic a net or separate chains?')],
              [q('Ly vẫn y nguyên, vì nhựa không dẫn nhiệt', 'It stays the same, as plastic is no conductor'), q('Dẫn nhiệt kém thì mặt trong ly có nóng lên không?', 'Does the inside still get hot if it conducts poorly?')],
              [q('Ly mềm nhũn, méo đi, dễ đổ ra tay', 'It goes soft and sags, and may spill'), q('Các mạch bắt đầu trượt qua nhau.', 'The chains start to slide past one another.'), true],
              [q('Ly tan hẳn vào nước như đường', 'It dissolves in the water like sugar'), q('Mạch rất dài, không có nhóm ưa nước thì tan được không?', 'Can very long chains with no water-loving groups dissolve?')]
            ],
            q('Vừa dễ bỏng, vừa có thể để chất phụ gia ngấm vào nước. Nước nóng thì dùng ly sứ, thuỷ tinh hoặc inox.', 'You may get burnt, and additives may seep into the drink. For hot water use china, glass or steel.'),
            { svg: figC2, alt: q('Ly nhựa và nước sôi.', 'A plastic cup and boiling water.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figUse, alt: q('Ly, túi, lốp xe, vải.', 'A cup, a bag, a tyre, cloth.'), text: q('**Túi, ly, ống nước, lốp xe, áo mưa, keo** đều là polymer do người làm ra.', '**Bags, cups, pipes, tyres, raincoats and glue** are all man-made polymers.') },
              { svg: figNature, alt: q('Lá cây, tinh bột, protein.', 'A leaf, starch, protein.'), text: q('Thiên nhiên làm trước: **tinh bột, cellulose, protein, DNA, cao su** từ cây đều là polymer.', 'Nature did it first: **starch, cellulose, protein, DNA and rubber** from trees are all polymers.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình vẽ mạch là hàng hạt thẳng. Thật ra mạch dài hàng nghìn hạt, cuộn rối như mì sợi.', 'The drawing shows chains as straight rows. Real chains run to thousands of units, tangled like noodles.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Monomer, polymer và mạng lưới.', 'A monomer, a polymer and a net.') },
        keyPoints: [
          { svg: figAdd, alt: q('Trùng hợp.', 'Addition.'), text: q('Trùng hợp: nối đôi mở ra, không nhả ra chất nào.', 'Addition: double bonds open and nothing is given off.') },
          { svg: figCond, alt: q('Trùng ngưng.', 'Condensation.'), text: q('Trùng ngưng: hai đầu phản ứng, nhả ra phân tử nhỏ.', 'Condensation: two reactive ends, giving off small molecules.') },
          { svg: figSet, alt: q('Lưới.', 'A net.'), text: q('Mạch rời thì nhiệt dẻo, mạch lưới thì nhiệt rắn.', 'Separate chains are thermoplastic; nets are thermosets.') }
        ],
        links: [
          { lesson: 'c12-protein', note: q('Protein là polymer của amino acid.', 'Protein is a polymer of amino acids.') }
        ]
      },
      practice: {
        questions: [
          mc('c12po-p1', 'find-error',
            q('Một bạn viết: “PE làm từ ethylene, ethylene có nối đôi, vậy túi PE làm mất màu nước bromine.” Bạn nhầm ở đâu?', 'A classmate writes: “PE is made from ethylene, ethylene has a double bond, so a PE bag decolours bromine water.” Where is the slip?'),
            [
              [q('Ethylene không có nối đôi', 'Ethylene has no double bond'), q('Đọc lại công thức CH₂=CH₂.', 'Look again at CH₂=CH₂.')],
              [q('PE không làm từ ethylene', 'PE is not made from ethylene'), q('Chữ E trong PE là viết tắt của gì?', 'What does the E in PE stand for?')],
              [q('Nước bromine không có màu', 'Bromine water has no colour'), q('Nước bromine có màu gì?', 'What colour is bromine water?')],
              [q('Nối đôi đã dùng hết khi nối mạch', 'The double bonds were used up in joining'), q('Trong mạch PE chỉ còn nối đơn.', 'A PE chain has just single bonds left.'), true]
            ],
            q('Vì chỉ còn nối đơn nên PE rất trơ: bền với acid, base, và cũng vì vậy mà rất lâu phân huỷ ngoài môi trường.', 'With just single bonds left, PE is very inert: it stands up to acids and bases, and so it lasts for ages in nature.'),
            { svg: figP1, alt: q('Mạch PE và bromine.', 'A PE chain and bromine.') }),
          mc('c12po-p2', 'what-if',
            q('Khi làm nylon, nhà máy phải hút hơi nước ra liên tục. Nếu để nước ở lại trong nồi thì sao?', 'When making nylon, the factory keeps drawing off steam. What if the water were left in the vessel?'),
            [
              [q('Nylon hoá thành PE', 'The nylon turns into PE'), q('PE và nylon có cùng loại mắt xích không?', 'Do PE and nylon have the same units?')],
              [q('Mạch dài thêm mãi mãi', 'The chains grow without end'), q('Nước đẩy phản ứng đi tới hay đi lùi?', 'Does water push the reaction on or back?')],
              [q('Mạch ngắn, sợi yếu', 'Short chains and weak fibres'), q('Nước dư đẩy phản ứng đi ngược, cắt lại chỗ nối.', 'Extra water drives it backwards and cuts the joins.'), true],
              [q('Không khác gì cả', 'No difference at all'), q('Nước là sản phẩm. Sản phẩm dư thì cân bằng dịch về đâu?', 'Water is a product. Where does extra product shift things?')]
            ],
            q('Đó là nguyên lí Le Chatelier: lấy bớt sản phẩm ra thì phản ứng đi tới.', 'That is Le Chatelier’s principle: take product away and the reaction moves on.'),
            { svg: figP2, alt: q('Mạch trùng ngưng và nước.', 'A condensation chain and water.') }),
          mc('c12po-p3', 'explain',
            q('Cao su sống thì trời nóng dính tay, trời lạnh giòn. Đun với một ít sulfur thì được cao su làm lốp, đàn hồi và bền. Sulfur đã làm gì?', 'Raw rubber is sticky in heat and brittle in cold. Heated with a little sulfur, it becomes tyre rubber, springy and tough. What did the sulfur do?'),
            [
              [q('Phủ một lớp sơn vàng lên mặt ngoài cho khỏi dính', 'It painted a yellow coat on the outside'), q('Cắt đôi lốp xe, bên trong có giống bên ngoài không?', 'Cut a tyre: is the inside like the outside?')],
              [q('Khâu các mạch lại với nhau bằng những cầu S', 'It stitched the chains with bridges of S'), q('Kéo thì giãn, buông thì các cầu kéo mạch về chỗ cũ.', 'Stretch it, let go, and the bridges pull the chains back.'), true],
              [q('Cắt mạch cao su ra thành từng phân tử nhỏ xíu', 'It cut the rubber chains into tiny molecules'), q('Phân tử nhỏ thì vật liệu bền hơn hay chảy ra?', 'Do small molecules make it tougher, or runny?')],
              [q('Biến cao su thành một loại kim loại dẻo', 'It turned the rubber into a soft metal'), q('Lốp xe có dẫn điện như kim loại không?', 'Does a tyre conduct like a metal?')]
            ],
            q('Gọi là lưu hoá cao su. Ít cầu thì mềm như dây thun, nhiều cầu thì cứng như vỏ bình ắc quy.', 'This is vulcanisation. Few bridges give a soft elastic band; many give something as hard as a battery case.'),
            { svg: figP3, alt: q('Mạch rời và mạch có cầu nối.', 'Separate chains and bridged chains.') }),
          {
            id: 'c12po-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một mạch PVC có M = 125 000. Mỗi mắt xích C₂H₃Cl có M = 62,5. Mạch ấy có bao nhiêu mắt xích?', 'A PVC chain has M = 125 000. Each C₂H₃Cl unit has M = 62.5. How many units are in the chain?'),
            figure: { svg: figP4, alt: q('Chuỗi mắt xích PVC.', 'A chain of PVC units.') },
            answer: 2000, tolerance: 0, unit: q('mắt xích', 'units'),
            commonErrors: [
              { value: 200, feedback: q('Nhân ngược lại với 62,5 xem có ra đề bài không.', 'Multiply back by 62.5. Do you get the given mass?') },
              { value: 20000, feedback: q('Con đếm lại số chữ số 0 nhé.', 'Count the zeros again.') }
            ],
            wrongFeedback: q('Mạch gồm nhiều mắt xích bằng nhau xếp nối tiếp.', 'The chain is many equal units in a row.'),
            hint: q('Lấy M của mạch chia cho M của một mắt xích.', 'Divide M of the chain by M of one unit.'),
            explain: q('125 000 : 62,5 = 2 000. Số này gọi là hệ số polymer hoá.', '125 000 : 62.5 = 2 000. This is the degree of polymerisation.')
          },
          {
            id: 'c12po-p5', type: 'order', kind: 'predict',
            prompt: q('Từ dầu mỏ dưới lòng đất tới cái túi nhựa. Xếp các chặng.', 'From oil underground to a plastic bag. Put the stages in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chưng cất dầu mỏ, lấy phần nhẹ', 'Distil the oil and take the light part') },
              { text: q('Bẻ gãy phân tử lớn thành ethylene', 'Crack bigger molecules into ethylene') },
              { text: q('Cho ethylene nối nhau thành hạt nhựa', 'Join ethylene into plastic pellets') },
              { text: q('Nấu chảy hạt, thổi thành màng, cắt túi', 'Melt the pellets, blow a film, cut bags') }
            ],
            wrongFeedback: q('Phải có phân tử nhỏ mang nối đôi thì mới nối mạch được.', 'You need small molecules with a double bond before chains can form.'),
            hint: q('Dầu, ethylene, hạt nhựa, túi.', 'Oil, ethylene, pellets, bag.'),
            explain: q('Cái túi dùng chừng mười phút nhưng nằm lại hàng trăm năm. Mang túi vải theo là bớt được một vòng này.', 'A bag is used for some ten minutes and stays for centuries. A cloth bag saves one of these rounds.')
          },
          mc('c12po-p6', 'compute',
            q('Nhà máy cần làm 450 kg PE. Chỉ 90% ethylene cho vào biến thành PE. Phải dùng bao nhiêu kg ethylene?', 'A factory wants 450 kg of PE. Just 90% of the ethylene fed in turns to PE. How many kg of ethylene are needed?'),
            [
              [q('500 kg', '500 kg'), q('90% của 500 đúng bằng 450.', '90% of 500 is exactly 450.'), true],
              [q('405 kg', '405 kg'), q('Con lấy 90% của 450. Cho vào ít hơn mà ra nhiều hơn được không?', 'You took 90% of 450. Can less go in than comes out?')],
              [q('495 kg', '495 kg'), q('Con cộng thêm 10% của 450. Phần 10% phải tính trên lượng nào?', 'You added 10% of 450. Which amount should the 10% be of?')],
              [q('450 kg', '450 kg'), q('Đó là khi không hao hụt gì.', 'That is if nothing were lost.')]
            ],
            q('Trùng hợp không nhả ra chất nào nên khối lượng giữ nguyên. Phần 10% chưa phản ứng được thu lại, cho chạy vòng nữa.', 'Addition gives off nothing, so mass is kept. The 10% that did not react is collected and sent round again.'),
            { svg: figP6, alt: q('Ethylene thành PE.', 'Ethylene becoming PE.') })
        ]
      },
      apply: {
        intro: q('Hộp xốp trong lò vi sóng, hàng người nắm tay, và keo dính ngón tay.', 'A foam box in a microwave, a line of children, and glue on fingers.'),
        questions: [
          mc('c12po-a1', 'real-world',
            q('Cơm mua về đựng trong hộp xốp trắng, đã nguội. Con muốn hâm bằng lò vi sóng. Cách nào tốt nhất?', 'Your takeaway rice came in a white foam box and has gone cold. You want to microwave it. What is best?'),
            [
              [q('Trút cơm sang tô sứ hoặc thuỷ tinh rồi mới hâm', 'Move the rice to a china or glass bowl, then heat it'), q('Hộp xốp là nhựa PS, gặp nóng thì mềm và có thể thôi chất lạ.', 'Foam is PS plastic; it softens in heat and may release things.'), true],
              [q('Để nguyên hộp xốp, đậy thật kín nắp cho mau nóng', 'Leave it in the foam box with the lid shut tight'), q('Hộp kín mà hơi nước sinh ra nhiều thì sao?', 'What happens in a sealed box as steam builds up?')],
              [q('Bọc hộp xốp bằng giấy bạc cho hộp khỏi bị chảy', 'Wrap the foam box in foil so that it cannot melt'), q('Kim loại trong lò vi sóng thì gây ra chuyện gì?', 'What does metal do in a microwave?')],
              [q('Đặt hộp xốp lên bếp gas lửa nhỏ cho chắc ăn', 'Put the foam box over a low gas flame to be safe'), q('Nhựa ở ngay trên lửa thì sẽ thế nào?', 'What happens to plastic right above a flame?')]
            ],
            q('Hộp nhựa chỉ nên cho vào lò khi có kí hiệu lò vi sóng dưới đáy, thường là nhựa số 5 (PP).', 'Microwave a plastic box just when it has the microwave symbol underneath; most such boxes are number 5 (PP).'),
            { svg: figA1, alt: q('Hộp xốp và lò vi sóng.', 'A foam box and a microwave.') }),
          mc('c12po-a2', 'connect',
            q('Các bạn đang đứng khoanh hai tay. Mỗi bạn buông tay ra, nắm tay bạn hai bên, thành một hàng dài. Không ai phải bỏ đi thứ gì. Giống ý nào?', 'Children stand with arms folded. Each unfolds and takes the hands on both sides, making a long line. Nobody has to throw anything away. Which idea is like that?'),
            [
              [q('Cao su được khâu bằng sulfur', 'Rubber stitched with sulfur'), q('Trong hàng có vật gì xen giữa các bạn không?', 'Is anything placed between the children?')],
              [q('Trùng ngưng tạo ra nylon', 'Condensation making nylon'), q('Mỗi lần nối, trùng ngưng nhả ra gì?', 'What does condensation give off at each join?')],
              [q('Nhựa mềm ra khi hơ nóng', 'Plastic softening with heat'), q('Ví dụ có gì nóng lên không?', 'Does anything heat up?')],
              [q('Trùng hợp: mở nối đôi, nắm lấy nhau', 'Addition: open up, then hold on'), q('Không nhả ra gì, đúng như ethylene thành PE.', 'Nothing is given off, just as ethylene becomes PE.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hàng người buông tay lúc nào cũng được, còn mạch polymer thì rất khó tháo.', 'The picture breaks at one point: a line of children can let go at any time; a polymer chain is very hard to undo.'),
            { svg: figA2, alt: q('Các bạn đứng rời và nắm tay nhau.', 'Children apart and holding hands.') }),
          {
            id: 'c12po-a3', type: 'open', kind: 'explain',
            prompt: q('Em con nghịch keo siêu dính, hai ngón tay dính chặt vào nhau. Em khóc và định giật mạnh ra. Con làm gì và nói gì?', 'Your sibling played with superglue and two fingers are stuck fast. They are crying and about to rip them apart. What do you do and say?'),
            figure: { svg: figA3, alt: q('Tuýp keo và hai ngón tay dính nhau.', 'A glue tube and two stuck fingers.') },
            points: [
              q('Đừng giật, da sẽ rách.', 'Do not pull: the skin will tear.'),
              q('Ngâm nước ấm pha xà phòng, rồi lăn nhẹ cho tách dần.', 'Soak in warm soapy water, then roll them gently apart.'),
              q('Dính vào mắt hay môi thì rửa nước và đi bệnh viện ngay.', 'If it is in an eye or on the lips, rinse and go to hospital.')
            ],
            model: q('Em đừng giật, rách da đó. Mình ngâm tay vào nước ấm pha xà phòng vài phút, rồi lăn nhẹ hai ngón cho keo bong từ từ. Chưa ra thì ngâm tiếp và gọi mẹ. Nếu keo văng vào mắt hay dính môi thì không tự cạy, rửa nước rồi đi bệnh viện ngay.', 'Do not pull; the skin will tear. Let us soak your hand in warm soapy water for some minutes, then roll the fingers so the glue lets go bit by bit. If not, soak again and call Mum. If glue gets in an eye or on lips, do not pick at it: rinse and go to hospital.'),
            explain: q('Keo đã thành mạch dài bám vào da, nhưng da tự bong mỗi ngày nên vài hôm là sạch hết.', 'The glue is now long chains gripping the skin, but skin sheds daily, so it is all gone within days.')
          }
        ],
        mission: q('Cắt sợi dây thun, kéo nhẹ rồi áp ngay lên môi: con thấy ấm. Buông cho co lại rồi áp lên: con thấy mát. Các mạch cao su đang duỗi và cuộn đó. Đừng kéo gần mắt.', 'Stretch a rubber band and touch it to your lip at once: it feels warm. Let it shrink and touch again: cool. Those are rubber chains uncoiling and coiling. Keep it away from eyes.')
      },
      review: {
        cards: [
          { id: 'c12po-r1', front: q('Monomer là gì?', 'What is a monomer?'), back: q('Phân tử nhỏ nối nhau thành polymer.', 'A small molecule that joins into a polymer.') },
          { id: 'c12po-r2', front: q('Trùng hợp cần monomer có gì?', 'What must a monomer have for addition?'), back: q('Nối đôi hoặc vòng kém bền.', 'A double bond or an unstable ring.') },
          { id: 'c12po-r3', front: q('Trùng ngưng cần gì?', 'What does condensation need?'), back: q('Ít nhất hai nhóm phản ứng trên mỗi monomer.', 'At least two reactive groups on each monomer.') },
          { id: 'c12po-r4', front: q('Nhiệt dẻo khác nhiệt rắn ở đâu?', 'How do thermoplastics differ from thermosets?'), back: q('Mạch rời thì mềm lại được; mạch lưới thì không.', 'Separate chains soften again; nets do not.') },
          { id: 'c12po-r5', front: q('Lưu hoá cao su là gì?', 'What is vulcanisation?'), back: q('Dùng sulfur khâu các mạch cao su lại.', 'Using sulfur to stitch rubber chains together.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
