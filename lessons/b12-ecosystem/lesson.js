/* Lesson: b12-ecosystem — Hệ sinh thái (Sinh học 12, Bài 28). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-ecosystem/loop-lab'].model, D = M.draw;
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
  var BL = '#60a5fa', OR = '#fb923c', GN = '#16a34a', RD = '#dc2626', VI = '#c4b5fd', YE = '#fde68a', SL = '#cbd5e1', BR = '#92400e';
  function tri(p, c) { return '<path d="' + p + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function minnow(x, y, k, c) { return tri('M' + (x - 18 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + y + ' L' + (x + 21 * k) + ',' + (y - 8 * k) + ' V' + (y + 8 * k) + ' L' + (x + 12 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y + 14 * k) + ' ' + (x - 18 * k) + ',' + y + ' Z', c); }
  function tick(x, y) { return path('M' + (x - 12) + ',' + y + ' L' + (x - 2) + ',' + (y + 10) + ' L' + (x + 14) + ',' + (y - 10), GN, 7); }
  function no(x, y) { return path('M' + (x - 10) + ',' + (y - 10) + ' L' + (x + 10) + ',' + (y + 10) + ' M' + (x + 10) + ',' + (y - 10) + ' L' + (x - 10) + ',' + (y + 10), RD, 6); }
  function bush(x, y) { return path('M' + x + ',' + (y + 8) + ' V' + (y + 28), '#92400e', 6) + dot(x, y, 15, '#22c55e'); }
  function bird(x, y, k, c, h) {
    return path('M' + (x - 3 * k) + ',' + (y + 14 * k) + ' V' + (y + 24 * k) + ' M' + (x + 5 * k) + ',' + (y + 14 * k) + ' V' + (y + 24 * k), INK, 3) + tri('M' + (x - 30 * k) + ',' + (y - 8 * k) + ' Q' + x + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + (y - 4 * k) + ' Q' + (x + 14 * k) + ',' + (y + 15 * k) + ' ' + (x - 4 * k) + ',' + (y + 15 * k) + ' Q' + (x - 20 * k) + ',' + (y + 12 * k) + ' ' + (x - 30 * k) + ',' + (y - 8 * k) + ' Z', c) + tri('M' + (x + 18 * k) + ',' + (y - 12 * k - h * k) + ' L' + (x + 38 * k) + ',' + (y - 9 * k) + ' L' + (x + 18 * k) + ',' + (y - 12 * k + h * k) + ' Z', '#facc15') + dot(x + 12 * k, y - 12 * k, 10 * k, c) + '<circle cx="' + (x + 15 * k) + '" cy="' + (y - 14 * k) + '" r="2" fill="' + INK + '"/>';
  }
  function grub(x, y) { return dot(x - 18, y, 8, '#fde68a') + dot(x - 6, y - 3, 8, '#fde68a') + dot(x + 6, y, 8, '#fde68a') + dot(x + 19, y - 2, 9, '#f59e0b'); }
  function deer(x, y, k) { return path('M' + (x - 16 * k) + ',' + (y + 6 * k) + ' V' + (y + 32 * k) + ' M' + (x - 8 * k) + ',' + (y + 8 * k) + ' V' + (y + 32 * k) + ' M' + (x + 10 * k) + ',' + (y + 8 * k) + ' V' + (y + 32 * k) + ' M' + (x + 17 * k) + ',' + (y + 6 * k) + ' V' + (y + 32 * k), '#78350f', 4 * k) + path('M' + (x + 26 * k) + ',' + (y - 28 * k) + ' Q' + (x + 12 * k) + ',' + (y - 36 * k) + ' ' + (x + 16 * k) + ',' + (y - 52 * k) + ' M' + (x + 16 * k) + ',' + (y - 38 * k) + ' L' + (x + 6 * k) + ',' + (y - 42 * k) + ' M' + (x + 28 * k) + ',' + (y - 28 * k) + ' Q' + (x + 38 * k) + ',' + (y - 38 * k) + ' ' + (x + 32 * k) + ',' + (y - 52 * k) + ' M' + (x + 35 * k) + ',' + (y - 40 * k) + ' L' + (x + 44 * k) + ',' + (y - 46 * k), '#a16207', 3 * k) + tri('M' + (x + 10 * k) + ',' + (y - 8 * k) + ' L' + (x + 21 * k) + ',' + (y - 28 * k) + ' L' + (x + 33 * k) + ',' + (y - 24 * k) + ' L' + (x + 22 * k) + ',' + (y + 6 * k) + ' Z', '#e7d3b8') + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 23 * k + '" ry="' + 12 * k + '" fill="#a8764a" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + (x + 32 * k) + '" cy="' + (y - 23 * k) + '" rx="' + 11 * k + '" ry="' + 7 * k + '" fill="#a8764a" stroke="' + INK + '" stroke-width="3"/>'; }
  function bottle(x, dark) { return '<path d="M' + (x - 9) + ',22 H' + (x + 9) + ' V38 Q' + (x + 38) + ',46 ' + (x + 38) + ',76 Q' + (x + 38) + ',106 ' + (x + 24) + ',106 H' + (x - 24) + ' Q' + (x - 38) + ',106 ' + (x - 38) + ',76 Q' + (x - 38) + ',46 ' + (x - 9) + ',38 Z" fill="' + (dark ? '#64748b' : '#ecfeff') + '" stroke="' + INK + '" stroke-width="3"/><rect x="' + (x - 11) + '" y="12" width="22" height="11" rx="3" fill="#b45309" stroke="' + INK + '" stroke-width="2.5"/>' + path('M' + (x - 26) + ',98 H' + (x + 26), '#78350f', 9) + path('M' + x + ',94 V62 M' + x + ',82 Q' + (x - 16) + ',80 ' + (x - 20) + ',64 M' + x + ',76 Q' + (x + 16) + ',74 ' + (x + 20) + ',58', dark ? '#a16207' : '#16a34a', 6); }
  function loop(x, y, c) { return path('M' + (x - 24) + ',' + y + ' Q' + (x - 24) + ',' + (y - 24) + ' ' + x + ',' + (y - 24) + ' Q' + (x + 24) + ',' + (y - 24) + ' ' + (x + 24) + ',' + y + ' Q' + (x + 24) + ',' + (y + 24) + ' ' + x + ',' + (y + 24) + ' Q' + (x - 14) + ',' + (y + 24) + ' ' + (x - 20) + ',' + (y + 13) + ' M' + (x - 25) + ',' + (y + 24) + ' L' + (x - 21) + ',' + (y + 11) + ' L' + (x - 8) + ',' + (y + 15), c || GN, 5); }
  function heat(x, y) { return [0, 14, 28].map(function (d) { return path('M' + (x + d) + ',' + (y + 16) + ' Q' + (x + d - 7) + ',' + (y + 6) + ' ' + (x + d) + ',' + y + ' Q' + (x + d + 7) + ',' + (y - 8) + ' ' + (x + d) + ',' + (y - 16), RD, 4); }).join(''); }
  function mush(x, y) { return path('M' + x + ',' + y + ' V' + (y + 20), '#a8a29e', 9) + tri('M' + (x - 17) + ',' + (y + 2) + ' Q' + x + ',' + (y - 28) + ' ' + (x + 17) + ',' + (y + 2) + ' Z', '#f87171'); }
  function tower(x) { return '<rect x="' + x + '" y="34" width="24" height="68" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/><rect x="' + (x + 28) + '" y="54" width="24" height="48" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 8) + ',46 H' + (x + 16) + ' M' + (x + 8) + ',62 H' + (x + 16) + ' M' + (x + 8) + ',78 H' + (x + 16) + ' M' + (x + 36) + ',68 H' + (x + 44) + ' M' + (x + 36) + ',84 H' + (x + 44), INK, 3); }
  function dry(x, y) { return tri('M' + (x - 15) + ',' + y + ' Q' + x + ',' + (y - 14) + ' ' + (x + 15) + ',' + y + ' Q' + x + ',' + (y + 14) + ' ' + (x - 15) + ',' + y + ' Z', '#d97706') + path('M' + (x - 11) + ',' + y + ' H' + (x + 11), '#78350f', 2.5); }
  function corn(x) { return path('M' + x + ',104 V32 M' + x + ',86 Q' + (x - 18) + ',78 ' + (x - 22) + ',58 M' + x + ',74 Q' + (x + 18) + ',66 ' + (x + 22) + ',46', GN, 6) + '<ellipse cx="' + (x + 9) + '" cy="82" rx="7" ry="13" fill="#facc15" stroke="' + INK + '" stroke-width="2.5"/>'; }

  var figHook = card(bottle(82) + sep(136) + sun(172, 62) + sep(210) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figParts = card(tile(38, 24, 162, 80, '#ecfccb') + sun(66, 50) + drop(104, 48) + bush(134, 56) + deer(170, 84, 0.42) + sep(220) + loop(272, 62), 126);
  var figRoles = card(leaf(80, 62) + sep(126) + deer(158, 74, 0.7) + sep(206) + mush(236, 62) + germ(282, 72, 13), 126);
  var figKinds = card(bush(62, 40) + bush(86, 62) + bush(62, 80) + minnow(134, 62, 0.9, BL) + sep(168) + path('M190,104 V70 M206,104 V62 M222,104 V70 M238,104 V62', GN, 6) + tower(258), 126);

  /* learning part 2 */
  var figRound = card(leaf(82, 34) + go(118, 40, 140, 52, INK) + deer(156, 84, 0.55) + go(134, 84, 112, 84, INK) + dots([[70, 84], [88, 90], [86, 74]], '#78350f') + sep(200) + loop(252, 62), 126);
  var figFlow = card(sun(66, 62) + go(100, 62, 124, 62, INK) + bush(150, 52) + go(174, 62, 198, 62, INK) + deer(224, 72, 0.6) + sep(258) + heat(284, 62), 126);
  var figSteady = card(bush(70, 54) + path('M100,28 L88,46 H104 L92,66', '#eab308', 5) + go(120, 62, 146, 62, INK) + path('M174,104 V78 M174,92 L162,82 M174,88 L186,78', GN, 6) + go(200, 62, 226, 62, INK) + bush(256, 54) + sep(286) + tick(320, 62), 126);

  /* where you meet it */
  var figVac = card(bush(64, 54) + go(88, 62, 112, 62, INK) + minnow(140, 62, 0.9, OR) + go(170, 62, 194, 62, INK) + '<ellipse cx="228" cy="66" rx="24" ry="14" fill="#f9a8d4" stroke="' + INK + '" stroke-width="3"/>' + dot(254, 60, 10, '#f9a8d4') + path('M216,80 V94 M240,80 V94', INK, 4) + sep(276) + loop(318, 62), 126);
  var figMarsh = card(dots([[48, 44], [64, 60], [48, 78], [66, 88]], '#78350f') + go(82, 62, 108, 62, INK) + path('M126,104 V44 M142,104 V34 M158,104 V48 M174,104 V38', GN, 6) + go(188, 62, 214, 62, INK) + drop(236, 62) + sep(262) + minnow(304, 62, 0.9, BL), 126);

  /* questions */
  var figC1 = card(tower(44) + sep(114) + bush(142, 40) + bush(168, 62) + bush(142, 80) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(bush(62, 52) + sep(92) + mush(118, 60) + germ(154, 70, 12) + no(134, 32) + sep(186) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card('<path d="M40,104 Q44,24 100,24 Q156,24 160,104 Z" fill="#334155" stroke="' + INK + '" stroke-width="3"/>' + tri('M100,58 Q84,40 66,54 Q78,56 82,68 Q92,62 100,72 Q108,62 118,68 Q122,56 134,54 Q116,40 100,58 Z', '#a8a29e') + sep(184) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(bottle(82) + go(130, 62, 160, 62, INK) + tile(172, 20, 72, 88, '#1e293b') + sep(262) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(bush(62, 40) + bush(86, 62) + bush(62, 80) + go(112, 62, 138, 62, INK) + corn(172) + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(corn(74) + go(104, 40, 134, 40, RD) + go(134, 84, 104, 84, GN) + dry(160, 84) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(go(38, 62, 66, 62, BL) + '<path d="M76,48 H186 Q178,96 131,96 Q84,96 76,48 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>' + go(196, 62, 224, 62, BL) + sep(244) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(bush(62, 48) + dry(110, 90) + dry(134, 76) + dry(142, 94) + sep(168) + fire(198, 92, 1) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(path('M62,104 H90 V62 L82,46 V28 H70 V46 L62,62 Z', '#0f766e', 5) + go(106, 62, 132, 62, INK) + loop(168, 62) + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(path('M48,104 V48 M64,104 V34 M80,104 V52', GN, 6) + bird(114, 66, 0.7, '#fff', 12) + sep(150) + minnow(184, 62, 0.9, BL) + sep(220) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(leaf(78, 62) + sep(122) + loop(164, 62) + sep(206) + sun(240, 62) + go(274, 62, 296, 62, INK) + heat(308, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-ecosystem',
    version: 1,
    minutes: 45,
    summary: q('Hệ sinh thái gồm các loài và nơi chúng sống. Vật chất đi vòng qua đất, cây, con vật; còn năng lượng từ nắng chỉ đi một chiều rồi thành nhiệt.', 'An ecosystem is living things plus their place. Matter cycles through soil, plants and animals; energy from the sun goes one way and ends as heat.'),
    terms: [q('hệ sinh thái', 'ecosystem'), q('sinh vật sản xuất', 'producer'), q('sinh vật tiêu thụ', 'consumer'), q('sinh vật phân giải', 'decomposer')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'The BioMentor', verified: '2026-12-27', title: q('Sinh học 12, Bài 28: Hệ sinh thái', 'Grade 12 biology: ecosystems (Vietnamese)'), url: 'https://www.youtube.com/watch?v=O5AyxdO1s1A' },
      { kind: 'video', lang: 'en', source: 'CrashCourse', verified: '2026-12-27', title: q('Hệ sinh thái: những mắt xích (tiếng Anh)', 'Ecosystem Ecology: Links in the Chain'), url: 'https://www.youtube.com/watch?v=v6ubvEJ3KGM' }
    ],
    steps: {
      hook: {
        scenario: q('Một người trồng cây vào chiếc chai lớn có ít đất, tưới lần cuối năm 1972 rồi đậy kín, đặt gần cửa sổ. Hơn bốn mươi năm sau, trong chai vẫn xanh um.', 'A man planted a big bottle with a little soil, watered it for the last time in 1972, sealed it and stood it near a window. Over forty years on, it was still lush and green.'),
        prompt: q('Vì sao cây trong chai không chết?', 'Why did the plant not die?'),
        figure: { svg: figHook, alt: q('Chai kín có cây, và mặt trời.', 'A sealed bottle with a plant, and the sun.') },
        options: [
          { text: q('Mọi thứ trong chai được dùng lại', 'Everything inside is used again') },
          { text: q('Thuỷ tinh cho nước ngấm từ từ vào', 'Water seeps in through the glass') },
          { text: q('Cây ngủ nên không cần gì nữa', 'The plant sleeps and needs nothing') }
        ],
        answer: 2,
        reveal: q('Lá thoát hơi nước, nước đọng trên thành chai rồi chảy về đất. Lá rụng được vi khuẩn phân giải, nhả ra chất khoáng và khí carbonic cho cây dùng lại. Chỉ có một thứ phải đến từ bên ngoài mỗi ngày: ánh sáng. Chai ấy là một hệ sinh thái tí hon.', 'Leaves give off vapour, which runs down the glass back to the soil. Bacteria break down fallen leaves, freeing minerals and carbon dioxide for the plant. Just one thing must arrive from outside each day: light. That bottle is a tiny ecosystem.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-ecosystem/loop-lab',
        tasks: [
          { id: 'b12he-t1', auto: true, text: q('Mở Vai gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which job. Get 4 cases right on the first guess.') },
          { id: 'b12he-t2', auto: true, text: q('Mở Đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where it goes. Get 4 cases right on the first guess.') },
          { id: 'b12he-t3', auto: false, text: q('Cho đất ẩm và một cây nhỏ vào lọ thuỷ tinh, đậy nắp, để chỗ sáng nhưng không nắng gắt. Một tuần sau nhìn thành lọ. Làm xong thì đánh dấu.', 'Put damp soil and a small plant in a glass jar, close it, and keep it bright but out of fierce sun. Look at the glass after a week. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Trong hệ có gì', 'What is in it'), items: [
              { svg: figParts, alt: q('Nắng, nước, cây và nai chung một khung.', 'Sun, water, trees and a deer in one frame.'), text: q('**Hệ sinh thái** gồm **quần xã** và **môi trường** quanh nó, tác động qua lại thành một khối.', 'An **ecosystem** is a **community** plus its **surroundings**, acting on each other as one.') },
              { svg: figRoles, alt: q('Chiếc lá, con nai, cây nấm và vi khuẩn.', 'A leaf, a deer, a mushroom and bacteria.'), text: q('Ba nhóm: **sản xuất** dùng nắng, **tiêu thụ** ăn loài khác, **phân giải** sống nhờ xác và chất thải.', 'Three groups: **producers** use sunlight, **consumers** eat others, **decomposers** live on the dead and waste.') },
              { svg: figKinds, alt: q('Rừng và hồ, rồi ruộng lúa và toà nhà.', 'Forest and lake, then rice field and buildings.'), text: q('Hệ **tự nhiên**: rừng, biển, hồ. Hệ **nhân tạo**: ruộng lúa, ao cá, thành phố.', '**Natural** ones: forest, sea, lake. **Artificial** ones: rice field, fish pond, city.') }
          ] },
          { type: 'check', question: mc('b12he-c1', 'explain',
            q('Khu rừng đứng yên hàng trăm năm chẳng ai chở gì tới. Thành phố thì ngày nào cũng phải chở gạo, rau, thịt vào. Vì sao?', 'A forest stands for hundreds of years with nothing delivered. A city needs rice, vegetables and meat brought in every day. Why?'),
            [
              [q('Vì người thành phố không biết nấu những món có sẵn ở đó', 'City people do not know how to cook what is already there'), q('Nếu cấm xe vào, thành phố còn có gì để nấu?', 'If trucks were stopped, what would there be to cook?')],
              [q('Vì thành phố đông miệng ăn mà rất ít cây làm ra thức ăn', 'A city has many mouths but few plants that make any food'), q('Rừng thì cây tự làm ra đủ cho cả khu.', 'In a forest the plants make enough for all.'), true],
              [q('Vì trong rừng các con thú không cần phải ăn uống gì', 'Animals in a forest do not need to eat or drink at all'), q('Nai gặm lá, hổ săn nai. Chúng có ăn không?', 'Deer browse and tigers hunt. Do they eat?')],
              [q('Vì thành phố có nhiều đèn sáng nên thức ăn mau hỏng', 'A city has so many lights that all the food soon spoils'), q('Tắt đèn thì thành phố có tự đủ ăn không?', 'Lights off, would the city feed itself?')]
            ],
            q('Thành phố, ruộng lúa, ao nuôi là hệ sinh thái nhân tạo: phải có người thêm thức ăn, phân bón hay điện thì mới chạy.', 'Cities, rice fields and fish ponds are artificial ecosystems: people must add food, fertiliser or power to keep them going.'),
            { svg: figC1, alt: q('Toà nhà và rừng cây.', 'Buildings and a forest.') }) },
          { type: 'chain', title: q('Cái gì đi vòng, cái gì đi thẳng', 'What goes round, what goes straight'), items: [
              { svg: figRound, alt: q('Lá, nai, đất, rồi lại lá.', 'Leaf, deer, soil, and leaf again.'), text: q('**Vật chất** như nước, carbon, đạm **đi vòng**: dùng xong lại quay về.', '**Matter** such as water, carbon and nitrogen **goes round**: used, then returned.') },
              { svg: figFlow, alt: q('Nắng vào cây, vào nai, rồi thành hơi nóng.', 'Sun into tree, into deer, then out as heat.'), text: q('**Năng lượng** đi **một chiều**: từ nắng, qua từng loài, rồi toả ra thành **nhiệt**.', '**Energy** goes **one way**: from the sun, through each species, and out as **heat**.') },
              { svg: figSteady, alt: q('Bão đánh gãy cây, mầm mọc, cây lại xanh.', 'A storm breaks a tree, a shoot grows, it is green again.'), text: q('Hệ có thể **tự điều chỉnh**: hư hại nhỏ thì hồi lại, quá sức thì sụp.', 'It can **steady itself**: small harm heals, too much brings collapse.') }
          ] },
          { type: 'check', question: mc('b12he-c2', 'predict',
            q('Giả sử một khu rừng bỗng mất hết nấm, vi khuẩn và giun trong đất. Nắng mưa vẫn như cũ. Sau nhiều năm, rừng ra sao?', 'Suppose a forest suddenly lost all the fungi, bacteria and worms in its soil. Sun and rain stay the same. How is it after many years?'),
            [
              [q('Cây lớn nhanh hơn vì không còn bệnh', 'Trees grow faster, free of disease'), q('Lá rụng có tự biến thành phân không?', 'Do fallen leaves turn to plant food by themselves?')],
              [q('Chẳng đổi gì, đất lúc nào cũng đủ chất', 'No change; soil always has enough'), q('Mỗi năm rễ hút đi, ai trả lại?', 'Roots draw on it yearly; who pays it back?')],
              [q('Lá khô chất đống, cây dần thiếu chất', 'Dead leaves pile up and trees go hungry'), q('Chất khoáng bị nhốt trong xác lá.', 'Minerals stay locked up in the dead leaves.'), true],
              [q('Lá không rụng nữa vì không ai ăn lá', 'Leaves stop falling, as none eat them'), q('Lá rụng vì già hay vì có người chờ ăn?', 'Do leaves fall from age, or because someone waits?')]
            ],
            q('Nhóm phân giải bé tí nhưng thiếu chúng thì vòng vật chất đứt.', 'Decomposers are tiny, but without them the cycle of matter snaps.'),
            { svg: figC2, alt: q('Cây, nấm và vi khuẩn bị gạch chéo.', 'A tree; fungi and bacteria crossed out.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figVac, alt: q('Vườn, ao, chuồng nối nhau thành vòng.', 'Garden, pond and pen joined in a loop.'), text: q('Mô hình **vườn, ao, chuồng**: rau thừa nuôi heo cá, phân ủ và bùn ao lại bón vườn.', '**Garden, pond, pen** farming: spare greens feed pigs and fish; compost and pond mud feed the garden.') },
              { svg: figMarsh, alt: q('Nước bẩn qua đám sậy, ra nước trong.', 'Dirty water passes reeds and comes out clear.'), text: q('Người ta trồng **sậy** trong bãi ngập để **lọc nước thải**: rễ và vi khuẩn ăn bớt chất bẩn.', 'People plant **reeds** in wet beds to **clean waste water**: roots and bacteria take up the dirt.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ngoài đời, hệ nào cũng trao đổi một ít với hệ bên cạnh: gió đưa bụi, chim đưa hạt, suối cuốn chất khoáng đi.', 'In nature every system trades a little with its neighbours: wind brings dust, birds bring seeds, streams carry off minerals.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Lá làm thức ăn, vòng tròn, nắng thành nhiệt.', 'A leaf makes food, a loop, sun into heat.') },
        keyPoints: [
          { svg: figRoles, alt: q('Ba nhóm, ba việc.', 'Three groups, three jobs.'), text: q('Thiếu nhóm nào hệ cũng trục trặc.', 'Lose any group and the system falters.') },
          { svg: figRound, alt: q('Vật chất: vòng.', 'Matter: a loop.'), text: q('Nước, carbon, đạm được dùng lại.', 'Water, carbon and nitrogen are reused.') },
          { svg: figFlow, alt: q('Năng lượng: thẳng.', 'Energy: one way.'), text: q('Nắng phải đến mỗi ngày.', 'Sunlight must arrive daily.') }
        ],
        links: [
          { lesson: 'b12-community', note: q('Quần xã cộng với môi trường thành hệ sinh thái.', 'A community plus its surroundings is an ecosystem.') },
          { lesson: 'b12-ecofactors', note: q('Nắng, nước, đất là phần vô sinh của hệ.', 'Sun, water and soil are its non-living part.') }
        ]
      },
      practice: {
        questions: [
          mc('b12he-p1', 'find-error',
            q('Một bạn viết: “Hang sâu tối om, không có cây xanh, nên trong hang chẳng thể có hệ sinh thái nào.” Bạn nhầm ở đâu?', 'A classmate writes: “A deep cave is pitch dark with no green plants, so there can be no ecosystem in it.” Where is the slip?'),
            [
              [q('Trong hang tối cây vẫn quang hợp được', 'Plants can photosynthesise in the dark'), q('Quang hợp cần gì mà hang không có?', 'What does photosynthesis need that a cave lacks?')],
              [q('Động vật trong hang sống bằng đá vôi', 'Cave animals live by eating limestone'), q('Đá có cho con vật năng lượng không?', 'Does rock give an animal energy?')],
              [q('Hang nào cũng có lỗ thủng cho nắng vào', 'Every cave has a hole to let sunshine in'), q('Hang trong đề có ánh sáng không?', 'Is there light in the cave described?')],
              [q('Thức ăn có thể được mang từ ngoài vào', 'Food can be carried in from the outside'), q('Dơi ăn ngoài trời, về thải phân nuôi cả hang.', 'Bats feed outside, and their droppings feed the cave.'), true]
            ],
            q('Phân dơi nuôi nấm và côn trùng, chúng lại nuôi nhện, cá mù. Hang vẫn dựa vào nắng, chỉ là qua đường vòng.', 'Bat droppings feed fungi and insects, which feed spiders and blind fish. The cave still depends on sunlight, just indirectly.'),
            { svg: figP1, alt: q('Con dơi trong hang tối.', 'A bat in a dark cave.') }),
          mc('b12he-p2', 'what-if',
            q('Khu vườn trong chai đang xanh tốt. Nếu cất chai vào tủ tối, để đó nhiều tháng thì sao?', 'The bottle garden is lush and green. What if it is put in a dark cupboard and left for many months?'),
            [
              [q('Vẫn xanh mãi, vì chai đã kín', 'Green for ever; the bottle is sealed'), q('Trong chai còn thứ gì phải vào từ bên ngoài?', 'What must still enter from outside?')],
              [q('Lớn nhanh hơn, vì được yên tĩnh', 'Faster growth, thanks to the quiet'), q('Cây làm ra đường nhờ yên tĩnh hay nhờ gì?', 'Do plants make sugar from quiet, or from what?')],
              [q('Cây chết dần, vì hết nắng để dùng', 'The plant slowly dies with no sunlight'), q('Vật chất đi vòng được, năng lượng thì phải nạp mãi.', 'Matter can go round; energy must keep coming.'), true],
              [q('Chai đầy nước, vì cây ngừng uống', 'It fills with water, as plants stop drinking'), q('Nước trong chai kín có tự sinh thêm không?', 'Does new water appear in a sealed bottle?')]
            ],
            q('Trái Đất cũng gần giống chai ấy: hầu như không nhận thêm nước hay carbon, nhưng ngày nào cũng nhận nắng.', 'Earth is much like that bottle: it gains hardly any water or carbon, yet it receives sunlight every day.'),
            { svg: figP2, alt: q('Chai cây đưa vào tủ tối.', 'A plant bottle going into a dark cupboard.') }),
          mc('b12he-p3', 'explain',
            q('Rừng nhiệt đới xanh um. Vậy mà chặt rừng trồng ngô, chỉ vài vụ sau đất đã bạc màu, ngô còi cọc. Vì sao?', 'A tropical forest is lush. Yet clear it for corn and after a few harvests the soil is worn out and the corn stunted. Why?'),
            [
              [q('Vì cây ngô có độc nên làm hỏng hết cả đất trong vườn', 'Corn is poisonous and spoils all the soil in the garden'), q('Nơi khác trồng ngô bao đời, đất có hỏng vì độc không?', 'Elsewhere corn has grown for ages. Is that soil poisoned?')],
              [q('Vì phần lớn chất nuôi cây nằm trong cây rừng, đã bị chở đi', 'Most of the plant food was in the trees, and it was taken'), q('Lá mục được rễ hút lại ngay, đất giữ rất ít.', 'Roots took back rotting leaves at once; soil held little.'), true],
              [q('Vì đất rừng chỉ chịu nuôi những cây do chim gieo xuống', 'Forest soil will just feed trees whose seeds birds dropped'), q('Rễ cây có biết ai gieo hạt không?', 'Do roots know who sowed the seed?')],
              [q('Vì nắng chiếu xuống nhiều hơn làm cho đất nặng thêm', 'More sunshine reaches the ground and makes the soil heavier'), q('Nắng có cân nặng để cộng vào đất không?', 'Has sunshine any weight to add?')]
            ],
            q('Mất tán lá, mưa lại rửa trôi nốt lớp đất mặt. Trồng xen cây họ đậu, phủ rơm và giữ hàng cây sẽ đỡ hơn.', 'With no canopy, rain washes away the topsoil too. Beans between rows, a straw cover and lines of trees all help.'),
            { svg: figP3, alt: q('Rừng thành ruộng ngô.', 'Forest turned into a corn field.') }),
          {
            id: 'b12he-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi vụ, một hecta ngô lấy đi 84 kg đạm. Lá mục trả lại 19 kg, vi khuẩn trong đất thêm 8 kg. Đất còn hụt bao nhiêu kg?', 'Each crop, one hectare of corn takes away 84 kg of nitrogen. Rotting leaves give back 19 kg and soil bacteria add 8 kg. How many kg short is the soil?'),
            figure: { svg: figP4, alt: q('Ngô, mũi tên ra và mũi tên vào.', 'Corn, an arrow out and an arrow in.') },
            answer: 57, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 65, feedback: q('Con quên phần vi khuẩn góp vào.', 'You left out what the bacteria add.') },
              { value: 76, feedback: q('Con quên phần lá mục trả lại.', 'You left out what the leaves give back.') }
            ],
            wrongFeedback: q('Có mấy nguồn trả đạm về cho đất?', 'How many sources give nitrogen back?'),
            hint: q('Lấy phần mất đi trừ cả hai phần được trả.', 'Take both returns away from the loss.'),
            explain: q('84 − 19 − 8 = 57 (kg). Thực tế phải bón nhiều hơn số hụt, vì một phần phân bị mưa cuốn đi.', '84 − 19 − 8 = 57 (kg). In practice farmers add more than that, as rain carries some fertiliser away.')
          },
          {
            id: 'b12he-p5', type: 'order', kind: 'predict',
            prompt: q('Một chiếc lá vàng trong rừng. Xếp đường đi của chất khoáng trong lá.', 'A yellow leaf in the forest. Put in order the journey of the minerals in it.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lá rụng xuống mặt đất', 'The leaf drops to the ground') },
              { text: q('Giun, mối cắn lá thành vụn', 'Worms and termites chew it to bits') },
              { text: q('Nấm, vi khuẩn làm vụn tan hết', 'Fungi and bacteria dissolve the bits') },
              { text: q('Rễ cây hút chất khoáng lên', 'Roots draw the minerals up') }
            ],
            wrongFeedback: q('Rễ có hút được cả chiếc lá không?', 'Can roots take in a whole leaf?'),
            hint: q('Rụng, vụn, tan, hút.', 'Drop, chew, dissolve, draw up.'),
            explain: q('Ở rừng nóng ẩm, cả đường đi này chỉ mất vài tháng. Ở xứ lạnh có khi mất nhiều năm.', 'In a warm wet forest the whole trip takes a few months. In cold lands it may take years.')
          },
          mc('b12he-p6', 'compute',
            q('Một hồ chứa 13 440 m³ nước. Suối đổ vào 40 m³ mỗi giờ, và chảy ra cũng chừng ấy. Bao nhiêu ngày thì suối đổ vào bằng cả hồ nước?', 'A lake holds 13 440 m³ of water. A stream brings 40 m³ an hour and as much flows out. In how many days does the stream bring a whole lakeful?'),
            [
              [q('14', '14'), q('13 440 : 40 = 336 giờ, 336 : 24 = 14 ngày.', '13 440 : 40 = 336 hours, 336 : 24 = 14 days.'), true],
              [q('336', '336'), q('Đó là số giờ. Một ngày có bao nhiêu giờ?', 'That is hours. How many hours in a day?')],
              [q('560', '560'), q('Con chia cho 24 rồi. Còn 40 mét khối thì sao?', 'You divided by 24. What about the 40 cubic metres?')],
              [q('960', '960'), q('Đó là lượng nước vào trong một ngày.', 'That is the water that comes in one day.')]
            ],
            q('Hồ thay nước nhanh thì mau sạch lại. Hồ gần như không có dòng chảy, bẩn một lần là bẩn rất lâu.', 'A lake that is renewed fast clears quickly. One with hardly any flow stays dirty for a very long time.'),
            { svg: figP6, alt: q('Hồ có suối vào và ra.', 'A lake with a stream in and out.') })
        ]
      },
      apply: {
        intro: q('Ông đốt lá, chiếc chai trả lại, và cái đầm lầy cuối xóm.', 'Grandpa burning leaves, a returned bottle, and the marsh down the lane.'),
        questions: [
          mc('b12he-a1', 'real-world',
            q('Ngày nào ông cũng quét sạch lá dưới gốc cây rồi đốt. Cây mỗi năm một còi, khói bay cả xóm. Con gợi ý gì với ông?', 'Each day Grandpa sweeps up the leaves under his trees and burns them. The trees grow weaker yearly and smoke fills the lane. What do you suggest?'),
            [
              [q('Gom lá phủ quanh gốc hoặc ủ thành phân để trả lại cho cây', 'Spread the leaves round the trees or compost them for later'), q('Đốt thì phần lớn đạm bay lên trời theo khói.', 'Burning sends most of the nitrogen up in smoke.'), true],
              [q('Đốt vào ban đêm để khỏi ai nhìn thấy khói bay lên trời nữa', 'Burn at night, so nobody can see the smoke rising any more'), q('Đốt đêm thì khói có hết độc, cây có hết đói không?', 'At night is smoke harmless, or the tree fed?')],
              [q('Bỏ lá vào bao rồi đem quẳng xuống con mương ở đầu xóm', 'Bag up the leaves and throw them into the ditch down the lane'), q('Mương nghẽn, còn cây thì được gì?', 'The ditch clogs, and what does the tree get?')],
              [q('Chặt bớt cành cho cây ít lá đi, như vậy khỏi phải quét', 'Cut off branches so it has few leaves and needs no sweeping'), q('Cây làm ra thức ăn bằng bộ phận nào?', 'Which part of a tree makes its food?')]
            ],
            q('Để lá cách gốc một gang tay cho gốc khỏi thối. Khói đốt lá hại phổi, nhất là trẻ nhỏ và người già.', 'Keep leaves a hand’s width from the trunk so it does not rot. Leaf smoke harms lungs, above all in the young and old.'),
            { svg: figA1, alt: q('Lá rụng và lửa.', 'Fallen leaves and fire.') }),
          mc('b12he-a2', 'connect',
            q('Chai nước ngọt thuỷ tinh uống xong đem trả, nhà máy rửa rồi đổ đầy bán tiếp. Một cái chai dùng được mấy chục lượt. Giống ý nào trong bài?', 'A glass drink bottle is returned, washed, refilled and sold again. One bottle serves dozens of times. Which idea here is that like?'),
            [
              [q('Nắng dùng một lần rồi thành nhiệt', 'Sunlight is used once, then heat'), q('Cái chai có biến mất sau khi dùng không?', 'Does the bottle vanish after use?')],
              [q('Thành phố phải chở gạo từ xa', 'Cities bring rice from far away'), q('Chai được dùng lại hay phải mua chai mới?', 'Is the bottle reused or bought new?')],
              [q('Dơi mang thức ăn vào hang tối', 'Bats bring food into a dark cave'), q('Ở đây có thứ gì từ ngoài vào một chiều không?', 'Is anything coming in one way here?')],
              [q('Chất khoáng quay vòng, dùng lại', 'Minerals go round and are reused'), q('Đất, cây, con vật, rồi lại về đất.', 'Soil, plant, animal, and back to soil.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: rửa chai phải có người và tốn điện, còn trong rừng, nấm và vi khuẩn làm việc ấy để tự nuôi mình.', 'The picture breaks at one point: washing bottles takes people and power, while in a forest fungi and bacteria do it to feed themselves.'),
            { svg: figA2, alt: q('Cái chai và vòng tròn mũi tên.', 'A bottle and a circling arrow.') }),
          {
            id: 'b12he-a3', type: 'open', kind: 'explain',
            prompt: q('Có người nói: “Cái đầm lầy kia chỉ có muỗi với cỏ, lấp đi cho gọn.” Con nói gì với người ấy?', 'Someone says: “That marsh is just mosquitoes and weeds; fill it in and tidy up.” What do you tell them?'),
            figure: { svg: figA3, alt: q('Đám sậy, con chim và con cá.', 'Reeds, a bird and a fish.') },
            points: [
              q('Đầm giữ nước mưa, đỡ ngập cho xóm.', 'A marsh holds rain and spares homes a flood.'),
              q('Rễ cây và vi khuẩn trong đầm lọc bớt chất bẩn.', 'Its roots and bacteria filter out dirt.'),
              q('Cá, ếch, chim sống ở đó, và ăn bớt muỗi.', 'Fish, frogs and birds live there and eat mosquitoes.')
            ],
            model: q('Con nói đầm như miếng bọt biển: mưa to thì giữ nước, lấp đi là xóm dễ ngập. Rễ sậy và vi khuẩn trong bùn lọc bớt nước bẩn. Cá con, ếch, chuồn chuồn ở đó ăn bớt muỗi. Muốn đỡ muỗi thì dọn rác, thả cá bản địa, đậy lu nước trong nhà, đừng lấp đầm.', 'I would say a marsh is like a sponge: it holds heavy rain, and filled in, homes flood. Reed roots and mud bacteria clean dirty water. Fish, frogs and dragonflies there eat mosquitoes. To have fewer, clear litter, add local fish and cover water jars at home. Do not fill it in.'),
            explain: q('Muỗi vằn gây sốt xuất huyết thường đẻ ở chỗ nước đọng nhỏ quanh nhà như lu, lọ hoa, lốp xe hơn là ở đầm lớn.', 'The mosquito that carries dengue mostly breeds in small still water round homes, such as jars, vases and tyres, not in big marshes.')
          }
        ],
        mission: q('Chôn một chiếc lá và một mẩu ni lông nhỏ trong chậu đất ẩm. Một tháng sau đào lên, thứ nào đổi? Nhớ rửa tay.', 'Bury a leaf and a small bit of plastic in a pot of damp soil. Dig them up after a month. Which has changed? Wash your hands.')
      },
      review: {
        cards: [
          { id: 'b12he-r1', front: q('Hệ sinh thái gồm gì?', 'What makes an ecosystem?'), back: q('Quần xã và môi trường sống của nó.', 'A community and its surroundings.') },
          { id: 'b12he-r2', front: q('Ba nhóm sinh vật trong hệ?', 'Which three groups?'), back: q('Sản xuất, tiêu thụ, phân giải.', 'Producers, consumers, decomposers.') },
          { id: 'b12he-r3', front: q('Vật chất và năng lượng khác nhau thế nào?', 'How do matter and energy differ?'), back: q('Vật chất đi vòng, năng lượng đi một chiều.', 'Matter goes round, energy goes one way.') },
          { id: 'b12he-r4', front: q('Hệ nhân tạo cần gì thêm?', 'What extra do artificial ones need?'), back: q('Người thêm phân, thức ăn hay điện.', 'People adding fertiliser, food or power.') },
          { id: 'b12he-r5', front: q('Vì sao cần sinh vật phân giải?', 'Why do we need decomposers?'), back: q('Để trả chất khoáng từ xác về đất.', 'To return minerals from the dead to soil.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
