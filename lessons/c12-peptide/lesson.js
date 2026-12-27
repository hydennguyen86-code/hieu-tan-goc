/* Lesson: c12-peptide — Amino acid và peptide (Hoá học 12, Chương 3, Bài 9). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-peptide/bead-lab'].model, D = M.draw;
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
  function vial(x, c) { return '<path d="M' + (x - 18) + ',18 V82 Q' + x + ',112 ' + (x + 18) + ',82 V18 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function bottle(x, y, c) { return tile(x - 8, y - 48, 16, 20, '#e2e8f0') + tile(x - 20, y - 30, 40, 74, '#fff') + tile(x - 17, y - 10, 34, 51, c); }

  function bead(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function beads(x, y, r, cs, hot) { var s = '', d = 2 * r + 12, i; for (i = 0; i < cs.length - 1; i += 1) s += path('M' + (x + i * d + r) + ',' + y + ' H' + (x + (i + 1) * d - r), hot ? '#dc2626' : INK, hot ? 7 : 4); for (i = 0; i < cs.length; i += 1) s += bead(x + i * d, y, r, cs[i]); return s; }
  var G = '#fde68a', A = '#86efac', V = '#fca5a5', L = '#a5b4fc';
  function amino(x, l, r, cl, cr) { return big(x - 86, 73, l, cl, 26) + path('M' + (x - 44) + ',64 H' + (x - 22), INK, 4) + bead(x, 64, 20, G) + path('M' + (x + 22) + ',64 H' + (x + 44), INK, 4) + big(x + 92, 73, r, cr, 26); }
  function bowl(x) { return '<path d="M' + (x - 40) + ',62 H' + (x + 40) + ' Q' + (x + 34) + ',104 ' + x + ',104 Q' + (x - 34) + ',104 ' + (x - 40) + ',62 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>'; }
  function wagon(x, c) { return tile(x - 32, 40, 64, 36, c) + bead(x - 18, 86, 8, '#475569') + bead(x + 18, 86, 8, '#475569'); }

  var figHook = card(bowl(66) + leaf(66, 44) + sep(128) + [[176, 80], [196, 80], [216, 80], [186, 66], [206, 66], [196, 52]].map(function (p) { return bead(p[0], p[1], 7, '#fff'); }).join('') + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figAA = card(amino(196, 'NH₂', 'COOH', '#2563eb', '#dc2626'), 126);
  var figZw = card(amino(196, 'NH₃⁺', 'COO⁻', '#2563eb', '#dc2626'), 126);
  var figR = card(bead(60, 62, 30, G) + bead(152, 62, 30, A) + bead(244, 62, 30, V) + bead(336, 62, 30, L), 126);

  /* learning part 2 */
  var figAmpho = card(big(52, 74, 'H⁺', RED, 34) + go(86, 62, 130, 62, INK) + bead(200, 62, 32, G) + go(314, 62, 270, 62, INK) + big(354, 73, 'OH⁻', '#2563eb', 28), 126);
  var figPep = card(bead(50, 62, 26, G) + path('M78,62 H96', INK, 5) + big(172, 73, 'CO–NH', '#dc2626', 32) + path('M248,62 H266', INK, 5) + bead(294, 62, 26, A) + drop(362, 62), 126);
  var figBiu = card(beads(34, 62, 16, [G, A, V], 1) + go(150, 62, 194, 62, INK) + vial(236, '#8b5cf6') + sep(280) + big(338, 74, 'Cu²⁺', '#1d4ed8', 32), 126);

  /* where you meet it */
  var figFood = card(bowl(66) + path('M36,56 Q66,30 96,56', '#cbd5e1', 9) + sep(128) + bead(166, 72, 11, '#65a30d') + bead(192, 72, 11, '#65a30d') + bead(179, 50, 11, '#65a30d') + sep(224) + beads(256, 62, 12, [G, A, V, L]), 126);
  var figBody = card(man(56) + sep(104) + beads(136, 62, 13, [V, G, L, A, G]) + sep(316) + drop(352, 62), 126);

  /* questions */
  var figC1 = card(tile(36, 44, 70, 40, '#fff') + sep(134) + vial(180, '#e0f2fe') + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(bead(60, 62, 30, G) + sep(110) + bead(160, 62, 30, A) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(beads(40, 62, 20, [G, A]) + sep(134) + beads(174, 62, 20, [A, G]) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(tile(34, 40, 16, 60, '#dc2626') + tile(210, 40, 16, 60, '#1e293b') + tile(56, 60, 148, 40, '#e0f2fe') + bead(130, 80, 13, G) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(bowl(66) + path('M36,56 Q66,30 96,56', '#cbd5e1', 9) + sep(128) + bead(166, 72, 13, '#65a30d') + bead(198, 72, 13, '#65a30d') + bead(182, 46, 13, '#65a30d') + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(beads(50, 62, 26, [A, A, A]) + sep(222) + drop(254, 62) + big(344, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(beads(30, 40, 10, [G, A, V, L, G, A]) + beads(30, 86, 10, [L, V, A, G, L, V, A, G]) + big(344, 84, '?', RED, 54), 126);
  var figA1 = card(tile(40, 26, 46, 78, '#1e293b') + tile(46, 50, 34, 30, '#fff') + sep(120) + man(170) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(wagon(70, G) + path('M104,62 H136', '#dc2626', 8) + wagon(170, A) + sep(226) + bead(262, 62, 11, '#94a3b8') + big(344, 84, '?', RED, 54), 126);
  var figA3 = card(tile(40, 30, 62, 74, '#fff') + tile(46, 44, 50, 18, '#dc2626') + sep(130) + bowl(190) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(big(54, 73, 'NH₂', '#2563eb', 26) + path('M86,64 H100', INK, 4) + bead(118, 64, 16, G) + path('M136,64 H150', INK, 4) + big(196, 73, 'COOH', '#dc2626', 26) + sep(250) + beads(278, 64, 13, [G, A, V], 1), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-peptide',
    version: 1,
    minutes: 45,
    summary: q('Amino acid là những hạt có hai đầu móc được vào nhau. Xâu chúng lại thì thành peptide, rồi thành thịt, tóc, máu của con.', 'Amino acids are beads with two ends that hook together. Thread them and you get peptides, then your muscle, hair and blood.'),
    terms: [q('amino acid', 'amino acid'), q('ion lưỡng cực', 'zwitterion'), q('liên kết peptide', 'peptide bond'), q('phản ứng màu biuret', 'biuret test')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 9: Amino acid và peptide', 'Grade 12 chemistry: amino acids and peptides (Vietnamese)'), url: 'https://www.youtube.com/watch?v=c1MyZSe2H3Y' },
      { kind: 'video', lang: 'en', source: 'The Organic Chemistry Tutor', verified: '2026-12-27', title: q('Giới thiệu amino acid (tiếng Anh)', 'Introduction to Amino Acids'), url: 'https://www.youtube.com/watch?v=DwBxI2QPsZU' }
    ],
    steps: {
      hook: {
        scenario: q('Nồi canh rau chỉ có rau với nước, nhạt nhẽo. Mẹ cho một nhúm bột ngọt, nếm lại thì ngọt như canh nấu xương.', 'A pot of soup with just greens and water is bland. Mum adds a pinch of MSG, and it tastes as if it had been made with bones.'),
        prompt: q('Vì sao bột ngọt cho vị giống nước xương?', 'Why does MSG taste like bone broth?'),
        figure: { svg: figHook, alt: q('Chén canh rau và nhúm bột ngọt.', 'A bowl of soup and a pinch of MSG.') },
        options: [
          { text: q('Trong đó có rất nhiều đường', 'It has a lot of sugar in it') },
          { text: q('Nó đến từ một amino acid', 'It comes from an amino acid') },
          { text: q('Nó làm từ xương nghiền nhỏ', 'It is made of ground bones') }
        ],
        answer: 2,
        reveal: q('Ninh xương lâu thì đạm vỡ dần, thả ra glutamic acid. Lưỡi có chỗ riêng để nhận chất này, gọi là vị umami. Bột ngọt là muối của chính glutamic acid ấy, ngày nay làm bằng cách lên men mật mía hoặc tinh bột.', 'Simmer bones for long and the protein breaks down, releasing glutamic acid. The tongue has its own sensor for it, for the taste called umami. MSG is a salt of that same glutamic acid, made today by fermenting molasses or starch.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-peptide/bead-lab',
        tasks: [
          { id: 'c12aa-t1', auto: true, text: q('Mở Màu với đồng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Colour with copper. Get 4 cases right on the first guess.') },
          { id: 'c12aa-t2', auto: true, text: q('Mở Đếm chỗ nối. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Count the joins. Get 4 cases right on the first guess.') },
          { id: 'c12aa-t3', auto: false, text: q('Đọc nhãn một gói mì hay hạt nêm: tìm chữ “monosodium glutamate” hoặc E621. Có bao nhiêu sodium trong một gói? Làm xong thì đánh dấu.', 'Read the label on instant noodles or seasoning: look for “monosodium glutamate” or E621. How much sodium is in a pack? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một hạt, hai đầu', 'One bead, two ends'), items: [
              { svg: figAA, alt: q('NH₂ một đầu, COOH đầu kia.', 'NH₂ at one end, COOH at the other.'), text: q('**Amino acid** có cả nhóm **NH₂** và nhóm **COOH** trong một phân tử.', 'An **amino acid** has both an **NH₂** group and a **COOH** group in one molecule.') },
              { svg: figZw, alt: q('NH₃⁺ một đầu, COO⁻ đầu kia.', 'NH₃⁺ at one end, COO⁻ at the other.'), text: q('COOH trao H⁺ cho NH₂ ngay trong phân tử, thành **ion lưỡng cực**: một đầu dương, một đầu âm.', 'COOH hands H⁺ to NH₂ within the molecule, giving a **zwitterion**: one plus end, one minus end.') },
              { svg: figR, alt: q('Những hạt khác màu nhau.', 'Beads of different colours.'), text: q('Mỗi loại khác nhau ở gốc **R**: glycine, alanine, valine, lysine… Cơ thể dùng khoảng **20 loại**.', 'Each kind differs in its **R** group: glycine, alanine, valine, lysine… The body uses about **20 kinds**.') }
          ] },
          { type: 'check', question: mc('c12aa-c1', 'explain',
            q('Acetic acid (M = 60) là chất lỏng ở nhiệt độ phòng. Glycine (M = 75) lại là tinh thể, nung trên 200 °C mới chảy và phân huỷ. Vì sao khác xa thế?', 'Acetic acid (M = 60) is a liquid at room temperature. Glycine (M = 75) is a crystal that melts and breaks down above 200 °C. Why such a gap?'),
            [
              [q('Vì glycine nặng gấp nhiều lần acetic acid', 'Glycine is many times heavier than acetic acid'), q('So hai số M trong đề xem.', 'Compare the two M values given.')],
              [q('Vì đầu dương hút đầu âm của phân tử kế bên', 'Plus ends pull on the minus ends of neighbours'), q('Chúng xếp thành tinh thể gần giống muối.', 'They stack into crystals much like a salt.'), true],
              [q('Vì glycine có vị ngọt nên phải giống đường', 'Glycine tastes sweet, so it must be like sugar'), q('Vị ngọt có quyết định nhiệt độ nóng chảy không?', 'Does a sweet taste set the melting point?')],
              [q('Vì trong glycine có nguyên tử kim loại', 'There is a metal atom inside glycine'), q('Glycine gồm những nguyên tố nào?', 'Which elements make up glycine?')]
            ],
            q('Vì thế amino acid tan tốt trong nước mà gần như không tan trong xăng dầu.', 'This is why amino acids dissolve well in water and hardly at all in petrol.'),
            { svg: figC1, alt: q('Tinh thể glycine và acetic acid lỏng.', 'Glycine crystals and liquid acetic acid.') }) },
          { type: 'chain', title: q('Phản ứng và nối mạch', 'Reacting and joining'), items: [
              { svg: figAmpho, alt: q('Hạt nhận H⁺ hoặc nhường H⁺ cho OH⁻.', 'A bead takes H⁺, or gives H⁺ to OH⁻.'), text: q('Có cả hai nhóm nên amino acid **lưỡng tính**: phản ứng được với **acid** lẫn **base**.', 'With both groups, amino acids are **amphoteric**: they react with **acids** and with **bases**.') },
              { svg: figPep, alt: q('Hai hạt nối bằng CO–NH, thoát ra nước.', 'Two beads joined by CO–NH, giving off water.'), text: q('COOH của hạt này nối NH₂ của hạt kia thành **liên kết peptide CO–NH**. Mạch thu được gọi là **peptide**.', 'COOH of one bead joins NH₂ of the next in a **peptide bond, CO–NH**. The chain is called a **peptide**.') },
              { svg: figBiu, alt: q('Mạch ba hạt với đồng cho màu tím.', 'A chain of three beads with copper goes violet.'), text: q('Mạch từ **ba amino acid** trở lên cho màu **tím** với Cu(OH)₂ trong kiềm. Đó là **phản ứng màu biuret**.', 'Chains of **three or more** amino acids turn **violet** with Cu(OH)₂ in alkali. This is the **biuret test**.') }
          ] },
          { type: 'check', question: mc('c12aa-c2', 'predict',
            q('Trộn glycine với alanine rồi cho chúng nối từng cặp một cách tuỳ ý. Có thể thu được bao nhiêu loại dipeptide?', 'Mix glycine and alanine and let them join in pairs at random. How many kinds of dipeptide can form?'),
            [
              [q('Một loại', 'One kind'), q('Hai phân tử glycine có nối với nhau được không?', 'Can two glycine join each other?')],
              [q('Hai loại', 'Two kinds'), q('Con đã tính cặp cùng loại chưa?', 'Did you count pairs of the same kind?')],
              [q('Bốn loại', 'Four kinds'), q('Gly–Gly, Ala–Ala, Gly–Ala và Ala–Gly.', 'Gly–Gly, Ala–Ala, Gly–Ala and Ala–Gly.'), true],
              [q('Tám loại', 'Eight kinds'), q('Mỗi vị trí có mấy lựa chọn? Có mấy vị trí?', 'How many choices per place, and how many places?')]
            ],
            q('Với 20 loại amino acid thì dipeptide đã có 400 loại. Mạch dài hơn thì gần như vô tận.', 'With 20 amino acids there are 400 dipeptides. Longer chains are all but endless in number.'),
            { svg: figC2, alt: q('Glycine và alanine.', 'Glycine and alanine.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figFood, alt: q('Cơm, đậu và chuỗi hạt.', 'Rice, beans and a chain of beads.'), text: q('Đạm trong **cơm, đậu, trứng, cá** được cắt thành amino acid, rồi cơ thể nối lại theo ý mình.', 'Protein in **rice, beans, eggs and fish** is cut into amino acids, then your body joins them its own way.') },
              { svg: figBody, alt: q('Người, một mạch peptide và giọt máu.', 'A person, a peptide chain and a drop of blood.'), text: q('Nhiều **hormone** là peptide. **Oxytocin** chỉ có 9 amino acid mà giúp mẹ sinh con và tiết sữa.', 'Many **hormones** are peptides. **Oxytocin** has just 9 amino acids, yet it helps mothers give birth and nurse.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Mỗi amino acid được vẽ như một hạt tròn. Thật ra mỗi loại có hình dạng và kích thước riêng.', 'Each amino acid is drawn as a round bead. In truth every kind has its own shape and size.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Amino acid và chuỗi peptide.', 'An amino acid and a peptide chain.') },
        keyPoints: [
          { svg: figZw, alt: q('NH₃⁺ và COO⁻.', 'NH₃⁺ and COO⁻.'), text: q('Amino acid có NH₂ và COOH, tồn tại dạng ion lưỡng cực.', 'Amino acids have NH₂ and COOH and exist as zwitterions.') },
          { svg: figPep, alt: q('CO–NH.', 'CO–NH.'), text: q('Liên kết peptide CO–NH nối các amino acid, mất H₂O.', 'The peptide bond CO–NH joins amino acids and loses H₂O.') },
          { svg: figBiu, alt: q('Màu tím.', 'Violet.'), text: q('Từ ba amino acid trở lên: màu tím với Cu(OH)₂.', 'Three amino acids or more: violet with Cu(OH)₂.') }
        ],
        links: [
          { lesson: 'c12-amine', note: q('NH₂ nhận H⁺ nhờ cặp electron trên N.', 'NH₂ takes H⁺ with the electron pair on N.') }
        ]
      },
      practice: {
        questions: [
          mc('c12aa-p1', 'find-error',
            q('Một bạn nói: “Gly–Ala và Ala–Gly là cùng một chất, chỉ viết ngược thôi, như cầm cây thước quay đầu.” Bạn nhầm ở đâu?', 'A classmate says: “Gly–Ala and Ala–Gly are one substance written backwards, like turning a ruler round.” Where is the slip?'),
            [
              [q('Hai chất có khối lượng khác nhau', 'The two have different masses'), q('Hai chất có cùng số nguyên tử từng loại không?', 'Do both have the same count of each atom?')],
              [q('Alanine không nối được với glycine', 'Alanine cannot join with glycine'), q('Mỗi amino acid có những nhóm nào để nối?', 'Which groups does each amino acid have for joining?')],
              [q('Cả hai đều không phải là peptide', 'Neither of the two is a peptide'), q('Hai amino acid nối nhau thì gọi là gì?', 'What do we call two joined amino acids?')],
              [q('Hai đầu mạch không giống nhau', 'The two ends of a chain differ'), q('Một đầu còn NH₂, đầu kia còn COOH.', 'One end keeps NH₂, the other keeps COOH.'), true]
            ],
            q('Người ta quy ước viết đầu còn NH₂ bên trái. Như chữ “cá” và “ác”: đủ chữ cái như nhau mà nghĩa khác.', 'By custom the NH₂ end is written on the left. It is like “on” and “no”: the same letters, another meaning.'),
            { svg: figP1, alt: q('Hai dipeptide.', 'Two dipeptides.') }),
          mc('c12aa-p2', 'what-if',
            q('Cho glycine vào dung dịch rất acid rồi cắm hai điện cực. Glycine sẽ đi về phía nào?', 'Put glycine in a strongly acidic solution with two electrodes. Which way does glycine move?'),
            [
              [q('Về cực dương', 'To the plus electrode'), q('Trong acid, glycine nhận thêm H⁺ hay mất đi?', 'In acid, does glycine gain or lose H⁺?')],
              [q('Đứng yên giữa hai cực', 'It stays in the middle'), q('Muốn đứng yên thì điện tích phải bằng bao nhiêu?', 'What must the charge be for it to stay still?')],
              [q('Về cực âm', 'To the minus electrode'), q('Đầu COO⁻ đã nhận H⁺, chỉ còn đầu mang điện dương.', 'COO⁻ has taken H⁺, so just the plus end is charged.'), true],
              [q('Bay lên thành khí', 'Up and off as a gas'), q('Ion có dễ bay hơi không?', 'Do ions evaporate easily?')]
            ],
            q('Đổi pH là đổi hướng chạy. Bệnh viện dùng cách này, gọi là điện di, để tách các protein trong máu.', 'Change the pH and you change the direction. Hospitals use this, called electrophoresis, to separate blood proteins.'),
            { svg: figP2, alt: q('Glycine giữa hai điện cực.', 'Glycine between two electrodes.') }),
          mc('c12aa-p3', 'explain',
            q('Đạm của gạo thiếu lysine, đạm của đậu thì thiếu methionine. Người ăn chay thường ăn cơm chung với đậu. Cách ăn ấy có lợi gì?', 'Rice protein is short of lysine; bean protein is short of methionine. Vegetarians often eat rice with beans. What is the benefit?'),
            [
              [q('Đậu làm cơm có ít tinh bột hơn hẳn', 'Beans leave the rice with far less starch'), q('Hạt cơm đã nấu có mất tinh bột vì nằm cạnh đậu không?', 'Does cooked rice lose starch by sitting next to beans?')],
              [q('Thứ này thiếu thì thứ kia bù vào', 'What one lacks, the other supplies'), q('Cơ thể có đủ các loại hạt để nối mạch mới.', 'The body then has every bead it needs for new chains.'), true],
              [q('Cơm giúp đậu chuyển thành thịt', 'Rice helps turn the beans into meat'), q('Trong bụng mình có xưởng làm thịt không?', 'Is there a meat factory in your belly?')],
              [q('Hai thứ trộn lại thì hết cần ăn rau', 'Mixed together, they replace all greens'), q('Cơm và đậu có đủ vitamin C không?', 'Do rice and beans hold enough vitamin C?')]
            ],
            q('Chín loại amino acid cơ thể không tự làm ra được, phải lấy từ thức ăn. Trứng, sữa, cá, thịt, đậu nành có gần đủ.', 'There are nine amino acids the body cannot make, so food must supply them. Eggs, milk, fish, meat and soy have nearly all.'),
            { svg: figP3, alt: q('Chén cơm và hạt đậu.', 'A bowl of rice and beans.') }),
          {
            id: 'c12aa-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nối ba phân tử alanine (M = 89) thành một mạch hở. Mỗi chỗ nối mất một phân tử nước (M = 18). Mạch ấy có M bằng bao nhiêu?', 'Join three alanine molecules (M = 89) into an open chain. Each join loses one water (M = 18). What is M of the chain?'),
            figure: { svg: figP4, alt: q('Ba alanine và giọt nước.', 'Three alanine and a drop of water.') },
            answer: 231, tolerance: 0, unit: q('g/mol', 'g/mol'),
            commonErrors: [
              { value: 267, feedback: q('Con mới cộng ba alanine. Khi nối thì mất gì?', 'You just added three alanine. What is lost on joining?') },
              { value: 213, feedback: q('Ba hạt xếp thành hàng thì có mấy chỗ nối?', 'How many joins are there between three beads in a row?') }
            ],
            wrongFeedback: q('Đếm số chỗ nối trước.', 'Count the joins first.'),
            hint: q('Lấy 3 × 89 trừ đi phần nước.', 'Take 3 × 89 and subtract the water.'),
            explain: q('3 × 89 = 267. Hai chỗ nối mất 2 × 18 = 36. Còn 231.', '3 × 89 = 267. Two joins lose 2 × 18 = 36. That leaves 231.')
          },
          {
            id: 'c12aa-p5', type: 'order', kind: 'predict',
            prompt: q('Con ăn quả trứng. Xếp hành trình của chất đạm từ trứng tới bắp tay.', 'You eat an egg. Put the journey of its protein, from egg to biceps, in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Dạ dày cắt mạch dài thành những đoạn ngắn', 'The stomach cuts long chains into short pieces') },
              { text: q('Ruột non cắt tiếp thành từng amino acid', 'The small intestine cuts them into single amino acids') },
              { text: q('Amino acid theo máu đi khắp cơ thể', 'Amino acids travel round the body in the blood') },
              { text: q('Tế bào cơ nối chúng lại thành mạch mới', 'Muscle cells join them into new chains') }
            ],
            wrongFeedback: q('Mạch dài có chui qua thành ruột được không?', 'Can a long chain pass through the gut wall?'),
            hint: q('Dạ dày, ruột non, máu, cơ.', 'Stomach, small intestine, blood, muscle.'),
            explain: q('Giống tháo một ngôi nhà lego lấy từng viên, rồi xếp thành ngôi nhà khác.', 'It is like taking a brick house apart and building another from the pieces.')
          },
          mc('c12aa-p6', 'compute',
            q('Insulin gồm hai mạch hở: một mạch 21 amino acid, một mạch 30 amino acid. Trong hai mạch có tổng cộng bao nhiêu liên kết peptide?', 'Insulin has two open chains: one of 21 amino acids and one of 30. How many peptide bonds are there in all?'),
            [
              [q('49', '49'), q('Mạch thứ nhất 20 chỗ nối, mạch thứ hai 29.', 'The first chain has 20 joins, the second 29.'), true],
              [q('51', '51'), q('Đó là số hạt. Số chỗ nối có bằng số hạt không?', 'That is the number of beads. Are joins equal to beads?')],
              [q('50', '50'), q('Con coi như một mạch dài. Đề nói có mấy mạch?', 'You treated it as one long chain. How many chains are there?')],
              [q('29', '29'), q('Con mới tính một mạch.', 'You counted just one chain.')]
            ],
            q('20 + 29 = 49. Hai mạch được giữ với nhau bằng cầu nối S–S, không phải liên kết peptide.', '20 + 29 = 49. The two chains are held together by S–S bridges, which are not peptide bonds.'),
            { svg: figP6, alt: q('Hai mạch hạt.', 'Two chains of beads.') })
        ]
      },
      apply: {
        intro: q('Dòng chữ nhỏ trên lon nước, hai toa tàu, và tin đồn về bột ngọt.', 'Small print on a can, two railway wagons, and a rumour about MSG.'),
        questions: [
          mc('c12aa-a1', 'real-world',
            q('Bạn thân con mắc bệnh PKU, bác sĩ dặn phải kiêng phenylalanine. Lon nước ngọt không đường ghi “có chứa phenylalanine”. Bạn định uống. Con làm gì?', 'Your best friend has PKU, and the doctor said to avoid phenylalanine. A sugar-free soda says “contains phenylalanine”. Your friend is about to drink. What do you do?'),
            [
              [q('Chỉ dòng chữ đó cho bạn xem và khuyên bạn đừng uống', 'Show your friend that line and say not to drink it'), q('Chất ngọt aspartame khi tiêu hoá sẽ sinh ra phenylalanine.', 'The sweetener aspartame releases phenylalanine on digestion.'), true],
              [q('Bảo bạn cứ uống, vì không đường nghĩa là tốt cho mọi người', 'Say it is fine: sugar-free means good for everyone'), q('Không đường có nghĩa là không có chất bạn phải kiêng không?', 'Does sugar-free mean free of what your friend must avoid?')],
              [q('Pha thêm nước lọc cho loãng rồi mời bạn uống hết lon', 'Water it down, then let your friend finish the can'), q('Pha loãng rồi uống hết thì lượng chất ấy có giảm không?', 'If all of it is drunk, does diluting cut the amount?')],
              [q('Đợi xem bạn có mệt không rồi mới nói cho bạn biết', 'Wait to see if your friend feels ill before saying so'), q('Tác hại của bệnh này có hiện ra ngay không?', 'Does harm from this illness show at once?')]
            ],
            q('Người mắc PKU không xử lí được phenylalanine, chất này tích lại gây hại não. Người không mắc bệnh thì không cần tránh.', 'People with PKU cannot process phenylalanine, and the build-up harms the brain. Others need not avoid it.'),
            { svg: figA1, alt: q('Lon nước ngọt có nhãn và một bạn.', 'A labelled soda can and a friend.') }),
          mc('c12aa-a2', 'connect',
            q('Muốn móc hai toa tàu, thợ phải tháo hai cái nắp chụp trên móc và bỏ ra. Đoàn tàu càng dài thì số nắp bỏ ra càng nhiều. Giống ý nào trong bài?', 'To couple two railway wagons, a worker takes off the two caps on the hooks. The longer the train, the more caps are removed. Which idea here is like that?'),
            [
              [q('Amino acid tan tốt trong nước', 'Amino acids dissolve in water'), q('Ví dụ có gì tan ra không?', 'Is anything dissolving?')],
              [q('Mạch dài cho màu tím với đồng', 'Long chains go violet with copper'), q('Ví dụ có gì đổi màu không?', 'Does anything change colour?')],
              [q('Mỗi loại hạt có một gốc R riêng', 'Each bead has its own R group'), q('Đề đang nói về toa tàu hay về việc móc toa?', 'Is it about the wagons or about coupling them?')],
              [q('Mỗi lần nối lại mất đi một H₂O', 'Every join gives off one H₂O'), q('Một nắp như H, nắp kia như OH.', 'One cap is like H, the other like OH.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: thợ tháo toa ra dễ dàng, còn muốn cắt mạch peptide phải có enzyme hoặc đun lâu với acid.', 'The picture breaks at one point: wagons uncouple easily, while cutting a peptide takes an enzyme or long heating with acid.'),
            { svg: figA2, alt: q('Hai toa tàu móc nhau và cái nắp.', 'Two coupled wagons and a cap.') }),
          {
            id: 'c12aa-a3', type: 'open', kind: 'explain',
            prompt: q('Em con đọc trên mạng: “Bột ngọt là hoá chất nhân tạo, ăn vào hại não.” Con nói gì với em?', 'Your sibling read online: “MSG is an artificial chemical that harms the brain.” What do you say?'),
            figure: { svg: figA3, alt: q('Gói bột ngọt và chén canh.', 'A pack of MSG and a bowl of soup.') },
            points: [
              q('Bột ngọt là muối của glutamic acid, có sẵn trong cà chua, nấm, thịt.', 'MSG is a salt of glutamic acid, found in tomatoes, mushrooms and meat.'),
              q('Dùng lượng nêm nếm thường ngày được coi là an toàn.', 'Everyday seasoning amounts are considered safe.'),
              q('Nó cũng chứa sodium, nên nêm vừa phải.', 'It also contains sodium, so use a modest amount.')
            ],
            model: q('Chất tạo vị trong bột ngọt là glutamate, có sẵn trong cà chua, nấm, thịt. Cơ quan an toàn thực phẩm nhiều nước coi lượng nêm thường ngày là an toàn. Nhưng nó có sodium như muối, nên nêm ít thôi. Đọc tin trên mạng, em xem ai viết và có nguồn không.', 'What gives MSG its taste is glutamate, found in tomatoes, mushrooms and meat. Food safety agencies in many countries consider everyday amounts safe. But it has sodium, like salt, so use a little. When you read news online, check who wrote it and the source.'),
            explain: q('“Có tên hoá học” không có nghĩa là độc. Nước cũng là một chất hoá học.', '“It has a chemical name” does not mean toxic. Water is a chemical too.')
          }
        ],
        mission: q('Lấy hạt cườm hoặc nui nhiều màu. Dùng đúng ba màu, mỗi màu một hạt, con xâu được bao nhiêu chuỗi khác nhau nếu đầu chuỗi có nút thắt? Vẽ lại từng chuỗi.', 'Take beads or pasta in several colours. With exactly three colours, one bead each, how many different strings can you make if one end has a knot? Draw each one.')
      },
      review: {
        cards: [
          { id: 'c12aa-r1', front: q('Amino acid có hai nhóm nào?', 'Which two groups does an amino acid have?'), back: q('NH₂ và COOH.', 'NH₂ and COOH.') },
          { id: 'c12aa-r2', front: q('Ion lưỡng cực là gì?', 'What is a zwitterion?'), back: q('Phân tử có một đầu dương và một đầu âm.', 'A molecule with one plus end and one minus end.') },
          { id: 'c12aa-r3', front: q('Liên kết peptide là nhóm nào?', 'Which group is the peptide bond?'), back: q('CO–NH, sinh ra khi mất một H₂O.', 'CO–NH, formed as one H₂O is lost.') },
          { id: 'c12aa-r4', front: q('Mạch hở có n amino acid thì có mấy liên kết peptide?', 'How many peptide bonds are in an open chain of n amino acids?'), back: q('n − 1.', 'n − 1.') },
          { id: 'c12aa-r5', front: q('Khi nào có phản ứng màu biuret?', 'When does the biuret test work?'), back: q('Từ ba amino acid trở lên, cho màu tím.', 'From three amino acids up, giving violet.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
