/* Lesson: b12-tree — Tiến hoá lớn và cây phát sinh chủng loại (Sinh học 12, Bài 22). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-tree/life-lab'].model, D = M.draw;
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
  var BL = '#60a5fa', OR = '#fb923c', GN = '#16a34a', RD = '#dc2626', VI = '#c4b5fd';
  function tri(p, c) { return '<path d="' + p + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bird(x, y, k, c, h) {
    return path('M' + (x - 3 * k) + ',' + (y + 14 * k) + ' V' + (y + 24 * k) + ' M' + (x + 5 * k) + ',' + (y + 14 * k) + ' V' + (y + 24 * k), INK, 3) + tri('M' + (x - 30 * k) + ',' + (y - 8 * k) + ' Q' + x + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + (y - 4 * k) + ' Q' + (x + 14 * k) + ',' + (y + 15 * k) + ' ' + (x - 4 * k) + ',' + (y + 15 * k) + ' Q' + (x - 20 * k) + ',' + (y + 12 * k) + ' ' + (x - 30 * k) + ',' + (y - 8 * k) + ' Z', c) + tri('M' + (x + 18 * k) + ',' + (y - 12 * k - h * k) + ' L' + (x + 38 * k) + ',' + (y - 9 * k) + ' L' + (x + 18 * k) + ',' + (y - 12 * k + h * k) + ' Z', '#facc15') + dot(x + 12 * k, y - 12 * k, 10 * k, c) + '<circle cx="' + (x + 15 * k) + '" cy="' + (y - 14 * k) + '" r="2" fill="' + INK + '"/>';
  }
  function dog(x, y, k, c) { return path('M' + (x - 18 * k) + ',' + (y + 8 * k) + ' V' + (y + 28 * k) + ' M' + (x + 12 * k) + ',' + (y + 8 * k) + ' V' + (y + 28 * k), INK, 5 * k + 1) + path('M' + (x - 22 * k) + ',' + (y - 4 * k) + ' Q' + (x - 34 * k) + ',' + (y - 10 * k) + ' ' + (x - 32 * k) + ',' + (y - 22 * k), c, 6 * k) + tri('M' + (x - 24 * k) + ',' + (y - 8 * k) + ' H' + (x + 16 * k) + ' V' + (y + 12 * k) + ' H' + (x - 24 * k) + ' Z', c) + tri('M' + (x + 10 * k) + ',' + (y - 12 * k) + ' L' + (x + 14 * k) + ',' + (y - 34 * k) + ' L' + (x + 22 * k) + ',' + (y - 24 * k) + ' L' + (x + 40 * k) + ',' + (y - 16 * k) + ' L' + (x + 38 * k) + ',' + (y - 6 * k) + ' L' + (x + 16 * k) + ',' + (y - 2 * k) + ' Z', c) + '<circle cx="' + (x + 23 * k) + '" cy="' + (y - 17 * k) + '" r="2" fill="' + INK + '"/>'; }
  function minnow(x, y, k, c) { return tri('M' + (x - 18 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + y + ' L' + (x + 21 * k) + ',' + (y - 8 * k) + ' V' + (y + 8 * k) + ' L' + (x + 12 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y + 14 * k) + ' ' + (x - 18 * k) + ',' + y + ' Z', c); }
  function tick(x, y) { return path('M' + (x - 12) + ',' + y + ' L' + (x - 2) + ',' + (y + 10) + ' L' + (x + 14) + ',' + (y - 10), GN, 7); }
  function no(x, y) { return path('M' + (x - 10) + ',' + (y - 10) + ' L' + (x + 10) + ',' + (y + 10) + ' M' + (x + 10) + ',' + (y - 10) + ' L' + (x - 10) + ',' + (y + 10), RD, 6); }
  function bush(x, y) { return path('M' + x + ',' + (y + 8) + ' V' + (y + 28), '#92400e', 6) + dot(x, y, 15, '#22c55e'); }
  function croc(x, y, k) { return path('M' + (x - 18 * k) + ',' + (y + 8 * k) + ' V' + (y + 18 * k) + ' M' + (x + 8 * k) + ',' + (y + 8 * k) + ' V' + (y + 18 * k), '#15803d', 7 * k) + tri('M' + (x - 58 * k) + ',' + (y + 12 * k) + ' Q' + (x - 36 * k) + ',' + (y - 10 * k) + ' ' + (x - 10 * k) + ',' + (y - 10 * k) + ' L' + (x + 16 * k) + ',' + (y - 10 * k) + ' L' + (x + 20 * k) + ',' + (y - 15 * k) + ' L' + (x + 28 * k) + ',' + (y - 8 * k) + ' L' + (x + 58 * k) + ',' + (y - 3 * k) + ' L' + (x + 58 * k) + ',' + (y + 5 * k) + ' L' + (x + 20 * k) + ',' + (y + 10 * k) + ' Q' + (x - 20 * k) + ',' + (y + 14 * k) + ' ' + (x - 58 * k) + ',' + (y + 12 * k) + ' Z', '#4ade80') + path('M' + (x + 28 * k) + ',' + (y + 2 * k) + ' H' + (x + 54 * k), INK, 2) + '<circle cx="' + (x + 20 * k) + '" cy="' + (y - 8 * k) + '" r="2.4" fill="' + INK + '"/>'; }
  function dino(x, y, k) { return path('M' + (x - 4 * k) + ',' + (y + 14 * k) + ' V' + (y + 38 * k) + ' H' + (x + 6 * k), '#a16207', 8 * k) + tri('M' + (x - 50 * k) + ',' + (y + 18 * k) + ' Q' + (x - 24 * k) + ',' + (y - 4 * k) + ' ' + (x + 2 * k) + ',' + (y - 10 * k) + ' L' + (x + 8 * k) + ',' + (y - 34 * k) + ' H' + (x + 38 * k) + ' V' + (y - 16 * k) + ' H' + (x + 20 * k) + ' Q' + (x + 18 * k) + ',' + (y + 18 * k) + ' ' + (x - 4 * k) + ',' + (y + 20 * k) + ' Q' + (x - 26 * k) + ',' + (y + 14 * k) + ' ' + (x - 50 * k) + ',' + (y + 18 * k) + ' Z', '#d6a55c') + path('M' + (x + 16 * k) + ',' + y + ' L' + (x + 26 * k) + ',' + (y + 5 * k), INK, 3) + '<circle cx="' + (x + 17 * k) + '" cy="' + (y - 27 * k) + '" r="2.4" fill="' + INK + '"/>'; }
  function fork(x, y, c) { return path('M' + x + ',' + (y + 40) + ' V' + (y + 24) + ' M' + (x - 18) + ',' + y + ' V' + (y + 24) + ' H' + (x + 18) + ' V' + y, c || INK, 5); }
  function cell(x, y, r, n) { return dot(x, y, r, '#bbf7d0') + (n ? dot(x, y, r * 0.42, VI) : path('M' + (x - r * 0.4) + ',' + y + ' H' + (x + r * 0.4), INK, 3)); }
  function bub(l) { return l.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>'; }).join(''); }

  var figHook = card(croc(100, 62, 1) + sep(178) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figFirst = card(dots([[52, 48], [74, 72], [48, 82], [80, 44]], '#fde68a') + go(100, 62, 126, 62, INK) + path('M144,40 Q162,50 144,62 Q126,74 144,86', '#7c3aed', 6) + go(166, 62, 192, 62, INK) + cell(224, 62, 20, false) + sep(262) + cell(292, 46, 13, false) + cell(326, 46, 13, false) + cell(292, 84, 13, false) + cell(326, 84, 13, false), 126);
  var figOxy = card(sun(64, 44) + dots([[46, 96], [70, 96], [94, 96]], '#14b8a6') + go(112, 80, 140, 64, INK) + bub([[158, 38], [180, 54], [160, 74], [184, 86], [174, 28]]) + sep(208) + cell(244, 62, 24, true) + sep(284) + tick(318, 62), 126);
  var figLand = card(minnow(62, 74, 1.2, OR) + path('M38,100 H98', '#38bdf8', 6) + sep(112) + dino(166, 62, 0.85) + sep(212) + path('M268,24 L240,60', ORANGE, 8) + dot(236, 68, 11, '#78716c') + sep(286) + dog(312, 64, 0.6, OR), 126);

  /* learning part 2 */
  var figFork = card(path('M58,34 V62 H110 V34 M84,62 V88 H162 V34 M124,88 V106', INK, 6) + dot(84, 62, 10, OR) + dot(124, 88, 10, BL) + sep(196) + dot(222, 44, 10, OR) + big(280, 53, '=', INK, 30) + big(326, 53, '1', INK, 28) + dot(222, 84, 10, BL) + big(280, 93, '=', INK, 30) + big(326, 93, '1', INK, 28), 126);
  var figRead = card(fork(74, 38, GN) + path('M74,78 V92 H134 V38 M104,92 V104', INK, 5) + sep(166) + path('M200,38 V92 H266 M248,38 V62 H284 V38 M266,62 V92 M233,92 V104', INK, 5) + path('M248,38 V62 H284 V38', GN, 5) + big(328, 84, '=', INK, 40), 126);
  var figHuman = card(path('M58,44 V70 H112 V44 M85,70 V104', INK, 6) + dot(112, 32, 10, '#a16207') + dot(58, 32, 10, '#fcd9b6') + sep(148) + '<path d="M182,28 H222 L236,52 L216,72 L206,102 L190,96 L186,64 L170,48 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + go(238, 40, 268, 32, INK) + go(238, 62, 268, 66, INK) + sep(284) + man(322), 126);

  /* where you meet it */
  var figCoal = card(bush(52, 44) + bush(84, 44) + sep(112) + '<rect x="128" y="24" width="66" height="26" fill="#d6a55c" stroke="' + INK + '" stroke-width="2.5"/><rect x="128" y="50" width="66" height="22" fill="#1f2937" stroke="' + INK + '" stroke-width="2.5"/><rect x="128" y="72" width="66" height="28" fill="#a16207" stroke="' + INK + '" stroke-width="2.5"/>' + sep(210) + tri('M224,86 L240,58 L262,52 L278,72 L270,94 L238,98 Z', '#374151') + sep(292) + fire(322, 92, 1.1), 126);
  var figDrug = card(path('M58,44 V66 H112 V44 M85,66 V88 H160 V44 M122,88 V106', INK, 5) + dot(58, 34, 9, GN) + dot(112, 34, 9, GN) + dot(160, 34, 9, '#94a3b8') + sep(192) + leaf(236, 62) + sep(280) + '<rect x="298" y="48" width="48" height="24" rx="12" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + path('M322,48 V72', INK, 3), 126);

  /* questions */
  var figC1 = card(path('M40,62 H214', INK, 5) + dots([[52, 62], [78, 62], [104, 62], [130, 62], [156, 62]], '#14b8a6') + minnow(204, 40, 0.9, OR) + sep(238) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(path('M52,44 V94 H142 M100,44 V68 H184 V44 M142,68 V94 M97,94 V106', INK, 5) + big(52, 36, 'L', INK, 24) + big(100, 36, 'S', INK, 24) + big(184, 36, 'C', INK, 24) + sep(222) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(dino(84, 60, 1) + sep(142) + man(180) + sep(218) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(dot(74, 66, 30, '#60a5fa') + path('M150,22 L190,50', ORANGE, 8) + dot(142, 18, 9, '#78716c') + go(168, 74, 204, 92, INK) + sep(230) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(bird(62, 50, 0.8, BL, 5) + sep(108) + '<path d="M152,40 Q132,26 120,50 Q134,50 140,64 Q148,58 152,68 Q156,58 164,64 Q170,50 184,50 Q172,26 152,40 Z" fill="#64748b" stroke="' + INK + '" stroke-width="3"/>' + sep(196) + '<path d="M226,58 L202,30 Q206,66 222,78 L230,94 L238,76 Q256,64 262,30 L236,56 L242,40 L228,46 Z" fill="#d6a55c" stroke="' + INK + '" stroke-width="3"/>' + sep(276) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(path('M40,62 H262', INK, 6) + path('M40,46 V78 M262,46 V78', INK, 6) + dot(246, 62, 9, OR) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M62,40 V66 H116 V40 M89,66 V104', INK, 6) + dot(62, 30, 9, '#fcd9b6') + dot(116, 30, 9, '#a16207') + sep(154) + kid(194, 30, 1) + sep(236) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(path('M72,104 V58', '#92400e', 11) + path('M72,58 L56,34 M72,58 L88,34', GN, 6) + dot(56, 30, 9, OR) + dot(90, 30, 9, OR) + path('M60,70 H84', RD, 6) + sep(136) + path('M172,104 V62', '#92400e', 14) + path('M196,104 V62', '#a16207', 14) + sep(232) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(man(60) + tile(86, 26, 42, 28, '#bfdbfe') + tile(150, 26, 42, 28, '#bfdbfe') + man(216) + sep(250) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(man(62) + sep(96) + germ(144, 62, 16) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(cell(58, 62, 16, false) + go(80, 62, 100, 62, INK) + cell(124, 62, 16, true) + go(146, 62, 166, 62, INK) + minnow(192, 62, 0.9, OR) + sep(222) + fork(268, 40, GN) + path('M268,80 V94 H326 V40', INK, 5), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-tree',
    version: 1,
    minutes: 45,
    summary: q('Sự sống bắt đầu từ tế bào đơn giản rồi rẽ nhánh suốt hơn ba tỉ năm. Muốn biết ai họ gần ai, tìm chỗ rẽ chung gần ngọn nhất.', 'Life began with simple cells and has branched for over three billion years. To see who is close to whom, find the shared fork nearest the tips.'),
    terms: [q('tiến hoá lớn', 'macroevolution'), q('cây phát sinh chủng loại', 'phylogenetic tree'), q('tổ tiên chung', 'common ancestor'), q('đại tuyệt chủng', 'mass extinction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Kim Dung Trần', verified: '2026-12-27', title: q('Sinh học 12, Bài 22: Tiến hoá lớn', 'Grade 12 biology: macroevolution (Vietnamese)'), url: 'https://www.youtube.com/watch?v=L-muAeqm9-M' },
      { kind: 'video', lang: 'en', source: 'CrashCourse', verified: '2026-12-27', title: q('Dòng thời gian của sự sống (tiếng Anh)', 'Evolutionary History: The Timeline of Life'), url: 'https://www.youtube.com/watch?v=4mxJbgdiyIY' }
    ],
    steps: {
      hook: {
        scenario: q('Cá sấu có vảy, bò sát đất, đẻ trứng, phơi nắng cho ấm. Người ta đem gene và xương của nó so với ba con: thằn lằn, rắn và gà.', 'A crocodile has scales, crawls low, lays eggs and basks to warm up. Its genes and bones were compared with three animals: a lizard, a snake and a hen.'),
        prompt: q('Con nào họ gần cá sấu nhất?', 'Which is the crocodile’s closest kin?'),
        figure: { svg: figHook, alt: q('Một con cá sấu.', 'A crocodile.') },
        options: [
          { text: q('Con thằn lằn', 'The lizard') },
          { text: q('Con rắn', 'The snake') },
          { text: q('Con gà', 'The hen') }
        ],
        answer: 2,
        reveal: q('Gà! Cá sấu và chim chung một tổ tiên sống khoảng 250 triệu năm trước. Tổ tiên chung với thằn lằn và rắn thì cổ hơn nữa. Cá sấu có tim bốn ngăn như chim, biết làm tổ và trông con. Trông giống nhau chưa chắc đã là họ gần.', 'The hen! Crocodiles and birds share an ancestor from about 250 million years ago. The one shared with lizards and snakes is older still. Crocodiles have a four-chambered heart like birds, build nests and guard their young. Looking alike does not mean close kin.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-tree/life-lab',
        tasks: [
          { id: 'b12tr-t1', auto: true, text: q('Mở Chuyện lúc nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open When was it. Get 4 cases right on the first guess.') },
          { id: 'b12tr-t2', auto: true, text: q('Mở Đọc cây. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Read the tree. Get 4 cases right on the first guess.') },
          { id: 'b12tr-t3', auto: false, text: q('Vẽ cây gia đình: ông bà, bố mẹ, con, anh chị em họ. Con chung chỗ rẽ với ai gần nhất? Làm xong thì đánh dấu.', 'Draw your family tree: grandparents, parents, you, cousins. Whose fork is nearest to yours? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ba tỉ rưỡi năm đầu', 'The long beginning'), items: [
              { svg: figFirst, alt: q('Chất đơn giản, chuỗi dài, tế bào, rồi nhiều tế bào.', 'Simple stuff, a long chain, a cell, then many cells.'), text: q('Chất đơn giản ghép thành **chuỗi dài**, rồi có màng bao lại. Đó là **tế bào đầu tiên**, chưa có nhân.', 'Simple stuff joined into **long chains**, then a skin closed round them: the **first cells**, with no nucleus.') },
              { svg: figOxy, alt: q('Nắng, vi khuẩn lam, bọt oxygen, tế bào có nhân.', 'Sun, blue-green bacteria, oxygen bubbles, a cell with a nucleus.'), text: q('**Vi khuẩn lam** quang hợp thả ra **oxygen**. Về sau mới có tế bào **có nhân** và cơ thể nhiều tế bào.', '**Blue-green bacteria** gave off **oxygen**. Later came cells **with a nucleus** and bodies of many cells.') },
              { svg: figLand, alt: q('Cá, khủng long, thiên thạch, thú.', 'Fish, a dinosaur, a space rock, a mammal.'), text: q('Sự sống từ biển **lên cạn**. Sau mỗi **đại tuyệt chủng**, nhóm khác lại đông lên.', 'Life moved from the sea **onto land**. After each **mass extinction**, other groups spread.') }
          ] },
          { type: 'check', question: mc('b12tr-c1', 'explain',
            q('Sự sống có từ khoảng 3 500 triệu năm trước. Vậy mà con vật to nhìn được bằng mắt chỉ mới có khoảng 600 triệu năm. Vì sao lâu thế?', 'Life began about 3 500 million years ago. Yet animals big enough to see are just about 600 million years old. Why did it take so long?'),
            [
              [q('Vì hồi đó con vật to vẫn có nhưng chúng thích trốn dưới đá', 'Big animals were there but they liked to hide under rocks'), q('Nếu có thì hoá thạch của chúng đâu?', 'If so, where are their fossils?')],
              [q('Vì phải chờ oxygen tích đủ và tế bào học cách sống chung', 'Oxygen had to build up and cells had to learn to live together'), q('Cơ thể to cần nhiều năng lượng và nhiều tế bào chia việc.', 'A large body needs energy and cells sharing the work.'), true],
              [q('Vì mỗi loài phải đợi đúng tới lượt của mình mới được sinh ra', 'Each species had to wait for its own turn to be born'), q('Có ai xếp hàng cho các loài không?', 'Was anyone lining the species up?')],
              [q('Vì lúc ấy Trái Đất chưa có nước nên con vật không uống được', 'Earth had no water yet, so animals had nothing to drink'), q('Những tế bào đầu tiên sống ở đâu?', 'Where did the first cells live?')]
            ],
            q('Hơn ba phần tư lịch sử sự sống chỉ có sinh vật tí hon. Các nhà khoa học vẫn đang tranh luận xem oxygen góp bao nhiêu phần.', 'For over three quarters of its history life was tiny. Scientists still debate how large a part oxygen played.'),
            { svg: figC1, alt: q('Dây thời gian, con cá ở cuối.', 'A time line with a fish at the end.') }) },
          { type: 'chain', title: q('Đọc cây họ hàng', 'Reading the family tree'), items: [
              { svg: figFork, alt: q('Mỗi chấm ở chỗ rẽ là một tổ tiên.', 'Each dot at a fork is one ancestor.'), text: q('Mỗi **ngọn** là một loài. Mỗi **chỗ rẽ** là một **tổ tiên chung** của các ngọn phía trên.', 'Each **tip** is a species. Each **fork** is a **common ancestor** of the tips above it.') },
              { svg: figRead, alt: q('Hai cây xoay khác nhau nhưng nghĩa như nhau.', 'Two trees turned differently mean the same.'), text: q('Xoay các cành quanh **chỗ rẽ**, cây vẫn **cùng một nghĩa**. Đừng nhìn ai đứng cạnh ai.', 'Spin branches round a **fork** and the tree **means the same**. Ignore who stands beside whom.') },
              { svg: figHuman, alt: q('Người và tinh tinh rẽ nhau; từ châu Phi đi ra.', 'Humans and chimps fork; out of Africa.'), text: q('Loài người là **một ngọn** trong nhóm vượn, xuất hiện ở **châu Phi** rồi đi khắp nơi.', 'Humans are **one tip** among the apes. We arose in **Africa** and spread everywhere.') }
          ] },
          { type: 'check', question: mc('b12tr-c2', 'predict',
            q('L là thằn lằn, S là cá sấu, C là chim. L vẽ sát S, nhưng S và C chung chỗ rẽ phía trên. Cá sấu họ gần ai hơn?', 'L is a lizard, S a crocodile, C a bird. L is drawn beside S, but S and C share the upper fork. Who is the crocodile closer to?'),
            [
              [q('Thằn lằn, vì đứng gần nhau', 'The lizard, as it stands nearer'), q('Quay hai cành quanh chỗ rẽ thì ai đứng cạnh ai?', 'Spin the branches at a fork: who is next to whom?')],
              [q('Thằn lằn, vì cùng có vảy', 'The lizard, as both have scales'), q('Vảy có từ tổ tiên chung của cả ba không?', 'Did the ancestor of all three have scales?')],
              [q('Chim, vì chỗ rẽ chung mới hơn', 'The bird, as their fork is newer'), q('Chỗ rẽ càng sát ngọn thì tách nhau càng muộn.', 'The nearer the tips, the later the split.'), true],
              [q('Bằng nhau, vì cùng một cây', 'Equal, as it is all one tree'), q('Từ cá sấu đi xuống gặp chỗ rẽ nào trước?', 'Going down from the crocodile, which fork comes first?')]
            ],
            q('Vì vậy nhiều nhà khoa học nói: chim chính là khủng long còn sống tới hôm nay.', 'That is why many scientists say birds are dinosaurs that are still alive today.'),
            { svg: figC2, alt: q('Cây ba ngọn L, S, C.', 'A tree with tips L, S and C.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figCoal, alt: q('Rừng cổ, vỉa than, cục than, lửa.', 'An old forest, a coal seam, a lump, a fire.'), text: q('Nhiều **than đá** là rừng cây bị vùi từ khoảng **300 triệu năm** trước.', 'Much **coal** is forest buried about **300 million years** ago.') },
              { svg: figDrug, alt: q('Hai loài họ gần cùng có chất làm thuốc.', 'Two close species share a drug substance.'), text: q('Cây nào có chất làm **thuốc**, người ta tìm tiếp ở các loài **họ gần** của nó.', 'When a plant yields a **drug**, people look next among its **close kin**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Cây trong bài chỉ có vài ngọn. Cây thật có hàng triệu ngọn, và được vẽ lại mỗi khi có gene hay hoá thạch mới.', 'Our tree has a few tips. The real one has millions and is redrawn whenever new genes or fossils turn up.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Từ tế bào tới cá, và cách đọc cây.', 'From cells to fish, and how to read a tree.') },
        keyPoints: [
          { svg: figOxy, alt: q('Oxygen.', 'Oxygen.'), text: q('Vi khuẩn lam thả oxygen, mở đường cho động vật.', 'Blue-green bacteria made oxygen, opening the way for animals.') },
          { svg: figFork, alt: q('Chỗ rẽ.', 'A fork.'), text: q('Chỗ rẽ là tổ tiên chung.', 'A fork is a common ancestor.') },
          { svg: figRead, alt: q('Xoay cành.', 'Turn it.'), text: q('Nhìn chỗ rẽ, đừng nhìn ai đứng cạnh.', 'Look at forks, not at neighbours.') }
        ],
        links: [
          { lesson: 'b12-synthesis', note: q('Tiến hoá nhỏ cộng dồn rất lâu thành tiến hoá lớn.', 'Small steps added over ages make large-scale evolution.') },
          { lesson: 'b12-evidence', note: q('Muốn vẽ cây phải có hoá thạch, xương và gene.', 'Drawing the tree needs fossils, bones and genes.') }
        ]
      },
      practice: {
        questions: [
          mc('b12tr-p1', 'find-error',
            q('Phim chiếu cảnh người tiền sử cầm giáo đánh nhau với khủng long bạo chúa. Phim sai ở đâu?', 'A film shows cave people with spears fighting a tyrannosaur. What is wrong?'),
            [
              [q('Khủng long bạo chúa chỉ ăn cỏ', 'Tyrannosaurs ate just grass'), q('Răng của nó nhọn hay bẹt?', 'Were its teeth sharp or flat?')],
              [q('Người tiền sử hồi đó chưa biết làm giáo', 'Cave people of that time could not make spears'), q('Trong bảo tàng có mũi giáo đá không?', 'Are there stone spear points in museums?')],
              [q('Khủng long chỉ sống dưới biển', 'Dinosaurs lived just in the sea'), q('Nó có chân để làm gì?', 'Then why did it have legs?')],
              [q('Hai bên cách nhau hơn 60 triệu năm', 'Over 60 million years lie between them'), q('Lúc có người thì khủng long đã mất từ lâu.', 'They were long gone before people appeared.'), true]
            ],
            q('Thật ra khủng long bạo chúa sống gần thời chúng ta hơn là gần thời khủng long phiến sừng Stegosaurus.', 'In fact the tyrannosaur lived closer in time to us than to Stegosaurus.'),
            { svg: figP1, alt: q('Khủng long và người.', 'A dinosaur and a person.') }),
          mc('b12tr-p2', 'what-if',
            q('Khoảng 66 triệu năm trước, một thiên thạch lớn đâm xuống Trái Đất. Nếu nó bay trượt qua thì hôm nay có thể ra sao?', 'About 66 million years ago a huge space rock struck Earth. If it had missed, what might today look like?'),
            [
              [q('Y như bây giờ, không có gì khác đi dù chút ít', 'Just as now, with nothing at all different'), q('Ai chiếm chỗ của khủng long sau khi chúng mất?', 'Who took the dinosaurs’ place?')],
              [q('Người đã xuất hiện sớm hơn nhiều', 'People would have come much sooner'), q('Khi khủng long còn đông, thú to bằng nào?', 'How big were mammals beside the dinosaurs?')],
              [q('Thú có lẽ vẫn bé, có thể không có người', 'Mammals might be small; perhaps no people'), q('Thú nhờ có chỗ trống mới đa dạng nhanh.', 'Empty places let mammals spread fast.'), true],
              [q('Mọi sự sống sẽ biến mất hoàn toàn', 'All life would vanish completely'), q('Thiên thạch bay trượt thì ai gặp hại?', 'If the rock misses, who is harmed?')]
            ],
            q('Tiến hoá không có đích định sẵn. Đại tuyệt chủng xoá nhóm này, mở đường cho nhóm khác.', 'Evolution has no set goal. A mass extinction wipes out one group and opens the way for another.'),
            { svg: figP2, alt: q('Thiên thạch bay qua Trái Đất.', 'A space rock passing Earth.') }),
          mc('b12tr-p3', 'explain',
            q('Chim, dơi và thằn lằn bay thời khủng long đều có cánh. Trên cây sự sống, chúng nằm ở ba cành xa nhau. Vì sao?', 'Birds, bats and the flying reptiles of dinosaur times all have wings. On the tree of life they sit on three distant branches. Why?'),
            [
              [q('Vì người vẽ cây đã xếp nhầm chỗ, đáng lẽ chúng phải chung một cành', 'Whoever drew the tree slipped; they all belong on one branch'), q('Cánh ba con căng bằng thứ gì? Có giống nhau không?', 'What stretches each wing? Is it the same?')],
              [q('Vì cánh đã xuất hiện ba lần riêng rẽ, từ chi trước không cánh', 'Wings arose three separate times from wingless front limbs'), q('Dơi căng da giữa các ngón, chim dùng lông vũ.', 'Bats stretch skin between fingers; birds use feathers.'), true],
              [q('Vì ba loài ấy trao đổi cánh cho nhau khi sống chung một nơi', 'The three swapped wings when they lived in the same place'), q('Có con nào cho con khác bộ phận được không?', 'Can one animal hand a body part to another?')],
              [q('Vì loài nào biết bay thì phải tách ra một cành cho thật xa', 'Any animal that can fly must move to a faraway branch'), q('Cây xếp theo việc biết làm hay theo tổ tiên?', 'Is the tree sorted by skill or by ancestry?')]
            ],
            q('Giống nhau vì sống giống nhau gọi là tiến hoá hội tụ. Muốn vẽ cây đúng phải dùng nét chung gốc và gene.', 'Alike through living alike is called convergent evolution. A correct tree needs shared-origin traits and genes.'),
            { svg: figP3, alt: q('Ba con vật có cánh.', 'Three winged animals.') }),
          {
            id: 'b12tr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lấy sợi dây 460 cm làm tuổi Trái Đất: 4 600 triệu năm. Khủng long đầu tiên xuất hiện 230 triệu năm trước. Chỗ đó cách đầu dây “hôm nay” bao nhiêu xăng-ti-mét?', 'Let a 460 cm string stand for Earth’s age, 4 600 million years. The first dinosaurs appeared 230 million years ago. How many centimetres from the “today” end is that?'),
            figure: { svg: figP4, alt: q('Sợi dây có chấm cam.', 'A string with an orange dot.') },
            answer: 23, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 437, feedback: q('Đó là khoảng cách từ đầu dây bên kia.', 'That is the distance from the other end.') },
              { value: 2300, feedback: q('Con đã nhân. Mỗi xăng-ti-mét là bao nhiêu triệu năm?', 'You multiplied. How many million years is a centimetre?') }
            ],
            wrongFeedback: q('4 600 triệu năm chia đều cho 460 cm.', 'Share 4 600 million years over 460 cm.'),
            hint: q('Mỗi xăng-ti-mét là 10 triệu năm.', 'Each centimetre is 10 million years.'),
            explain: q('4 600 : 460 = 10 (triệu năm mỗi cm). 230 : 10 = 23 (cm). Người hiện đại chỉ chiếm chưa tới nửa mi-li-mét cuối.', '4 600 : 460 = 10 (million years per cm). 230 : 10 = 23 (cm). Modern humans fill less than the last half millimetre.')
          },
          {
            id: 'b12tr-p5', type: 'order', kind: 'predict',
            prompt: q('Xếp các mốc của sự sống từ xưa tới nay.', 'Put these milestones of life in order, oldest first.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Tế bào đơn giản, chưa có nhân', 'Simple cells without a nucleus') },
              { text: q('Oxygen tích lại trong không khí', 'Oxygen builds up in the air') },
              { text: q('Nhiều loài động vật dưới biển', 'Many kinds of sea animals') },
              { text: q('Cây và con vật lên cạn', 'Plants and animals move onto land') }
            ],
            wrongFeedback: q('Con vật thở bằng khí gì? Vậy khí ấy phải có khi nào?', 'What gas do animals breathe? So when must it come?'),
            hint: q('Tế bào, oxygen, biển, cạn.', 'Cells, oxygen, sea, land.'),
            explain: q('Lên cạn còn cần tầng ozone chắn tia cực tím, mà ozone thì làm từ oxygen.', 'Living on land also needed the ozone layer against UV rays, and ozone is made from oxygen.')
          },
          mc('b12tr-p6', 'compute',
            q('Người và tinh tinh tách nhau khoảng 6 triệu năm trước. Nếu mỗi đời khoảng 25 năm thì từ đó tới nay có bao nhiêu đời?', 'Humans and chimps split about 6 million years ago. If a generation is about 25 years, how many generations is that?'),
            [
              [q('240 000 đời', '240 000 generations'), q('6 000 000 : 25 = 240 000.', '6 000 000 : 25 = 240 000.'), true],
              [q('24 000 đời', '24 000 generations'), q('Con đếm lại số chữ số không xem.', 'Count the zeros again.')],
              [q('150 000 đời', '150 000 generations'), q('Con nhân hay chia với 25?', 'Did you multiply or divide by 25?')],
              [q('4 000 đời', '4 000 generations'), q('Nếu mỗi đời 25 năm thì chừng ấy đời là bao nhiêu năm?', 'At 25 years each, how long would that be?')]
            ],
            q('Mỗi đời chỉ khác chút xíu, không ai thấy. Cộng qua hàng trăm nghìn đời mới thành khác hẳn.', 'Each generation differs by a hair that no one sees. Added over hundreds of thousands, it becomes a great difference.'),
            { svg: figP6, alt: q('Hai nhánh và một em bé.', 'Two branches and a child.') })
        ]
      },
      apply: {
        intro: q('Cành cam cần gốc, hai thứ tiếng anh em, và chuyện ai đứng trên ai.', 'An orange branch needs a root, two sister languages, and who ranks above whom.'),
        questions: [
          mc('b12tr-a1', 'real-world',
            q('Nhà con có cành cam rất ngon, muốn ghép lên một gốc cây khoẻ có sẵn trong vườn. Nên chọn gốc nào?', 'You have a branch from a very good orange tree and want to graft it onto a strong root in the garden. Which root should you pick?'),
            [
              [q('Gốc bưởi, vì bưởi với cam là họ hàng rất gần', 'A pomelo root, as pomelo and orange are close kin'), q('Họ gần thì mạch dẫn dễ nối liền nhau.', 'Close kin join their vessels easily.'), true],
              [q('Gốc xoài, vì cây xoài to và nhiều rễ hơn cả', 'A mango root, as it is the biggest with most roots'), q('Rễ to mà hai cây khác họ thì có liền không?', 'Big roots, but will unrelated plants join?')],
              [q('Gốc tre, vì tre lớn nhanh nhất trong vườn nhà', 'A bamboo root, as bamboo grows fastest of all'), q('Tre có lớp mạch để nối với cành cam không?', 'Has bamboo the layer needed to join?')],
              [q('Gốc nào cũng được, miễn là buộc dây cho thật chặt', 'Any root will do, as long as it is tied very tight'), q('Dây buộc có làm hai cây thành họ hàng không?', 'Does string make two plants related?')]
            ],
            q('Người trồng cam thật sự hay ghép lên gốc bưởi hoặc chấp. Con ghép cây thì nhờ người lớn cầm dao.', 'Growers really do graft oranges onto pomelo or similar roots. If you try it, let an adult handle the knife.'),
            { svg: figA1, alt: q('Cành cam và mấy gốc cây.', 'An orange branch and some roots.') }),
          mc('b12tr-a2', 'connect',
            q('Tiếng Việt và tiếng Mường có rất nhiều từ giống nhau. Tiếng Việt với tiếng Khmer thì ít từ giống hơn, dù cùng một họ. Giống ý nào trong bài?', 'Vietnamese and Muong share very many words. Vietnamese and Khmer share fewer, though they are one family. Which idea here is like that?'),
            [
              [q('Thiên thạch xoá sổ khủng long', 'A space rock ended the dinosaurs'), q('Có tiếng nào bị xoá sổ trong chuyện này không?', 'Was any language wiped out here?')],
              [q('Cánh xuất hiện nhiều lần riêng rẽ', 'Wings arose several separate times'), q('Các từ giống nhau là do tình cờ hay do chung gốc?', 'Are the words alike by chance or by origin?')],
              [q('Oxygen do vi khuẩn lam thả ra', 'Blue-green bacteria made the oxygen'), q('Ở đây có gì được thả ra không?', 'Is anything released here?')],
              [q('Tách nhau càng muộn thì càng giống', 'The later the split, the more alike'), q('Tiếng nói cũng có cây họ hàng.', 'Languages have family trees too.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tiếng nói hay mượn từ của nhau, còn các loài động vật hầu như không mượn gene của nhau.', 'The picture breaks at one point: languages often borrow words, while animal species hardly ever borrow genes.'),
            { svg: figA2, alt: q('Hai người nói chuyện.', 'Two people talking.') }),
          {
            id: 'b12tr-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Người đứng trên đỉnh cây tiến hoá, vi khuẩn là loài thấp kém nhất.” Con nghĩ sao?', 'Your friend says: “Humans stand at the top of the evolution tree and bacteria are the lowest.” What do you think?'),
            figure: { svg: figA3, alt: q('Một người và một vi khuẩn.', 'A person and a bacterium.') },
            points: [
              q('Mọi loài đang sống đều ở ngọn cây, cùng tuổi tiến hoá.', 'All living species are at the tips, evolving equally long.'),
              q('Hợp với nơi sống mới là điều quan trọng.', 'What matters is fitting where you live.'),
              q('Vi khuẩn sống khắp nơi, ta cần chúng.', 'Bacteria live everywhere, and we need them.')
            ],
            model: q('Mình không nghĩ vậy. Cây tiến hoá không có bậc trên bậc dưới. Người và vi khuẩn hôm nay đều ở đầu ngọn, đều đã tiến hoá hơn ba tỉ năm. Vi khuẩn sống được trong nước sôi, ta thì không. Trong ruột mình có hàng tỉ con giúp tiêu hoá. Mỗi loài chỉ hợp với nơi của nó thôi.', 'I do not think so. The tree has no upper and lower ranks. Humans and bacteria of today are all at the tips, and all have evolved for over three billion years. Bacteria live in boiling springs; we cannot. Billions in our gut help us digest. Each species simply fits its own place.'),
            explain: q('Cũng vì vậy không có nhóm người nào “tiến hoá hơn” nhóm khác. Ai cũng cùng một loài, gene giống nhau khoảng 99,9%.', 'For the same reason no group of people is “more evolved” than another. We are all one species with about 99.9% of our genes alike.')
          }
        ],
        mission: q('Chọn bốn con vật con thích. Đoán xem hai con nào họ gần nhất, vẽ thành cây, rồi cùng bố mẹ tra xem đúng không.', 'Pick four animals you like. Guess which two are closest, draw the tree, then check with a parent.')
      },
      review: {
        cards: [
          { id: 'b12tr-r1', front: q('Tế bào đầu tiên trông thế nào?', 'What were the first cells like?'), back: q('Đơn giản, chưa có nhân, giống vi khuẩn.', 'Simple, no nucleus, like bacteria.') },
          { id: 'b12tr-r2', front: q('Oxygen trong không khí từ đâu ra?', 'Where did oxygen in the air come from?'), back: q('Từ vi khuẩn lam quang hợp.', 'From photosynthesis by blue-green bacteria.') },
          { id: 'b12tr-r3', front: q('Chỗ rẽ trên cây là gì?', 'What is a fork on the tree?'), back: q('Một tổ tiên chung.', 'A common ancestor.') },
          { id: 'b12tr-r4', front: q('Làm sao biết ai họ gần hơn?', 'How do you tell who is closer?'), back: q('Tìm chỗ rẽ chung gần ngọn nhất.', 'Find the shared fork nearest the tips.') },
          { id: 'b12tr-r5', front: q('Đại tuyệt chủng để lại điều gì?', 'What follows a mass extinction?'), back: q('Chỗ trống cho nhóm khác đông lên.', 'Room for other groups to spread.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
