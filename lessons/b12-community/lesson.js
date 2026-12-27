/* Lesson: b12-community — Quần xã sinh vật (Sinh học 12, Bài 26). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-community/who-lab'].model, D = M.draw;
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
  function star(x, y, r, c) { var d = '', i, a, R; for (i = 0; i < 10; i += 1) { a = Math.PI * (i / 5 - 0.5); R = i % 2 ? r * 0.42 : r; d += (i ? ' L' : 'M') + Math.round((x + R * Math.cos(a)) * 10) / 10 + ',' + Math.round((y + R * Math.sin(a)) * 10) / 10; } return tri(d + ' Z', c || '#f97316'); }
  function mussel(x, y) { return tri('M' + (x - 9) + ',' + (y + 9) + ' Q' + (x - 9) + ',' + (y - 9) + ' ' + (x + 9) + ',' + (y - 9) + ' Q' + (x + 10) + ',' + (y + 7) + ' ' + (x - 9) + ',' + (y + 9) + ' Z', '#475569'); }
  function kelp(x) { return path('M' + x + ',104 Q' + (x - 12) + ',88 ' + x + ',72 Q' + (x + 12) + ',56 ' + x + ',40 Q' + (x - 8) + ',30 ' + x + ',22', '#4d7c0f', 7); }
  function urchin(x, y) { return path('M' + (x - 18) + ',' + y + ' H' + (x + 18) + ' M' + x + ',' + (y - 18) + ' V' + (y + 18) + ' M' + (x - 13) + ',' + (y - 13) + ' L' + (x + 13) + ',' + (y + 13) + ' M' + (x + 13) + ',' + (y - 13) + ' L' + (x - 13) + ',' + (y + 13), '#4c1d95', 3) + dot(x, y, 9, '#7c3aed'); }
  function ladybug(x, y) { return dot(x + 13, y, 6, INK) + dot(x, y, 13, '#ef4444') + path('M' + (x - 13) + ',' + y + ' H' + (x + 13), INK, 3) + '<circle cx="' + (x - 3) + '" cy="' + (y - 6) + '" r="2.6" fill="' + INK + '"/><circle cx="' + (x - 3) + '" cy="' + (y + 6) + '" r="2.6" fill="' + INK + '"/>'; }
  function grub(x, y) { return dot(x - 18, y, 8, '#fde68a') + dot(x - 6, y - 3, 8, '#fde68a') + dot(x + 6, y, 8, '#fde68a') + dot(x + 19, y - 2, 9, '#f59e0b'); }
  function ant(x, y) { return path('M' + (x - 2) + ',' + y + ' L' + (x - 9) + ',' + (y + 13) + ' M' + (x + 1) + ',' + y + ' V' + (y + 13) + ' M' + (x + 4) + ',' + y + ' L' + (x + 11) + ',' + (y + 13) + ' M' + (x + 14) + ',' + (y - 4) + ' L' + (x + 21) + ',' + (y - 12), INK, 3) + dot(x - 11, y, 8, '#eab308') + dot(x + 1, y, 5, '#eab308') + dot(x + 12, y - 1, 6, '#eab308'); }
  function snake(x, y) { return path('M' + x + ',' + y + ' Q' + (x + 12) + ',' + (y - 22) + ' ' + (x + 24) + ',' + y + ' Q' + (x + 36) + ',' + (y + 22) + ' ' + (x + 48) + ',' + y + ' Q' + (x + 56) + ',' + (y - 14) + ' ' + (x + 66) + ',' + (y - 10), '#15803d', 10) + '<ellipse cx="' + (x + 70) + '" cy="' + (y - 11) + '" rx="10" ry="7" fill="#15803d" stroke="' + INK + '" stroke-width="2.5"/><circle cx="' + (x + 73) + '" cy="' + (y - 13) + '" r="2" fill="#fff"/>'; }
  function wasp(x, y) { return tri('M' + (x - 4) + ',' + (y - 9) + ' Q' + (x - 20) + ',' + (y - 34) + ' ' + (x + 2) + ',' + (y - 28) + ' Q' + (x + 8) + ',' + (y - 20) + ' ' + (x + 4) + ',' + (y - 9) + ' Z', '#e0f2fe') + '<ellipse cx="' + x + '" cy="' + y + '" rx="20" ry="11" fill="#facc15" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 8) + ',' + (y - 9) + ' V' + (y + 9) + ' M' + x + ',' + (y - 10) + ' V' + (y + 10) + ' M' + (x + 8) + ',' + (y - 9) + ' V' + (y + 9), INK, 4) + dot(x + 25, y - 2, 8, '#dc2626'); }
  function shop(x, c) { return tile(x, 50, 56, 50, '#fff') + '<rect x="' + (x - 4) + '" y="34" width="64" height="18" rx="4" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 14) + ',76 H' + (x + 42) + ' Q' + (x + 40) + ',92 ' + (x + 28) + ',92 Q' + (x + 16) + ',92 ' + (x + 14) + ',76', INK, 3); }
  function quad(x, y, a) { return a.map(function (k, i) { var X = x + i % 3 * 24, Y = y + Math.floor(i / 3) * 24; return k === 0 ? dot(X, Y, 8, '#4ade80') : k === 1 ? tri('M' + (X - 8) + ',' + (Y - 8) + ' H' + (X + 8) + ' V' + (Y + 8) + ' H' + (X - 8) + ' Z', OR) : tri('M' + X + ',' + (Y - 9) + ' L' + (X + 9) + ',' + (Y + 8) + ' H' + (X - 9) + ' Z', BL); }).join(''); }

  var figHook = card(star(76, 62, 26) + go(110, 62, 142, 62, INK) + sep(156) + mussel(178, 44) + dot(204, 44, 8, '#4ade80') + dot(180, 74, 8, '#f9a8d4') + tri('M204,64 L214,84 H194 Z', YE) + sep(232) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figWho = card(bush(62, 40) + bush(88, 62) + bush(62, 80) + bird(126, 60, 0.6, '#fde047', 8) + sep(160) + star(194, 62, 24) + sep(228) + mussel(254, 44) + mussel(280, 44) + mussel(254, 76) + mussel(280, 76) + mussel(306, 60), 126);
  var figMany = card(quad(56, 38, [0, 1, 2, 1, 2, 0, 2, 0, 1]) + tick(150, 62) + sep(180) + quad(210, 38, [0, 0, 0, 0, 1, 0, 0, 0, 2]) + no(304, 62), 126);
  var figJobs = card(sun(62, 34) + leaf(94, 78) + go(134, 72, 162, 72, INK) + grub(200, 72) + sep(248) + germ(276, 62, 15) + sep(304) + dots([[326, 50], [340, 66], [324, 80]], '#92400e'), 126);

  /* learning part 2 */
  var figHelp = card(minnow(66, 62, 1, OR) + path('M106,100 V70 M118,100 V60 M130,100 V72', '#f472b6', 7) + tick(150, 44) + sep(176) + path('M196,30 V104', '#92400e', 14) + path('M206,64 Q222,50 230,34 M206,68 Q224,66 238,58', GN, 5) + dot(228, 74, 7, '#f0abfc') + sep(258) + tick(300, 62), 126);
  var figHarm = card(minnow(62, 62, 1.1, BL) + go(98, 62, 122, 62, RD) + minnow(144, 62, 0.6, OR) + sep(176) + leaf(222, 78) + grub(222, 48) + sep(268) + germ(308, 62, 16), 126);
  var figNiche = card(bush(82, 60) + bird(48, 34, 0.55, '#fde047', 8) + sun(136, 40) + sep(168) + moon(196, 44) + bird(226, 80, 0.55, '#a8a29e', 8) + sep(262) + tick(306, 62), 126);

  /* where you meet it */
  var figAnt = card(ant(66, 44) + ant(108, 78) + go(134, 62, 158, 62, INK) + grub(190, 62) + sep(228) + bush(252, 58) + dot(290, 52, 14, OR) + dot(318, 74, 14, OR), 126);
  var figAlien = card(tile(38, 28, 90, 74, '#bae6fd') + [[56, 44], [82, 44], [108, 44], [68, 66], [96, 66], [56, 88], [82, 88], [108, 88]].map(function (p) { return dot(p[0], p[1], 9, '#4ade80'); }).join('') + sep(148) + minnow(184, 62, 1, BL) + sep(222) + no(250, 62) + sep(278) + man(314), 126);

  /* questions */
  var figC1 = card(path('M52,104 V60 M84,104 V84 M112,104 V94', '#92400e', 6) + dot(52, 42, 19, '#22c55e') + dot(84, 74, 13, '#4ade80') + dot(112, 90, 8, '#86efac') + sep(138) + path('M166,104 V70 M206,104 V70', '#92400e', 6) + dot(166, 54, 17, '#22c55e') + dot(206, 54, 17, '#22c55e') + sep(240) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(tile(40, 26, 96, 78, '#e0f2fe') + dots([[60, 44], [84, 54], [64, 74], [100, 86]], '#a855f7') + dots([[112, 42], [84, 88], [116, 66]], '#facc15') + sep(156) + dots([[180, 50], [196, 62], [180, 78]], '#92400e') + sep(218) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(path('M40,58 H140', '#92400e', 14) + path('M92,50 V30 M92,42 L72,28 M92,40 L112,26', GN, 5) + dot(72, 26, 7, '#4ade80') + dot(112, 24, 7, '#4ade80') + dot(92, 24, 7, '#4ade80') + sep(160) + drop(194, 62) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(minnow(82, 62, 1.7, '#94a3b8') + sep(136) + minnow(168, 62, 0.7, '#22d3ee') + no(206, 62) + sep(232) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(wasp(76, 72) + sep(124) + bird(170, 66, 0.8, '#a8a29e', 8) + sep(226) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return tile(40 + i % 4 * 30, 32 + Math.floor(i / 4) * 34, 28, 30, i % 3 ? '#bbf7d0' : '#fff'); }).join('') + sep(180) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ladybug(66, 62) + go(98, 62, 126, 62, INK) + dots([[146, 40], [166, 48], [148, 62], [170, 70], [150, 84]], '#86efac') + sep(196) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(leaf(82, 62) + dots([[60, 90], [76, 96], [92, 90]], '#86efac') + sep(134) + ladybug(168, 62) + sep(206) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(shop(46, '#f87171') + shop(128, BL) + sep(208) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(snake(44, 66) + sep(144) + path('M206,74 Q222,84 228,70', '#94a3b8', 4) + '<ellipse cx="190" cy="70" rx="19" ry="12" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3"/>' + dot(168, 64, 8, '#cbd5e1') + sep(242) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(quad(56, 38, [0, 1, 2, 1, 2, 0, 2, 0, 1]) + sep(136) + minnow(166, 62, 0.8, OR) + tick(202, 62) + sep(228) + ant(262, 62) + bush(314, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-community',
    version: 1,
    minutes: 45,
    summary: q('Quần xã là nhiều loài sống chung một nơi: có loài giúp nhau, có loài ăn nhau, có loài tranh nhau. Mất một loài chủ chốt, cả quần xã đổi theo.', 'A community is many species in one place: some help, some eat, some compete with each other. Lose a keystone species and the whole community shifts.'),
    terms: [q('quần xã', 'community'), q('loài chủ chốt', 'keystone species'), q('cộng sinh', 'mutualism'), q('ổ sinh thái', 'ecological niche')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 26: Quần xã sinh vật', 'Grade 12 biology: communities (Vietnamese)'), url: 'https://www.youtube.com/watch?v=nORZSJRlfg0' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Các mối quan hệ sinh thái (tiếng Anh)', 'Ecological Relationships'), url: 'https://www.youtube.com/watch?v=rNjPI84sApQ' }
    ],
    steps: {
      hook: {
        scenario: q('Trên một bãi đá ven biển có 15 loài sống bám. Sao biển ở đó chuyên ăn thịt con trai. Có người nhặt hết sao biển ném đi, suốt nhiều năm liền.', 'A rocky shore had 15 species living on it. Its starfish fed mostly on mussels. Someone threw every starfish away, year after year.'),
        prompt: q('Số loài trên bãi đá sẽ ra sao?', 'What happens to the number of species?'),
        figure: { svg: figHook, alt: q('Con sao biển, rồi các loài khác nhau trên đá.', 'A starfish, then different kinds on the rock.') },
        options: [
          { text: q('Tăng lên, vì hết kẻ ăn thịt', 'It rises, with the hunter gone') },
          { text: q('Vẫn vậy, chỉ thiếu sao biển', 'It stays, just without starfish') },
          { text: q('Giảm còn khoảng một nửa', 'It falls to about half') }
        ],
        answer: 2,
        reveal: q('Còn khoảng 8 loài. Không ai ăn, trai mọc kín mặt đá, chen hết chỗ của hà, ốc và rong. Sao biển ít con nhưng giữ chỗ cho cả bãi, nên gọi là loài chủ chốt. Nhà khoa học Robert Paine làm thí nghiệm này ở bờ biển nước Mỹ.', 'About 8 were left. With nothing eating them, mussels covered the rock and squeezed out barnacles, snails and seaweed. Starfish were few, yet they kept room for all, so they are called a keystone species. The scientist Robert Paine did this on the American coast.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-community/who-lab',
        tasks: [
          { id: 'b12co-t1', auto: true, text: q('Mở Ai được lợi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who gains. Get 4 cases right on the first guess.') },
          { id: 'b12co-t2', auto: true, text: q('Mở Đa dạng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Diversity. Get 4 cases right on the first guess.') },
          { id: 'b12co-t3', auto: false, text: q('Ra vườn hay công viên, tìm ba cặp loài đang sống dính với nhau. Cặp nào cùng lợi? Chỉ nhìn, đừng bắt. Làm xong thì đánh dấu.', 'In a garden or park find three pairs of species living close. Which pair both gain? Just look, do not catch. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ai sống ở đây', 'Who lives here'), items: [
              { svg: figWho, alt: q('Bụi cây và chim, con sao biển, đám trai.', 'Bushes and a bird, a starfish, a bed of mussels.'), text: q('**Quần xã**: mọi **loài** sống cùng nơi. **Loài ưu thế** rất đông hoặc to; **loài chủ chốt** ít mà giữ cả nhóm.', '**Community**: all **species** in one place and time. **Dominant** ones are many or large; **keystone** ones are few but hold it together.') },
              { svg: figMany, alt: q('Ô chia đều ba loài, ô một loài lấn át.', 'One plot shared evenly by three kinds, one swamped by a single kind.'), text: q('**Độ đa dạng** cao khi **nhiều loài** và số con chia khá **đều** nhau.', '**Diversity** is high with **many species** in fairly **even** numbers.') },
              { svg: figJobs, alt: q('Nắng vào lá, con sâu ăn lá, vi khuẩn, đất.', 'Sun on a leaf, a grub that eats it, bacteria, soil.'), text: q('Ba việc: **sản xuất** ra thức ăn, **tiêu thụ**, và **phân giải** xác chết trả lại đất.', 'Three jobs: **producers** make food, **consumers** eat it, **decomposers** return the dead to the soil.') }
          ] },
          { type: 'check', question: mc('b12co-c1', 'explain',
            q('Rừng nhiều tầng: cây cao, cây nhỡ, bụi thấp. Rừng trồng chỉ một tầng cây bằng nhau. Vì sao rừng nhiều tầng có nhiều loài chim hơn hẳn?', 'One forest has tall trees, small trees and low bushes. A plantation has one even layer. Why does the layered forest hold many more kinds of birds?'),
            [
              [q('Vì chim thích ngắm cảnh nên bay về đó ở', 'Birds love a fine view and all fly there to live'), q('Chim cần gì mỗi ngày để sống?', 'What does a bird need each day to live?')],
              [q('Vì mỗi tầng có món ăn và chỗ làm tổ khác nhau', 'Each layer offers its own food and nesting places'), q('Loài ăn trên ngọn, loài nhặt dưới đất, ít giành nhau.', 'Some feed at the top, some on the ground, with little fighting.'), true],
              [q('Vì cây trong rừng trồng đều có độc với mọi con chim', 'Every plantation tree is poisonous to all the birds'), q('Vẫn có vài loài chim ở rừng trồng. Vậy cây có độc không?', 'A few birds do live there. Are the trees poisonous?')],
              [q('Vì rừng nhiều tầng không bao giờ có con thú nào khác', 'A layered forest never has any other animals at all'), q('Nhiều chỗ ở thì thú khác có tới không?', 'With many homes, would other animals stay away?')]
            ],
            q('Các loài xếp theo tầng như vậy gọi là phân tầng. Ao cá cũng có tầng: mè ở trên, trắm ở giữa, chép ở đáy.', 'Species arranged by layer like this is called stratification. Fish ponds have layers too: silver carp on top, grass carp midway, common carp at the bottom.'),
            { svg: figC1, alt: q('Rừng nhiều tầng và rừng một tầng.', 'A layered forest and a one-layer plantation.') }) },
          { type: 'chain', title: q('Sống với nhau', 'Living together'), items: [
              { svg: figHelp, alt: q('Cá hề và hải quỳ. Phong lan trên thân cây.', 'A clownfish with an anemone. An orchid on a trunk.'), text: q('**Hỗ trợ**: **cộng sinh** cần nhau, **hợp tác** cùng lợi mà không bắt buộc, **hội sinh** chỉ một bên lợi.', '**Helping**: **mutualism** when both need it, **cooperation** when both gain but could part, **commensalism** when one gains.') },
              { svg: figHarm, alt: q('Cá lớn đuổi cá nhỏ, con sâu trên lá, con vi khuẩn.', 'A big fish chases a small one, a grub on a leaf, a germ.'), text: q('**Đối kháng**: ăn thịt hay ăn lá, **kí sinh**, **cạnh tranh**, và tiết chất làm hại loài khác.', '**Opposing**: eating others, **parasitism**, **competition**, and releasing chemicals that harm.') },
              { svg: figNiche, alt: q('Chim ăn ban ngày, chim ăn ban đêm.', 'A bird of the day, a bird of the night.'), text: q('**Ổ sinh thái**: loài ăn gì, ở đâu, lúc nào. Mỗi loài có một cách sống riêng.', '**Niche**: what a species eats, where and when. Each has its own way of life.') }
          ] },
          { type: 'check', question: mc('b12co-c2', 'predict',
            q('Trong một lọ kín, thả hai loài trùng nhỏ xíu cùng ăn đúng một thứ, ở cùng một chỗ. Lâu dần thì sao?', 'Two tiny creatures that eat exactly the same food in the same spot are put in one jar. What happens in time?'),
            [
              [q('Hai loài lai nhau thành một loài mới to hơn', 'They mix into one new and larger species'), q('Hai loài khác nhau có sinh con với nhau được không?', 'Can two different species breed together?')],
              [q('Cả hai cùng đông mãi vì có bạn', 'Both keep growing, now they have company'), q('Thức ăn trong lọ có nhiều mãi không?', 'Does the food in a jar last for ever?')],
              [q('Một loài thắng, loài còn lại mất hẳn', 'One wins and the other dies out'), q('Loài ăn nhanh hơn một chút cũng đủ lấn dần loài kia.', 'Even a slightly faster eater slowly crowds out the other.'), true],
              [q('Chúng thay phiên nhau, mỗi loài ăn một ngày', 'They take turns, one feeding each day'), q('Có ai chia lịch cho chúng không?', 'Is anyone drawing up a timetable?')]
            ],
            q('Nhà khoa học Gause làm thí nghiệm này với trùng giày. Ngoài đời, các loài ở chung được nhờ ăn khác giờ, khác chỗ hoặc khác món.', 'The scientist Gause did this with Paramecium. In nature species share a place by feeding at other hours, in other spots, or on other food.'),
            { svg: figC2, alt: q('Lọ có hai loài và chút thức ăn.', 'A jar with two species and a little food.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figAnt, alt: q('Kiến vàng đi bắt sâu trên cây cam.', 'Yellow ants hunt grubs on an orange tree.'), text: q('Nhà vườn miền Tây nuôi **kiến vàng** trong vườn cam để bắt sâu: đó là dùng **thiên địch**.', 'Mekong Delta growers keep **weaver ants** in orange groves to catch pests: **natural enemies** at work.') },
              { svg: figAlien, alt: q('Bèo phủ kín ao, cá thiếu khí. Người vớt bèo.', 'Weed covers a pond, fish lack air. A person clears it.'), text: q('**Loài ngoại lai xâm hại** như bèo tây, ốc bươu vàng: tới nơi mới, **không ai ăn**, lấn hết chỗ.', '**Invasive species** such as water hyacinth: in a new place **nothing eats** them and they take over.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Hai loài có thể đổi quan hệ: lúc nhỏ giúp nhau, lúc thiếu ăn lại tranh nhau. Bảng xếp loại chỉ là cách nhìn cho dễ.', 'Two species may switch: helping at one time, competing when food is short. The list is just an easy way to look.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Các loài chia đều, cá giúp nhau, kiến giữ cây.', 'Species shared evenly, fish helping, an ant guarding a tree.') },
        keyPoints: [
          { svg: figMany, alt: q('Mấy loài? Đều không?', 'How many? How even?'), text: q('Nhiều loài, chia đều thì đa dạng.', 'Many species, evenly shared: diverse.') },
          { svg: figHelp, alt: q('Ai được gì?', 'Who gets what?'), text: q('Xem từng bên lợi, hại hay không sao.', 'Check if each side gains, loses or neither.') },
          { svg: figNiche, alt: q('Khác giờ, khác chỗ.', 'Other hours, other spots.'), text: q('Ổ sinh thái khác nhau thì đỡ tranh nhau.', 'Different niches mean less fighting.') }
        ],
        links: [
          { lesson: 'b12-popecology', note: q('Nhiều quần thể cùng một nơi hợp thành quần xã.', 'Many populations in one place make a community.') },
          { lesson: 'b12-ecofactors', note: q('Loài khác cũng là một nhân tố sinh thái.', 'Other species are ecological factors too.') }
        ]
      },
      practice: {
        questions: [
          mc('b12co-p1', 'find-error',
            q('Một bạn viết: “Tầm gửi lá xanh, tự làm ra đường được, nên đậu trên cây khác chẳng hại gì ai.” Bạn nhầm ở đâu?', 'A classmate writes: “Mistletoe has green leaves and makes its own sugar, so it harms no tree it sits on.” Where is the slip?'),
            [
              [q('Lá tầm gửi màu xanh là do người ta sơn lên', 'Its leaves are green because people paint them'), q('Lá xanh nhờ chất gì ở bên trong?', 'What inside a leaf makes it green?')],
              [q('Tầm gửi thật ra là một loài nấm lớn', 'Mistletoe is really a kind of big fungus'), q('Nấm có lá xanh, có hoa quả không?', 'Do fungi have green leaves, flowers and fruit?')],
              [q('Tầm gửi biết đi sang cây khác mỗi đêm', 'It can walk to another tree every night'), q('Rễ của nó cắm chặt ở đâu?', 'Where are its roots fixed?')],
              [q('Nó vẫn cắm rễ vào cành để hút nước', 'It still roots into the branch for water'), q('Nước và muối khoáng đều lấy của cây chủ.', 'Its water and minerals all come from the host.'), true]
            ],
            q('Người ta gọi tầm gửi là cây nửa kí sinh. Bám nhiều quá, cành của cây chủ khô dần.', 'Mistletoe is called a half-parasite. When there is too much of it, the host’s branches dry out.'),
            { svg: figP1, alt: q('Bụi tầm gửi trên cành cây.', 'Mistletoe on a branch.') }),
          mc('b12co-p2', 'what-if',
            q('Ở rạn san hô có loài cá nhỏ chuyên rỉa con rận bám trên mình cá lớn. Nếu bắt hết loài cá nhỏ ấy đem bán thì sao?', 'On a reef one small fish feeds on the lice that cling to big fish. What if all of these small fish are caught and sold?'),
            [
              [q('Cá lớn khoẻ hơn vì khỏi bị rỉa', 'Big fish get healthier, no longer nibbled'), q('Cá nhỏ rỉa thịt cá lớn hay rỉa con rận?', 'Does it eat the big fish, or the lice?')],
              [q('Không sao, cá lớn tự gãi được', 'No matter; big fish can scratch'), q('Cá có tay để gãi sau lưng không?', 'Has a fish hands to reach its back?')],
              [q('Cá lớn nhiều rận, yếu đi và bỏ rạn', 'Big fish get lousy, weak, and leave'), q('Một loài bé tí cũng giữ cho cả rạn khoẻ.', 'One tiny species keeps a whole reef well.'), true],
              [q('Con rận chết hết vì nhớ cá nhỏ', 'The lice die, missing the small fish'), q('Ai đang ăn con rận? Mất nó thì rận nhiều hay ít?', 'Who eats the lice? Without it, more lice or fewer?')]
            ],
            q('Người ta từng thử bắt bớt cá dọn vệ sinh ở vài rạn. Nhiều tháng sau, số loài cá ở đó ít đi thấy rõ.', 'People have tried removing cleaner fish from some reefs. Months later there were clearly fewer kinds of fish.'),
            { svg: figP2, alt: q('Cá lớn, cá nhỏ bị gạch chéo.', 'A big fish, and a small one crossed out.') }),
          mc('b12co-p3', 'explain',
            q('Có loài ruồi hiền khô, không ngòi, nhưng mình sọc vàng đen y như ong vò vẽ. Bộ áo ấy có lợi gì?', 'One harmless fly has no sting, yet is striped yellow and black just like a wasp. What good is that coat?'),
            [
              [q('Sọc vàng đen giúp ruồi bay nhanh hơn những con khác', 'Yellow and black stripes help it fly faster than others'), q('Màu sắc có đẩy cánh được không?', 'Can a colour push a wing?')],
              [q('Chim từng bị ong đốt thấy sọc là tránh, ruồi thoát', 'Birds once stung avoid the stripes, so the fly gets away'), q('Ruồi được hưởng ké tiếng dữ của ong.', 'The fly borrows the wasp’s bad name.'), true],
              [q('Ong tưởng là họ hàng nên đem mật tới nuôi con ruồi', 'Wasps take it for family and bring honey to feed it'), q('Ong vò vẽ có nuôi con vật lạ không?', 'Do wasps feed strangers?')],
              [q('Ruồi tự chọn màu ấy vì thấy ong mặc trông rất đẹp', 'The fly picked those colours because wasps look smart'), q('Con vật có tự đổi màu theo ý thích không?', 'Can an animal choose its colours at will?')]
            ],
            q('Nếu loài ruồi này đông hơn ong nhiều quá, chim sẽ thử ăn và biết bị lừa. Vì thế loài giả thường ít hơn loài thật.', 'If these flies far outnumbered wasps, birds would try them and learn the trick. So copies are usually rarer than the real thing.'),
            { svg: figP3, alt: q('Con ruồi sọc và con chim.', 'A striped fly and a bird.') }),
          {
            id: 'b12co-p4', type: 'numeric', kind: 'compute',
            prompt: q('Người ta đặt 40 ô vuông trên đồng cỏ. Cỏ gà có mặt ở 26 ô. Độ thường gặp là phần trăm số ô có loài đó. Của cỏ gà là bao nhiêu?', 'People lay 40 squares on a meadow. Bermuda grass is in 26 of them. Frequency is the per cent of squares with that species. What is it here?'),
            figure: { svg: figP4, alt: q('Các ô, nhiều ô có cỏ.', 'Squares, many with grass.') },
            answer: 65, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 26, feedback: q('Đó là số ô có cỏ. Đề hỏi phần trăm.', 'That is the number of squares. A per cent is asked for.') },
              { value: 35, feedback: q('Đó là phần của những ô không có cỏ gà.', 'That is the share of squares without the grass.') }
            ],
            wrongFeedback: q('Số ô có cỏ gà chiếm mấy phần của tất cả các ô?', 'What part of all the squares has the grass?'),
            hint: q('26 : 40, rồi đổi ra phần trăm.', '26 : 40, then turn it into a per cent.'),
            explain: q('26 : 40 = 65%. Đếm vài chục ô nhỏ rồi suy ra cả cánh đồng, khỏi phải đếm từng cây.', '26 : 40 = 65%. Count a few dozen small squares and judge the whole meadow, with no need to count every plant.')
          },
          {
            id: 'b12co-p5', type: 'order', kind: 'predict',
            prompt: q('Rái cá ăn nhím biển, nhím biển gặm tảo, cá con nấp trong tảo. Rái cá bị săn hết. Xếp chuyện gì xảy ra.', 'Otters eat sea urchins, urchins graze kelp, young fish hide in kelp. All the otters are hunted. Put the events in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Không còn ai ăn nhím biển', 'Nothing eats the urchins any more') },
              { text: q('Nhím biển đông lên khắp đáy', 'Urchins spread over the sea floor') },
              { text: q('Rừng tảo bị gặm trụi', 'The kelp forest is grazed bare') },
              { text: q('Cá con mất chỗ nấp, vắng dần', 'Young fish lose shelter and dwindle') }
            ],
            wrongFeedback: q('Con nào bị ảnh hưởng ngay khi rái cá mất?', 'Who is affected first when otters go?'),
            hint: q('Hết kẻ ăn, nhím đông, tảo trụi, cá vắng.', 'No hunter, more urchins, bare kelp, few fish.'),
            explain: q('Săn một loài mà cả vùng biển đổi theo. Khi rái cá được bảo vệ, nhiều nơi rừng tảo mọc lại.', 'Hunting one species changed a whole stretch of sea. Where otters were protected, kelp often grew back.')
          },
          mc('b12co-p6', 'compute',
            q('Vườn rau có 8 400 con rệp. Có 7 con bọ rùa, mỗi con ăn 50 rệp một ngày. Nếu rệp không đẻ thêm thì mấy ngày hết rệp?', 'A vegetable plot has 8 400 aphids. There are 7 ladybirds, each eating 50 aphids a day. If no more are born, in how many days are they gone?'),
            [
              [q('24', '24'), q('Cả đội ăn 7 × 50 = 350 con mỗi ngày. 8 400 : 350 = 24.', 'Together they eat 7 × 50 = 350 a day. 8 400 : 350 = 24.'), true],
              [q('168', '168'), q('Con đang tính cho một con bọ rùa. Có mấy con?', 'That is for one ladybird. How many are there?')],
              [q('1 200', '1 200'), q('Con mới chia cho số bọ rùa. Mỗi con ăn bao nhiêu?', 'You divided by the ladybirds. How much does each eat?')],
              [q('350', '350'), q('Đó là số rệp bị ăn trong một ngày.', 'That is the number eaten in one day.')]
            ],
            q('Thật ra rệp đẻ rất nhanh, nên bọ rùa giữ cho rệp ít đi chứ hiếm khi ăn sạch.', 'In truth aphids breed very fast, so ladybirds keep them few and rarely finish them off.'),
            { svg: figP6, alt: q('Bọ rùa và đám rệp.', 'A ladybird and aphids.') })
        ]
      },
      apply: {
        intro: q('Luống cải có rệp, hai quán cạnh nhau, và con rắn ngoài ruộng.', 'Aphids on the cabbages, two shops side by side, and a snake in the field.'),
        questions: [
          mc('b12co-a1', 'real-world',
            q('Luống cải lấm tấm rệp, trên lá cũng có nhiều bọ rùa đang ăn. Chú định phun thuốc thật mạnh. Con khuyên làm gì trước?', 'The cabbages are dotted with aphids, and many ladybirds are feeding on them. Your uncle plans to spray hard. What do you advise first?'),
            [
              [q('Phun nước rửa bớt rệp và để yên bọ rùa làm việc', 'Wash off aphids with water, leave the ladybirds to work'), q('Thuốc mạnh giết cả bọ rùa, rồi rệp quay lại nhanh hơn.', 'Strong poison kills ladybirds too, and aphids return first.'), true],
              [q('Bắt hết bọ rùa trước vì chúng đang bò kín cả lá', 'Take off all ladybirds first, as they crawl all over'), q('Bọ rùa đang ăn lá hay ăn rệp?', 'Are the ladybirds eating leaves or aphids?')],
              [q('Phun thuốc gấp đôi liều cho chắc rồi hái ăn luôn', 'Spray a double dose to be sure, then pick and eat'), q('Thuốc còn dính trên lá thì ai ăn phải?', 'Who eats the poison left on the leaves?')],
              [q('Nhổ hết luống cải rồi trồng lại đúng loại cải ấy', 'Pull it all up and plant the very same cabbage again'), q('Trồng lại món rệp thích thì rệp có tới không?', 'Plant what aphids like, and will they come?')]
            ],
            q('Nếu phải dùng thuốc, làm đúng nhãn và chờ đủ số ngày ghi trên nhãn rồi mới hái.', 'If a spray is needed, follow the label and wait the number of days it states before picking.'),
            { svg: figA1, alt: q('Lá có rệp và một con bọ rùa.', 'A leaf with aphids and a ladybird.') }),
          mc('b12co-a2', 'connect',
            q('Hai quán sát nhau cùng bán phở buổi sáng, quán nào cũng vắng. Một quán đổi sang bán cháo buổi tối, thế là cả hai đều sống được. Giống ý nào?', 'Two shops side by side both sell noodles in the morning, and both are half empty. One switches to evening porridge, and both survive. Which idea is this like?'),
            [
              [q('Cá ép đi nhờ cá mập', 'A remora rides on a shark'), q('Có quán nào đang bám vào quán kia không?', 'Is either shop clinging to the other?')],
              [q('Tu hú đẻ nhờ tổ chích', 'A cuckoo uses another’s nest'), q('Có ai lừa ai nuôi hộ không?', 'Is anyone tricked into raising another’s young?')],
              [q('Vi khuẩn cho đậu chất đạm', 'Bacteria feed the bean'), q('Hai quán có trao đổi món gì không?', 'Do the shops trade anything?')],
              [q('Khác giờ, khác món thì ở chung được', 'Other hours, other food, one home'), q('Trong rừng, cú săn đêm còn diều hâu săn ngày.', 'In the wild, owls hunt by night and hawks by day.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chủ quán nghĩ ra rồi đổi trong một tuần, còn các loài tách nhau dần qua rất nhiều đời.', 'The picture breaks at one point: a shopkeeper thinks and changes in a week, while species drift apart over very many generations.'),
            { svg: figA2, alt: q('Hai quán cạnh nhau.', 'Two shops side by side.') }),
          {
            id: 'b12co-a3', type: 'open', kind: 'explain',
            prompt: q('Một bác nói: “Rắn chỉ có hại. Gặp con nào ngoài ruộng là đập chết cho yên.” Con nói gì với bác?', 'A neighbour says: “Snakes are nothing but harm. Kill every one you meet in the fields.” What do you say?'),
            figure: { svg: figA3, alt: q('Con rắn và con chuột.', 'A snake and a mouse.') },
            points: [
              q('Rắn ăn chuột, giữ cho chuột ít phá lúa.', 'Snakes eat mice and so protect the rice.'),
              q('Mất rắn thì chuột đông lên, mất mùa.', 'Without snakes, mice multiply and crops suffer.'),
              q('Gặp rắn thì lùi ra xa, đừng bắt, đừng đập.', 'Back away from a snake; do not catch or hit it.')
            ],
            model: q('Con nói rắn ngoài ruộng ăn rất nhiều chuột. Đập hết rắn thì chuột đông lên, cắn lúa, còn phải tốn tiền mua bả. Đa số người bị cắn là do lại gần hay cố bắt. Gặp rắn mình đứng xa ra, chờ nó bò đi. Rắn vào nhà thì gọi người biết bắt đến giúp.', 'I would say field snakes eat a great many mice. Kill them all and mice multiply, gnaw the rice and cost us money for poison. Most bites come from going near or trying to catch one. Stand well back and let it go. If one enters the house, call someone trained.'),
            explain: q('Nếu bị rắn cắn: gọi 115, nằm yên, giữ chỗ cắn không cử động và đến bệnh viện ngay. Đừng rạch, hút hay đắp lá.', 'If bitten: call 115, lie still, keep the bitten part from moving and get to hospital at once. Do not cut, suck or put leaves on it.')
          }
        ],
        mission: q('Đếm số loài cây trong một mét vuông bãi cỏ, rồi trong một mét vuông vườn trồng. Chỗ nào nhiều loài hơn? Vì sao con nghĩ vậy?', 'Count the plant species in a square metre of wild grass, then in one of a planted bed. Which has more? Why do you think so?')
      },
      review: {
        cards: [
          { id: 'b12co-r1', front: q('Quần xã khác quần thể thế nào?', 'How does a community differ from a population?'), back: q('Quần xã có nhiều loài, quần thể chỉ một loài.', 'A community has many species, a population one.') },
          { id: 'b12co-r2', front: q('Loài chủ chốt là gì?', 'What is a keystone species?'), back: q('Loài ít con mà mất đi thì cả quần xã đổi.', 'A scarce species whose loss changes the whole community.') },
          { id: 'b12co-r3', front: q('Cộng sinh khác hội sinh thế nào?', 'Mutualism or commensalism?'), back: q('Cộng sinh hai bên cùng lợi, hội sinh một bên lợi.', 'Mutualism helps both, commensalism one.') },
          { id: 'b12co-r4', front: q('Độ đa dạng xem hai điều gì?', 'Which two things make diversity?'), back: q('Số loài và độ chia đều.', 'Number of species and evenness.') },
          { id: 'b12co-r5', front: q('Thiên địch là gì?', 'What is a natural enemy?'), back: q('Loài ăn hay diệt loài gây hại giúp ta.', 'A species that eats or kills pests for us.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
