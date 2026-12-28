/* Lesson: b12-biocontrol — Kiểm soát sinh học (Chuyên đề Sinh học 12). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-biocontrol/field-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function bug(x, y, k, c) { return path('M' + (x - 9 * k) + ',' + (y - 8 * k) + ' L' + (x + 9 * k) + ',' + (y + 8 * k) + ' M' + (x + 9 * k) + ',' + (y - 8 * k) + ' L' + (x - 9 * k) + ',' + (y + 8 * k), INK, 2.5) + '<ellipse cx="' + x + '" cy="' + y + '" rx="' + 7 * k + '" ry="' + 5 * k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function lady(x, y) { return '<path d="M' + (x - 22) + ',' + (y + 16) + ' Q' + (x - 22) + ',' + (y - 18) + ' ' + x + ',' + (y - 18) + ' Q' + (x + 22) + ',' + (y - 18) + ' ' + (x + 22) + ',' + (y + 16) + ' Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + x + ',' + (y - 18) + ' V' + (y + 16), INK, 3) + '<circle cx="' + (x - 10) + '" cy="' + y + '" r="4" fill="' + INK + '"/><circle cx="' + (x + 10) + '" cy="' + y + '" r="4" fill="' + INK + '"/><circle cx="' + (x + 26) + '" cy="' + (y + 9) + '" r="7" fill="' + INK + '"/>'; }
  function grub(x, y, c) { var s = '', i; for (i = 0; i < 4; i++) s += ball(x + i * 12, y - (i % 2) * 4, 9, c); return s + '<circle cx="' + (x + 39) + '" cy="' + (y - 6) + '" r="2.5" fill="' + INK + '"/>'; }
  function wasp(x, y) { return '<ellipse cx="' + x + '" cy="' + (y - 14) + '" rx="8" ry="13" fill="#e0f2fe" stroke="' + INK + '" stroke-width="2.5"/><ellipse cx="' + x + '" cy="' + y + '" rx="15" ry="7" fill="#fbbf24" stroke="' + INK + '" stroke-width="3"/><circle cx="' + (x + 20) + '" cy="' + (y - 3) + '" r="7" fill="' + INK + '"/>'; }
  function eggs(x, y) { return ball(x - 10, y, 7, '#fff') + ball(x + 6, y, 7, '#fff') + ball(x - 2, y - 12, 7, '#fff'); }
  function cane(x) { return path('M' + x + ',104 V34', GN, 9) + path('M' + x + ',40 Q' + (x - 18) + ',22 ' + (x - 24) + ',40 M' + x + ',40 Q' + (x + 18) + ',22 ' + (x + 24) + ',40', GN, 5); }
  function toad(x, y) { return '<path d="M' + (x - 22) + ',' + (y + 14) + ' Q' + (x - 20) + ',' + (y - 14) + ' ' + (x + 4) + ',' + (y - 12) + ' Q' + (x + 24) + ',' + (y - 8) + ' ' + (x + 22) + ',' + (y + 14) + ' Z" fill="#a3a35c" stroke="' + INK + '" stroke-width="3"/>' + ball(x + 10, y - 12, 6, '#fff') + '<circle cx="' + (x + 11) + '" cy="' + (y - 12) + '" r="2.5" fill="' + INK + '"/>'; }
  function fly(x, y) { return '<ellipse cx="' + (x - 9) + '" cy="' + (y - 9) + '" rx="10" ry="6" fill="#e0f2fe" stroke="' + INK + '" stroke-width="2"/><ellipse cx="' + (x + 9) + '" cy="' + (y - 9) + '" rx="10" ry="6" fill="#e0f2fe" stroke="' + INK + '" stroke-width="2"/><ellipse cx="' + x + '" cy="' + y + '" rx="7" ry="11" fill="#64748b" stroke="' + INK + '" stroke-width="3"/>'; }
  function spray(x) { return rect(x - 14, 46, 30, 56, '#fca5a5', 5) + path('M' + x + ',46 V32 H' + (x + 22) + ' M' + (x + 30) + ',24 L' + (x + 40) + ',18 M' + (x + 30) + ',32 H' + (x + 42) + ' M' + (x + 30) + ',40 L' + (x + 40) + ',46', INK, 4); }
  function flower(x, y) { return path('M' + x + ',' + y + ' V104', GN, 4) + ball(x - 8, y, 7, '#f9a8d4') + ball(x + 8, y, 7, '#f9a8d4') + ball(x, y - 8, 7, '#f9a8d4') + ball(x, y + 8, 7, '#f9a8d4') + ball(x, y, 6, '#fde047'); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(cane(76) + sep(116) + toad(156, 78) + sep(196) + toad(224, 46) + toad(224, 88) + toad(276, 46) + toad(276, 88) + sep(310) + big(354, 84, '?', RED, 48), 126);

  /* learning part 1 */
  var figHunt = card(lady(74, 66) + arr(112, 138, 72, INK) + bug(158, 56, 1, '#bbf7d0') + bug(162, 82, 1, '#bbf7d0') + sep(186) + tick(220, 62), 126);
  var figLay = centred(wasp(70, 56) + eggs(72, 94) + sep(112) + arr(126, 152, 64, INK) + sep(166) + wasp(192, 50) + wasp(192, 92), 64);
  var figGerm = card(rect(48, 42, 30, 14, '#86efac', 7) + rect(66, 64, 30, 14, '#86efac', 7) + sep(114) + grub(136, 68, '#a8a29e') + path('M136,54 V40 M148,50 V36 M160,54 V40 M172,50 V36', GN, 3) + sep(198) + tick(232, 62), 126);

  /* learning part 2 */
  var figBalance = card(path('M46,60 Q60,28 76,60 Q92,92 108,60 Q124,34 140,60 Q154,84 166,60', GN, 5) + path('M44,100 H170 M44,100 V28', INK, 4) + sep(188) + bug(214, 50, 1, '#d6b98c') + bug(214, 82, 1, '#d6b98c') + sep(238) + tick(272, 62), 126);
  var figSpray = centred(spray(70) + sep(128) + lady(162, 50) + cross(162, 50, 18) + grub(142, 92, '#86efac') + sep(204) + grub(224, 50, '#86efac') + grub(224, 90, '#86efac'), 38);
  var figTest = centred(wasp(66, 60) + sep(104) + grub(124, 44, '#86efac') + tick(192, 40) + '<path d="M144,88 Q120,64 122,84 Q124,102 144,92 Q164,102 166,84 Q168,64 144,88 Z" fill="#c4b5fd" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M144,78 V100 M144,78 L138,70 M144,78 L150,70', INK, 3) + cross(192, 88, 11), 70);

  /* where you meet it */
  var figBank = centred(flower(62, 58) + flower(92, 46) + flower(122, 60) + sep(146) + path('M164,104 Q166,60 158,34 M178,104 Q178,60 184,36 M194,104 Q196,60 204,40', GN, 5) + sep(222) + wasp(246, 66), 41);
  var figGlove = card(spray(70) + sep(128) + '<path d="M150,102 V62 Q150,54 156,54 V38 Q160,32 164,38 V32 Q169,26 174,32 V38 Q179,32 184,40 V58 L192,52 Q198,54 196,62 L184,84 V102 Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(212) + tick(246, 62), 126);

  /* questions */
  var figC1 = card(wasp(68, 62) + sep(106) + grub(126, 62, '#86efac') + sep(184) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M46,58 L86,28 L126,58 V102 H46 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + lady(82, 78) + sep(144) + bug(172, 48, 1, '#bbf7d0') + bug(172, 82, 1, '#bbf7d0') + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(path('M56,34 Q68,46 76,58 M50,54 Q62,56 72,62 M50,76 Q62,72 72,67 M56,96 Q68,82 76,70 M106,34 Q94,46 86,58 M112,54 Q100,56 90,62 M112,76 Q100,72 90,67 M106,96 Q94,82 86,70', INK, 4) + ball(81, 64, 12, INK) + sep(126) + path('M146,104 Q148,60 140,34 M160,104 Q160,60 166,36 M176,104 Q178,60 186,40', GN, 5) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(spray(70) + sep(128) + spray(160) + sep(218) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(fly(62, 50) + fly(98, 50) + fly(62, 88) + fly(98, 88) + sep(128) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(lady(74, 66) + sep(120) + bug(142, 46, 1, '#bbf7d0') + bug(168, 46, 1, '#bbf7d0') + bug(142, 82, 1, '#bbf7d0') + bug(168, 82, 1, '#bbf7d0') + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(eggs(74, 78) + sep(104) + cane(150) + sep(190) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(path('M48,86 Q86,66 124,86', GN, 7) + '<ellipse cx="86" cy="62" rx="26" ry="10" fill="#334155" stroke="' + INK + '" stroke-width="3"/><circle cx="76" cy="60" r="4" fill="#fb923c"/><circle cx="92" cy="60" r="4" fill="#fb923c"/>' + path('M66,52 V44 M78,50 V42 M92,50 V42 M104,52 V44 M68,72 V80 M86,73 V81 M104,72 V80', INK, 3) + sep(142) + spray(172) + sep(230) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M58,48 H100 L94,102 H64 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M52,48 H106', INK, 5) + sep(124) + path('M146,28 V76', '#92400e', 5) + '<path d="M134,76 H158 L164,102 H128 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + sep(182) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M52,40 H110 L100,102 H62 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + path('M60,58 H102 M62,74 H100 M64,90 H98', '#92400e', 3) + sep(128) + '<path d="M146,86 Q148,56 168,56 Q192,58 190,86 Z" fill="#4ade80" stroke="' + INK + '" stroke-width="3"/>' + ball(158, 54, 6, '#fff') + ball(178, 54, 6, '#fff') + sep(210) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(lady(74, 66) + sep(118) + wasp(144, 56) + eggs(146, 94) + sep(186) + path('M204,64 Q216,38 228,64 Q240,90 252,64 Q264,40 276,64', GN, 5) + sep(294) + tick(328, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-biocontrol',
    version: 1,
    minutes: 45,
    summary: q('Kiểm soát sinh học dùng thiên địch bắt, kí sinh hoặc gây bệnh cho loài hại. Nó giữ loài hại ở mức thấp chứ không diệt sạch.', 'Biological control uses natural enemies that hunt, parasitise or infect a pest. It keeps pests low rather than wiping them out.'),
    terms: [q('kiểm soát sinh học', 'biological control'), q('thiên địch', 'natural enemy'), q('ong kí sinh', 'parasitic wasp'), q('loài ngoại lai', 'introduced species')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Education', verified: '2026-12-27', title: q('Chuyên đề Sinh học 12, Bài 5: Kiểm soát sinh học', 'Grade 12 special topic: biological control (Vietnamese)'), url: 'https://www.youtube.com/watch?v=m2M-ph4SQGs' },
      { kind: 'video', lang: 'en', source: 'BIOCOMES EU Project', verified: '2026-12-27', title: q('Kiểm soát sinh học là gì (tiếng Anh)', 'What is biological control?'), url: 'https://www.youtube.com/watch?v=OrMKHhb6jgs' }
    ],
    steps: {
      hook: {
        scenario: q('Năm 1935, nước Úc mang về chừng một trăm con cóc to để ăn bọ hại mía. Nay cóc tràn khắp miền bắc nước Úc. Còn bọ hại mía thì vẫn đó.', 'In 1935 Australia brought in about a hundred big toads to eat beetles that harm sugar cane. Today toads overrun northern Australia. The beetles are still there.'),
        prompt: q('Sao cóc không diệt được bọ?', 'Why did toads fail to stop the beetles?'),
        figure: { svg: figHook, alt: q('Cây mía, con cóc, rồi rất nhiều cóc.', 'A cane plant, a toad, then many toads.') },
        options: [
          { text: q('Bọ ở ngọn mía, cóc ở dưới đất', 'Beetles sit up high, toads on the ground') },
          { text: q('Bọ hại mía to hơn cả con cóc', 'The beetles are bigger than toads') },
          { text: q('Cóc sang Úc thì bỏ ăn', 'Toads in Australia stopped eating') }
        ],
        answer: 2,
        reveal: q('Bọ lớn đậu trên ngọn, bọ non thì chui dưới đất cắn rễ, cóc ít khi gặp. Cóc bèn ăn đủ thứ khác, đẻ rất khoẻ. Da nó lại có độc, thú ở Úc ăn phải thì chết. Người ta thả mà chưa thử xem nó có ăn đúng loài cần trị không. Giờ muốn gọi về cũng không được.', 'Adult beetles sit at the top and grubs gnaw roots underground, so toads rarely meet them. The toads ate everything else and bred fast. Their skin is poisonous, and Australian animals that eat them die. Nobody had tested whether they would eat the right pest. Now they cannot be called back.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-biocontrol/field-lab',
        tasks: [
          { id: 'b12bc-t1', auto: true, text: q('Mở Nó trị sâu cách nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How it beats the pest. Get 4 cases right on the first guess.') },
          { id: 'b12bc-t2', auto: true, text: q('Mở Có cần ra tay. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Time to act?. Get 4 cases right on the first guess.') },
          { id: 'b12bc-t3', auto: false, text: q('Lật mặt dưới vài chiếc lá trong vườn. Con thấy rệp, trứng, nhện hay bọ rùa? Đừng sờ vào sâu có lông. Làm xong thì đánh dấu.', 'Turn over some garden leaves. Do you see aphids, eggs, spiders or ladybirds? Do not touch hairy caterpillars. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ai trị sâu giùm mình', 'Who beats pests for us'), items: [
              { svg: figHunt, alt: q('Bọ rùa đi về phía rệp.', 'A ladybird heading for aphids.'), text: q('**Bắt mồi**: bọ rùa, nhện, chuồn chuồn, ếch **ăn thịt** rệp, rầy, sâu.', '**Hunters**: ladybirds, spiders, dragonflies and frogs **eat** aphids, hoppers and grubs.') },
              { svg: figLay, alt: q('Ong và ổ trứng, rồi hai con ong.', 'A wasp and eggs, then two wasps.'), text: q('**Kí sinh**: ong nhỏ **đẻ trứng vào** trứng sâu hoặc mình sâu. Thứ chui ra là **ong**.', '**Parasites**: small wasps **lay eggs inside** pest eggs or grubs. What comes out is **wasps**.') },
              { svg: figGerm, alt: q('Vi khuẩn, con sâu mọc nấm.', 'Bacteria, a grub growing mould.'), text: q('**Gây bệnh**: vi khuẩn **Bt**, **nấm xanh** làm sâu ốm rồi chết, mà hiền với người và cá.', '**Germs**: **Bt** bacteria and **green mould** sicken and kill grubs, yet are gentle on people and fish.') }
          ] },
          { type: 'check', question: mc('b12bc-c1', 'explain',
            q('Ruộng bắp đầy sâu đã lớn. Người ta thả rất nhiều ong mắt đỏ mà sâu vẫn y nguyên. Vì sao?', 'A maize field is full of big grubs. Lots of Trichogramma wasps are released, yet the grubs carry on. Why?'),
            [
              [q('Ong mắt đỏ chỉ sống được ở trong phòng lạnh', 'These wasps can live just in cold rooms'), q('Ngoài đồng vốn có loài ong này không?', 'Do such wasps live wild in fields?')],
              [q('Loài này chỉ đẻ vào trứng, không đụng sâu lớn', 'They lay in eggs alone and leave big grubs be'), q('Thả trễ mất rồi, trứng đã nở hết.', 'Released too late: the eggs have hatched.'), true],
              [q('Ong mắt đỏ đổi sang ăn lá bắp cùng với sâu', 'The wasps begin eating maize leaves with the grubs'), q('Ong ấy bé hơn hạt cát, có nhai được lá không?', 'Smaller than a sand grain, can it chew leaves?')],
              [q('Sâu lớn đã quay lại ăn thịt hết sạch cả đàn ong', 'The big grubs turned round and ate all the wasps'), q('Sâu bắp ăn gì để sống?', 'What do maize grubs live on?')]
            ],
            q('Vì vậy phải treo bẫy đếm bướm. Bướm vừa ra rộ thì thả ong, đúng lúc trứng nhiều nhất.', 'So farmers trap and count moths. As moths peak, wasps go out, just when eggs are most plentiful.'),
            { svg: figC1, alt: q('Con ong nhỏ và con sâu.', 'A small wasp and a grub.') }) },
          { type: 'chain', title: q('Giữ thấp, không diệt sạch', 'Keep low, not zero'), items: [
              { svg: figBalance, alt: q('Đường lượn quanh một mức, còn vài con rầy.', 'A curve round a level, a few hoppers left.'), text: q('Thiên địch giữ loài hại dao động ở **mức thấp**. Vài con còn lại là **thức ăn** nuôi thiên địch.', 'Natural enemies hold a pest at a **low level**. The few that remain are the **food** that keeps them going.') },
              { svg: figSpray, alt: q('Bình phun, bọ rùa chết, sâu đông lên.', 'A sprayer, a dead ladybird, more grubs.'), text: q('**Thuốc phổ rộng** giết cả hai bên. Loài hại thường **đẻ nhanh hơn**, nên đông lại trước.', '**Broad sprays** kill both sides. Pests usually **breed faster**, so they bounce back first.') },
              { svg: figTest, alt: q('Ong: sâu thì được, bướm thì không.', 'A wasp: grubs yes, butterflies no.'), text: q('Muốn thả loài **từ nơi khác** tới, phải **thử nhiều năm** xem nó có chỉ nhắm đúng loài hại không.', 'Before releasing a species **from elsewhere**, scientists **test for years** that it goes for the pest alone.') }
          ] },
          { type: 'check', question: mc('b12bc-c2', 'predict',
            q('Nhà kính đóng kín, bọ rùa ăn sạch bong rệp. Sáu tuần sau, vài con rệp lọt vào. Chuyện gì dễ xảy ra?', 'In a sealed greenhouse ladybirds eat every last aphid. Six weeks later a few aphids get in. What is likely?'),
            [
              [q('Rệp thấy mùi bọ rùa cũ nên bỏ đi', 'Aphids smell the old ladybirds and leave'), q('Còn ai ở đó để rệp sợ không?', 'Is anyone left to scare them?')],
              [q('Bọ rùa chui từ dưới đất lên ăn ngay', 'Ladybirds rise from the soil and eat them'), q('Sáu tuần không có rệp, chúng ăn gì?', 'Six weeks without aphids: living on what?')],
              [q('Rệp sinh sôi ào ạt, chẳng ai cản', 'Aphids boom with nobody to stop them'), q('Hết mồi thì bọ rùa đã chết đói.', 'With no prey the ladybirds had starved.'), true],
              [q('Rệp chỉ đẻ được một lứa rồi thôi', 'Aphids breed once and then stop'), q('Có gì làm rệp ngừng đẻ không?', 'Would anything stop them breeding?')]
            ],
            q('Người trồng hay chừa vài chậu cây có loại rệp không hại cây chính, để nuôi bọ rùa chờ sẵn.', 'Growers often keep a few pots with aphids that leave the crop alone, to feed ladybirds in waiting.'),
            { svg: figC2, alt: q('Nhà kính có bọ rùa, rệp bên ngoài.', 'A greenhouse with a ladybird, aphids outside.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figBank, alt: q('Hoa bên bờ ruộng, lúa, ong.', 'Flowers by a field, rice, a wasp.'), text: q('**Ruộng lúa bờ hoa**: mật hoa nuôi ong kí sinh, ong ở lại **canh lúa**.', '**Rice with flower banks**: nectar feeds parasitic wasps, and they stay to **guard the rice**.') },
              { svg: figGlove, alt: q('Bình phun và găng tay.', 'A sprayer and a glove.'), text: q('Thuốc **sinh học** cũng là thuốc: đọc nhãn, **đeo găng, khẩu trang**, để xa tầm tay em nhỏ.', 'A **biological** spray is still a spray: read the label, **wear gloves and a mask**, keep it from small children.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây kể một loài hại với một thiên địch. Ruộng thật có hàng trăm loài cùng ăn lẫn nhau.', 'Here there is one pest and one enemy. A real field has hundreds of species eating each other.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Bọ rùa, ong trên ổ trứng, đường lượn ở mức thấp.', 'A ladybird, a wasp on eggs, a curve held low.') },
        keyPoints: [
          { svg: figHunt, alt: q('Ăn, kí sinh, gây bệnh.', 'Hunt, parasitise, infect.'), text: q('Ba cách thiên địch trị loài hại.', 'Three ways enemies beat a pest.') },
          { svg: figBalance, alt: q('Giữ thấp, không về không.', 'Low, not zero.'), text: q('Còn ít mồi thì thiên địch còn ở lại.', 'A few prey keep the enemies around.') },
          { svg: figTest, alt: q('Thử kĩ rồi mới thả.', 'Test, then release.'), text: q('Loài lạ thả rồi không gọi về được.', 'A stranger once released cannot be recalled.') }
        ],
        links: [
          { lesson: 'b12-community', note: q('Vật ăn thịt với con mồi, vật kí sinh với vật chủ: kiểm soát sinh học mượn đúng các mối quan hệ ấy.', 'Hunter and prey, parasite and host: biological control borrows just those relationships.') },
          { lesson: 'b12-darwin', note: q('Sâu chịu được Bt đông dần lên là chọn lọc tự nhiên đang diễn ra trên ruộng.', 'Grubs that withstand Bt growing common is natural selection at work in a field.') }
        ]
      },
      practice: {
        questions: [
          mc('b12bc-p1', 'find-error',
            q('Một bạn viết: “Ruộng nhà mình nhiều nhện giăng tơ quá, phải diệt vì nhện hại lúa.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Our field is full of spider webs. Kill them, since spiders harm rice.” Where is the slip?'),
            [
              [q('Nhện chỉ xuất hiện khi lúa đã gặt xong', 'Spiders just appear after the harvest'), q('Bạn ấy đang thấy tơ ở ruộng có lúa mà?', 'Did your friend not see webs among the rice?')],
              [q('Nhện hút nhựa rễ chứ không hại lá', 'Spiders drink from roots, not leaves'), q('Nhện giăng tơ để bắt thứ gì?', 'What are webs built to catch?')],
              [q('Nhện giăng tơ là để che nắng cho lúa', 'Webs are built to shade the rice'), q('Lưới thưa thế có che được nắng không?', 'Could such thin webs give shade?')],
              [q('Nhện không ăn lúa, nó bắt rầy và bướm sâu', 'Spiders eat hoppers and moths, not rice'), q('Tơ là bẫy côn trùng.', 'A web is an insect trap.'), true]
            ],
            q('Có loài tên là “nhện đỏ” hút nhựa lá thật, nhưng nó bé như chấm bút và không giăng lưới bắt mồi. Phải xem kĩ trước khi diệt.', 'So-called red spider mites do suck leaves, but they are pin-prick small and weave no traps. Look closely before you kill.'),
            { svg: figP1, alt: q('Con nhện và khóm lúa.', 'A spider and rice plants.') }),
          mc('b12bc-p2', 'what-if',
            q('Thuốc sinh học Bt rất hiền. Nếu vụ nào, ruộng nào người ta cũng chỉ phun Bt thì vài năm sau sẽ ra sao?', 'Bt is a gentle biological spray. What if every field, every season, used nothing but Bt for years?'),
            [
              [q('Bt sẽ càng ngày càng mạnh lên', 'Bt will grow stronger and stronger'), q('Thuốc trong chai có tự mạnh thêm không?', 'Does the stuff in the bottle gain power?')],
              [q('Lúa bắp sẽ tự sinh ra Bt', 'Crops will start making Bt by themselves'), q('Phun lên lá có đổi được gene của cây không?', 'Does spraying leaves change a plant’s genes?')],
              [q('Sâu chịu được Bt sẽ đông lên', 'Grubs that withstand Bt will take over'), q('Con nào sống sót thì con đó đẻ.', 'Those that survive are those that breed.'), true],
              [q('Sâu sẽ chuyển sang ăn cỏ dại', 'Grubs will switch to eating weeds'), q('Sâu có biết chọn vì sợ thuốc không?', 'Do grubs choose food out of fear?')]
            ],
            q('Chọn lọc tự nhiên không phân biệt thuốc hoá học hay sinh học. Phải thay phiên nhiều cách: thiên địch, luân canh, bẫy, rồi mới tới thuốc.', 'Natural selection does not care if a spray is chemical or biological. Rotate methods: natural enemies, crop rotation, traps, and sprays last.'),
            { svg: figP2, alt: q('Hai bình phun liên tiếp.', 'Two sprayers in a row.') }),
          mc('b12bc-p3', 'explain',
            q('Có nơi thả hàng triệu con ruồi đục quả đực đã bị làm vô sinh. Thả thêm ruồi mà sao ruồi lại ít đi?', 'Some places release millions of sterile male fruit flies. How can adding flies leave fewer flies?'),
            [
              [q('Ruồi đực vô sinh ăn thịt hết những con ruồi khác', 'Sterile males eat up all the other flies around'), q('Ruồi đục quả ăn trái cây hay ăn nhau?', 'Do fruit flies eat fruit, or each other?')],
              [q('Ruồi cái gặp chúng thì đẻ ra toàn trứng không nở', 'Females that mate with them lay eggs that never hatch'), q('Mỗi con cái phí một lần sinh sản.', 'Each such female wastes her breeding.'), true],
              [q('Ruồi đông quá nên cả đàn rủ nhau bay sang nước khác', 'Too crowded, the whole swarm moves abroad'), q('Con mới thả có xua được con cũ không?', 'Would new ones chase old ones off?')],
              [q('Ruồi đực vô sinh làm cho trái cây có vị đắng ngắt', 'Sterile males make all the fruit taste bitter'), q('Ruồi có đổi được vị của quả không?', 'Can flies change how fruit tastes?')]
            ],
            q('Cách này rất kén: chỉ đụng tới đúng một loài. Ruồi đực thì không đục quả, nên thả nhiều cũng không hại vườn.', 'This method is very precise: it touches one species. Males do not pierce fruit, so releasing many does no harm.'),
            { svg: figP3, alt: q('Bốn con ruồi.', 'Four flies.') }),
          {
            id: 'b12bc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một con bọ rùa ăn 50 con rệp mỗi ngày. Vườn có 6000 con rệp. Muốn hết trong 4 ngày thì thả mấy con bọ rùa?', 'One ladybird eats 50 aphids a day. A garden has 6000 aphids. How many ladybirds clear it in 4 days?'),
            figure: { svg: figP4, alt: q('Bọ rùa và rệp.', 'A ladybird and aphids.') },
            answer: 30, tolerance: 0, unit: q('con', 'ladybirds'),
            commonErrors: [
              { value: 120, feedback: q('Chừng đó là để hết trong một ngày. Con có mấy ngày?', 'That clears it in one day. How many days have you?') },
              { value: 480, feedback: q('Càng nhiều ngày thì cần thêm hay bớt bọ rùa?', 'With more days, do you need more ladybirds, or fewer?') }
            ],
            wrongFeedback: q('Một con bọ rùa ăn được bao nhiêu trong 4 ngày?', 'How much does one ladybird eat in 4 days?'),
            hint: q('50 × 4, rồi lấy 6000 chia.', '50 × 4, then divide 6000 by it.'),
            explain: q('50 × 4 = 200; 6000 : 200 = 30 (con). Thật ra rệp đẻ rất nhanh, nên phải thả sớm và thả dư.', '50 × 4 = 200; 6000 : 200 = 30. Really aphids breed very fast, so release early and release extra.')
          },
          {
            id: 'b12bc-p5', type: 'order', kind: 'predict',
            prompt: q('Ong mắt đỏ trị sâu đục thân qua các bước nào?', 'By what steps does a Trichogramma wasp stop stem borers?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Bướm đẻ ổ trứng trên lá', 'A moth lays eggs on a leaf') },
              { text: q('Ong chọc vào, đẻ trứng mình', 'The wasp lays its own inside') },
              { text: q('Ong con ăn hết ruột trứng', 'Young wasps eat the contents') },
              { text: q('Ong mới chui ra, bay đi tìm', 'New wasps emerge and fly off') }
            ],
            wrongFeedback: q('Muốn có chỗ đẻ, ong cần thứ gì có trước?', 'What must exist before the wasp can lay?'),
            hint: q('Bướm, ong đẻ, ong con ăn, ong bay.', 'Moth, wasp lays, young eat, wasps fly.'),
            explain: q('Từ trứng tới ong bay chỉ chừng mười ngày. Lứa ong mới lại đi tìm ổ trứng khác.', 'Egg to flying wasp takes about ten days. The new brood goes looking for more eggs.')
          },
          mc('b12bc-p6', 'compute',
            q('Có 200 trứng sâu. Ong mắt đỏ làm hỏng 90%. Mỗi con sâu nở ra phá 2 cây bắp. Bao nhiêu cây bị phá?', 'There are 200 pest eggs. Wasps ruin 90% of them. Each grub that hatches wrecks 2 maize plants. How many plants are lost?'),
            [
              [q('40 cây', '40 plants'), q('Còn 10% của 200 là 20 con; 20 × 2 = 40.', '10% of 200 leaves 20 grubs; 20 × 2 = 40.'), true],
              [q('360 cây', '360 plants'), q('Con vừa tính cho trứng đã hỏng. Trứng nào mới nở?', 'You counted ruined eggs. Which ones hatch?')],
              [q('20 cây', '20 plants'), q('Đó là số sâu. Mỗi con phá mấy cây?', 'That is the grubs. How many plants each?')],
              [q('400 cây', '400 plants'), q('Con quên mất đàn ong rồi. Không có ong thì mới thế.', 'You forgot the wasps. That is without them.')]
            ],
            q('Không có ong thì mất gấp mười lần. Diệt không hết mà vẫn đáng làm.', 'Without wasps the loss is ten times larger. Not perfect, yet well worth it.'),
            { svg: figP6, alt: q('Trứng sâu và cây bắp.', 'Pest eggs and a maize plant.') })
        ]
      },
      apply: {
        intro: q('Con sâu gai trên giàn đậu, tổ trực của lớp, và cái giỏ ếch của cậu.', 'A spiny grub on the beans, the class litter team, and uncle’s basket of frogs.'),
        questions: [
          mc('b12bc-a1', 'real-world',
            q('Trên giàn đậu nhà con có rệp, giữa đám rệp là mấy con sâu đen có gai, đốm cam. Mẹ định phun thuốc. Con khuyên gì?', 'Aphids cover your bean vines, and among them crawl spiny black grubs with orange spots. Mum plans to spray. Your advice?'),
            [
              [q('Khoan phun, đó là bọ rùa con đang ăn rệp; chờ vài hôm rồi xem lại', 'Hold off: those are young ladybirds eating aphids; look again in days'), q('Tra hình cho chắc rồi hẵng quyết.', 'Check a picture first, then decide.'), true],
              [q('Phun ngay thật đậm, vì con nào có gai thì chắc chắn cũng hại cây', 'Spray at once and strongly, since anything spiny is sure to harm plants'), q('Chúng đang ở giữa đám rệp để làm gì?', 'What are they doing amid the aphids?')],
              [q('Bắt hết mấy con có gai, còn rệp nhỏ xíu thì cứ để yên cho nó', 'Pick off all the spiny ones and leave the tiny aphids in peace'), q('Con nào đang hút nhựa cây đậu?', 'Which one is sucking the bean sap?')],
              [q('Nhổ bỏ cả giàn đậu đi, vì cây đã có rệp rồi thì không cách nào cứu được nữa', 'Pull up the whole vine, as plants with aphids can never be saved'), q('Vài đám rệp có làm chết cả giàn ngay không?', 'Do a few aphids kill a vine at once?')]
            ],
            q('Rệp nhiều quá thì xịt vòi nước mạnh cho rơi, hoặc lấy tay vuốt. Đậu sắp hái mà phun thuốc thì phải chờ đủ ngày ghi trên nhãn.', 'If aphids are too many, knock them off with a water jet or wipe them away. If beans are sprayed, wait the days on the label before picking.'),
            { svg: figA1, alt: q('Con sâu đen có gai và bình phun.', 'A spiny black grub and a sprayer.') }),
          mc('b12bc-a2', 'connect',
            q('Lớp có tổ trực nhặt rác mỗi ngày: sân chẳng khi nào sạch bong, nhưng cũng chẳng khi nào ngập rác. Giống ý nào?', 'A class team picks up litter each day: the yard is never spotless, but never buried in rubbish. Which idea is that like?'),
            [
              [q('Vi khuẩn làm sâu ốm', 'Germs sicken grubs'), q('Có ai bị lây bệnh không?', 'Did anyone catch an illness?')],
              [q('Loài lạ phải thử thật kĩ', 'Test newcomers well'), q('Tổ trực có phải mới từ xa tới không?', 'Is the team newly arrived from afar?')],
              [q('Ong đẻ vào trứng sâu', 'Wasps lay in pest eggs'), q('Có ai lớn lên bên trong ai không?', 'Does anyone grow inside another?')],
              [q('Thiên địch giữ sâu ít', 'Enemies keep pests few'), q('Giữ ở mức thấp, chứ không về không.', 'Kept low, not at zero.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hết rác thì tổ trực vẫn đi học, còn hết sâu thì thiên địch chết đói.', 'The picture breaks at one point: with no litter the team still comes to school, but with no pests natural enemies starve.'),
            { svg: figA2, alt: q('Thùng rác và cây chổi.', 'A bin and a broom.') }),
          {
            id: 'b12bc-a3', type: 'open', kind: 'explain',
            prompt: q('Cậu con bắt ếch, rắn nước, chim ở đồng đem bán, rồi than ruộng nhiều sâu, nhiều chuột. Con nói với cậu thế nào?', 'Your uncle catches frogs, water snakes and birds to sell, then complains of pests and rats. What do you tell him?'),
            figure: { svg: figA3, alt: q('Cái giỏ và con ếch.', 'A basket and a frog.') },
            points: [
              q('Ếch, chim ăn sâu; rắn ăn chuột.', 'Frogs and birds eat pests; snakes eat rats.'),
              q('Bắt hết thì sâu, chuột sinh sôi thả cửa.', 'Remove them and pests and rats run free.'),
              q('Phải tốn tiền thuốc, tiền bẫy bù vào.', 'Then money goes on sprays and traps.')
            ],
            model: q('Con nói cậu ơi, ếch với chim ăn sâu, rắn nước ăn chuột, tụi nó làm công không lấy tiền. Cậu bắt bán được vài trăm nghìn, mà cả vụ phải mua thuốc, mua bẫy, có khi còn mất lúa. Cậu chừa tụi nó lại, ruộng tự có người canh.', 'I would say frogs and birds eat pests, and water snakes eat rats: they work for free. You earn a little selling them, then pay for sprays and traps all season and may still lose rice. Leave them, and the field guards itself.'),
            explain: q('Con đừng tự bắt rắn, kể cả rắn nước. Lỡ bị rắn cắn thì ngồi yên, gọi người lớn và gọi 115 ngay.', 'Never catch snakes yourself, even water snakes. If bitten, stay still, call an adult and ring 115 at once.')
          }
        ],
        mission: q('Hỏi người nhà có làm vườn, làm ruộng: con vật nào ở đó đang bắt sâu giùm? Có ai từng bắt bán nó không?', 'Ask relatives who farm or garden: which animals there catch pests for free? Does anyone catch and sell them?')
      },
      review: {
        cards: [
          { id: 'b12bc-r1', front: q('Kiểm soát sinh học là gì?', 'What is biological control?'), back: q('Dùng sinh vật khác giữ loài hại ở mức thấp.', 'Using other living things to keep a pest low.') },
          { id: 'b12bc-r2', front: q('Ong mắt đỏ trị sâu thế nào?', 'How does Trichogramma stop pests?'), back: q('Đẻ vào trứng sâu, trứng nở ra ong.', 'It lays in pest eggs, which then hatch wasps.') },
          { id: 'b12bc-r3', front: q('Vì sao không nên diệt sạch loài hại?', 'Why not wipe out a pest entirely?'), back: q('Hết mồi thì thiên địch cũng chết đói.', 'Without prey, natural enemies starve too.') },
          { id: 'b12bc-r4', front: q('Bài học từ cóc ở Úc?', 'The lesson of Australia’s toads?'), back: q('Phải thử kĩ trước khi thả loài lạ.', 'Test well before releasing a stranger.') },
          { id: 'b12bc-r5', front: q('Dùng mãi một loại Bt thì sao?', 'What if just Bt is used for ever?'), back: q('Sâu chịu được Bt sẽ đông lên.', 'Grubs that withstand Bt take over.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
