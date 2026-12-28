/* Lesson: b12-succession — Diễn thế sinh thái (Sinh học 12, Bài 30). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-succession/turn-lab'].model, D = M.draw;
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
  var BL = '#60a5fa', OR = '#fb923c', GN = '#16a34a', RD = '#dc2626', YE = '#fde68a', SL = '#cbd5e1', RK = '#64748b', SO = '#78350f';
  function tri(p, c) { return '<path d="' + p + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function minnow(x, y, k, c) { return tri('M' + (x - 18 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + y + ' L' + (x + 21 * k) + ',' + (y - 8 * k) + ' V' + (y + 8 * k) + ' L' + (x + 12 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y + 14 * k) + ' ' + (x - 18 * k) + ',' + y + ' Z', c); }
  function tick(x, y) { return path('M' + (x - 12) + ',' + y + ' L' + (x - 2) + ',' + (y + 10) + ' L' + (x + 14) + ',' + (y - 10), GN, 7); }
  function no(x, y) { return path('M' + (x - 10) + ',' + (y - 10) + ' L' + (x + 10) + ',' + (y + 10) + ' M' + (x + 10) + ',' + (y - 10) + ' L' + (x - 10) + ',' + (y + 10), RD, 6); }
  function bush(x, y) { return path('M' + x + ',' + (y + 8) + ' V' + (y + 28), '#92400e', 6) + dot(x, y, 15, '#22c55e'); }
  function bird(x, y, k, c, h) {
    return path('M' + (x - 3 * k) + ',' + (y + 14 * k) + ' V' + (y + 24 * k) + ' M' + (x + 5 * k) + ',' + (y + 14 * k) + ' V' + (y + 24 * k), INK, 3) + tri('M' + (x - 30 * k) + ',' + (y - 8 * k) + ' Q' + x + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + (y - 4 * k) + ' Q' + (x + 14 * k) + ',' + (y + 15 * k) + ' ' + (x - 4 * k) + ',' + (y + 15 * k) + ' Q' + (x - 20 * k) + ',' + (y + 12 * k) + ' ' + (x - 30 * k) + ',' + (y - 8 * k) + ' Z', c) + tri('M' + (x + 18 * k) + ',' + (y - 12 * k - h * k) + ' L' + (x + 38 * k) + ',' + (y - 9 * k) + ' L' + (x + 18 * k) + ',' + (y - 12 * k + h * k) + ' Z', '#facc15') + dot(x + 12 * k, y - 12 * k, 10 * k, c) + '<circle cx="' + (x + 15 * k) + '" cy="' + (y - 14 * k) + '" r="2" fill="' + INK + '"/>';
  }
  function loop(x, y, c) { return path('M' + (x - 24) + ',' + y + ' Q' + (x - 24) + ',' + (y - 24) + ' ' + x + ',' + (y - 24) + ' Q' + (x + 24) + ',' + (y - 24) + ' ' + (x + 24) + ',' + y + ' Q' + (x + 24) + ',' + (y + 24) + ' ' + x + ',' + (y + 24) + ' Q' + (x - 14) + ',' + (y + 24) + ' ' + (x - 20) + ',' + (y + 13) + ' M' + (x - 25) + ',' + (y + 24) + ' L' + (x - 21) + ',' + (y + 11) + ' L' + (x - 8) + ',' + (y + 15), c || GN, 5); }
  function ground(x, w, c) { return '<rect x="' + x + '" y="92" width="' + w + '" height="13" rx="3" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function moss(a) { return a.map(function (x) { return dot(x, 88, 5, '#a3e635'); }).join(''); }
  function tuft(x) { return path('M' + x + ',90 V70 M' + x + ',90 L' + (x - 9) + ',74 M' + x + ',90 L' + (x + 9) + ',74', GN, 4); }
  function oak(x, k) { return path('M' + x + ',91 V' + (91 - 26 * k), '#92400e', 6) + dot(x, 91 - 38 * k, 16 * k, '#22c55e'); }
  function stump(x) { return '<rect x="' + (x - 9) + '" y="76" width="18" height="16" fill="#b45309" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function goat(x, y) { return path('M' + (x - 12) + ',' + (y + 6) + ' V' + (y + 24) + ' M' + (x + 10) + ',' + (y + 6) + ' V' + (y + 24), INK, 4) + '<ellipse cx="' + x + '" cy="' + y + '" rx="19" ry="11" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + dot(x + 23, y - 9, 8, '#e2e8f0') + path('M' + (x + 21) + ',' + (y - 17) + ' Q' + (x + 16) + ',' + (y - 28) + ' ' + (x + 8) + ',' + (y - 26), INK, 3); }
  function house(x, c) { return '<rect x="' + x + '" y="58" width="46" height="44" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + tri('M' + (x - 6) + ',58 L' + (x + 23) + ',32 L' + (x + 52) + ',58 Z', '#f87171'); }
  function basin(x, d, c) { return '<path d="M' + x + ',44 Q' + (x + 6) + ',104 ' + (x + 40) + ',104 Q' + (x + 74) + ',104 ' + (x + 80) + ',44 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + (d > 90 ? 28 : 16)) + ',' + d + ' H' + (x + (d > 90 ? 52 : 64)), SO, 10); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(tri('M40,104 L80,40 H104 L144,104 Z', '#475569') + path('M84,30 Q78,22 86,16 M100,30 Q106,20 98,14', '#94a3b8', 5) + sep(162) + clock(200, 62, 22) + sep(240) + big(334, 84, '?', RED, 54), 126);
  function clock(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M' + x + ',' + (y - r * 0.62) + ' V' + y + ' H' + (x + r * 0.45), INK, 4); }

  /* learning part 1 */
  var figBare = card(ground(40, 60, RK) + go(108, 62, 132, 62, INK) + ground(140, 60, RK) + moss([154, 170, 186]) + go(208, 62, 232, 62, INK) + ground(240, 100, SO) + tuft(256) + oak(288, 1) + oak(322, 1.2), 126);
  var figAgain = card(ground(40, 76, SO) + stump(60) + stump(94) + go(124, 62, 148, 62, INK) + ground(156, 76, SO) + tuft(174) + tuft(196) + tuft(218) + go(240, 62, 264, 62, INK) + ground(272, 76, SO) + oak(292, 1.1) + oak(326, 1.2), 126);
  var figStage = card(ground(40, 84, RK) + moss([58, 82, 106]) + sep(140) + ground(154, 84, SO) + tuft(172) + oak(204, 0.8) + sep(252) + ground(266, 84, SO) + oak(286, 1.2) + oak(326, 1.4), 126);

  /* learning part 2 */
  var figMake = card(ground(40, 70, RK) + moss([56, 74, 92]) + go(118, 62, 142, 62, INK) + '<rect x="150" y="80" width="70" height="25" rx="3" fill="' + SO + '" stroke="' + INK + '" stroke-width="2.5"/>' + go(228, 62, 252, 62, INK) + ground(260, 76, SO) + tuft(278) + oak(312, 1), 126);
  var figPush = centred(path('M76,26 L58,58 H78 L62,92', '#eab308', 7) + sep(108) + fire(140, 92, 1.2) + sep(172) + drop(200, 44) + drop(216, 78) + sep(238) + man(268), 30);
  var figEnd = card(ground(40, 150, SO) + oak(62, 1.2) + oak(100, 1.5) + oak(138, 1.3) + oak(170, 1) + sep(206) + loop(248, 62) + sep(290) + tick(324, 62), 126);

  /* where you meet it */
  var figPond = card(basin(42, 96, '#7dd3fc') + go(130, 62, 154, 62, INK) + basin(162, 72, '#7dd3fc') + go(250, 62, 274, 62, INK) + ground(282, 60, SO) + tuft(298) + tuft(324), 126);
  var figJar = card(jar(82, 0.7) + sep(136) + dots([[162, 46], [180, 62], [162, 78]], '#a78bfa') + go(196, 62, 220, 62, INK) + dots([[238, 44], [256, 56], [238, 68], [256, 80]], '#facc15') + sep(280) + tick(314, 62), 126);

  /* questions */
  var figC1 = card(ground(40, 70, RK) + sep(124) + ground(138, 76, SO) + stump(158) + stump(192) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(sun(62, 34) + ground(92, 116, SO) + oak(120, 1.5) + oak(180, 1.5) + tuft(150) + sep(226) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(ground(40, 104, RK) + moss([58, 80, 102, 126]) + sep(162) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(goat(76, 66) + sep(122) + ground(136, 76, SO) + tuft(154) + tuft(174) + tuft(194) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(ground(40, 130, SO) + oak(64, 1.5) + oak(146, 1.5) + tuft(105) + sep(186) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(basin(48, 96, '#7dd3fc') + go(138, 62, 162, 62, INK) + basin(170, 76, '#7dd3fc') + sep(268) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(ground(40, 70, SO) + tuft(58) + oak(88, 0.9) + go(118, 62, 142, 62, INK) + ground(150, 80, SO) + tuft(164) + oak(190, 1.2) + oak(218, 0.9) + sep(246) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(fire(66, 92, 1.1) + sep(98) + ground(112, 84, SO) + stump(132) + stump(174) + tuft(153) + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(man(62) + go(84, 62, 108, 62, INK) + house(126, '#fde68a') + sep(196) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(ground(40, 100, SO) + oak(66, 1.5) + oak(114, 1.6) + sep(158) + ground(172, 50, SO) + tuft(186) + tuft(208) + sep(236) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(ground(40, 70, RK) + moss([56, 74, 92]) + go(118, 62, 142, 62, INK) + ground(150, 70, SO) + tuft(168) + oak(198, 0.8) + go(228, 62, 252, 62, INK) + ground(260, 80, SO) + oak(280, 1.2) + oak(318, 1.4), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-succession',
    version: 1,
    minutes: 45,
    summary: q('Diễn thế sinh thái là các quần xã thay nhau lần lượt ở một nơi. Loài tới trước đổi đất, đổi ánh sáng, mở đường cho loài sau, tới khi khá ổn định.', 'Ecological succession is communities replacing one another in a place. First comers change soil and light and open the way, until things grow fairly stable.'),
    terms: [q('diễn thế sinh thái', 'ecological succession'), q('loài tiên phong', 'pioneer species'), q('diễn thế nguyên sinh', 'primary succession'), q('diễn thế thứ sinh', 'secondary succession')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nhã Trần', verified: '2026-12-27', title: q('Sinh học 12, Bài 30: Diễn thế sinh thái', 'Grade 12 biology: succession (Vietnamese)'), url: 'https://www.youtube.com/watch?v=h2TnjOCsGw8' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Diễn thế sinh thái (tiếng Anh)', 'Ecological Succession'), url: 'https://www.youtube.com/watch?v=uqEUzgVAF6g' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1883 núi lửa Krakatau nổ, phần đảo còn lại phủ kín tro nóng, không thấy cây hay con vật nào sống sót. Năm mươi năm sau, đảo đã là rừng.', 'In 1883 the volcano Krakatau blew up. What was left of the island lay under hot ash, with no plant or animal seen alive. Fifty years later it was forest.'),
        prompt: q('Ai trồng khu rừng ấy?', 'Who planted that forest?'),
        figure: { svg: figHook, alt: q('Núi lửa, rồi thời gian trôi.', 'A volcano, then time passing.') },
        options: [
          { text: q('Người dân chèo thuyền ra trồng', 'People rowed out and planted it') },
          { text: q('Hạt cũ nằm dưới tro nóng nảy lên', 'Old seeds sprouted under hot ash') },
          { text: q('Gió, sóng và chim mang hạt tới', 'Wind, waves and birds brought seeds') }
        ],
        answer: 2,
        reveal: q('Không ai trồng cả. Vi khuẩn lam, rêu và dương xỉ tới trước, nhờ bào tử nhẹ bay theo gió. Sóng đưa quả nổi vào bờ. Có bóng cây, chim và dơi ghé đậu, thả hạt trong phân. Mỗi lượt khách làm đất dày thêm và râm thêm cho lượt sau. Chuỗi thay nhau ấy là diễn thế.', 'Nobody did. Blue-green bacteria, moss and ferns came first, on light wind-blown spores. Waves washed floating fruit ashore. Once there were trees, birds and bats stopped by and dropped seeds. Each wave of guests left deeper soil and more shade for the next. That chain of change is succession.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-succession/turn-lab',
        tasks: [
          { id: 'b12dt-t1', auto: true, text: q('Mở Từ đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open From where. Get 4 cases right on the first guess.') },
          { id: 'b12dt-t2', auto: true, text: q('Mở Ai tới trước. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who comes first. Get 4 cases right on the first guess.') },
          { id: 'b12dt-t3', auto: false, text: q('Tìm một góc tường, vỉa hè hay chậu bỏ hoang. Ở đó có rêu, cỏ hay cây con? Chụp ảnh, tháng sau chụp lại. Làm xong thì đánh dấu.', 'Find a neglected wall, pavement or pot. Is there moss, grass or a seedling? Take a photo, and another next month. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Các quần xã thay nhau', 'Communities take turns'), items: [
              { svg: figBare, alt: q('Đá trơ, rồi rêu, rồi cỏ và cây.', 'Bare rock, then moss, then grass and trees.'), text: q('**Diễn thế nguyên sinh**: bắt đầu nơi **chưa từng có** sinh vật, như dung nham, cồn cát mới.', '**Primary succession**: starts where **nothing ever lived**, such as lava or a new sandbar.') },
              { svg: figAgain, alt: q('Gốc cây, rồi cỏ, rồi rừng.', 'Stumps, then grass, then forest.'), text: q('**Diễn thế thứ sinh**: nơi **đã từng có** quần xã, bị cháy, bão hay chặt, rồi mọc lại.', '**Secondary succession**: where a community **once lived**, was burned, blown down or cut, then grows back.') },
              { svg: figStage, alt: q('Rêu; cỏ và cây nhỏ; rừng cây cao.', 'Moss; grass and small trees; tall forest.'), text: q('Ba chặng: **tiên phong**, **giữa**, rồi **cuối** khá ổn định.', 'Three stages: **pioneer**, **middle**, then a fairly stable **final** one.') }
          ] },
          { type: 'check', question: mc('b12dt-c1', 'explain',
            q('Nương bỏ hoang vài chục năm đã thành rừng non. Bãi đá núi lửa mới nguội có khi phải hàng trăm năm. Vì sao nương nhanh hơn?', 'An abandoned hill field turns into young forest in a few decades. New volcanic rock may take centuries. Why is the field faster?'),
            [
              [q('Vì đá núi lửa còn nóng suốt mấy trăm năm liền', 'Volcanic rock stays hot for hundreds of years'), q('Đá ngoài trời nguội trong bao lâu?', 'How long does rock outdoors stay hot?')],
              [q('Vì nương còn sẵn đất, hạt và gốc rễ của cây cũ', 'The field still has soil, seeds and old roots'), q('Khỏi phải làm ra đất từ đầu, đó là phần lâu nhất.', 'There is no need to make soil, the slowest part.'), true],
              [q('Vì cây trên nương biết đường mọc về đúng chỗ cũ', 'Plants on the field know the way back to their spot'), q('Hạt có chọn được chỗ rơi không?', 'Can a seed choose where it lands?')],
              [q('Vì nương được trồng lúa nên cây rừng thích lúa', 'Rice was grown there, and forest trees like rice'), q('Bỏ hoang rồi thì lúa còn mọc mãi không?', 'Once abandoned, does rice keep growing for ever?')]
            ],
            q('Bắt đầu từ đá trơ gọi là diễn thế nguyên sinh. Mọc lại trên đất cũ gọi là diễn thế thứ sinh.', 'Starting from bare rock is primary succession. Growing back on old soil is secondary succession.'),
            { svg: figC1, alt: q('Đá trơ và nương có gốc cây.', 'Bare rock, and a field with stumps.') }) },
          { type: 'chain', title: q('Vì sao cứ phải thay', 'Why it keeps changing'), items: [
              { svg: figMake, alt: q('Rêu trên đá, đất dày lên, cây mọc.', 'Moss on rock, soil builds up, trees grow.'), text: q('**Bên trong**: loài đang ở làm đất dày, thêm bóng râm, rồi loài khác hợp hơn tới **cạnh tranh**.', '**From within**: residents build soil and shade, then better-suited species move in and **compete**.') },
              { svg: figPush, alt: q('Sét, lửa, nước lũ, con người.', 'Lightning, fire, flood, people.'), text: q('**Bên ngoài**: bão, cháy, lũ, khí hậu đổi, và **con người**.', '**From outside**: storms, fire, floods, climate shifts, and **people**.') },
              { svg: figEnd, alt: q('Rừng nhiều cây, vòng tròn, dấu tích xanh.', 'A full forest, a loop, a green tick.'), text: q('Chặng cuối có **nhiều loài**, lưới thức ăn rối, vật chất quay vòng gần đủ, nên **ít đổi**.', 'The last stage has **many species**, a tangled food web and nearly closed cycles, so it **changes little**.') }
          ] },
          { type: 'check', question: mc('b12dt-c2', 'predict',
            q('Cây ưa nắng mọc trước, nay đã khép tán, bên dưới râm mát. Mấy chục năm nữa, loài nào chiếm khu rừng?', 'Sun-loving trees grew first and now close overhead, leaving shade below. Which will hold the forest some decades on?'),
            [
              [q('Vẫn là cây ưa nắng, vì chúng tới trước', 'Still the sun lovers, as they came first'), q('Cây con của chúng có lớn nổi dưới bóng không?', 'Can their own seedlings grow in the shade?')],
              [q('Cỏ, vì cỏ mọc nhanh hơn mọi loài cây', 'Grass, as it outgrows every tree'), q('Dưới tán rừng kín con có thấy cỏ dày không?', 'Is there thick grass under a closed canopy?')],
              [q('Cây chịu được bóng, lớn dần từ bên dưới', 'Trees that bear shade, rising from below'), q('Cây già đổ xuống thì cây chờ sẵn thế chỗ.', 'When an old one falls, those waiting take over.'), true],
              [q('Không loài nào, rừng kín thì cây chết hết', 'None; in a closed forest all trees die'), q('Rừng già hàng trăm năm có cây không?', 'Are there trees in a centuries-old forest?')]
            ],
            q('Loài tới trước tự làm chỗ ở thành không hợp với con cháu mình. Đó là lí do bên trong của diễn thế.', 'The first comers make the place unfit for their own young. That is the inner cause of succession.'),
            { svg: figC2, alt: q('Hai cây khép tán, bên dưới có cây con.', 'Two trees closing overhead, seedlings below.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figPond, alt: q('Ao sâu, ao nông, rồi bãi cỏ.', 'Deep pond, shallow pond, then a meadow.'), text: q('Ao không ai nạo vét **cạn dần** vì bùn và lá mục, cuối cùng thành **bãi cỏ**.', 'A pond nobody dredges **fills in** with mud and dead leaves and ends as a **meadow**.') },
              { svg: figJar, alt: q('Hũ dưa, nhóm vi khuẩn này thay nhóm kia.', 'A pickle jar; one set of bacteria replaces another.'), text: q('Trong **hũ dưa muối** cũng có diễn thế: vi khuẩn lactic làm nước **chua**, đuổi các vi khuẩn khác.', 'A **pickle jar** has succession too: lactic bacteria turn it **sour** and drive the others out.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Không phải nơi nào cũng tới rừng. Chỗ khô, lạnh hoặc thường cháy thì dừng ở đồng cỏ. Thứ tự các loài cũng có lúc đảo.', 'Not every place ends as forest. Dry, cold or often-burned land stops at grass. The order of species can vary too.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Rêu, rồi bụi, rồi rừng.', 'Moss, then bushes, then forest.') },
        keyPoints: [
          { svg: figBare, alt: q('Từ số không.', 'From nothing.'), text: q('Nguyên sinh: phải làm ra đất trước, nên rất lâu.', 'Primary: soil must be made first, so it is slow.') },
          { svg: figAgain, alt: q('Có sẵn vốn.', 'With a head start.'), text: q('Thứ sinh: đất và hạt còn đó, nhanh hơn.', 'Secondary: soil and seeds remain, so it is faster.') },
          { svg: figMake, alt: q('Ai mở đường?', 'Who opens the way?'), text: q('Loài tới trước đổi chỗ ở cho loài sau.', 'First comers change the place for the next.') }
        ],
        links: [
          { lesson: 'b12-ecosystem', note: q('Hệ tự điều chỉnh được, và cũng thay đổi theo năm tháng.', 'A system steadies itself, yet also changes over the years.') },
          { lesson: 'b12-community', note: q('Các loài cạnh tranh, giúp nhau: đó là thứ đẩy diễn thế đi.', 'Species compete and help each other; that drives succession.') }
        ]
      },
      practice: {
        questions: [
          mc('b12dt-p1', 'find-error',
            q('Một bạn viết: “Rêu và địa y trên đá bé xíu, rồi cũng bị cây to thay hết, nên có hay không cũng vậy.” Bạn nhầm ở đâu?', 'A classmate writes: “Moss and lichen on rock are tiny and get replaced by trees, so they make no difference.” Where is the slip?'),
            [
              [q('Rêu và địa y rồi sẽ lớn thành cây to', 'Moss and lichen will grow into big trees'), q('Rêu có thân gỗ không?', 'Has moss a woody trunk?')],
              [q('Cây to thật ra mọc trước cả rêu', 'Big trees really grow before moss'), q('Rễ cây to bám vào đâu trên đá trơ?', 'What would tree roots hold on to on bare rock?')],
              [q('Rêu mọc trên đá chỉ để cho đẹp', 'Moss grows on rock just to look nice'), q('Khi rêu chết, xác nó thành gì?', 'What do dead mosses turn into?')],
              [q('Chính chúng làm ra lớp đất đầu tiên', 'It is they that make the first soil'), q('Chúng làm mòn đá, xác chúng thành mùn.', 'They wear the rock down, and their remains make humus.'), true]
            ],
            q('Loài đến đầu tiên gọi là loài tiên phong. Có đất mỏng rồi, cỏ và cây bụi mới tới được.', 'The first to arrive are called pioneers. Once there is thin soil, grass and bushes can follow.'),
            { svg: figP1, alt: q('Những đốm rêu trên đá.', 'Spots of moss on rock.') }),
          mc('b12dt-p2', 'what-if',
            q('Quả đồi trọc đang mọc cỏ, lẽ ra sẽ thành rừng. Nếu ngày nào dê cũng lên gặm hết chồi non thì sao?', 'A bare hill is growing grass and would turn to forest. What if goats come daily and nibble every young shoot?'),
            [
              [q('Rừng mọc nhanh hơn nhờ phân của dê', 'The forest comes faster, thanks to dung'), q('Chồi bị ăn hết thì phân bón cho cây nào?', 'With all shoots eaten, which tree is fed?')],
              [q('Đồi thành sa mạc cát chỉ sau vài hôm', 'It becomes a sandy desert within days'), q('Trên đồi vẫn còn cỏ. Cỏ có giữ đất không?', 'Grass is still there. Does it hold the soil?')],
              [q('Đồi cứ là bãi cỏ, không lên được rừng', 'It stays grass and never becomes forest'), q('Có đất, có hạt mà cây non không kịp lớn.', 'Soil and seeds are there, but no sapling survives.'), true],
              [q('Dê ăn cỏ xong sẽ tự hoá thành cây', 'Goats turn into trees after eating'), q('Con dê có quang hợp được không?', 'Can a goat photosynthesise?')]
            ],
            q('Muốn rừng trở lại, nhiều nơi chỉ cần rào lại, không cho trâu bò vào mấy năm. Cách ấy rẻ hơn trồng mới.', 'To bring forest back, many places just fence cattle out for some years. That is cheaper than planting.'),
            { svg: figP2, alt: q('Con dê và bãi cỏ.', 'A goat and grass.') }),
          mc('b12dt-p3', 'explain',
            q('Người trồng rừng cho keo lên trước vài năm, rồi mới đặt cây lim con xuống dưới tán keo. Sao không trồng lim ngay từ đầu?', 'Foresters let acacia grow for a few years, then plant ironwood seedlings beneath it. Why not plant ironwood at once?'),
            [
              [q('Vì lim con là loài hiếm nên phải giấu cho người khác khỏi thấy', 'Ironwood is rare, so it must be hidden from people passing'), q('Bóng râm giúp cây hay giúp người giữ cây?', 'Does shade help the plant, or the people guarding it?')],
              [q('Vì lim con cần bóng râm và đất tốt mà keo làm ra được', 'Ironwood seedlings need the shade and soil acacia gives'), q('Rễ keo có vi khuẩn góp đạm, lá rụng thành mùn.', 'Acacia roots host nitrogen bacteria; its leaves make humus.'), true],
              [q('Vì keo sẽ biến dần thành lim khi hai cây đứng cạnh nhau', 'Acacia slowly becomes ironwood when they stand side by side'), q('Hai loài đứng cạnh nhau có đổi gene không?', 'Do neighbours swap genes?')],
              [q('Vì lim chỉ mọc được khi ở dưới gốc có xác của cây keo chết', 'Ironwood just grows where a dead acacia lies underneath it'), q('Lim trong rừng tự nhiên có cần keo không?', 'Do wild ironwoods need acacia?')]
            ],
            q('Con người bắt chước diễn thế: loài ưa sáng đi trước mở đường, loài chịu bóng theo sau.', 'People copy succession: sun lovers go first and open the way, shade bearers follow.'),
            { svg: figP3, alt: q('Cây non dưới hai cây cao.', 'A seedling under two tall trees.') }),
          {
            id: 'b12dt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cái ao sâu 180 cm. Mỗi năm bùn và lá mục làm đáy cao thêm 4 cm. Bao nhiêu năm nữa ao chỉ còn sâu 60 cm?', 'A pond is 180 cm deep. Each year mud and dead leaves raise the bottom by 4 cm. In how many years will it be just 60 cm deep?'),
            figure: { svg: figP4, alt: q('Ao cạn dần.', 'A pond growing shallow.') },
            answer: 30, tolerance: 0, unit: q('năm', 'years'),
            commonErrors: [
              { value: 45, feedback: q('Đó là lúc ao đầy hẳn. Đề hỏi lúc còn sâu 60 cm.', 'That is when it is quite full. It asks for 60 cm left.') },
              { value: 15, feedback: q('Con chia phần nước còn lại. Đáy phải cao thêm bao nhiêu?', 'You divided what is left. How far must the bottom rise?') }
            ],
            wrongFeedback: q('Đáy ao phải cao thêm bao nhiêu xăng-ti-mét?', 'How many centimetres must the bottom rise?'),
            hint: q('(180 − 60) rồi chia cho 4.', '(180 − 60), then divide by 4.'),
            explain: q('180 − 60 = 120. 120 : 4 = 30 (năm). Ao nông thì sen, cỏ lác lan ra giữa, đáy càng cao nhanh hơn.', '180 − 60 = 120. 120 : 4 = 30 (years). In a shallow pond lotus and sedge spread inward and it fills faster still.')
          },
          {
            id: 'b12dt-p5', type: 'order', kind: 'predict',
            prompt: q('Hòn đảo mới chỉ có đá trơ. Xếp thứ tự các loài lần lượt chiếm đảo.', 'A new island is just bare rock. Put in order the species that take it over.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Địa y và rêu bám trên đá', 'Lichen and moss on the rock') },
              { text: q('Cỏ mọc trên lớp đất mỏng', 'Grass on a thin layer of soil') },
              { text: q('Cây bụi ưa nắng lấn cỏ', 'Sun-loving bushes push into the grass') },
              { text: q('Rừng cây cao, bên dưới râm mát', 'Tall forest with cool shade below') }
            ],
            wrongFeedback: q('Loài nào sống được khi chưa có chút đất nào?', 'Which can live with no soil at all?'),
            hint: q('Rêu, cỏ, bụi, rừng.', 'Moss, grass, bush, forest.'),
            explain: q('Mỗi bước làm đất dày thêm một chút, mở cửa cho bước sau.', 'Each step thickens the soil a little and opens the door to the next.')
          },
          mc('b12dt-p6', 'compute',
            q('Mảnh rừng đang mọc lại có 8 loài cây. Cứ 5 năm lại thêm 6 loài mới. Sau 35 năm có bao nhiêu loài?', 'A forest growing back has 8 kinds of tree. Every 5 years 6 new kinds arrive. How many kinds are there after 35 years?'),
            [
              [q('50', '50'), q('35 : 5 = 7 đợt, 7 × 6 = 42, thêm 8 loài có sẵn.', '35 : 5 = 7 rounds, 7 × 6 = 42, plus the 8 there already.'), true],
              [q('42', '42'), q('Con quên những loài có từ đầu.', 'You left out the ones there at the start.')],
              [q('218', '218'), q('Mỗi năm thêm sáu loài, hay mỗi đợt mấy năm?', 'Six kinds every year, or every few years?')],
              [q('43', '43'), q('Con cộng số năm với số loài. Có mấy đợt?', 'You added years to kinds. How many rounds are there?')]
            ],
            q('Ngoài đời, lúc đầu tăng nhanh rồi chậm dần, vì chỗ và ánh sáng có hạn.', 'In nature numbers rise fast at first and then slowly, as room and light are limited.'),
            { svg: figP6, alt: q('Rừng non rồi rừng dày hơn.', 'Young forest, then thicker forest.') })
        ]
      },
      apply: {
        intro: q('Quả đồi vừa cháy, người mở đất hoang, và khu rừng già.', 'A burned hill, a settler on waste land, and an old forest.'),
        questions: [
          mc('b12dt-a1', 'real-world',
            q('Đồi sau xóm cháy năm ngoái, nay gốc cây đang nảy chồi. Có người định cày lật hết đất, đào gốc rồi trồng lại từ đầu. Con góp ý gì?', 'The hill behind the village burned last year, and the stumps are now sprouting. Someone plans to plough it all, dig out the stumps and replant. What do you suggest?'),
            [
              [q('Giữ gốc và chồi, chặn trâu bò với lửa, trồng dặm chỗ trống', 'Keep stumps and shoots, keep out cattle and fire, fill the gaps'), q('Đất, rễ và hạt còn sẵn là vốn quý nhất.', 'Soil, roots and seeds are the best capital there is.'), true],
              [q('Đốt thêm một lần nữa cho sạch rồi mới tính chuyện trồng', 'Burn it once more to clean it up, then think of planting'), q('Chồi non và hạt trong đất chịu được mấy lần cháy?', 'How many fires can shoots and seeds stand?')],
              [q('Đổ xi măng lên cho đất khỏi trôi mỗi khi có mưa lớn', 'Pour concrete over it so heavy rain cannot wash it away'), q('Cây mọc lên bằng đường nào?', 'How would a plant get through?')],
              [q('Cày thật sâu vào mùa mưa để cho đất tơi ra rồi để đó', 'Plough it deep in the rainy season and leave it loose'), q('Đất tơi trên dốc gặp mưa lớn thì sao?', 'Loose soil on a slope in heavy rain: what happens?')]
            ],
            q('Cách ấy gọi là khoanh nuôi tái sinh. Thấy khói hay lửa trong rừng thì chạy ra xa ngược hướng gió đưa lửa, báo người lớn, gọi 114.', 'This is called assisted regrowth. If you see smoke or fire in a forest, get well away from where the wind drives it, tell an adult and call 114.'),
            { svg: figA1, alt: q('Lửa, rồi gốc cây nảy chồi.', 'Fire, then sprouting stumps.') }),
          mc('b12dt-a2', 'connect',
            q('Bãi đất hoang: người đầu tiên tới dọn đá, đào giếng, mở lối. Có giếng rồi nhiều gia đình khác tới xây nhà, còn người đầu tiên lại dời đi. Giống ý nào?', 'On waste land the first settler clears stones, digs a well and opens a path. With a well, families come and build, and the first one moves on. Which idea is this like?'),
            [
              [q('Lá bàng rụng rồi lại xanh', 'Leaves fall, then turn green'), q('Có ai thay thế ai trong chuyện chiếc lá không?', 'Does anyone replace anyone with the leaves?')],
              [q('Chim én bay đi rồi quay về', 'Swallows leave and return'), q('Người đầu tiên có quay về mỗi năm không?', 'Does the first settler return yearly?')],
              [q('Dê gặm hết chồi non trên đồi', 'Goats nibble all the shoots'), q('Trong chuyện này có ai chặn người đến sau không?', 'Is anyone stopping the later comers?')],
              [q('Loài tới trước mở đường cho loài sau', 'Pioneers open the way for others'), q('Rêu làm ra đất, rồi cỏ và cây lấy chỗ.', 'Moss makes soil, then grass and trees move in.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người ta tự quyết định dời đi, còn rêu bị che mất nắng nên thua dần.', 'The picture breaks at one point: people choose to move, while moss loses out as it is shaded.'),
            { svg: figA2, alt: q('Một người, rồi ngôi nhà.', 'A person, then a house.') }),
          {
            id: 'b12dt-a3', type: 'open', kind: 'explain',
            prompt: q('Có người nói: “Rừng già chẳng lớn thêm nữa, chặt đi trồng rừng mới cho mau xanh.” Con nói gì?', 'Someone says: “Old forest has stopped growing. Cut it and plant new forest; that greens faster.” What do you say?'),
            figure: { svg: figA3, alt: q('Rừng già và bãi cỏ non.', 'Old forest and young grass.') },
            points: [
              q('Rừng già có nhiều loài mà rừng mới chưa có.', 'Old forest holds many species that a new one lacks.'),
              q('Thân cây to và đất đang giữ rất nhiều carbon.', 'Big trunks and soil store a great deal of carbon.'),
              q('Mọc lại được như cũ phải mất hàng trăm năm.', 'Growing back to that takes hundreds of years.')
            ],
            model: q('Con nói rừng già không đứng yên: cây đổ thì cây non thế chỗ. Ở đó có hốc cho chim làm tổ, có phong lan, nấm, nhiều loài mà rừng trồng không có. Cây to và đất đang giữ nhiều carbon, chặt là nhả ra. Muốn được như vậy phải chờ mấy trăm năm. Rừng mới thì trồng ở đồi trọc.', 'I would say old forest does not stand still: when one tree falls, a young one takes its place. It has holes for nests, orchids, fungi and many species a plantation lacks. Its trees and soil store carbon that cutting lets out. To match it takes centuries. Plant new forest on bare hills.'),
            explain: q('Rừng già giữ đất và nước đầu nguồn. Mất rừng, mưa lớn dễ gây lũ và sạt lở hơn.', 'Old forest holds soil and water at river heads. Without it, heavy rain brings floods and landslides more easily.')
          }
        ],
        mission: q('Để một lát bánh mì ẩm trong túi kín một tuần. Mốc nào tới trước, mốc nào tới sau? Đừng mở túi, xem xong thì bỏ cả túi.', 'Keep a damp slice of bread in a sealed bag for a week. Which mould comes first, and which later? Never open the bag; throw it all away.')
      },
      review: {
        cards: [
          { id: 'b12dt-r1', front: q('Diễn thế sinh thái là gì?', 'What is ecological succession?'), back: q('Các quần xã lần lượt thay nhau ở một nơi.', 'Communities replacing one another in one place.') },
          { id: 'b12dt-r2', front: q('Nguyên sinh khác thứ sinh thế nào?', 'Primary or secondary?'), back: q('Nguyên sinh từ chỗ trống trơn, thứ sinh từ chỗ đã có đất.', 'Primary from bare ground, secondary where soil remains.') },
          { id: 'b12dt-r3', front: q('Loài tiên phong làm gì?', 'What do pioneers do?'), back: q('Bám được nơi trơ trụi và làm ra đất đầu tiên.', 'They hold on to bare ground and make the first soil.') },
          { id: 'b12dt-r4', front: q('Vì sao loài ưa sáng bị thay?', 'Why are sun lovers replaced?'), back: q('Con cháu chúng không lớn nổi dưới bóng.', 'Their young cannot grow in the shade.') },
          { id: 'b12dt-r5', front: q('Khoanh nuôi tái sinh là gì?', 'What is assisted regrowth?'), back: q('Bảo vệ để rừng tự mọc lại từ gốc và hạt có sẵn.', 'Protecting land so forest regrows from its own roots and seeds.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
