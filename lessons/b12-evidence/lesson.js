/* Lesson: b12-evidence — Các bằng chứng tiến hoá (Sinh học 12, Bài 19). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-evidence/kinship-lab'].model, D = M.draw;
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
  var BL = '#2563eb', OR = '#fb923c', GN = '#16a34a', RD = '#dc2626';
  function limb(x, y, k, c, wide) {
    var s = path('M' + x + ',' + y + ' V' + (y + 24 * k), c, 8 * k) + path('M' + (x - 4 * k) + ',' + (y + 32 * k) + ' V' + (y + 52 * k) + ' M' + (x + 5 * k) + ',' + (y + 32 * k) + ' V' + (y + 52 * k), c, 4 * k), i;
    for (i = -2; i <= 2; i += 1) s += path('M' + (x + i * 3.5 * k) + ',' + (y + 60 * k) + ' L' + (x + i * wide * k) + ',' + (y + 84 * k), c, 3.5 * k);
    return s;
  }
  function whale(x, y, k, c) { return '<path d="' + 'M' + (x + -62 * k) + ',' + (y + 6 * k) + ' Q' + (x + -60 * k) + ',' + (y + -26 * k) + ' ' + (x + -18 * k) + ',' + (y + -26 * k) + ' Q' + (x + 20 * k) + ',' + (y + -24 * k) + ' ' + (x + 40 * k) + ',' + (y + -14 * k) + ' Q' + (x + 50 * k) + ',' + (y + -10 * k) + ' ' + (x + 50 * k) + ',' + (y + -22 * k) + ' Q' + (x + 34 * k) + ',' + (y + -26 * k) + ' ' + (x + 34 * k) + ',' + (y + -40 * k) + ' Q' + (x + 48 * k) + ',' + (y + -40 * k) + ' ' + (x + 54 * k) + ',' + (y + -28 * k) + ' Q' + (x + 60 * k) + ',' + (y + -40 * k) + ' ' + (x + 74 * k) + ',' + (y + -38 * k) + ' Q' + (x + 74 * k) + ',' + (y + -24 * k) + ' ' + (x + 59 * k) + ',' + (y + -20 * k) + ' Q' + (x + 62 * k) + ',' + (y + 6 * k) + ' ' + (x + 36 * k) + ',' + (y + 16 * k) + ' Q' + (x + -4 * k) + ',' + (y + 30 * k) + ' ' + (x + -44 * k) + ',' + (y + 24 * k) + ' Q' + (x + -62 * k) + ',' + (y + 20 * k) + ' ' + (x + -62 * k) + ',' + (y + 6 * k) + ' Z' + '" fill="' + (c || '#93c5fd') + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 60 * k) + ',' + (y + 12 * k) + ' Q' + (x - 48 * k) + ',' + (y + 14 * k) + ' ' + (x - 42 * k) + ',' + (y + 8 * k), INK, 3) + '<circle cx="' + (x - 40 * k) + '" cy="' + (y - 2 * k) + '" r="' + 3.5 * k + '" fill="' + INK + '"/>'; }
  function small(x, y) { return path('M' + (x - 9) + ',' + (y - 3) + ' L' + x + ',' + (y + 3) + ' L' + (x + 7) + ',' + (y - 4), RD, 5); }
  function shell(x, y, k) { return '<path d="M' + (x - 14 * k) + ',' + (y + 10 * k) + ' L' + x + ',' + (y - 14 * k) + ' L' + (x + 14 * k) + ',' + (y + 10 * k) + ' Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 8 * k) + ',' + (y + 1 * k) + ' H' + (x + 8 * k), INK, 3); }
  function minnow(x, y, k, c) { return '<path d="M' + (x - 18 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + y + ' L' + (x + 21 * k) + ',' + (y - 8 * k) + ' V' + (y + 8 * k) + ' L' + (x + 12 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y + 14 * k) + ' ' + (x - 18 * k) + ',' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bone(x, y) { return path('M' + (x - 14) + ',' + y + ' H' + (x + 14), '#fff', 7) + dot(x - 16, y - 4, 4.5, '#fff') + dot(x - 16, y + 5, 4.5, '#fff') + dot(x + 16, y - 4, 4.5, '#fff') + dot(x + 16, y + 5, 4.5, '#fff'); }
  function beds(x, w) { return ['#fde68a', '#d6a55c', '#a16207'].map(function (c, i) { return '<rect x="' + x + '" y="' + (18 + i * 30) + '" width="' + w + '" height="30" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }).join(''); }
  var CC = ['#60a5fa', '#fb923c', '#4ade80', '#f472b6'];
  function seq(x, y, l) { return l.map(function (n, i) { return '<rect x="' + (x + i * 21) + '" y="' + y + '" width="18" height="22" rx="3" fill="' + CC[n] + '" stroke="' + INK + '" stroke-width="2"/>'; }).join(''); }
  function wing(x) { return '<path d="M' + (x - 22) + ',100 Q' + (x - 26) + ',38 ' + (x + 24) + ',26 Q' + (x + 38) + ',70 ' + (x - 22) + ',100 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>'; }
  function cow(x, k) { return '<path d="M' + (x - 26 * k) + ',' + (100 - 48 * k) + ' H' + (x + 18 * k) + ' Q' + (x + 23 * k) + ',' + (100 - 36 * k) + ' ' + (x + 18 * k) + ',' + (100 - 22 * k) + ' H' + (x - 26 * k) + ' Z" fill="#d6a55c" stroke="' + INK + '" stroke-width="3"/>' + dot(x + 27 * k, 100 - 50 * k, 9 * k, '#d6a55c') + path('M' + (x - 20 * k) + ',' + (101 - 20 * k) + ' V102 M' + (x + 12 * k) + ',' + (101 - 20 * k) + ' V102', INK, 5); }
  function mouse(x, y) { return '<path d="M' + (x - 26) + ',' + (y + 14) + ' Q' + (x - 22) + ',' + (y - 16) + ' ' + (x + 4) + ',' + (y - 10) + ' L' + (x + 28) + ',' + (y + 10) + ' Q' + (x + 26) + ',' + (y + 16) + ' ' + (x - 26) + ',' + (y + 14) + ' Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + dot(x + 4, y - 12, 7, '#f9a8d4') + '<circle cx="' + (x + 15) + '" cy="' + (y + 3) + '" r="2.5" fill="' + INK + '"/>' + path('M' + (x - 26) + ',' + (y + 12) + ' Q' + (x - 42) + ',' + (y + 14) + ' ' + (x - 40) + ',' + (y - 6), '#f472b6', 4); }
  function sheet(x, w) { return tile(x, 26, w || 50, 72, '#fff') + path('M' + (x + 10) + ',42 H' + (x + (w || 50) - 10) + ' M' + (x + 10) + ',58 H' + (x + (w || 50) - 10) + ' M' + (x + 10) + ',82 H' + (x + (w || 50) - 10), GREY, 4); }

  var figHook = card(whale(116, 62, 1.15) + small(130, 74) + sep(214) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figHomo = card(limb(66, 18, 1.05, BL, 6) + sep(120) + limb(172, 18, 1.05, BL, 17) + sep(224) + '<path d="M250,40 Q290,8 326,44 Q336,84 300,108 Q262,96 250,40 Z" fill="#bfdbfe" stroke="' + INK + '" stroke-width="3"/>' + limb(290, 32, 0.8, BL, 6), 126);
  var figLook = card(limb(72, 18, 1.05, BL, 15) + path('M124,54 H160 M124,72 H160', INK, 6) + path('M152,38 L132,88', RD, 5) + wing(204) + sep(256) + dot(284, 50, 11, BL) + dot(330, 50, 11, OR) + path('M284,66 V98 M330,66 V98', INK, 5), 126);
  var figLeft = card(whale(104, 62, 0.95) + small(116, 73) + sep(190) + man(240) + dot(240, 80, 5, RD) + sep(286) + limb(308, 32, 0.8, BL, 9) + go(324, 62, 340, 62, INK) + limb(352, 50, 0.3, RD, 6), 126);

  /* learning part 2 */
  var figBeds = card(beds(40, 120) + shell(100, 94, 0.8) + minnow(100, 63, 0.9, '#bae6fd') + bone(100, 33) + sep(190) + go(228, 100, 228, 26, INK) + bone(300, 33) + minnow(300, 63, 0.9, '#bae6fd') + shell(300, 94, 0.8), 126);
  var figLetters = card(seq(40, 20, [0, 2, 1, 3, 0, 1]) + seq(40, 52, [0, 2, 1, 3, 2, 1]) + seq(40, 84, [1, 2, 3, 3, 2, 0]) + path('M190,31 H214 V63 H190', GN, 5) + path('M214,47 H250 V95 H190', RD, 5) + big(312, 58, '1', GN, 30) + big(312, 104, '4', RD, 30), 126);
  var figCode = card(kid(52, 32, 0.95) + leaf(118, 62) + germ(186, 62, 15) + sep(226) + seq(250, 50, [0, 1, 2, 3]), 126);

  /* where you meet it */
  var figMouse = card(mouse(80, 58) + sep(134) + seq(156, 36, [0, 2, 1, 3]) + seq(156, 68, [0, 2, 1, 3]) + sep(256) + man(306), 126);
  var figVirus = card(germ(52, 62, 13) + path('M80,62 H112 M112,34 V90 M112,34 H140 M112,90 H140', INK, 5) + germ(166, 34, 10) + germ(166, 90, 10) + path('M190,34 H214 M214,20 V48 M214,20 H236 M214,48 H236', INK, 5) + germ(256, 20, 7) + germ(256, 52, 7) + sep(284) + path('M302,62 L318,80 L346,42', GN, 8), 126);

  /* questions */
  var figC1 = card(limb(62, 18, 1.05, BL, 6) + limb(140, 18, 1.05, BL, 17) + limb(218, 24, 0.95, BL, 6) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(whale(88, 62, 0.8, '#94a3b8') + sep(156) + seq(176, 51, [0, 2, 1, 3]) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(beds(40, 130) + shell(80, 94, 0.8) + path('M126,72 L150,96 M150,72 L126,96', RD, 5) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(beds(40, 130) + minnow(105, 63, 0.9, '#bae6fd') + bone(105, 93) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M72,34 Q44,30 44,54 Q46,72 62,76 Q58,100 84,100 Q104,98 110,78 Q96,88 88,80 Q104,56 72,34 Z" fill="#fbcfe8" stroke="' + INK + '" stroke-width="3"/><circle cx="60" cy="52" r="4" fill="' + INK + '"/>' + go(130, 62, 170, 62, INK) + kid(204, 30, 1) + sep(244) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(seq(48, 34, [0, 2, 1, 3, 0]) + seq(48, 70, [0, 1, 1, 3, 2]) + sep(180) + '<circle cx="226" cy="62" r="24" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M226,46 V62 H238', INK, 4) + sep(270) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(seq(48, 34, [0, 2, 1, 3, 0, 1, 2]) + seq(48, 70, [0, 2, 1, 3, 1, 1, 2]) + sep(224) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(path('M34,104 L88,24 L142,104 Z', INK, 4) + shell(88, 76, 1) + sep(172) + kid(212, 30, 1) + sep(250) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(sheet(40) + sheet(108) + sheet(176) + path('M52,82 H78 M120,82 H146', RD, 6) + sep(248) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(man(66) + dot(66, 80, 5, RD) + sep(116) + kid(158, 30, 1) + sep(206) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(limb(54, 18, 1.05, BL, 6) + limb(110, 18, 1.05, BL, 14) + sep(150) + beds(166, 60) + sep(242) + seq(260, 34, [0, 2, 1, 3]) + seq(260, 70, [0, 2, 1, 0]), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-evidence',
    version: 1,
    minutes: 45,
    summary: q('Các loài đang sống đều có họ hàng với nhau. Dấu vết của mối họ hàng ấy nằm trong tầng đá, trong bộ xương và trong gene. Ba nguồn kể cùng một chuyện.', 'All living species are related. The traces lie in rock layers, in skeletons and in genes. Three separate sources tell one story.'),
    terms: [q('hoá thạch', 'fossil'), q('cơ quan tương đồng', 'homologous structures'), q('cơ quan tương tự', 'analogous structures'), q('cơ quan thoái hoá', 'vestigial structure')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 19: Các bằng chứng tiến hoá', 'Grade 12 biology: evidence for evolution (Vietnamese)'), url: 'https://www.youtube.com/watch?v=mp9TwpUWc7A' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Tiến hoá là gì? (tiếng Anh)', 'Evolution'), url: 'https://www.youtube.com/watch?v=fI7IV3x-dGI' }
    ],
    steps: {
      hook: {
        scenario: q('Cá voi không có chân. Vậy mà mổ ra, người ta thấy hai mẩu xương nhỏ nằm lơ lửng trong bụng, không nối với xương sống.', 'Whales have no legs. Yet inside, people find two small bones floating in the belly, not joined to the backbone.'),
        prompt: q('Hai mẩu xương ấy là gì?', 'What are those two bones?'),
        figure: { svg: figHook, alt: q('Cá voi có mẩu xương đỏ trong bụng.', 'A whale with a small red bone in its belly.') },
        options: [
          { text: q('Xương của con cá nó vừa nuốt', 'Bones of a fish it swallowed') },
          { text: q('Chân đang mọc để lên bờ', 'Legs growing, ready for land') },
          { text: q('Phần còn lại của hông và chân sau', 'What is left of hips and hind legs') }
        ],
        answer: 2,
        reveal: q('Tổ tiên cá voi là thú bốn chân sống trên cạn, khoảng 50 triệu năm trước. Người ta đã tìm được cả chuỗi hoá thạch với chân sau nhỏ dần. Mẩu xương ấy không còn để đi, nhưng vẫn là chỗ bám của vài cơ.', 'Whales descend from four-legged land mammals of about 50 million years ago. A whole series of fossils shows hind legs getting smaller. The bones no longer walk, though some muscles still attach to them.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-evidence/kinship-lab',
        tasks: [
          { id: 'b12ev-t1', auto: true, text: q('Mở So cơ thể. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Compare bodies. Get 4 cases right on the first guess.') },
          { id: 'b12ev-t2', auto: true, text: q('Mở So gene. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Compare genes. Get 4 cases right on the first guess.') },
          { id: 'b12ev-t3', auto: false, text: q('Lần sau ăn cánh gà, gỡ thịt ra rồi tìm: một xương, hai xương, rồi các ngón. Đặt cạnh tay mình mà so. Rửa tay sạch, rồi đánh dấu.', 'Next time you eat a chicken wing, clean the bones: one bone, two bones, then fingers. Compare with your arm. Wash your hands, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đọc trong cơ thể', 'Reading bodies'), items: [
              { svg: figHomo, alt: q('Ba chi cùng kiểu xương: ngắn, xoè, trong vây.', 'Three limbs with one bone plan: short, spread, in a flipper.'), text: q('**Cơ quan tương đồng**: cùng kiểu cấu tạo bên trong vì **chung nguồn gốc**, dù làm việc khác nhau.', '**Homologous structures**: same inner plan from a **shared origin**, though the jobs differ.') },
              { svg: figLook, alt: q('Cánh có xương khác cánh màng, hai gốc riêng.', 'A bony wing is unlike a thin wing: two roots.'), text: q('**Cơ quan tương tự**: làm cùng việc nhưng **khác nguồn gốc**. Sống giống nhau nên trông giống nhau.', '**Analogous structures**: same job, **different origins**. Living alike made them look alike.') },
              { svg: figLeft, alt: q('Mẩu xương ở cá voi, chấm đỏ cuối lưng người.', 'A small bone in a whale; a red dot at the end of a human back.'), text: q('**Cơ quan thoái hoá**: nhỏ lại, không còn làm **việc ban đầu**. Nó cho biết tổ tiên từng thế nào.', 'A **vestigial structure** has shrunk and lost its **first job**. It hints at what ancestors were like.') }
          ] },
          { type: 'check', question: mc('b12ev-c1', 'explain',
            q('Tay người để cầm, cánh dơi để bay, vây cá voi để bơi. Mở ra thì bên trong đều một xương, hai xương, rồi năm ngón. Cách giải thích nào hợp lí nhất?', 'A hand grips, a bat’s wing flies, a whale’s flipper swims. Inside each: one bone, two bones, then five fingers. Which explanation fits best?'),
            [
              [q('Vì xương nào cũng phải xếp như vậy thì mới cử động được', 'Bones must always be laid out this way or nothing can move'), q('Chân bướm cử động được mà có xương không?', 'A butterfly’s legs move; have they bones?')],
              [q('Vì cả ba nhận bộ xương ấy từ một tổ tiên rồi sửa dần', 'All three got that set from one ancestor and it was altered bit by bit'), q('Tiến hoá sửa cái đang có, ít khi làm lại từ đầu.', 'Evolution alters what is there; it seldom starts afresh.'), true],
              [q('Vì dơi và cá voi đã bắt chước cách người ta dùng bàn tay', 'Bats and whales copied the way people use their hands'), q('Bắt chước thì có đổi được xương không? Ai có trước?', 'Can copying change bones? And who came first?')],
              [q('Vì ba loài ấy ăn cùng loại thức ăn nên xương giống nhau', 'They eat the same food, so their bones came out alike'), q('Dơi và cá voi có ăn giống nhau không?', 'Do bats and whales eat the same things?')]
            ],
            q('Nếu thiết kế mới từ đầu, vây để bơi đâu cần tới năm ngón nằm giấu bên trong.', 'Designed from scratch, a flipper for swimming would hardly need five fingers hidden inside.'),
            { svg: figC1, alt: q('Ba bộ xương xếp cùng kiểu.', 'Three sets of bones laid out alike.') }) },
          { type: 'chain', title: q('Đọc trong đá và gene', 'Reading rocks and genes'), items: [
              { svg: figBeds, alt: q('Dưới là vỏ ốc, giữa là cá, trên là xương thú.', 'Shells below, fish in the middle, animal bones on top.'), text: q('**Hoá thạch**: tầng đá càng **sâu** càng cổ. Loài mới xuất hiện dần ở các tầng trên.', '**Fossils**: the **deeper** the layer, the older. New kinds appear bit by bit higher up.') },
              { svg: figLetters, alt: q('Hai dãy khác một ô, dãy thứ ba khác bốn ô.', 'Two strings differ in one square, the third in four.'), text: q('Hai loài càng **họ gần** thì trình tự **DNA** và **protein** càng ít chỗ khác nhau.', 'The **closer the kin**, the fewer differences in their **DNA** and **proteins**.') },
              { svg: figCode, alt: q('Người, lá, vi khuẩn; cùng bốn chữ.', 'A person, a leaf, a germ; the same four letters.'), text: q('Từ vi khuẩn tới người đều làm bằng **tế bào**, dùng DNA và gần như **chung một bảng mã**.', 'From germs to people, all are made of **cells**, use DNA and share nearly **one code**.') }
          ] },
          { type: 'check', question: mc('b12ev-c2', 'predict',
            q('Cá heo có vây, có đuôi, sống ngoài biển. Đem gene của nó so với bốn con vật dưới đây. Nó họ gần con nào nhất?', 'A dolphin has fins and a tail and lives at sea. Compare its genes with the four animals below. Which is its closest relative?'),
            [
              [q('Cá mập, vì cùng dáng', 'Sharks, as they are shaped alike'), q('Cá mập thở bằng gì, cá heo thở bằng gì?', 'How does each of them breathe?')],
              [q('Cá ngừ, vì cùng ở biển', 'Tuna, as both live at sea'), q('Cùng nhà ở thì có cùng họ không?', 'Does sharing a home make you family?')],
              [q('Con bò, vì cùng là thú', 'Cows, as both are mammals'), q('Cá heo thở phổi, đẻ con, cho con bú.', 'Dolphins breathe air, give birth and feed milk.'), true],
              [q('Chim cánh cụt, vì đều bơi giỏi', 'Penguins, as both swim well'), q('Chim cánh cụt đẻ con hay đẻ trứng?', 'Do penguins give birth or lay eggs?')]
            ],
            q('Trong các loài đang sống, họ hàng gần nhất của cá voi và cá heo là hà mã. Bò cũng nằm trong nhóm lớn ấy.', 'Among living animals, the nearest kin of whales and dolphins is the hippo. Cows belong to that larger group too.'),
            { svg: figC2, alt: q('Cá heo và một đoạn gene.', 'A dolphin and a piece of gene.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figMouse, alt: q('Chuột, hai dãy gene giống nhau, người.', 'A mouse, two matching strings, a person.'), text: q('Chuột có gần hết các **gene tương ứng** với người. Nhờ vậy nghiên cứu ở chuột **giúp hiểu bệnh** ở người.', 'Mice have a **matching gene** for nearly all of ours, so studying them **helps explain** human illness.') },
              { svg: figVirus, alt: q('Một virus tách thành nhiều nhánh.', 'One virus branching into several.'), text: q('So gene các mẫu **virus**, người ta vẽ được **cây họ hàng** và biết dịch lan theo đường nào.', 'By comparing genes of **virus** samples, people draw a **family tree** and see how an outbreak spread.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hình chỉ vẽ vài ô chữ. Thật ra người ta so hàng nghìn tới hàng triệu chữ, rồi dùng máy tính để dựng cây họ hàng.', 'We drew a few letters. In reality thousands to millions are compared, and computers build the family tree.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai bộ xương, tầng đá, hai dãy gene.', 'Two sets of bones, rock layers, two strings.') },
        keyPoints: [
          { svg: figHomo, alt: q('Cùng kiểu xương.', 'One bone plan.'), text: q('Tương đồng: chung gốc, khác việc.', 'Homologous: same origin, different jobs.') },
          { svg: figBeds, alt: q('Tầng đá.', 'Layers.'), text: q('Hoá thạch: càng sâu càng cổ.', 'Fossils: deeper means older.') },
          { svg: figLetters, alt: q('Đếm chỗ khác.', 'Count differences.'), text: q('Gene càng ít chỗ khác, họ càng gần.', 'Fewer gene differences, closer kin.') }
        ],
        links: [
          { lesson: 'b12-dna', note: q('DNA của mọi loài dùng cùng bốn chữ nên mới so được.', 'All species write DNA with the same four letters, so we can compare.') },
          { lesson: 'b12-mutation', note: q('Đột biến để lại những chỗ khác nhau mà ta đếm.', 'Mutations leave the differences we count.') }
        ]
      },
      practice: {
        questions: [
          mc('b12ev-p1', 'find-error',
            q('Một bạn viết: “Tầng đá này không có hoá thạch sứa. Vậy hồi đó chắc chắn chưa có sứa.” Bạn nhầm ở đâu?', 'A classmate writes: “This rock layer has no jellyfish fossils. So there were surely no jellyfish then.” Where is the slip?'),
            [
              [q('Đá không giữ được xác con gì cả', 'Rock can never keep any animal'), q('Vỏ ốc trong đá thì sao?', 'What about shells in rock?')],
              [q('Sứa có xương rất cứng và bền', 'Jellyfish have hard, lasting bones'), q('Con sờ sứa thấy cứng hay mềm?', 'Is a jellyfish hard or soft?')],
              [q('Tầng đá nào cũng cùng một tuổi', 'All rock layers are the same age'), q('Bùn lắng xuống trước nằm ở đâu?', 'Where does the first mud to settle lie?')],
              [q('Con mềm rất hiếm khi hoá thạch', 'Soft animals seldom become fossils'), q('Không thấy chưa có nghĩa là không có.', 'Not found does not mean not there.'), true]
            ],
            q('Hoá thạch chỉ là vài trang còn sót của một cuốn sách rất dày. Vì vậy người ta phải ghép nó với xương và gene.', 'Fossils are a few surviving pages of a very thick book. That is why we join them with bones and genes.'),
            { svg: figP1, alt: q('Tầng đá có chỗ trống.', 'Rock layers with a gap.') }),
          mc('b12ev-p2', 'what-if',
            q('Trong đá chưa hề bị xáo trộn, nếu ai đó tìm ra xương thỏ nằm dưới cả những con cá đầu tiên thì sao?', 'In rock that was never disturbed, what if someone found rabbit bones lying below the very first fish?'),
            [
              [q('Chẳng sao, thỏ vốn đào hang sâu', 'No matter, rabbits dig deep holes'), q('Đề nói đá có bị xáo trộn không?', 'Does the question say the rock was disturbed?')],
              [q('Chứng tỏ cá là con của thỏ', 'It proves fish are rabbits’ children'), q('Nằm dưới nhau thì đã là mẹ con chưa?', 'Does lying below make a parent?')],
              [q('Thuyết tiến hoá sẽ gặp rắc rối to', 'Evolution would be in big trouble'), q('Thú không thể có trước tổ tiên của mình.', 'Mammals cannot come before their own ancestors.'), true],
              [q('Thuyết tiến hoá càng thêm chắc chắn', 'Evolution would be even more certain'), q('Thú có xương sống trên cạn xuất hiện trước hay sau cá?', 'Did land animals with backbones come before or after fish?')]
            ],
            q('Một ý khoa học tốt phải nói rõ thấy gì thì nó sai. Tới nay hàng triệu hoá thạch vẫn nằm đúng thứ tự.', 'A good scientific idea says what would prove it wrong. So far, millions of fossils still lie in the right order.'),
            { svg: figP2, alt: q('Xương nằm dưới cá trong tầng đá.', 'A bone below a fish in rock layers.') }),
          mc('b12ev-p3', 'explain',
            q('Phôi người được vài tuần tuổi có một cái đuôi nhỏ, rồi đuôi tiêu đi trước khi sinh. Vì sao lại mọc ra rồi bỏ?', 'A human embryo a few weeks old has a small tail, which is gone before birth. Why grow it and then lose it?'),
            [
              [q('Vì em bé cần có đuôi để bơi lội trong bụng mẹ mỗi ngày', 'The baby needs a tail to swim about inside its mother'), q('Lúc bé quẫy đạp mạnh nhất thì đuôi còn không?', 'When it kicks hardest, is the tail still there?')],
              [q('Vì ta thừa hưởng cách lớn lên của tổ tiên từng có đuôi', 'We inherited a way of growing from ancestors with tails'), q('Công thức cũ vẫn còn, chỉ thêm bước xoá đuôi.', 'The old recipe remains, with a step added to remove it.'), true],
              [q('Vì người mẹ ăn nhiều thịt của những con vật có đuôi', 'The mother ate a lot of meat from animals with tails'), q('Mẹ ăn chay thì phôi có đuôi không?', 'Would the embryo lack one if she ate no meat?')],
              [q('Vì phôi nào cũng phải thử hết hình dạng các con vật', 'Every embryo has to try out the shapes of all animals'), q('Phôi người có lúc nào mọc cánh không?', 'Does a human embryo ever grow wings?')]
            ],
            q('Xương cụt ở cuối lưng chính là phần còn lại của cái đuôi ấy.', 'The tailbone at the base of your back is what remains of that tail.'),
            { svg: figP3, alt: q('Phôi có đuôi, rồi em bé.', 'An embryo with a tail, then a child.') }),
          {
            id: 'b12ev-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ở một protein, cứ khoảng 20 triệu năm lại có thêm 1 chỗ khác giữa hai loài đã tách nhau. Hai loài nay khác 12 chỗ. Chúng tách nhau khoảng bao nhiêu triệu năm trước?', 'In one protein, about every 20 million years adds 1 difference between two species that split. Two species now differ in 12 places. About how many million years ago did they split?'),
            figure: { svg: figP4, alt: q('Hai dãy và đồng hồ.', 'Two strings and a clock.') },
            answer: 240, tolerance: 0, unit: q('triệu năm', 'million years'),
            commonErrors: [
              { value: 32, feedback: q('Con đã cộng. Mỗi chỗ khác cần bao lâu?', 'You added. How long does each difference take?') },
              { value: 12, feedback: q('Đó là số chỗ khác, chưa phải thời gian.', 'That is the number of differences, not a time.') }
            ],
            wrongFeedback: q('Một chỗ khác ứng với 20 triệu năm.', 'One difference stands for 20 million years.'),
            hint: q('Có 12 chỗ khác, vậy lấy 12 lần khoảng ấy.', 'There are 12 differences, so take that span 12 times.'),
            explain: q('12 × 20 = 240 (triệu năm). Đồng hồ này chạy không đều tuyệt đối, nên phải so thêm với tuổi hoá thạch.', '12 × 20 = 240 (million years). This clock is not perfectly steady, so it is checked against the ages of fossils.')
          },
          {
            id: 'b12ev-p5', type: 'order', kind: 'predict',
            prompt: q('Một con cá chết đã thành hoá thạch rồi nằm trong tay ta như thế nào? Xếp các bước.', 'How does a dead fish become a fossil and end up in our hands? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Xác chìm xuống đáy, bùn phủ kín', 'The body sinks and mud covers it') },
              { text: q('Thịt rữa hết, còn xương nằm trong bùn', 'The flesh rots, leaving bones in the mud') },
              { text: q('Khoáng chất thay dần phần xương', 'Minerals slowly replace the bone') },
              { text: q('Đất nâng lên, mưa gió bào lộ ra', 'Land rises; wind and rain lay it bare') }
            ],
            wrongFeedback: q('Nếu bùn không phủ nhanh thì chuyện gì xảy ra với cái xác?', 'What happens to the body if mud does not cover it soon?'),
            hint: q('Vùi, rữa, thay chất, lộ ra.', 'Bury, rot, replace, uncover.'),
            explain: q('Con nào cũng phải qua đủ các bước may mắn ấy, nên hoá thạch mới hiếm.', 'Each one needs all that luck, which is why fossils are rare.')
          },
          mc('b12ev-p6', 'compute',
            q('Một đoạn gene dài 500 chữ. Hai loài khác nhau 10 chữ. Hai đoạn giống nhau bao nhiêu phần trăm?', 'A piece of gene is 500 letters long. Two species differ in 10 letters. What per cent of it is alike?'),
            [
              [q('98%', '98%'), q('Giống 490 chữ, 490 : 500 = 98%.', '490 letters match, 490 : 500 = 98%.'), true],
              [q('2%', '2%'), q('Đó là phần khác hay phần giống?', 'Is that the part that differs or matches?')],
              [q('90%', '90%'), q('Con trừ 10 khỏi 100 hay khỏi 500?', 'Did you take 10 from 100 or from 500?')],
              [q('49%', '49%'), q('Con đang chia 490 cho mấy?', 'What did you divide 490 by?')]
            ],
            q('Người và tinh tinh giống nhau khoảng 98–99% ở những đoạn DNA so được với nhau.', 'Humans and chimps match in about 98–99% of the DNA that can be lined up.'),
            { svg: figP6, alt: q('Hai dãy khác nhau một ô.', 'Two strings that differ in one square.') })
        ]
      },
      apply: {
        intro: q('Vỏ ốc trên núi, hai bài văn sai giống nhau, và câu hỏi về ruột thừa.', 'A shell on a mountain, two essays with one slip, and a question about the appendix.'),
        questions: [
          mc('b12ev-a1', 'real-world',
            q('Đi leo núi, con thấy trên phiến đá có hình vỏ ốc biển rất rõ. Nơi này cách biển cả trăm cây số. Con nên làm gì?', 'On a mountain hike you see a clear sea shell shape in a slab of rock. The sea is a hundred kilometres away. What should you do?'),
            [
              [q('Chụp ảnh, ghi lại chỗ ấy, để yên rồi báo bảo tàng', 'Take a photo, note the place, leave it and tell a museum'), q('Biết nằm ở tầng nào thì mới đoán được tuổi.', 'Its layer is what tells its age.'), true],
              [q('Đục lấy mang về bày trong tủ kính cho cả nhà cùng xem', 'Chip it out and take it home to show in a glass case'), q('Mang đi rồi thì còn biết nó thuộc tầng nào không?', 'Once moved, can anyone tell its layer?')],
              [q('Kệ nó, chắc là có người ăn ốc xong rồi vứt vỏ lại', 'Ignore it, somebody ate snails there and left the shell'), q('Vỏ ốc mới vứt có nằm liền trong đá không?', 'Would a fresh shell be locked inside the rock?')],
              [q('Lấy sơn tô lên cho rõ, để người đi sau dễ nhìn hơn', 'Paint over it so the next hikers can see it better'), q('Sơn có làm hỏng những nét nhỏ không?', 'Might paint spoil the fine details?')]
            ],
            q('Có vỏ ốc biển trên núi vì chỗ đó xưa là đáy biển, rồi đất được nâng lên. Ở nước ta, đá vôi miền Bắc có nhiều hoá thạch như vậy.', 'Sea shells sit on mountains because the place was once a sea floor that was pushed up. In Viet Nam the northern limestone holds many such fossils.'),
            { svg: figA1, alt: q('Vỏ ốc trong núi đá.', 'A shell in a rocky mountain.') }),
          mc('b12ev-a2', 'connect',
            q('Ba bạn nộp bài văn. Hai bài cùng viết sai một chữ rất lạ, ở đúng cùng một chỗ. Cô đoán hai bài ấy chép từ một bản. Giống ý nào trong bài?', 'Three pupils hand in essays. Two have the same odd spelling slip in the same place. The teacher guesses both came from one copy. Which idea here is like that?'),
            [
              [q('Cánh bướm và cánh chim cùng để bay', 'Butterfly and bird wings both fly'), q('Hai cánh ấy có chép từ một gốc không?', 'Do those wings come from one source?')],
              [q('Tầng đá càng sâu thì càng cổ', 'Deeper layers of rock are older'), q('Trong chuyện này có gì xếp chồng lên nhau không?', 'Is anything stacked up here?')],
              [q('Cánh chim kiwi không dùng để bay', 'Kiwi wings are not used for flying'), q('Chữ sai ấy có phải cơ quan bị bỏ không?', 'Is the slip an unused organ?')],
              [q('Cùng nét lạ trong gene thì chung gốc', 'Same odd gene marks, same source'), q('Nét lạ giống hệt nhau khó mà do tình cờ.', 'Identical odd marks are hardly chance.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hai bạn có thể nhìn bài nhau, còn hai loài đã tách nhau thì hầu như không chép gene của nhau.', 'The picture breaks at one point: pupils can peek at each other, while species that have split hardly ever copy genes across.'),
            { svg: figA2, alt: q('Ba bài văn, hai bài cùng một chỗ đỏ.', 'Three essays, two with the same red mark.') }),
          {
            id: 'b12ev-a3', type: 'open', kind: 'explain',
            prompt: q('Em con nghe nói ruột thừa và xương cụt là “đồ thừa”. Em hỏi: “Vậy cắt bỏ hết cho nhẹ người được không?” Con trả lời sao?', 'Your little brother hears that the appendix and tailbone are “leftovers”. He asks: “So can we cut them all out?” What do you say?'),
            figure: { svg: figA3, alt: q('Một người có chấm đỏ và em bé.', 'A person with a red dot, and a child.') },
            points: [
              q('Dấu vết cũ không có nghĩa là vô dụng.', 'A leftover is not the same as useless.'),
              q('Xương cụt giữ cơ, ruột thừa có mô miễn dịch.', 'The tailbone anchors muscles; the appendix has immune tissue.'),
              q('Chỉ mổ khi có bệnh và bác sĩ bảo cần.', 'Operate just when ill and a doctor says so.')
            ],
            model: q('Không nên em ạ. Gọi là dấu vết vì nó không còn làm việc cũ, chứ không phải bỏ đi được. Xương cụt là chỗ bám của nhiều cơ, giúp mình ngồi. Ruột thừa có mô giúp chống vi khuẩn. Mổ lúc đang khoẻ thì vừa đau vừa có rủi ro. Chỉ khi viêm ruột thừa, bác sĩ mới phải cắt.', 'No. It is called a leftover because it no longer does its old job, not because we can throw it away. The tailbone holds many muscles and helps us sit. The appendix has tissue that helps fight germs. Surgery while healthy hurts and carries risk. Doctors take the appendix out when it is inflamed.'),
            explain: q('Đau bụng dồn về phía dưới bên phải, kèm sốt hay nôn, thì báo người lớn đưa đi viện ngay. Đừng tự uống thuốc giảm đau rồi chờ.', 'If tummy pain settles low on the right side, with fever or vomiting, tell an adult and go to hospital at once. Do not take painkillers and wait.')
          }
        ],
        mission: q('Lần sau đi chợ, nhìn chân gà, chân lợn, chân ếch. Tìm xem đâu là cổ tay, đâu là ngón. Vẽ lại một cái rồi tô các xương giống nhau cùng một màu.', 'Next time at the market, look at the feet of a chicken, a pig and a frog. Find the wrist and the toes. Draw one and colour matching bones the same.')
      },
      review: {
        cards: [
          { id: 'b12ev-r1', front: q('Cơ quan tương đồng là gì?', 'What are homologous structures?'), back: q('Chung nguồn gốc, cùng kiểu cấu tạo, có thể khác việc.', 'Same origin and plan, perhaps different jobs.') },
          { id: 'b12ev-r2', front: q('Cơ quan tương tự là gì?', 'What are analogous structures?'), back: q('Cùng việc nhưng khác nguồn gốc.', 'Same job, different origins.') },
          { id: 'b12ev-r3', front: q('Tầng đá sâu hơn thì hoá thạch thế nào?', 'What of fossils in deeper layers?'), back: q('Cổ hơn, nếu đá chưa bị đảo lộn.', 'Older, if the rock was not disturbed.') },
          { id: 'b12ev-r4', front: q('So DNA để làm gì?', 'Why compare DNA?'), back: q('Càng ít chỗ khác thì họ càng gần.', 'Fewer differences mean closer kin.') },
          { id: 'b12ev-r5', front: q('Vì sao hoá thạch hiếm?', 'Why are fossils rare?'), back: q('Xác phải được vùi nhanh trước khi rữa.', 'A body must be buried fast, before it rots.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
