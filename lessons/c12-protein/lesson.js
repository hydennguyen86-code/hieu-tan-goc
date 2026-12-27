/* Lesson: c12-protein — Protein và enzyme (Hoá học 12, Chương 3, Bài 10). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-protein/fold-lab'].model, D = M.draw;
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
  function catch1(x, y) { return path('M' + (x - 34) + ',' + y + ' L' + x + ',' + (y - 16) + ' L' + x + ',' + (y + 16) + ' Z', INK, 3) + '<path d="M' + (x - 34) + ',' + (y - 16) + ' L' + (x - 14) + ',' + y + ' L' + (x - 34) + ',' + (y + 16) + ' Z M' + (x - 18) + ',' + y + ' Q' + (x + 12) + ',' + (y - 34) + ' ' + (x + 44) + ',' + y + ' Q' + (x + 12) + ',' + (y + 34) + ' ' + (x - 18) + ',' + y + ' Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + dot(x + 28, y - 5, 4, INK); }
  function fold(x, y) { return path('M' + (x - 32) + ',' + y + ' C' + (x - 32) + ',' + (y - 36) + ' ' + (x + 32) + ',' + (y - 36) + ' ' + (x + 32) + ',' + y + ' C' + (x + 32) + ',' + (y + 34) + ' ' + (x - 18) + ',' + (y + 34) + ' ' + (x - 18) + ',' + y + ' C' + (x - 18) + ',' + (y - 18) + ' ' + (x + 16) + ',' + (y - 18) + ' ' + (x + 16) + ',' + (y + 2), '#7c3aed', 7); }
  function loose(x, y) { return path('M' + x + ',' + y + ' Q' + (x + 16) + ',' + (y - 26) + ' ' + (x + 32) + ',' + y + ' Q' + (x + 48) + ',' + (y + 26) + ' ' + (x + 64) + ',' + y + ' Q' + (x + 80) + ',' + (y - 26) + ' ' + (x + 96) + ',' + y, '#7c3aed', 7); }
  function rope(x) { return path('M' + x + ',26 Q' + (x + 26) + ',45 ' + x + ',64 Q' + (x - 26) + ',83 ' + x + ',102 M' + (x + 14) + ',26 Q' + (x - 12) + ',45 ' + (x + 14) + ',64 Q' + (x + 40) + ',83 ' + (x + 14) + ',102', '#92400e', 6); }
  function egg(x, y, c) { return '<path d="M' + x + ',' + (y - 32) + ' C' + (x + 22) + ',' + (y - 32) + ' ' + (x + 34) + ',' + (y + 28) + ' ' + x + ',' + (y + 28) + ' C' + (x - 34) + ',' + (y + 28) + ' ' + (x - 22) + ',' + (y - 32) + ' ' + x + ',' + (y - 32) + ' Z" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function lock(x) { return '<path d="M' + (x - 34) + ',40 H' + (x - 12) + ' L' + x + ',58 L' + (x + 12) + ',40 H' + (x + 34) + ' V96 H' + (x - 34) + ' Z" fill="#86efac" stroke="' + INK + '" stroke-width="3"/>'; }

  var figHook = card(catch1(56, 62) + sep(122) + tile(148, 28, 60, 74, '#a16207') + sep(232) + tile(260, 46, 34, 58, '#b45309') + tile(270, 26, 14, 20, '#fff') + big(350, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figChain = card(beads(34, 62, 12, [G, A, V, L, A, G]) + go(248, 62, 288, 62, INK) + fold(338, 62), 126);
  var figShape = card(rope(46) + rope(112) + sep(168) + fold(222, 62) + fold(312, 62), 126);
  var figConj = card(fold(66, 62) + dot(66, 62, 9, '#dc2626') + sep(128) + big(174, 74, 'Fe', '#dc2626', 34) + sep(222) + drop(262, 62) + go(296, 62, 336, 62, INK) + big(366, 72, 'O₂', '#0284c7', 28), 126);

  /* learning part 2 */
  var figDen = card(fold(54, 62) + go(102, 62, 146, 62, INK) + loose(164, 62) + sep(286) + fire(334, 80, 1), 126);
  var figCol = card(egg(48, 64) + sep(96) + vial(136, '#8b5cf6') + big(210, 73, 'Cu²⁺', '#1d4ed8', 28) + sep(254) + vial(290, '#facc15') + big(354, 73, 'HNO₃', INK, 24), 126);
  var figEnz = card('<path d="M36,24 H84 L60,56 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + lock(60).replace(/,40/g, ',56').replace(',58', ',74') + go(116, 72, 158, 72, INK) + lock(212) + '<path d="M184,20 H206 L200,36 Z M240,20 H218 L224,36 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + sep(270) + loose(290, 62), 126);

  /* where you meet it */
  var figUse = card(tile(44, 32, 44, 70, '#fff') + tile(44, 32, 44, 20, '#38bdf8') + sep(118) + tile(146, 44, 74, 52, '#fef9c3') + sep(248) + pot(320, 74, '#e2e8f0'), 126);
  var figBody = card(man(56) + sep(104) + rope(140) + sep(184) + drop(226, 62) + sep(268) + tile(290, 46, 90, 32, '#fca5a5') + path('M300,62 H370', INK, 3), 126);

  /* questions */
  var figC1 = card(rope(56) + sep(112) + egg(160, 64) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(egg(56, 64) + sep(104) + big(172, 74, 'C₂H₅OH', INK, 28) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(egg(56, 64) + go(96, 62, 140, 62, INK) + egg(182, 64, '#fef9c3') + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(tile(36, 50, 62, 48, '#fca5a5') + sep(126) + tile(154, 30, 54, 70, '#94a3b8') + tile(154, 48, 54, 30, '#facc15') + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(tile(38, 28, 52, 74, '#fff') + tile(38, 28, 52, 22, '#38bdf8') + sep(118) + '<path d="M150,36 L170,28 H200 L220,36 L212,58 L204,54 V100 H166 V54 L158,58 Z" fill="#f9a8d4" stroke="' + INK + '" stroke-width="3"/>' + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(tile(48, 42, 40, 62, '#b45309') + tile(60, 22, 16, 20, '#fff') + sep(122) + big(176, 76, 'N', '#2563eb', 44) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(lock(60) + sep(112) + beads(136, 62, 12, [G, G, G, G]) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(tile(36, 32, 50, 70, '#e0f2fe') + dot(61, 78, 14, '#facc15') + sep(112) + egg(158, 64) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(34, 34, 70, 60, '#f9a8d4') + path('M42,48 H96 M42,64 H96 M42,80 H96', '#be185d', 4) + go(118, 62, 160, 62, INK) + loose(178, 62).replace(/#7c3aed/g, '#be185d') + big(344, 84, '?', RED, 54), 126);
  var figA3 = card(pot(66, 74, '#fff') + steam(66, 28) + sep(136) + tile(166, 46, 50, 54, '#fef9c3') + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(fold(60, 62) + go(108, 62, 152, 62, INK) + loose(170, 62) + sep(288) + lock(340), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-protein',
    version: 1,
    minutes: 45,
    summary: q('Protein là chuỗi amino acid rất dài, gập lại thành hình riêng. Có hình đúng thì làm được việc; mất hình thì mất việc.', 'A protein is a very long chain of amino acids folded into its own shape. The right shape does a job; lose the shape and the job is lost.'),
    terms: [q('protein', 'protein'), q('biến tính, đông tụ', 'denaturation, coagulation'), q('enzyme', 'enzyme'), q('tính chọn lọc', 'selectivity')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Hoá học 12, Bài 10: Protein và enzyme', 'Grade 12 chemistry: proteins and enzymes (Vietnamese)'), url: 'https://www.youtube.com/watch?v=G3Yu1986BtA' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Enzyme làm việc thế nào (tiếng Anh)', 'Enzymes (Updated)'), url: 'https://www.youtube.com/watch?v=qgVFkRn8f10' }
    ],
    steps: {
      hook: {
        scenario: q('Người làng chài xếp cá cơm với muối vào thùng gỗ rồi để đó cả năm. Không nấu, không xay. Mở ra, cá biến mất gần hết, còn lại nước mắm màu cánh gián.', 'In a fishing village, people layer anchovies with salt in a wooden vat and leave it for a year. No cooking, no grinding. When it is opened, the fish is nearly all gone, and there is amber fish sauce.'),
        prompt: q('Con cá đã đi đâu?', 'Where did the fish go?'),
        figure: { svg: figHook, alt: q('Con cá, thùng gỗ và chai nước mắm.', 'A fish, a wooden vat and a bottle of fish sauce.') },
        options: [
          { text: q('Muối ăn mòn hết thịt cá', 'Salt corroded the fish') },
          { text: q('Enzyme cắt thịt cá thành amino acid', 'Enzymes cut the fish to amino acids') },
          { text: q('Thịt cá bay hơi dần', 'The flesh slowly evaporated') }
        ],
        answer: 2,
        reveal: q('Trong ruột và thịt cá có sẵn enzyme cắt protein. Chúng cắt dần mạch dài thành peptide ngắn rồi amino acid, tan vào nước. Vị ngọt đậm là từ đó. Muối không cắt gì cả, muối chỉ ngăn vi khuẩn làm thối cá trong lúc chờ.', 'Fish gut and flesh already hold protein-cutting enzymes. They slowly cut long chains to short peptides, then amino acids, which dissolve. That gives the deep savoury taste. Salt cuts nothing; it just stops germs from rotting the fish meanwhile.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-protein/fold-lab',
        tasks: [
          { id: 'c12pr-t1', auto: true, text: q('Mở Cắt hay duỗi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Cut or unfold. Get 4 cases right on the first guess.') },
          { id: 'c12pr-t2', auto: true, text: q('Mở Enzyme mệt hay khoẻ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fast or slow enzyme. Get 4 cases right on the first guess.') },
          { id: 'c12pr-t3', auto: false, text: q('Vắt vài giọt chanh vào nửa ly sữa tươi, đợi năm phút. Con thấy gì? Đó là protein sữa vón lại. Làm xong thì đánh dấu.', 'Squeeze some lemon into half a glass of milk and wait five minutes. What do you see? That is milk protein clumping. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mạch dài gập thành hình', 'Long chains fold into shapes'), items: [
              { svg: figChain, alt: q('Chuỗi hạt gập lại.', 'A chain of beads folds up.'), text: q('**Protein** là một hoặc nhiều mạch peptide rất dài, **gập** thành một hình riêng.', 'A **protein** is one or more very long peptide chains, **folded** into a shape of its own.') },
              { svg: figShape, alt: q('Sợi bện và khối cầu.', 'Twisted fibres and balls.'), text: q('Có loại **hình sợi** như tóc, tơ tằm, móng. Có loại **hình cầu** như lòng trắng trứng, hemoglobin.', 'Some are **fibres**, as in hair, silk and nails. Some are **balls**, as in egg white and haemoglobin.') },
              { svg: figConj, alt: q('Protein ôm nguyên tử sắt, chở oxygen trong máu.', 'A protein holding iron carries oxygen in blood.'), text: q('Nhiều protein ôm thêm phần khác. **Hemoglobin** ôm **sắt** để chở **oxygen** trong máu.', 'Many proteins hold an extra part. **Haemoglobin** holds **iron** to carry **oxygen** in blood.') }
          ] },
          { type: 'check', question: mc('c12pr-c1', 'explain',
            q('Tóc và lòng trắng trứng đều là protein. Gội đầu bao lần tóc vẫn còn, lòng trắng trứng thì hoà vào nước được. Vì sao?', 'Hair and egg white are both protein. You wash your hair again and again and it stays, but egg white mixes into water. Why?'),
            [
              [q('Vì tóc không chứa amino acid nào bên trong', 'Hair has no amino acids inside it'), q('Tóc là protein. Protein được ghép từ gì?', 'Hair is a protein. What are proteins built from?')],
              [q('Vì mạch trong tóc bện chặt thành sợi', 'Chains in hair are twisted tight into fibres'), q('Mạch trong trứng cuộn thành cầu, nước len vào dễ.', 'Chains in egg roll into balls that water can surround.'), true],
              [q('Vì dầu gội phủ lên tóc một lớp nhựa chống nước', 'Shampoo coats hair with waterproof plastic'), q('Gội xong tóc có ướt không?', 'Does your hair get wet when washed?')],
              [q('Vì lòng trắng trứng toàn là nước, không có protein', 'Egg white is all water, with no protein'), q('Luộc lên thì phần trắng đông lại là gì?', 'What is the white part that sets when boiled?')]
            ],
            q('Tóc, móng, lông, sừng đều là keratin. Các mạch keratin còn được khâu với nhau bằng cầu S–S. Uốn tóc là tháo cầu ấy ra rồi nối lại chỗ khác.', 'Hair, nails, feathers and horn are all keratin. Its chains are also stitched by S–S bridges. A perm undoes these and joins them elsewhere.'),
            { svg: figC1, alt: q('Sợi tóc và quả trứng.', 'A strand of hair and an egg.') }) },
          { type: 'chain', title: q('Mất hình, đổi màu, làm việc', 'Losing shape, showing colour, doing a job'), items: [
              { svg: figDen, alt: q('Nóng làm mạch bung ra.', 'Heat unfolds the chain.'), text: q('Nóng, acid, base hoặc muối kim loại nặng làm mạch bung ra: **biến tính**. Mạch rối vào nhau thì **đông tụ**.', 'Heat, acid, base or heavy metal salts unfold the chain: **denaturation**. Tangled chains **coagulate**.') },
              { svg: figCol, alt: q('Tím với đồng, vàng với nitric acid.', 'Violet with copper, yellow with nitric acid.'), text: q('Nhận ra protein: màu **tím** với Cu(OH)₂ trong kiềm, màu **vàng** với **HNO₃ đặc**.', 'To spot protein: **violet** with Cu(OH)₂ in alkali, **yellow** with **strong HNO₃**.') },
              { svg: figEnz, alt: q('Chất vừa khít enzyme rồi bị cắt đôi.', 'A substance fits the enzyme and is cut in two.'), text: q('**Enzyme** phần lớn là protein, làm **xúc tác**. Mỗi loại chỉ hợp chất **vừa khít** với nó, như ổ và chìa.', 'Most **enzymes** are proteins that act as **catalysts**. Each suits just the substance that **fits**, like lock and key.') }
          ] },
          { type: 'check', question: mc('c12pr-c2', 'predict',
            q('Đập trứng sống vào chén, không đun, chỉ rót cồn 70% vào. Một lát sau lòng trắng sẽ thế nào?', 'Crack a raw egg into a bowl. No heating: just pour in 70% alcohol. What does the white look like after a while?'),
            [
              [q('Vẫn trong và lỏng, vì không có lửa', 'Clear and runny, as there is no flame'), q('Chỉ có nóng mới làm mạch bung ra thôi sao?', 'Is heat the one thing that unfolds chains?')],
              [q('Tan mất, vì cồn cắt vụn protein', 'Gone, as alcohol cuts up the protein'), q('Cồn có phải là enzyme cắt mạch không?', 'Is alcohol an enzyme that cuts chains?')],
              [q('Đục trắng và đặc lại như trứng chín', 'White and firm, like a cooked egg'), q('Cồn cũng làm mạch bung ra rồi rối vào nhau.', 'Alcohol also unfolds the chains, which then tangle.'), true],
              [q('Hoá tím, vì có liên kết peptide', 'Violet, because of its peptide bonds'), q('Muốn có màu tím thì cần thêm ion gì?', 'Which ion is needed for the violet?')]
            ],
            q('Nước rửa tay có cồn diệt vi khuẩn chính bằng cách này: làm hỏng protein của chúng. Đừng ăn quả trứng ấy.', 'Hand sanitiser kills germs in just this way: it wrecks their proteins. Do not eat that egg.'),
            { svg: figC2, alt: q('Quả trứng và cồn.', 'An egg and alcohol.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figUse, alt: q('Bột giặt, phô mai, nồi lên men.', 'Washing powder, cheese, a fermenting pot.'), text: q('Enzyme có trong **bột giặt**, trong nghề làm **phô mai**, **tương**, **nước mắm**, **bia**.', 'Enzymes are used in **washing powder** and in making **cheese**, **soy paste**, **fish sauce** and **beer**.') },
              { svg: figBody, alt: q('Người, tóc, máu, cơ.', 'A person, hair, blood, muscle.'), text: q('**Cơ, da, tóc, máu, kháng thể** của con đều có protein. Cơ thể thay mới chúng mỗi ngày.', 'Your **muscle, skin, hair, blood and antibodies** all contain protein. The body renews them every day.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình vẽ mạch protein như một sợi dây trơn. Thật ra mỗi đốt có gốc R riêng, hút đẩy nhau để giữ hình.', 'The drawing shows a protein as smooth string. In truth each unit has its own R group, pulling and pushing to hold the shape.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Protein gập, protein bung và enzyme.', 'A folded protein, an unfolded one and an enzyme.') },
        keyPoints: [
          { svg: figChain, alt: q('Mạch gập.', 'A folded chain.'), text: q('Protein là mạch amino acid rất dài, gập thành hình riêng.', 'A protein is a very long amino acid chain, folded its own way.') },
          { svg: figDen, alt: q('Mạch bung.', 'An unfolded chain.'), text: q('Biến tính: mạch bung ra, liên kết peptide vẫn còn.', 'Denatured: the chain unfolds, but peptide bonds stay.') },
          { svg: figEnz, alt: q('Ổ và chìa.', 'Lock and key.'), text: q('Enzyme là xúc tác chọn lọc, hỏng khi quá nóng.', 'Enzymes are selective catalysts, ruined by great heat.') }
        ],
        links: [
          { lesson: 'c12-peptide', note: q('Liên kết peptide CO–NH nối các amino acid.', 'The peptide bond CO–NH joins amino acids.') }
        ]
      },
      practice: {
        questions: [
          mc('c12pr-p1', 'find-error',
            q('Một bạn viết: “Trứng luộc dễ tiêu hơn trứng sống vì nước sôi đã cắt protein thành amino acid.” Chỗ nào chưa đúng?', 'A classmate writes: “A boiled egg is easier to digest because boiling water has cut its protein into amino acids.” What is not right?'),
            [
              [q('Trứng luộc khó tiêu hơn trứng sống nhiều', 'Boiled eggs are much harder to digest'), q('Mạch đã bung ra thì enzyme dễ tới hay khó tới hơn?', 'Can enzymes reach an unfolded chain more easily, or less?')],
              [q('Trứng không có protein', 'Eggs contain no protein'), q('Phần lòng trắng gồm nước và chất gì?', 'What is egg white made of, besides water?')],
              [q('Amino acid không có trong thức ăn', 'Food has no amino acids in it'), q('Protein trong thức ăn được ghép từ gì?', 'What is the protein in food built from?')],
              [q('Nước sôi không cắt được mạch', 'Boiling does not cut the chain'), q('Mạch bung ra nhưng liên kết peptide còn nguyên.', 'The chain unfolds, but its peptide bonds stay.'), true]
            ],
            q('Mạch bung ra thì enzyme trong ruột chạm tới dễ hơn. Vậy ý “dễ tiêu hơn” là đúng, chỉ lí do là sai.', 'Once unfolded, the chain is easier for gut enzymes to reach. So “easier to digest” is right; just the reason is wrong.'),
            { svg: figP1, alt: q('Trứng sống và trứng luộc.', 'A raw egg and a boiled egg.') }),
          mc('c12pr-p2', 'what-if',
            q('Gelatin là protein làm thạch đông. Bỏ dứa tươi vào thì thạch cứ lỏng mãi, vì dứa có enzyme cắt protein. Nếu dùng dứa đóng hộp đã hấp nóng thì sao?', 'Gelatin is the protein that sets jelly. Add fresh pineapple and it stays runny, as pineapple has a protein-cutting enzyme. What if you use canned pineapple, already heated?'),
            [
              [q('Thạch càng lỏng hơn', 'It gets even runnier'), q('Hấp nóng làm enzyme khoẻ lên hay hỏng đi?', 'Does steaming make the enzyme stronger or ruin it?')],
              [q('Thạch hoá màu tím', 'The jelly turns violet'), q('Có ion đồng ở đây không?', 'Is there any copper here?')],
              [q('Thạch đông lại bình thường', 'The jelly sets as usual'), q('Enzyme đã hỏng vì nóng nên gelatin còn nguyên.', 'Heat has ruined the enzyme, so the gelatin is whole.'), true],
              [q('Thạch bốc khói', 'The jelly gives off smoke'), q('Có phản ứng nào toả nhiều nhiệt ở đây không?', 'Is any strongly heating reaction going on?')]
            ],
            q('Kiwi và đu đủ tươi cũng vậy. Muốn làm thạch với chúng thì trụng nóng trước.', 'Fresh kiwi and papaya are the same. Scald them first if you want them in jelly.'),
            { svg: figP2, alt: q('Miếng thạch và lon dứa.', 'A piece of jelly and a can of pineapple.') }),
          mc('c12pr-p3', 'explain',
            q('Bột giặt sinh học có enzyme cắt protein nên đánh bay vết máu, vết sữa. Nhưng trên bao bì dặn đừng giặt áo lụa và áo len. Vì sao?', 'Bio washing powder has a protein-cutting enzyme, so it shifts blood and milk stains. Yet the pack says not to wash silk or wool with it. Why?'),
            [
              [q('Vì lụa và len bẩn hơn bông nên giặt không sạch', 'Silk and wool are dirtier than cotton'), q('Vải nào bẩn hơn là do chất vải hay do người mặc?', 'Is dirt down to the fabric or the wearer?')],
              [q('Vì lụa và len cũng là protein, sợi sẽ bị cắt', 'Silk and wool are protein, so fibres get cut'), q('Tơ tằm và lông cừu đều là mạch amino acid.', 'Silk and sheep’s wool are both amino acid chains.'), true],
              [q('Vì enzyme biến lụa và len thành vải bông', 'The enzyme turns silk and wool to cotton'), q('Bông là protein hay cellulose?', 'Is cotton protein or cellulose?')],
              [q('Vì lụa và len không thấm nước chút nào', 'Silk and wool do not take up any water'), q('Áo len nhúng vào nước thì nặng lên hay không?', 'Does a wool jumper get heavier in water?')]
            ],
            q('Áo bông là cellulose nên không sao: mỗi enzyme chỉ cắt đúng loại mạch của nó.', 'Cotton is cellulose, so it is fine: each enzyme cuts just its own kind of chain.'),
            { svg: figP3, alt: q('Bột giặt và chiếc áo lụa.', 'Washing powder and a silk shirt.') }),
          {
            id: 'c12pr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Nước mắm 40 độ đạm có 40 g nitrogen trong mỗi lít. Nitrogen chiếm 16% khối lượng chất đạm. Một chai 500 mL có bao nhiêu gam chất đạm?', 'Fish sauce of 40 degrees has 40 g of nitrogen per litre. Nitrogen is 16% of protein by mass. How many grams of protein are in a 500 mL bottle?'),
            figure: { svg: figP4, alt: q('Chai nước mắm và nitrogen.', 'A bottle of fish sauce and nitrogen.') },
            answer: 125, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 250, feedback: q('Đó là trong một lít. Chai này bao nhiêu?', 'That is for a litre. How big is this bottle?') },
              { value: 3.2, feedback: q('Con đã nhân với 16%. Chất đạm nhiều hơn hay ít hơn nitrogen?', 'You multiplied by 16%. Is there more protein than nitrogen, or less?') }
            ],
            wrongFeedback: q('Nửa lít có bao nhiêu gam nitrogen?', 'How many grams of nitrogen are in half a litre?'),
            hint: q('20 g là 16% của bao nhiêu?', '20 g is 16% of what?'),
            explain: q('500 mL có 20 g nitrogen. 20 : 0,16 = 125 g chất đạm.', '500 mL holds 20 g of nitrogen. 20 : 0.16 = 125 g of protein.')
          },
          {
            id: 'c12pr-p5', type: 'order', kind: 'predict',
            prompt: q('Làm đậu hũ từ hạt đậu nành. Xếp các bước.', 'Making tofu from soybeans. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ngâm đậu rồi xay với nước', 'Soak the beans and grind them with water') },
              { text: q('Lọc bỏ bã, nấu sữa đậu cho sôi', 'Strain, then boil the soy milk') },
              { text: q('Rót nước chua vào cho đạm vón lại', 'Pour in sour water so the protein clumps') },
              { text: q('Múc phần vón vào khuôn, ép ráo', 'Scoop the clumps into a mould and press') }
            ],
            wrongFeedback: q('Đạm phải tan ra nước trước thì mới vón lại được.', 'The protein must be in the water before it can clump.'),
            hint: q('Xay, nấu, làm vón, ép.', 'Grind, boil, clump, press.'),
            explain: q('Sữa đậu phải sôi kĩ vài phút, vì đậu sống có chất cản trở tiêu hoá, uống vào dễ đau bụng.', 'Boil soy milk well for some minutes: raw beans hold a substance that blocks digestion and upsets the belly.')
          },
          mc('c12pr-p6', 'compute',
            q('Một phân tử enzyme cắt được 400 chỗ nối mỗi giây. Vậy 20 phân tử enzyme cắt được bao nhiêu chỗ nối trong một phút?', 'One enzyme molecule cuts 400 links each second. How many links do 20 molecules cut in one minute?'),
            [
              [q('480 000', '480 000'), q('400 × 20 × 60. Làm xong enzyme vẫn còn nguyên.', '400 × 20 × 60. The enzyme is still whole at the end.'), true],
              [q('8 000', '8 000'), q('Đó là trong một giây. Một phút có mấy giây?', 'That is for one second. How many seconds in a minute?')],
              [q('24 000', '24 000'), q('Đó là của một phân tử. Có bao nhiêu phân tử?', 'That is for one molecule. How many are there?')],
              [q('48 000', '48 000'), q('Con đếm lại số chữ số 0 nhé.', 'Count the zeros again.')]
            ],
            q('Vì dùng đi dùng lại được nên chỉ cần rất ít enzyme. Một nhúm men là đủ làm cả nồi.', 'Since it can be used again and again, very little is needed. A pinch of enzyme does a whole pot.'),
            { svg: figP6, alt: q('Enzyme và chuỗi hạt.', 'An enzyme and a chain of beads.') })
        ]
      },
      apply: {
        intro: q('Ly trứng sống, chiếc khăn len tuột chỉ, và nồi sữa chua.', 'A glass of raw egg, an unravelled scarf, and a pot of yoghurt.'),
        questions: [
          mc('c12pr-a1', 'real-world',
            q('Anh họ tập thể hình, mỗi sáng nuốt bốn quả trứng sống “cho cơ hấp thu trọn chất đạm”. Con khuyên anh thế nào?', 'Your cousin lifts weights and swallows four raw eggs each morning “so the muscles take in all the protein”. What do you advise?'),
            [
              [q('Luộc chín rồi ăn: hấp thu nhiều đạm hơn và an toàn hơn', 'Boil them: more protein is absorbed and it is safer'), q('Mạch đã bung ra thì enzyme cắt dễ, vi khuẩn cũng chết.', 'Unfolded chains are easier to cut, and germs die too.'), true],
              [q('Cứ ăn sống, nhưng nhai cả vỏ để có thêm calcium cho xương', 'Keep them raw, but chew the shells for extra calcium'), q('Vỏ trứng sống có thể mang vi khuẩn gì?', 'Which germs may be on a raw shell?')],
              [q('Trộn trứng sống với chanh, vì chua thì giết hết vi khuẩn', 'Mix raw egg with lemon, as sour kills every germ'), q('Vài giọt chanh có chắc diệt hết vi khuẩn bên trong không?', 'Will some lemon surely kill all the germs inside?')],
              [q('Ăn tám quả thay vì bốn, vì càng nhiều đạm thì cơ càng to', 'Eat eight, not four: more protein, bigger muscles'), q('Ăn dư đạm thì cơ thể cất vào cơ hay đốt đi, đổi thành mỡ?', 'Is extra protein stored as muscle, or burnt and turned to fat?')]
            ],
            q('Trứng sống có thể mang vi khuẩn Salmonella gây tiêu chảy nặng. Cơ to lên nhờ tập đều, ngủ đủ và ăn đủ, không nhờ trứng sống.', 'Raw eggs may carry Salmonella, which causes bad diarrhoea. Muscles grow from regular training, sleep and enough food, not raw eggs.'),
            { svg: figA1, alt: q('Ly trứng sống và quả trứng.', 'A glass of raw egg and an egg.') }),
          mc('c12pr-a2', 'connect',
            q('Cái khăn len bị tuột rối tung. Sợi len không đứt chỗ nào, nhưng cái khăn thì không còn để quàng. Giống ý nào trong bài?', 'A knitted scarf comes undone into a tangle. The yarn is not broken anywhere, yet there is no scarf left to wear. Which idea here is like that?'),
            [
              [q('Enzyme cắt mạch thành amino acid', 'Enzymes cut chains to amino acids'), q('Sợi len có bị đứt không?', 'Is the yarn broken?')],
              [q('Protein cho màu tím với đồng', 'Protein goes violet with copper'), q('Ví dụ có gì đổi màu không?', 'Does anything change colour?')],
              [q('Mỗi enzyme hợp một loại chất', 'Each enzyme fits one substance'), q('Ví dụ có hai thứ khớp vào nhau không?', 'Do two things fit together here?')],
              [q('Mạch còn nguyên mà mất hình dạng', 'The chain is whole but its shape is lost'), q('Protein mất hình dạng thì mất luôn công việc.', 'A protein that loses its shape loses its job too.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người ta đan lại khăn được, còn trứng luộc rồi thì không trở lại sống.', 'The picture breaks at one point: a scarf can be knitted again, but a boiled egg never turns raw.'),
            { svg: figA2, alt: q('Khăn len và sợi len rối.', 'A knitted scarf and tangled yarn.') }),
          {
            id: 'c12pr-a3', type: 'open', kind: 'explain',
            prompt: q('Làm sữa chua, em con vừa tắt bếp đã định đổ hũ sữa chua cái vào nồi sữa đang sôi: “Nóng cho mau được!” Con nói gì với em?', 'Making yoghurt, your sibling has just turned off the stove and wants to tip the starter into boiling milk: “Hotter is faster!” What do you say?'),
            figure: { svg: figA3, alt: q('Nồi sữa nóng và hũ sữa chua cái.', 'A pot of hot milk and a jar of starter.') },
            points: [
              q('Sữa đang sôi sẽ giết vi khuẩn lactic và làm hỏng enzyme của chúng.', 'Boiling milk kills the lactic bacteria and ruins their enzymes.'),
              q('Để nguội tới khoảng 40–45 °C, sờ thấy ấm tay, rồi mới cho men.', 'Let it cool to about 40–45 °C, warm to the touch, then add the starter.'),
              q('Ủ ấm vài tiếng, xong cất tủ lạnh cho chậm lại.', 'Keep it warm for hours, then chill it to slow things down.')
            ],
            model: q('Khoan em, sữa đang sôi thì vi khuẩn lactic chết hết, enzyme cũng hỏng, sữa sẽ không chua. Mình đợi nguội còn khoảng 40–45 °C, sờ thành nồi thấy ấm là được, rồi mới cho men. Ủ ấm chừng 6 tới 8 tiếng, xong cất tủ lạnh để nó khỏi chua thêm.', 'Wait: in boiling milk the lactic bacteria die, their enzymes are ruined, and it will not turn sour. Let it cool to about 40–45 °C, when the pot feels warm, then add the starter. Keep it warm for 6 to 8 hours, then chill it so it does not get sourer.'),
            explain: q('Enzyme có một khoảng nhiệt độ vừa ý. Quá khoảng ấy, nóng hơn không nhanh hơn mà là hỏng.', 'Enzymes have a comfortable range. Past it, hotter is not faster; it is ruin.')
          }
        ],
        mission: q('Cho vài lát dứa tươi lên một miếng thịt bò, miếng kia để không, cất tủ lạnh nửa tiếng rồi nhờ người lớn áp chảo cả hai. Miếng nào mềm hơn? Để lâu quá thì thịt nát.', 'Put fresh pineapple on one piece of beef, leave another plain, chill for half an hour, then ask an adult to fry both. Which is more tender? Leave it too long and it turns mushy.')
      },
      review: {
        cards: [
          { id: 'c12pr-r1', front: q('Protein là gì?', 'What is a protein?'), back: q('Mạch amino acid rất dài, gập thành hình riêng.', 'A very long chain of amino acids, folded its own way.') },
          { id: 'c12pr-r2', front: q('Biến tính là gì?', 'What is denaturation?'), back: q('Mạch bung ra, mất hình dạng, chưa bị cắt.', 'The chain unfolds and loses its shape, but is not cut.') },
          { id: 'c12pr-r3', front: q('Hai phản ứng màu của protein?', 'Which two colour tests show protein?'), back: q('Tím với Cu(OH)₂, vàng với HNO₃ đặc.', 'Violet with Cu(OH)₂, yellow with strong HNO₃.') },
          { id: 'c12pr-r4', front: q('Enzyme là gì?', 'What is an enzyme?'), back: q('Chất xúc tác sinh học, phần lớn là protein.', 'A biological catalyst, most often a protein.') },
          { id: 'c12pr-r5', front: q('Đun sôi thì enzyme ra sao?', 'What does boiling do to an enzyme?'), back: q('Mất hình dạng, thường hỏng hẳn.', 'It loses its shape and is mostly ruined for good.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
