/* Lesson: b10-levels — Các cấp độ tổ chức của thế giới sống (Sinh học 10, Bài 3). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-levels/level-lab'].model, D = M.draw;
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
  var BL = '#60a5fa', OR = '#fb923c', GN = '#16a34a', RD = '#dc2626', SL = '#cbd5e1', YE = '#fde68a', PU = '#a78bfa', PK = '#fecaca';
  function tri(p, c) { return '<path d="' + p + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function minnow(x, y, k, c) { return tri('M' + (x - 18 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + y + ' L' + (x + 21 * k) + ',' + (y - 8 * k) + ' V' + (y + 8 * k) + ' L' + (x + 12 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y + 14 * k) + ' ' + (x - 18 * k) + ',' + y + ' Z', c); }
  function tick(x, y) { return path('M' + (x - 12) + ',' + y + ' L' + (x - 2) + ',' + (y + 10) + ' L' + (x + 14) + ',' + (y - 10), GN, 7); }
  function no(x, y) { return path('M' + (x - 10) + ',' + (y - 10) + ' L' + (x + 10) + ',' + (y + 10) + ' M' + (x + 10) + ',' + (y - 10) + ' L' + (x - 10) + ',' + (y + 10), RD, 6); }
  function bush(x, y) { return path('M' + x + ',' + (y + 8) + ' V' + (y + 28), '#92400e', 6) + dot(x, y, 15, '#22c55e'); }
  function eleph(x, y, k, tusk) { return path('M' + (x - 20 * k) + ',' + (y + 14 * k) + ' V' + (y + 38 * k) + ' M' + (x + 8 * k) + ',' + (y + 14 * k) + ' V' + (y + 38 * k), '#64748b', 11 * k) + tri('M' + (x - 34 * k) + ',' + (y + 18 * k) + ' Q' + (x - 38 * k) + ',' + (y - 22 * k) + ' ' + (x - 4 * k) + ',' + (y - 22 * k) + ' Q' + (x + 38 * k) + ',' + (y - 30 * k) + ' ' + (x + 40 * k) + ',' + (y - 2 * k) + ' L' + (x + 42 * k) + ',' + (y + 30 * k) + ' L' + (x + 34 * k) + ',' + (y + 30 * k) + ' L' + (x + 30 * k) + ',' + (y + 8 * k) + ' Q' + (x + 20 * k) + ',' + (y + 20 * k) + ' ' + (x - 34 * k) + ',' + (y + 18 * k) + ' Z', '#cbd5e1') + tri('M' + (x + 4 * k) + ',' + (y - 16 * k) + ' Q' + (x - 10 * k) + ',' + y + ' ' + (x + 6 * k) + ',' + (y + 12 * k) + ' Q' + (x + 18 * k) + ',' + y + ' ' + (x + 4 * k) + ',' + (y - 16 * k) + ' Z', '#94a3b8') + '<circle cx="' + (x + 24 * k) + '" cy="' + (y - 12 * k) + '" r="2.2" fill="' + INK + '"/>' + (tusk ? path('M' + (x + 28 * k) + ',' + (y + 6 * k) + ' Q' + (x + 40 * k) + ',' + (y + 20 * k) + ' ' + (x + 56 * k) + ',' + (y + 12 * k), '#fff', 6 * k) + path('M' + (x + 28 * k) + ',' + (y + 9 * k) + ' Q' + (x + 40 * k) + ',' + (y + 24 * k) + ' ' + (x + 56 * k) + ',' + (y + 15 * k), INK, 2) : ''); }
  function loop(x, y, c) { return path('M' + (x - 24) + ',' + y + ' Q' + (x - 24) + ',' + (y - 24) + ' ' + x + ',' + (y - 24) + ' Q' + (x + 24) + ',' + (y - 24) + ' ' + (x + 24) + ',' + y + ' Q' + (x + 24) + ',' + (y + 24) + ' ' + x + ',' + (y + 24) + ' Q' + (x - 14) + ',' + (y + 24) + ' ' + (x - 20) + ',' + (y + 13) + ' M' + (x - 25) + ',' + (y + 24) + ' L' + (x - 21) + ',' + (y + 11) + ' L' + (x - 8) + ',' + (y + 15), c || GN, 5); }
  function ant(x, y) { return path('M' + (x - 2) + ',' + y + ' L' + (x - 9) + ',' + (y + 13) + ' M' + (x + 1) + ',' + y + ' V' + (y + 13) + ' M' + (x + 4) + ',' + y + ' L' + (x + 11) + ',' + (y + 13) + ' M' + (x + 14) + ',' + (y - 4) + ' L' + (x + 21) + ',' + (y - 12), INK, 3) + dot(x - 11, y, 8, '#eab308') + dot(x + 1, y, 5, '#eab308') + dot(x + 12, y - 1, 6, '#eab308'); }
  function cell(x, y, r) { return dot(x, y, r, PK) + dot(x, y, r * 0.34, PU); }
  function heart(x, y, k) { return tri('M' + x + ',' + (y + 24 * k) + ' Q' + (x - 34 * k) + ',' + (y - 2 * k) + ' ' + (x - 20 * k) + ',' + (y - 18 * k) + ' Q' + (x - 6 * k) + ',' + (y - 26 * k) + ' ' + x + ',' + (y - 10 * k) + ' Q' + (x + 6 * k) + ',' + (y - 26 * k) + ' ' + (x + 20 * k) + ',' + (y - 18 * k) + ' Q' + (x + 34 * k) + ',' + (y - 2 * k) + ' ' + x + ',' + (y + 24 * k) + ' Z', '#ef4444'); }
  function helix(x) { return path('M' + (x - 9) + ',30 Q' + (x + 20) + ',48 ' + (x - 9) + ',66 Q' + (x - 20) + ',84 ' + (x + 9) + ',98', RD, 5) + path('M' + (x + 9) + ',30 Q' + (x - 20) + ',48 ' + (x + 9) + ',66 Q' + (x + 20) + ',84 ' + (x - 9) + ',98', BL, 5); }
  function mozzie(x, y) { return path('M' + (x - 4) + ',' + (y + 4) + ' L' + (x - 12) + ',' + (y + 26) + ' M' + (x + 2) + ',' + (y + 4) + ' L' + (x + 4) + ',' + (y + 28) + ' M' + (x + 8) + ',' + (y + 2) + ' L' + (x + 18) + ',' + (y + 24) + ' M' + (x - 16) + ',' + (y - 2) + ' L' + (x - 25) + ',' + (y + 12), INK, 3) + '<ellipse cx="' + (x + 6) + '" cy="' + y + '" rx="17" ry="6" fill="#64748b" stroke="' + INK + '" stroke-width="3"/>' + tri('M' + x + ',' + (y - 4) + ' Q' + (x + 4) + ',' + (y - 30) + ' ' + (x + 20) + ',' + (y - 26) + ' Q' + (x + 18) + ',' + (y - 10) + ' ' + x + ',' + (y - 4) + ' Z', '#e0f2fe') + dot(x - 13, y - 2, 6, '#334155'); }
  function glassbox(x, w) { return '<rect x="' + x + '" y="34" width="' + w + '" height="68" rx="6" fill="#e0f2fe" stroke="' + INK + '" stroke-width="4"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(path('M40,84 Q54,76 68,84 Q82,92 96,84 Q110,76 124,84 Q138,92 152,84', BL, 6) + dots([[66, 66], [80, 66], [94, 66], [108, 66], [122, 66], [73, 54], [87, 54], [101, 54], [115, 54], [87, 42], [101, 42]], '#9a3412') + sep(172) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figLow = card(helix(62) + go(88, 62, 112, 62, INK) + cell(156, 62, 34) + sep(206) + tick(242, 62), 126);
  var figBody = card(dots([[50, 52], [64, 52], [78, 52], [50, 66], [64, 66], [78, 66], [50, 80], [64, 80], [78, 80]], PK) + go(94, 66, 118, 66, INK) + heart(152, 66, 1) + go(186, 66, 210, 66, INK) + man(238) + sep(266) + tick(300, 62), 126);
  var figBig = card(minnow(66, 62, 0.8, OR) + go(96, 62, 118, 62, INK) + minnow(146, 44, 0.7, OR) + minnow(146, 80, 0.7, OR) + go(174, 62, 196, 62, INK) + '<rect x="204" y="34" width="86" height="64" rx="10" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + minnow(230, 52, 0.6, OR) + minnow(262, 78, 0.6, '#a3e635') + path('M218,96 V78 M270,60 V44', GN, 5), 126);

  /* learning part 2 */
  var figNest = card(cell(52, 40, 13) + cell(86, 40, 13) + cell(120, 40, 13) + cell(52, 84, 13) + cell(86, 84, 13) + cell(120, 84, 13) + go(150, 62, 206, 62, INK) + heart(262, 64, 1.05) + sep(300) + tick(330, 62), 126);
  var figOpen = centred(go(40, 48, 74, 48, GN) + leaf(114, 62) + go(152, 78, 186, 78, RD) + sep(202) + path('M216,62 H304', GN, 4) + path('M220,62 Q236,18 252,62 Q264,92 276,62 Q284,46 292,62 H304', BL, 5), 28);
  var figEvolve = centred(helix(62) + go(88, 62, 112, 62, INK) + helix(136) + sep(166) + bush(196, 54) + bush(236, 54) + minnow(284, 62, 0.8, OR), 25);

  /* where you meet it */
  var figFever = centred(germ(62, 62, 14) + sep(90) + man(116) + sep(144) + mozzie(178, 62) + sep(216) + '<rect x="234" y="62" width="50" height="40" rx="4" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/><rect x="239" y="68" width="40" height="12" fill="#7dd3fc"/>', 38);
  var figSickle = centred(helix(62) + no(62, 62) + go(88, 62, 112, 62, INK) + tri('M126,40 Q170,62 126,86 Q146,62 126,40 Z', '#ef4444') + go(164, 62, 188, 62, INK) + man(218), 58);

  /* questions */
  var figC1 = card(cell(78, 62, 34) + sep(130) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(glassbox(44, 88) + minnow(88, 68, 0.9, OR) + sep(150) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(germ(62, 62, 14) + sep(96) + cell(142, 62, 34) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(balls([[56, 44], [80, 44], [104, 44], [56, 66], [104, 66], [56, 88], [80, 88], [104, 88]], '#4ade80', 9) + balls([[80, 66]], '#fde68a', 9) + sep(132) + germ(164, 62, 14) + sep(196) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M46,36 V102 H106 V36" fill="#e0f2fe" stroke="' + INK + '" stroke-width="4"/>' + dots([[62, 62], [84, 56], [74, 78], [92, 84], [60, 88]], OR) + sep(126) + cell(170, 62, 32) + sep(218) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(heart(80, 64, 1.2) + sep(130) + drop(158, 62) + sep(184) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<rect x="44" y="36" width="66" height="66" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + dots([[58, 50], [77, 50], [96, 50], [58, 69], [77, 69], [96, 69], [58, 88], [77, 88], [96, 88]], BL) + sep(130) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(man(66) + '<rect x="50" y="62" width="32" height="18" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + sep(104) + sun(144, 62) + sep(184) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(big(56, 60, 'M', INK, 28) + big(92, 90, 'E', INK, 28) + big(118, 56, 'O', INK, 28) + sep(146) + '<rect x="164" y="34" width="60" height="66" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M174,50 H214 M174,66 H214 M174,82 H202', INK, 4) + sep(244) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card('<ellipse cx="84" cy="74" rx="40" ry="24" fill="#475569" stroke="' + INK + '" stroke-width="3"/>' + dot(84, 62, 8, '#4ade80') + sep(144) + big(334, 84, '?', RED, 54), 126);
  var figSummary = centred(cell(62, 62, 18) + go(86, 62, 108, 62, INK) + man(134) + go(158, 62, 180, 62, INK) + bush(208, 54) + man(238) + minnow(276, 62, 0.7, OR), 33);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-levels',
    version: 1,
    minutes: 45,
    summary: q('Sự sống xếp thành nhiều cấp, cấp nhỏ làm nền cho cấp lớn. Tế bào là cấp cơ bản nhỏ nhất. Mỗi cấp cao có đặc tính nổi trội, là hệ mở, tự điều chỉnh.', 'Life has levels, each built on the one below. The cell is the smallest basic one. Higher levels gain new properties, stay open and regulate themselves.'),
    terms: [q('cấp độ tổ chức', 'level of organisation'), q('đặc tính nổi trội', 'emergent property'), q('hệ mở', 'open system'), q('tự điều chỉnh', 'self-regulation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 10, Bài 3: Các cấp độ tổ chức của thế giới sống', 'Grade 10 biology: levels of living organisation (Vietnamese)'), url: 'https://www.youtube.com/watch?v=JO_3nxwu3as' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Một vòng qua các cấp độ sống (tiếng Anh)', 'Biological Levels in Biology: The World Tour'), url: 'https://www.youtube.com/watch?v=EtWknf1gzKo' }
    ],
    steps: {
      hook: {
        scenario: q('Nhấn một con kiến lửa xuống nước, nó ướt rồi chìm. Khi lũ về, cả tổ kiến lại nổi thành chiếc bè, trôi nhiều ngày mà không chết.', 'Push one fire ant under water and it gets wet and sinks. Yet when floods come, the whole nest floats as a raft for days and survives.'),
        prompt: q('Bè kiến nổi được nhờ đâu?', 'What keeps the raft up?'),
        figure: { svg: figHook, alt: q('Bè kiến trên mặt nước.', 'A raft of ants on water.') },
        options: [
          { text: q('Kiến nhả ra một loại keo', 'The ants give off a glue') },
          { text: q('Kiến chúa bơi khoẻ, kéo cả tổ', 'The queen swims and tows them') },
          { text: q('Chúng móc vào nhau, giữ được không khí', 'They link up and trap air') }
        ],
        answer: 2,
        reveal: q('Đàn kiến dùng hàm và chân móc chặt vào nhau thành tấm lưới dày. Nước không lọt qua, giữa đàn còn giữ được bọt khí. Từng con không có khả năng ấy, chỉ cả đàn mới có. Sinh học gọi đó là đặc tính nổi trội, và nó xuất hiện ở mọi cấp của sự sống.', 'With jaws and legs the ants hook tightly into a dense net. Water cannot get through, and air bubbles stay trapped. No single ant can do this; just the group can. Biology calls it an emergent property, and it shows up at every level of life.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-levels/level-lab',
        tasks: [
          { id: 'b10lv-t1', auto: true, text: q('Mở Cấp nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which level. Get 4 cases right on the first guess.') },
          { id: 'b10lv-t2', auto: true, text: q('Mở Đặc điểm nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which feature. Get 4 cases right on the first guess.') },
          { id: 'b10lv-t3', auto: false, text: q('Đếm nhịp tim khi ngồi yên, rồi nhảy tại chỗ một phút và đếm lại. Bao lâu nó về như cũ? Làm xong thì đánh dấu.', 'Count your pulse sitting still, then jump on the spot for a minute and count again. How long until it settles? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Xếp từ nhỏ tới lớn', 'From small to large'), items: [
              { svg: figLow, alt: q('Sợi DNA, rồi tế bào.', 'A DNA strand, then a cell.'), text: q('Phân tử → bào quan → **tế bào**. Tế bào là **cấp cơ bản nhỏ nhất**.', 'Molecule → organelle → **cell**. The cell is the **smallest basic level**.') },
              { svg: figBody, alt: q('Nhóm tế bào, trái tim, con người.', 'A sheet of cells, a heart, a person.'), text: q('Trong cơ thể: tế bào → **mô** → **cơ quan** → **hệ cơ quan** → **cơ thể**.', 'In a body: cells → **tissue** → **organ** → **organ system** → **organism**.') },
              { svg: figBig, alt: q('Một con cá, đàn cá, cái hồ.', 'One fish, a shoal, a lake.'), text: q('Ngoài cơ thể: **quần thể** → **quần xã** → **hệ sinh thái** → sinh quyển.', 'Beyond the body: **population** → **community** → **ecosystem** → biosphere.') }
          ] },
          { type: 'check', question: mc('b10lv-c1', 'explain',
            q('Tách nhân, ti thể, màng ra để riêng trong cốc thì chẳng thứ nào sinh sôi. Để nguyên tế bào thì được. Vì thế tế bào là gì?', 'Put a nucleus, mitochondria and membrane apart in a cup and none can multiply. Leave the cell whole and it can. So what is the cell?'),
            [
              [q('Thứ to nhất trong cơ thể, nên nó làm được nhiều việc', 'The biggest thing in a body, so it does the most work'), q('Tế bào to hơn hay nhỏ hơn quả tim?', 'Is a cell bigger or smaller than a heart?')],
              [q('Cấp nhỏ nhất tự làm đủ mọi việc của sự sống', 'The smallest level that does all the jobs of life'), q('Nhỏ hơn nữa thì chỉ còn là từng bộ phận.', 'Go any smaller and there are just parts.'), true],
              [q('Cái túi rỗng, chỉ để đựng các thứ khác cho gọn gàng', 'An empty bag that just keeps the other things tidy'), q('Túi rỗng có tự chia làm đôi được không?', 'Can an empty bag split itself in two?')],
              [q('Một chất hoá học, giống như muối hay đường', 'A single chemical, just like some salt or sugar'), q('Trong tế bào có một chất hay rất nhiều chất?', 'Does a cell hold one substance or very many?')]
            ],
            q('Vì vậy sinh vật bé nhất cũng phải có ít nhất một tế bào. Vi khuẩn sống trọn đời chỉ với một.', 'That is why even the smallest living thing has at least one cell. A bacterium lives its whole life with just one.'),
            { svg: figC1, alt: q('Một tế bào có nhân.', 'A cell with its nucleus.') }) },
          { type: 'chain', title: q('Điều gì chung cho mọi cấp', 'What all levels share'), items: [
              { svg: figNest, alt: q('Nhiều tế bào ghép thành trái tim.', 'Cells joined into a heart.'), text: q('**Thứ bậc**: cấp nhỏ làm nền cho cấp lớn. Cấp lớn có **đặc tính nổi trội** mà từng phần không có.', '**Hierarchy**: small levels build large ones, which gain **emergent properties** no part has.') },
              { svg: figOpen, alt: q('Lá nhận vào, thả ra; đường cong quanh vạch xanh.', 'A leaf taking in and giving out; a curve round a green line.'), text: q('**Hệ mở**: chất và năng lượng ra vào không ngừng. **Tự điều chỉnh**: lệch thì kéo về.', '**Open system**: matter and energy flow through. **Self-regulating**: when it drifts, it is pulled back.') },
              { svg: figEvolve, alt: q('DNA chép ra DNA; cây và cá.', 'DNA copied to DNA; plants and a fish.'), text: q('**Tiến hoá không ngừng**: cùng dùng DNA nên có chung nguồn, sao chép có sai khác nên ngày càng đa dạng.', '**Always evolving**: shared DNA shows a common origin; copying changes bring variety.') }
          ] },
          { type: 'check', question: mc('b10lv-c2', 'predict',
            q('Thả cá vào lọ nước sạch có đủ thức ăn, rồi vặn nắp thật kín, không cây, không sục khí. Cá sẽ ra sao?', 'A fish goes in a jar of clean water with plenty of food. The lid is screwed tight, with no plants and no air pump. What happens?'),
            [
              [q('Khoẻ hơn vì nước không bị bụi', 'Healthier, with no dust in the water'), q('Cá thở bằng gì, lấy từ đâu?', 'What does a fish breathe, and from where?')],
              [q('Sống như thường vì có đủ thức ăn', 'Lives as usual, having enough food'), q('Ngoài thức ăn, cơ thể còn cần gì đi vào?', 'Besides food, what else must come in?')],
              [q('Yếu dần, vì khí và chất thải không ra vào được', 'Slowly weakens, as gas and waste cannot pass'), q('Sinh vật là hệ mở, đóng kín là nguy.', 'A living thing is open; shut it off and it is in danger.'), true],
              [q('Ngủ đông cho tới khi mở nắp', 'Goes to sleep until it is opened'), q('Cá trong ao mùa hè có ngủ đông không?', 'Do pond fish hibernate in summer?')]
            ],
            q('Đừng làm thử với cá thật. Khi mua cá mang về, người bán bơm oxygen vào túi, và chỉ nên để vài giờ.', 'Do not try it with a real fish. When you buy one, the seller pumps oxygen into the bag, and a few hours is the limit.'),
            { svg: figC2, alt: q('Con cá trong lọ đậy kín.', 'A fish in a sealed jar.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figFever, alt: q('Virus, người bệnh, con muỗi, xô nước.', 'A virus, a patient, a mosquito, a bucket.'), text: q('Chống sốt xuất huyết phải nghĩ **nhiều cấp**: virus, người bệnh, đàn muỗi, **nước đọng** quanh nhà.', 'Fighting dengue takes **many levels**: virus, patient, mosquitoes, **standing water** round homes.') },
              { svg: figSickle, alt: q('DNA hỏng, hồng cầu cong, người bệnh.', 'Faulty DNA, a bent cell, a patient.'), text: q('Sai **một chữ DNA** làm hồng cầu cong như lưỡi liềm, **cả người** đau mệt.', '**One wrong DNA letter** bends red cells like sickles, and the **whole person** suffers.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Các cấp không tách rời hẳn. Vi khuẩn là một tế bào mà cũng là cả cơ thể; nhiều loài không có mô hay cơ quan.', 'Levels overlap. A bacterium is a cell and a whole organism at once; many species have no tissues or organs.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tế bào, con người, rồi nhiều sinh vật.', 'A cell, a person, then many living things.') },
        keyPoints: [
          { svg: figLow, alt: q('Tế bào.', 'The cell.'), text: q('Cấp cơ bản nhỏ nhất của sự sống.', 'The smallest basic level of life.') },
          { svg: figNest, alt: q('Ghép lại thành mới.', 'Joined, something new.'), text: q('Cả bộ làm được điều từng phần không làm được.', 'The whole does what no part can.') },
          { svg: figOpen, alt: q('Mở và tự chỉnh.', 'Open and steady.'), text: q('Luôn trao đổi, luôn kéo về mức ổn định.', 'Always exchanging, always pulled back to balance.') }
        ],
        links: [
          { lesson: 'b6-organisms', note: q('Lớp 6 con đã biết từ tế bào tới cơ thể, nay đi tiếp lên cả hành tinh.', 'In grade 6 you went from cell to body; now go on up to the planet.') }
        ]
      },
      practice: {
        questions: [
          mc('b10lv-p1', 'find-error',
            q('Một bạn viết: “Virus nhỏ hơn tế bào, vậy virus mới là cấp sống cơ bản nhỏ nhất.” Bạn nhầm ở đâu?', 'A classmate writes: “A virus is smaller than a cell, so the virus is the smallest basic level of life.” Where is the slip?'),
            [
              [q('Virus thật ra to hơn tế bào rất nhiều lần', 'A virus is really far bigger than a cell'), q('Virus chui được vào trong tế bào. Vậy ai to hơn?', 'A virus gets inside a cell. Which is bigger?')],
              [q('Virus chính là một loại vi khuẩn bé', 'A virus is really a sort of tiny bacterium'), q('Thuốc kháng sinh diệt vi khuẩn có diệt được virus không?', 'Do antibiotics, which kill bacteria, kill viruses?')],
              [q('Virus không có chút vật chất di truyền nào', 'A virus has no genetic material at all'), q('Virus đem gì vào tế bào để tế bào chép?', 'What does a virus bring for the cell to copy?')],
              [q('Virus phải nhờ tế bào mới nhân lên được', 'A virus needs a cell to multiply'), q('Ở ngoài tế bào, nó nằm im như hạt bụi.', 'Outside a cell it lies still like dust.'), true]
            ],
            q('Nhỏ thôi chưa đủ. Cấp cơ bản phải tự trao đổi chất, tự lớn lên, tự sinh sản được.', 'Small is not enough. The basic level must feed, grow and reproduce on its own.'),
            { svg: figP1, alt: q('Virus bên cạnh tế bào.', 'A virus beside a cell.') }),
          mc('b10lv-p2', 'what-if',
            q('Trong làng có một em bé quá nhỏ, chưa tiêm phòng sởi được. Nếu gần như mọi người khác đều đã tiêm thì em ra sao?', 'In a village one baby is too young for the measles vaccine. What if nearly everyone else has had it?'),
            [
              [q('Em tự có vaccine trong máu', 'The baby gets vaccine in its own blood'), q('Vaccine có bay từ người này sang người khác không?', 'Does vaccine fly from one person to another?')],
              [q('Em dễ mắc bệnh hơn vì chỉ còn mình em', 'The baby is likelier to catch it, being the last'), q('Bệnh muốn tới em thì phải đi qua ai?', 'Through whom must the disease reach the baby?')],
              [q('Em được che chở, vì bệnh khó lan tới', 'The baby is shielded, as it can hardly spread'), q('Đây là sức mạnh của cả làng, một người không có.', 'This is a power of the village, not of one person.'), true],
              [q('Không ai khác giúp gì được cho em', 'Nobody else can help the baby at all'), q('Người đã tiêm có dễ mang bệnh về nhà không?', 'Do vaccinated people easily bring it home?')]
            ],
            q('Gọi là miễn dịch cộng đồng. Với bệnh sởi, cần chừng 95% số người được tiêm, vì sởi lây rất nhanh.', 'This is herd immunity. For measles about 95% must be vaccinated, as it spreads so fast.'),
            { svg: figP2, alt: q('Nhiều người xanh vây quanh một người vàng.', 'Many green people round a yellow one.') }),
          mc('b10lv-p3', 'explain',
            q('Lấy nước, đạm, mỡ, đường, muối đúng bằng lượng trong một tế bào, khuấy đều trong cốc. Cốc ấy không sống. Vì sao?', 'Take water, protein, fat, sugar and salt in just the amounts of a cell and stir them in a cup. The cup is not alive. Why?'),
            [
              [q('Vì cốc thuỷ tinh lạnh hơn tế bào nên các chất ngủ hết', 'The glass is colder than a cell, so it all falls asleep'), q('Hâm cốc ấy lên 37 °C thì nó có sống không?', 'Would warming the cup to 37 °C bring it to life?')],
              [q('Vì các chất phải được sắp xếp và phối hợp với nhau', 'The parts must be arranged and must work together'), q('Sự sống nằm ở cách ghép, không chỉ ở nguyên liệu.', 'Life lies in how it is joined, not just in the stuff.'), true],
              [q('Vì trong tế bào có một chất bí mật chưa ai tìm ra được', 'Cells hold a secret substance that nobody has yet found'), q('Đề nói các chất đã đủ hay còn thiếu?', 'Does it say anything is missing?')],
              [q('Vì muốn sống thì phải khuấy liên tục, không được ngừng', 'To live, it must be stirred all the time without a stop'), q('Tế bào của con có ai khuấy không?', 'Does anyone stir your cells?')]
            ],
            q('Giống như đổ hết ốc vít, bánh xe vào một cái thùng rồi lắc: chẳng bao giờ ra chiếc xe đạp chạy được.', 'It is like shaking screws and wheels in a box: a working bicycle never comes out.'),
            { svg: figP3, alt: q('Cốc đựng các chất và một tế bào.', 'A cup of substances and a cell.') }),
          {
            id: 'b10lv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lúc chạy, tim một bạn nhỏ đập 160 lần mỗi phút, mỗi lần đẩy đi 50 ml máu. Một phút tim bơm bao nhiêu lít?', 'While running, a child’s heart beats 160 times a minute, pushing out 50 ml of blood each time. How many litres a minute is that?'),
            figure: { svg: figP4, alt: q('Trái tim và giọt máu.', 'A heart and a drop.') },
            answer: 8, tolerance: 0, unit: q('lít', 'litres'),
            commonErrors: [
              { value: 8000, feedback: q('Đó là mililít. Đổi ra lít thì chia cho mấy?', 'That is millilitres. What do you divide by for litres?') },
              { value: 210, feedback: q('Con đang cộng. Mỗi nhịp đều đẩy máu đi, vậy làm phép gì?', 'You added. Every beat pushes blood, so which operation?') }
            ],
            wrongFeedback: q('Hai nhịp đẩy được bao nhiêu?', 'How much do two beats push?'),
            hint: q('160 nhân 50, rồi đổi ra lít.', '160 times 50, then into litres.'),
            explain: q('160 × 50 = 8 000 ml = 8 lít. Lúc ngồi yên chỉ chừng một nửa. Tim tự tăng giảm theo việc cơ thể đang làm.', '160 × 50 = 8 000 ml = 8 litres. Sitting still it is about half. The heart adjusts itself to what the body is doing.')
          },
          {
            id: 'b10lv-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp từ cấp nhỏ tới cấp lớn.', 'Put these from the smallest level to the largest.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Phân tử hemoglobin', 'A haemoglobin molecule') },
              { text: q('Một hồng cầu của voi', 'An elephant’s red blood cell') },
              { text: q('Quả tim con voi', 'An elephant’s heart') },
              { text: q('Đàn voi trong rừng', 'A herd of elephants in the forest') }
            ],
            wrongFeedback: q('Hemoglobin nằm trong thứ nào?', 'What is haemoglobin found inside?'),
            hint: q('Phân tử, tế bào, cơ quan, nhiều con voi.', 'Molecule, cell, organ, many elephants.'),
            explain: q('Cấp nhỏ nằm gọn trong cấp lớn hơn. Hồng cầu voi chỉ to hơn hồng cầu người một chút, voi to là vì có nhiều tế bào hơn.', 'Each level fits inside the next. An elephant’s red cell is just a little larger than ours; it is big because it has more cells.')
          },
          mc('b10lv-p6', 'compute',
            q('Mỗi cm² da có khoảng 100 tuyến mồ hôi. Một bạn có 1,5 m² da. Bạn ấy có chừng bao nhiêu tuyến?', 'Each cm² of skin has about 100 sweat glands. A child has 1.5 m² of skin. About how many glands is that?'),
            [
              [q('1 500 000', '1 500 000'), q('1,5 m² = 15 nghìn cm², nhân 100.', '1.5 m² = 15 thousand cm², times 100.'), true],
              [q('150', '150'), q('Con chưa đổi mét vuông ra xăng-ti-mét vuông.', 'You have not changed square metres to square centimetres.')],
              [q('15 000', '15 000'), q('Đó mới là số xăng-ti-mét vuông da.', 'That is just the number of square centimetres.')],
              [q('15 000 000', '15 000 000'), q('1 m² bằng mười nghìn hay một trăm nghìn cm²?', 'Is 1 m² ten thousand or a hundred thousand cm²?')]
            ],
            q('Một tuyến chẳng làm mát được gì, hơn một triệu tuyến cùng làm thì giữ được thân nhiệt cả người.', 'One gland cools nothing, but over a million together hold the temperature of a whole body.'),
            { svg: figP6, alt: q('Mảnh da có nhiều tuyến.', 'A patch of skin with many glands.') })
        ]
      },
      apply: {
        intro: q('Tấm ni lông giữa trưa, những chữ cái rời, và con robot hút bụi.', 'Plastic wrap at noon, loose letters, and a robot vacuum.'),
        questions: [
          mc('b10lv-a1', 'real-world',
            q('Chị họ quấn ni lông quanh bụng rồi chạy bộ giữa trưa nắng, bảo “ra nhiều mồ hôi là tan mỡ”. Con khuyên chị sao?', 'Your cousin wraps plastic round the waist and runs at sunny noon: “More sweat melts fat.” What do you advise?'),
            [
              [q('Gỡ ni lông ra, chạy lúc mát, uống đủ nước', 'Take it off, run when it is cool, drink enough'), q('Mồ hôi bay hơi mới làm mát. Bị bịt lại thì dễ say nóng.', 'Sweat must evaporate to cool you. Sealed in, heatstroke looms.'), true],
              [q('Quấn kín thêm cả tay và chân cho tan nhanh hơn', 'Wrap both arms and legs too, to melt it faster'), q('Kín cả người thì nhiệt thoát ra đường nào?', 'With all of you wrapped, how does heat get out?')],
              [q('Chạy xong đừng uống nước cho khỏi nặng lại', 'Drink nothing after it, so the weight stays off'), q('Cân giảm ngay sau khi chạy là mất mỡ hay mất nước?', 'Is the instant loss fat or water?')],
              [q('Cứ làm, nhưng thêm áo khoác dày cho đỡ nắng', 'Carry on, but add a thick coat against the sun'), q('Áo dày giữ nhiệt lại hay thả nhiệt ra?', 'Does a thick coat keep heat in or let it out?')]
            ],
            q('Chạy nắng mà nhức đầu, chóng mặt, buồn nôn thì vào bóng râm, làm mát ngay. Lơ mơ hoặc ngất thì gọi 115.', 'If running in the sun brings headache, dizziness or nausea, get into the shade and cool down at once. If confused or fainting, call 115.'),
            { svg: figA1, alt: q('Người quấn ni lông dưới nắng.', 'A person wrapped in plastic under the sun.') }),
          mc('b10lv-a2', 'connect',
            q('Từng chữ cái rời thì chẳng nói lên gì. Xếp thành từ, thành câu thì kể được cả câu chuyện. Giống ý nào trong bài?', 'Loose letters say nothing. Arranged in words and sentences they tell a story. Which idea here is that like?'),
            [
              [q('Lọ kín làm cá yếu dần', 'A sealed jar weakens a fish'), q('Ở đây có gì bị bịt kín không?', 'Is anything sealed off here?')],
              [q('Tim đập nhanh khi chạy', 'The heart speeds up as you run'), q('Câu chuyện có tự điều chỉnh gì không?', 'Is anything adjusting itself?')],
              [q('Virus nhỏ hơn tế bào', 'A virus is smaller than a cell'), q('Ví dụ này so to nhỏ, hay so riêng lẻ với ghép lại?', 'Is this about size, or about apart and together?')],
              [q('Cả bè kiến kết lại thì nổi', 'A whole raft of ants floats'), q('Ghép lại mới có điều từng con không có.', 'Joined, they gain what no single one has.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chữ phải có người xếp, còn tế bào tự lắp, tự sửa mà không ai cầm tay.', 'The picture breaks at one point: letters need a writer, while cells build and repair themselves with no one guiding.'),
            { svg: figA2, alt: q('Chữ rời và trang viết.', 'Loose letters and a written page.') }),
          {
            id: 'b10lv-a3', type: 'open', kind: 'explain',
            prompt: q('Robot hút bụi tự chạy, tránh ghế, hết pin tự về sạc. Em con hỏi: “Nó có sống không?” Con trả lời sao?', 'A robot vacuum moves by itself, dodges chairs and goes home to charge. Your little sibling asks: “Is it alive?” What do you say?'),
            figure: { svg: figA3, alt: q('Con robot hút bụi.', 'A robot vacuum.') },
            points: [
              q('Nó lấy năng lượng và phản ứng, giống sinh vật.', 'It takes in energy and reacts, like a living thing.'),
              q('Nó không có tế bào, không lớn, không sinh con.', 'It has no cells, does not grow or have young.'),
              q('Phải có đủ các dấu hiệu mới gọi là sống.', 'It must have all the signs to count as alive.')
            ],
            model: q('Con nói robot giống sinh vật ở chỗ nhận năng lượng, biết tránh vật cản, tự về sạc. Nhưng nó không làm từ tế bào, không lớn lên, không tự lành khi vỡ, không đẻ ra robot con. Người ta viết sẵn chương trình cho nó. Phải có đủ các dấu hiệu mới gọi là sống, nên nó không sống.', 'I would say it is like a living thing in taking energy, dodging things and going to charge. But it is not made of cells, does not grow, does not heal when broken and has no baby robots. People wrote its program. All the signs are needed to be alive, so it is not.'),
            explain: q('Các nhà khoa học vẫn bàn cãi về vài trường hợp khó, như virus. Câu hỏi của em rất hay.', 'Scientists still argue over hard cases, such as viruses. It is a very good question.')
          }
        ],
        mission: q('Tìm một đội nhóm: đội bóng, bếp ăn, cả nhà dọn Tết. Việc gì cả nhóm làm được mà một người thì không?', 'Find a team: football, a kitchen, a family cleaning for Tet. What can the group do that one person cannot?')
      },
      review: {
        cards: [
          { id: 'b10lv-r1', front: q('Cấp cơ bản nhỏ nhất của sự sống?', 'The smallest basic level of life?'), back: q('Tế bào.', 'The cell.') },
          { id: 'b10lv-r2', front: q('Đặc tính nổi trội là gì?', 'What is an emergent property?'), back: q('Điều cả hệ có mà từng phần không có.', 'What the whole has and no part does.') },
          { id: 'b10lv-r3', front: q('Hệ mở nghĩa là gì?', 'What does open system mean?'), back: q('Luôn trao đổi chất và năng lượng với bên ngoài.', 'It always exchanges matter and energy with outside.') },
          { id: 'b10lv-r4', front: q('Tự điều chỉnh là gì?', 'What is self-regulation?'), back: q('Lệch khỏi mức ổn định thì tự kéo về.', 'When it drifts it brings itself back.') },
          { id: 'b10lv-r5', front: q('Sau cơ thể là các cấp nào?', 'Which levels come after the organism?'), back: q('Quần thể, quần xã, hệ sinh thái, sinh quyển.', 'Population, community, ecosystem, biosphere.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
