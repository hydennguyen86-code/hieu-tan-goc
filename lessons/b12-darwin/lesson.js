/* Lesson: b12-darwin — Quan niệm của Darwin về chọn lọc tự nhiên và hình thành loài (Sinh học 12, Bài 20). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-darwin/selection-lab'].model, D = M.draw;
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
  var BL = '#60a5fa', OR = '#fb923c', GN = '#16a34a', RD = '#dc2626';
  function tri(p, c) { return '<path d="' + p + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /** k: scale, h: half height of the beak */
  function bird(x, y, k, c, h) {
    return path('M' + (x - 3 * k) + ',' + (y + 14 * k) + ' V' + (y + 24 * k) + ' M' + (x + 5 * k) + ',' + (y + 14 * k) + ' V' + (y + 24 * k), INK, 3) + tri('M' + (x - 30 * k) + ',' + (y - 8 * k) + ' Q' + x + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + (y - 4 * k) + ' Q' + (x + 14 * k) + ',' + (y + 15 * k) + ' ' + (x - 4 * k) + ',' + (y + 15 * k) + ' Q' + (x - 20 * k) + ',' + (y + 12 * k) + ' ' + (x - 30 * k) + ',' + (y - 8 * k) + ' Z', c) + tri('M' + (x + 18 * k) + ',' + (y - 12 * k - h * k) + ' L' + (x + 38 * k) + ',' + (y - 9 * k) + ' L' + (x + 18 * k) + ',' + (y - 12 * k + h * k) + ' Z', '#facc15') + dot(x + 12 * k, y - 12 * k, 10 * k, c) + '<circle cx="' + (x + 15 * k) + '" cy="' + (y - 14 * k) + '" r="2" fill="' + INK + '"/>';
  }
  function dog(x, y, k, c) { return path('M' + (x - 18 * k) + ',' + (y + 8 * k) + ' V' + (y + 28 * k) + ' M' + (x + 12 * k) + ',' + (y + 8 * k) + ' V' + (y + 28 * k), INK, 5 * k + 1) + path('M' + (x - 22 * k) + ',' + (y - 4 * k) + ' Q' + (x - 34 * k) + ',' + (y - 10 * k) + ' ' + (x - 32 * k) + ',' + (y - 22 * k), c, 6 * k) + tri('M' + (x - 24 * k) + ',' + (y - 8 * k) + ' H' + (x + 16 * k) + ' V' + (y + 12 * k) + ' H' + (x - 24 * k) + ' Z', c) + tri('M' + (x + 10 * k) + ',' + (y - 12 * k) + ' L' + (x + 14 * k) + ',' + (y - 34 * k) + ' L' + (x + 22 * k) + ',' + (y - 24 * k) + ' L' + (x + 40 * k) + ',' + (y - 16 * k) + ' L' + (x + 38 * k) + ',' + (y - 6 * k) + ' L' + (x + 16 * k) + ',' + (y - 2 * k) + ' Z', c) + '<circle cx="' + (x + 23 * k) + '" cy="' + (y - 17 * k) + '" r="2" fill="' + INK + '"/>'; }
  function peacock(x, y) {
    var s = '', i, a, dx, dy;
    for (i = 0; i < 7; i += 1) { a = Math.PI * (0.06 + 0.88 * i / 6); dx = Math.round(Math.cos(a) * 46); dy = Math.round(Math.sin(a) * 46); s += path('M' + x + ',' + (y + 14) + ' L' + (x + dx) + ',' + (y + 4 - dy), '#16a34a', 9) + dot(x + dx, y + 4 - dy, 8, '#38bdf8'); }
    return s + path('M' + (x - 5) + ',' + (y + 32) + ' V' + (y + 44) + ' M' + (x + 5) + ',' + (y + 32) + ' V' + (y + 44), INK, 3) + tri('M' + (x - 11) + ',' + (y + 22) + ' Q' + (x - 8) + ',' + (y - 6) + ' ' + x + ',' + (y - 8) + ' Q' + (x + 8) + ',' + (y - 6) + ' ' + (x + 11) + ',' + (y + 22) + ' Q' + x + ',' + (y + 40) + ' ' + (x - 11) + ',' + (y + 22) + ' Z', '#2563eb') + dot(x, y - 12, 8, '#2563eb') + tri('M' + (x - 4) + ',' + (y - 12) + ' L' + x + ',' + (y - 3) + ' L' + (x + 4) + ',' + (y - 12) + ' Z', '#facc15');
  }
  function eleph(x, y, k, tusk) { return path('M' + (x - 20 * k) + ',' + (y + 14 * k) + ' V' + (y + 38 * k) + ' M' + (x + 8 * k) + ',' + (y + 14 * k) + ' V' + (y + 38 * k), '#64748b', 11 * k) + tri('M' + (x - 34 * k) + ',' + (y + 18 * k) + ' Q' + (x - 38 * k) + ',' + (y - 22 * k) + ' ' + (x - 4 * k) + ',' + (y - 22 * k) + ' Q' + (x + 38 * k) + ',' + (y - 30 * k) + ' ' + (x + 40 * k) + ',' + (y - 2 * k) + ' L' + (x + 42 * k) + ',' + (y + 30 * k) + ' L' + (x + 34 * k) + ',' + (y + 30 * k) + ' L' + (x + 30 * k) + ',' + (y + 8 * k) + ' Q' + (x + 20 * k) + ',' + (y + 20 * k) + ' ' + (x - 34 * k) + ',' + (y + 18 * k) + ' Z', '#cbd5e1') + tri('M' + (x + 4 * k) + ',' + (y - 16 * k) + ' Q' + (x - 10 * k) + ',' + y + ' ' + (x + 6 * k) + ',' + (y + 12 * k) + ' Q' + (x + 18 * k) + ',' + y + ' ' + (x + 4 * k) + ',' + (y - 16 * k) + ' Z', '#94a3b8') + '<circle cx="' + (x + 24 * k) + '" cy="' + (y - 12 * k) + '" r="2.2" fill="' + INK + '"/>' + (tusk ? path('M' + (x + 28 * k) + ',' + (y + 6 * k) + ' Q' + (x + 40 * k) + ',' + (y + 20 * k) + ' ' + (x + 56 * k) + ',' + (y + 12 * k), '#fff', 6 * k) + path('M' + (x + 28 * k) + ',' + (y + 9 * k) + ' Q' + (x + 40 * k) + ',' + (y + 24 * k) + ' ' + (x + 56 * k) + ',' + (y + 15 * k), INK, 2) : ''); }
  function minnow(x, y, k, c) { return tri('M' + (x - 18 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + y + ' L' + (x + 21 * k) + ',' + (y - 8 * k) + ' V' + (y + 8 * k) + ' L' + (x + 12 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y + 14 * k) + ' ' + (x - 18 * k) + ',' + y + ' Z', c); }
  function isle(x, y, w) { return tri('M' + (x - w) + ',' + y + ' Q' + x + ',' + (y - 22) + ' ' + (x + w) + ',' + y + ' Z', '#fde68a') + path('M' + (x - w - 6) + ',' + (y + 6) + ' H' + (x + w + 6), '#38bdf8', 5); }
  function bush(x, y) { return path('M' + x + ',' + (y + 8) + ' V' + (y + 28), '#92400e', 6) + dot(x, y, 15, '#22c55e'); }
  function tick(x, y) { return path('M' + (x - 12) + ',' + y + ' L' + (x - 2) + ',' + (y + 10) + ' L' + (x + 14) + ',' + (y - 10), GN, 7); }
  function no(x, y) { return path('M' + (x - 10) + ',' + (y - 10) + ' L' + (x + 10) + ',' + (y + 10) + ' M' + (x + 10) + ',' + (y - 10) + ' L' + (x - 10) + ',' + (y + 10), RD, 6); }
  function dish(x, y, c) { return tri('M' + (x - 20) + ',' + y + ' H' + (x + 20) + ' Q' + (x + 16) + ',' + (y + 18) + ' ' + x + ',' + (y + 18) + ' Q' + (x - 16) + ',' + (y + 18) + ' ' + (x - 20) + ',' + y + ' Z', '#fff') + tri('M' + (x - 14) + ',' + y + ' Q' + x + ',' + (y - 20) + ' ' + (x + 14) + ',' + y + ' Z', c); }

  var figHook = card(peacock(88, 62) + sep(170) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figVary = card(bird(64, 40, 0.8, BL, 4) + bird(150, 40, 0.8, BL, 8) + bird(236, 40, 0.8, BL, 13) + bird(64, 92, 0.8, OR, 4) + bird(150, 92, 0.8, OR, 8) + bird(236, 92, 0.8, OR, 13) + sep(284) + go(306, 62, 346, 62, INK), 126);
  var figMany = card(minnow(66, 62, 1.3, OR) + go(100, 62, 126, 62, INK) + [[150, 26], [184, 26], [218, 26], [150, 50], [184, 50], [218, 50], [150, 74], [184, 74], [218, 74], [150, 98], [184, 98], [218, 98]].map(function (p) { return minnow(p[0], p[1], 0.6, BL); }).join('') + sep(244) + minnow(284, 46, 0.7, BL) + minnow(284, 80, 0.7, BL) + tick(332, 62), 126);
  var figPeople = card(dog(72, 58, 1, '#94a3b8') + go(120, 62, 146, 62, INK) + man(176) + go(204, 44, 230, 34, INK) + go(204, 80, 230, 90, INK) + dog(278, 40, 0.95, '#fdba74') + dog(278, 98, 0.45, '#fde68a'), 126);

  /* learning part 2 */
  var figNat = card(bird(60, 44, 0.8, BL, 4) + bird(60, 92, 0.8, OR, 13) + sep(104) + dot(134, 50, 12, '#a16207') + dot(158, 74, 12, '#a16207') + sep(184) + bird(214, 40, 0.8, BL, 4) + no(262, 38) + bird(214, 92, 0.8, OR, 13) + tick(264, 88) + sep(284) + bird(318, 34, 0.6, OR, 13) + bird(318, 66, 0.6, OR, 13) + bird(318, 98, 0.6, OR, 13), 126);
  var figSplit = card(bird(54, 62, 0.75, BL, 8) + go(90, 62, 114, 62, INK) + bird(146, 32, 0.75, BL, 8) + path('M122,62 H184', '#38bdf8', 9) + bird(146, 94, 0.75, BL, 8) + go(190, 62, 214, 62, INK) + bird(248, 32, 0.75, BL, 4) + path('M224,62 H286', '#38bdf8', 9) + bird(248, 94, 0.75, OR, 13) + no(328, 62), 126);
  var figTree = card(bird(60, 62, 0.8, '#cbd5e1', 7) + path('M100,62 H134 M134,30 V96 M134,30 H168 M134,62 H168 M134,96 H168', INK, 5) + bird(200, 32, 0.7, BL, 4) + bird(200, 64, 0.7, GN, 8) + bird(200, 98, 0.7, OR, 13) + sep(244) + isle(280, 46, 18) + isle(330, 46, 18) + isle(305, 92, 22), 126);

  /* where you meet it */
  var figMarket = card(leaf(78, 62) + sep(126) + bird(168, 60, 1, '#fff', 6) + sep(218) + flower(252, 62) + sep(284) + man(324), 126);
  var figBridge = card(bush(48, 44) + bush(76, 78) + '<rect x="100" y="20" width="30" height="88" fill="#64748b" stroke="' + INK + '" stroke-width="2.5"/>' + path('M115,28 V44 M115,56 V72 M115,84 V100', '#fff', 4) + bush(158, 44) + bush(186, 78) + sep(218) + '<rect x="262" y="72" width="44" height="34" fill="#64748b" stroke="' + INK + '" stroke-width="2.5"/>' + path('M236,86 Q284,34 332,86', GN, 12) + dog(280, 34, 0.5, OR), 126);

  /* questions */
  var figC1 = card(dog(66, 58, 1.05, '#94a3b8') + go(118, 62, 148, 62, INK) + dog(190, 52, 1, '#fdba74') + dog(250, 84, 0.45, '#fde68a') + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(bird(68, 32, 0.8, OR, 8) + path('M34,62 H112', '#475569', 12) + bird(68, 98, 0.8, OR, 8) + sep(134) + go(152, 62, 190, 62, INK) + sep(208) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(bird(56, 72, 0.9, BL, 6) + go(94, 62, 120, 56, INK) + bird(152, 60, 1, OR, 9) + path('M148,24 L156,34 L166,20 L174,32 L184,22 L182,38 H150 Z', '#facc15', 4) + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(dog(66, 60, 1, '#fff') + sep(116) + path('M134,92 H224', '#a16207', 16) + sun(180, 40) + sep(244) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(eleph(72, 56, 0.95, true) + sep(136) + eleph(182, 56, 0.95, false) + sep(236) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(bird(62, 40, 0.85, OR, 13) + bird(62, 92, 0.85, BL, 4) + sep(110) + dot(142, 62, 13, '#a16207') + sep(174) + bird(212, 62, 0.85, OR, 13) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(minnow(60, 44, 1, OR) + minnow(60, 82, 1, BL) + go(90, 62, 116, 62, INK) + dots([[138, 32], [160, 32], [182, 32], [138, 54], [160, 54], [182, 54], [138, 76], [160, 76], [182, 76], [138, 98], [160, 98], [182, 98]], '#fde68a') + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(minnow(70, 62, 1.7, OR) + go(112, 62, 138, 62, INK) + minnow(168, 62, 1.1, OR) + go(196, 62, 218, 62, INK) + minnow(242, 62, 0.65, OR) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(dish(62, 36, '#fb923c') + dish(62, 88, '#4ade80') + dish(116, 36, '#facc15') + dish(116, 88, '#f472b6') + sep(154) + dish(188, 62, '#facc15') + tick(236, 62) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(man(64) + kid(128, 44, 0.8) + sep(168) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(bird(58, 40, 0.75, BL, 4) + bird(58, 92, 0.75, OR, 13) + sep(100) + dot(126, 62, 12, '#a16207') + sep(152) + bird(182, 40, 0.75, OR, 13) + bird(182, 92, 0.75, OR, 13) + sep(226) + bird(256, 34, 0.7, OR, 13) + path('M236,62 H296', '#38bdf8', 8) + bird(256, 94, 0.7, BL, 4) + no(332, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-darwin',
    version: 1,
    minutes: 45,
    summary: q('Con sinh ra nhiều và khác nhau chút ít. Con hợp với nơi sống để lại nhiều con cháu hơn. Lâu dài, khi bị chia cắt, một loài có thể thành nhiều loài.', 'Many young are born, each a little different. Those that fit their surroundings leave more young. Over a long time, and when split up, one species can become several.'),
    terms: [q('biến dị', 'variation'), q('chọn lọc nhân tạo', 'artificial selection'), q('chọn lọc tự nhiên', 'natural selection'), q('hình thành loài', 'speciation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Chuyên Sinh', verified: '2026-12-27', title: q('Sinh học 12, Bài 20: Quan niệm của Darwin', 'Grade 12 biology: Darwin’s ideas (Vietnamese)'), url: 'https://www.youtube.com/watch?v=OCEk5O3s0Ss' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Chọn lọc tự nhiên (tiếng Anh)', 'Natural Selection'), url: 'https://www.youtube.com/watch?v=7VM9YxmULuo' }
    ],
    steps: {
      hook: {
        scenario: q('Đuôi công đực dài hơn một mét, nặng, sặc sỡ, bay rất vất vả. Hổ báo nhìn thấy từ xa.', 'A peacock’s train is over a metre long, heavy and bright, and makes flying hard. Tigers and leopards see it from afar.'),
        prompt: q('Sao cái đuôi bất lợi ấy không mất đi?', 'Why has such a costly tail not vanished?'),
        figure: { svg: figHook, alt: q('Con công đực xoè đuôi.', 'A peacock with its tail spread.') },
        options: [
          { text: q('Vì công không biết nó vướng', 'The peacock does not know it is a burden') },
          { text: q('Vì công mái thích đuôi đẹp', 'Peahens like fine tails') },
          { text: q('Vì hổ không ăn thịt công', 'Tigers do not eat peacocks') }
        ],
        answer: 2,
        reveal: q('Sống lâu thôi chưa đủ, phải có con thì nét của mình mới còn. Công mái hay chọn con đực đuôi đẹp, nên con ấy có nhiều con hơn, dù dễ bị bắt hơn. Darwin từng viết rằng cứ nhìn lông đuôi công là ông thấy phát ốm, rồi ông nghĩ ra lời giải này.', 'Living long is not enough; a trait lasts just if there are young. Peahens tend to choose males with fine tails, so those have more chicks even if caught more easily. Darwin once wrote that a peacock’s feather made him feel sick, and later he found this answer.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-darwin/selection-lab',
        tasks: [
          { id: 'b12da-t1', auto: true, text: q('Mở Ai chọn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who chooses. Get 4 cases right on the first guess.') },
          { id: 'b12da-t2', auto: true, text: q('Mở Chim trên đảo. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Island birds. Get 4 cases right on the first guess.') },
          { id: 'b12da-t3', auto: false, text: q('Rải hạt gạo, hạt đậu và lạc ra đĩa. Gắp bằng nhíp, rồi bằng kẹp phơi đồ, mỗi lần nửa phút. Cái nào hợp với hạt nào? Làm xong thì đánh dấu.', 'Spread rice, beans and peanuts on a plate. Pick them up with tweezers, then a clothes peg, half a minute each. Which tool suits which seed? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Darwin nhìn thấy gì', 'What Darwin noticed'), items: [
              { svg: figVary, alt: q('Sáu con chim, mỏ và màu khác nhau.', 'Six birds with different beaks and colours.'), text: q('Anh em cùng bố mẹ cũng khác nhau chút ít. **Biến dị** nào **di truyền** được mới truyền cho con.', 'Even siblings differ a little. Just **inherited variation** passes to the young.') },
              { svg: figMany, alt: q('Một con đẻ rất nhiều, hai con sống.', 'One fish has many young; two live.'), text: q('Loài nào cũng sinh **nhiều hơn** số sống được. Các con phải **tranh nhau** thức ăn, chỗ ở.', 'Every species has **more young** than can live. They **compete** for food and space.') },
              { svg: figPeople, alt: q('Từ sói, người chọn ra chó to và chó bé.', 'From a wolf, people bred big and small dogs.'), text: q('**Chọn lọc nhân tạo**: con người quyết định con nào làm giống, theo ý **của mình**.', '**Artificial selection**: people decide which ones breed, to suit **themselves**.') }
          ] },
          { type: 'check', question: mc('b12da-c1', 'explain',
            q('Chó cỏ, chó xù bé xíu, chó chăn cừu to đùng đều từ loài sói mà ra. Chỉ vài chục nghìn năm, sao chúng khác nhau tới vậy?', 'Village dogs, tiny poodles and huge sheepdogs all come from wolves. In just some tens of thousands of years, why did they become so different?'),
            [
              [q('Vì mỗi con chó tự muốn mang hình dáng riêng của mình', 'Each dog wished for a shape of its very own'), q('Con muốn cao thêm một mét thì có cao được không?', 'If you wish to be a metre taller, do you grow?')],
              [q('Vì đời nào người ta cũng giữ con có nét mình thích để gây giống', 'In every generation people bred from the ones they liked'), q('Chọn chút xíu mà lặp mãi thì khác hẳn.', 'A small choice, repeated, makes a big change.'), true],
              [q('Vì chó ăn cơm thừa của người nên cơ thể mới dần đổi hình đổi dạng', 'Dogs ate our leftovers, so their bodies slowly changed shape'), q('Hai con cùng ăn cơm thừa sao vẫn khác giống?', 'Why do two dogs fed alike differ in breed?')],
              [q('Vì mỗi giống chó sinh ra từ một loài thú hoang khác nhau', 'Each breed came from a different wild animal species'), q('Đầu bài nói chúng cùng từ loài nào?', 'Which species does the question say they came from?')]
            ],
            q('Chó và sói vẫn đẻ con chung được, nên nhiều nhà khoa học xếp chung một loài.', 'Dogs and wolves can still have young together, so many scientists place them in one species.'),
            { svg: figC1, alt: q('Từ sói ra hai giống chó.', 'From a wolf to two dog breeds.') }) },
          { type: 'chain', title: q('Tự nhiên cũng chọn', 'Nature chooses too'), items: [
              { svg: figNat, alt: q('Hạt cứng: mỏ nhỏ chết, mỏ to đẻ nhiều.', 'Hard seeds: small beaks die, big beaks breed.'), text: q('**Chọn lọc tự nhiên**: con hợp với nơi sống thì **để lại nhiều con hơn**. Không ai cố ý chọn.', '**Natural selection**: those that fit their place **leave more young**. Nobody plans it.') },
              { svg: figSplit, alt: q('Sông chia đôi, hai bên khác dần.', 'A river divides them; each side drifts apart.'), text: q('Bị **ngăn cách**, mỗi bên đổi theo một hướng. Khi không còn sinh con chung thì thành **hai loài**.', 'When **cut off**, each side changes its own way. Once they cannot breed together, they are **two species**.') },
              { svg: figTree, alt: q('Một loài chim thành ba loài ở ba đảo.', 'One bird became three on three islands.'), text: q('Trên quần đảo **Galápagos** có hơn mười loài chim sẻ khác mỏ, đều từ **một tổ tiên**.', 'The **Galapagos** Islands hold over ten finch species with different beaks, all from **one ancestor**.') }
          ] },
          { type: 'check', question: mc('b12da-c2', 'predict',
            q('Động đất mở một hẻm núi sâu, chia đôi đàn sóc. Một bên lạnh, một bên nóng. Rất lâu sau, hẻm núi bị lấp. Điều gì dễ xảy ra nhất?', 'An earthquake opens a deep canyon and splits a group of squirrels. One side is cold, the other hot. Long after, it fills in. What is most likely?'),
            [
              [q('Hai đàn nhập lại y như xưa', 'They join again just as before'), q('Ở hai nơi khác nhau, chọn lọc có giữ cùng một nét không?', 'Would selection keep the same traits in both places?')],
              [q('Bên lạnh hoá thành loài gấu', 'The cold side turns into bears'), q('Sóc có thể sinh ra con gấu không?', 'Can a squirrel give birth to a bear?')],
              [q('Gặp lại mà không còn sinh con chung', 'They meet but no longer breed together'), q('Mỗi bên tích dần những khác biệt riêng.', 'Each side has built up its own differences.'), true],
              [q('Cả hai bên đều ngừng thay đổi', 'Both sides stopped changing'), q('Có gì làm đột biến ngừng lại không?', 'Would anything stop mutations?')]
            ],
            q('Ở hai bờ hẻm núi Grand Canyon có hai kiểu sóc khác hẳn màu lông như vậy. Chúng đang trên đường tách ra.', 'The two rims of the Grand Canyon have squirrels with quite different coats. They are on the way to splitting.'),
            { svg: figC2, alt: q('Vật cản chia đôi đàn.', 'A barrier splits the group.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figMarket, alt: q('Rau, gà, hoa và người chọn giống.', 'A vegetable, a hen, a flower and a breeder.'), text: q('Rau, gà, hoa ngoài **chợ** đều là kết quả hàng nghìn năm con người **chọn giống**.', 'Vegetables, hens and flowers at the **market** come from thousands of years of **breeding**.') },
              { svg: figBridge, alt: q('Đường cắt đôi rừng, cầu xanh nối lại.', 'A road cuts a wood; a green bridge joins it.'), text: q('Đường lớn cắt đôi rừng thì đàn thú bị **chia nhỏ**. Có nơi xây **cầu xanh** cho thú đi qua.', 'A highway through a forest **splits** animal groups. Some places build **green bridges** for them.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Darwin chưa biết gene là gì, nên không giải thích được vì sao có biến dị. Bài sau sẽ ghép ý của ông với di truyền học.', 'Darwin did not know about genes, so he could not say why variation exists. The next lesson joins his idea to genetics.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Khác nhau, chọn lọc, rồi tách đôi.', 'Differences, selection, then a split.') },
        keyPoints: [
          { svg: figVary, alt: q('Khác nhau.', 'Different.'), text: q('Biến dị di truyền có trước, chọn lọc đến sau.', 'Inherited variation comes first, selection after.') },
          { svg: figNat, alt: q('Con hợp đẻ nhiều.', 'The fit breed more.'), text: q('Chọn lọc tự nhiên: con hợp để lại nhiều con hơn.', 'Natural selection: those that fit leave more young.') },
          { svg: figSplit, alt: q('Chia cắt.', 'Cut off.'), text: q('Ngăn cách lâu dài có thể tạo loài mới.', 'Long separation can make new species.') }
        ],
        links: [
          { lesson: 'b12-evidence', note: q('Bài trước cho thấy các loài có họ hàng. Bài này nói vì sao chúng khác nhau.', 'The last lesson showed species are related. This one says why they differ.') },
          { lesson: 'b12-population', note: q('Chọn lọc làm tần số allele thay đổi.', 'Selection shifts allele frequencies.') }
        ]
      },
      practice: {
        questions: [
          mc('b12da-p1', 'find-error',
            q('Một bạn viết: “Chọn lọc tự nhiên làm loài nào cũng ngày một hoàn hảo hơn.” Bạn nhầm ở đâu?', 'A classmate writes: “Natural selection makes every species more and more perfect.” Where is the slip?'),
            [
              [q('Thật ra loài nào cũng kém dần đi', 'In truth every species slowly gets worse'), q('Vi khuẩn kháng thuốc có kém đi không?', 'Do resistant germs get worse?')],
              [q('Chỉ có loài người mới hoàn hảo', 'Just humans are perfect'), q('Người có chạy nhanh bằng báo không?', 'Can people outrun a cheetah?')],
              [q('Chọn lọc chỉ xảy ra ở thực vật', 'Selection happens just in plants'), q('Thỏ trắng trên tuyết là cây hay thú?', 'Is a white hare a plant?')],
              [q('Chỉ hợp với nơi đang sống thôi', 'It just fits them to where they live'), q('Nơi sống đổi thì cái hợp thành không hợp.', 'When the place changes, a good fit turns bad.'), true]
            ],
            q('Mắt người có điểm mù, lưng người hay đau. Tiến hoá chỉ cần đủ tốt để sinh con, không cần hoàn hảo.', 'Our eyes have a blind spot and our backs often ache. Evolution needs good enough to have young, not perfect.'),
            { svg: figP1, alt: q('Con chim đội vương miện.', 'A bird with a crown.') }),
          mc('b12da-p2', 'what-if',
            q('Cáo Bắc Cực có bộ lông trắng về mùa đông nên khó bị thấy trên tuyết. Nếu mùa đông không còn tuyết, đất nâu trơ ra thì sao?', 'The Arctic fox has a white winter coat that hides it on snow. What if winters had no snow, just bare brown ground?'),
            [
              [q('Cáo sẽ quyết định đổi màu lông ngay', 'The foxes would decide to change colour'), q('Cáo có chọn được màu lông của mình không?', 'Can a fox choose its coat?')],
              [q('Lông trắng vẫn luôn là tốt nhất', 'A white coat is still always best'), q('Trắng trên nền nâu thì dễ thấy hay khó thấy?', 'Is white on brown easy or hard to see?')],
              [q('Nét từng có lợi lại thành bất lợi', 'What once helped would now harm'), q('Con có lông nâu quanh năm sẽ dễ sống hơn.', 'Foxes brown all year would do better.'), true],
              [q('Chọn lọc tự nhiên sẽ dừng hẳn', 'Natural selection would stop'), q('Con dễ bị thấy và con khó bị thấy có sống bằng nhau không?', 'Would easy-to-spot and hard-to-spot ones do equally well?')]
            ],
            q('Thỏ rừng xứ lạnh đang gặp đúng cảnh này: tuyết tan sớm mà lông còn trắng nên bị bắt nhiều hơn.', 'Snowshoe hares face just this: snow melts early while their coats are still white, so more are caught.'),
            { svg: figP2, alt: q('Con cáo trắng và đất nâu.', 'A white fox and brown ground.') }),
          mc('b12da-p3', 'explain',
            q('Ở một khu rừng châu Phi, người ta săn trộm voi để lấy ngà. Vài chục năm sau, số voi cái sinh ra không có ngà tăng vọt. Vì sao?', 'In one African park, poachers killed elephants for ivory. Decades later, far more females were born without tusks. Why?'),
            [
              [q('Vì voi biết ngà gây nguy hiểm nên quyết định thôi mọc', 'Elephants knew tusks were dangerous and chose not to grow them'), q('Voi con trong bụng mẹ có quyết định được không?', 'Can an unborn calf decide that?')],
              [q('Vì voi không ngà ít bị bắn nên để lại nhiều con cháu hơn', 'Tuskless ones were shot less, so they left more young'), q('Kẻ săn trộm vô tình thành người chọn lọc.', 'The poachers did the selecting without meaning to.'), true],
              [q('Vì ngà của voi mẹ bị cưa mất nên voi con không mọc ngà nữa', 'The mothers’ tusks were sawn off, so calves grew none'), q('Cắt tóc mẹ thì con có trọc đầu không?', 'If a mother cuts her hair, is her baby bald?')],
              [q('Vì rừng ấy thiếu canxi nên không con nào mọc nổi ngà', 'The park lacked calcium, so no tusks could grow'), q('Vậy sao trước đó voi vẫn có ngà?', 'Then how did they have tusks before?')]
            ],
            q('Chuyện này có thật ở vườn Gorongosa, Mozambique: từ khoảng một phần năm lên một nửa số voi cái. Mất ngà thì voi khó đào nước, bóc vỏ cây.', 'This happened in Gorongosa, Mozambique: from about one fifth to one half of females. Without tusks it is hard to dig for water or strip bark.'),
            { svg: figP3, alt: q('Voi có ngà và voi không ngà.', 'Elephants with and without tusks.') }),
          {
            id: 'b12da-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đảo có 120 chim mỏ to và 400 chim mỏ nhỏ. Hạn hán: một nửa chim mỏ to sống sót, chim mỏ nhỏ chỉ sống một phần mười. Trong số còn sống, mỏ to chiếm bao nhiêu phần trăm?', 'An island has 120 big-beaked and 400 small-beaked birds. In a drought half the big-beaked survive, but just one tenth of the small-beaked. What per cent of survivors have big beaks?'),
            figure: { svg: figP4, alt: q('Hai kiểu mỏ và hạt cứng.', 'Two beaks and a hard seed.') },
            answer: 60, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 40, feedback: q('Đó là phần của mỏ nhỏ. Đề hỏi loại nào?', 'That is the small-beaked share. Which was asked?') },
              { value: 100, feedback: q('Đó là tổng số con còn sống. Mỏ to là mấy con?', 'That is all survivors. How many have big beaks?') }
            ],
            wrongFeedback: q('Tính riêng số con còn sống của từng loại trước.', 'First find the survivors of each kind.'),
            hint: q('Cộng hai số ấy, rồi xem mỏ to là mấy phần.', 'Add them, then see what share is big-beaked.'),
            explain: q('Mỏ to: 120 : 2 = 60. Mỏ nhỏ: 400 : 10 = 40. Tổng 100, vậy mỏ to chiếm 60%. Trước hạn chỉ khoảng 23%.', 'Big: 120 : 2 = 60. Small: 400 : 10 = 40. Total 100, so big beaks are 60%. Before the drought it was about 23%.')
          },
          {
            id: 'b12da-p5', type: 'order', kind: 'predict',
            prompt: q('Chọn lọc tự nhiên làm một nét có lợi lan ra cả đàn như thế nào? Xếp các bước.', 'How does natural selection spread a helpful trait through a group? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Sinh nhiều con, mỗi con khác nhau chút ít', 'Many young are born, each a bit different') },
              { text: q('Thức ăn, chỗ ở không đủ cho tất cả', 'There is not enough food or room for all') },
              { text: q('Con hợp hơn sống sót và đẻ nhiều hơn', 'Those that fit better live and breed more') },
              { text: q('Đời sau có nhiều con mang nét ấy hơn', 'More of the next generation have the trait') }
            ],
            wrongFeedback: q('Muốn chọn thì phải có gì khác nhau sẵn đã?', 'What must already differ before anything can be chosen?'),
            hint: q('Khác nhau, thiếu thốn, sống sót, lan ra.', 'Differ, run short, survive, spread.'),
            explain: q('Sự khác nhau có trước, chọn lọc đến sau. Môi trường không tạo ra nét theo yêu cầu.', 'Differences come first and selection after. Surroundings do not make traits to order.')
          },
          mc('b12da-p6', 'compute',
            q('Cả đời một cặp cá đẻ 2 000 trứng. Số cá trong hồ năm nào cũng như nhau. Trung bình bao nhiêu trứng lớn lên thành cá bố mẹ?', 'In a lifetime one pair of fish lays 2 000 eggs. The number of fish in the lake stays the same. On average, how many eggs grow up to be parents?'),
            [
              [q('2 trứng', '2 eggs'), q('Hai con mất đi thì vừa đủ hai con thay vào.', 'Two are lost and just two replace them.'), true],
              [q('1 000 trứng', '1 000 eggs'), q('Vậy sang năm hồ có gấp mấy trăm lần cá?', 'Then how crowded would the lake be next year?')],
              [q('200 trứng', '200 eggs'), q('Một cặp thành hai trăm con thì hồ có đông lên không?', 'If a pair becomes two hundred, does the lake fill up?')],
              [q('2 000 trứng', '2 000 eggs'), q('Nếu sống cả thì số cá có giữ nguyên được không?', 'If all lived, could the number stay the same?')]
            ],
            q('Gần hai nghìn trứng còn lại bị ăn, bị bệnh, bị đói. Ở đó, khác nhau một chút cũng thành quan trọng.', 'Nearly two thousand others are eaten, fall ill or starve. There, a small difference matters.'),
            { svg: figP6, alt: q('Cặp cá và nhiều trứng.', 'A pair of fish and many eggs.') })
        ]
      },
      apply: {
        intro: q('Ao cá của bác Tư, thực đơn quán cơm, và một câu bao biện.', 'A neighbour’s pond, a rice shop menu, and a poor excuse.'),
        questions: [
          mc('b12da-a1', 'real-world',
            q('Ao nhà bác Tư không mua thêm cá giống. Năm nào bác cũng bắt hết con to để bán, chừa con nhỏ lại đẻ. Cá ngày càng bé. Con khuyên gì?', 'A neighbour buys no new fish for his pond. Each year he sells all the big ones and leaves the small ones to breed. The fish keep getting smaller. What do you advise?'),
            [
              [q('Chừa lại vài con to khoẻ, lớn nhanh để làm giống', 'Keep some big, healthy, fast-growing ones to breed'), q('Bác đang chọn giống ngược mà không biết.', 'He has been selecting backwards without knowing.'), true],
              [q('Cứ bắt như cũ, cá nhỏ sẽ tự thấy phải lớn lên', 'Go on as before; small fish will see they must grow'), q('Cá có biết bác muốn gì không?', 'Do the fish know what he wants?')],
              [q('Kéo căng con cá nhỏ mỗi ngày để đời sau dài hơn', 'Stretch the small ones daily so their young are longer'), q('Nét do kéo căng có truyền cho con không?', 'Is stretching passed on to the young?')],
              [q('Đổ thật nhiều thức ăn thì gene của cá sẽ to lên', 'Pour in lots of feed and the fish genes will get bigger'), q('Thức ăn đổi được cơ thể hay đổi được gene?', 'Does feed change the body or the genes?')]
            ],
            q('Ngoài biển cũng vậy: lưới mắt to chừa con nhỏ thoát ra, nhưng nếu con lớn bị bắt hết thì cả đàn sinh sản sớm và bé dần. Vì vậy có nơi quy định chừa cả con thật lớn.', 'It is the same at sea: wide nets let small fish out, but if all the large ones are caught, the stock breeds early and shrinks. So some places protect the very large ones too.'),
            { svg: figA1, alt: q('Con cá nhỏ dần qua các năm.', 'Fish getting smaller over the years.') }),
          mc('b12da-a2', 'connect',
            q('Quán cơm tháng nào cũng thử vài món mới, mỗi món hơi khác món cũ. Món khách thích thì giữ, món ế thì bỏ. Năm năm sau thực đơn khác hẳn. Giống ý nào trong bài?', 'A rice shop tries a few new dishes each month, each slightly unlike the old. What diners like stays; the rest goes. Five years on, the menu is quite different. Which idea here is like that?'),
            [
              [q('Vật cản chia đôi một đàn', 'A barrier splits a group'), q('Quán có bị tách làm hai nơi không?', 'Was the shop split in two?')],
              [q('Chạy bộ nhiều thì chân khoẻ', 'Running makes legs strong'), q('Món ăn có tự luyện tập không?', 'Do the dishes exercise?')],
              [q('Mọi loài chung một tổ tiên', 'All species share an ancestor'), q('Chuyện này nói về gốc hay về việc giữ và bỏ?', 'Is this about origins, or about keeping and dropping?')],
              [q('Nhiều kiểu, môi trường giữ kiểu hợp', 'Many kinds; the setting keeps the fit'), q('Thay đổi nhỏ, giữ lại, rồi cộng dồn.', 'Small changes, kept, adding up.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: đầu bếp cố ý nghĩ ra món mới, còn đột biến thì ngẫu nhiên, không nhắm tới điều gì.', 'The picture breaks at one point: a cook plans new dishes, while mutations are random and aim at nothing.'),
            { svg: figA2, alt: q('Nhiều món, một món được giữ.', 'Many dishes, one kept.') }),
          {
            id: 'b12da-a3', type: 'open', kind: 'explain',
            prompt: q('Một bạn to con hay bắt nạt bạn nhỏ rồi nói: “Darwin bảo kẻ mạnh mới sống sót, tự nhiên là vậy.” Con nói gì?', 'A big pupil bullies smaller ones and says: “Darwin said the strong survive. That is nature.” What do you say?'),
            figure: { svg: figA3, alt: q('Một bạn lớn và một bạn nhỏ.', 'A big pupil and a small one.') },
            points: [
              q('Darwin nói con hợp với nơi sống, không phải con khoẻ nhất.', 'Darwin meant those that fit their place, not the strongest.'),
              q('Nhiều loài sống được nhờ giúp nhau.', 'Many species live by helping each other.'),
              q('Chuyện có trong tự nhiên không có nghĩa là nên làm.', 'Happening in nature does not make a thing right.')
            ],
            model: q('Bạn hiểu sai rồi. Darwin nói con nào hợp với nơi nó sống thì để lại nhiều con cháu, không phải con khoẻ nhất. Khủng long to khoẻ mà đâu còn. Kiến, ong, cả người mình sống được là nhờ giúp nhau. Với lại chuyện gì có trong tự nhiên đâu có nghĩa là mình nên làm. Bạn dừng lại đi.', 'You have it wrong. Darwin said those that fit their surroundings leave more young, not the strongest. Big strong dinosaurs are gone. Ants, bees and people live by helping each other. And something found in nature is not always right to do. Please stop.'),
            explain: q('Con hay bạn bị bắt nạt thì kể ngay cho bố mẹ, thầy cô. Gọi số 111 cũng có người nghe và giúp, miễn phí.', 'If you or a friend is bullied, tell parents or teachers at once. In Viet Nam you can also call 111, free, and someone will listen and help.')
          }
        ],
        mission: q('Nhìn quanh nhà, tìm ba thứ do con người chọn giống: rau, trái cây, vật nuôi. Thử đoán tổ tiên hoang dã của nó trông thế nào, rồi cùng bố mẹ tra xem.', 'Find three things at home bred by people: a vegetable, a fruit, a pet. Guess what the wild ancestor looked like, then look it up with a parent.')
      },
      review: {
        cards: [
          { id: 'b12da-r1', front: q('Chọn lọc nhân tạo là gì?', 'What is artificial selection?'), back: q('Con người chọn con nào được làm giống.', 'People choose which ones breed.') },
          { id: 'b12da-r2', front: q('Chọn lọc tự nhiên là gì?', 'What is natural selection?'), back: q('Con hợp với nơi sống để lại nhiều con hơn.', 'Those that fit their place leave more young.') },
          { id: 'b12da-r3', front: q('Biến dị nào có ý nghĩa với tiến hoá?', 'Which variation matters for evolution?'), back: q('Loại di truyền được cho con.', 'The kind that is inherited.') },
          { id: 'b12da-r4', front: q('Loài mới hình thành thế nào?', 'How does a new species form?'), back: q('Bị ngăn cách, khác dần, rồi không sinh con chung.', 'Cut off, drifting apart, then unable to breed.') },
          { id: 'b12da-r5', front: q('Vì sao đuôi công vẫn còn?', 'Why does the peacock keep its tail?'), back: q('Công mái chọn đuôi đẹp nên nó có nhiều con.', 'Peahens choose fine tails, so it has more chicks.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
