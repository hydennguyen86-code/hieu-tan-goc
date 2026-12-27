/* Lesson: b12-environment — Tương tác kiểu gene với môi trường và chọn giống (Sinh học 12, Bài 16). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-environment/cause-lab'].model, D = M.draw;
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
  var BL = '#2563eb', OR = '#ea580c', GN = '#16a34a', RD = '#dc2626';
  function cat(x, d) { var c = d ? '#57534e' : '#fef3c7'; return '<path d="M' + (x - 28) + ',52 L' + (x - 24) + ',22 L' + (x - 8) + ',36 H' + (x + 8) + ' L' + (x + 24) + ',22 L' + (x + 28) + ',52 Q' + (x + 28) + ',94 ' + x + ',94 Q' + (x - 28) + ',94 ' + (x - 28) + ',52 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M' + (x - 28) + ',50 L' + (x - 24) + ',22 L' + (x - 9) + ',36 Z M' + (x + 28) + ',50 L' + (x + 24) + ',22 L' + (x + 9) + ',36 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + dot(x, 76, 11, c) + dot(x - 11, 58, 3, '#0ea5e9') + dot(x + 11, 58, 3, '#0ea5e9'); }
  function helix(x, k, c) { var y = 62; return path('M' + (x - 14 * k) + ',' + (y - 44 * k) + ' Q' + (x + 32 * k) + ',' + (y - 22 * k) + ' ' + (x - 14 * k) + ',' + y + ' Q' + (x + 32 * k) + ',' + (y + 22 * k) + ' ' + (x - 14 * k) + ',' + (y + 44 * k), c, 5) + path('M' + (x + 14 * k) + ',' + (y - 44 * k) + ' Q' + (x - 32 * k) + ',' + (y - 22 * k) + ' ' + (x + 14 * k) + ',' + y + ' Q' + (x - 32 * k) + ',' + (y + 22 * k) + ' ' + (x + 14 * k) + ',' + (y + 44 * k), c, 5); }
  function rice(x, k, c) { k = k || 1; c = c || '#ca8a04'; var t = 104 - 64 * k; return path('M' + x + ',104 V' + t + ' M' + x + ',' + (t + 14) + ' L' + (x + 11) + ',' + (t - 2) + ' M' + x + ',' + (t + 14) + ' L' + (x - 11) + ',' + (t - 2) + ' M' + x + ',' + (t + 32) + ' L' + (x + 11) + ',' + (t + 16) + ' M' + x + ',' + (t + 32) + ' L' + (x - 11) + ',' + (t + 16), c, 5); }
  function col(x, h, c) { return path('M' + x + ',100 V' + (100 - h), c, 20); }
  function sprout(x, h, c) { return path('M' + x + ',98 V' + (98 - h), c, 5) + '<path d="M' + x + ',' + (98 - h) + ' Q' + (x - 6) + ',' + (84 - h) + ' ' + (x - 20) + ',' + (88 - h) + ' Q' + (x - 14) + ',' + (100 - h) + ' ' + x + ',' + (98 - h) + ' Q' + (x + 6) + ',' + (84 - h) + ' ' + (x + 20) + ',' + (88 - h) + ' Q' + (x + 14) + ',' + (100 - h) + ' ' + x + ',' + (98 - h) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function cow(x) { return '<path d="M' + (x - 34) + ',48 H' + (x + 22) + ' Q' + (x + 28) + ',62 ' + (x + 22) + ',78 H' + (x - 34) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M' + (x - 22) + ',50 H' + (x - 4) + ' Q' + (x - 4) + ',66 ' + (x - 18) + ',64 Z" fill="' + INK + '"/>' + dot(x + 34, 46, 11, '#fff') + path('M' + (x - 26) + ',80 V102 M' + (x + 14) + ',80 V102', INK, 5); }
  function cake(x, h, c) { return '<path d="M' + (x - 24) + ',90 V' + (90 - h) + ' Q' + x + ',' + (90 - h - 18) + ' ' + (x + 24) + ',' + (90 - h) + ' V90 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x) { return path('M' + (x - 22) + ',62 H' + (x + 22), INK, 6) + dot(x - 24, 62, 11, '#475569') + dot(x + 24, 62, 11, '#475569'); }
  function rab(x) { return '<path d="M' + (x - 12) + ',44 Q' + (x - 22) + ',16 ' + (x - 10) + ',16 Q' + (x - 2) + ',18 ' + (x - 4) + ',42 Z M' + (x + 12) + ',44 Q' + (x + 22) + ',16 ' + (x + 10) + ',16 Q' + (x + 2) + ',18 ' + (x + 4) + ',42 Z" fill="#1f2937" stroke="' + INK + '" stroke-width="2"/>' + dot(x, 66, 26, '#fff') + dot(x, 76, 7, '#1f2937') + dot(x - 9, 60, 3, RED) + dot(x + 9, 60, 3, RED); }

  var figHook = card(cat(66, 0) + go(108, 62, 146, 62, INK) + cat(188, 1) + sep(240) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figBoth = card(helix(50, 0.9, BL) + big(92, 72, '+', INK, 30) + sun(140, 62) + go(188, 62, 226, 62, INK) + rice(258) + rice(290) + rice(322), 126);
  var figPlastic = card(sprout(60, 34, '#fde68a') + tile(28, 20, 64, 84, 'none') + sep(116) + sprout(160, 18, '#22c55e') + sun(210, 44) + sep(256) + helix(292, 0.8, BL) + big(320, 72, '=', INK, 28) + helix(350, 0.8, BL), 126);
  var figRange = card(path('M44,100 V26 M34,100 H54 M34,26 H54', BL, 5) + rice(84, 0.6) + rice(114, 1) + sep(148) + path('M182,76 V52 M172,76 H192 M172,52 H192', OR, 5) + dot(226, 44, 12, '#fef3c7') + dot(226, 82, 12, '#fef3c7') + sep(262) + path('M322,28 V96 M308,42 L322,28 L336,42 M308,82 L322,96 L336,82', INK, 6), 126);

  /* learning part 2 */
  var figCross = card(rice(48, 1, GN) + big(82, 72, '×', INK, 28) + rice(116, 0.7) + go(142, 62, 178, 62, INK) + rice(208, 1.1, OR) + rice(240, 1.1, OR) + sep(272) + path('M296,62 L318,86 L360,36', GN, 9), 126);
  var figMut = card(path('M34,30 L58,50 L44,56 L70,80', '#f59e0b', 6) + dot(98, 86, 10, '#fde68a') + sep(126) + rice(152, 0.8) + rice(182, 0.8) + rice(212, 0.45, GN) + rice(242, 0.8) + sep(270) + rice(302, 0.45, GN) + rice(334, 0.45, GN) + rice(362, 0.45, GN), 126);
  var figMove = card(germ(50, 62, 20) + go(82, 62, 118, 62, INK) + helix(154, 0.8, BL) + tile(144, 52, 20, 20, RD) + sep(188) + rice(214) + rice(244) + sep(272) + worm(330, 62, 0.9) , 126);

  /* where you meet it */
  var figRice = card(rice(44, 0.7) + rice(70, 0.9) + rice(96, 1.1) + sep(130) + '<path d="M152,60 H236 Q232,98 194,98 Q156,98 152,60 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M160,58 Q194,24 228,58 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(262) + big(326, 76, 'ST', INK, 34), 126);
  var figCare = card(rice(44) + big(76, 72, '+', INK, 30) + drop(108, 62) + big(140, 72, '+', INK, 30) + sun(184, 62) + sep(232) + rice(262, 1.1) + rice(292, 1.1) + rice(322, 1.1) + rice(352, 1.1), 126);

  /* questions */
  var figC1 = card(man(56, 52) + go(84, 62, 120, 62, INK) + man(152, 34) + sep(190) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(col(44, 44, BL) + col(70, 44, BL) + sep(98) + col(132, 80, OR) + col(158, 26, OR) + sep(186) + drop(214, 40) + path('M202,72 L226,96 M226,72 L202,96', RED, 6) + sep(244) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(ball(66) + sep(112) + man(150, 40) + go(178, 62, 210, 62, INK) + kid(240, 36, 0.95) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(rab(62) + sep(104) + ice(136, 48) + sep(196) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(tile(32, 18, 64, 88, '#334155') + sprout(64, 40, '#fde68a') + go(110, 62, 144, 62, INK) + sun(180, 40) + sprout(230, 40, '#22c55e') + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(rice(50, 0.7) + big(82, 72, '×', INK, 28) + rice(114, 0.9) + go(140, 62, 176, 62, INK) + rice(206, 1.1) + sep(240) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M40,100 V24 M30,100 H50 M30,24 H50', BL, 5) + col(86, 57, OR) + rice(136, 0.8) + rice(166, 0.8) + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(cow(70) + sep(128) + sun(172, 50) + drop(228, 50) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(tile(34, 34, 48, 60, '#fff') + path('M44,50 H72 M44,64 H72 M44,78 H64', GREY, 4) + go(94, 62, 126, 62, INK) + cake(158, 22, '#fde68a') + sep(194) + cake(230, 40, '#92400e') + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(kid(56, 36, 0.95) + tile(84, 44, 50, 36, '#fff') + path('M94,56 H124 M94,68 H116', GREY, 4) + sep(158) + helix(196, 0.8, BL) + sep(234) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(helix(48, 0.8, BL) + big(82, 72, '+', INK, 28) + sun(124, 62) + sep(172) + path('M202,100 V26 M192,100 H212 M192,26 H212', BL, 5) + sep(236) + rice(264, 1, GN) + big(296, 72, '×', INK, 28) + rice(328, 0.8), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-environment',
    version: 1,
    minutes: 45,
    summary: q('Kiểu hình là kết quả của gene cùng với môi trường. Gene cho một khoảng, nơi sống và cách chăm quyết định tới đâu. Con người dựa vào đó để tạo và dùng giống mới.', 'A phenotype comes from genes together with surroundings. Genes give a range; place and care decide where in it you land. People use this to make and grow new varieties.'),
    terms: [q('thường biến', 'phenotypic plasticity'), q('mức phản ứng', 'norm of reaction'), q('ưu thế lai', 'hybrid vigour'), q('chọn giống', 'breeding')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Sinh học 12, Bài 16: Kiểu gene, môi trường và chọn giống', 'Grade 12 biology: genotype, environment and breeding (Vietnamese)'), url: 'https://www.youtube.com/watch?v=aoqOkN5rDGk' },
      { kind: 'video', lang: 'en', source: 'AP Exam Preparation', verified: '2026-12-27', title: q('Cùng DNA mà khác nhau: môi trường quyết định (tiếng Anh)', 'Same DNA, Different You: The Environment Decides'), url: 'https://www.youtube.com/watch?v=q4IEHU2daoI' }
    ],
    steps: {
      hook: {
        scenario: q('Mèo Xiêm mới sinh trắng muốt. Lớn lên, tai, mõm, bốn chân và đuôi sẫm lại, còn thân thì vẫn nhạt màu.', 'A Siamese kitten is born pure white. As it grows, its ears, face, feet and tail turn dark, while the body stays pale.'),
        prompt: q('Vì sao chỉ mấy chỗ ấy sẫm?', 'Why just those parts?'),
        figure: { svg: figHook, alt: q('Mèo con trắng, mèo lớn tai và mõm sẫm.', 'A white kitten; a grown cat with dark ears and face.') },
        options: [
          { text: q('Mấy chỗ ấy hay dính bẩn', 'They get dirty more often') },
          { text: q('Mèo liếm chỗ đó nhiều', 'The cat licks them more') },
          { text: q('Mấy chỗ ấy mát hơn', 'Those parts are cooler') }
        ],
        answer: 2,
        reveal: q('Mọi tế bào của mèo có gene như nhau. Gene ấy tạo ra một enzyme làm màu, nhưng enzyme này hỏng khi ấm và chỉ chạy được ở chỗ mát. Tai, mõm, chân, đuôi xa tim nên mát hơn, lông sẫm lại. Trong bụng mẹ thì chỗ nào cũng ấm, nên mèo con sinh ra trắng.', 'Every cell of the cat has the same genes. One makes a colour enzyme that fails when warm and works just where it is cool. Ears, face, feet and tail are cooler, so their fur is dark. Inside the mother it is warm all over, so kittens are born white.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-environment/cause-lab',
        tasks: [
          { id: 'b12en-t1', auto: true, text: q('Mở Do đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What decides. Get 4 cases right on the first guess.') },
          { id: 'b12en-t2', auto: true, text: q('Mở Tạo giống. Đoán đúng ngay lần đầu ở 4 câu.', 'Open New varieties. Get 4 cases right on the first guess.') },
          { id: 'b12en-t3', auto: false, text: q('Gieo hai nhúm đậu xanh cùng túi: một để trong hộp kín, một để chỗ sáng, tưới như nhau. Sau năm ngày so màu và chiều cao. Làm xong thì đánh dấu.', 'Sow two pinches of mung beans from one bag: one in a closed box, one in the light, watered alike. Compare colour and height after five days. Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Gene cùng môi trường', 'Genes with surroundings'), items: [
              { svg: figBoth, alt: q('Gene cộng nắng nước ra ruộng lúa.', 'Genes plus sun give a field of rice.'), text: q('**Kiểu hình** do **kiểu gene** cùng **môi trường** tạo nên. Thiếu một bên thì không thành.', 'A **phenotype** is made by the **genotype** with the **environment**. It takes both.') },
              { svg: figPlastic, alt: q('Trong tối vàng, ngoài sáng xanh; gene như nhau.', 'Yellow in the dark, green in light; same genes.'), text: q('**Thường biến**: cùng một kiểu gene mà **đổi kiểu hình** theo nơi sống. Gene không đổi, con cái không nhận.', '**Plasticity**: one genotype **changes its look** with the place. Genes stay the same, and the young do not inherit it.') },
              { svg: figRange, alt: q('Số thóc đổi nhiều; độ to của trứng đổi ít.', 'Grain varies a lot; egg size varies little.'), text: q('**Mức phản ứng**: khoảng thấp nhất tới cao nhất một kiểu gene cho được. Có khoảng **rộng**, có khoảng **hẹp**.', '**Norm of reaction**: the range one genotype can give, from lowest to highest. Some traits are **wide**, some **narrow**.') }
          ] },
          { type: 'check', question: mc('b12en-c1', 'explain',
            q('Người Việt trẻ bây giờ cao hơn ông bà mình vài xăng-ti-mét. Trong khoảng thời gian ngắn ấy, gene gần như không đổi. Vậy vì sao cao hơn?', 'Young Vietnamese people today are some centimetres taller than their grandparents. In so short a time genes hardly changed. So why are they taller?'),
            [
              [q('Vì gene chiều cao tự dài ra khi người ta ăn nhiều cơm hơn xưa', 'The genes for height grew longer as people ate more'), q('Đề nói gene có đổi không?', 'Does the question say genes changed?')],
              [q('Vì ăn uống đủ hơn nên nhiều người tới gần mức gene cho phép', 'Better food lets more people get near the most their genes allow'), q('Gene cho một khoảng, môi trường quyết định tới đâu.', 'Genes give a range; surroundings decide how far you get.'), true],
              [q('Vì người thấp đều đã dọn đi hết sang nơi khác để sống rồi', 'All the short people have moved away to live in other places'), q('Có ai đếm thấy chuyện dọn nhà như thế chưa?', 'Has anyone ever counted such a move?')],
              [q('Vì ngày nay ai cũng tập xà đơn nên xương kéo dài ra mãi', 'Everyone now hangs from a bar, and the bones keep stretching'), q('Người lớn đu xà thì xương có dài thêm không?', 'Do adults’ bones grow by hanging?')]
            ],
            q('Vì vậy đủ đạm, đủ canxi, ngủ đủ và vận động ở tuổi đang lớn rất đáng giá. Hết tuổi lớn thì không bù lại được.', 'So enough protein, calcium, sleep and exercise matter while you are growing. Once growth stops, you cannot make it up.'),
            { svg: figC1, alt: q('Người thời trước và người bây giờ.', 'People then and now.') }) },
          { type: 'chain', title: q('Tạo giống mới', 'Making new varieties'), items: [
              { svg: figCross, alt: q('Hai giống lai nhau, con lai cao khoẻ.', 'Two kinds crossed; strong tall hybrids.'), text: q('**Lai giống** gộp điểm tốt. Đời lai đầu thường khoẻ hơn cả bố lẫn mẹ: **ưu thế lai**.', '**Crossing** joins good points. The first hybrids are often stronger than both parents: **hybrid vigour**.') },
              { svg: figMut, alt: q('Chiếu tia, chọn cây thấp, nhân lên.', 'Rays, choose short plants, multiply.'), text: q('**Gây đột biến** bằng tia hay hoá chất, rồi **chọn** vài cây quý trong hàng nghìn cây.', '**Make mutations** with rays or chemicals, then **choose** the few good plants among thousands.') },
              { svg: figMove, alt: q('Gene vi khuẩn vào lúa, sâu đứng ngoài.', 'A bacterial gene in rice; the worm stays out.'), text: q('**Chuyển gene** đưa thẳng một gene của loài khác vào. Phải **thử an toàn** trước khi trồng.', '**Gene transfer** brings in a gene from another species. It needs **safety tests** before planting.') }
          ] },
          { type: 'check', question: mc('b12en-c2', 'predict',
            q('Giống lúa Xanh ruộng nào cũng cho 5 tấn. Giống Cam ruộng tốt cho 9 tấn, ruộng xấu cho 3 tấn. Ruộng nhà cô chua và thiếu nước. Nên chọn giống nào?', 'Blue rice gives 5 tonnes in any field. Orange gives 9 tonnes in good fields and 3 in poor ones. Your aunt’s field is acid and short of water. Which should she choose?'),
            [
              [q('Giống Cam, vì 9 lớn hơn 5', 'Orange, as 9 is more than 5'), q('Con số 9 là ở ruộng nào?', 'In which field was the 9?')],
              [q('Giống nào cũng vậy, vì lúa vẫn là lúa', 'Either one, since rice is just rice'), q('Hai giống ở ruộng xấu cho bao nhiêu?', 'What do the two give in a poor field?')],
              [q('Giống Xanh, vì ruộng xấu vẫn đều', 'Blue, steady even in a poor field'), q('Ở ruộng ấy 5 tấn hơn 3 tấn.', 'In that field, 5 tonnes beats 3.'), true],
              [q('Trộn hai giống để được 14 tấn', 'Mix both to get 14 tonnes'), q('Ruộng có rộng gấp đôi lên không?', 'Does the field get twice as big?')]
            ],
            q('Không có giống tốt nhất cho mọi nơi. Vì vậy giống mới phải trồng thử ở nhiều vùng rồi mới bán rộng rãi.', 'No variety is best everywhere. That is why new ones are tried in many regions before being widely sold.'),
            { svg: figC2, alt: q('Xanh đều nhau, Cam cao thấp; ruộng thiếu nước.', 'Blue even, Orange up and down; a dry field.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figRice, alt: q('Nhiều đời lúa, bát cơm, chữ ST.', 'Generations of rice, a bowl, the letters ST.'), text: q('Gạo **ST25** của Sóc Trăng là kết quả **nhiều năm lai và chọn**. Trồng đúng cách mới ra cơm ngon như vậy.', '**ST25** rice from Soc Trang took **many years of crossing and choosing**. It needs the right care to taste its best.') },
              { svg: figCare, alt: q('Giống, nước, nắng thành ruộng tốt.', 'Variety, water and sun make a good field.'), text: q('**Giống** cho mức cao nhất. **Nước, phân, cách chăm** quyết định đạt tới đâu.', 'The **variety** sets the top level. **Water, feeding and care** decide how close you get.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài tách gene với môi trường cho dễ hiểu. Thật ra hai bên trộn vào nhau: môi trường còn bật, tắt được gene.', 'We separate genes and surroundings to keep it simple. In fact they mix: surroundings can also switch genes on and off.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Gene cộng môi trường; khoảng; lai giống.', 'Genes plus surroundings; a range; crossing.') },
        keyPoints: [
          { svg: figBoth, alt: q('Hai bên.', 'Both.'), text: q('Kiểu hình do gene cùng môi trường.', 'A phenotype comes from genes with surroundings.') },
          { svg: figPlastic, alt: q('Thường biến.', 'Plasticity.'), text: q('Thường biến không đổi gene, không truyền lại.', 'Plasticity leaves genes alone and is not passed on.') },
          { svg: figRange, alt: q('Một khoảng.', 'A range.'), text: q('Gene cho một khoảng, chăm sóc quyết định tới đâu.', 'Genes give a range; care decides how far.') }
        ],
        links: [
          { lesson: 'b12-gene', note: q('Enzyme làm màu lông được đọc ra từ gene.', 'The fur colour enzyme is read from a gene.') },
          { lesson: 'b12-mutation', note: q('Đột biến đổi gene, thường biến thì không.', 'A mutation changes a gene; plasticity does not.') },
          { lesson: 'b12-genetech', note: q('Chuyển gene là một cách tạo giống mới.', 'Gene transfer is one way to make a new variety.') }
        ]
      },
      practice: {
        questions: [
          mc('b12en-p1', 'find-error',
            q('Một bạn viết: “Bố tập tạ nhiều năm, tay to. Vậy con sinh ra sẽ có sẵn cơ tay to.” Bạn nhầm ở đâu?', 'A classmate writes: “Dad has lifted weights for years and has big arms. So his child will be born with big arms.” Where is the slip?'),
            [
              [q('Tập tạ làm cơ nhỏ lại', 'Weights make muscles smaller'), q('Nhìn tay bố sau nhiều năm tập xem?', 'What do Dad’s arms look like after all those years?')],
              [q('Con không nhận gene nào từ bố', 'A child gets no genes from Dad'), q('Một nửa bộ gene của con tới từ đâu?', 'Where does half of a child’s set come from?')],
              [q('Cơ của em bé chỉ do mẹ tạo ra', 'A baby’s muscles are all Mum’s work'), q('Gene làm cơ có cả của bố không?', 'Do muscle genes come from Dad too?')],
              [q('Tập làm cơ to, không đổi gene', 'Training builds muscle, not genes'), q('Tinh trùng không mang theo cơ bắp đã tập.', 'Sperm do not carry trained muscles.'), true]
            ],
            q('Điều bố truyền được là thói quen: con thấy bố tập thì dễ thích vận động theo.', 'What Dad can pass on is a habit: children who see a parent exercise often come to enjoy it.'),
            { svg: figP1, alt: q('Quả tạ, bố và con.', 'A weight, a father and a child.') }),
          mc('b12en-p2', 'what-if',
            q('Thỏ Himalaya có thân trắng; tai, mũi, chân, đuôi đen. Cạo một mảng lông trắng trên lưng rồi giữ chỗ ấy lạnh suốt lúc lông mọc lại. Lông mới sẽ thế nào?', 'A Himalayan rabbit is white with black ears, nose, feet and tail. A patch of white fur is shaved on its back, and the spot is kept cold while fur grows back. What will the new fur be like?'),
            [
              [q('Vẫn trắng, vì gene ở lưng là trắng', 'White: the back has white genes'), q('Tế bào ở lưng và ở tai có gene khác nhau không?', 'Do back cells and ear cells have different genes?')],
              [q('Không mọc lại, vì lạnh làm chết gene', 'None grows: cold kills the genes'), q('Tai thỏ cũng lạnh, lông có mọc không?', 'Its ears are cold too. Do they have fur?')],
              [q('Mọc ra màu đen như ở tai', 'It grows black, like the ears'), q('Mát thì enzyme làm màu chạy được.', 'In the cool, the colour enzyme works.'), true],
              [q('Mọc ra màu xanh vì bị lạnh', 'It grows blue from the cold'), q('Thỏ có gene làm màu xanh không?', 'Has a rabbit genes for blue?')]
            ],
            q('Khi hết chườm, lông thay lứa sau lại trắng. Gene vẫn như cũ.', 'Once the cold pack is gone, the next coat is white again. The genes never changed.'),
            { svg: figP2, alt: q('Con thỏ và cục nước đá.', 'A rabbit and an ice block.') }),
          mc('b12en-p3', 'explain',
            q('Khay rau mầm để trong tủ tối thì vàng và cao lêu nghêu. Đem ra chỗ sáng vài ngày, chúng xanh lại. Sao biết đó không phải đột biến?', 'Sprouts kept in a dark cupboard are yellow and spindly. After a few days in the light they turn green. How do we know it was not a mutation?'),
            [
              [q('Vì đột biến thì bao giờ cũng làm cho cây chết ngay lập tức', 'Because a mutation always kills a plant there and then'), q('Nho không hạt là đột biến, cây ấy còn sống không?', 'Seedless grapes are mutants. Are those vines alive?')],
              [q('Vì cả khay cùng đổi, rồi đổi lại theo ánh sáng, gene vẫn thế', 'The whole tray changed, and changed back, with the light'), q('Đột biến thì hiếm, ngẫu nhiên và không tự quay lại như vậy.', 'Mutations are rare, random and do not switch back like that.'), true],
              [q('Vì rau mầm còn nhỏ quá nên trong tế bào chưa có gene nào', 'Sprouts are too young to have any genes in their cells yet'), q('Hạt có DNA từ lúc nào?', 'When does a seed first have DNA?')],
              [q('Vì đột biến chỉ xảy ra ở động vật, còn cây cối thì không', 'Mutations happen in animals and never in plants'), q('Nho không hạt, cam không hạt từ đâu ra?', 'Where did seedless grapes and oranges come from?')]
            ],
            q('Cây trong tối dồn sức vươn cao để tìm ánh sáng, chưa vội làm chất xanh. Đó là cách thích nghi khôn ngoan.', 'In the dark a plant puts its effort into reaching up for light and does not bother with green yet. It is a clever way to cope.'),
            { svg: figP3, alt: q('Rau mầm trong tối và ngoài sáng.', 'Sprouts in the dark and in the light.') }),
          {
            id: 'b12en-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giống lúa bố cho 52 tạ mỗi hecta, giống mẹ cho 60 tạ. Con lai cho 70 tạ. Con lai vượt mức trung bình của bố mẹ bao nhiêu tạ?', 'The father rice gives 52 quintals per hectare, the mother 60. Their hybrid gives 70. By how many quintals does it beat the average of its parents?'),
            figure: { svg: figP4, alt: q('Hai giống lúa và con lai.', 'Two kinds of rice and their hybrid.') },
            answer: 14, tolerance: 0, unit: q('tạ', 'quintals'),
            commonErrors: [
              { value: 10, feedback: q('Đó là so với giống mẹ thôi.', 'That compares it with the mother alone.') },
              { value: 18, feedback: q('Đó là so với giống bố thôi.', 'That compares it with the father alone.') }
            ],
            wrongFeedback: q('Tìm mức trung bình của bố và mẹ trước.', 'First find the average of the two parents.'),
            hint: q('Lấy 70 trừ mức trung bình ấy.', 'Take that average from 70.'),
            explain: q('Trung bình: (52 + 60) : 2 = 56. 70 − 56 = 14.', 'Average: (52 + 60) : 2 = 56. 70 − 56 = 14.')
          },
          {
            id: 'b12en-p5', type: 'order', kind: 'predict',
            prompt: q('Người ta tạo giống mới bằng tia phóng xạ thế nào? Xếp các bước.', 'How is a new variety made with radiation? Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chiếu tia lên hạt giống', 'Expose the seeds to rays') },
              { text: q('Gieo hàng nghìn hạt ấy', 'Sow thousands of those seeds') },
              { text: q('Chọn vài cây có nét quý', 'Choose the few plants with a good trait') },
              { text: q('Trồng nhiều đời, thử ở nhiều nơi', 'Grow for generations and test in many places') }
            ],
            wrongFeedback: q('Có biết trước hạt nào sẽ cho cây quý không?', 'Can you tell beforehand which seed will be good?'),
            hint: q('Chiếu, gieo, chọn, trồng thử.', 'Expose, sow, choose, test.'),
            explain: q('Hạt chiếu tia không thành chất phóng xạ. Phần lớn đột biến có hại, nên phải gieo rất nhiều mới gặp cây quý.', 'The seeds do not become radioactive. Most mutations are harmful, so a great many must be sown to find a good one.')
          },
          mc('b12en-p6', 'compute',
            q('Một giống lúa chăm tốt nhất cho 80 tạ mỗi hecta. Ruộng nhà chú cùng giống ấy được 60 tạ. Chú đã đạt bao nhiêu phần trăm sức của giống?', 'With the best care a rice variety gives 80 quintals per hectare. Your uncle’s field of the same kind gives 60. What per cent of its potential did he reach?'),
            [
              [q('75%', '75%'), q('60 : 80 = 75%.', '60 : 80 = 75%.'), true],
              [q('60%', '60%'), q('60 là số tạ. Trên tổng bao nhiêu?', '60 is quintals. Out of how many?')],
              [q('20%', '20%'), q('Đó là số tạ còn thiếu.', 'That is the quintals still missing.')],
              [q('140%', '140%'), q('Con đang cộng hai số.', 'You added the two numbers.')]
            ],
            q('Phần còn thiếu không cần đổi giống: đổi cách tưới, bón và lịch gieo có thể lấy lại được nhiều.', 'The rest does not need a new variety: better watering, feeding and sowing dates can win much of it back.'),
            { svg: figP6, alt: q('Mức cao nhất và mức nhà chú đạt.', 'The top level and what uncle reached.') })
        ]
      },
      apply: {
        intro: q('Con bò cho ít sữa, hai cái bánh, và người bạn nản lòng.', 'A cow with little milk, two cakes, and a friend losing heart.'),
        questions: [
          mc('b12en-a1', 'real-world',
            q('Bác mua bò sữa giống ngoại, bên bán nói mỗi ngày 30 lít. Về nhà chuồng nóng, cỏ ít, bò chỉ cho 12 lít. Bác nói: “Bị lừa giống giả rồi.” Con góp ý gì?', 'Your uncle buys a foreign dairy cow said to give 30 litres a day. At home the shed is hot and grass is short, and she gives 12. “They sold me a fake breed,” he says. What do you suggest?'),
            [
              [q('Làm mát chuồng, cho ăn uống đủ một thời gian rồi mới xét', 'Cool the shed and feed her well for a while, then judge'), q('Giống ấy quen xứ lạnh, nóng và đói thì sữa giảm mạnh.', 'That breed is used to the cold; heat and hunger cut milk.'), true],
              [q('Trả bò ngay, vì giống thật thì ở đâu cũng phải cho đủ 30 lít', 'Send her back now: a real one gives 30 litres anywhere'), q('Con số 30 lít đo ở chỗ nóng hay chỗ mát?', 'Was the 30 litres measured in heat or in the cool?')],
              [q('Tiêm thuốc kích sữa thật nhiều cho đủ số lít đã hứa', 'Inject plenty of milk hormone to reach the promised litres'), q('Con bò đang thiếu ăn, ép thêm thì nó ra sao?', 'She is short of food. What if she is pushed harder?')],
              [q('Cứ để vậy, sang năm gene của bò tự quen với trời nóng', 'Leave her, as by next year her genes will suit the heat'), q('Gene của một con bò có đổi theo thời tiết không?', 'Do one cow’s genes change with the weather?')]
            ],
            q('Nhiều nơi lai bò ngoại với bò địa phương: ít sữa hơn một chút nhưng chịu nóng, ít bệnh, người nuôi lời hơn.', 'Many places cross foreign cows with local ones: a little less milk, but they stand the heat, fall ill less and earn the farmer more.'),
            { svg: figA1, alt: q('Bò sữa, nắng nóng và nước.', 'A dairy cow, hot sun and water.') }),
          mc('b12en-a2', 'connect',
            q('Cùng một công thức, cùng một mẻ bột. Lò này nhỏ lửa, bánh vàng và xẹp. Lò kia to lửa, bánh nâu và nở cao. Giống ý nào trong bài?', 'One recipe, one batch of dough. In a cool oven the cakes come out pale and flat; in a hot one, brown and high. Which idea here is like that?'),
            [
              [q('Lai hai giống để gộp điểm tốt', 'Crossing to join good points'), q('Có hai công thức được trộn vào nhau không?', 'Were two recipes mixed?')],
              [q('Chiếu tia để có tính trạng lạ', 'Rays that make odd traits'), q('Có ai sửa công thức không?', 'Did anyone alter the recipe?')],
              [q('Đưa gene của loài khác vào cây trồng', 'A gene from another species'), q('Có thêm nguyên liệu lạ nào không?', 'Was some strange ingredient added?')],
              [q('Cùng gene, khác nơi sống thì khác', 'Same genes, another place, another look'), q('Công thức là gene, lò là môi trường.', 'The recipe is the genes; the oven, the surroundings.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bánh đã nướng thì xong, còn cây và con vật vẫn đổi được khi chỗ sống thay đổi.', 'The picture breaks at one point: a baked cake is finished, while plants and animals can still change as their surroundings do.'),
            { svg: figA2, alt: q('Công thức và hai cái bánh khác nhau.', 'A recipe and two different cakes.') }),
          {
            id: 'b12en-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con được điểm kém rồi nói: “Mình dốt là do gene, học làm gì cho mệt.” Con nói với bạn thế nào?', 'Your friend gets a poor mark and says: “I am stupid because of my genes. Why bother?” What do you say?'),
            figure: { svg: figA3, alt: q('Người bạn, bài kiểm tra và gene.', 'A friend, a test paper and genes.') },
            points: [
              q('Gene chỉ cho một khoảng, không định sẵn điểm số.', 'Genes give a range; they do not fix your marks.'),
              q('Cách học, giấc ngủ và luyện tập đổi được rất nhiều.', 'How you study, sleep and practise changes a lot.'),
              q('Thử một thay đổi nhỏ trong hai tuần rồi xem lại.', 'Try one small change for two weeks, then look again.')
            ],
            model: q('Mình không nghĩ vậy. Gene chỉ cho một khoảng thôi, còn tới đâu là do mình học ra sao, ngủ đủ không, có ai chỉ không. Bài này bạn sai mấy câu cùng một chỗ, mình cũng từng vướng chỗ đó. Chiều nào mình cũng làm chung ba bài, hai tuần nữa xem lại nha. Nếu vẫn khó thì tụi mình hỏi cô.', 'I do not think so. Genes just give a wide range; how far we get depends on how we study, whether we sleep enough and who helps. You slipped in the same place a few times, and I got stuck there once too. Let us do three problems together each afternoon and look again in two weeks. If it is still hard, we will ask the teacher.'),
            explain: q('Có bạn học khó vì mắt kém, tai kém hay chứng khó đọc. Nói với bố mẹ, thầy cô để được giúp đúng cách, đó không phải là dốt.', 'Some children struggle because of poor sight, poor hearing or dyslexia. Tell parents or teachers to get the right help; it is not stupidity.')
          }
        ],
        mission: q('Hỏi ông bà, cô chú trồng cây hay nuôi con gì: có giống nào ở chỗ này tốt mà mang sang chỗ khác lại kém không? Vì sao? Ghi lại một câu chuyện.', 'Ask relatives who grow plants or keep animals: was some variety good in one place and poor in another? Why? Write down one story.')
      },
      review: {
        cards: [
          { id: 'b12en-r1', front: q('Thường biến là gì?', 'What is phenotypic plasticity?'), back: q('Cùng gene mà đổi kiểu hình theo môi trường.', 'One genotype changing its look with surroundings.') },
          { id: 'b12en-r2', front: q('Thường biến có truyền cho con không?', 'Is plasticity inherited?'), back: q('Không, vì gene không đổi.', 'No, since genes do not change.') },
          { id: 'b12en-r3', front: q('Mức phản ứng là gì?', 'What is a norm of reaction?'), back: q('Khoảng kiểu hình mà một kiểu gene cho được.', 'The range of looks one genotype can give.') },
          { id: 'b12en-r4', front: q('Ưu thế lai là gì?', 'What is hybrid vigour?'), back: q('Con lai khoẻ hơn cả bố lẫn mẹ.', 'A hybrid stronger than both parents.') },
          { id: 'b12en-r5', front: q('Kể ba cách tạo giống mới.', 'Name three ways to make a new variety.'), back: q('Lai, gây đột biến, chuyển gene.', 'Crossing, making mutations, gene transfer.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
