/* Lesson: c12-materials — Vật liệu polymer (Hoá học 12, Chương 4, Bài 13). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-materials/sort-lab'].model, D = M.draw;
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
  function mesh(x, on) { return path('M' + x + ',38 H' + (x + 100) + ' M' + x + ',64 H' + (x + 100) + ' M' + x + ',90 H' + (x + 100), '#7c3aed', 6) + (on ? path('M' + (x + 20) + ',38 V64 M' + (x + 74) + ',38 V64 M' + (x + 46) + ',64 V90 M' + (x + 90) + ',64 V90', '#eab308', 6) : ''); }
  function tube(x) { return '<path d="M' + (x - 16) + ',104 V56 L' + (x - 5) + ',42 V24 H' + (x + 5) + ' V42 L' + (x + 16) + ',56 V104 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>'; }
  function cup(x, c) { return '<path d="M' + (x - 24) + ',34 H' + (x + 24) + ' L' + (x + 17) + ',102 H' + (x - 17) + ' Z" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function wheel(x) { return bead(x, 62, 36, '#1e293b') + bead(x, 62, 18, '#cbd5e1'); }

  function shirt(x, c) { return '<path d="M' + (x - 36) + ',36 L' + (x - 14) + ',28 H' + (x + 14) + ' L' + (x + 36) + ',36 L' + (x + 28) + ',58 L' + (x + 20) + ',54 V100 H' + (x - 20) + ' V54 L' + (x - 28) + ',58 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bottle(x, c) { return '<path d="M' + (x - 6) + ',20 H' + (x + 6) + ' V34 Q' + (x + 18) + ',42 ' + (x + 18) + ',54 V104 H' + (x - 18) + ' V54 Q' + (x - 18) + ',42 ' + (x - 6) + ',34 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function threads(x, w, c) { return path('M' + x + ',44 H' + (x + w) + ' M' + x + ',62 H' + (x + w) + ' M' + x + ',80 H' + (x + w), c, 6); }
  function band(x, r) { return '<ellipse cx="' + x + '" cy="62" rx="' + r + '" ry="' + (r > 30 ? 14 : 22) + '" fill="none" stroke="#16a34a" stroke-width="6"/>'; }

  var figHook = card(bottle(56, '#bae6fd') + go(92, 62, 140, 62, INK) + shirt(192, '#60a5fa') + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPlastic = card(tile(24, 40, 58, 58, '#e0f2fe') + sep(100) + bottle(138, '#bae6fd') + sep(176) + tile(196, 48, 82, 28, '#94a3b8') + sep(296) + cup(346), 126);
  var figFibre = card(shirt(62, '#f9a8d4') + sep(118) + threads(142, 100, '#db2777') + sep(266) + path('M290,30 L370,96 M370,30 L290,96', '#64748b', 5) + bead(330, 63, 9, '#fff'), 126);
  var figRubber = card(band(52, 24) + go(90, 62, 130, 62, INK) + band(196, 54) + sep(268) + wheel(326), 126);

  /* learning part 2 */
  var figComp = card(tile(28, 36, 90, 54, '#fde68a') + path('M36,50 H110 M36,64 H110 M36,78 H110', '#475569', 4) + sep(140) + threads(164, 70, '#475569') + sep(256) + '<path d="M276,72 Q330,104 384,72 L372,92 Q330,112 288,92 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="3"/>' + path('M330,76 V26 L358,66', INK, 4), 126);
  var figGlue = card(tile(30, 36, 100, 20, '#d97706') + tile(30, 70, 100, 20, '#d97706') + tile(30, 58, 100, 10, '#86efac') + sep(156) + tube(196) + sep(236) + bead(280, 46, 13, '#93c5fd') + go(300, 46, 326, 58, INK) + bead(280, 84, 13, '#fca5a5') + go(300, 84, 326, 70, INK) + bead(356, 64, 16, '#86efac'), 126);
  var figCycle = card(bottle(52, '#bae6fd') + go(82, 62, 118, 62, INK) + [[142, 52], [160, 52], [151, 70], [169, 70], [133, 70]].map(function (p) { return bead(p[0], p[1], 7, '#bae6fd'); }).join('') + go(188, 62, 224, 62, INK) + threads(238, 50, '#60a5fa') + sep(304) + shirt(348, '#60a5fa'), 126);

  /* where you meet it */
  var figNumber = card([[56, '1'], [146, '2'], [236, '5'], [326, '7']].map(function (p) { return path('M' + p[0] + ',20 L' + (p[0] + 40) + ',98 H' + (p[0] - 40) + ' Z', '#16a34a', 5) + big(p[0], 88, p[1], INK, 34); }).join(''), 126);
  var figSea = card('<rect x="8" y="52" width="250" height="66" fill="#7dd3fc"/>' + bottle(60, '#e0f2fe') + '<path d="M150,84 Q180,62 210,84 Q180,106 150,84 Z" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>' + bead(218, 82, 8, '#22c55e') + sep(276) + [[306, 48], [330, 70], [354, 44], [318, 92], [360, 88]].map(function (p) { return bead(p[0], p[1], 6, '#f472b6'); }).join(''), 126);

  /* questions */
  var figC1 = card(band(70, 40) + sep(136) + tile(158, 38, 60, 60, '#e0f2fe') + path('M172,38 Q188,12 204,38', INK, 4) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(threads(28, 70, '#475569') + sep(118) + tile(142, 40, 80, 46, '#fde68a') + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(tile(36, 34, 70, 64, '#86efac') + path('M52,34 Q71,8 90,34', INK, 4) + sep(136) + sun(186, 60) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(shirt(64, '#f9a8d4') + sep(122) + tile(148, 72, 90, 16, '#64748b') + path('M150,70 L176,44 H232 V70', '#64748b', 7) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(shirt(64, '#fff') + drop(64, 78) + sep(122) + shirt(180, '#60a5fa') + drop(180, 78) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(bottle(46, '#bae6fd') + bottle(92, '#bae6fd') + go(122, 62, 162, 62, INK) + shirt(212, '#60a5fa') + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(tile(34, 34, 60, 64, '#fff') + path('M50,34 Q64,10 78,34', INK, 4) + sep(118) + tile(144, 34, 60, 64, '#fde68a') + path('M160,34 Q174,10 188,34', INK, 4) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(tile(34, 44, 66, 54, '#1e293b') + fire(66, 40, 1) + sep(130) + man(180) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(30, 40, 100, 48, '#a8a29e') + path('M38,54 H122 M38,74 H122', '#b45309', 6) + sep(156) + tile(180, 40, 92, 48, '#a8a29e') + big(344, 84, '?', RED, 54), 126);
  var figA3 = card(cup(60, '#e0f2fe') + path('M66,40 L76,14', RED, 5) + sep(112) + bottle(160, '#94a3b8') + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(tile(26, 36, 80, 54, '#93c5fd') + sep(130) + threads(152, 90, '#db2777') + sep(264) + band(330, 44), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-materials',
    version: 1,
    minutes: 45,
    summary: q('Cùng là mạch dài, nhưng đúc thành hình thì là chất dẻo, kéo thành sợi thì là tơ, khâu lỏng lẻo thì là cao su.', 'All are long chains. Moulded, they are plastics; drawn into thread, fibres; stitched loosely, rubber.'),
    terms: [q('chất dẻo', 'plastic'), q('tơ', 'fibre'), q('cao su', 'rubber'), q('vật liệu composite', 'composite')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 13: Vật liệu polymer', 'Grade 12 chemistry: polymer materials (Vietnamese)'), url: 'https://www.youtube.com/watch?v=iYpVgMWlkg0' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Nhựa con vứt đi rồi ra sao? (tiếng Anh)', 'What really happens to the plastic you throw away - Emma Bryce'), url: 'https://www.youtube.com/watch?v=_6xlNyWPpB8' }
    ],
    steps: {
      hook: {
        scenario: q('Trên nhãn một chiếc áo đá banh có dòng: “Làm từ 13 chai nhựa tái chế.” Áo mềm, nhẹ, mặc êm. Chai nhựa thì cứng, kêu lộp cộp.', 'A football shirt has a label: “Made from 13 recycled plastic bottles.” The shirt is soft and light. A plastic bottle is stiff and crackles.'),
        prompt: q('Làm sao chai cứng thành áo mềm?', 'How does a stiff bottle become a soft shirt?'),
        figure: { svg: figHook, alt: q('Chai nhựa và cái áo.', 'A plastic bottle and a shirt.') },
        options: [
          { text: q('Trộn chai nghiền với bông', 'Mix ground bottles with cotton') },
          { text: q('Nấu chảy rồi kéo thành sợi mảnh', 'Melt it and draw fine threads') },
          { text: q('Ngâm chai cho tới khi mềm', 'Soak bottles until they soften') }
        ],
        answer: 2,
        reveal: q('Chai nước và áo thể thao cùng một chất: PET, tức polyester. Chai được rửa, băm nhỏ, nấu chảy rồi đẩy qua những lỗ mảnh hơn sợi tóc. Sợi mảnh thì uốn được, nên vải mềm. Chất không đổi, chỉ hình dạng đổi.', 'A water bottle and a sports shirt are one substance: PET, a polyester. Bottles are washed, shredded, melted and pushed through holes finer than a hair. Thin threads bend, so the cloth is soft. The substance stays; just the shape changes.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-materials/sort-lab',
        tasks: [
          { id: 'c12ma-t1', auto: true, text: q('Mở Xếp nhóm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Sort it. Get 4 cases right on the first guess.') },
          { id: 'c12ma-t2', auto: true, text: q('Mở Sợi từ đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where from. Get 4 cases right on the first guess.') },
          { id: 'c12ma-t3', auto: false, text: q('Đọc nhãn ba cái áo trong tủ: cotton, polyester, spandex bao nhiêu phần trăm? Áo nào mau khô nhất? Làm xong thì đánh dấu.', 'Read the labels on three shirts: what percentage is cotton, polyester or spandex? Which dries fastest? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ba họ vật liệu', 'Three families'), items: [
              { svg: figPlastic, alt: q('Túi, chai, ống, ly.', 'A bag, a bottle, a pipe, a cup.'), text: q('**Chất dẻo** nặn được thành hình rồi giữ hình: **PE** làm túi, **PP** làm hộp, **PVC** làm ống, **PS** làm hộp xốp.', '**Plastics** can be shaped and keep the shape: **PE** bags, **PP** boxes, **PVC** pipes, **PS** foam.') },
              { svg: figFibre, alt: q('Áo, sợi và kim chỉ.', 'A shirt, threads and stitching.'), text: q('**Tơ** là sợi dài, mảnh, bền, mạch xếp dọc theo sợi: **bông, tơ tằm, len, nylon, polyester**.', '**Fibres** are long, thin, strong threads with chains along them: **cotton, silk, wool, nylon, polyester**.') },
              { svg: figRubber, alt: q('Sợi thun co giãn và bánh xe.', 'An elastic band and a wheel.'), text: q('**Cao su** có tính **đàn hồi**: kéo thì giãn, buông thì về. Có loại từ mủ cây, có loại do người tổng hợp.', '**Rubber** is **elastic**: it stretches, then springs back. Some comes from tree sap, some is synthetic.') }
          ] },
          { type: 'check', question: mc('c12ma-c1', 'explain',
            q('Kéo sợi thun rồi buông, nó về như cũ. Kéo dãn một dải túi nilông thì nó dài ra luôn. Trong hai thứ, mạch phân tử khác nhau chỗ nào?', 'Stretch an elastic band and let go: it springs back. Pull a strip of plastic bag and it stays long. How do the chains differ in the two?'),
            [
              [q('Mạch cao su có vòng kim loại như lò xo', 'Rubber chains have metal coils like springs'), q('Trong cao su có kim loại nào không?', 'Is there any metal in rubber?')],
              [q('Mạch cao su có cầu nối kéo về, mạch túi thì trượt đi', 'Bridges pull rubber chains back; bag chains slip'), q('Không có cầu thì mạch trượt tới chỗ mới rồi ở đó luôn.', 'With no bridges, chains slip to a new place and stay.'), true],
              [q('Mạch của túi nilông ngắn hơn cả phân tử nước', 'Bag chains are shorter than a water molecule'), q('Nếu ngắn vậy thì túi là chất rắn hay chất lỏng?', 'If so, would the bag be solid or liquid?')],
              [q('Mạch cao su không có carbon còn mạch túi thì có', 'Rubber chains have no carbon but bag chains do'), q('Đốt lốp xe thì khói màu gì? Màu ấy từ đâu ra?', 'What colour is burning tyre smoke, and from what?')]
            ],
            q('Cao su thiên nhiên từ mủ cây là polyisoprene. Phải lưu hoá thì mới có cầu nối như vậy.', 'Natural rubber from tree sap is polyisoprene. It has to be vulcanised before it has such bridges.'),
            { svg: figC1, alt: q('Sợi thun và túi nilông.', 'An elastic band and a plastic bag.') }) },
          { type: 'chain', title: q('Trộn, dán, dùng lại', 'Mixing, sticking, reusing'), items: [
              { svg: figComp, alt: q('Nền nhựa có sợi bên trong; chiếc thuyền.', 'A plastic matrix with fibres inside; a boat.'), text: q('**Composite** gồm **nền** (thường là nhựa) và **chất gia cường** như sợi thuỷ tinh, sợi carbon.', 'A **composite** has a **matrix**, mostly plastic, and a **reinforcement** such as glass or carbon fibre.') },
              { svg: figGlue, alt: q('Hai miếng gỗ dán; keo hai thành phần.', 'Two glued boards; a two-part glue.'), text: q('**Keo dán** len vào bề mặt rồi cứng lại. **Epoxy** gồm hai tuýp, trộn vào nhau mới nối thành lưới.', '**Glue** creeps into a surface, then sets. **Epoxy** comes in two tubes that form a net when mixed.') },
              { svg: figCycle, alt: q('Chai, hạt, sợi, áo.', 'Bottle, pellets, threads, shirt.'), text: q('Nhựa nhiệt dẻo **tái chế** được: rửa, băm, nấu chảy, tạo hình mới. Mỗi vòng, mạch ngắn đi một chút.', 'Thermoplastics can be **recycled**: wash, shred, melt, reshape. Each round makes the chains a bit shorter.') }
          ] },
          { type: 'check', question: mc('c12ma-c2', 'predict',
            q('Vợt cầu lông làm bằng nhựa trộn sợi carbon. Nếu chỉ dùng nhựa ấy, bỏ hết sợi carbon ra, cây vợt sẽ thế nào?', 'A badminton racket is plastic mixed with carbon fibre. If you used the plastic alone and left the fibres out, what would the racket be like?'),
            [
              [q('Cứng hơn, vì nhựa không còn bị sợi chen vào', 'Stiffer, with no fibres in the way'), q('Sợi carbon chịu kéo tốt hay kém hơn nhựa?', 'Is carbon fibre better or worse at taking pull?')],
              [q('Nặng gấp nhiều lần, vì sợi làm vợt nhẹ đi', 'Many times heavier, as fibres make it light'), q('Bỏ bớt đồ ra thì cây vợt nặng lên được không?', 'Can taking something out make it heavier?')],
              [q('Mềm và dễ gãy, đánh mạnh là cong', 'Weak and floppy, bending at a hard hit'), q('Sợi chịu lực kéo, nhựa chỉ giữ sợi ở đúng chỗ.', 'Fibres take the pull; plastic just keeps them in place.'), true],
              [q('Không khác gì, sợi chỉ để trang trí', 'No change, as fibres are for looks'), q('Người ta tốn tiền thêm sợi carbon chỉ để đẹp sao?', 'Would anyone pay for carbon fibre just for looks?')]
            ],
            q('Cánh máy bay, thuyền đánh cá, chân giả cũng làm theo cách này: nhẹ mà chắc.', 'Plane wings, fishing boats and artificial legs are made the same way: light yet strong.'),
            { svg: figC2, alt: q('Sợi carbon và nhựa.', 'Carbon fibres and plastic.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figNumber, alt: q('Số trong hình tam giác dưới đáy hộp.', 'Numbers in a triangle under a box.'), text: q('Số dưới đáy cho biết loại nhựa: **1** là PET, **2** là HDPE, **5** là PP, **7** là loại khác.', 'The number underneath tells the plastic: **1** is PET, **2** is HDPE, **5** is PP, **7** is others.') },
              { svg: figSea, alt: q('Chai trôi trên biển, rùa và hạt vi nhựa.', 'A bottle at sea, a turtle and microplastic.'), text: q('Nhựa ngoài biển vỡ thành **vi nhựa**. Rùa nhầm túi nilông với sứa rồi nuốt vào.', 'Plastic at sea crumbles into **microplastic**. Turtles take plastic bags for jellyfish and swallow them.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài xếp vật liệu vào ba họ. Ngoài đời, một chất có thể ở hai họ: nylon vừa làm sợi, vừa đúc thành bánh răng.', 'This lesson sorts materials in three families. In life one substance can be in two: nylon makes thread and also gear wheels.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Chất dẻo, tơ và cao su.', 'Plastic, fibre and rubber.') },
        keyPoints: [
          { svg: figPlastic, alt: q('Đúc thành hình.', 'Moulded.'), text: q('Chất dẻo giữ hình, tơ thành sợi, cao su đàn hồi.', 'Plastics keep shape, fibres make thread, rubber springs back.') },
          { svg: figComp, alt: q('Nền và sợi.', 'Matrix and fibres.'), text: q('Composite: nền giữ hình, chất gia cường chịu lực.', 'Composites: a matrix holds shape, a reinforcement takes the load.') },
          { svg: figCycle, alt: q('Chai thành áo.', 'Bottle to shirt.'), text: q('Nhựa nhiệt dẻo tái chế được; bớt dùng vẫn tốt nhất.', 'Thermoplastics can be recycled; using less is still best.') }
        ],
        links: [
          { lesson: 'c12-polymer', note: q('Mạch rời thì mềm khi nóng, mạch lưới thì không.', 'Separate chains soften in heat; nets do not.') }
        ]
      },
      practice: {
        questions: [
          mc('c12ma-p1', 'find-error',
            q('Bao bì ghi “túi nhựa tự huỷ sinh học, vứt đâu cũng được, vài tuần là biến mất”. Lời quảng cáo sai ở đâu?', 'A label says “biodegradable bag: throw it anywhere, gone in a few weeks”. What is wrong with the claim?'),
            [
              [q('Túi nhựa nào cũng tan trong nước mưa', 'Every plastic bag dissolves in rain'), q('Túi đi mưa về có tan không?', 'Does a bag dissolve in the rain?')],
              [q('Không có loại nhựa nào phân huỷ được', 'No plastic of any kind can break down'), q('Nhựa làm từ tinh bột thì vi khuẩn có ăn được không?', 'Can germs eat plastic made from starch?')],
              [q('Túi phải đốt thì mới biến mất an toàn', 'A bag must be burnt to vanish safely'), q('Đốt nhựa ngoài trời thì sinh ra gì?', 'What does open burning of plastic give off?')],
              [q('Nó cần nơi ủ nóng ẩm, có vi sinh vật', 'It needs a warm, damp place with germs'), q('Ngoài bãi biển hay kênh rạch, nó có thể nằm lại rất lâu.', 'On a beach or in a canal it may lie for very long.'), true]
            ],
            q('Có loại “tự huỷ” chỉ vỡ thành mảnh li ti, tức là vi nhựa. Dùng lại túi nhiều lần vẫn tốt hơn.', 'Some “degradable” bags just crumble into tiny bits: microplastic. Using a bag again and again is better.'),
            { svg: figP1, alt: q('Cái túi và mặt trời.', 'A bag and the Sun.') }),
          mc('c12ma-p2', 'what-if',
            q('Trên nhãn áo nylon có hình bàn ủi một chấm: ủi thật nguội. Nếu vặn bàn ủi lên mức cao nhất như ủi vải bông thì sao?', 'A nylon shirt has an iron with one dot on its label: iron cool. What if you turn the iron to its top setting, as for cotton?'),
            [
              [q('Áo phẳng đẹp hơn áo bông', 'It ends up smoother than cotton'), q('Nylon là mạch rời. Gặp nóng thì mạch làm gì?', 'Nylon has separate chains. What do they do in heat?')],
              [q('Áo thấm mồ hôi tốt hơn', 'It soaks up sweat better'), q('Nóng có gắn thêm nhóm OH vào mạch không?', 'Does heat add OH groups to the chain?')],
              [q('Vải co rúm, chảy dính vào bàn ủi', 'It shrivels and melts onto the iron'), q('Nylon là nhựa nhiệt dẻo kéo thành sợi.', 'Nylon is a thermoplastic drawn into thread.'), true],
              [q('Áo biến thành vải bông', 'It turns into cotton'), q('Nhiệt có đổi được loại mắt xích không?', 'Can heat change the kind of unit?')]
            ],
            q('Vải bông là cellulose, không nóng chảy, chỉ cháy khi quá nóng. Vì vậy phải đọc nhãn trước khi ủi.', 'Cotton is cellulose: it does not melt, it just scorches when too hot. So read the label before ironing.'),
            { svg: figP2, alt: q('Áo nylon và bàn ủi.', 'A nylon shirt and an iron.') }),
          mc('c12ma-p3', 'explain',
            q('Trời nóng, mặc áo cotton thấy mát, mặc áo polyester thì mồ hôi dính lưng. Nhưng giặt xong, áo polyester khô trước. Một lí do giải thích cả hai. Lí do nào?', 'On a hot day cotton feels cool, while polyester leaves sweat stuck to your back. Yet after washing, polyester dries first. One reason explains both. Which?'),
            [
              [q('Polyester nặng hơn cotton nên nước rơi xuống nhanh', 'Polyester is heavier, so water drops off it faster'), q('Áo thể thao polyester nặng hay nhẹ khi cầm lên?', 'Is a polyester sports shirt heavy or light?')],
              [q('Mạch cotton có nhiều OH giữ nước, polyester thì ít', 'Cotton has many OH groups that hold water; polyester few'), q('Giữ nước thì hút mồ hôi tốt, nhưng cũng lâu khô.', 'Holding water means it takes up sweat but dries slowly.'), true],
              [q('Cotton có màu trắng nên không bắt nắng khi phơi', 'Cotton is white, so it takes no sunshine on the line'), q('Áo cotton màu đen thì có mau khô hơn hẳn không?', 'Does a black cotton shirt dry far faster?')],
              [q('Polyester có lỗ kim nhỏ để cho mồ hôi chảy ra', 'Polyester has tiny pin holes that let all the sweat run out'), q('Nếu có lỗ thoát thì sao mồ hôi còn dính lưng?', 'If so, why would sweat stick to your back?')]
            ],
            q('Vì vậy nhiều áo trộn cả hai, nhãn ghi 65/35: vừa thấm mồ hôi, vừa mau khô, ít nhăn.', 'So many shirts blend both, labelled 65/35: they take up sweat, dry fast and crease less.'),
            { svg: figP3, alt: q('Áo cotton và áo polyester ướt.', 'A wet cotton shirt and a wet polyester one.') }),
          {
            id: 'c12ma-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một chai nước rỗng bằng nhựa PET nặng 20 g. May một áo khoác nỉ cần 480 g sợi. Khi tái chế hao mất 20% khối lượng nhựa. Cần bao nhiêu chai?', 'An empty PET water bottle weighs 20 g. A fleece jacket needs 480 g of fibre. Recycling loses 20% of the plastic. How many bottles are needed?'),
            figure: { svg: figP4, alt: q('Chai nhựa và áo khoác.', 'Plastic bottles and a jacket.') },
            answer: 30, tolerance: 0, unit: q('chai', 'bottles'),
            commonErrors: [
              { value: 24, feedback: q('Đó là khi không hao gì. Mỗi chai thật ra cho mấy gam sợi?', 'That is with no loss. How much fibre does each bottle really give?') },
              { value: 29, feedback: q('Hao 20% tính trên nhựa cho vào, không phải trên sợi thu được.', 'The 20% loss is of the plastic going in, not of the fibre coming out.') }
            ],
            wrongFeedback: q('Mỗi chai còn lại bao nhiêu gam sau khi hao?', 'How many grams are left from each bottle after the loss?'),
            hint: q('Lấy 480 chia cho số ấy.', 'Divide 480 by that.'),
            explain: q('Mỗi chai cho 20 × 80% = 16 g sợi. 480 : 16 = 30 chai.', 'Each bottle gives 20 × 80% = 16 g of fibre. 480 : 16 = 30 bottles.')
          },
          {
            id: 'c12ma-p5', type: 'order', kind: 'predict',
            prompt: q('Từ cây cao su tới chiếc lốp xe. Xếp các bước.', 'From a rubber tree to a tyre. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cạo vỏ cây, hứng mủ trắng', 'Tap the bark and collect the white sap') },
              { text: q('Cho acid vào để mủ đông lại', 'Add acid so the sap sets') },
              { text: q('Trộn với sulfur và bột than đen', 'Mix with sulfur and black carbon powder') },
              { text: q('Ép vào khuôn lốp rồi nung nóng', 'Press into a tyre mould and heat') }
            ],
            wrongFeedback: q('Nung nóng là lúc các cầu nối hình thành, nên phải tạo hình trước.', 'Bridges form during heating, so it must be shaped first.'),
            hint: q('Mủ, đông, trộn, ép nung.', 'Sap, set, mix, mould and heat.'),
            explain: q('Bột than làm lốp có màu đen, bền gấp nhiều lần và đỡ mòn.', 'The carbon powder makes tyres black, many times tougher and slower to wear.')
          },
          mc('c12ma-p6', 'compute',
            q('Giả sử làm một túi vải tốn năng lượng bằng làm 130 túi nilông. Nhà con mỗi tuần đi chợ dùng 5 túi nilông. Dùng túi vải bao nhiêu tuần thì bắt đầu có lợi?', 'Suppose making one cloth bag takes as much energy as 130 plastic bags. Your family uses 5 plastic bags a week at the market. After how many weeks does the cloth bag pay off?'),
            [
              [q('26 tuần', '26 weeks'), q('130 : 5. Chừng nửa năm, sau đó là lời.', '130 : 5. About half a year; after that you gain.'), true],
              [q('650 tuần', '650 weeks'), q('Con nhân. Mỗi tuần đỡ được 5 túi, vậy phải chia hay nhân?', 'You multiplied. If you save 5 a week, do you divide or multiply?')],
              [q('125 tuần', '125 weeks'), q('Con trừ. Số 5 là cho mỗi tuần, không phải một lần.', 'You subtracted. The 5 is per week, not once.')],
              [q('135 tuần', '135 weeks'), q('Con cộng. Mỗi tuần dùng túi vải thì đỡ được bao nhiêu?', 'You added. How much does each week with cloth save?')]
            ],
            q('Vậy một túi vải dùng vài năm mới thật sự tốt cho môi trường. Mua cả chục cái rồi cất tủ thì lại hại hơn.', 'So a cloth bag is really green when it is used for years. Buying a dozen and leaving them in a cupboard is worse.'),
            { svg: figP6, alt: q('Túi nilông và túi vải.', 'A plastic bag and a cloth bag.') })
        ]
      },
      apply: {
        intro: q('Đống rác cháy ngoài sân, bê tông cốt thép, và ly trà sữa.', 'A burning heap in the yard, reinforced concrete, and a cup of bubble tea.'),
        questions: [
          mc('c12ma-a1', 'real-world',
            q('Cuối ngày, hàng xóm gom rác nhựa và dây điện cũ ra góc sân đốt cho gọn. Khói đen bay sang nhà con. Con làm gì?', 'At day’s end a neighbour piles plastic waste and old cables in the yard and burns them. Black smoke drifts to your home. What do you do?'),
            [
              [q('Vào nhà, đóng cửa, nhờ bố mẹ sang nói chuyện', 'Go in, close up, and ask a parent to talk to them'), q('Đốt PVC sinh khí HCl và dioxin rất độc.', 'Burning PVC gives off HCl gas and highly toxic dioxins.'), true],
              [q('Ra đứng xem cho vui, vì ngoài trời thì khói loãng', 'Go out and watch, as smoke thins out in the open'), q('Khói đang bay về phía nào?', 'Which way is the smoke drifting?')],
              [q('Đổ thêm dầu cho cháy hết thật nhanh, đỡ khói', 'Pour on fuel so it burns up fast with less smoke'), q('Đổ dầu vào lửa thì chuyện gì có thể xảy ra?', 'What can happen when fuel is poured on a fire?')],
              [q('Mang rác nhựa nhà mình sang đốt chung một lần', 'Bring your own plastic over to burn it all at once'), q('Đốt nhiều hơn thì khói ít đi hay nhiều lên?', 'Does burning more make less smoke or more?')]
            ],
            q('Rác nhựa sạch thì bán ve chai để tái chế, phần còn lại đưa cho xe rác. Đốt rác ngoài trời còn bị phạt tiền.', 'Sell clean plastic for recycling and give the rest to the rubbish truck. Open burning can also be fined.'),
            { svg: figA1, alt: q('Đống rác đang cháy và một người.', 'A burning heap of waste and a person.') }),
          mc('c12ma-a2', 'connect',
            q('Thợ xây đặt thanh thép vào khuôn rồi đổ bê tông lên. Thép chịu kéo, bê tông giữ thép và chịu nén. Giống ý nào trong bài?', 'Builders lay steel bars in a mould and pour concrete over them. Steel takes the pull; concrete holds the steel and takes the squeeze. Which idea here is like that?'),
            [
              [q('Lưu hoá cao su', 'Vulcanising rubber'), q('Trong bê tông có phản ứng nối mạch bằng sulfur không?', 'Does sulfur join chains in concrete?')],
              [q('Kéo nhựa nóng chảy thành sợi tơ thật mảnh', 'Drawing molten plastic into very thin thread'), q('Thép ở đây có được kéo ra từ bê tông không?', 'Is the steel drawn out of the concrete?')],
              [q('Tái chế chai nhựa', 'Recycling bottles'), q('Có vật gì được dùng lại lần hai không?', 'Is anything being used a second time?')],
              [q('Composite: sợi gia cường nằm trong nền', 'Composite: strong fibres in a matrix'), q('Hai vật liệu bù điểm yếu cho nhau.', 'Two materials cover each other’s weak points.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bê tông cốt thép rất nặng, còn composite sợi carbon thì nhẹ hơn cả nhôm.', 'The picture breaks at one point: reinforced concrete is very heavy, while carbon fibre composite is lighter than aluminium.'),
            { svg: figA2, alt: q('Bê tông có thép và không có thép.', 'Concrete with steel and without.') }),
          {
            id: 'c12ma-a3', type: 'open', kind: 'explain',
            prompt: q('Đi uống trà sữa, bạn con nói: “Một cái ly nhựa thì đáng gì, có mình tớ thay đổi cũng chẳng ích chi.” Con trả lời sao?', 'Over bubble tea your friend says: “One plastic cup is nothing, and my changing alone will not help.” What do you answer?'),
            figure: { svg: figA3, alt: q('Ly trà sữa và bình nước cá nhân.', 'A bubble tea cup and a reusable bottle.') },
            points: [
              q('Mỗi tuần hai ly thì một năm hơn một trăm ly.', 'Two cups a week make over a hundred a year.'),
              q('Nhựa nằm lại hàng trăm năm, vỡ thành vi nhựa vào cá, vào nước.', 'Plastic lasts for centuries and crumbles into microplastic in fish and water.'),
              q('Mang bình riêng, từ chối ống hút là việc làm được ngay.', 'Bringing a bottle and refusing a straw can start today.')
            ],
            model: q('Một ly thì nhỏ, nhưng tuần hai ly là một năm hơn trăm ly, còn cả lớp mình thì mấy nghìn. Nhựa không mất đi, nó vỡ thành hạt li ti rồi vào cá, vào nước. Tớ không bắt cậu bỏ trà sữa đâu. Mình mang bình riêng, khỏi lấy ống hút, vậy là bớt được rồi.', 'One cup is small, but two a week is over a hundred a year, and thousands for our class. Plastic does not vanish; it crumbles into specks that end up in fish and water. I am not asking you to give up bubble tea. Bring your own bottle, skip the straw, and that is already less.'),
            explain: q('Nói bằng con số nhỏ nhân lên, rồi chỉ ra một việc dễ làm, thường thuyết phục hơn là trách móc.', 'Multiplying a small number up, then offering one easy step, mostly persuades better than blame.')
          }
        ],
        mission: q('Đếm số đồ nhựa dùng một lần nhà mình bỏ trong một ngày. Nhân với 365. Chọn một món bỏ được từ ngày mai.', 'Count the single-use plastic your home throws away in one day. Multiply by 365. Choose one item to give up from tomorrow.')
      },
      review: {
        cards: [
          { id: 'c12ma-r1', front: q('Ba họ vật liệu polymer?', 'What are three families of polymer materials?'), back: q('Chất dẻo, tơ, cao su.', 'Plastics, fibres and rubber.') },
          { id: 'c12ma-r2', front: q('Tơ nylon thuộc loại nào?', 'What kind of fibre is nylon?'), back: q('Tơ tổng hợp.', 'A synthetic fibre.') },
          { id: 'c12ma-r3', front: q('Composite gồm mấy phần chính?', 'What are the main parts of a composite?'), back: q('Chất nền và chất gia cường.', 'A matrix and a reinforcement.') },
          { id: 'c12ma-r4', front: q('Vì sao cotton thấm mồ hôi?', 'Why does cotton take up sweat?'), back: q('Mạch cellulose có nhiều nhóm OH.', 'Cellulose chains have many OH groups.') },
          { id: 'c12ma-r5', front: q('Vì sao không đốt rác nhựa?', 'Why not burn plastic waste?'), back: q('Sinh khí độc như HCl, dioxin.', 'It gives off toxic gases such as HCl and dioxins.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
