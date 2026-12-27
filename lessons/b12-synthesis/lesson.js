/* Lesson: b12-synthesis — Học thuyết tiến hoá tổng hợp hiện đại (Sinh học 12, Bài 21). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-synthesis/factor-lab'].model, D = M.draw;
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
  function isle(x, y, w) { return tri('M' + (x - w) + ',' + y + ' Q' + x + ',' + (y - 22) + ' ' + (x + w) + ',' + y + ' Z', '#fde68a') + path('M' + (x - w - 6) + ',' + (y + 6) + ' H' + (x + w + 6), '#38bdf8', 5); }
  function tick(x, y) { return path('M' + (x - 12) + ',' + y + ' L' + (x - 2) + ',' + (y + 10) + ' L' + (x + 14) + ',' + (y - 10), GN, 7); }
  function no(x, y) { return path('M' + (x - 10) + ',' + (y - 10) + ' L' + (x + 10) + ',' + (y + 10) + ' M' + (x + 10) + ',' + (y - 10) + ' L' + (x - 10) + ',' + (y + 10), RD, 6); }
  function bush(x, y) { return path('M' + x + ',' + (y + 8) + ' V' + (y + 28), '#92400e', 6) + dot(x, y, 15, '#22c55e'); }
  function cat(x, y, k) { return dog(x, y, k, '#fcd34d') + [[-16, -2], [-8, 5], [0, -2], [8, 5], [-18, 7]].map(function (p) { return '<circle cx="' + (x + p[0] * k) + '" cy="' + (y + p[1] * k) + '" r="' + 2.6 * k + '" fill="' + INK + '"/>'; }).join(''); }
  function bag(x, l) { return tile(x - 34, 28, 68, 68, '#fff') + l.map(function (k, i) { return dot(x - 19 + (i % 3) * 19, 43 + Math.floor(i / 3) * 19, 7, k ? OR : BL); }).join(''); }
  function rice(x, k, c) { return path('M' + x + ',104 V' + (104 - 66 * k) + ' M' + x + ',' + (104 - 34 * k) + ' L' + (x - 11 * k) + ',' + (104 - 58 * k) + ' M' + x + ',' + (104 - 34 * k) + ' L' + (x + 11 * k) + ',' + (104 - 58 * k), c, 5); }

  var figHook = card(cat(76, 52, 1) + tile(100, 80, 18, 18, '#fcd34d') + go(128, 72, 156, 62, INK) + cat(196, 52, 1) + sep(248) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figRaw = card(bag(76, [0, 0, 0, 0, 0, 0, 0, 0, 0]) + path('M134,34 L122,58 H138 L126,84', ORANGE, 6) + go(150, 62, 178, 62, INK) + bag(220, [0, 0, 0, 0, 1, 0, 0, 0, 0]) + sep(270) + dot(294, 46, 8, BL) + dot(314, 46, 8, OR) + dot(294, 78, 8, OR) + dot(314, 78, 8, OR) + go(330, 62, 350, 62, INK), 126);
  var figFlow = card(bag(80, [0, 0, 0, 0, 1, 0, 0, 0, 0]) + go(124, 48, 176, 48, OR) + go(176, 78, 124, 78, BL) + bag(220, [1, 1, 1, 0, 1, 1, 1, 1, 1]) + sep(272) + bird(306, 62, 0.8, OR, 8), 126);
  var figDrift = card(bag(76, [0, 1, 0, 0, 0, 0, 1, 0, 0]) + go(120, 62, 146, 62, INK) + tile(154, 48, 60, 28, '#fff') + dot(170, 62, 7, OR) + dot(198, 62, 7, OR) + go(222, 62, 248, 62, INK) + bag(296, [1, 1, 1, 1, 1, 1, 1, 1, 1]), 126);

  /* learning part 2 */
  var figSpecies = card(bird(60, 40, 0.75, BL, 5) + bird(60, 92, 0.75, BL, 5) + go(98, 62, 122, 62, INK) + bird(154, 62, 0.65, BL, 5) + tick(202, 62) + sep(224) + bird(252, 40, 0.7, BL, 5) + bird(252, 92, 0.7, OR, 12) + no(324, 62), 126);
  var figWalls = card(dot(56, 62, 12, BL) + dot(88, 62, 12, OR) + path('M72,24 V100', RD, 6) + sep(112) + path('M130,62 H168', INK, 5) + dot(186, 62, 13, VI) + path('M150,24 V100', RD, 6) + sep(210) + dot(240, 62, 13, VI) + go(260, 62, 306, 62, INK) + dots([[326, 44], [326, 80]], VI) + path('M280,24 V100', RD, 6), 126);
  var figDouble = card(path('M44,40 V84 M58,40 V84', BL, 8) + path('M88,40 V84 M102,40 V84', OR, 8) + go(120, 62, 146, 62, INK) + path('M164,40 V84', BL, 8) + path('M178,40 V84', OR, 8) + go(196, 62, 222, 62, INK) + path('M240,40 V84 M254,40 V84', BL, 8) + path('M272,40 V84 M286,40 V84', OR, 8) + tick(330, 62), 126);

  /* where you meet it */
  var figFlu = card(germ(66, 62, 14) + go(98, 62, 128, 62, INK) + '<circle cx="162" cy="62" r="22" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + path('M162,40 V28 M162,84 V96 M140,62 H128 M184,62 H196', '#e11d48', 6) + sep(218) + '<rect x="244" y="50" width="62" height="22" rx="5" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + path('M306,61 H342 M244,61 H232 M232,48 V74', INK, 4), 126);
  var figLadder = card('<path d="M40,30 H92 V104 H40 Z" fill="#7dd3fc"/><rect x="92" y="22" width="20" height="82" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + path('M112,100 H164', '#38bdf8', 9) + minnow(66, 56, 0.8, OR) + minnow(140, 78, 0.8, OR) + sep(186) + path('M206,40 H238 V56 H262 V72 H286 V88 H318 V102', INK, 5) + minnow(266, 36, 0.7, OR) + minnow(318, 66, 0.7, OR), 126);

  /* questions */
  var figC1 = card(bird(54, 38, 0.7, BL, 5) + bird(108, 38, 0.7, BL, 5) + bird(54, 88, 0.7, BL, 5) + bird(108, 88, 0.7, GN, 5) + sep(148) + path('M206,24 L186,62 H206 L190,100', ORANGE, 8) + sep(240) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(minnow(66, 42, 1.1, RD) + minnow(130, 42, 1.1, BL) + minnow(66, 82, 1.1, '#cbd5e1') + minnow(130, 82, 1.1, '#cbd5e1') + sep(168) + tile(186, 32, 60, 60, '#a8a29e') + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(dot(72, 62, 26, '#fff') + dot(62, 52, 4, INK) + dot(82, 72, 4, INK) + dot(82, 52, 4, INK) + dot(62, 72, 4, INK) + go(108, 62, 136, 62, INK) + bird(170, 62, 0.9, OR, 9) + sep(218) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(isle(64, 76, 26) + bird(64, 40, 0.6, BL, 5) + path('M96,82 H150', '#64748b', 10) + isle(184, 76, 26) + bird(184, 40, 0.6, OR, 9) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(dog(62, 56, 0.85, '#a8a29e') + go(144, 62, 112, 62, GN) + dog(184, 40, 0.65, OR) + dog(184, 92, 0.65, OR) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(bag(76, [0, 0, 0, 0, 0, 0, 0, 0, 1]) + go(122, 62, 148, 62, INK) + tile(160, 40, 48, 44, '#fff') + dot(174, 54, 6, BL) + dot(194, 54, 6, OR) + dot(174, 72, 6, BL) + dot(194, 72, 6, BL) + sep(232) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(leaf(78, 62) + path('M124,50 L148,74 M148,50 L124,74', INK, 5) + '<path d="M170,44 H206 Q204,84 188,104 Q172,84 170,44 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + path('M188,44 V24 M188,44 L174,28 M188,44 L202,28', GN, 5) + sep(234) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(rice(54, 0.8, '#ca8a04') + rice(80, 0.8, '#ca8a04') + go(98, 40, 134, 40, ORANGE) + rice(154, 1.1, RD) + rice(180, 1.1, RD) + sep(208) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(kid(50, 32, 0.7) + kid(82, 32, 0.7) + kid(114, 32, 0.7) + kid(146, 32, 0.7) + go(168, 58, 194, 58, INK) + tile(204, 42, 34, 40, '#fde68a') + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(man(64) + sep(98) + '<rect x="122" y="48" width="56" height="26" rx="13" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + path('M150,48 V74', INK, 3) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(bag(76, [0, 1, 0, 0, 0, 0, 1, 0, 0]) + go(120, 62, 144, 62, INK) + tile(150, 48, 50, 28, '#fff') + dot(164, 62, 7, OR) + dot(186, 62, 7, OR) + sep(222) + bird(252, 40, 0.7, BL, 5) + bird(252, 92, 0.7, OR, 12) + no(324, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-synthesis',
    version: 1,
    minutes: 45,
    summary: q('Tiến hoá nhỏ là vốn gene của quần thể đổi dần, do đột biến, dòng gene, may rủi và chọn lọc. Khi hai nhóm không còn con cháu chung thì có loài mới.', 'Small-scale evolution is a slow change in a gene pool, by mutation, gene flow, chance and selection. When two groups share no descendants, there is a new species.'),
    terms: [q('tiến hoá nhỏ', 'microevolution'), q('dòng gene', 'gene flow'), q('phiêu bạt di truyền', 'genetic drift'), q('cách li sinh sản', 'reproductive isolation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sinh học thú vị', verified: '2026-12-27', title: q('Sinh học 12, Bài 21: Thuyết tiến hoá tổng hợp hiện đại', 'Grade 12 biology: the modern synthesis (Vietnamese)'), url: 'https://www.youtube.com/watch?v=MOsE4oFmRZ8' },
      { kind: 'video', lang: 'en', source: 'Amoeba Sisters', verified: '2026-12-27', title: q('Phiêu bạt di truyền (tiếng Anh)', 'Genetic Drift'), url: 'https://www.youtube.com/watch?v=W0TM4LQmoZY' }
    ],
    steps: {
      hook: {
        scenario: q('Ghép da của người này sang người lạ thì cơ thể chống lại, miếng da hỏng. Các nhà khoa học thử với báo săn không cùng họ: miếng da sống tốt nhiều tuần.', 'Graft skin from one person to a stranger and the body attacks it. Scientists tried unrelated cheetahs: the skin stayed healthy for weeks.'),
        prompt: q('Sao báo săn nhận da của con lạ?', 'Why do cheetahs accept a stranger’s skin?'),
        figure: { svg: figHook, alt: q('Miếng da chuyển giữa hai con báo.', 'A piece of skin passed between two cheetahs.') },
        options: [
          { text: q('Vì báo săn không có hệ miễn dịch', 'Cheetahs have no immune system') },
          { text: q('Vì gene của chúng gần như y hệt nhau', 'Their genes are nearly identical') },
          { text: q('Vì da báo săn dày hơn da người', 'Their skin is thicker than ours') }
        ],
        answer: 2,
        reveal: q('Khoảng mười nghìn năm trước, báo săn suýt tuyệt chủng, chỉ còn rất ít con. Cả loài ngày nay là con cháu số ít ấy nên gene gần như giống nhau, cơ thể không nhận ra da lạ. Giống nhau quá cũng nguy: một bệnh mới có thể hại cả loài.', 'About ten thousand years ago cheetahs nearly died out. All today descend from those few, so their genes are almost alike and the body does not notice the strange skin. Being so alike is risky: one new disease could hit them all.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-synthesis/factor-lab',
        tasks: [
          { id: 'b12sy-t1', auto: true, text: q('Mở Cái gì làm đổi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What shifts it. Get 4 cases right on the first guess.') },
          { id: 'b12sy-t2', auto: true, text: q('Mở Chặn ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where blocked. Get 4 cases right on the first guess.') },
          { id: 'b12sy-t3', auto: false, text: q('Bỏ 20 viên bi hai màu, mỗi màu 10, vào túi. Bốc 4 viên, ghi lại, bỏ vào, làm 5 lần. Rồi bốc 12 viên, cũng 5 lần. Lần nào lệch nhiều hơn? Đánh dấu.', 'Put 20 marbles, 10 of each colour, in a bag. Draw 4, note, put back, 5 times. Then draw 12, also 5 times. Which strays more? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cái gì làm vốn gene đổi', 'What shifts a gene pool'), items: [
              { svg: figRaw, alt: q('Đột biến thêm một viên cam, rồi các cặp xáo lại.', 'A mutation adds one orange, then pairs are shuffled.'), text: q('**Đột biến** tạo ra allele mới, **giao phối** xáo chúng thành nhiều kiểu. Đó là nguyên liệu của tiến hoá.', '**Mutation** makes new alleles and **mating** shuffles them. That is the raw material of evolution.') },
              { svg: figFlow, alt: q('Gene đi qua lại giữa hai nhóm.', 'Genes going both ways between two groups.'), text: q('**Dòng gene**: con vật hay phấn hoa **đi, đến** mang allele từ nhóm này sang nhóm khác.', '**Gene flow**: animals or pollen **coming and going** carry alleles between groups.') },
              { svg: figDrift, alt: q('Còn hai viên cam, cả nhóm sau toàn cam.', 'Two orange left; the later group is all orange.'), text: q('**Phiêu bạt di truyền**: nhóm càng **nhỏ**, tỉ lệ allele càng dễ đổi chỉ vì **may rủi**.', '**Genetic drift**: the **smaller** the group, the more allele shares shift by **chance** alone.') }
          ] },
          { type: 'check', question: mc('b12sy-c1', 'explain',
            q('Đảo có tám con chim, chỉ một con lông xanh lá. Bão làm chết bốn con bất kì, có cả con ấy. Vậy lông xanh lá có kém không?', 'An island has eight birds, just one with green feathers. A storm kills any four, that one included. So were green feathers worse?'),
            [
              [q('Kém, vì cái gì mất đi thì chắc chắn là cái xấu', 'Worse, since whatever is lost must surely be bad'), q('Cơn bão có nhìn màu lông không?', 'Does a storm look at feathers?')],
              [q('Chưa chắc, nhóm quá nhỏ nên một trận xui cũng đủ mất', 'Not surely; in so small a group one bad day is enough'), q('Tám trăm con thì khó mất hết như vậy.', 'With eight hundred birds it would hardly vanish.'), true],
              [q('Kém, vì lông xanh lá làm bão chú ý và kéo tới', 'Worse, as green feathers drew the storm to them'), q('Bão tới vì khí áp hay vì chim?', 'Do storms come for air pressure or for birds?')],
              [q('Tốt hơn, nên những con còn lại sẽ tự đổi sang xanh', 'Better, so the birds left will turn green themselves'), q('Chim có tự đổi gene của mình được không?', 'Can a bird change its own genes?')]
            ],
            q('Vì vậy loài nào còn quá ít thì nguy hiểm kép: vừa dễ chết hết, vừa mất gene tốt chỉ vì xui.', 'So a species with few left is in double danger: it may die out, and it loses good genes by bad luck.'),
            { svg: figC1, alt: q('Tám con chim và cơn bão.', 'Birds and a storm.') }) },
          { type: 'chain', title: q('Khi nào có loài mới', 'When is there a new species'), items: [
              { svg: figSpecies, alt: q('Cùng loài có con cháu; khác loài thì không.', 'One species has young; two species do not.'), text: q('**Cùng loài**: ngoài tự nhiên giao phối được và con của chúng **sinh sản được**.', '**One species**: in nature they mate and their young **can breed**.') },
              { svg: figWalls, alt: q('Ba bức tường ở ba bước.', 'Three walls at three steps.'), text: q('**Cách li sinh sản** chặn **trước** khi có hợp tử, hoặc **sau** đó, ở con lai.', '**Reproductive isolation** blocks **before** a zygote forms, or **after**, in the hybrid.') },
              { svg: figDouble, alt: q('Hai loài lai nhau, bộ gene nhân đôi, có hạt.', 'Two species cross, the set doubles, seed forms.'), text: q('Ở thực vật, **lai xa** rồi **nhân đôi** bộ nhiễm sắc thể có thể ra loài mới chỉ trong **vài đời**.', 'In plants, a **wide cross** plus **doubled** chromosomes can make a species in **a few generations**.') }
          ] },
          { type: 'check', question: mc('b12sy-c2', 'predict',
            q('Hai loài cá họ gần chung hồ. Cá cái loài này chỉ chọn đực đỏ, loài kia chỉ chọn đực xanh. Nay nước đục, không rõ màu. Chuyện gì xảy ra?', 'Two closely related fish share a lake. Females of one choose red males, the other blue. Now the water is muddy and hides colours. What happens?'),
            [
              [q('Mỗi loài càng tách xa loài kia', 'Each species moves further apart'), q('Không thấy màu thì cá cái dựa vào đâu để phân biệt?', 'Without colour, how would females tell them apart?')],
              [q('Cá đực đỏ sẽ tự phát sáng lên', 'Red males will begin to glow'), q('Có đột biến nào xảy ra đúng lúc cần không?', 'Do mutations turn up when needed?')],
              [q('Cá lai nhiều lên, hai loài lẫn vào nhau', 'More hybrids; the two species blend'), q('Bức tường giữa hai loài chỉ là màu sắc.', 'The wall between them was just colour.'), true],
              [q('Cá cái không bao giờ đẻ trứng nữa', 'Females never lay eggs again'), q('Cá cái có còn gặp cá đực không?', 'Do females still meet males?')]
            ],
            q('Chuyện này đang xảy ra thật ở hồ Victoria, châu Phi. Nước bẩn có thể làm mất loài mà không cần con nào chết.', 'This is truly happening in Lake Victoria, Africa. Dirty water can erase species without killing a single fish.'),
            { svg: figC2, alt: q('Cá đỏ, cá xanh và nước đục.', 'Red fish, blue fish and muddy water.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figFlu, alt: q('Virus đổi mặt, tế bào miễn dịch, ống tiêm.', 'A changed virus, an immune cell, a syringe.'), text: q('Virus **cúm** đột biến và đổi mặt hoài nên vaccine cúm phải **làm lại mỗi năm**.', 'The **flu** virus keeps mutating and changing its face, so its vaccine is **remade each year**.') },
              { svg: figLadder, alt: q('Đập chặn cá, bậc thang cho cá qua.', 'A dam blocks fish; steps let them by.'), text: q('**Đập nước** chia đôi đàn cá. **Bậc thang cá** cho chúng qua lại để hai bên còn chung gene.', 'A **dam** splits fish groups. A **fish ladder** lets them pass, so both sides keep sharing genes.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Khái niệm loài này không dùng được cho mọi sinh vật. Vi khuẩn không giao phối, hoá thạch thì không thử được.', 'This idea of a species does not suit everything. Bacteria do not mate, and fossils cannot be tested.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hai viên bi còn lại; bức tường giữa hai loài.', 'Two marbles left; a wall between species.') },
        keyPoints: [
          { svg: figDrift, alt: q('May rủi.', 'Chance.'), text: q('Nhóm càng nhỏ, may rủi càng mạnh.', 'The smaller the group, the stronger the chance.') },
          { svg: figFlow, alt: q('Đi và đến.', 'Come and go.'), text: q('Dòng gene làm hai nhóm giống nhau hơn.', 'Gene flow makes two groups more alike.') },
          { svg: figWalls, alt: q('Bức tường.', 'A wall.'), text: q('Cách li sinh sản làm nên loài mới.', 'Reproductive isolation makes a new species.') }
        ],
        links: [
          { lesson: 'b12-darwin', note: q('Darwin nói về chọn lọc. Bài này thêm đột biến, dòng gene và may rủi.', 'Darwin spoke of selection. This adds mutation, gene flow and chance.') },
          { lesson: 'b12-population', note: q('Tiến hoá nhỏ chính là tần số allele thay đổi.', 'Small-scale evolution is a change in allele frequency.') },
          { lesson: 'b12-chromosome-mutation', note: q('Nhân đôi bộ nhiễm sắc thể đã học ở đó.', 'Doubled chromosome sets come from there.') }
        ]
      },
      practice: {
        questions: [
          mc('b12sy-p1', 'find-error',
            q('Một bạn viết: “Phiêu bạt di truyền luôn giữ lại những nét có lợi.” Bạn nhầm ở đâu?', 'A classmate writes: “Genetic drift always keeps the helpful traits.” Where is the slip?'),
            [
              [q('Nét có lợi thì không bao giờ di truyền', 'Helpful traits are never inherited'), q('Vậy chọn lọc tự nhiên giữ lại cái gì?', 'Then what does natural selection keep?')],
              [q('Nó chỉ xảy ra khi đàn rất đông', 'It happens just in huge groups'), q('Tung hai đồng xu hay hai nghìn đồng dễ lệch hơn?', 'Which strays more: two coins or two thousand?')],
              [q('Nó tạo ra nét mới theo ý con vật', 'It makes new traits as animals wish'), q('Allele mới sinh ra từ đâu?', 'Where do new alleles come from?')],
              [q('May rủi có thể xoá cả nét tốt', 'Chance can wipe out good traits too'), q('Giữ nét có lợi là việc của chọn lọc.', 'Keeping helpful traits is selection’s work.'), true]
            ],
            q('Trong đàn rất đông, may rủi bù trừ nhau nên chọn lọc mạnh hơn. Trong đàn rất nhỏ thì ngược lại.', 'In a huge group luck evens out and selection wins. In a tiny one it is the other way round.'),
            { svg: figP1, alt: q('Xúc xắc và con chim.', 'A die and a bird.') }),
          mc('b12sy-p2', 'what-if',
            q('Đảo và đất liền có hai đàn chim cùng loài, khác nhau khá nhiều. Người ta xây cây cầu dài có hàng cây, chim qua lại kết đôi tự do. Lâu dần thì sao?', 'An island and the mainland hold two flocks of one species, quite unlike. A long bridge lined with trees is built and birds cross and pair freely. In time?'),
            [
              [q('Hai đàn thành hai loài nhanh hơn', 'They split into two species faster'), q('Kết đôi chung làm khác nhau thêm hay bớt đi?', 'Does pairing together add differences or reduce them?')],
              [q('Đàn trên đảo sẽ hết đột biến', 'The island flock stops mutating'), q('Cây cầu có ngăn được DNA chép sai không?', 'Can a bridge stop copying slips in DNA?')],
              [q('Hai đàn ngày càng giống nhau', 'The two flocks grow more alike'), q('Allele trộn qua lại như đổ hai cốc nước vào nhau.', 'Alleles mix like two cups poured together.'), true],
              [q('Không có gì đổi, vì cùng một loài', 'Nothing changes; one species already'), q('Cùng loài thì hai vốn gene có giống hệt nhau chưa?', 'Does one species mean one identical gene pool?')]
            ],
            q('Vì vậy muốn thành hai loài thì dòng gene qua lại phải bị chặn, hoặc phải rất yếu.', 'So to become two species, the flow of genes must be blocked or very weak.'),
            { svg: figP2, alt: q('Cầu nối đảo với đất liền.', 'A bridge joining an island and the mainland.') }),
          mc('b12sy-p3', 'explain',
            q('Báo Florida từng chỉ còn vài chục con, nhiều con đuôi gập, tim yếu. Người ta thả vào tám con cái từ bang khác. Vài đời sau đàn khoẻ và đông hẳn. Vì sao?', 'Florida panthers were once down to a few dozen, many with kinked tails and weak hearts. Eight females from another state were released. In a few generations the group was healthy and larger. Why?'),
            [
              [q('Vì tám con ấy dạy cho cả đàn cách săn mồi giỏi hơn nhiều', 'The eight taught the whole group to hunt far better'), q('Săn giỏi có chữa được tim yếu bẩm sinh không?', 'Does better hunting mend a heart weak from birth?')],
              [q('Vì allele mới từ ngoài vào che bớt các allele lặn có hại', 'New alleles from outside covered the harmful recessives'), q('Đây là dòng gene do con người giúp.', 'This is gene flow with human help.'), true],
              [q('Vì có thêm tám con thì khu rừng cũng rộng ra thêm', 'With eight more animals the forest grew wider as well'), q('Rừng có rộng ra khi thêm báo không?', 'Does a forest grow when panthers are added?')],
              [q('Vì gene của đàn cũ thấy có khách nên tự sửa lại cho tốt', 'The old genes noticed guests and mended themselves'), q('Gene có biết nhìn không?', 'Can genes see?')]
            ],
            q('Người ta chọn báo Texas vì ngày xưa hai đàn vốn nối liền nhau, trước khi rừng bị chia cắt.', 'Texas animals were chosen because the two groups were once joined, before the forests were cut up.'),
            { svg: figP3, alt: q('Hai con mới nhập vào đàn cũ.', 'Two newcomers join the old group.') }),
          {
            id: 'b12sy-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đàn thằn lằn có 200 con, 10 con đuôi xanh. Lũ cuốn đi, chỉ còn 8 con, trong đó có 2 con đuôi xanh. Bây giờ đuôi xanh chiếm bao nhiêu phần trăm?', 'A group has 200 lizards, 10 with blue tails. After a flood just 8 are left, 2 of them blue-tailed. What per cent have blue tails now?'),
            figure: { svg: figP4, alt: q('Túi đầy và túi còn ít.', 'A full bag and a nearly empty one.') },
            answer: 25, tolerance: 0, unit: q('%', '%'),
            commonErrors: [
              { value: 5, feedback: q('Đó là tỉ lệ trước lũ.', 'That was the share before the flood.') },
              { value: 20, feedback: q('Con đang chia 2 cho 10. Bây giờ còn mấy con?', 'You divided 2 by 10. How many are left now?') }
            ],
            wrongFeedback: q('Chỉ tính những con còn lại sau lũ.', 'Count just those left after the flood.'),
            hint: q('Lấy số đuôi xanh còn lại chia cho cả nhóm còn lại.', 'Divide the blue tails left by all those left.'),
            explain: q('2 : 8 = 25%. Trước lũ là 10 : 200 = 5%. Tăng gấp 5 lần mà đuôi xanh chẳng có lợi gì.', '2 : 8 = 25%. Before it was 10 : 200 = 5%. It rose 5 times though blue tails gave no advantage.')
          },
          {
            id: 'b12sy-p5', type: 'order', kind: 'predict',
            prompt: q('Một loài chim thành hai loài vì bị biển ngăn đôi. Xếp các bước.', 'One bird species becomes two because the sea divides it. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nước biển dâng, chia đôi đàn chim', 'The sea rises and splits the flock') },
              { text: q('Mỗi bên có đột biến riêng xuất hiện', 'Each side gets its own new mutations') },
              { text: q('Chọn lọc, may rủi làm hai bên khác hẳn', 'Selection and chance make them quite unlike') },
              { text: q('Gặp lại nhau, không còn con cháu chung', 'They meet again and share no descendants') }
            ],
            wrongFeedback: q('Điều gì làm gene hai bên thôi trộn vào nhau?', 'What stopped the genes from mixing?'),
            hint: q('Chia, đột biến, khác hẳn, cách li.', 'Split, mutate, differ, isolated.'),
            explain: q('Bước cuối gọi là cách li sinh sản. Chỉ khác màu lông thôi thì chưa đủ để thành loài mới.', 'The last step is reproductive isolation. Just a different colour is not enough for a new species.')
          },
          mc('b12sy-p6', 'compute',
            q('Cải bắp có 18 nhiễm sắc thể, cải củ cũng 18. Con lai nhận một nửa của mỗi bên, rồi cả bộ nhân đôi. Cây mới có bao nhiêu nhiễm sắc thể?', 'Cabbage has 18 chromosomes; radish has 18 too. The hybrid gets half from each, then the whole set doubles. How many chromosomes has the new plant?'),
            [
              [q('36', '36'), q('Con lai: 9 + 9 = 18, nhân đôi: 18 × 2 = 36.', 'Hybrid: 9 + 9 = 18, doubled: 18 × 2 = 36.'), true],
              [q('18', '18'), q('Con đã làm bước nhân đôi chưa?', 'Did you do the doubling?')],
              [q('72', '72'), q('Giao tử mang cả bộ hay một nửa?', 'Does a gamete carry the full set or half?')],
              [q('27', '27'), q('Mỗi bên góp bao nhiêu chiếc?', 'How many does each side give?')]
            ],
            q('Nhờ nhân đôi, chiếc nào cũng có bạn để bắt cặp nên cây có hạt. Nhà khoa học Karpechenko làm được cây này vào những năm 1920, nhưng nó có rễ của cải bắp và lá của cải củ.', 'After doubling every chromosome has a partner, so the plant sets seed. Karpechenko made it in the 1920s, but it had cabbage roots and radish leaves.'),
            { svg: figP6, alt: q('Cải bắp lai với cải củ.', 'Cabbage crossed with radish.') })
        ]
      },
      apply: {
        intro: q('Lúa cỏ nhờn thuốc, lá thăm của lớp, và chuyện loài người còn tiến hoá không.', 'Stubborn weedy rice, a class draw, and whether humans still evolve.'),
        questions: [
          mc('b12sy-a1', 'real-world',
            q('Ruộng trồng giống lúa chịu được thuốc diệt cỏ. Vài vụ sau, lúa cỏ (lúa dại mọc lẫn) phun thuốc cũng không chết. Con khuyên gì?', 'A field grows rice that can stand a weedkiller. After a few seasons the weedy rice growing among it no longer dies either. What do you advise?'),
            [
              [q('Nhổ lúa cỏ trước khi trổ bông và luân phiên giống, thuốc', 'Pull weedy rice before it flowers; rotate varieties and sprays'), q('Phấn đã mang gene chịu thuốc sang lúa cỏ.', 'Pollen carried the resistance gene across.'), true],
              [q('Phun thuốc ấy gấp ba lần, thế nào lúa cỏ cũng phải chết', 'Spray three times as much; the weeds are bound to die'), q('Gene chịu thuốc có mất đi khi phun nhiều không?', 'Does more spray remove the gene?')],
              [q('Để lúa cỏ mọc tự do, lâu ngày nó sẽ tự hoá lúa thường', 'Let the weedy rice grow; in time it will turn into crop rice'), q('Có gì đang chọn nó thành lúa trồng không?', 'Is anything selecting it to become a crop?')],
              [q('Trồng tiếp đúng giống ấy mãi, vì giống đã quen với ruộng', 'Keep planting that same variety, as it knows the field'), q('Trồng mãi thì phấn còn sang nữa không?', 'Will its pollen keep crossing over?')]
            ],
            q('Lúa cỏ và lúa trồng cùng một loài nên lai được với nhau. Người lớn phun thuốc phải theo hướng dẫn trên nhãn và mang đồ bảo hộ.', 'Weedy and crop rice are one species, so they cross. Adults who spray must follow the label and wear protection.'),
            { svg: figA1, alt: q('Phấn bay từ lúa trồng sang lúa cỏ.', 'Pollen going from crop rice to weedy rice.') }),
          mc('b12sy-a2', 'connect',
            q('Lớp bốn mươi bạn, một nửa hát hay. Cô bốc thăm ba bạn đi thi hát, trúng cả ba bạn hát dở. Giống ý nào trong bài?', 'A class of forty has twenty good singers. The teacher draws three names for a contest and gets three poor singers. Which idea here is like that?'),
            [
              [q('Hai loài lệch mùa sinh sản', 'Two species breed in different seasons'), q('Ở đây có hai nhóm không gặp nhau không?', 'Are there two groups that never meet?')],
              [q('Phấn bay sang ruộng bên cạnh', 'Pollen drifts to the next field'), q('Có ai từ lớp khác chuyển tới không?', 'Did anyone come from another class?')],
              [q('Bộ gene nhân đôi thành loài mới', 'A doubled set makes a new species'), q('Có gì được nhân đôi ở đây?', 'Is anything doubled here?')],
              [q('Nhóm quá ít thì may rủi lấn át', 'With so few, chance takes over'), q('Bốc ba mươi bạn thì khó lệch như vậy.', 'Drawing thirty would hardly go so wrong.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: mai cô bốc lại được, còn allele đã mất thì chỉ có đột biến hay con từ nơi khác mới đem về.', 'The picture breaks at one point: the teacher can draw again, but a lost allele returns just by mutation or newcomers.'),
            { svg: figA2, alt: q('Bốn bạn và lá thăm.', 'Pupils and a drawn ticket.') }),
          {
            id: 'b12sy-a3', type: 'open', kind: 'explain',
            prompt: q('Có người nói: “Bây giờ có thuốc, có bệnh viện, nên loài người ngừng tiến hoá rồi.” Con nghĩ sao?', 'Someone says: “With medicine and hospitals, humans have stopped evolving.” What do you think?'),
            figure: { svg: figA3, alt: q('Một người và viên thuốc.', 'A person and a pill.') },
            points: [
              q('Đột biến mới vẫn xuất hiện ở mỗi em bé.', 'Each baby still carries new mutations.'),
              q('Người di cư, kết hôn xa, gene trộn nhiều hơn.', 'People move and marry far away; genes mix more.'),
              q('Chọn lọc đổi kiểu, chứ không mất hẳn.', 'Selection has changed its form, not vanished.')
            ],
            model: q('Mình nghĩ chưa ngừng đâu. Em bé nào sinh ra cũng có vài chục chỗ đột biến mới. Người ta đi lại, lấy nhau từ nơi xa nên gene trộn nhiều hơn xưa. Thuốc làm nhiều người sống được, vậy là chọn lọc đổi kiểu, chứ tỉ lệ các allele vẫn thay đổi. Chỉ là chậm quá, một đời người không thấy.', 'I do not think so. Each baby is born with a few dozen new mutations. People travel and marry far away, so genes mix more than before. Medicine keeps many alive, so selection takes another form, yet allele shares still change. It is just too slow to see in one lifetime.'),
            explain: q('Ví dụ có thật: nhiều người lớn ở châu Âu, châu Phi uống sữa tươi không đau bụng, nhờ những đột biến mới lan ra trong vài nghìn năm gần đây.', 'A true example: many adults in Europe and Africa can drink milk without tummy ache, thanks to mutations that spread in the last few thousand years.')
          }
        ],
        mission: q('Hỏi ông bà hai bên quê ở đâu, cách nhau bao xa. Vẽ lên bản đồ. Gene từ mấy nơi đã gặp nhau trong con?', 'Ask where your grandparents came from and how far apart. Draw it on a map. Genes from how many places met in you?')
      },
      review: {
        cards: [
          { id: 'b12sy-r1', front: q('Tiến hoá nhỏ là gì?', 'What is microevolution?'), back: q('Vốn gene của quần thể đổi dần.', 'A slow change in a population’s gene pool.') },
          { id: 'b12sy-r2', front: q('Phiêu bạt di truyền là gì?', 'What is genetic drift?'), back: q('Tỉ lệ allele đổi vì may rủi, mạnh khi nhóm nhỏ.', 'Allele shares shift by chance, strongly in small groups.') },
          { id: 'b12sy-r3', front: q('Dòng gene làm gì?', 'What does gene flow do?'), back: q('Mang allele giữa các nhóm, làm chúng giống nhau.', 'Carries alleles between groups, making them alike.') },
          { id: 'b12sy-r4', front: q('Thế nào là cùng một loài?', 'What makes one species?'), back: q('Giao phối được và con sinh sản được.', 'They mate and their young can breed.') },
          { id: 'b12sy-r5', front: q('Loài mới nhanh nhất ở cây nhờ gì?', 'What gives plants new species fast?'), back: q('Lai xa rồi nhân đôi bộ nhiễm sắc thể.', 'A wide cross, then doubled chromosomes.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
