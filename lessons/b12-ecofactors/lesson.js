/* Lesson: b12-ecofactors — Môi trường và các nhân tố sinh thái (Sinh học 12, Bài 23). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-ecofactors/range-lab'].model, D = M.draw;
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
  function hen(x, y, k) { return path('M' + (x - 4 * k) + ',' + (y + 20 * k) + ' V' + (y + 36 * k) + ' M' + (x + 8 * k) + ',' + (y + 20 * k) + ' V' + (y + 36 * k), '#f59e0b', 4 * k) + path('M' + (x - 24 * k) + ',' + (y + 2 * k) + ' Q' + (x - 46 * k) + ',' + (y - 6 * k) + ' ' + (x - 40 * k) + ',' + (y - 30 * k) + ' M' + (x - 24 * k) + ',' + (y + 4 * k) + ' Q' + (x - 38 * k) + ',' + (y - 2 * k) + ' ' + (x - 28 * k) + ',' + (y - 26 * k), '#166534', 7 * k) + tri('M' + (x - 28 * k) + ',' + (y - 4 * k) + ' Q' + (x - 4 * k) + ',' + y + ' ' + (x + 8 * k) + ',' + (y - 26 * k) + ' H' + (x + 24 * k) + ' Q' + (x + 30 * k) + ',' + (y + 20 * k) + ' ' + (x + 2 * k) + ',' + (y + 22 * k) + ' Q' + (x - 22 * k) + ',' + (y + 20 * k) + ' ' + (x - 28 * k) + ',' + (y - 4 * k) + ' Z', '#d97706') + tri('M' + (x + 8 * k) + ',' + (y - 38 * k) + ' L' + (x + 8 * k) + ',' + (y - 50 * k) + ' L' + (x + 14 * k) + ',' + (y - 43 * k) + ' L' + (x + 19 * k) + ',' + (y - 51 * k) + ' L' + (x + 24 * k) + ',' + (y - 38 * k) + ' Z', '#dc2626') + dot(x + 16 * k, y - 32 * k, 10 * k, '#d97706') + tri('M' + (x + 25 * k) + ',' + (y - 36 * k) + ' L' + (x + 38 * k) + ',' + (y - 31 * k) + ' L' + (x + 25 * k) + ',' + (y - 27 * k) + ' Z', '#facc15') + '<circle cx="' + (x + 18 * k) + '" cy="' + (y - 34 * k) + '" r="2.2" fill="' + INK + '"/>'; }
  function fox(x, y, k, e, c) { return tri('M' + (x - 16 * k) + ',' + (y - 6 * k) + ' L' + (x - 16 * k - e * 6 * k) + ',' + (y - 10 * k - 26 * e * k) + ' L' + (x - 2 * k) + ',' + (y - 14 * k) + ' Z', c) + tri('M' + (x + 16 * k) + ',' + (y - 6 * k) + ' L' + (x + 16 * k + e * 6 * k) + ',' + (y - 10 * k - 26 * e * k) + ' L' + (x + 2 * k) + ',' + (y - 14 * k) + ' Z', c) + tri('M' + (x - 21 * k) + ',' + (y - 6 * k) + ' Q' + x + ',' + (y - 22 * k) + ' ' + (x + 21 * k) + ',' + (y - 6 * k) + ' L' + x + ',' + (y + 24 * k) + ' Z', c) + [[-8, 0], [8, 0], [0, 19]].map(function (p) { return '<circle cx="' + (x + p[0] * k) + '" cy="' + (y + p[1] * k) + '" r="' + 2.8 * k + '" fill="' + INK + '"/>'; }).join(''); }
  function band(x, y, w, h) { return [[0, 0.16, SL], [0.16, 0.16, YE], [0.32, 0.36, '#86efac'], [0.68, 0.16, YE], [0.84, 0.16, SL]].map(function (p) { return '<rect x="' + (x + p[0] * w) + '" y="' + y + '" width="' + p[1] * w + '" height="' + h + '" fill="' + p[2] + '" stroke="' + INK + '" stroke-width="2.5"/>'; }).join(''); }
  function clock(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M' + x + ',' + (y - r * 0.62) + ' V' + y + ' H' + (x + r * 0.45), INK, 4); }
  function sprout(x, k, c) { return path('M' + x + ',104 V' + (104 - 44 * k) + ' M' + x + ',' + (104 - 22 * k) + ' Q' + (x - 14 * k) + ',' + (104 - 24 * k) + ' ' + (x - 18 * k) + ',' + (104 - 40 * k) + ' M' + x + ',' + (104 - 30 * k) + ' Q' + (x + 14 * k) + ',' + (104 - 32 * k) + ' ' + (x + 18 * k) + ',' + (104 - 48 * k), c || GN, 5); }
  function coral(x, c) { return path('M' + x + ',104 V66 M' + x + ',84 Q' + (x - 20) + ',80 ' + (x - 20) + ',54 M' + x + ',78 Q' + (x + 20) + ',74 ' + (x + 20) + ',48 M' + x + ',66 V40', c, 9); }
  function moon2(x, y) { return '<path d="M' + (x + 6) + ',' + (y - 16) + ' Q' + (x - 18) + ',' + (y - 8) + ' ' + (x - 10) + ',' + (y + 8) + ' Q' + (x - 2) + ',' + (y + 20) + ' ' + (x + 14) + ',' + (y + 10) + ' Q' + (x - 4) + ',' + (y + 4) + ' ' + (x + 6) + ',' + (y - 16) + ' Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>'; }
  function barrel(x, w) { return [0, 1, 2, 3].map(function (i) { return '<rect x="' + (x + i * 15) + '" y="' + (i === 2 ? 66 : 30) + '" width="15" height="' + (i === 2 ? 38 : 74) + '" fill="#d6a55c" stroke="' + INK + '" stroke-width="2.5"/>'; }).join('') + '<rect x="' + x + '" y="' + w + '" width="60" height="6" fill="#38bdf8"/>'; }

  var figHook = card('<rect x="38" y="16" width="112" height="92" rx="8" fill="#475569" stroke="' + INK + '" stroke-width="4"/>' + hen(94, 66, 0.85) + sep(172) + clock(214, 62, 24) + sep(256) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figKinds = card(sun(66, 46) + drop(66, 92) + go(98, 62, 124, 62, INK) + bush(152, 52) + go(210, 62, 182, 62, INK) + '<ellipse cx="240" cy="62" rx="20" ry="13" fill="#a78bfa" stroke="' + INK + '" stroke-width="3"/>' + dot(263, 58, 7, '#a78bfa') + sep(286) + man(322), 126);
  var figBand = card(band(40, 40, 230, 30) + path('M95,100 V86 M215,100 V86', '#ca8a04', 6) + sprout(155, 0.6, GN) + path('M150,20 L155,30 L160,20', RD, 5) + sep(290) + thermo(322, 40), 126);
  var figLimit = card(barrel(56, 66) + sep(138) + sun(176, 44) + tick(176, 92) + sep(214) + drop(240, 44) + no(240, 92) + sep(266) + sprout(304, 0.5, '#ca8a04'), 126);

  /* learning part 2 */
  var figFox = card(fox(76, 70, 1, 1.5, '#fcd34d') + sun(150, 40) + sep(192) + fox(246, 66, 1, 0.35, '#fff') + path('M316,34 V74 M299,44 L333,64 M333,44 L299,64', '#38bdf8', 5), 126);
  var figClock = card(sun(62, 62) + go(98, 62, 126, 62, INK) + clock(158, 62, 24) + go(190, 62, 216, 62, INK) + '<circle cx="246" cy="62" r="18" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + path('M236,60 H242 M250,60 H256', INK, 3) + sep(282) + moon2(320, 62), 126);
  var figBack = card(tile(40, 40, 60, 58, '#fde68a') + path('M52,98 V104 H88 V98', INK, 3) + go(108, 62, 134, 62, INK) + bush(162, 40) + bush(190, 62) + bush(162, 78) + sep(220) + drop(250, 48) + dots([[246, 92], [264, 92]], '#92400e') + sep(286) + tick(322, 62), 126);

  /* where you meet it */
  var figFarm = card(thermo(60, 40) + sep(92) + sprout(122, 0.9) + path('M150,34 V54 M141,39 L159,49 M159,39 L141,49', '#38bdf8', 4) + sep(178) + thermo(208, 80) + sep(240) + sprout(272, 1.1) + sun(330, 40), 126);
  var figCoral = card(coral(76, '#fb7185') + sep(122) + thermo(152, 76) + go(178, 62, 206, 62, INK) + coral(250, '#cbd5e1') + sep(294) + minnow(326, 62, 0.8, OR), 126);

  /* questions */
  var figC1 = card(minnow(70, 40, 1.1, '#a16207') + tick(116, 40) + minnow(70, 88, 1.1, '#fda4af') + no(116, 88) + sep(148) + thermo(182, 78) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(fox(84, 72, 0.95, 1.5, '#d6d3d1') + fox(190, 66, 0.95, 0.35, '#d6d3d1') + sep(240) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(path('M76,104 V32 M76,76 H52 V52 M76,66 H100 V44', GN, 14) + sep(130) + drop(158, 40) + drop(188, 62) + drop(158, 90) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(path('M76,104 V60 M76,70 L52,40 M76,64 L102,36', '#92400e', 7) + dots([[52, 36], [102, 32], [76, 50]], '#f9a8d4') + sep(134) + thermo(168, 78) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M42,66 L122,56 Q138,58 124,68 L98,72 L78,96 L70,94 L80,74 L54,76 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(158) + clock(196, 62, 24) + sep(238) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(dots([[56, 52], [72, 66], [58, 80], [88, 50], [90, 80]], '#fef9c3') + go(112, 62, 138, 62, INK) + '<ellipse cx="176" cy="66" rx="26" ry="10" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>' + dot(204, 64, 8, '#4ade80') + sep(232) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<rect x="60" y="18" width="110" height="30" fill="#bae6fd"/><rect x="60" y="48" width="110" height="28" fill="#38bdf8"/><rect x="60" y="76" width="110" height="28" fill="#0369a1"/>' + path('M196,20 V102 M184,88 L196,102 L208,88', INK, 5) + sep(232) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(moon2(62, 58) + sep(92) + tile(114, 28, 40, 70, '#bae6fd') + path('M126,46 H142 M126,60 H142', INK, 3) + sep(174) + clock(210, 62, 22) + sep(246) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(barrel(76, 66) + drop(168, 50) + sep(206) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(tile(40, 34, 120, 66, '#e0f2fe') + minnow(76, 56, 0.9, OR) + minnow(126, 76, 0.8, BL) + sep(184) + thermo(214, 60) + sep(246) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(band(40, 47, 130, 30) + sep(192) + barrel(212, 66).replace(/#d6a55c/g, '#fdba74') + sep(292) + clock(326, 62, 20), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-ecofactors',
    version: 1,
    minutes: 45,
    summary: q('Sinh vật chịu ảnh hưởng của nắng, nước, nhiệt độ, sinh vật khác và con người. Mỗi loài chỉ sống tốt trong một khoảng riêng, và biết chỉnh mình theo ngày đêm.', 'Living things feel sun, water, temperature, other living things and people. Each species does well just within its own range, and keeps time with day and night.'),
    terms: [q('nhân tố sinh thái', 'ecological factor'), q('giới hạn sinh thái', 'ecological tolerance'), q('nhân tố giới hạn', 'limiting factor'), q('nhịp sinh học', 'biological rhythm')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 23: Môi trường và các nhân tố sinh thái', 'Grade 12 biology: ecological factors (Vietnamese)'), url: 'https://www.youtube.com/watch?v=X_pHc782peM' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-12-27', title: q('Nhân tố vô sinh và hữu sinh (tiếng Anh)', 'Abiotic & Biotic Factors'), url: 'https://www.youtube.com/watch?v=KtsWPiG_0HM' }
    ],
    steps: {
      hook: {
        scenario: q('Người ta nuôi gà trống trong phòng kín, đèn mờ suốt ngày đêm, không nghe thấy gì bên ngoài. Vậy mà nhiều ngày liền, chúng vẫn gáy gần đúng giờ trước rạng sáng.', 'Cocks were kept in a sealed room with dim light day and night and no outside sound. Yet for many days they still crowed at about the right time before dawn.'),
        prompt: q('Sao chúng biết sắp sáng?', 'How do they know dawn is near?'),
        figure: { svg: figHook, alt: q('Gà trống trong phòng tối và đồng hồ.', 'A cock in a dark room and a clock.') },
        options: [
          { text: q('Vì trong cơ thể có đồng hồ riêng', 'There is a clock inside the body') },
          { text: q('Vì chúng đếm từng giây một', 'They count every second') },
          { text: q('Vì chúng ngửi thấy mặt trời', 'They can smell the sun') }
        ],
        answer: 2,
        reveal: q('Trong tế bào có những gene bật rồi tắt theo vòng gần 24 giờ, như một chiếc đồng hồ. Bình thường, ánh sáng ban mai chỉnh nó lại mỗi ngày. Trong phòng kín không ai chỉnh, nên giờ gáy lệch dần từng chút. Cây cối và con người cũng có đồng hồ như vậy.', 'Cells have genes that switch on and off in a cycle of nearly 24 hours, like a clock. Normally morning light resets it daily. In a sealed room nothing resets it, so the crowing slowly drifts. Plants and people have such clocks too.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-ecofactors/range-lab',
        tasks: [
          { id: 'b12ec-t1', auto: true, text: q('Mở Nhân tố nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which factor. Get 4 cases right on the first guess.') },
          { id: 'b12ec-t2', auto: true, text: q('Mở Nóng lạnh. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hot and cold. Get 4 cases right on the first guess.') },
          { id: 'b12ec-t3', auto: false, text: q('Trồng ba cốc đậu xanh: một cốc tưới đủ, một cốc không tưới, một cốc ngập nước. Sau bảy ngày so chiều cao và rễ. Làm xong thì đánh dấu.', 'Grow three cups of mung beans: one watered well, one dry, one flooded. After seven days compare height and roots. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cái gì tác động lên sinh vật', 'What acts on living things'), items: [
              { svg: figKinds, alt: q('Nắng, nước, con sâu và người cùng tác động lên cây.', 'Sun, water, an insect and a person all act on a plant.'), text: q('**Nhân tố sinh thái** gồm nhóm **vô sinh** như nắng, nước và nhóm **hữu sinh**, trong đó có con người.', '**Ecological factors** are **non-living**, like sun and water, or **living**, people included.') },
              { svg: figBand, alt: q('Dải màu: xám, vàng, xanh, vàng, xám.', 'A strip: grey, yellow, green, yellow, grey.'), text: q('**Giới hạn sinh thái**: giữa là khoảng **thuận lợi**, hai bên là khoảng **chống chịu**, ra ngoài thì chết.', '**Tolerance**: a **best** band in the middle, **stress** on both sides, and death beyond.') },
              { svg: figLimit, alt: q('Đủ nắng mà thiếu nước, cây còi.', 'Enough sun but little water: a stunted plant.'), text: q('**Nhân tố giới hạn**: yếu tố đang **thiếu hoặc thừa nhất** quyết định cây lớn tới đâu.', '**Limiting factor**: whatever is **most lacking or excessive** sets how far a plant can grow.') }
          ] },
          { type: 'check', question: mc('b12ec-c1', 'explain',
            q('Cùng một ao nước 32 °C, cá rô đồng bơi khoẻ, còn cá hồi thì ngắc ngoải. Vì sao?', 'In one pond at 32 °C, climbing perch swim happily while trout gasp. Why?'),
            [
              [q('Vì cá hồi nhớ nhà nên không chịu bơi trong ao lạ', 'The trout is homesick and will not swim in a strange pond'), q('Đưa về nước lạnh thì nó khoẻ lại vì nhớ hay vì mát?', 'In cold water does it recover from memory or coolness?')],
              [q('Vì mỗi loài chịu được một khoảng nóng lạnh riêng', 'Each species can stand its own range of hot and cold'), q('Nước ấm còn giữ được ít oxygen, cá hồi lại cần nhiều.', 'Warm water also holds less oxygen, and trout need plenty.'), true],
              [q('Vì cá rô đồng đã lấy hết nước trong ao của cá hồi', 'The perch took all the water in the pond from the trout'), q('Hai con đang ở chung hay ở riêng?', 'Are they in one pond or two?')],
              [q('Vì nước nóng làm vảy cá hồi rụng ra và nặng thêm', 'Warm water makes trout scales drop off and grow heavy'), q('Rụng vảy thì nặng lên hay nhẹ đi?', 'Would losing scales add weight?')]
            ],
            q('Vì vậy trại cá hồi ở nước ta đặt trên núi cao như Sa Pa, nơi nước suối mát quanh năm.', 'That is why trout farms in Viet Nam sit high in the hills, as in Sa Pa, where streams stay cool all year.'),
            { svg: figC1, alt: q('Hai loài cá trong nước ấm.', 'Two kinds of fish in warm water.') }) },
          { type: 'chain', title: q('Sinh vật đáp lại', 'Living things answer back'), items: [
              { svg: figFox, alt: q('Một con cáo dưới nắng, một con giữa tuyết.', 'One fox in the sun, one in snow.'), text: q('Qua nhiều đời, mỗi loài có **đặc điểm thích nghi** với chỗ ở: hình dáng, bộ lông, cách sống.', 'Over generations each species gains **adaptations** to its home: shape, coat, way of life.') },
              { svg: figClock, alt: q('Nắng chỉnh đồng hồ trong người, tối thì ngủ.', 'Sun sets the inner clock; at dark we sleep.'), text: q('**Nhịp sinh học**: hoạt động lặp lại theo **ngày đêm, mùa**, nhờ đồng hồ trong cơ thể và ánh sáng.', '**Biological rhythm**: activity repeats by **day and season**, thanks to an inner clock and light.') },
              { svg: figBack, alt: q('Đất trống, cây mọc lên, đất ẩm hơn.', 'Bare soil, trees grow, the soil is moister.'), text: q('Sinh vật cũng **làm đổi** chỗ ở: rừng giữ nước, **giun** làm đất tơi, rễ giữ đất.', 'Living things also **change** their home: forests hold water, **worms** loosen soil, roots bind it.') }
          ] },
          { type: 'check', question: mc('b12ec-c2', 'predict',
            q('Hai con cáo: một con tai rất to, một con tai bé xíu. Một con sống ở sa mạc, một con ở Bắc Cực. Con nào ở sa mạc?', 'Two foxes: one has huge ears, the other tiny ones. One lives in a desert, one in the Arctic. Which is the desert fox?'),
            [
              [q('Con tai bé, để cát đỡ lọt vào', 'The small-eared, to keep sand out'), q('Ở Bắc Cực tai to thì mất cái gì?', 'In the Arctic, what would big ears lose?')],
              [q('Con nào cũng được, tai chỉ để nghe', 'Either one; ears are just for hearing'), q('Tai mỏng có nhiều mạch máu. Máu mang theo gì?', 'Thin ears are full of blood vessels. What does blood carry?')],
              [q('Con tai to, vì tai toả bớt nhiệt', 'The big-eared, as ears let heat out'), q('Máu chảy qua vành tai mỏng thì nguội bớt.', 'Blood cools as it flows through thin ears.'), true],
              [q('Con tai to, để che nắng cho mắt', 'The big-eared, to shade its eyes'), q('Cáo sa mạc đi săn ban ngày hay ban đêm?', 'Do desert foxes hunt by day or by night?')]
            ],
            q('Voi châu Phi sống ở vùng nóng hơn cũng có tai to hơn voi châu Á. Con vật xứ lạnh thường có tai, đuôi, chân ngắn.', 'African elephants, living in hotter places, also have bigger ears than Asian ones. Cold-land animals often have short ears, tails and legs.'),
            { svg: figC2, alt: q('Cáo tai to và cáo tai bé.', 'A big-eared fox and a small-eared fox.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figFarm, alt: q('Trời mát trồng cây này, trời nóng trồng cây kia.', 'One crop for cool days, another for hot.'), text: q('Nhà nông chọn **đúng mùa**: su hào, bắp cải ưa mát; rau muống, mướp ưa **nóng**.', 'Farmers pick the **right season**: kohlrabi and cabbage like it cool; water spinach and gourds like **heat**.') },
              { svg: figCoral, alt: q('San hô hồng, nước nóng lên, san hô trắng.', 'Pink coral, warmer water, white coral.'), text: q('Nước biển nóng hơn thường lệ **một, hai độ** trong vài tuần thì **san hô** bạc trắng, dễ chết.', 'Sea water **one or two degrees** warmer for weeks turns **coral** white and may kill it.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài xét từng nhân tố một cho dễ. Ngoài đời chúng tác động cùng lúc, và cây con thường yếu hơn cây lớn.', 'We looked at one factor at a time. In life they act together, and young plants are usually more fragile.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Dải màu, thùng gỗ, đồng hồ.', 'A colour strip, a tub, a clock.') },
        keyPoints: [
          { svg: figBand, alt: q('Có hai đầu.', 'Two ends.'), text: q('Quá ít hay quá nhiều đều có hại.', 'Too little and too much both harm.') },
          { svg: figLimit, alt: q('Thiếu gì?', 'What is short?'), text: q('Yếu tố thiếu nhất kìm hãm cả cây.', 'The scarcest factor holds back the plant.') },
          { svg: figClock, alt: q('Theo nắng.', 'By the sun.'), text: q('Nhịp sinh học được ánh sáng chỉnh mỗi ngày.', 'Light resets the body clock daily.') }
        ],
        links: [
          { lesson: 'b12-darwin', note: q('Chọn lọc tự nhiên làm sinh vật hợp với nơi sống.', 'Natural selection fits living things to their place.') },
          { lesson: 'b12-environment', note: q('Môi trường còn quyết định gene thể hiện tới đâu.', 'Surroundings also decide how far genes show.') }
        ]
      },
      practice: {
        questions: [
          mc('b12ec-p1', 'find-error',
            q('Một bạn viết: “Xương rồng thiếu nước còn sống được, vậy tưới thật nhiều nó càng khoẻ.” Bạn nhầm ở đâu?', 'A classmate writes: “A cactus lives with little water, so the more I water it the better.” Where is the slip?'),
            [
              [q('Xương rồng không cần một giọt nước nào', 'A cactus never needs a drop of water'), q('Vậy thân nó mọng là chứa gì?', 'Then what fills its fat stem?')],
              [q('Tưới nhiều làm gai mọc vào bên trong', 'Extra water makes the spines grow inward'), q('Gai mọc theo nước hay theo gene?', 'Do spines follow water or genes?')],
              [q('Xương rồng chỉ uống nước vào ban đêm', 'A cactus drinks just at night'), q('Tưới đẫm vào ban đêm thì rễ có thở được không?', 'Soaked at night, can roots breathe?')],
              [q('Thừa nước cũng là vượt quá giới hạn', 'Too much water is also past the limit'), q('Đất sũng thì rễ thiếu oxygen rồi thối.', 'In soggy soil roots lack oxygen and rot.'), true]
            ],
            q('Hầu hết cây trong chậu chết vì bị tưới quá tay chứ không phải vì khát.', 'Most potted plants die from too much water, not from thirst.'),
            { svg: figP1, alt: q('Cây xương rồng và nhiều giọt nước.', 'A cactus and many drops.') }),
          mc('b12ec-p2', 'what-if',
            q('Cây đào cần một mùa đông đủ lạnh thì nụ mới bung đều. Nếu mùa đông ngày một ấm lên, vườn đào sẽ ra sao?', 'A peach tree needs a cold enough winter for its buds to open together. If winters keep warming, what of the peach orchard?'),
            [
              [q('Hoa nở nhiều gấp đôi vì đỡ rét', 'Twice the blossom, as it is less cold'), q('Đề nói nụ cần lạnh hay cần ấm?', 'Do the buds need cold or warmth?')],
              [q('Không đổi gì, cây đâu biết lạnh', 'No change; trees cannot feel cold'), q('Vậy sao đào nở đúng dịp cuối đông?', 'Then why does it bloom at winter’s end?')],
              [q('Hoa ít hơn và nở lác đác, lệch mùa', 'Fewer flowers, scattered and off season'), q('Thiếu lạnh thì nụ không được báo là đông đã qua.', 'Without cold, buds get no sign that winter has passed.'), true],
              [q('Cây đào hoá thành cây xoài', 'The peach becomes a mango tree'), q('Cây có đổi loài vì thời tiết không?', 'Does weather change a tree’s species?')]
            ],
            q('Người trồng đào phải theo dõi số giờ lạnh mỗi năm, có khi phải tuốt lá để thúc hoa.', 'Growers count the cold hours each year and sometimes strip the leaves to bring on the flowers.'),
            { svg: figP2, alt: q('Cành đào và nhiệt kế.', 'A peach branch and a thermometer.') }),
          mc('b12ec-p3', 'explain',
            q('Bay từ Việt Nam sang Mỹ, mấy hôm đầu người ta gật gù giữa trưa mà nửa đêm lại tỉnh như sáo. Vì sao?', 'After flying from Viet Nam to America, people nod off at noon and lie wide awake at midnight for days. Why?'),
            [
              [q('Vì thức ăn trên máy bay làm người ta mất ngủ cả tuần', 'Food on the plane keeps people awake for a whole week'), q('Người không ăn gì trên máy bay có bị không?', 'Do people who eat nothing on board get it?')],
              [q('Vì đồng hồ trong người vẫn chạy theo giờ của nơi cũ', 'The clock inside the body still runs on the old time'), q('Ánh sáng ban ngày chỉnh nó lại mỗi hôm một ít.', 'Daylight resets it a little each day.'), true],
              [q('Vì ở Mỹ ban đêm sáng trưng như ban ngày ở nước ta', 'In America the night is as bright as day in Viet Nam'), q('Đêm ở Mỹ có tối không?', 'Is it dark at night in America?')],
              [q('Vì ngồi lâu quá nên hai mắt không chịu nhắm lại được', 'After sitting so long the eyes simply refuse to close'), q('Đi ô tô lâu bằng vậy có bị không?', 'Does an equally long car trip do that?')]
            ],
            q('Muốn mau quen thì ban ngày ra ngoài nắng, ban đêm để phòng tối.', 'To adjust faster, go out in daylight and keep the room dark at night.'),
            { svg: figP3, alt: q('Máy bay và đồng hồ.', 'A plane and a clock.') }),
          {
            id: 'b12ec-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trứng một loài sâu chỉ lớn khi ấm hơn 12 °C. Mỗi ngày, số độ vượt quá 12 được cộng dồn; đủ 240 thì nở. Trời giữ 28 °C. Bao nhiêu ngày thì nở?', 'The eggs of a caterpillar grow just above 12 °C. Each day the degrees above 12 are added up; at 240 they hatch. It stays 28 °C. In how many days do they hatch?'),
            figure: { svg: figP4, alt: q('Trứng rồi thành sâu.', 'Eggs, then a caterpillar.') },
            answer: 15, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 20, feedback: q('Con chia cho 12. Mỗi ngày thật ra được cộng mấy độ?', 'You divided by 12. How many degrees are really added a day?') },
              { value: 16, feedback: q('Đó là số độ cộng mỗi ngày, chưa phải số ngày.', 'That is the degrees added daily, not the days.') }
            ],
            wrongFeedback: q('Trời 28 °C thì vượt ngưỡng 12 bao nhiêu độ?', 'At 28 °C, how far above 12 is it?'),
            hint: q('Lấy 240 chia cho số độ cộng được mỗi ngày.', 'Divide 240 by the degrees added each day.'),
            explain: q('28 − 12 = 16. 240 : 16 = 15 (ngày). Người làm nông dùng cách này để đoán ngày sâu nở mà ra đồng sớm.', '28 − 12 = 16. 240 : 16 = 15 (days). Farmers use this to foresee hatching and check fields early.')
          },
          {
            id: 'b12ec-p5', type: 'order', kind: 'predict',
            prompt: q('Đưa một cây từ phòng rất lạnh sang phòng nóng dần lên mãi. Xếp những gì xảy ra với cây.', 'A plant is moved through rooms from very cold to hotter and hotter. Put what happens in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Gần như đứng yên, không lớn', 'It hardly grows at all') },
              { text: q('Lớn chậm, lá còn nhỏ', 'It grows slowly with small leaves') },
              { text: q('Lớn nhanh nhất, lá xanh mướt', 'It grows fastest, lush and green') },
              { text: q('Lá héo rũ rồi cây chết', 'Leaves wilt and the plant dies') }
            ],
            wrongFeedback: q('Cây thích nhất ở hai đầu hay ở khoảng giữa?', 'Does it do best at the ends or in the middle?'),
            hint: q('Đứng, chậm, nhanh, chết.', 'Still, slow, fast, dead.'),
            explain: q('Vẽ ra thì được một ngọn đồi: thấp ở hai đầu, cao ở khoảng thuận lợi.', 'Drawn out, it makes a hill: low at both ends, high in the best band.')
          },
          mc('b12ec-p6', 'compute',
            q('Trong hồ, cứ xuống sâu thêm 10 m thì ánh sáng chỉ còn một nửa. Mặt nước có 1 600 đơn vị. Ở độ sâu 30 m còn bao nhiêu?', 'In a lake, each extra 10 m down halves the light. The surface has 1 600 units. How much is left 30 m down?'),
            [
              [q('200', '200'), q('1 600 → 800 → 400 → 200, ba lần chia đôi.', '1 600 → 800 → 400 → 200: halved three times.'), true],
              [q('800', '800'), q('Con mới xuống được bao nhiêu mét?', 'How many metres have you gone?')],
              [q('533', '533'), q('Chia ba hay chia đôi ba lần?', 'Divide by three, or halve three times?')],
              [q('1 570', '1 570'), q('Ánh sáng giảm đi 30 đơn vị hay giảm một nửa?', 'Does it drop by 30 units or by half?')]
            ],
            q('Vì vậy rong và tảo chỉ sống được ở lớp nước trên. Xuống sâu hơn, con vật phải chờ thức ăn rơi xuống.', 'So weeds and algae live just in the upper water. Deeper down, animals wait for food to sink.'),
            { svg: figP6, alt: q('Nước càng sâu càng tối.', 'Water gets darker with depth.') })
        ]
      },
      apply: {
        intro: q('Anh “cú đêm”, chiếc thùng gỗ gãy một thanh, và bể cá ba loại.', 'A “night owl”, a tub with a short stave, and a tank of three fish.'),
        questions: [
          mc('b12ec-a1', 'real-world',
            q('Anh lớp 12 thức lướt điện thoại tới hai giờ sáng rồi vào lớp ngủ gật. Anh nói tại mình là “cú đêm”. Con khuyên anh làm gì trước?', 'A grade 12 boy scrolls his phone until two in the morning and dozes in class. He says he is just a “night owl”. What do you advise first?'),
            [
              [q('Tắt máy trước giờ ngủ, dậy đúng giờ và ra nắng buổi sáng', 'Phone off before bed, rise at a set time, get morning sun'), q('Ánh sáng ban đêm làm đồng hồ trong người chạy trễ.', 'Light at night makes the body clock run late.'), true],
              [q('Uống thật nhiều cà phê buổi tối để học cho tỉnh táo hơn', 'Drink plenty of coffee in the evening to study more alert'), q('Cà phê buổi tối làm ngủ sớm hay ngủ muộn?', 'Does evening coffee bring sleep sooner or later?')],
              [q('Bật hết đèn sáng cả đêm để mắt quen dần với việc thức', 'Keep all lights on at night so his eyes get used to it'), q('Đèn sáng báo cho cơ thể là đêm hay ngày?', 'Do bright lights tell the body it is night or day?')],
              [q('Ngủ bù cả ngày cuối tuần là xong, ngày thường cứ vậy', 'Sleep all weekend and carry on as usual on other days'), q('Cuối tuần dậy trưa thì tối chủ nhật mấy giờ mới ngủ được?', 'If he rises at noon on Sunday, when can he sleep that night?')]
            ],
            q('Tuổi thiếu niên cần ngủ khoảng 8 đến 10 tiếng. Mất ngủ kéo dài nhiều tuần thì nên nói với bố mẹ và đi khám.', 'Teenagers need about 8 to 10 hours. If poor sleep lasts for weeks, tell parents and see a doctor.'),
            { svg: figA1, alt: q('Trăng, điện thoại và đồng hồ.', 'The moon, a phone and a clock.') }),
          mc('b12ec-a2', 'connect',
            q('Chiếc thùng gỗ ghép từ nhiều thanh, một thanh bị gãy ngắn. Đổ bao nhiêu nước cũng chỉ đầy tới thanh ấy. Giống ý nào trong bài?', 'A wooden tub is made of many staves and one is broken short. However much water you pour, it fills just up to that one. Which idea here is like that?'),
            [
              [q('Tai to giúp cáo sa mạc mát hơn', 'Big ears cool the desert fox'), q('Trong chuyện này có gì đang toả nhiệt không?', 'Is anything giving off heat here?')],
              [q('Gà gáy theo đồng hồ bên trong', 'A cock crows by an inner clock'), q('Có gì lặp lại theo giờ ở đây không?', 'Does anything here repeat by the hour?')],
              [q('Con người cũng là một nhân tố', 'People are a factor too'), q('Cái gì chặn mực nước: người hay thanh ngắn?', 'What stops the water: a person or a stave?')],
              [q('Thứ thiếu nhất kìm cả cây lại', 'What is scarcest holds the plant back'), q('Thêm phân mà đất khô thì cây vẫn còi.', 'More fertiliser in dry soil still leaves it stunted.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: trong thùng các thanh không giúp nhau, còn ngoài ruộng, đủ nước lại làm cây hút phân tốt hơn.', 'The picture breaks at one point: staves do not help each other, while in a field enough water also helps roots take up food.'),
            { svg: figA2, alt: q('Thùng gỗ có thanh ngắn.', 'A tub with one short stave.') }),
          {
            id: 'b12ec-a3', type: 'open', kind: 'explain',
            prompt: q('Chủ tiệm cá cảnh nói: “Cá nào thả chung một bể cũng sống được hết.” Con muốn mua ba loại. Con hỏi lại những gì?', 'The pet shop owner says: “Any fish can live together in one tank.” You want three kinds. What do you ask?'),
            figure: { svg: figA3, alt: q('Bể cá hai loại và nhiệt kế.', 'A tank with two kinds of fish and a thermometer.') },
            points: [
              q('Mỗi loại cần nước bao nhiêu độ, chua hay ngọt?', 'What temperature and acidity does each need?'),
              q('Con nào ăn con nào, lớn bằng nào?', 'Who eats whom, and how big do they get?'),
              q('Thả vào nước mới phải làm quen từ từ.', 'Let them get used to new water slowly.')
            ],
            model: q('Con hỏi mỗi loại cần nước bao nhiêu độ, vì cá vàng thích mát còn cá nhiệt đới cần ấm. Con hỏi có con nào ăn hay rỉa vây con khác không, lớn lên to bằng nào, bể mình có đủ chỗ không. Lúc mang về, con để cả túi nổi trong bể một lúc cho nước bằng độ rồi mới thả.', 'I would ask what temperature each needs, as goldfish like it cool and tropical fish need warmth. I would ask whether one eats or nips another, how big they grow, and if my tank has room. At home I would float the bag in the tank a while so the water evens out before letting them go.'),
            explain: q('Không thích nuôi nữa cũng đừng thả cá ra sông hồ. Cá lạ có thể ăn hết cá ở đó. Hãy trả lại tiệm hay cho bạn khác.', 'If you no longer want them, never release them into rivers or lakes. Strange fish may eat the local ones. Return them to the shop or give them to a friend.')
          }
        ],
        mission: q('Ghi giờ con buồn ngủ và giờ tự tỉnh dậy trong bảy ngày. Ngày nghỉ có lệch không? Đêm nào xem máy tính trễ thì sao?', 'For seven days note when you feel sleepy and when you wake by yourself. Do days off differ? What about nights with late screens?')
      },
      review: {
        cards: [
          { id: 'b12ec-r1', front: q('Nhân tố sinh thái gồm mấy nhóm lớn?', 'What are the main groups of factors?'), back: q('Vô sinh và hữu sinh, trong đó có con người.', 'Non-living and living, people included.') },
          { id: 'b12ec-r2', front: q('Giới hạn sinh thái là gì?', 'What is ecological tolerance?'), back: q('Khoảng của một nhân tố mà loài sống được.', 'The range of a factor a species can live in.') },
          { id: 'b12ec-r3', front: q('Nhân tố giới hạn là gì?', 'What is a limiting factor?'), back: q('Yếu tố thiếu hay thừa nhất, chặn sự lớn lên.', 'The most lacking or excessive one, stopping growth.') },
          { id: 'b12ec-r4', front: q('Nhịp sinh học là gì?', 'What is a biological rhythm?'), back: q('Hoạt động lặp lại theo ngày đêm, mùa.', 'Activity repeating by day or season.') },
          { id: 'b12ec-r5', front: q('Sao cáo sa mạc tai to?', 'Why has the desert fox big ears?'), back: q('Để toả bớt nhiệt.', 'To let heat out.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
