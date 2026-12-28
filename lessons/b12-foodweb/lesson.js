/* Lesson: b12-foodweb — Trao đổi vật chất và chuyển hoá năng lượng trong hệ sinh thái (Sinh học 12, Bài 29). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-foodweb/level-lab'].model, D = M.draw;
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
  function bird(x, y, k, c, h) {
    return path('M' + (x - 3 * k) + ',' + (y + 14 * k) + ' V' + (y + 24 * k) + ' M' + (x + 5 * k) + ',' + (y + 14 * k) + ' V' + (y + 24 * k), INK, 3) + tri('M' + (x - 30 * k) + ',' + (y - 8 * k) + ' Q' + x + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + (y - 4 * k) + ' Q' + (x + 14 * k) + ',' + (y + 15 * k) + ' ' + (x - 4 * k) + ',' + (y + 15 * k) + ' Q' + (x - 20 * k) + ',' + (y + 12 * k) + ' ' + (x - 30 * k) + ',' + (y - 8 * k) + ' Z', c) + tri('M' + (x + 18 * k) + ',' + (y - 12 * k - h * k) + ' L' + (x + 38 * k) + ',' + (y - 9 * k) + ' L' + (x + 18 * k) + ',' + (y - 12 * k + h * k) + ' Z', '#facc15') + dot(x + 12 * k, y - 12 * k, 10 * k, c) + '<circle cx="' + (x + 15 * k) + '" cy="' + (y - 14 * k) + '" r="2" fill="' + INK + '"/>';
  }
  function dog(x, y, k, c) { return path('M' + (x - 18 * k) + ',' + (y + 8 * k) + ' V' + (y + 28 * k) + ' M' + (x + 12 * k) + ',' + (y + 8 * k) + ' V' + (y + 28 * k), INK, 5 * k + 1) + path('M' + (x - 22 * k) + ',' + (y - 4 * k) + ' Q' + (x - 34 * k) + ',' + (y - 10 * k) + ' ' + (x - 32 * k) + ',' + (y - 22 * k), c, 6 * k) + tri('M' + (x - 24 * k) + ',' + (y - 8 * k) + ' H' + (x + 16 * k) + ' V' + (y + 12 * k) + ' H' + (x - 24 * k) + ' Z', c) + tri('M' + (x + 10 * k) + ',' + (y - 12 * k) + ' L' + (x + 14 * k) + ',' + (y - 34 * k) + ' L' + (x + 22 * k) + ',' + (y - 24 * k) + ' L' + (x + 40 * k) + ',' + (y - 16 * k) + ' L' + (x + 38 * k) + ',' + (y - 6 * k) + ' L' + (x + 16 * k) + ',' + (y - 2 * k) + ' Z', c) + '<circle cx="' + (x + 23 * k) + '" cy="' + (y - 17 * k) + '" r="2" fill="' + INK + '"/>'; }
  function grub(x, y) { return dot(x - 18, y, 8, '#fde68a') + dot(x - 6, y - 3, 8, '#fde68a') + dot(x + 6, y, 8, '#fde68a') + dot(x + 19, y - 2, 9, '#f59e0b'); }
  function deer(x, y, k) { return path('M' + (x - 16 * k) + ',' + (y + 6 * k) + ' V' + (y + 32 * k) + ' M' + (x - 8 * k) + ',' + (y + 8 * k) + ' V' + (y + 32 * k) + ' M' + (x + 10 * k) + ',' + (y + 8 * k) + ' V' + (y + 32 * k) + ' M' + (x + 17 * k) + ',' + (y + 6 * k) + ' V' + (y + 32 * k), '#78350f', 4 * k) + path('M' + (x + 26 * k) + ',' + (y - 28 * k) + ' Q' + (x + 12 * k) + ',' + (y - 36 * k) + ' ' + (x + 16 * k) + ',' + (y - 52 * k) + ' M' + (x + 16 * k) + ',' + (y - 38 * k) + ' L' + (x + 6 * k) + ',' + (y - 42 * k) + ' M' + (x + 28 * k) + ',' + (y - 28 * k) + ' Q' + (x + 38 * k) + ',' + (y - 38 * k) + ' ' + (x + 32 * k) + ',' + (y - 52 * k) + ' M' + (x + 35 * k) + ',' + (y - 40 * k) + ' L' + (x + 44 * k) + ',' + (y - 46 * k), '#a16207', 3 * k) + tri('M' + (x + 10 * k) + ',' + (y - 8 * k) + ' L' + (x + 21 * k) + ',' + (y - 28 * k) + ' L' + (x + 33 * k) + ',' + (y - 24 * k) + ' L' + (x + 22 * k) + ',' + (y + 6 * k) + ' Z', '#e7d3b8') + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 23 * k + '" ry="' + 12 * k + '" fill="#a8764a" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + (x + 32 * k) + '" cy="' + (y - 23 * k) + '" rx="' + 11 * k + '" ry="' + 7 * k + '" fill="#a8764a" stroke="' + INK + '" stroke-width="3"/>'; }
  function whale(x, y, k, c) { return '<path d="' + 'M' + (x + -62 * k) + ',' + (y + 6 * k) + ' Q' + (x + -60 * k) + ',' + (y + -26 * k) + ' ' + (x + -18 * k) + ',' + (y + -26 * k) + ' Q' + (x + 20 * k) + ',' + (y + -24 * k) + ' ' + (x + 40 * k) + ',' + (y + -14 * k) + ' Q' + (x + 50 * k) + ',' + (y + -10 * k) + ' ' + (x + 50 * k) + ',' + (y + -22 * k) + ' Q' + (x + 34 * k) + ',' + (y + -26 * k) + ' ' + (x + 34 * k) + ',' + (y + -40 * k) + ' Q' + (x + 48 * k) + ',' + (y + -40 * k) + ' ' + (x + 54 * k) + ',' + (y + -28 * k) + ' Q' + (x + 60 * k) + ',' + (y + -40 * k) + ' ' + (x + 74 * k) + ',' + (y + -38 * k) + ' Q' + (x + 74 * k) + ',' + (y + -24 * k) + ' ' + (x + 59 * k) + ',' + (y + -20 * k) + ' Q' + (x + 62 * k) + ',' + (y + 6 * k) + ' ' + (x + 36 * k) + ',' + (y + 16 * k) + ' Q' + (x + -4 * k) + ',' + (y + 30 * k) + ' ' + (x + -44 * k) + ',' + (y + 24 * k) + ' Q' + (x + -62 * k) + ',' + (y + 20 * k) + ' ' + (x + -62 * k) + ',' + (y + 6 * k) + ' Z' + '" fill="' + (c || '#93c5fd') + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 60 * k) + ',' + (y + 12 * k) + ' Q' + (x - 48 * k) + ',' + (y + 14 * k) + ' ' + (x - 42 * k) + ',' + (y + 8 * k), INK, 3) + '<circle cx="' + (x - 40 * k) + '" cy="' + (y - 2 * k) + '" r="' + 3.5 * k + '" fill="' + INK + '"/>'; }
  function mouse(x, y) { return '<path d="M' + (x - 26) + ',' + (y + 14) + ' Q' + (x - 22) + ',' + (y - 16) + ' ' + (x + 4) + ',' + (y - 10) + ' L' + (x + 28) + ',' + (y + 10) + ' Q' + (x + 26) + ',' + (y + 16) + ' ' + (x - 26) + ',' + (y + 14) + ' Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + dot(x + 4, y - 12, 7, '#f9a8d4') + '<circle cx="' + (x + 15) + '" cy="' + (y + 3) + '" r="2.5" fill="' + INK + '"/>' + path('M' + (x - 26) + ',' + (y + 12) + ' Q' + (x - 42) + ',' + (y + 14) + ' ' + (x - 40) + ',' + (y - 6), '#f472b6', 4); }
  function heat(x, y) { return [0, 14, 28].map(function (d) { return path('M' + (x + d) + ',' + (y + 16) + ' Q' + (x + d - 7) + ',' + (y + 6) + ' ' + (x + d) + ',' + y + ' Q' + (x + d + 7) + ',' + (y - 8) + ' ' + (x + d) + ',' + (y - 16), RD, 4); }).join(''); }
  function corn(x) { return path('M' + x + ',104 V32 M' + x + ',86 Q' + (x - 18) + ',78 ' + (x - 22) + ',58 M' + x + ',74 Q' + (x + 18) + ',66 ' + (x + 22) + ',46', GN, 6) + '<ellipse cx="' + (x + 9) + '" cy="82" rx="7" ry="13" fill="#facc15" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function shrimp(x, y, c) { return path('M' + (x + 10) + ',' + (y - 6) + ' Q' + (x - 10) + ',' + (y - 12) + ' ' + (x - 10) + ',' + (y + 3) + ' Q' + (x - 8) + ',' + (y + 12) + ' ' + (x + 4) + ',' + (y + 10), c || '#f97316', 6) + path('M' + (x + 10) + ',' + (y - 7) + ' L' + (x + 20) + ',' + (y - 14), c || '#f97316', 2.5); }
  function pyr(x, w, c) { return w.map(function (v, i) { return '<rect x="' + (x - v / 2) + '" y="' + (24 + i * 20) + '" width="' + v + '" height="19" fill="' + (c || ['#f87171', '#fb923c', '#fde047', '#4ade80'])[i] + '" stroke="' + INK + '" stroke-width="3"/>'; }).join(''); }
  function bucket(x, y, k, f) { var h = 34 * k, w = 17 * k; return '<path d="M' + (x - w + 3) + ',' + (y + h * (1 - f)) + ' H' + (x + w - 3) + ' L' + (x + w * 0.7) + ',' + (y + h) + ' H' + (x - w * 0.7) + ' Z" fill="#38bdf8"/>' + path('M' + (x - w) + ',' + y + ' L' + (x - w * 0.7) + ',' + (y + h) + ' H' + (x + w * 0.7) + ' L' + (x + w) + ',' + y, INK, 4); }
  function bowl(x, y, c) { return tri('M' + (x - 24) + ',' + y + ' H' + (x + 24) + ' Q' + (x + 20) + ',' + (y + 24) + ' ' + x + ',' + (y + 24) + ' Q' + (x - 20) + ',' + (y + 24) + ' ' + (x - 24) + ',' + y + ' Z', '#fff') + '<ellipse cx="' + x + '" cy="' + y + '" rx="24" ry="7" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(whale(112, 66, 1, BL) + sep(188) + shrimp(218, 48) + shrimp(218, 82) + sep(250) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figChain = card(leaf(76, 62) + go(114, 62, 138, 62, INK) + grub(172, 62) + go(202, 62, 226, 62, INK) + bird(254, 62, 0.8, BL, 8) + go(288, 62, 312, 62, INK) + dot(334, 62, 12, '#a16207'), 126);
  var figWeb = card(leaf(82, 88) + go(74, 70, 66, 54, INK) + go(96, 70, 116, 52, INK) + grub(66, 38) + mouse(142, 38) + sep(182) + bird(222, 40, 0.8, BL, 8) + dog(226, 86, 0.6, OR) + sep(262) + tick(310, 62), 126);
  var figLevel = centred(pyr(84, [22, 44, 66, 92]) + sep(146) + leaf(188, 88) + deer(182, 52, 0.55) + sep(230) + go(262, 96, 262, 30, INK), 46);

  /* learning part 2 */
  var figLoss = card(bush(60, 52) + go(80, 62, 104, 62, INK) + deer(130, 72, 0.65) + sep(168) + heat(188, 62) + sep(236) + pyr(294, [10, 84], ['#fb923c', '#4ade80']), 126);
  var figPyr = card(pyr(90, [8, 22, 50, 104]) + sep(158) + pyr(212, [12, 32, 58, 84]) + sep(268) + tick(312, 62), 126);
  var figSea = card(dots([[52, 52], [68, 70], [54, 84]], '#4ade80') + go(84, 62, 110, 62, INK) + dots([[126, 42], [146, 42], [126, 62], [146, 62], [126, 82], [146, 82]], '#4ade80') + sep(172) + shrimp(204, 48) + shrimp(204, 84) + sep(236) + pyr(294, [84, 40], ['#fb923c', '#4ade80']), 126);

  /* where you meet it */
  var figHg = card(dots([[50, 62]], RD) + go(64, 62, 86, 62, INK) + minnow(112, 62, 0.8, SL) + dots([[106, 90], [120, 90]], RD) + go(142, 62, 166, 62, INK) + minnow(216, 58, 1.7, '#94a3b8') + dots([[190, 96], [205, 96], [220, 96], [235, 96], [198, 24], [213, 24], [228, 24]], RD) + sep(272) + no(312, 62), 126);
  var figMeat = card(corn(70, 1) + go(98, 62, 122, 62, INK) + man(144) + sep(174) + corn(204, 1) + go(230, 62, 250, 62, INK) + dog(278, 66, 0.62, '#f9a8d4') + go(302, 62, 322, 62, INK) + dot(338, 62, 9, '#fcd9b6'), 126);

  /* questions */
  var figC1 = card(bird(66, 62, 0.8, '#a8a29e', 8) + go(118, 40, 96, 50, INK) + mouse(150, 40) + sep(188) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(path('M60,62 H200 M130,62 V104 M108,104 H152', INK, 5) + deer(74, 32, 0.55) + dog(182, 40, 0.65, OR) + sep(226) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(bush(62, 52) + go(84, 62, 108, 62, INK) + deer(136, 72, 0.65) + sep(174) + big(204, 78, '%', INK, 36) + sep(234) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(leaf(78, 62) + sep(124) + minnow(158, 38, 0.9, OR) + minnow(158, 88, 1.1, '#94a3b8') + sep(202) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card([56, 88, 120, 152, 184, 216].map(function (x, i) { return dot(x, 62, 11, ['#4ade80', '#fde047', '#fb923c', '#f87171', '#e2e8f0', '#e2e8f0'][i]) + (i < 5 ? path('M' + (x + 13) + ',62 H' + (x + 19), INK, 4) : ''); }).join('') + sep(248) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(leaf(78, 62) + go(116, 62, 142, 62, INK) + grub(178, 62) + sep(218) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(dots([[50, 46], [66, 62], [50, 78]], '#4ade80') + go(82, 62, 106, 62, INK) + shrimp(130, 62) + go(152, 62, 176, 62, INK) + minnow(204, 62, 0.9, BL) + sep(238) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(minnow(96, 62, 2, '#94a3b8') + sep(158) + minnow(188, 38, 0.7, OR) + minnow(188, 62, 0.7, OR) + minnow(188, 86, 0.7, OR) + sep(222) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(bucket(68, 44, 1.2, 0.85) + go(96, 62, 118, 62, INK) + bucket(144, 44, 1.2, 0.5) + go(172, 62, 194, 62, INK) + bucket(220, 44, 1.2, 0.18) + sep(250) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(bowl(74, 62, '#4ade80') + sep(116) + bowl(154, 62, '#fca5a5') + sep(196) + big(334, 84, '?', RED, 54), 126);
  var figSummary = centred(leaf(78, 62) + go(114, 62, 136, 62, INK) + grub(168, 62) + sep(206) + pyr(264, [8, 22, 50, 98]), 22);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-foodweb',
    version: 1,
    minutes: 45,
    summary: q('Năng lượng đi từ cây xanh qua từng bậc dinh dưỡng, mỗi bậc chỉ giữ lại chừng một phần mười. Vì vậy chuỗi thức ăn ngắn và con vật ở đỉnh luôn ít.', 'Energy passes from green plants up each trophic level, and each keeps about a tenth. So food chains are short and animals at the top are few.'),
    terms: [q('chuỗi thức ăn', 'food chain'), q('lưới thức ăn', 'food web'), q('bậc dinh dưỡng', 'trophic level'), q('hiệu suất sinh thái', 'ecological efficiency')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Education', verified: '2026-12-27', title: q('Sinh học 12, Bài 29: Trao đổi vật chất và chuyển hoá năng lượng', 'Grade 12 biology: matter and energy in ecosystems (Vietnamese)'), url: 'https://www.youtube.com/watch?v=nqLPyyWNDG4' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Lưới thức ăn và tháp năng lượng (tiếng Anh)', 'Food Webs and Energy Pyramids'), url: 'https://www.youtube.com/watch?v=-oVavgmveyY' }
    ],
    steps: {
      hook: {
        scenario: q('Cá voi xanh nặng bằng cả đàn voi, là con vật lớn nhất từng sống. Vậy mà món chính của nó là loài tôm tí hon chỉ bằng ngón tay út.', 'A blue whale weighs as much as a whole herd of elephants and is the largest animal ever. Yet its main food is a tiny shrimp no longer than your little finger.'),
        prompt: q('Sao nó không săn cá to cho mau no?', 'Why not hunt big fish and fill up fast?'),
        figure: { svg: figHook, alt: q('Cá voi, rồi những con tôm nhỏ.', 'A whale, then small shrimps.') },
        options: [
          { text: q('Vì cổ họng nó quá hẹp', 'Its throat is too narrow') },
          { text: q('Vì tôm nhỏ có nhiều hơn hẳn', 'Tiny shrimp are far more plentiful') },
          { text: q('Vì cá to bơi nhanh, cắn đau', 'Big fish are fast and bite') }
        ],
        answer: 2,
        reveal: q('Loài tôm ấy ăn thẳng tảo, nên cả đàn nặng tới hàng trăm triệu tấn. Qua mỗi con vật nữa, năng lượng hao gần hết, nên cá to luôn ít hơn nhiều. Con vật khổng lồ chỉ đủ no khi ăn gần gốc chuỗi. Cổ họng nó hẹp thật, vì đã quen ăn mồi nhỏ.', 'These shrimp eat algae directly, so together they weigh hundreds of millions of tonnes. Each extra animal loses nearly all the energy, so big fish are always far fewer. A giant fills up just by eating near the base. Its throat is narrow too, since it came to live on small food.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-foodweb/level-lab',
        tasks: [
          { id: 'b12fw-t1', auto: true, text: q('Mở Bậc nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which level. Get 4 cases right on the first guess.') },
          { id: 'b12fw-t2', auto: true, text: q('Mở Ai được nhiều. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who gets more. Get 4 cases right on the first guess.') },
          { id: 'b12fw-t3', auto: false, text: q('Viết lại bữa trưa hôm nay của con. Mỗi món đứng bậc mấy? Vẽ một chuỗi từ cây xanh tới con. Làm xong thì đánh dấu.', 'Write down your lunch today. Which level is each food? Draw a chain from a green plant to you. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ai ăn ai', 'Who eats whom'), items: [
              { svg: figChain, alt: q('Lá, sâu, chim, rồi một con nữa.', 'Leaf, grub, bird, then one more.'), text: q('**Chuỗi thức ăn**: mũi tên chỉ **từ con bị ăn sang con ăn**, tức là đường đi của năng lượng.', '**Food chain**: the arrow goes **from the eaten to the eater**, the way energy moves.') },
              { svg: figWeb, alt: q('Một chiếc lá nuôi sâu và chuột.', 'One leaf feeds a grub and a mouse.'), text: q('**Lưới thức ăn**: nhiều chuỗi **đan vào nhau**, vì mỗi loài thường ăn vài món.', '**Food web**: many chains **woven together**, since most species eat several things.') },
              { svg: figLevel, alt: q('Tháp bốn tầng, lá ở dưới, nai ở trên.', 'A four-step pyramid, leaf below, deer above.'), text: q('**Bậc dinh dưỡng**: cây xanh ở **bậc một**, con ăn cây bậc hai, con ăn thịt nó bậc ba.', '**Trophic level**: green plants are **level one**, plant eaters two, and those that eat them three.') }
          ] },
          { type: 'check', question: mc('b12fw-c1', 'explain',
            q('Dịch bệnh làm chuột chết gần hết. Loài cú chỉ ăn chuột thì khốn đốn, còn cáo ăn cả chuột, thỏ, quả rụng thì vẫn ổn. Điều này cho thấy gì?', 'Disease kills nearly all the mice. Owls that eat just mice suffer, while foxes that eat mice, rabbits and fruit do fine. What does this show?'),
            [
              [q('Cáo khôn hơn cú nên lúc nào cũng tìm ra chuột để ăn', 'Foxes are cleverer than owls and always find some mice'), q('Đề nói cáo vẫn ăn chuột hay ăn món khác?', 'Does it say the fox kept eating mice, or other food?')],
              [q('Lưới có nhiều đường thì đứt một đường vẫn còn đường khác', 'With many paths in a web, lose one and others still remain'), q('Càng nhiều món thay thế, loài ấy càng khó gục.', 'The more spare dishes, the harder a species falls.'), true],
              [q('Con cú không biết bay đi chỗ khác nên mới bị đói như thế', 'Owls cannot fly to another place, so they go hungry there'), q('Nếu chỗ nào cũng hết chuột thì bay có ích không?', 'If mice are gone everywhere, would flying help?')],
              [q('Bệnh của chuột đã lây hết sang cú mà không lây sang cáo', 'The mouse disease passed on to owls but never to the foxes'), q('Đề có nói cú bị bệnh, hay cú thiếu ăn?', 'Does it say the owls are ill, or short of food?')]
            ],
            q('Vì thế khu rừng nhiều loài thường chịu đựng biến cố tốt hơn ruộng chỉ có một loài.', 'That is why a forest with many species often weathers trouble better than a field with one.'),
            { svg: figC1, alt: q('Con cú và con chuột.', 'An owl and a mouse.') }) },
          { type: 'chain', title: q('Năng lượng hao dần', 'Energy runs low'), items: [
              { svg: figLoss, alt: q('Nai ăn lá, phần lớn thành hơi nóng.', 'A deer eats leaves; most turns to heat.'), text: q('**Hiệu suất sinh thái**: mỗi bậc chỉ giữ chừng **mười phần trăm**. Còn lại dùng để sống, toả nhiệt, thải ra.', '**Ecological efficiency**: each level keeps about **ten per cent**. The rest is used in living, given off as heat, or passed out.') },
              { svg: figPyr, alt: q('Hai cái tháp, tầng dưới rộng nhất.', 'Two pyramids, widest at the base.'), text: q('Vẽ năng lượng từng bậc thành **tháp năng lượng**: đáy **luôn rộng nhất**, đỉnh luôn nhỏ.', 'Draw each level’s energy as an **energy pyramid**: the base is **always widest**, the top always small.') },
              { svg: figSea, alt: q('Tảo nhân đôi nhanh, nuôi nhiều tôm.', 'Algae double fast and feed many shrimp.'), text: q('Ngoài biển, cân tảo tại một lúc có khi **ít hơn** tôm. Tảo sinh sôi quá nhanh nên vẫn nuôi đủ.', 'At sea, the algae weighed at one moment may be **less** than the shrimp. They multiply so fast that they still feed them.') }
          ] },
          { type: 'check', question: mc('b12fw-c2', 'predict',
            q('Trong một khu rừng, đem tất cả nai đặt lên một bên cân, tất cả hổ lên bên kia. Bên nào nặng hơn?', 'In one forest, put all the deer on one side of a scale and all the tigers on the other. Which side is heavier?'),
            [
              [q('Hai bên bằng nhau thì rừng mới cân bằng', 'They are equal, or the forest is unbalanced'), q('Một con hổ mỗi năm ăn mấy chục con nai?', 'How many dozens of deer does one tiger eat a year?')],
              [q('Bên hổ, vì con hổ to khoẻ hơn con nai', 'The tigers, since each is bigger and stronger'), q('Đề hỏi một con hay hỏi cả đàn?', 'Is it about one animal, or all of them?')],
              [q('Bên nai, và nặng hơn rất nhiều lần', 'The deer side, by many, many times over'), q('Phải có cả núi nai thì mới nuôi nổi vài con hổ.', 'It takes a mountain of deer to feed a few tigers.'), true],
              [q('Bên hổ, vì hổ đã ăn hết sạch nai', 'The tigers, having eaten all the deer'), q('Ăn hết nai thì sang năm hổ sống bằng gì?', 'With no deer left, what do they live on next year?')]
            ],
            q('Người ta ước chừng cứ trăm cân con mồi mới nuôi được khoảng một cân thú săn mồi cỡ lớn.', 'As a rough guide, about a hundred kilos of prey support one kilo of large hunters.'),
            { svg: figC2, alt: q('Cái cân có nai và thú săn mồi.', 'A scale with a deer and a hunter.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figHg, alt: q('Chấm đỏ dồn từ nước vào cá nhỏ, rồi cá lớn.', 'Red dots pile up from water to small fish to big fish.'), text: q('Chất khó thải như **thuỷ ngân** không hao đi mà **dồn lại**: cá càng lớn, càng sống lâu, càng nhiều.', 'Substances hard to get rid of, like **mercury**, do not fade but **build up**: most in big, old fish.') },
              { svg: figMeat, alt: q('Ngô cho người ăn, hoặc ngô cho heo rồi người ăn heo.', 'Corn for people, or corn for pigs and pigs for people.'), text: q('Muốn có một cân thịt phải tốn **vài cân ngũ cốc**. Ăn hết phần của mình là tiết kiệm cả ruộng ngô.', 'One kilo of meat takes **several kilos of grain**. Finishing your plate saves a whole patch of corn.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Một phần mười chỉ là mức trung bình. Nhiều loài, kể cả con người, ăn ở nhiều bậc cùng lúc.', 'One tenth is just an average. Many species, people included, eat at several levels at once.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Chuỗi từ lá đến sâu, và tháp đáy rộng.', 'A chain from leaf to grub, and a wide-based pyramid.') },
        keyPoints: [
          { svg: figChain, alt: q('Mũi tên chỉ đâu?', 'Where does the arrow point?'), text: q('Từ con bị ăn sang con ăn.', 'From the eaten to the eater.') },
          { svg: figPyr, alt: q('Đỉnh nhỏ xíu.', 'A tiny top.'), text: q('Mỗi bậc giữ chừng một phần mười.', 'Each level keeps about a tenth.') },
          { svg: figHg, alt: q('Chất độc thì ngược lại.', 'Poison does the reverse.'), text: q('Thuỷ ngân dồn về con vật ở đỉnh.', 'Mercury gathers at the top.') }
        ],
        links: [
          { lesson: 'b12-ecosystem', note: q('Năng lượng đi một chiều: bài này đo xem hao bao nhiêu.', 'Energy goes one way; this lesson measures the loss.') },
          { lesson: 'b12-community', note: q('Quan hệ ăn nhau nối các loài thành lưới.', 'Eating links species into a web.') }
        ]
      },
      practice: {
        questions: [
          mc('b12fw-p1', 'find-error',
            q('Một bạn viết: “Bò chỉ giữ lại chừng 10% năng lượng của cỏ. Còn 90% biến mất hẳn, chẳng còn ở đâu nữa.” Bạn nhầm ở đâu?', 'A classmate writes: “A cow keeps just 10% of the energy in grass. The other 90% vanishes and is nowhere at all.” Where is the slip?'),
            [
              [q('Con bò phải giữ lại đủ 100% mới đúng', 'The cow must really keep the full 100%'), q('Bò có đi lại, có toả ấm không?', 'Does a cow walk about and give off warmth?')],
              [q('Cỏ không có chút năng lượng nào cả', 'Grass has no energy in it at all'), q('Vậy bò lấy sức ở đâu mà đi?', 'Then where does a cow get its strength?')],
              [q('Năng lượng ấy bay ngược về Mặt Trời', 'That energy flies back to the Sun'), q('Con sờ vào mình bò thấy gì?', 'What do you feel when you touch a cow?')],
              [q('Nó thành hơi ấm và nằm trong phân', 'It became warmth, and some is in the dung'), q('Không mất đi đâu, chỉ là con sau không ăn được.', 'It is not lost, just out of the next eater’s reach.'), true]
            ],
            q('Vi khuẩn và bọ hung dùng tiếp phần trong phân. Hơi ấm thì toả ra không khí.', 'Bacteria and dung beetles use what is in the dung. The warmth spreads into the air.'),
            { svg: figP1, alt: q('Cây, con vật và dấu phần trăm.', 'A plant, an animal and a per cent sign.') }),
          mc('b12fw-p2', 'what-if',
            q('Một hồ nuôi cá ăn rong. Nếu đổi hết sang loài cá chuyên ăn cá nhỏ, mà lượng rong mọc vẫn thế, thì số cân cá thu được ra sao?', 'A lake raises fish that eat waterweed. What if they are all swapped for fish that eat small fish, while the weed grows the same?'),
            [
              [q('Nhiều hơn, vì cá dữ lớn rất khoẻ', 'More, as hunting fish grow strong'), q('Cá nhỏ làm mồi thì sống bằng gì?', 'What do the small prey fish live on?')],
              [q('Y như cũ, vì cùng một cái hồ', 'The same, as it is the same lake'), q('Dây ăn uống dài ra hay ngắn lại?', 'Has the food chain grown longer or shorter?')],
              [q('Ít hơn nhiều, vì thêm một lần hao', 'Far less of it, with one more loss'), q('Rong phải nuôi cá nhỏ trước, rồi mới tới cá lớn.', 'Weed must feed small fish first, then the big ones.'), true],
              [q('Không có con nào, cá dữ không lớn', 'None; hunting fish never grow'), q('Ngoài sông có cá lóc to không?', 'Are there big snakeheads in rivers?')]
            ],
            q('Vì vậy cá trắm cỏ, cá mè thường rẻ hơn cá lóc, cá hồi, là loài phải ăn đạm động vật.', 'That is why grass carp and silver carp usually cost less than snakehead or salmon, which need animal protein.'),
            { svg: figP2, alt: q('Rong, cá nhỏ và cá lớn.', 'Weed, a small fish and a bigger fish.') }),
          mc('b12fw-p3', 'explain',
            q('Trên cạn, hiếm khi có chuỗi thức ăn dài quá năm mắt xích. Vì sao không có con chuyên săn hổ để ăn?', 'On land few food chains have more than five links. Why is there no animal that lives by hunting tigers?'),
            [
              [q('Vì các con vật đã họp nhau lại và hẹn dừng ở con hổ', 'Animals held a meeting and agreed to stop at tigers'), q('Con vật có họp bàn được không?', 'Can animals hold a meeting?')],
              [q('Vì lên tới bậc ấy, năng lượng còn lại quá ít để sống', 'By that level too little energy is left to live on'), q('Nó phải đi cả nghìn cây số để tìm đủ hổ mà ăn.', 'It would roam vast lands to find enough tigers.'), true],
              [q('Vì thịt hổ có chất độc, con nào ăn vào cũng chết ngay', 'Tiger meat is poisonous and kills all that taste it'), q('Hổ chết trong rừng có bị giòi, quạ ăn không?', 'Do maggots and crows eat a dead tiger?')],
              [q('Vì trên đời không có con nào to hơn hoặc khoẻ hơn hổ', 'Nothing on Earth is larger or stronger than a tiger'), q('Voi có to hơn hổ không?', 'Is an elephant larger than a tiger?')]
            ],
            q('Con ở đỉnh vốn đã thưa. Muốn sống bằng nó thì phải còn thưa hơn nữa, tới mức khó tìm được bạn tình.', 'Top hunters are already sparse. Living on them would mean being sparser still, too few to find a mate.'),
            { svg: figP3, alt: q('Chuỗi dài dần rồi nhạt màu.', 'A chain that fades out.') }),
          {
            id: 'b12fw-p4', type: 'numeric', kind: 'compute',
            prompt: q('Sâu ăn lá, nhận vào 2 500 kJ và tích trong cơ thể 350 kJ. Hiệu suất là phần trăm năng lượng được tích lại. Hiệu suất của sâu là bao nhiêu?', 'Grubs eat leaves, take in 2 500 kJ and store 350 kJ in their bodies. Efficiency is the per cent that is stored. What is it for the grubs?'),
            figure: { svg: figP4, alt: q('Lá và con sâu.', 'A leaf and a grub.') },
            answer: 14, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 86, feedback: q('Đó là phần đã hao đi, không phải phần tích lại.', 'That is the share lost, not the share stored.') },
              { value: 350, feedback: q('Đó là số kJ. Đề hỏi phần trăm.', 'That is in kJ. A per cent is asked for.') }
            ],
            wrongFeedback: q('Lấy phần tích lại so với cái gì?', 'Compare the stored part with what?'),
            hint: q('350 : 2 500, rồi đổi ra phần trăm.', '350 : 2 500, then make it a per cent.'),
            explain: q('350 : 2 500 = 14%. Con vật máu nóng như chim, thú còn tích ít hơn, vì phải đốt nhiều để giữ ấm.', '350 : 2 500 = 14%. Warm-blooded birds and mammals store even less, as they burn so much to keep warm.')
          },
          {
            id: 'b12fw-p5', type: 'order', kind: 'predict',
            prompt: q('Thuỷ ngân trong biển rất khó thải ra khỏi cơ thể. Tính trên mỗi cân, xếp từ nơi ít thuỷ ngân nhất tới nơi nhiều nhất.', 'Mercury in the sea is very hard for bodies to get rid of. Kilo for kilo, put these from least mercury to most.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nước biển', 'Sea water') },
              { text: q('Tảo tí hon trôi trong nước', 'Tiny drifting algae') },
              { text: q('Cá trích nhỏ ăn sinh vật trôi nổi', 'Small herring that eat plankton') },
              { text: q('Cá mập lớn sống lâu năm', 'A large, long-lived shark') }
            ],
            wrongFeedback: q('Con nào phải ăn rất nhiều con khác trong đời?', 'Which one eats very many others in its life?'),
            hint: q('Nước, tảo, cá nhỏ, cá lớn.', 'Water, algae, small fish, big fish.'),
            explain: q('Mỗi bậc gom hết chất độc của những con nó đã ăn. Người ta gọi đó là khuếch đại sinh học.', 'Each level gathers the poison of all it has eaten. This is called biomagnification.')
          },
          mc('b12fw-p6', 'compute',
            q('Tảo trong ao tích được 45 000 kJ. Ở ao này mỗi bậc sau giữ lại 20% của bậc trước. Tôm ăn tảo, cá nhỏ ăn tôm. Cá nhỏ tích được bao nhiêu kJ?', 'Algae in a pond store 45 000 kJ. Here each next level keeps 20% of the one before. Shrimp eat algae, small fish eat shrimp. How many kJ do the small fish store?'),
            [
              [q('1 800', '1 800'), q('45 000 → 9 000 ở tôm → 1 800 ở cá.', '45 000 → 9 000 in shrimp → 1 800 in fish.'), true],
              [q('9 000', '9 000'), q('Đó là phần của tôm. Còn một bậc nữa.', 'That is the shrimps’ share. One level to go.')],
              [q('18 000', '18 000'), q('Giữ hai mươi phần trăm hai lần có thành bốn mươi phần trăm không?', 'Does keeping twenty per cent twice make forty per cent?')],
              [q('28 800', '28 800'), q('Con đang tính phần hao đi, hay phần giữ lại?', 'Are you finding the part lost, or the part kept?')]
            ],
            q('Mức trung bình hay dùng là một phần mười. Ngoài đời có chỗ chỉ vài phần trăm, có chỗ tới hai mươi như ao này.', 'The usual average is one tenth. In nature it can be a few per cent, or as much as twenty, as in this pond.'),
            { svg: figP6, alt: q('Tảo, tôm, cá nhỏ.', 'Algae, shrimp, small fish.') })
        ]
      },
      apply: {
        intro: q('Chị sắp có em bé chọn cá, xô nước chuyền tay, và lời khuyên trên mạng.', 'Your sister choosing fish, a passed bucket, and advice from the web.'),
        questions: [
          mc('b12fw-a1', 'real-world',
            q('Chị sắp có em bé, nghe nói cá tốt nên định ngày nào cũng ăn cá kiếm, cá mập. Con gợi ý gì với chị?', 'Your sister is expecting a baby. She hears fish is good and plans to eat swordfish or shark every day. What do you suggest?'),
            [
              [q('Vẫn ăn cá, nhưng chọn cá nhỏ như cá nục, cá trích', 'Still eat fish, but small ones like scad and herring'), q('Cá nhỏ ít thuỷ ngân mà vẫn giàu chất béo tốt.', 'Small fish carry little mercury and plenty of good fat.'), true],
              [q('Bỏ hẳn mọi loại cá, cả cá nhỏ, suốt thai kì', 'Give up every kind of fish, small ones too'), q('Trong cá có chất gì giúp não em bé lớn lên?', 'What in fish helps a baby’s brain to grow?')],
              [q('Nướng cá kiếm thật kĩ cho thuỷ ngân bay hết', 'Grill the swordfish well so the mercury is gone'), q('Thuỷ ngân nằm trong thịt cá. Nướng lên có mất không?', 'Mercury sits in the flesh. Does grilling remove it?')],
              [q('Ăn cá kiếm nhiều hơn để em bé quen dần', 'Eat more swordfish so the baby gets used to it'), q('Não em bé có “quen” được với chất độc không?', 'Can a baby’s brain “get used to” poison?')]
            ],
            q('Mỗi tuần hai, ba bữa cá nhỏ, nấu chín là hợp với nhiều bà mẹ. Hỏi bác sĩ khám thai để biết phần của riêng mình.', 'Two or three meals a week of small, well-cooked fish suit many mothers. Ask the antenatal doctor what is right for you.'),
            { svg: figA1, alt: q('Một con cá lớn, ba con cá nhỏ.', 'One big fish, three small ones.') }),
          mc('b12fw-a2', 'connect',
            q('Năm người chuyền tay xô nước để tưới vườn. Người nào cũng làm sánh ra gần hết, tới cuối chỉ còn vài giọt. Giống ý nào trong bài?', 'Five people pass a bucket along to water a garden. Each spills nearly all of it, and just a few drops reach the end. Which idea here is like that?'),
            [
              [q('Lưới rối thì khó đứt hẳn', 'A tangled web rarely breaks'), q('Ở đây có mấy đường nước đi?', 'How many paths does the water have here?')],
              [q('Cây xanh đứng đầu chuỗi', 'Green plants start the chain'), q('Chuyện này nói về chỗ bắt đầu hay chỗ hao?', 'Is this about the start, or the spills?')],
              [q('Tảo ít mà nuôi được nhiều tôm', 'Few algae feed many shrimp'), q('Nước ở cuối nhiều hơn hay ít hơn lúc đầu?', 'Is there more water at the end or less?')],
              [q('Qua mỗi bậc lại hao gần hết', 'Each level loses nearly all'), q('Càng nhiều người chuyền, cuối dây càng ít.', 'The more hands, the less at the end.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nước sánh ra là do vụng về, còn con vật dùng năng lượng ấy để sống, chạy và giữ ấm.', 'The picture breaks at one point: water spills from clumsiness, while animals use that energy to live, run and keep warm.'),
            { svg: figA2, alt: q('Xô nước vơi dần.', 'Buckets growing emptier.') }),
          {
            id: 'b12fw-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con đọc trên mạng: “Muốn cứu Trái Đất, trẻ con phải bỏ hết thịt, cá, trứng, sữa ngay hôm nay.” Con nói gì với bạn?', 'A friend reads online: “To save the Earth, children must give up all meat, fish, eggs and milk today.” What do you say?'),
            figure: { svg: figA3, alt: q('Bát rau và bát thịt.', 'A bowl of greens and a bowl of meat.') },
            points: [
              q('Ăn thịt tốn nhiều đất và ngũ cốc hơn, điều đó đúng.', 'Meat does take more land and grain; that is true.'),
              q('Trẻ đang lớn cần đạm, sắt, vitamin B12.', 'Growing children need protein, iron and vitamin B12.'),
              q('Bớt chút thịt, thêm đậu, đừng bỏ thừa đồ ăn.', 'A little less meat, more beans, and waste no food.')
            ],
            model: q('Con nói bạn đúng một nửa. Nuôi gia súc tốn nhiều ngũ cốc và đất, vì năng lượng hao ở con vật. Nhưng trẻ em đang lớn cần đạm, sắt và vitamin B12, bỏ hết đột ngột dễ thiếu chất. Mình có thể ăn thêm đậu, bớt chút thịt bò, ăn hết phần của mình. Muốn ăn chay thì hỏi bố mẹ và bác sĩ.', 'I would say it is half right. Livestock takes much grain and land, as energy is lost in the animal. But growing children need protein, iron and B12, and dropping it all at once can leave gaps. We can eat more beans, a little less beef and finish our plates. To go vegetarian, ask parents and a doctor.'),
            explain: q('Chuyện dễ nhất ai cũng làm được là đừng bỏ thừa. Trên thế giới, một phần lớn đồ ăn làm ra bị vứt đi.', 'The easiest step for all is to waste less. Worldwide, a large share of the food produced is thrown away.')
          }
        ],
        mission: q('Xem ba món trong tủ lạnh. Món nào đi qua ít bậc nhất trước khi tới con? Món nào nhiều bậc nhất?', 'Look at three foods in the fridge. Which passed through the fewest levels to reach you? Which the most?')
      },
      review: {
        cards: [
          { id: 'b12fw-r1', front: q('Mũi tên trong chuỗi chỉ hướng nào?', 'Which way do chain arrows point?'), back: q('Từ con bị ăn sang con ăn.', 'From the eaten to the eater.') },
          { id: 'b12fw-r2', front: q('Bậc một là ai?', 'Who is on level one?'), back: q('Cây xanh và tảo.', 'Green plants and algae.') },
          { id: 'b12fw-r3', front: q('Mỗi bậc giữ lại chừng bao nhiêu?', 'About how much does each level keep?'), back: q('Khoảng mười phần trăm.', 'About ten per cent.') },
          { id: 'b12fw-r4', front: q('Vì sao thú ở đỉnh luôn ít?', 'Why are top hunters few?'), back: q('Năng lượng lên tới đó còn rất ít.', 'Little energy reaches them.') },
          { id: 'b12fw-r5', front: q('Khuếch đại sinh học là gì?', 'What is biomagnification?'), back: q('Chất độc khó thải dồn lại, càng lên cao càng nhiều.', 'Lasting poisons build up toward the top.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
