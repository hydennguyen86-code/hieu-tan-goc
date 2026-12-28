/* Lesson: b12-biosphere — Sinh quyển, khu sinh học và chu trình sinh địa hoá (Sinh học 12, Bài 31). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-biosphere/cycle-lab'].model, D = M.draw;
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
  var BL = '#60a5fa', OR = '#fb923c', GN = '#16a34a', RD = '#dc2626', YE = '#fde68a', SL = '#cbd5e1', SO = '#78350f', CO = '#334155';
  function tri(p, c) { return '<path d="' + p + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function minnow(x, y, k, c) { return tri('M' + (x - 18 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y - 14 * k) + ' ' + (x + 12 * k) + ',' + y + ' L' + (x + 21 * k) + ',' + (y - 8 * k) + ' V' + (y + 8 * k) + ' L' + (x + 12 * k) + ',' + y + ' Q' + (x - 2 * k) + ',' + (y + 14 * k) + ' ' + (x - 18 * k) + ',' + y + ' Z', c); }
  function tick(x, y) { return path('M' + (x - 12) + ',' + y + ' L' + (x - 2) + ',' + (y + 10) + ' L' + (x + 14) + ',' + (y - 10), GN, 7); }
  function no(x, y) { return path('M' + (x - 10) + ',' + (y - 10) + ' L' + (x + 10) + ',' + (y + 10) + ' M' + (x + 10) + ',' + (y - 10) + ' L' + (x - 10) + ',' + (y + 10), RD, 6); }
  function bush(x, y) { return path('M' + x + ',' + (y + 8) + ' V' + (y + 28), '#92400e', 6) + dot(x, y, 15, '#22c55e'); }
  function loop(x, y, c) { return path('M' + (x - 24) + ',' + y + ' Q' + (x - 24) + ',' + (y - 24) + ' ' + x + ',' + (y - 24) + ' Q' + (x + 24) + ',' + (y - 24) + ' ' + (x + 24) + ',' + y + ' Q' + (x + 24) + ',' + (y + 24) + ' ' + x + ',' + (y + 24) + ' Q' + (x - 14) + ',' + (y + 24) + ' ' + (x - 20) + ',' + (y + 13) + ' M' + (x - 25) + ',' + (y + 24) + ' L' + (x - 21) + ',' + (y + 11) + ' L' + (x - 8) + ',' + (y + 15), c || GN, 5); }
  function heat(x, y) { return [0, 14, 28].map(function (d) { return path('M' + (x + d) + ',' + (y + 16) + ' Q' + (x + d - 7) + ',' + (y + 6) + ' ' + (x + d) + ',' + y + ' Q' + (x + d + 7) + ',' + (y - 8) + ' ' + (x + d) + ',' + (y - 16), RD, 4); }).join(''); }
  function oak(x, k) { return path('M' + x + ',91 V' + (91 - 26 * k), '#92400e', 6) + dot(x, 91 - 38 * k, 16 * k, '#22c55e'); }
  function globe(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 6) + '" fill="none" stroke="#38bdf8" stroke-width="4"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/>' + tri('M' + (x - r * 0.6) + ',' + (y - r * 0.5) + ' Q' + (x - r * 0.1) + ',' + (y - r * 0.9) + ' ' + (x + r * 0.2) + ',' + (y - r * 0.4) + ' Q' + x + ',' + (y + r * 0.1) + ' ' + (x - r * 0.4) + ',' + (y + r * 0.2) + ' Z', '#4ade80') + tri('M' + (x + r * 0.1) + ',' + (y + r * 0.2) + ' L' + (x + r * 0.6) + ',' + (y + r * 0.1) + ' L' + (x + r * 0.3) + ',' + (y + r * 0.7) + ' Z', '#4ade80'); }
  function pine(x, k) { return path('M' + x + ',104 V' + (104 - 14 * k), SO, 6) + tri('M' + x + ',' + (104 - 72 * k) + ' L' + (x + 17 * k) + ',' + (104 - 13 * k) + ' H' + (x - 17 * k) + ' Z', '#15803d'); }
  function cactus(x) { return path('M' + x + ',104 V44 M' + x + ',82 H' + (x - 15) + ' V64 M' + x + ',74 H' + (x + 15) + ' V54', GN, 10); }
  function dune(x) { return tri('M' + x + ',104 Q' + (x + 26) + ',52 ' + (x + 48) + ',84 Q' + (x + 62) + ',66 ' + (x + 84) + ',104 Z', '#fcd34d'); }
  function plant(x) { return '<rect x="' + x + '" y="66" width="44" height="38" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/><rect x="' + (x + 28) + '" y="38" width="12" height="28" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 34) + ',30 Q' + (x + 26) + ',22 ' + (x + 36) + ',14', CO, 5); }
  function cloud(x, y) { return tri('M' + (x - 24) + ',' + (y + 12) + ' Q' + (x - 36) + ',' + (y - 4) + ' ' + (x - 16) + ',' + (y - 6) + ' Q' + (x - 6) + ',' + (y - 22) + ' ' + (x + 8) + ',' + (y - 8) + ' Q' + (x + 34) + ',' + (y - 8) + ' ' + (x + 24) + ',' + (y + 12) + ' Z', '#e2e8f0'); }
  function rice(x) { return path('M' + x + ',104 V60 M' + x + ',96 Q' + (x - 12) + ',84 ' + (x - 14) + ',62 M' + x + ',96 Q' + (x + 12) + ',84 ' + (x + 14) + ',62', GN, 5); }
  function moto(x) { return '<circle cx="' + (x - 20) + '" cy="90" r="12" fill="none" stroke="' + INK + '" stroke-width="5"/><circle cx="' + (x + 22) + '" cy="90" r="12" fill="none" stroke="' + INK + '" stroke-width="5"/>' + path('M' + (x - 20) + ',88 L' + (x - 6) + ',66 H' + (x + 12) + ' L' + (x + 22) + ',88 M' + (x + 12) + ',66 L' + (x + 8) + ',50 H' + (x + 18), RD, 6); }
  function book(x, y, c) { return '<rect x="' + x + '" y="' + y + '" width="14" height="40" rx="2" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(oak(60, 1.1) + oak(92, 1.4) + oak(124, 1.1) + sep(152) + drop(176, 44) + drop(192, 78) + sep(214) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figC = card(leaf(80, 40) + go(118, 40, 142, 40, INK) + man(166) + go(144, 90, 100, 90, INK) + dot(74, 88, 10, CO) + sep(196) + plant(212) + sep(276) + loop(320, 62), 126);
  var figN = card(big(66, 74, 'N', BL, 44) + sep(100) + germ(130, 40, 13) + path('M136,64 L122,86 H136 L126,106', '#eab308', 6) + go(156, 62, 182, 62, INK) + rice(208) + sep(236) + no(262, 40) + big(300, 74, 'N', BL, 34), 126);
  var figW = centred(sun(62, 40) + path('M42,98 Q56,86 70,98 Q84,110 98,98', BL, 7) + go(106, 84, 128, 58, INK) + cloud(166, 46) + drop(156, 84) + drop(180, 84) + sep(212) + loop(258, 62), 41);

  /* learning part 2 */
  var figBio = card(globe(82, 62, 34) + sep(138) + cloud(178, 40) + path('M150,84 H206', SO, 9) + path('M150,100 H206', BL, 8) + sep(222) + leaf(268, 62), 126);
  var figLand = card(thermo(60, 40) + drop(88, 62) + sep(110) + oak(134, 1.2) + oak(166, 1.4) + sep(196) + pine(222, 1) + pine(256, 1.1) + sep(286) + cactus(318), 126);
  var figSea = card(path('M40,52 Q60,42 80,52 Q100,62 120,52', BL, 7) + minnow(80, 84, 0.9, OR) + sep(142) + '<rect x="160" y="28" width="66" height="26" fill="#bae6fd"/><rect x="160" y="54" width="66" height="24" fill="#38bdf8"/><rect x="160" y="78" width="66" height="26" fill="#075985"/>' + dots([[176, 40], [194, 42], [212, 38]], '#4ade80') + sep(246) + sun(290, 62), 126);

  /* where you meet it */
  var figBloom = centred(rice(66) + go(86, 62, 110, 62, INK) + dots([[126, 48], [142, 48], [158, 48], [126, 64], [142, 64], [158, 64], [134, 80], [150, 80]], '#4ade80') + go(172, 62, 196, 62, INK) + minnow(228, 62, 1, SL) + no(274, 62), 32);
  var figWarm = card(plant(44) + sep(106) + dots([[130, 40], [150, 52], [130, 66], [152, 80], [132, 92]], CO) + go(166, 62, 190, 62, INK) + globe(230, 62, 26) + sep(274) + thermo(306, 76), 126);

  /* questions */
  var figC1 = card(fire(66, 92, 1.1) + oak(108, 1) + sep(138) + fire(168, 92, 1.1) + dots([[196, 88], [212, 88], [204, 74]], CO) + sep(234) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(drop(56, 44) + drop(74, 74) + drop(92, 44) + sep(112) + sun(148, 44) + path('M124,100 H176', '#d6a55c', 9) + sep(188) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(oak(70, 1.5) + go(100, 62, 124, 62, INK) + path('M134,96 H196', SO, 14) + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(path('M40,52 Q70,40 100,56 Q120,66 134,62', BL, 10) + '<rect x="136" y="34" width="16" height="66" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + tri('M170,46 L226,34 V92 L170,78 Z', '#d6a55c') + sep(242) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(big(66, 78, 'P', '#a16207', 46) + sep(98) + big(142, 78, 'C', CO, 46) + sep(174) + loop(216, 62) + sep(256) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(moto(80) + dots([[128, 60], [142, 44]], CO) + sep(160) + oak(190, 1.4) + sep(226) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(drop(60, 34) + drop(86, 30) + drop(112, 34) + tri('M40,82 L86,54 L132,82 Z', '#f87171') + path('M134,82 V98 H156', INK, 5) + '<rect x="160" y="72" width="34" height="32" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>' + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(sack(76) + sep(116) + cloud(156, 44) + drop(144, 82) + drop(168, 82) + sep(202) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(book(44, 44, '#f87171') + book(62, 44, '#fde047') + book(80, 44, '#60a5fa') + path('M40,88 H100', SO, 6) + sep(116) + '<rect x="132" y="34" width="66" height="70" fill="#475569" stroke="' + INK + '" stroke-width="3"/>' + book(142, 56, '#a78bfa') + book(158, 56, '#a78bfa') + book(174, 56, '#a78bfa') + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(thermo(62, 20) + path('M96,42 V82 M79,52 L113,72 M113,52 L79,72', '#38bdf8', 5) + sep(130) + globe(178, 62, 28) + sep(224) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(loop(74, 62) + sep(112) + globe(158, 62, 28) + sep(204) + oak(228, 1.1) + pine(262, 0.9) + cactus(306), 126);
  function sack(x) { return tri('M' + (x - 26) + ',38 H' + (x + 26) + ' Q' + (x + 20) + ',50 ' + (x + 28) + ',62 V104 H' + (x - 28) + ' V62 Q' + (x - 20) + ',50 ' + (x - 26) + ',38 Z', '#f8fafc') + big(x, 90, 'N', INK, 30); }
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-biosphere',
    version: 1,
    minutes: 45,
    summary: q('Sinh quyển là lớp mỏng có sự sống quanh Trái Đất. Mưa và nhiệt chia nó thành khu sinh học. Carbon, nitrogen, nước đi vòng giữa sinh vật và đất, nước, khí.', 'The biosphere is the thin living layer round Earth. Rain and heat divide it into biomes. Carbon, nitrogen and water cycle between life and soil, water and air.'),
    terms: [q('sinh quyển', 'biosphere'), q('khu sinh học', 'biome'), q('chu trình sinh địa hoá', 'biogeochemical cycle'), q('phú dưỡng', 'eutrophication')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 31: Sinh quyển, khu sinh học và chu trình sinh địa hoá', 'Grade 12 biology: biosphere, biomes and cycles (Vietnamese)'), url: 'https://www.youtube.com/watch?v=p72F_wkHxLQ' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Chu trình carbon và nitrogen (tiếng Anh)', 'Carbon and Nitrogen Cycles'), url: 'https://www.youtube.com/watch?v=NHqEthRCqQ4' }
    ],
    steps: {
      hook: {
        scenario: q('Rừng Amazon mưa quanh năm. Nước mưa cuốn dần phosphorus, một chất cây rất cần, ra sông rồi ra biển. Vậy mà rừng vẫn xanh hàng triệu năm.', 'It rains all year in the Amazon. The rain slowly carries phosphorus, which plants badly need, to rivers and the sea. Yet the forest has stayed green for millions of years.'),
        prompt: q('Ai bù phosphorus cho rừng?', 'Who tops up its phosphorus?'),
        figure: { svg: figHook, alt: q('Rừng cây dưới mưa.', 'A forest in the rain.') },
        options: [
          { text: q('Cá sông nhảy lên bờ làm phân', 'River fish leap ashore as manure') },
          { text: q('Bụi từ sa mạc bên kia đại dương', 'Dust from a desert across the ocean') },
          { text: q('Mưa tự sinh ra phosphorus mới', 'Rain makes new phosphorus itself') }
        ],
        answer: 2,
        reveal: q('Mỗi năm gió cuốn hàng triệu tấn bụi từ sa mạc Sahara ở châu Phi, bay qua Đại Tây Dương rồi rơi xuống Amazon. Trong bụi có phosphorus từ một lòng hồ cạn khô thời xưa. Phần bù ấy gần bằng phần bị rửa trôi. Rừng và sa mạc xa nhau mà chung một hệ: sinh quyển.', 'Each year wind lifts millions of tonnes of dust from the Sahara in Africa, carries it over the Atlantic and drops some on the Amazon. The dust holds phosphorus from an ancient dried-up lake bed. It roughly makes up for what is washed away. Forest and desert, so far apart, share one system: the biosphere.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-biosphere/cycle-lab',
        tasks: [
          { id: 'b12sq-t1', auto: true, text: q('Mở Carbon đi đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where carbon goes. Get 4 cases right on the first guess.') },
          { id: 'b12sq-t2', auto: true, text: q('Mở Vùng nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which region. Get 4 cases right on the first guess.') },
          { id: 'b12sq-t3', auto: false, text: q('Đặt một bát nước ấm vào hộp trong, phủ màng bọc, để vài viên đá lên trên. Chờ mười phút xem mặt dưới màng. Làm xong thì đánh dấu.', 'Put a bowl of warm water in a clear box, cover it with film and lay some ice on top. After ten minutes look under the film. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vật chất đi vòng quanh Trái Đất', 'Matter circles the Earth'), items: [
              { svg: figC, alt: q('Lá, người, khí carbon, nhà máy và vòng tròn.', 'Leaf, person, carbon gas, a factory and a loop.'), text: q('**Chu trình carbon**: cây hút khí carbonic, sinh vật **hô hấp** và xác **mục** thì trả lại.', '**Carbon cycle**: plants take in carbon dioxide; **respiration** and **decay** give it back.') },
              { svg: figN, alt: q('Vi khuẩn và tia sét đưa nitrogen vào lúa.', 'Bacteria and lightning bring nitrogen to rice.'), text: q('**Chu trình nitrogen**: không khí đầy nitrogen mà cây không hút được. **Vi khuẩn**, sét, nhà máy phân bón đổi dạng cho nó.', '**Nitrogen cycle**: air is full of it, but plants cannot use it until **bacteria**, lightning or factories change its form.') },
              { svg: figW, alt: q('Nắng, nước bốc hơi, mây, mưa.', 'Sun, rising vapour, cloud, rain.'), text: q('**Chu trình nước**: bốc hơi, thành mây, mưa, ngấm, chảy ra biển. Rừng giữ nước **ngấm** xuống.', '**Water cycle**: vapour, cloud, rain, soak in, run to sea. Forests help water **soak in**.') }
          ] },
          { type: 'check', question: mc('b12sq-c1', 'explain',
            q('Đốt củi rồi trồng lại cây, sau vài chục năm lượng khí carbonic gần như trở về cũ. Đốt than đá thì không. Vì sao khác nhau?', 'Burn firewood, replant the trees, and in some decades carbon dioxide is nearly back to before. Not so with coal. Why the difference?'),
            [
              [q('Vì khói than màu đen còn khói củi thì có màu trắng hơn', 'Coal smoke is black, while smoke from wood is whiter'), q('Khí carbonic có màu không?', 'Has carbon dioxide any colour?')],
              [q('Vì carbon trong than đã bị chôn từ hàng trăm triệu năm', 'The carbon in coal was buried hundreds of millions of years'), q('Đốt than là thêm carbon cũ vào vòng đang quay.', 'Burning coal adds old carbon to a cycle already turning.'), true],
              [q('Vì cây con chỉ chịu hút khói củi, không hút khói than', 'Young trees just take in wood smoke and refuse coal smoke'), q('Lá có phân biệt được khí ấy từ đâu ra không?', 'Can a leaf tell where the gas came from?')],
              [q('Vì than đá không có chút carbon nào ở bên trong cả', 'There is no carbon of any kind inside a lump of coal'), q('Than cháy ra khí gì?', 'What gas does burning coal give?')]
            ],
            q('Dầu mỏ, khí đốt cũng vậy. Mỗi năm người ta đào lên và đốt lượng carbon mà thiên nhiên phải mất rất lâu mới chôn được.', 'Oil and gas are the same. Each year people dig up and burn carbon that nature took ages to bury.'),
            { svg: figC1, alt: q('Đốt củi cạnh cây, đốt than.', 'Burning wood beside a tree; burning coal.') }) },
          { type: 'chain', title: q('Ngôi nhà chung mỏng manh', 'One thin shared home'), items: [
              { svg: figBio, alt: q('Quả địa cầu có lớp viền mỏng; mây, đất, nước.', 'A globe with a thin rim; cloud, land, water.'), text: q('**Sinh quyển**: mọi nơi có sự sống, trong **đất, nước** và lớp **khí** thấp.', '**Biosphere**: everywhere life is found, in **land, water** and the lower **air**.') },
              { svg: figLand, alt: q('Nhiệt kế, giọt nước, ba kiểu cây.', 'A thermometer, a drop, three kinds of plant.'), text: q('**Khu sinh học trên cạn** khác nhau vì **nhiệt độ** và **lượng mưa**.', '**Land biomes** differ by **temperature** and **rainfall**.') },
              { svg: figSea, alt: q('Con cá, ba lớp nước sáng dần tối.', 'A fish; three layers of water, light to dark.'), text: q('**Khu sinh học dưới nước**: nước ngọt, nước mặn; càng sâu càng ít **ánh sáng**.', '**Water biomes**: fresh and salt; the deeper, the less **light**.') }
          ] },
          { type: 'check', question: mc('b12sq-c2', 'predict',
            q('Hai nơi cùng nóng, cùng lượng mưa cả năm. Một nơi mưa rải đều, nơi kia mưa dồn trong bốn tháng rồi khô tám tháng. Nơi thứ hai mọc gì?', 'Two places are equally hot with equal yearly rain. One gets it evenly, the other in four months, then eight dry. What grows in the second?'),
            [
              [q('Rừng rậm y như nơi thứ nhất', 'Dense forest just like the first'), q('Tám tháng khô, cây lá to lấy nước ở đâu?', 'In eight dry months, where do big leaves get water?')],
              [q('Rừng lá kim phủ tuyết', 'Snowy forest of conifers'), q('Nơi nóng quanh năm có tuyết không?', 'Is there snow where it is hot all year?')],
              [q('Đồng cỏ với cây thưa, chịu khô', 'Grassland with scattered hardy trees'), q('Cỏ úa mùa khô, gặp mưa lại xanh rất nhanh.', 'Grass fades in the dry season and greens fast with rain.'), true],
              [q('Không có cây cỏ gì cả', 'No plants of any kind'), q('Bốn tháng mưa thì cỏ có mọc kịp không?', 'Can grass grow in four wet months?')]
            ],
            q('Kiểu này gọi là savan, có nhiều ở châu Phi. Cách mưa rơi trong năm quan trọng không kém tổng lượng mưa.', 'This is savanna, common in Africa. How rain is spread over the year matters as much as the total.'),
            { svg: figC2, alt: q('Giọt mưa, rồi nắng trên đất khô.', 'Raindrops, then sun on dry ground.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figBloom, alt: q('Lúa, tảo phủ dày, con cá ngạt.', 'Rice, thick algae, a gasping fish.'), text: q('Phân bón trôi xuống hồ làm **tảo nở hoa**, cá thiếu oxygen: gọi là **phú dưỡng**.', 'Fertiliser washed into lakes makes **algae bloom** and fish gasp: **eutrophication**.') },
              { svg: figWarm, alt: q('Nhà máy, khí carbon, Trái Đất nóng lên.', 'A factory, carbon gas, a warming Earth.'), text: q('Đốt **than, dầu, khí** thêm carbonic vào không khí, giữ nhiệt nhiều hơn, làm **Trái Đất ấm lên**.', 'Burning **coal, oil and gas** adds carbon dioxide, which traps more heat and **warms the Earth**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ranh giới giữa các khu sinh học không phải một đường kẻ. Chúng chuyển dần, và đổi khi khí hậu đổi.', 'Biomes have no ruled borders. They fade into each other and shift as the climate shifts.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Vòng tròn, địa cầu, ba kiểu cây.', 'A loop, a globe, three kinds of plant.') },
        keyPoints: [
          { svg: figC, alt: q('Vào rồi lại ra.', 'In and out again.'), text: q('Cây hút carbon, hô hấp và đốt trả lại.', 'Plants take carbon; breathing and burning return it.') },
          { svg: figLand, alt: q('Mưa và nhiệt.', 'Rain and heat.'), text: q('Hai thứ ấy quyết định mọc cây gì.', 'Those two decide what grows.') },
          { svg: figBloom, alt: q('Thừa cũng hại.', 'Too much harms.'), text: q('Phân trôi xuống hồ làm cá ngạt.', 'Fertiliser in lakes chokes fish.') }
        ],
        links: [
          { lesson: 'b12-ecosystem', note: q('Vật chất đi vòng trong một hệ, nay xem cả Trái Đất.', 'Matter cycles in one system; now see the whole Earth.') },
          { lesson: 'b12-ecofactors', note: q('Nhiệt độ và nước là hai nhân tố vẽ nên khu sinh học.', 'Temperature and water are the factors that draw biomes.') }
        ]
      },
      practice: {
        questions: [
          mc('b12sq-p1', 'find-error',
            q('Một bạn viết: “Trồng một cây là cất khí carbonic đi vĩnh viễn, sau này cây ra sao cũng được.” Bạn nhầm ở đâu?', 'A classmate writes: “Plant one tree and that carbon dioxide is stored for ever, whatever happens to the tree.” Where is the slip?'),
            [
              [q('Cây không bao giờ dùng tới khí carbonic', 'Trees never use carbon dioxide at all'), q('Vậy thân gỗ lấy carbon từ đâu?', 'Then where does wood get its carbon?')],
              [q('Cây chỉ giữ carbon ở những bông hoa', 'Trees keep carbon just in their flowers'), q('Khi cưa thân gỗ, con thấy phần nào nặng nhất?', 'Saw a tree: which part is heaviest?')],
              [q('Một cây hút hết khí của cả Trái Đất', 'One tree takes in all the gas on Earth'), q('Đề có nói tới cả Trái Đất không?', 'Does it speak of the whole Earth?')],
              [q('Cây chết mục hay cháy thì khí lại ra', 'When it rots or burns, the gas returns'), q('Carbon chỉ ở yên khi cây còn đứng.', 'The carbon stays put while the tree stands.'), true]
            ],
            q('Trồng cây rất tốt, nhưng phải giữ được rừng. Đồ gỗ dùng lâu năm cũng giữ carbon thêm một thời gian.', 'Planting is good, but the forest must be kept. Long-lasting wooden furniture also holds carbon a while longer.'),
            { svg: figP1, alt: q('Cây đứng, rồi thân gỗ nằm.', 'A standing tree, then a fallen trunk.') }),
          mc('b12sq-p2', 'what-if',
            q('Phù sa sông bồi cho vùng đất thấp ven biển. Nếu thượng nguồn xây nhiều đập chặn phù sa lại thì vùng ấy ra sao?', 'River silt builds up low land by the sea. What if many dams upstream trap the silt?'),
            [
              [q('Đất cao thêm nhanh hơn vì nước trong', 'Land rises faster in the clear water'), q('Đất được bồi bằng gì?', 'What was the land built from?')],
              [q('Không đổi gì, phù sa chỉ làm đục nước', 'No change; silt just muddies water'), q('Nước rút đi, phù sa nằm lại ở đâu?', 'When water drains, where does silt stay?')],
              [q('Bờ dễ sạt lở, đất kém màu mỡ dần', 'Banks crumble and soil slowly gets poorer'), q('Sóng vẫn cuốn đi mà không còn gì bù vào.', 'Waves still carry land off, with nothing to replace it.'), true],
              [q('Biển tự rút xa ra để nhường chỗ', 'The sea draws back to make room'), q('Sóng có ngừng đánh vào bờ không?', 'Do waves stop hitting the shore?')]
            ],
            q('Đồng bằng sông Cửu Long đang gặp chuyện này, thêm việc hút cát, hút nước ngầm làm đất lún.', 'The Mekong Delta faces this now, and sand mining and pumping groundwater make the land sink.'),
            { svg: figP2, alt: q('Sông, con đập và vùng đất ven biển.', 'A river, a dam and land by the sea.') }),
          mc('b12sq-p3', 'explain',
            q('Carbon và nitrogen đi vòng khá nhanh. Phosphorus trôi ra biển thì rất lâu mới quay lại đất liền. Vì sao?', 'Carbon and nitrogen go round fairly fast. Phosphorus washed to sea takes ages to return to land. Why?'),
            [
              [q('Vì cá ngoài biển ăn hết và giữ phosphorus lại mãi mãi', 'Sea fish eat it all and keep phosphorus for ever'), q('Cá chết rồi thì xác đi đâu?', 'Where do dead fish go?')],
              [q('Vì nó không có dạng khí để bay về, mà lắng thành đá', 'It has no gas form to blow back, and settles into rock'), q('Phải chờ đáy biển nhô lên thành núi.', 'It must wait for the sea floor to rise as hills.'), true],
              [q('Vì nước biển mặn làm phosphorus biến thành muối ăn', 'Salty sea water turns phosphorus into common table salt'), q('Muối ăn gồm những nguyên tố nào?', 'Which elements make table salt?')],
              [q('Vì phosphorus nhẹ quá nên nổi trên mặt nước mãi', 'Phosphorus is so light that it floats on the water for ever'), q('Chất tan trong nước có nổi thành lớp không?', 'Does a dissolved substance float in a layer?')]
            ],
            q('Phân lân làm từ quặng đá đào lên, mà mỏ thì có hạn. Bón vừa đủ là để dành cho đời sau.', 'Phosphate fertiliser is made from mined rock, and mines are limited. Using just enough saves some for later generations.'),
            { svg: figP3, alt: q('Chữ P, chữ C và một vòng tròn.', 'Letters P and C and a loop.') }),
          {
            id: 'b12sq-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một chiếc xe máy thải 660 kg khí carbonic mỗi năm. Một cây lớn hút chừng 22 kg mỗi năm. Cần bao nhiêu cây để hút hết phần của chiếc xe?', 'A motorbike gives off 660 kg of carbon dioxide a year. A grown tree takes in about 22 kg a year. How many trees does it take to absorb that?'),
            figure: { svg: figP4, alt: q('Xe máy và cái cây.', 'A motorbike and a tree.') },
            answer: 30, tolerance: 0, unit: q('cây', 'trees'),
            commonErrors: [
              { value: 638, feedback: q('Con đang trừ. Một cây lo được bao nhiêu phần?', 'You subtracted. How much does one tree handle?') },
              { value: 14520, feedback: q('Con đang nhân. Nhiều cây hơn thì mỗi cây lo ít đi hay nhiều lên?', 'You multiplied. Is one tree’s share that big?') }
            ],
            wrongFeedback: q('Hai cây hút được bao nhiêu, ba cây thì sao?', 'How much do two trees take in? Three?'),
            hint: q('660 chia cho 22.', '660 divided by 22.'),
            explain: q('660 : 22 = 30 (cây). Một chiếc xe cần cả vườn cây. Đi bộ, đi xe buýt bớt được ngay từ đầu.', '660 : 22 = 30 (trees). One motorbike needs a whole grove. Walking or taking the bus cuts it at the source.')
          },
          {
            id: 'b12sq-p5', type: 'order', kind: 'predict',
            prompt: q('Mưa cuốn nhiều phân bón từ ruộng xuống hồ. Xếp những gì xảy ra trong hồ.', 'Rain washes a lot of fertiliser from fields into a lake. Put in order what happens in it.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nước hồ thừa đạm và lân', 'The water has too much nitrogen and phosphorus') },
              { text: q('Tảo mọc dày, nước xanh lè', 'Algae grow thick and green') },
              { text: q('Tảo chết, vi khuẩn ăn xác, dùng hết oxygen', 'Algae die; bacteria eat them and use up oxygen') },
              { text: q('Cá ngạt, nổi trắng mặt hồ', 'Fish suffocate and float up') }
            ],
            wrongFeedback: q('Cá chết vì chính tảo hay vì thiếu thứ gì?', 'Do fish die from algae, or from lack of something?'),
            hint: q('Thừa phân, tảo, vi khuẩn, cá.', 'Fertiliser, algae, bacteria, fish.'),
            explain: q('Hiện tượng này gọi là phú dưỡng. Đừng tắm hay ăn cá ở hồ đang nổi váng xanh, vài loại tảo có độc.', 'This is called eutrophication. Do not swim in or eat fish from a lake with green scum; some algae are toxic.')
          },
          mc('b12sq-p6', 'compute',
            q('Năm qua mỗi mét vuông mái nhận 1 800 lít mưa. Mái nhà rộng 45 m², hứng được 80% lượng mưa ấy. Hứng được bao nhiêu lít?', 'Last year each square metre of roof got 1 800 litres of rain. The roof is 45 m² and 80% of that is caught. How many litres is that?'),
            [
              [q('64 800', '64 800'), q('1 800 × 45 = 81 000, lấy 80% là 64 800.', '1 800 × 45 = 81 000, and 80% of it is 64 800.'), true],
              [q('81 000', '81 000'), q('Đó là khi hứng được hết. Có hao không?', 'That is if every drop is caught. Is any lost?')],
              [q('16 200', '16 200'), q('Đó là phần hao hay phần hứng được?', 'Is that the part lost, or the part caught?')],
              [q('1 440', '1 440'), q('Đó là phần của một mét vuông. Mái có mấy mét vuông?', 'That is for one square metre. How many are there?')]
            ],
            q('Nước mưa hứng được dùng tưới cây, rửa sân rất tốt. Muốn uống thì bỏ trận mưa đầu, lọc rồi đun sôi, và không dùng mái có amiăng.', 'Rainwater is great for plants and washing the yard. To drink it, discard the first shower, filter and boil it, and never use an asbestos roof.'),
            { svg: figP6, alt: q('Mưa trên mái chảy vào bể.', 'Rain on a roof running into a tank.') })
        ]
      },
      apply: {
        intro: q('Bao phân trước cơn mưa, căn hầm sách, và một ngày rét.', 'Fertiliser before the rain, a cellar of books, and a freezing day.'),
        questions: [
          mc('b12sq-a1', 'real-world',
            q('Đài báo chiều mai mưa rất to. Bác hàng xóm định sáng mai rải hết ba bao phân đạm cho lúa “để mưa hoà giúp”. Con khuyên bác gì?', 'Heavy rain is forecast for tomorrow afternoon. Your neighbour plans to spread three bags of nitrogen in the morning “so rain will mix it in”. What do you advise?'),
            [
              [q('Chờ qua trận mưa, chia làm nhiều lần, bón vừa đủ', 'Wait till the rain passes, split it up, use just enough'), q('Mưa to cuốn phân xuống mương, lúa chẳng được bao nhiêu.', 'Heavy rain washes it to the ditch; the rice gets little.'), true],
              [q('Rải gấp đôi số bao để trừ phần sẽ bị nước cuốn đi', 'Spread twice as many bags to allow for what is lost'), q('Phần bị cuốn đi sẽ tới đâu?', 'Where does the lost part end up?')],
              [q('Đổ cả ba bao xuống mương cho nước tự chảy vào ruộng', 'Tip all three bags in the ditch to flow to the field'), q('Mương chảy vào ruộng hay chảy ra sông?', 'Does the ditch run to the field or the river?')],
              [q('Rải đúng lúc mưa to nhất cho phân tan được nhanh nhất', 'Spread it when the rain is heaviest so it melts fastest'), q('Tan nhanh rồi thì phân ở lại hay trôi đi?', 'Once dissolved, does it stay or wash off?')]
            ],
            q('Bón đúng lúc, đúng lượng vừa đỡ tiền vừa giữ sạch ao hồ và giếng.', 'The right amount at the right time saves money and keeps ponds and wells clean.'),
            { svg: figA1, alt: q('Bao phân đạm và mây mưa.', 'A bag of nitrogen and a rain cloud.') }),
          mc('b12sq-a2', 'connect',
            q('Thư viện có số sách vừa đủ, mượn rồi trả đều đặn. Bỗng có người mở căn hầm khoá kín từ xưa, dồn hết sách lên. Kệ tràn, sách chất đầy lối đi. Giống ý nào?', 'A library has just enough books, lent and returned steadily. Then someone opens a long-sealed cellar and brings up all its books. Shelves overflow. Which idea is this like?'),
            [
              [q('Bụi sa mạc bay qua đại dương', 'Desert dust crosses the ocean'), q('Bụi ấy có làm nơi nhận bị tràn không?', 'Does that dust flood the place it lands?')],
              [q('Mưa dồn bốn tháng, khô tám tháng', 'Four wet months, eight dry'), q('Chuyện này có theo mùa không?', 'Does this story follow the seasons?')],
              [q('Lá kim giúp cây đỡ mất nước', 'Needle-shaped leaves save water'), q('Ở đây thừa hay thiếu thứ gì?', 'Is something in excess here, or short?')],
              [q('Đốt than nhả carbon chôn đã lâu', 'Coal frees long-buried carbon'), q('Vòng đang quay đều bỗng nhận thêm quá nhiều.', 'A steady cycle suddenly gets far too much.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: sách thừa thì đem cất lại xuống hầm được ngay, còn carbon đã vào không khí rất khó thu về.', 'The picture breaks at one point: extra books can go back to the cellar at once, but carbon in the air is very hard to recapture.'),
            { svg: figA2, alt: q('Kệ sách và căn hầm sách.', 'A shelf and a cellar of books.') }),
          {
            id: 'b12sq-a3', type: 'open', kind: 'explain',
            prompt: q('Hôm nay rét đậm. Bạn con cười: “Lạnh thế này mà bảo Trái Đất đang nóng lên, toàn chuyện bịa.” Con trả lời sao?', 'It is freezing today. A friend laughs: “So cold, and they say Earth is warming. It is all made up.” What do you answer?'),
            figure: { svg: figA3, alt: q('Nhiệt kế lạnh và quả địa cầu.', 'A cold thermometer and a globe.') },
            points: [
              q('Thời tiết là chuyện một ngày, một nơi.', 'Weather is one day in one place.'),
              q('Khí hậu là trung bình nhiều năm, nhiều nơi.', 'Climate is the average of many years and places.'),
              q('Số đo cho thấy trung bình cả Trái Đất đang tăng.', 'Measurements show the whole Earth’s average is rising.')
            ],
            model: q('Con nói một ngày rét là thời tiết ở chỗ mình. Khí hậu là trung bình của cả Trái Đất qua mấy chục năm. Giống như một hôm ăn ít không có nghĩa là cả năm con gầy đi. Trạm đo khắp nơi cho thấy trung bình nóng hơn khoảng một độ so với hơn trăm năm trước, và vẫn có những ngày rét.', 'I would say one cold day is weather, here. Climate is the average of the whole Earth over decades. One small meal does not mean you grew thin that year. Stations everywhere show the average is about one degree warmer than over a century ago, and there are still cold days.'),
            explain: q('Một độ nghe ít, nhưng là trung bình của cả đại dương và đất liền, nên băng tan, nước biển dâng, nắng nóng gay gắt hơn.', 'One degree sounds small, but it is the average over all seas and lands, so ice melts, seas rise and heatwaves grow fiercer.')
          }
        ],
        mission: q('Ghi lại trong ba ngày: con đi đâu, bằng gì? Chuyến nào đi bộ hay đi chung xe được?', 'For three days note where you go and how. Which trips could be walked or shared?')
      },
      review: {
        cards: [
          { id: 'b12sq-r1', front: q('Sinh quyển là gì?', 'What is the biosphere?'), back: q('Toàn bộ nơi có sự sống trên Trái Đất.', 'Everywhere on Earth that has life.') },
          { id: 'b12sq-r2', front: q('Điều gì chia khu sinh học trên cạn?', 'What divides land biomes?'), back: q('Nhiệt độ và lượng mưa.', 'Temperature and rainfall.') },
          { id: 'b12sq-r3', front: q('Vì sao cây không dùng thẳng khí nitrogen?', 'Why can plants not use nitrogen gas?'), back: q('Phải có vi khuẩn, sét hay nhà máy đổi dạng trước.', 'Bacteria, lightning or factories must change it first.') },
          { id: 'b12sq-r4', front: q('Phú dưỡng là gì?', 'What is eutrophication?'), back: q('Nước thừa đạm, lân; tảo mọc dày rồi cá ngạt.', 'Too much nitrogen and phosphorus; algae bloom, fish choke.') },
          { id: 'b12sq-r5', front: q('Thời tiết khác khí hậu thế nào?', 'Weather or climate?'), back: q('Thời tiết là hôm nay, khí hậu là nhiều chục năm.', 'Weather is today, climate is many decades.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
