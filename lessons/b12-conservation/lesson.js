/* Lesson: b12-conservation — Phục hồi, bảo tồn và phát triển bền vững (Sinh học 12, Bài 33). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-conservation/keep-lab'].model, D = M.draw;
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
  var BL = '#60a5fa', OR = '#fb923c', GN = '#16a34a', RD = '#dc2626', YE = '#fde68a', SL = '#cbd5e1', SO = '#78350f';
  function tri(p, c) { return '<path d="' + p + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function minnow(x, y, k, c) { return tri('M' + (x - 18 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + y + ' L' + (x + 21 * k) + ',' + (y - 8 * k) + ' V' + (y + 8 * k) + ' L' + (x + 12 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y + 14 * k) + ' ' + (x - 18 * k) + ',' + y + ' Z', c); }
  function tick(x, y) { return path('M' + (x - 12) + ',' + y + ' L' + (x - 2) + ',' + (y + 10) + ' L' + (x + 14) + ',' + (y - 10), GN, 7); }
  function no(x, y) { return path('M' + (x - 10) + ',' + (y - 10) + ' L' + (x + 10) + ',' + (y + 10) + ' M' + (x + 10) + ',' + (y - 10) + ' L' + (x - 10) + ',' + (y + 10), RD, 6); }
  function bush(x, y) { return path('M' + x + ',' + (y + 8) + ' V' + (y + 28), '#92400e', 6) + dot(x, y, 15, '#22c55e'); }
  function bird(x, y, k, c, h) {
    return path('M' + (x - 3 * k) + ',' + (y + 14 * k) + ' V' + (y + 24 * k) + ' M' + (x + 5 * k) + ',' + (y + 14 * k) + ' V' + (y + 24 * k), INK, 3) + tri('M' + (x - 30 * k) + ',' + (y - 8 * k) + ' Q' + x + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + (y - 4 * k) + ' Q' + (x + 14 * k) + ',' + (y + 15 * k) + ' ' + (x - 4 * k) + ',' + (y + 15 * k) + ' Q' + (x - 20 * k) + ',' + (y + 12 * k) + ' ' + (x - 30 * k) + ',' + (y - 8 * k) + ' Z', c) + tri('M' + (x + 18 * k) + ',' + (y - 12 * k - h * k) + ' L' + (x + 38 * k) + ',' + (y - 9 * k) + ' L' + (x + 18 * k) + ',' + (y - 12 * k + h * k) + ' Z', '#facc15') + dot(x + 12 * k, y - 12 * k, 10 * k, c) + '<circle cx="' + (x + 15 * k) + '" cy="' + (y - 14 * k) + '" r="2" fill="' + INK + '"/>';
  }
  function loop(x, y, c) { return path('M' + (x - 24) + ',' + y + ' Q' + (x - 24) + ',' + (y - 24) + ' ' + x + ',' + (y - 24) + ' Q' + (x + 24) + ',' + (y - 24) + ' ' + (x + 24) + ',' + y + ' Q' + (x + 24) + ',' + (y + 24) + ' ' + x + ',' + (y + 24) + ' Q' + (x - 14) + ',' + (y + 24) + ' ' + (x - 20) + ',' + (y + 13) + ' M' + (x - 25) + ',' + (y + 24) + ' L' + (x - 21) + ',' + (y + 11) + ' L' + (x - 8) + ',' + (y + 15), c || GN, 5); }
  function deer(x, y, k) { return path('M' + (x - 16 * k) + ',' + (y + 6 * k) + ' V' + (y + 32 * k) + ' M' + (x - 8 * k) + ',' + (y + 8 * k) + ' V' + (y + 32 * k) + ' M' + (x + 10 * k) + ',' + (y + 8 * k) + ' V' + (y + 32 * k) + ' M' + (x + 17 * k) + ',' + (y + 6 * k) + ' V' + (y + 32 * k), '#78350f', 4 * k) + path('M' + (x + 26 * k) + ',' + (y - 28 * k) + ' Q' + (x + 12 * k) + ',' + (y - 36 * k) + ' ' + (x + 16 * k) + ',' + (y - 52 * k) + ' M' + (x + 16 * k) + ',' + (y - 38 * k) + ' L' + (x + 6 * k) + ',' + (y - 42 * k) + ' M' + (x + 28 * k) + ',' + (y - 28 * k) + ' Q' + (x + 38 * k) + ',' + (y - 38 * k) + ' ' + (x + 32 * k) + ',' + (y - 52 * k) + ' M' + (x + 35 * k) + ',' + (y - 40 * k) + ' L' + (x + 44 * k) + ',' + (y - 46 * k), '#a16207', 3 * k) + tri('M' + (x + 10 * k) + ',' + (y - 8 * k) + ' L' + (x + 21 * k) + ',' + (y - 28 * k) + ' L' + (x + 33 * k) + ',' + (y - 24 * k) + ' L' + (x + 22 * k) + ',' + (y + 6 * k) + ' Z', '#e7d3b8') + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 23 * k + '" ry="' + 12 * k + '" fill="#a8764a" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + (x + 32 * k) + '" cy="' + (y - 23 * k) + '" rx="' + 11 * k + '" ry="' + 7 * k + '" fill="#a8764a" stroke="' + INK + '" stroke-width="3"/>'; }
  function oak(x, k) { return path('M' + x + ',91 V' + (91 - 26 * k), '#92400e', 6) + dot(x, 91 - 38 * k, 16 * k, '#22c55e'); }
  function ground(x, w, c) { return '<rect x="' + x + '" y="92" width="' + w + '" height="13" rx="3" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function tuft(x) { return path('M' + x + ',90 V70 M' + x + ',90 L' + (x - 9) + ',74 M' + x + ',90 L' + (x + 9) + ',74', GN, 4); }
  function stump(x) { return '<rect x="' + (x - 9) + '" y="76" width="18" height="16" fill="#b45309" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function grub(x, y) { return dot(x - 18, y, 8, '#fde68a') + dot(x - 6, y - 3, 8, '#fde68a') + dot(x + 6, y, 8, '#fde68a') + dot(x + 19, y - 2, 9, '#f59e0b'); }
  function mangrove(x, k) { return path('M' + x + ',' + (82 - 20 * k) + ' V72 M' + x + ',72 Q' + (x - 14) + ',76 ' + (x - 16) + ',96 M' + x + ',72 V96 M' + x + ',72 Q' + (x + 14) + ',76 ' + (x + 16) + ',96', '#92400e', 5) + '<ellipse cx="' + x + '" cy="' + (72 - 30 * k) + '" rx="' + 20 * k + '" ry="' + 15 * k + '" fill="#22c55e" stroke="' + INK + '" stroke-width="3"/>'; }
  function sea(x, w) { return '<rect x="' + x + '" y="92" width="' + w + '" height="13" fill="#7dd3fc"/>'; }
  function turtle(x, y) { return path('M' + (x - 14) + ',' + (y + 6) + ' L' + (x - 22) + ',' + (y + 16) + ' M' + (x + 12) + ',' + (y + 6) + ' L' + (x + 18) + ',' + (y + 16), GN, 7) + dot(x + 26, y, 8, '#86efac') + tri('M' + (x - 22) + ',' + (y + 8) + ' Q' + x + ',' + (y - 34) + ' ' + (x + 22) + ',' + (y + 8) + ' Z', '#4d7c0f'); }
  function rhino(x, y, k) { return path('M' + (x - 22 * k) + ',' + (y + 10 * k) + ' V' + (y + 32 * k) + ' M' + (x + 14 * k) + ',' + (y + 10 * k) + ' V' + (y + 32 * k), '#64748b', 9 * k) + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 34 * k + '" ry="' + 19 * k + '" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + tri('M' + (x + 24 * k) + ',' + (y - 12 * k) + ' L' + (x + 48 * k) + ',' + (y - 6 * k) + ' L' + (x + 60 * k) + ',' + (y + 8 * k) + ' L' + (x + 40 * k) + ',' + (y + 14 * k) + ' L' + (x + 26 * k) + ',' + (y + 8 * k) + ' Z', '#94a3b8') + tri('M' + (x + 50 * k) + ',' + (y - 2 * k) + ' L' + (x + 62 * k) + ',' + (y - 26 * k) + ' L' + (x + 60 * k) + ',' + (y + 6 * k) + ' Z', '#f8fafc'); }
  function seed(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="6" ry="10" fill="#facc15" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function flake(x, y) { return path('M' + x + ',' + (y - 15) + ' V' + (y + 15) + ' M' + (x - 13) + ',' + (y - 8) + ' L' + (x + 13) + ',' + (y + 8) + ' M' + (x + 13) + ',' + (y - 8) + ' L' + (x - 13) + ',' + (y + 8), '#38bdf8', 4); }
  function carry(x, c) { return path('M' + (x - 11) + ',56 Q' + (x - 11) + ',34 ' + x + ',34 Q' + (x + 11) + ',34 ' + (x + 11) + ',56', INK, 4) + '<rect x="' + (x - 21) + '" y="54" width="42" height="46" rx="4" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function coin(x, y) { return dot(x, y, 14, '#facc15') + path('M' + (x - 5) + ',' + y + ' H' + (x + 5), INK, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(ground(40, 76, '#a8a29e') + stump(62) + stump(94) + sep(130) + clock(166, 62, 22) + sep(202) + big(334, 84, '?', RED, 54), 126);
  function clock(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M' + x + ',' + (y - r * 0.62) + ' V' + y + ' H' + (x + r * 0.45), INK, 4); }

  /* learning part 1 */
  var figWhy = card(stump(56) + stump(82) + ground(42, 56, SO) + sep(112) + path('M130,40 H176 M130,40 V88 H176 V40 M130,56 H176 M130,72 H176 M146,40 V88 M161,40 V88', '#64748b', 3) + sep(192) + dots([[212, 48], [230, 62], [212, 78]], '#334155') + sep(248) + thermo(278, 76), 126);
  var figSmall = centred(dots([[50, 40], [66, 54], [50, 68], [68, 80], [84, 42], [84, 68], [52, 94]], OR) + go(100, 62, 126, 62, INK) + dots([[144, 52], [144, 76]], OR) + sep(166) + no(192, 62), 77);
  var figWorth = card(leaf(76, 62) + sep(120) + bee(154, 62, 1) + sep(192) + oak(216, 1.2) + ground(200, 60, SO) + oak(244, 1.1) + sep(272) + tick(306, 62), 126);

  /* learning part 2 */
  var figStay = card(tile(38, 26, 130, 78, '#dcfce7') + bush(60, 54) + deer(98, 76, 0.55) + bush(146, 54) + sep(188) + tick(222, 62), 126);
  var figMove = card(tri('M38,60 L76,34 L114,60 V102 H38 Z', '#fff') + deer(70, 80, 0.42) + sep(134) + tile(150, 34, 72, 62, '#e0f2fe') + seed(168, 66) + seed(186, 66) + seed(204, 66) + sep(240) + flake(270, 62), 126);
  var figRestore = card(ground(40, 60, SO) + stump(70) + go(108, 62, 132, 62, INK) + ground(140, 64, SO) + tuft(156) + tuft(188) + go(212, 62, 236, 62, INK) + ground(244, 92, SO) + oak(264, 1.1) + oak(294, 1.3) + oak(322, 1), 126);

  /* where you meet it */
  var figThree = card(leaf(80, 62) + sep(124) + coin(160, 62) + sep(196) + man(222) + man(256) + sep(284) + tick(318, 62), 126);
  var figDaily = card(carry(70, '#fdba74') + sep(110) + path('M130,104 H166 V56 L156,42 V28 H140 V42 L130,56 Z', '#0f766e', 5) + go(176, 62, 200, 62, INK) + loop(236, 62) + sep(276) + tick(312, 62), 126);

  /* questions */
  var figC1 = card(dots([[52, 44], [68, 62], [52, 80]], OR) + '<rect x="84" y="20" width="30" height="86" fill="#475569"/>' + path('M99,26 V40 M99,52 V66 M99,78 V92', '#f8fafc', 4) + dots([[132, 48], [146, 74]], OR) + sep(168) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(ground(40, 86, SO) + oak(56, 1.1) + oak(84, 1.1) + oak(112, 1.1) + sep(146) + grub(183, 62) + sep(222) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(tile(40, 28, 116, 74, '#f1f5f9') + rhino(82, 62, 0.8) + sep(176) + stump(200) + sep(224) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(rhino(80, 62, 0.85) + sep(148) + coin(182, 62) + no(182, 96) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(bush(62, 54) + deer(96, 76, 0.55) + sep(130) + man(154) + coin(188, 62) + sep(218) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(dots([[52, 44], [68, 58], [52, 74]], OR) + go(84, 62, 110, 62, INK) + dots([[128, 40], [144, 40], [160, 40], [128, 58], [144, 58], [160, 58], [128, 76], [144, 76], [160, 76]], OR) + sep(184) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(carry(70, '#fecaca') + carry(122, '#fecaca') + carry(174, '#fecaca') + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(turtle(78, 66) + sep(126) + coin(160, 62) + sep(196) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(40, 34, 56, 58, '#dbeafe') + sun(68, 62) + go(104, 62, 128, 62, INK) + tile(138, 34, 56, 58, '#475569') + dot(166, 63, 12, '#cbd5e1') + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(ground(40, 66, SO) + stump(58) + stump(88) + sep(122) + coin(152, 44) + coin(166, 74) + sep(198) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(tile(38, 30, 84, 70, '#dcfce7') + deer(74, 76, 0.55) + sep(140) + seed(162, 62) + flake(188, 62) + sep(212) + ground(224, 110, SO) + tuft(238) + oak(268, 1) + oak(306, 1.3), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-conservation',
    version: 1,
    minutes: 45,
    summary: q('Loài mất đi vì mất nơi ở, săn bắt, ô nhiễm. Ta giữ chúng tại chỗ hay ở nơi khác, phục hồi hệ sinh thái, và chỉ lấy phần thiên nhiên kịp bù.', 'Species vanish through lost homes, hunting and pollution. We protect them in place or elsewhere, restore ecosystems, and take no more than grows back.'),
    terms: [q('bảo tồn tại chỗ', 'in situ conservation'), q('bảo tồn chuyển chỗ', 'ex situ conservation'), q('sinh thái học phục hồi', 'restoration ecology'), q('phát triển bền vững', 'sustainable development')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kênh chia sẻ kiến thức Sinh học THPT', verified: '2026-12-27', title: q('Sinh học 12: Sinh thái học phục hồi và bảo tồn đa dạng sinh học', 'Grade 12 biology: restoration and conservation (Vietnamese)'), url: 'https://www.youtube.com/watch?v=1KOsCrF1l3s' },
      { kind: 'video', lang: 'en', source: 'CrashCourse', verified: '2026-12-27', title: q('Sinh thái học bảo tồn và phục hồi (tiếng Anh)', 'Conservation and Restoration Ecology'), url: 'https://www.youtube.com/watch?v=Kaeyr5-O2eU' }
    ],
    steps: {
      hook: {
        scenario: q('Trong chiến tranh, chất diệt cỏ rải xuống làm rừng ngập mặn Cần Giờ chết gần hết, chỉ còn bùn trơ. Ngày nay nơi ấy lại là rừng rậm có khỉ, có chim.', 'In the war, herbicide sprayed from planes killed nearly all the Can Gio mangrove forest and left bare mud. Today it is thick forest again, with monkeys and birds.'),
        prompt: q('Rừng Cần Giờ trở lại nhờ đâu?', 'How did Can Gio come back?'),
        figure: { svg: figHook, alt: q('Gốc cây trên bùn, rồi thời gian trôi.', 'Stumps on mud, then time passing.') },
        options: [
          { text: q('Người dân trồng lại từng trái đước', 'People replanted it, pod by pod') },
          { text: q('Chất diệt cỏ dần hoá thành phân bón', 'The herbicide turned to fertiliser') },
          { text: q('Biển rút ra xa nên cây cạn mọc lên', 'The sea drew back and land trees grew') }
        ],
        answer: 2,
        reveal: q('Từ năm 1978, hàng nghìn người lội bùn cắm trái đước, mang giống từ Cà Mau về. Rồi canh giữ nhiều năm. Rễ giữ phù sa, tôm cá về, chim khỉ theo sau. Năm 2000 nơi này thành khu dự trữ sinh quyển thế giới. Hệ bị phá có thể phục hồi, nhưng rất tốn công.', 'From 1978 thousands of people waded in mud to plant mangrove pods brought from Ca Mau, then guarded them for years. Roots trapped silt, shrimp and fish returned, birds and monkeys followed. In 2000 it became a world biosphere reserve. A ruined system can recover, but it takes a great deal of work.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-conservation/keep-lab',
        tasks: [
          { id: 'b12bt-t1', auto: true, text: q('Mở Giữ ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Kept where. Get 4 cases right on the first guess.') },
          { id: 'b12bt-t2', auto: true, text: q('Mở Kho còn không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will it last. Get 4 cases right on the first guess.') },
          { id: 'b12bt-t3', auto: false, text: q('Trong một ngày, đếm số túi, chai, hộp nhựa nhà con bỏ đi. Món nào ngày mai thay được? Làm xong thì đánh dấu.', 'For one day count the plastic bags, bottles and boxes your home throws away. Which could be replaced tomorrow? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vì sao các loài mất dần', 'Why species vanish'), items: [
              { svg: figWhy, alt: q('Gốc cây, tấm lưới, khí bẩn, nhiệt kế.', 'Stumps, a net, dirty air, a thermometer.'), text: q('Bốn mối nguy: **mất nơi ở**, **săn bắt quá tay**, **ô nhiễm** cùng loài lạ, và **khí hậu** đổi.', 'Four threats: **lost homes**, **overhunting**, **pollution** with invaders, and a changing **climate**.') },
              { svg: figSmall, alt: q('Đàn đông, rồi còn hai con.', 'A crowd, then just two.'), text: q('Đàn càng nhỏ càng dễ mất: **khó gặp bạn đời**, cận huyết, một trận bão là hết.', 'The smaller the group, the greater the risk: **mates are hard to find**, inbreeding, one storm ends it.') },
              { svg: figWorth, alt: q('Lá thuốc, con ong, rừng giữ đất.', 'A healing leaf, a bee, trees holding soil.'), text: q('**Đa dạng sinh học** cho ta thuốc, thức ăn, **thụ phấn**, giữ đất, giữ nước.', '**Biodiversity** gives us medicine, food, **pollination**, and holds soil and water.') }
          ] },
          { type: 'check', question: mc('b12bt-c1', 'explain',
            q('Người ta làm đường cao tốc cắt ngang khu rừng, chỉ mất rất ít cây. Vậy mà mấy chục năm sau, loài vượn ở đó vắng hẳn. Vì sao?', 'A highway is cut across a forest, with very few trees lost. Yet some decades later the gibbons there are nearly gone. Why?'),
            [
              [q('Vì tiếng còi xe làm lá cây rụng hết nên vượn không còn chỗ trú', 'Car horns made all the leaves fall, so gibbons had no shelter'), q('Đề nói rừng mất nhiều cây hay ít cây?', 'Does it say many trees were lost, or few?')],
              [q('Vì đàn bị chia làm hai nhóm nhỏ, khó gặp nhau để sinh con', 'The group was split in two halves that hardly meet to breed'), q('Vượn sống trên cây, rất ngại xuống đất băng qua đường.', 'Gibbons live in trees and dread crossing a road on foot.'), true],
              [q('Vì vượn thích đi xe nên đã theo đường ấy bỏ về thành phố hết', 'Gibbons love riding, so they all left for the city by that road'), q('Trong thành phố vượn ăn gì, ngủ ở đâu?', 'What would a gibbon eat in a city, and where would it sleep?')],
              [q('Vì nhựa đường toả ra khí độc giết hết các loài trong cả khu rừng', 'Tar on the road gave off a poison that killed all in the forest'), q('Các loài khác trong rừng có chết hết không?', 'Did every other species die too?')]
            ],
            q('Nhiều nơi treo cầu dây hoặc trồng dải cây nối hai bên đường, gọi là hành lang xanh, để thú qua lại.', 'Many places hang rope bridges or plant strips of trees across, called green corridors, so animals can pass.'),
            { svg: figC1, alt: q('Con đường chia đàn thú làm hai.', 'A road splitting a group of animals.') }) },
          { type: 'chain', title: q('Giữ lại và làm sống lại', 'Keep and bring back'), items: [
              { svg: figStay, alt: q('Nai trong khu rừng được khoanh lại.', 'A deer in a protected wood.'), text: q('**Bảo tồn tại chỗ**: vườn quốc gia, khu bảo tồn. Giữ được **cả loài lẫn nơi ở**.', '**In situ**: national parks and reserves. It keeps **both species and home**.') },
              { svg: figMove, alt: q('Con thú trong nhà, mấy hạt lúa và bông tuyết.', 'An animal indoors, some grains and a snowflake.'), text: q('**Bảo tồn chuyển chỗ**: trung tâm cứu hộ, vườn thú, **ngân hàng hạt giống**, khi ngoài kia quá nguy hiểm.', '**Ex situ**: rescue centres, zoos, **seed banks**, when it is too dangerous outside.') },
              { svg: figRestore, alt: q('Gốc cụt, cỏ mọc, rồi rừng.', 'A stump, grass, then forest.'), text: q('**Phục hồi**: dừng tác hại, sửa đất, đưa **loài bản địa** trở lại, rồi theo dõi nhiều năm.', '**Restoration**: stop the harm, mend soil, bring back **native species**, then watch for years.') }
          ] },
          { type: 'check', question: mc('b12bt-c2', 'predict',
            q('Đồi thứ nhất trồng toàn một loài cây. Đồi thứ hai trồng lẫn mười loài bản địa. Năm nay có loại sâu chỉ ăn loài cây kia. Hai đồi ra sao?', 'Hill one is planted with a single species of tree, hill two with ten native ones mixed. This year comes a pest that eats just that one species. What happens?'),
            [
              [q('Hai đồi thiệt hại như nhau vì cùng có sâu', 'Both suffer alike, as both have the pest'), q('Đồi thứ hai có bao nhiêu phần là món của sâu?', 'What share of hill two is food for the pest?')],
              [q('Đồi thứ hai chết hết vì có nhiều món hơn', 'Hill two dies out, having more to eat'), q('Sâu này có ăn chín loài kia không?', 'Does this pest eat the other nine?')],
              [q('Đồi thứ nhất trụi, đồi thứ hai vẫn xanh', 'Hill one is stripped, hill two stays green'), q('Sâu đi từ cây này sang cây kia bị ngắt quãng.', 'The pest finds gaps between one meal and the next.'), true],
              [q('Cả hai đồi xanh hơn vì phân sâu rất tốt', 'Both turn greener on the pest droppings'), q('Lá bị ăn trụi thì cây lấy gì quang hợp?', 'Stripped of leaves, how do trees photosynthesise?')]
            ],
            q('Phục hồi rừng là trả lại nhiều loài của chính nơi ấy, chứ không chỉ phủ cho kín màu xanh.', 'Restoring a forest means bringing back the many species of that place, not just covering it in green.'),
            { svg: figC2, alt: q('Rừng một loài cây và con sâu.', 'A one-species wood and a pest.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figThree, alt: q('Chiếc lá, đồng tiền, hai con người.', 'A leaf, a coin, two people.'), text: q('**Phát triển bền vững** đứng trên ba chân: **môi trường**, **kinh tế**, **xã hội**. Gãy một chân là đổ.', '**Sustainable development** stands on three legs: **nature**, **economy**, **society**. Break one and it falls.') },
              { svg: figDaily, alt: q('Túi vải, chai được dùng lại.', 'A cloth bag, a bottle used again.'), text: q('Mỗi ngày: **bớt dùng**, **dùng lại**, **tái chế**, tắt đèn, không mua thú rừng.', 'Each day: **reduce**, **reuse**, **recycle**, switch off lights, never buy wild animals.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Kho nào lấy đúng phần mọc thêm cũng có rủi ro, vì năm hạn mọc ít hơn. Người quản lí giỏi luôn chừa một phần.', 'Taking exactly what grows back is still risky, as dry years grow less. Good managers always leave a margin.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Khu rừng có nai, hạt giống, rừng mọc lại.', 'A wood with a deer, seeds, forest regrowing.') },
        keyPoints: [
          { svg: figStay, alt: q('Giữ cả nhà.', 'Keep the home too.'), text: q('Tại chỗ là cách tốt nhất khi còn làm được.', 'In place is best while it is still possible.') },
          { svg: figMove, alt: q('Phao cứu sinh.', 'A lifebuoy.'), text: q('Chuyển chỗ khi loài sắp mất.', 'Move them when a species is on the brink.') },
          { svg: figThree, alt: q('Ba chân.', 'Three legs.'), text: q('Môi trường, kinh tế, xã hội đi cùng nhau.', 'Nature, economy and society go together.') }
        ],
        links: [
          { lesson: 'b12-succession', note: q('Phục hồi rừng là giúp diễn thế đi nhanh và đúng hướng.', 'Restoring forest helps succession go faster and the right way.') },
          { lesson: 'b12-popecology', note: q('Đàn quá nhỏ dễ sụp: vì vậy phải giữ đủ đông.', 'Tiny groups collapse, so numbers must be kept up.') }
        ]
      },
      practice: {
        questions: [
          mc('b12bt-p1', 'find-error',
            q('Một bạn viết: “Tê giác vẫn còn trong vườn thú, vậy rừng của nó mất cũng chẳng sao.” Bạn nhầm ở đâu?', 'A classmate writes: “There are still rhinos in zoos, so it does not matter if their forest is gone.” Where is the slip?'),
            [
              [q('Trong vườn thú không nuôi được tê giác', 'Rhinos cannot be kept in any zoo'), q('Đề nói có tê giác trong vườn thú không?', 'Does it say there are rhinos in zoos?')],
              [q('Tê giác ở vườn thú sẽ biến thành loài khác', 'Zoo rhinos will turn into another species'), q('Đổi chỗ ở vài năm có đổi loài không?', 'Does moving house for years change a species?')],
              [q('Rừng mất thì vườn thú cũng phải đóng cửa', 'If the forest goes, the zoo must close'), q('Vườn thú có nằm trong rừng ấy không?', 'Is the zoo inside that forest?')],
              [q('Mất rừng thì không còn nơi để thả về', 'With no forest there is no home to return to'), q('Vườn thú chỉ giữ được ít con, đời sau dễ cận huyết.', 'A zoo keeps few, and their young risk inbreeding.'), true]
            ],
            q('Nuôi giữ ở nơi khác chỉ là phao cứu sinh. Đích cuối cùng là loài ấy sống tự do trong nhà của nó.', 'Keeping them elsewhere is just a lifebuoy. The goal is a species living free in its own home.'),
            { svg: figP1, alt: q('Tê giác trong chuồng, gốc cây bị chặt.', 'A rhino in an enclosure; a tree stump.') }),
          mc('b12bt-p2', 'what-if',
            q('Sừng tê giác làm từ keratin, y như móng tay, không chữa được ung thư. Nếu từ mai không còn ai mua thì sao?', 'Rhino horn is made of keratin, just like nails, and cures no cancer. What if from tomorrow nobody bought it?'),
            [
              [q('Tê giác buồn vì không còn ai quan tâm', 'Rhinos are sad that no one cares'), q('Tê giác thích được săn hay được để yên?', 'Do rhinos like being hunted, or left alone?')],
              [q('Kẻ săn bắn nhiều hơn để bù phần lỗ', 'Poachers shoot more to cover losses'), q('Săn về mà không bán được thì họ lấy gì trả tiền đạn?', 'If it cannot be sold, what pays for the bullets?')],
              [q('Săn trộm giảm hẳn vì không còn lời', 'Poaching drops, having no profit'), q('Không ai mua thì không ai liều mạng đi giết.', 'No buyers, and nobody risks their life to kill.'), true],
              [q('Không đổi gì, vì người săn ở rất xa', 'No change; the hunters are far away'), q('Tiền của người mua có đi tới nơi săn không?', 'Does the buyer’s money reach the hunting ground?')]
            ],
            q('Con tê giác cuối cùng của Việt Nam bị bắn chết ở Cát Tiên năm 2010 vì cái sừng.', 'Viet Nam’s last rhino was shot in Cat Tien in 2010 for its horn.'),
            { svg: figP2, alt: q('Tê giác và đồng tiền bị gạch.', 'A rhino and a crossed-out coin.') }),
          mc('b12bt-p3', 'explain',
            q('Có vườn quốc gia chia tiền vé tham quan cho dân quanh vùng và thuê họ dẫn khách. Thú ở đó được giữ tốt hơn nơi chỉ cấm và phạt. Vì sao?', 'One park shares ticket money with villagers and hires them as guides. Its animals fare better than where there are just bans and fines. Why?'),
            [
              [q('Vì dân ở đó sợ khách chụp ảnh nên không ai dám vào rừng', 'Villagers fear being photographed, so no one enters the woods'), q('Dân tránh vào rừng, hay vào rừng để dẫn khách?', 'Do they avoid the forest, or guide people in it?')],
              [q('Vì thú còn sống thì dân có thu nhập, nên họ cùng canh giữ', 'Living animals bring them income, so they help to guard them'), q('Ai cũng có lợi khi rừng còn thì rừng mới bền.', 'A forest lasts when all gain from its lasting.'), true],
              [q('Vì thú rừng nhận ra người bán vé nên không bỏ đi nơi khác', 'Animals recognise the ticket sellers and never go elsewhere'), q('Con vượn có biết vé là gì không?', 'Does a gibbon know what a ticket is?')],
              [q('Vì tiền vé dùng để mua thú mới ngoài chợ thả vào hằng tháng', 'Ticket money buys new animals at the market every single month'), q('Đề nói tiền vé đi về đâu?', 'Where does it say the ticket money goes?')]
            ],
            q('Giữ thiên nhiên mà để dân nghèo đi thì khó lâu bền. Phải nghĩ cho cả rừng, cả túi tiền, cả con người.', 'Protecting nature while people grow poorer seldom lasts. Forest, income and people must all be considered.'),
            { svg: figP3, alt: q('Rừng có nai, người dân và đồng tiền.', 'A wood with a deer, a villager and a coin.') }),
          {
            id: 'b12bt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một đàn voọc có 48 con. Nhờ được bảo vệ, mỗi năm đàn thêm 3 con. Bao nhiêu năm nữa đàn đạt 90 con?', 'A group of langurs has 48 members. Thanks to protection it gains 3 a year. In how many years will it reach 90?'),
            figure: { svg: figP4, alt: q('Đàn ít rồi đàn đông.', 'A small group, then a larger one.') },
            answer: 14, tolerance: 0, unit: q('năm', 'years'),
            commonErrors: [
              { value: 30, feedback: q('Con chia cả 90 con. Đàn đã có sẵn bao nhiêu?', 'You divided all 90. How many are there already?') },
              { value: 42, feedback: q('Đó là số con còn thiếu. Mỗi năm thêm mấy con?', 'That is how many are missing. How many come each year?') }
            ],
            wrongFeedback: q('Còn thiếu bao nhiêu con?', 'How many are missing?'),
            hint: q('(90 − 48) rồi chia cho 3.', '(90 − 48), then divide by 3.'),
            explain: q('90 − 48 = 42. 42 : 3 = 14 (năm). Loài đẻ chậm mất đi rất nhanh mà hồi lại rất lâu.', '90 − 48 = 42. 42 : 3 = 14 (years). Slow breeders vanish fast and take very long to recover.')
          },
          {
            id: 'b12bt-p5', type: 'order', kind: 'predict',
            prompt: q('Muốn đưa rừng và thú trở lại một quả đồi trọc hay bị cháy. Xếp các bước.', 'You want forest and animals back on a bare hill that often burns. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chặn lửa và trâu bò', 'Keep out fire and cattle') },
              { text: q('Trồng cây họ đậu cho đất tốt lên', 'Plant legumes to improve the soil') },
              { text: q('Trồng nhiều loài cây bản địa', 'Plant many native trees') },
              { text: q('Thả lại thú rừng', 'Bring back forest animals') }
            ],
            wrongFeedback: q('Thả thú về lúc chưa có cây thì chúng ăn gì?', 'With no trees yet, what would the animals eat?'),
            hint: q('Chặn hại, sửa đất, trồng cây, thả thú.', 'Stop harm, mend soil, plant, release.'),
            explain: q('Việc đầu tiên luôn là dừng thứ đang phá. Nếu không, trồng bao nhiêu cũng mất.', 'The first job is always to stop the damage. Otherwise all you plant is lost.')
          },
          mc('b12bt-p6', 'compute',
            q('Một xã có 1 200 nhà, mỗi nhà dùng 5 túi ni lông mỗi ngày. Nếu bớt được 40% thì trong 30 ngày bớt bao nhiêu túi?', 'A commune has 1 200 homes, each using 5 plastic bags a day. If use falls by 40%, how many bags are saved in 30 days?'),
            [
              [q('72 000', '72 000'), q('1 200 × 5 = 6 000, bớt 2 400 mỗi ngày, nhân 30.', '1 200 × 5 = 6 000; 2 400 fewer a day, times 30.'), true],
              [q('180 000', '180 000'), q('Đó là tất cả số túi. Đề hỏi phần bớt được.', 'That is every bag. It asks for those saved.')],
              [q('108 000', '108 000'), q('Đó là số túi vẫn còn dùng.', 'Those are the bags still being used.')],
              [q('2 400', '2 400'), q('Đó là phần bớt trong một ngày.', 'That is the saving for one day.')]
            ],
            q('Túi vải phải dùng lại rất nhiều lần mới thật sự có lợi. Có túi nào thì dùng cho hết đời túi ấy.', 'A cloth bag must be reused many times to truly pay off. Whatever bag you have, use it to the end of its life.'),
            { svg: figP6, alt: q('Ba chiếc túi ni lông.', 'Three plastic bags.') })
        ]
      },
      apply: {
        intro: q('Con rùa ngoài chợ, ổ cứng nhà bà, và lời khuyên chặt rừng.', 'A turtle at the market, a drive at Grandma’s, and advice to cut the forest.'),
        questions: [
          mc('b12bt-a1', 'real-world',
            q('Chợ có người bán con rùa rừng còn sống. Chú thương quá, định mua rồi thả ra hồ gần nhà. Con khuyên chú làm gì?', 'Someone at the market is selling a live forest turtle. Your uncle feels sorry and plans to buy it and free it in a nearby lake. What do you advise?'),
            [
              [q('Không mua, ghi lại chỗ bán rồi báo kiểm lâm hay công an xã', 'Do not buy; note the place and tell the rangers or police'), q('Mua một con là trả tiền để họ đi bắt con tiếp theo.', 'Buying one pays them to go and catch the next.'), true],
              [q('Mua hết cả sạp cho người bán hết hàng, khỏi bán nữa', 'Buy the whole stall, so the seller has nothing left to sell'), q('Bán chạy thế thì mai người ấy làm gì?', 'With such good sales, what will the seller do tomorrow?')],
              [q('Mua về thả xuống hồ, vì rùa nào cũng sống được ở hồ', 'Buy it and free it in the lake, as any turtle can live there'), q('Rùa rừng có quen sống dưới nước sâu không?', 'Is a forest turtle used to deep water?')],
              [q('Đem về nuôi trong chậu cho con chơi, cho nó ăn cơm', 'Take it home in a tub for the children and feed it rice'), q('Rùa rừng ăn gì, và nuôi nó có được phép không?', 'What does it eat, and is it legal to keep?')]
            ],
            q('Rùa hoang có thể mang vi khuẩn Salmonella. Lỡ chạm vào thì rửa tay bằng xà phòng.', 'Wild turtles can carry Salmonella. If you touch one, wash your hands with soap.'),
            { svg: figA1, alt: q('Con rùa và đồng tiền.', 'A turtle and a coin.') }),
          mc('b12bt-a2', 'connect',
            q('Mẹ chép ảnh gia đình vào một ổ cứng, gửi ở nhà bà, phòng khi máy tính hỏng. Giống ý nào trong bài?', 'Mum copies the family photos to a drive and leaves it at Grandma’s, in case the computer dies. Which idea here is that like?'),
            [
              [q('Treo cầu dây cho vượn qua đường', 'Hang rope bridges for gibbons'), q('Ở đây có hai nhóm nào bị chia cắt không?', 'Are two groups cut off from each other here?')],
              [q('Chia tiền vé cho dân quanh rừng', 'Share tickets with villagers'), q('Chuyện này có ai được trả tiền không?', 'Is anyone being paid here?')],
              [q('Trồng cây họ đậu cho đất tốt', 'Plant legumes to mend soil'), q('Có thứ gì đang được sửa lại không?', 'Is anything being mended?')],
              [q('Cất hạt giống trong kho lạnh xa', 'Store seeds in a far cold vault'), q('Bản gốc mất thì vẫn còn bản để dành.', 'If the original is lost, a spare remains.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ảnh để bao lâu cũng y nguyên, còn hạt già đi, vài chục năm phải gieo lại lấy hạt mới.', 'The picture breaks at one point: photos stay the same, while seeds age and must be sown again every few decades for fresh ones.'),
            { svg: figA2, alt: q('Bức ảnh được chép sang ổ cứng.', 'A photo copied to a drive.') }),
          {
            id: 'b12bt-a3', type: 'open', kind: 'explain',
            prompt: q('Có người nói: “Mình còn nghèo, cứ chặt rừng bán gỗ cho giàu trước, môi trường tính sau.” Con trả lời sao?', 'Someone says: “We are still poor. Cut the forest, sell the timber, get rich first and fix nature later.” What do you answer?'),
            figure: { svg: figA3, alt: q('Gốc cây bị chặt và tiền.', 'Tree stumps and money.') },
            points: [
              q('Bán gỗ được một lần, rừng còn thì có lợi mãi.', 'Timber sells once; a living forest pays for ever.'),
              q('Mất rừng thì lũ, sạt lở, hạn hán tốn tiền hơn.', 'Lost forest brings floods, slides and drought that cost more.'),
              q('Có cách vừa có tiền vừa giữ rừng.', 'There are ways to earn and keep the forest.')
            ],
            model: q('Con nói bác đúng là ai cũng cần tiền. Nhưng gỗ bán một lần là hết, còn rừng giữ nước cho ruộng, chặn lũ, cho mật ong, măng, khách du lịch năm này qua năm khác. Mất rừng rồi lũ cuốn nhà, sửa lại tốn hơn tiền gỗ. Lấy vừa phần mọc thêm, trồng bù, thì có cả tiền lẫn rừng.', 'I would say it is true that all need money. But timber sells once, while a forest holds water for fields, slows floods and gives honey, bamboo shoots and visitors year after year. Without it, floods take homes and repairs cost more. Take just what grows back and replant: we earn and keep the forest.'),
            explain: q('Đáp ứng cho hôm nay mà không lấy mất phần của đời sau: đó là phát triển bền vững.', 'Meeting today’s needs without taking from those who come after: that is sustainable development.')
          }
        ],
        mission: q('Chọn một món nhà con hay vứt sau một lần dùng. Cả nhà thử một tuần không dùng nó, rồi kể lại khó ở đâu.', 'Pick one thing your home uses once and throws away. Go a week without it, then tell what was hard.')
      },
      review: {
        cards: [
          { id: 'b12bt-r1', front: q('Bảo tồn tại chỗ là gì?', 'What is in situ conservation?'), back: q('Giữ loài ngay trong nơi sống tự nhiên của nó.', 'Protecting a species in its natural home.') },
          { id: 'b12bt-r2', front: q('Bảo tồn chuyển chỗ là gì?', 'What is ex situ conservation?'), back: q('Đưa loài hay hạt giống tới nơi khác để giữ.', 'Keeping a species or its seeds somewhere else.') },
          { id: 'b12bt-r3', front: q('Bước đầu của phục hồi là gì?', 'What is the first step of restoration?'), back: q('Dừng thứ đang gây hại.', 'Stop what is doing the harm.') },
          { id: 'b12bt-r4', front: q('Ba chân của phát triển bền vững?', 'Three legs of sustainable development?'), back: q('Môi trường, kinh tế, xã hội.', 'Nature, economy, society.') },
          { id: 'b12bt-r5', front: q('Vì sao không mua thú rừng để thả?', 'Why not buy wild animals to free them?'), back: q('Trả tiền là khuyến khích người ta bắt thêm.', 'Paying encourages people to catch more.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
