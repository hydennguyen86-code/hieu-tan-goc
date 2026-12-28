/* Lesson: b12-popecology — Sinh thái học quần thể (Sinh học 12, Bài 24). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-popecology/group-lab'].model, D = M.draw;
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
  var BL = '#60a5fa', OR = '#fb923c', GN = '#16a34a', RD = '#dc2626', VI = '#c4b5fd', YE = '#fde68a', SL = '#cbd5e1';
  function tri(p, c) { return '<path d="' + p + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function minnow(x, y, k, c) { return tri('M' + (x - 18 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + y + ' L' + (x + 21 * k) + ',' + (y - 8 * k) + ' V' + (y + 8 * k) + ' L' + (x + 12 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y + 14 * k) + ' ' + (x - 18 * k) + ',' + y + ' Z', c); }
  function tick(x, y) { return path('M' + (x - 12) + ',' + y + ' L' + (x - 2) + ',' + (y + 10) + ' L' + (x + 14) + ',' + (y - 10), GN, 7); }
  function no(x, y) { return path('M' + (x - 10) + ',' + (y - 10) + ' L' + (x + 10) + ',' + (y + 10) + ' M' + (x + 10) + ',' + (y - 10) + ' L' + (x - 10) + ',' + (y + 10), RD, 6); }
  function bush(x, y) { return path('M' + x + ',' + (y + 8) + ' V' + (y + 28), '#92400e', 6) + dot(x, y, 15, '#22c55e'); }
  function deer(x, y, k) { return path('M' + (x - 16 * k) + ',' + (y + 6 * k) + ' V' + (y + 32 * k) + ' M' + (x - 8 * k) + ',' + (y + 8 * k) + ' V' + (y + 32 * k) + ' M' + (x + 10 * k) + ',' + (y + 8 * k) + ' V' + (y + 32 * k) + ' M' + (x + 17 * k) + ',' + (y + 6 * k) + ' V' + (y + 32 * k), '#78350f', 4 * k) + path('M' + (x + 26 * k) + ',' + (y - 28 * k) + ' Q' + (x + 12 * k) + ',' + (y - 36 * k) + ' ' + (x + 16 * k) + ',' + (y - 52 * k) + ' M' + (x + 16 * k) + ',' + (y - 38 * k) + ' L' + (x + 6 * k) + ',' + (y - 42 * k) + ' M' + (x + 28 * k) + ',' + (y - 28 * k) + ' Q' + (x + 38 * k) + ',' + (y - 38 * k) + ' ' + (x + 32 * k) + ',' + (y - 52 * k) + ' M' + (x + 35 * k) + ',' + (y - 40 * k) + ' L' + (x + 44 * k) + ',' + (y - 46 * k), '#a16207', 3 * k) + tri('M' + (x + 10 * k) + ',' + (y - 8 * k) + ' L' + (x + 21 * k) + ',' + (y - 28 * k) + ' L' + (x + 33 * k) + ',' + (y - 24 * k) + ' L' + (x + 22 * k) + ',' + (y + 6 * k) + ' Z', '#e7d3b8') + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 23 * k + '" ry="' + 12 * k + '" fill="#a8764a" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + (x + 32 * k) + '" cy="' + (y - 23 * k) + '" rx="' + 11 * k + '" ry="' + 7 * k + '" fill="#a8764a" stroke="' + INK + '" stroke-width="3"/>'; }
  function ax(x) { return path('M' + x + ',20 V102 H' + (x + 100), INK, 4); }
  function curve(x, d, c) { return path('M' + x + ',96 ' + d, c, 6); }
  function gull(x, y) { return path('M' + (x - 13) + ',' + (y - 4) + ' Q' + (x - 6) + ',' + (y - 12) + ' ' + x + ',' + y + ' Q' + (x + 6) + ',' + (y - 12) + ' ' + (x + 13) + ',' + (y - 4), INK, 4); }
  function pyr(x, w) { return w.map(function (v, i) { return '<rect x="' + (x - v / 2) + '" y="' + (28 + i * 24) + '" width="' + v + '" height="22" fill="' + ['#94a3b8', '#fde68a', '#86efac'][i] + '" stroke="' + INK + '" stroke-width="3"/>'; }).join(''); }
  function net(x, y) { return path('M' + x + ',' + y + ' H' + (x + 60) + ' M' + x + ',' + (y + 20) + ' H' + (x + 60) + ' M' + x + ',' + (y + 40) + ' H' + (x + 60) + ' M' + x + ',' + y + ' V' + (y + 40) + ' M' + (x + 20) + ',' + y + ' V' + (y + 40) + ' M' + (x + 40) + ',' + y + ' V' + (y + 40) + ' M' + (x + 60) + ',' + y + ' V' + (y + 40), '#64748b', 3); }
  function roach(x, y) { return path('M' + (x - 8) + ',' + y + ' L' + (x - 18) + ',' + (y - 8) + ' M' + (x - 8) + ',' + (y + 6) + ' L' + (x - 19) + ',' + (y + 8) + ' M' + (x + 8) + ',' + y + ' L' + (x + 18) + ',' + (y - 8) + ' M' + (x + 8) + ',' + (y + 6) + ' L' + (x + 19) + ',' + (y + 8) + ' M' + (x - 3) + ',' + (y - 16) + ' L' + (x - 12) + ',' + (y - 30) + ' M' + (x + 3) + ',' + (y - 16) + ' L' + (x + 12) + ',' + (y - 30), INK, 3) + '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="18" fill="#92400e" stroke="' + INK + '" stroke-width="3"/>'; }
  function snail(x, y) { return path('M' + (x - 24) + ',' + (y + 16) + ' H' + (x + 24) + ' M' + (x + 22) + ',' + (y + 14) + ' V' + (y - 2), '#a16207', 8) + dot(x - 2, y - 2, 17, '#facc15') + dot(x - 2, y - 2, 7, '#fde68a'); }
  function chair(x) { return path('M' + x + ',44 V96 M' + x + ',72 H' + (x + 24) + ' V96', '#92400e', 6); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(deer(74, 72, 0.9) + sep(124) + go(136, 62, 164, 62, INK) + dots([[182, 34], [200, 46], [184, 58], [204, 68], [186, 80], [206, 90], [222, 36], [224, 56], [226, 78]], '#a8764a') + sep(248) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figPop = centred(tile(40, 28, 116, 74, '#dcfce7') + deer(84, 74, 0.6) + deer(126, 74, 0.6) + sep(176) + tile(196, 38, 54, 54, '#dcfce7') + dots([[212, 54], [234, 60], [218, 78]], '#a8764a') + big(296, 78, '3', INK, 40), 26);
  var figAge = card(pyr(92, [30, 60, 100]) + sep(164) + dots([[190, 44], [214, 44], [238, 44]], BL) + dots([[190, 82], [214, 82], [238, 82]], '#f9a8d4') + sep(262) + tick(312, 62), 126);
  var figSpread = card(dots([[52, 40], [66, 48], [54, 56], [104, 76], [118, 84], [106, 92]], OR) + sep(140) + dots([[160, 36], [188, 36], [216, 36], [160, 62], [188, 62], [216, 62], [160, 88], [188, 88], [216, 88]], OR) + sep(236) + dots([[256, 44], [282, 34], [270, 78], [306, 60], [334, 88], [330, 40]], OR), 126);

  /* learning part 2 */
  var figJ = card(ax(50) + curve(56, 'Q118,94 136,24', GN) + sep(176) + leaf(220, 62) + sep(264) + sun(314, 62), 126);
  var figS = card(ax(50) + path('M54,36 H148', RD, 3) + curve(56, 'C96,96 92,42 146,42', BL) + sep(176) + tile(196, 34, 62, 58, '#dcfce7') + dots([[210, 48], [227, 48], [244, 48], [210, 64], [227, 64], [244, 64], [210, 80], [227, 80], [244, 80]], '#a8764a') + sep(276) + no(312, 62), 126);
  var figBrake = card(dots([[50, 44], [66, 52], [52, 62], [70, 72], [54, 82], [84, 44], [86, 62], [88, 82]], '#a8764a') + go(100, 62, 126, 62, INK) + leaf(174, 50) + no(174, 92) + sep(224) + germ(252, 62, 15) + sep(280) + go(294, 62, 332, 62, INK), 126);

  /* where you meet it */
  var figFish = card(net(44, 40) + sep(120) + minnow(150, 44, 0.7, OR) + go(176, 44, 204, 44, GN) + tick(222, 44) + minnow(164, 86, 1.4, BL) + no(222, 86) + sep(248) + tile(264, 34, 70, 58, '#bae6fd') + minnow(299, 62, 0.8, OR), 126);
  var figPeople = card(pyr(80, [24, 52, 84]) + go(134, 62, 164, 62, INK) + pyr(214, [66, 78, 54]) + sep(272) + '<circle cx="312" cy="62" r="18" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + path('M297,52 Q312,34 327,52', '#94a3b8', 6), 126);

  /* questions */
  var figC1 = card(net(44, 40) + sep(120) + minnow(150, 38, 0.6, OR) + minnow(186, 56, 0.6, OR) + minnow(152, 74, 0.6, OR) + minnow(188, 92, 0.6, OR) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(tile(40, 26, 96, 78, '#dcfce7') + dots([[56, 44], [76, 44], [96, 44], [116, 44], [56, 64], [76, 64], [96, 64], [116, 64], [56, 84], [76, 84], [96, 84], [116, 84]], BL) + go(190, 62, 148, 62, INK) + dots([[206, 50], [206, 74], [226, 62]], BL) + sep(246) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(snail(76, 66) + path('M134,102 V34 M134,98 Q132,60 116,48 M134,98 Q138,62 152,50', GN, 6) + sep(170) + snail(208, 66) + sep(246) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(gull(60, 40) + gull(94, 34) + gull(74, 62) + gull(108, 60) + gull(58, 88) + gull(94, 90) + sep(134) + gull(170, 62) + sep(206) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card([60, 110, 160].map(function (x) { return path('M' + (x - 16) + ',52 Q' + x + ',64 ' + (x + 16) + ',52 M' + (x - 16) + ',92 Q' + x + ',104 ' + (x + 16) + ',92', '#92400e', 6) + '<ellipse cx="' + x + '" cy="40" rx="7" ry="9" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/><ellipse cx="' + x + '" cy="80" rx="7" ry="9" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>'; }).join('') + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(go(38, 44, 72, 44, GN) + go(38, 82, 72, 82, GN) + tile(82, 28, 74, 74, '#dcfce7') + deer(114, 74, 0.65) + go(166, 44, 200, 44, RD) + go(166, 82, 200, 82, RD) + sep(220) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(tile(40, 28, 110, 74, '#bae6fd') + dots([[58, 44], [74, 44], [66, 58]], '#22c55e') + sep(170) + dots([[196, 62]], '#22c55e') + go(208, 62, 232, 62, INK) + dots([[246, 50], [246, 74]], '#22c55e') + sep(266) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(roach(72, 68) + sep(108) + roach(140, 68) + roach(184, 68) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(chair(50) + chair(94) + chair(138) + sep(184) + man(212) + sep(240) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card('<ellipse cx="92" cy="90" rx="50" ry="14" fill="#86efac" stroke="' + INK + '" stroke-width="3"/>' + '<ellipse cx="86" cy="66" rx="17" ry="12" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + '<ellipse cx="103" cy="32" rx="4" ry="13" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/><ellipse cx="112" cy="33" rx="4" ry="13" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + dot(107, 54, 10, '#e2e8f0') + sep(164) + leaf(210, 62) + sep(256) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(pyr(70, [24, 44, 66]) + sep(118) + path('M140,22 V102 H222', INK, 4) + path('M144,96 C176,96 172,44 220,44', BL, 6) + sep(240) + net(262, 42), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-popecology',
    version: 1,
    minutes: 45,
    summary: q('Quần thể có mật độ, nhóm tuổi, tỉ lệ đực cái và kiểu phân bố. Số con đổi theo sinh, chết, đến, đi, rồi dừng quanh sức chứa của nơi ở.', 'A population has density, ages, sexes and spacing. Its size follows births, deaths and moves, and settles near what the place can hold.'),
    terms: [q('quần thể', 'population'), q('mật độ', 'density'), q('sức chứa', 'carrying capacity'), q('phân bố', 'distribution')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 24: Sinh thái học quần thể', 'Grade 12 biology: population ecology (Vietnamese)'), url: 'https://www.youtube.com/watch?v=nOXum4xGhQI' },
      { kind: 'video', lang: 'en', source: 'Professor Dave Explains', verified: '2026-12-27', title: q('Sinh thái học quần thể (tiếng Anh)', 'Population Ecology'), url: 'https://www.youtube.com/watch?v=gTYpVAfQNg8' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1944, người ta thả 29 con tuần lộc lên một hòn đảo hoang giữa biển lạnh. Đảo đầy địa y để ăn, không có thú dữ. Mười chín năm sau, đàn đông tới 6 000 con.', 'In 1944, 29 reindeer were released on an empty island in a cold sea. It was thick with lichen to eat and had no hunters. Nineteen years later there were 6 000.'),
        prompt: q('Ba năm sau nữa thì sao?', 'What about three years after that?'),
        figure: { svg: figHook, alt: q('Một con tuần lộc, rồi rất nhiều chấm.', 'One reindeer, then a crowd of dots.') },
        options: [
          { text: q('Đông gấp đôi, vì không ai săn', 'Twice as many, as none are hunted') },
          { text: q('Vẫn 6 000 con, vì đảo đã đủ', 'Still 6 000, as the island is full') },
          { text: q('Chỉ còn vài chục con', 'Just a few dozen are left') }
        ],
        answer: 2,
        reveal: q('Chỉ còn 42 con. Đàn đã ăn gần hết địa y, thứ mọc rất chậm. Con nào cũng gầy, rồi một mùa đông thật khắc nghiệt ập tới. Đàn vượt quá số con mà đảo nuôi nổi, làm hỏng luôn chỗ ăn, nên không đứng lại mà sụp xuống. Đây là chuyện thật ở đảo St Matthew, vùng Alaska.', 'Just 42. The herd had eaten nearly all the lichen, which grows very slowly. All were thin, and then a savage winter struck. They had passed what the island could feed and ruined their own food, so numbers did not level off but crashed. This truly happened on St Matthew Island, Alaska.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-popecology/group-lab',
        tasks: [
          { id: 'b12pe-t1', auto: true, text: q('Mở Đếm đàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Count the group. Get 4 cases right on the first guess.') },
          { id: 'b12pe-t2', auto: true, text: q('Mở Ở chỗ nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where they stay. Get 4 cases right on the first guess.') },
          { id: 'b12pe-t3', auto: false, text: q('Ra sân hay công viên, đếm một loài cây hay ổ kiến trong ba ô vuông, mỗi ô một mét. Chúng tụ đám, cách đều hay lung tung? Làm xong thì đánh dấu.', 'In a yard or park, count one plant or ants’ nests in three squares, one metre each. Clumped, even or here and there? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nhìn một quần thể', 'Looking at a population'), items: [
              { svg: figPop, alt: q('Hai con nai trong một ô rừng. Đếm số con trong mỗi ô.', 'Two deer in a patch of forest. Count how many per patch.'), text: q('**Quần thể**: các con **cùng loài**, cùng nơi, cùng lúc, sinh con được. **Mật độ** là số con trên một đơn vị diện tích.', '**Population**: one **species**, one place, one time, able to breed. **Density** is the number per unit of area.') },
              { svg: figAge, alt: q('Tháp có đáy rộng, và số đực bằng số cái.', 'A wide-based pyramid, and as many males as females.'), text: q('**Nhóm tuổi**: non, đang sinh sản, già. **Tỉ lệ giới tính** cho biết có bao nhiêu con cái để đẻ.', '**Age groups**: young, breeding, old. The **sex ratio** tells how many females can bear young.') },
              { svg: figSpread, alt: q('Chấm tụ đám, chấm cách đều, chấm lung tung.', 'Dots in clumps, evenly spaced, and scattered.'), text: q('**Kiểu phân bố**: theo **nhóm** gặp nhiều nhất, **đều** khi tranh chỗ, **ngẫu nhiên** khi không ai để ý ai.', '**Distribution**: **clumped** is commonest, **even** when space is fought over, **random** when none cares.') }
          ] },
          { type: 'check', question: mc('b12pe-c1', 'explain',
            q('Mấy năm nay, mẻ lưới nào kéo lên cũng toàn cá con, hiếm lắm mới có con lớn. Đàn cá ngoài kia đang ra sao?', 'For years now each net has come up full of young fish and hardly a big one. How is the fish population doing?'),
            [
              [q('Đàn cá rất khoẻ vì có quá nhiều cá con mới nở', 'It is thriving, with so many newly hatched young'), q('Muốn có lứa sau thì cần con nhỏ hay con lớn?', 'To have the next batch, are small or big ones needed?')],
              [q('Đã bị bắt quá tay, cá chưa kịp lớn đã vào lưới', 'It is overfished; they are caught before growing up'), q('Mất con lớn là mất con đẻ, đàn dễ sụp.', 'Lose the big ones and the breeders are gone.'), true],
              [q('Cá lớn khôn ra và biết cách tránh xa mọi chiếc lưới', 'Big fish have grown clever and dodge every net'), q('Trước kia lưới vẫn bắt được cá lớn cơ mà?', 'Did nets not catch big ones before?')],
              [q('Loài cá này đổi giống, từ nay lớn hết cỡ vẫn bé', 'This fish has changed and is now small when adult'), q('Đề nói cá con hay cá trưởng thành nhỏ?', 'Does it say young fish, or small adults?')]
            ],
            q('Nhiều vùng biển vì thế có mùa cấm đánh bắt để cá kịp lớn và đẻ.', 'That is why many seas have closed seasons, letting fish grow and spawn.'),
            { svg: figC1, alt: q('Lưới toàn cá nhỏ.', 'A net full of small fish.') }) },
          { type: 'chain', title: q('Đông lên, rồi sao?', 'It grows, and then?'), items: [
              { svg: figJ, alt: q('Đường cong vút lên, đủ lá và nắng.', 'A curve shooting up, with leaves and sun to spare.'), text: q('Dư thức ăn và chỗ ở: càng đông càng đẻ nhiều, đường cong hình chữ **J**.', 'With food and room to spare, more parents mean more young: a **J** curve.') },
              { svg: figS, alt: q('Đường cong lên rồi nằm ngang dưới vạch đỏ.', 'The curve rises, then flattens below a red line.'), text: q('Ngoài đời có giới hạn: đường cong hình chữ **S**, dừng quanh **sức chứa** của môi trường.', 'Real places have limits: an **S** curve that settles near the **carrying capacity**.') },
              { svg: figBrake, alt: q('Đông quá: thiếu lá ăn, có bệnh, có con bỏ đi.', 'Too crowded: short of leaves, disease, some leave.'), text: q('Khi quá đông, thức ăn ít, **bệnh lây nhanh**, nhiều con **bỏ đi**, đẻ ít hơn. Đàn tự giảm bớt.', 'When crowded, food runs short, **disease spreads**, many **leave** and fewer are born. Numbers fall by themselves.') }
          ] },
          { type: 'check', question: mc('b12pe-c2', 'predict',
            q('Khu rừng đã kín chỗ làm tổ với 80 đôi chim. Người ta thả thêm 40 đôi, không làm gì khác. Vài năm sau có khoảng bao nhiêu đôi?', 'A wood is full, with nest sites for 80 pairs of birds. People release 40 more pairs and change nothing else. About how many pairs a few years on?'),
            [
              [q('Vẫn 120 đôi, vì đã thả thêm rồi', 'Still 120, as they were released'), q('Đôi không có chỗ làm tổ thì nuôi con ở đâu?', 'Where do pairs with no nest site raise young?')],
              [q('Gấp đôi lên, vì chim gọi nhau tới', 'Double, as birds call others in'), q('Rừng có rộng thêm không?', 'Has the wood grown?')],
              [q('Lại quanh 80, vì chỗ chỉ có vậy', 'Around 80 again; space is the same'), q('Muốn đông hơn thì phải thêm chỗ ở, thêm thức ăn.', 'For more birds, add homes and food.'), true],
              [q('Không còn đôi nào, chúng đánh nhau hết', 'None; they fight to the last'), q('Trước đó tám mươi đôi có sống được không?', 'Were eighty pairs living there before?')]
            ],
            q('Vì vậy treo thêm hộp tổ và trồng thêm cây có ích hơn là cứ mua chim về thả.', 'So hanging nest boxes and planting trees help more than buying birds to release.'),
            { svg: figC2, alt: q('Ô rừng kín chim, thêm vài con tới.', 'A full patch of wood with more birds coming.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figFish, alt: q('Lưới cho cá nhỏ lọt qua, giữ cá lớn.', 'The net lets small fish through and keeps large ones.'), text: q('Lưới **mắt rộng** cho cá con thoát ra lớn tiếp. Chừa đủ cá **bố mẹ** thì năm nào cũng có cá.', 'A **wide mesh** lets young fish escape to grow. Leave enough **parents** and there is fish each year.') },
              { svg: figPeople, alt: q('Tháp đáy rộng, sau thành tháp phình trên. Một cụ già.', 'A wide-based pyramid turns top-heavy. An old person.'), text: q('**Dân số** cũng có tháp tuổi. Việt Nam đẻ ít hơn trước và sống lâu hơn, nên đang **già đi**.', '**Human populations** have age pyramids too. Viet Nam has fewer births and longer lives, so it is **ageing**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Sức chứa thật không phải một con số cố định. Nó đổi theo mùa, theo năm và theo cách đàn thú dùng thức ăn.', 'Real carrying capacity is no fixed number. It shifts by season, by year, and by how the animals use their food.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tháp tuổi, đường cong S, tấm lưới.', 'An age pyramid, an S curve, a net.') },
        keyPoints: [
          { svg: figAge, alt: q('Đáy rộng hay hẹp?', 'Wide base or narrow?'), text: q('Nhóm tuổi cho biết mai sau đông hay vắng.', 'Ages hint at future numbers.') },
          { svg: figS, alt: q('Dừng ở đâu?', 'Where does it stop?'), text: q('Không đàn nào đông thêm mãi được.', 'No group can keep growing for ever.') },
          { svg: figFish, alt: q('Chừa lại.', 'Leave some.'), text: q('Bắt vừa phải thì năm nào cũng còn.', 'Take a fair share and there is always more.') }
        ],
        links: [
          { lesson: 'b12-ecofactors', note: q('Thức ăn, chỗ ở là nhân tố chặn đàn đông thêm.', 'Food and room are the factors that stop growth.') },
          { lesson: 'b12-population', note: q('Bài ấy đếm allele trong đàn, bài này đếm số con.', 'That lesson counted alleles in a group; this one counts heads.') }
        ]
      },
      practice: {
        questions: [
          mc('b12pe-p1', 'find-error',
            q('Diệt ốc bươu vàng, một bác nói: “Ruộng chỉ còn vài con, coi như xong, khỏi lo nữa.” Bác nhầm ở đâu?', 'Clearing golden apple snails, a farmer says: “Just a few are left, so it is over and done.” Where is the slip?'),
            [
              [q('Ốc còn lại sẽ biến thành loài khác to hơn', 'The rest will turn into some other, larger species'), q('Vài con có đổi loài trong một mùa không?', 'Do a few snails change species in a season?')],
              [q('Vài con ốc không bao giờ gặp nhau để đẻ', 'A few snails never meet to breed'), q('Vậy càng đáng lo hay càng đỡ lo?', 'Would that be more worry or less?')],
              [q('Ốc chết rồi vẫn sống lại được khi có mưa', 'Dead snails come back to life when it rains'), q('Đề nói con còn sống hay con đã chết?', 'Does it speak of live ones or dead ones?')],
              [q('Ít con, dư thức ăn thì chúng tăng rất nhanh', 'Few snails with plenty of food multiply fast'), q('Một ổ trứng ốc có thể tới vài trăm quả.', 'One clutch can hold a few hundred eggs.'), true]
            ],
            q('Phải nhặt ốc và ổ trứng hồng nhiều đợt, chắn lưới ở chỗ nước vào ruộng.', 'Snails and their pink egg clusters must be picked again and again, with a mesh where water enters.'),
            { svg: figP1, alt: q('Con ốc và cây lúa.', 'A snail and a rice plant.') }),
          mc('b12pe-p2', 'what-if',
            q('Có loài bồ câu xưa đông hàng tỉ con, chỉ làm tổ khi tụ thành bầy khổng lồ. Nếu chỉ còn vài nghìn con rồi mới thôi săn, đàn sẽ ra sao?', 'A pigeon once numbered in the billions and nested just in giant flocks. If hunting stops when a few thousand remain, what happens?'),
            [
              [q('Mau chóng đông lại như xưa vì không ai bắn nữa', 'Soon back to its old numbers, as nobody shoots'), q('Loài này cần gì mới chịu làm tổ?', 'What does this species need before it nests?')],
              [q('Đứng yên ở đúng vài nghìn con trong hàng trăm năm', 'It stays at just that number for hundreds of years'), q('Không làm tổ thì ai thay những con già chết đi?', 'With no nests, who replaces the old that die?')],
              [q('Vẫn có thể giảm mãi, vì quá thưa để sinh sản', 'It may keep falling, too thin to breed'), q('Đàn quá nhỏ cũng nguy hiểm như đàn quá đông.', 'Too few is as risky as too many.'), true],
              [q('Mỗi con đẻ gấp nghìn lần để bù lại số đã mất', 'Each lays a thousand times more to make up for it'), q('Chim mái mỗi lứa đẻ được mấy trứng?', 'How many eggs can a hen lay in one go?')]
            ],
            q('Đó là bồ câu viễn khách ở Bắc Mỹ. Con cuối cùng chết trong vườn thú năm 1914. Nhiều nhà khoa học nghĩ đàn quá thưa là một lí do.', 'This was the passenger pigeon of North America. The last one died in a zoo in 1914. Many scientists think thin flocks were one reason.'),
            { svg: figP2, alt: q('Bầy chim đông, rồi một con.', 'A crowd of birds, then one.') }),
          mc('b12pe-p3', 'explain',
            q('Trên vách đá, chim biển ấp trứng san sát mà tổ nào cũng cách tổ bên một khoảng gần như bằng nhau. Vì sao?', 'On a cliff seabirds nest side by side, yet each nest is almost the same distance from the next. Why?'),
            [
              [q('Vì chim đo khoảng cách bằng bước chân trước khi xây', 'The birds pace out the distance before they build'), q('Con đến sau xây chỗ trống nào? Ai ngăn nó lại gần?', 'Where does a latecomer build? Who keeps it off?')],
              [q('Vì mỗi con giữ chỗ, mổ con nào lấn vào tầm mỏ mình', 'Each holds its place and pecks whoever comes in reach'), q('Khoảng cách chính là hai cái cổ vươn ra.', 'The gap is just two outstretched necks.'), true],
              [q('Vì gió biển thổi các tổ dạt ra cho đều nhau dần', 'Sea wind slowly pushes the nests evenly apart'), q('Gió thổi thì tổ dạt về một phía hay cách đều?', 'Would wind drive them one way, or space them out?')],
              [q('Vì đá trên vách nứt ra thành những ô bằng nhau sẵn', 'Cliff rock is already split into equal squares'), q('Trên bãi cát phẳng chúng có làm tổ đều vậy không?', 'Are nests as even on a flat sandy beach?')]
            ],
            q('Khi con nào cũng tranh chỗ, cả đàn tự xếp thành hàng lối mà chẳng cần ai chỉ huy.', 'When all compete for space, the colony lines itself up with nobody in charge.'),
            { svg: figP3, alt: q('Các tổ trứng cách đều.', 'Nests at equal gaps.') }),
          {
            id: 'b12pe-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đầu năm đàn nai có 480 con. Trong năm sinh 150, chết 90, từ rừng bên sang 30, bỏ đi 45. Cuối năm có bao nhiêu con?', 'A herd of deer starts the year with 480. In the year 150 are born, 90 die, 30 come from the next forest and 45 leave. How many at the end?'),
            figure: { svg: figP4, alt: q('Mũi tên vào và ra.', 'Arrows in and out.') },
            answer: 525, tolerance: 0, unit: q('con', 'deer'),
            commonErrors: [
              { value: 540, feedback: q('Con mới tính sinh và chết. Còn ai đến, ai đi?', 'You counted births and deaths. Who came and who left?') },
              { value: 615, feedback: q('Con quên một nhóm làm đàn vắng đi.', 'You left out one group that makes the herd smaller.') }
            ],
            wrongFeedback: q('Nhóm nào làm đàn đông lên?', 'Which groups make the herd bigger?'),
            hint: q('Cộng hai nhóm vào, trừ hai nhóm ra.', 'Add the two groups in, take away the two out.'),
            explain: q('480 + 150 + 30 = 660. 660 − 90 − 45 = 525. Bốn con số ấy đủ để biết một đàn lớn lên hay nhỏ đi.', '480 + 150 + 30 = 660. 660 − 90 − 45 = 525. Those four numbers tell whether any herd grows or shrinks.')
          },
          {
            id: 'b12pe-p5', type: 'order', kind: 'predict',
            prompt: q('Thả vài con cá vào hồ lớn chưa có cá. Mỗi ngày hồ có chừng ấy thức ăn. Xếp chuyện xảy ra với đàn cá.', 'A few fish are put in a big lake with none. The lake makes the same food each day. Put in order what happens to them.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ít con, mỗi năm chỉ thêm chút ít', 'Few fish, so few are added yearly') },
              { text: q('Nhiều con đẻ, đàn tăng vọt', 'Many breed and numbers shoot up') },
              { text: q('Bắt đầu chật, tăng chậm dần', 'It gets crowded and growth slows') },
              { text: q('Số con lên xuống quanh một mức', 'Numbers wobble round one level') }
            ],
            wrongFeedback: q('Lúc mới thả có bao nhiêu con đẻ được?', 'How many can breed at the start?'),
            hint: q('Chậm, vọt, chậm dần, quanh một mức.', 'Slow, fast, slowing, level.'),
            explain: q('Nối bốn chặng lại thì được đường cong hình chữ S.', 'Join the four stages and you get an S-shaped curve.')
          },
          mc('b12pe-p6', 'compute',
            q('Bèo tây cứ 3 tuần lại phủ rộng gấp đôi. Hôm nay bèo phủ 5 m² của ao 320 m². Bao nhiêu tuần nữa thì kín ao?', 'Water hyacinth doubles its cover every 3 weeks. Today it covers 5 m² of a 320 m² pond. In how many weeks is the pond full?'),
            [
              [q('18', '18'), q('5 → 10 → 20 → 40 → 80 → 160 → 320: sáu lần gấp đôi.', '5 → 10 → 20 → 40 → 80 → 160 → 320: six doublings.'), true],
              [q('6', '6'), q('Đó là số lần gấp đôi. Mỗi lần mất mấy tuần?', 'That is the doublings. How long is each?')],
              [q('192', '192'), q('Bèo thêm mỗi lần bằng nhau, hay lần sau thêm nhiều hơn?', 'Is the same amount added each time, or more and more?')],
              [q('64', '64'), q('Đó là gấp bao nhiêu lần, chưa phải thời gian.', 'That is how many times bigger, not the time.')]
            ],
            q('Ba tuần cuối bèo mới phủ nốt nửa ao. Thấy nửa ao thì đã rất trễ, nên vớt sớm khi còn ít.', 'The last half of the pond fills in the final three weeks. Half full is already very late, so clear it early.'),
            { svg: figP6, alt: q('Ao có vài đám bèo.', 'A pond with a little hyacinth.') })
        ]
      },
      apply: {
        intro: q('Bếp nhà bà nhiều gián, quán cơm hai mươi ghế, và thỏ trên đảo.', 'Grandma’s cockroaches, a lunch place with twenty seats, and rabbits on an island.'),
        questions: [
          mc('b12pe-a1', 'real-world',
            q('Tuần nào bà cũng bẫy được cả chục con gián mà bếp vẫn đông gián như cũ. Nên làm gì trước?', 'Each week Grandma traps a dozen cockroaches, yet the kitchen has as many as before. What should she do first?'),
            [
              [q('Đậy kín thức ăn, đổ rác mỗi tối, bịt các khe hở', 'Seal food, empty the bin nightly, block the cracks'), q('Bớt ăn, bớt chỗ trốn thì bếp nuôi được ít gián hơn.', 'Less food and shelter, and the kitchen feeds fewer.'), true],
              [q('Xịt thuốc thật nhiều lên bát đĩa và mặt bàn ăn', 'Spray plenty of poison on the dishes and the table'), q('Thuốc ở bát đĩa thì ai ăn vào?', 'Who swallows poison left on dishes?')],
              [q('Đặt thêm một cái bẫy nữa rồi cứ để thức ăn ở đó', 'Add one more trap and leave the food lying about'), q('Con còn lại có đủ thức ăn để đẻ bù không?', 'Have the rest enough food to breed back?')],
              [q('Kệ chúng, đông quá thì chúng tự bỏ nhà đi hết', 'Leave them; too crowded, they will all move out'), q('Có thức ăn mỗi ngày thì chúng đi đâu làm gì?', 'With daily food, why would they go?')]
            ],
            q('Gián mang mầm bệnh vào thức ăn. Dùng thuốc diệt gián phải nhờ người lớn, để xa trẻ nhỏ và đồ ăn.', 'Cockroaches carry germs onto food. Leave roach poison to adults, away from small children and food.'),
            { svg: figA1, alt: q('Một con gián, rồi hai con.', 'One cockroach, then two.') }),
          mc('b12pe-a2', 'connect',
            q('Quán cơm trưa có hai mươi ghế. Khi đã kín, người mới phải đợi người cũ đứng lên, nên trong quán luôn chừng ấy khách. Giống ý nào trong bài?', 'A lunch place has twenty seats. Once full, newcomers wait for others to leave, so it always holds about that many. Which idea here is like that?'),
            [
              [q('Bầy trâu đứng quây lại chống thú dữ', 'Buffalo close ranks against hunters'), q('Khách có đang chống lại ai không?', 'Are the customers defending against anyone?')],
              [q('Lưới thưa để lọt con còn nhỏ', 'A wide mesh lets small ones through'), q('Ở đây có ai bị lọc theo to nhỏ không?', 'Is anyone sorted by size here?')],
              [q('Đàn mới thả tăng vọt lên', 'A newly released group shoots up'), q('Khách trong quán có đang tăng vọt không?', 'Is the number inside shooting up?')],
              [q('Số con dừng quanh sức chứa', 'Numbers settle at what a place can hold'), q('Chỗ có hạn thì số đông tự dừng.', 'Limited room stops the crowd by itself.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: số ghế cố định, còn sức chứa của rừng thay đổi theo mưa nắng và có thể bị chính đàn thú phá hỏng.', 'The picture breaks at one point: seats are fixed, but what a forest can hold shifts with the weather, and the herd itself can ruin it.'),
            { svg: figA2, alt: q('Ghế kín và một người chờ.', 'Full chairs and one person waiting.') }),
          {
            id: 'b12pe-a3', type: 'open', kind: 'explain',
            prompt: q('Một chú định thả vài con thỏ ra hòn đảo nhỏ: “Chúng đẻ nhanh, sau này khỏi lo thiếu thịt.” Con nói gì với chú?', 'A man plans to release some rabbits on a small island: “They breed fast; we will never lack meat.” What do you tell him?'),
            figure: { svg: figA3, alt: q('Con thỏ trên đảo và cây cỏ.', 'A rabbit on an island and plants.') },
            points: [
              q('Không có thú ăn thịt, thỏ tăng rất nhanh.', 'With no hunters, rabbits multiply very fast.'),
              q('Ăn hết cỏ, đất trôi, rồi thỏ cũng chết đói.', 'They strip the grass, soil washes off, then they starve.'),
              q('Cây và chim trên đảo mất chỗ sống.', 'The island’s plants and birds lose their home.')
            ],
            model: q('Con nói đảo nhỏ không có con gì ăn thỏ, nên mấy con đầu sẽ thành hàng nghìn rất nhanh. Chúng ăn trụi cỏ, mưa xuống là đất trôi. Hết cỏ thì thỏ chết đói gần hết, còn chim và cây của đảo cũng mất theo. Muốn có thịt thì nuôi trong chuồng, đừng thả ra đảo.', 'I would say nothing on a small island eats rabbits, so a few become thousands very soon. They strip the grass and rain carries off the soil. Then most starve, and the island’s birds and plants are lost too. For meat, keep them in a hutch, not loose on the island.'),
            explain: q('Ở Úc, vài chục con thỏ thả ra năm 1859 đã sinh sôi thành hàng trăm triệu con, phá đồng cỏ khắp nơi.', 'In Australia, a couple of dozen rabbits released in 1859 grew to hundreds of millions and ruined grassland all over.')
          }
        ],
        mission: q('Hỏi ông bà, bố mẹ và con có mấy anh chị em. Vẽ ba hàng chấm. Số con trong nhà mình đang tăng hay giảm qua ba đời?', 'Ask how many brothers and sisters your grandparents, parents and you have. Draw three rows of dots. Is family size rising or falling over three generations?')
      },
      review: {
        cards: [
          { id: 'b12pe-r1', front: q('Quần thể là gì?', 'What is a population?'), back: q('Các con cùng loài, cùng nơi, cùng lúc, sinh con được với nhau.', 'One species in one place and time, able to breed together.') },
          { id: 'b12pe-r2', front: q('Bốn thứ làm đổi số con?', 'Which four things change numbers?'), back: q('Sinh, chết, đến, đi.', 'Births, deaths, arrivals, leavers.') },
          { id: 'b12pe-r3', front: q('Có mấy kiểu phân bố?', 'How many kinds of spacing?'), back: q('Ba: theo nhóm, đều, ngẫu nhiên.', 'Three: clumped, even, random.') },
          { id: 'b12pe-r4', front: q('Sức chứa là gì?', 'What is carrying capacity?'), back: q('Số con nhiều nhất mà nơi ở nuôi được lâu dài.', 'The most a place can keep feeding for long.') },
          { id: 'b12pe-r5', front: q('Đường cong J và S khác gì?', 'How do J and S curves differ?'), back: q('J tăng mãi, S chậm lại rồi dừng.', 'J keeps rising; S slows and levels off.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
