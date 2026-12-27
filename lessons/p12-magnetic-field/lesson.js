/* Lesson: p12-magnetic-field — Từ trường, đường sức từ, quy tắc nắm tay phải (Vật lí 12, Chương III, Bài 14). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-magnetic-field/field-lab'].model, D = M.draw;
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
  function bar(x, y) { return tile(x - 48, y - 17, 48, 34, RED) + tile(x, y - 17, 48, 34, '#2563eb') + big(x - 24, y + 9, 'N', '#fff', 24) + big(x + 24, y + 9, 'S', '#fff', 24); }
  function rab(x, y) { return tile(x - 48, y - 17, 48, 34, '#2563eb') + tile(x, y - 17, 48, 34, RED) + big(x - 24, y + 9, 'S', '#fff', 24) + big(x + 24, y + 9, 'N', '#fff', 24); }
  function compass(x, y, dx, dy, r) { r = r || 24; var k = r - 7; return dot(x, y, r, '#fff') + path('M' + x + ',' + y + ' L' + (x + dx * k) + ',' + (y + dy * k), RED, 7) + path('M' + x + ',' + y + ' L' + (x - dx * k) + ',' + (y - dy * k), '#64748b', 7); }
  function loop(x, y, rx, ry, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + (c || '#0f766e') + '" stroke-width="4"/>'; }
  function coil(x, y) { return [0, 1, 2, 3, 4].map(function (i) { return loop(x - 32 + i * 16, y, 9, 26, '#b45309'); }).join(''); }
  function phone(x, y) { return tile(x - 26, y - 46, 52, 92, '#1e293b') + tile(x - 20, y - 36, 40, 68, '#fff'); }
  function brick(x, y, c) { return tile(x - 15, y - 14, 30, 28, c); }

  var figHook = card(phone(72, 62) + compass(72, 60, 0, -1, 17) + go(120, 62, 152, 62, INK) + phone(204, 62) + compass(204, 60, 0.86, 0.5, 17) + brick(256, 62, '#64748b') + big(338, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSource = card(bar(76, 62) + sep(150) + path('M212,14 V110', '#b45309', 9) + go(236, 96, 236, 30, INK) + sep(276) + coil(336, 62), 124);
  var figNeedle = card(rab(76, 62) + go(136, 62, 190, 62, '#0f766e') + compass(232, 62, 1, 0) + sep(282) + compass(336, 62, 0, -1, 32), 124);
  var figEarth = card(dot(110, 62, 34, '#60a5fa') + loop(48, 62, 28, 36) + loop(172, 62, 28, 36) + sep(232) + compass(306, 62, 0, -1, 38), 124);

  /* learning part 2 */
  var figLines = card(loop(200, 32, 84, 21) + loop(200, 92, 84, 21) + bar(200, 62) + go(196, 12, 212, 12, '#0f766e') + go(196, 112, 212, 112, '#0f766e'), 126);
  var figWire = card(path('M92,12 V112', '#b45309', 10) + go(118, 104, 118, 76, INK) + loop(92, 52, 62, 15) + sep(196) + loop(294, 62, 22, 22) + loop(294, 62, 46, 46) + dot(294, 62, 9, '#b45309') + go(298, 16, 286, 16, '#0f766e'), 126);
  var figCoil = card(coil(88, 62) + go(140, 62, 176, 62, '#0f766e') + path('M192,54 H214 M192,70 H214', INK, 6) + rab(304, 62), 124);

  /* learning part 3 */
  var figScan = card(dot(96, 62, 46, '#e2e8f0') + dot(96, 62, 27, '#fff') + tile(60, 70, 150, 13, '#38bdf8') + dot(128, 56, 11, '#fcd9b6') + path('M142,60 H200', INK, 9) + sep(238) + coil(308, 62), 124);
  var figTurtle = card('<path d="M20,34 H238 V112 H20 Z" fill="#7dd3fc"/>' + '<ellipse cx="112" cy="72" rx="38" ry="22" fill="#16a34a" stroke="' + INK + '" stroke-width="3"/>' + dot(160, 66, 11, '#86efac') + path('M92,92 L78,106 M132,92 L142,106', '#166534', 8) + sep(256) + compass(326, 62, 0.7, -0.7, 34), 124);

  /* questions */
  var figC1 = card(path('M20,62 H184', '#b45309', 9) + tile(28, 84, 48, 24, '#facc15') + compass(120, 62, 1, 0, 27) + big(326, 84, '?', RED, 54), 126);
  var figC2 = card(path('M76,14 V110', '#b45309', 10) + path('M176,14 V110', '#b45309', 10) + go(52, 96, 52, 30, INK) + go(200, 96, 200, 30, INK) + go(92, 62, 118, 62, RED) + go(160, 62, 134, 62, RED) + big(326, 84, '?', RED, 54), 126);
  var figP1 = card(bar(116, 82) + path('M66,60 Q116,-2 166,60', '#0f766e', 5) + dot(66, 58, 6, INK) + dot(166, 58, 6, INK) + big(326, 84, '?', RED, 54), 126);
  var figP2 = card(bar(100, 62) + path('M100,18 V106', INK, 4) + go(164, 62, 196, 62, INK) + big(326, 84, '?', RED, 54), 126);
  var figP3 = card(bar(116, 62) + [[40, 26], [76, 18], [116, 14], [156, 18], [192, 26], [40, 98], [76, 106], [116, 110], [156, 106], [192, 98], [30, 62], [202, 62]].map(function (p) { return dot(p[0], p[1], 4, '#475569'); }).join('') + big(326, 84, '?', RED, 54), 126);
  var figP4 = card(go(60, 104, 60, 30, BLUE) + go(60, 104, 158, 104, RED) + big(28, 72, '30', BLUE, 24) + big(112, 84, '40', RED, 24) + dot(60, 104, 6, INK) + big(326, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 73, 'A', INK, 44) + sep(130) + big(196, 73, 'B', INK, 44) + sep(262) + big(328, 73, 'C', INK, 44), 124);
  var figP6 = card(tile(28, 26, 72, 72, '#ccfbf1') + big(64, 72, '24', INK, 28) + tile(132, 30, 64, 64, '#f0fdfa') + big(164, 72, '6', INK, 28) + big(326, 84, '?', RED, 54), 126);
  var figA1 = card(man(66) + '<path d="M66,70 L55,58 Q52,48 60,50 L66,55 L72,50 Q80,48 77,58 Z" fill="#ef4444"/>' + sep(122) + phone(180, 62) + dot(180, 62, 13, '#94a3b8') + big(326, 84, '?', RED, 54), 126);
  var figA2 = card(go(28, 28, 74, 34, BLUE) + go(28, 62, 74, 62, BLUE) + go(28, 98, 74, 88, BLUE) + go(98, 44, 128, 50, BLUE) + go(98, 56, 128, 60, BLUE) + go(98, 72, 128, 70, BLUE) + go(98, 86, 128, 80, BLUE) + go(154, 62, 206, 62, BLUE) + big(326, 84, '?', RED, 54), 126);
  var figA3 = card(kid(62, 40, 1) + balls([[122, 40], [142, 40], [162, 40], [122, 60], [142, 60], [162, 60], [132, 80], [152, 80]], '#94a3b8', 9) + big(326, 84, '?', RED, 54), 126);
  var figSummary = card(loop(110, 34, 72, 19) + loop(110, 90, 72, 19) + bar(110, 62) + sep(216) + loop(302, 62, 22, 22) + loop(302, 62, 46, 46) + dot(302, 62, 9, '#b45309'), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-magnetic-field',
    version: 1,
    minutes: 45,
    summary: q('Quanh nam châm và quanh dòng điện đều có từ trường. Con học cách vẽ nó ra giấy và dùng bàn tay phải để tìm chiều.', 'There is a magnetic field around magnets and around currents. Learn to draw it on paper and to find its direction with your right hand.'),
    terms: [q('từ trường', 'magnetic field'), q('đường sức từ', 'magnetic field lines'), q('quy tắc nắm tay phải', 'right-hand grip rule')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack THPT Official', verified: '2026-12-27', title: q('Vật lí 12, Bài 14: Từ trường', 'Grade 12 physics: magnetic field (Vietnamese)'), url: 'https://www.youtube.com/watch?v=4RbPbBOBkcY' },
      { kind: 'video', lang: 'en', source: 'FuseSchool - Global Education', verified: '2026-12-27', title: q('Dòng điện và từ trường (tiếng Anh)', 'Current & Magnetic Fields'), url: 'https://www.youtube.com/watch?v=oEEYMhPY5tY' }
    ],
    steps: {
      hook: {
        scenario: q('Đi dã ngoại, con mở la bàn trên điện thoại. Hai máy đứng cạnh nhau mà chỉ hai hướng khác nhau. Máy của con đang gắn ốp lưng có miếng hít.', 'On a hike you open the compass on your phone. Two phones side by side point different ways. Yours has a snap-on magnetic case.'),
        prompt: q('Vì sao máy của con chỉ sai?', 'Why is your phone wrong?'),
        figure: { svg: figHook, alt: q('Hai điện thoại chỉ hai hướng.', 'Two phones pointing two ways.') },
        options: [
          { text: q('Miếng hít có từ trường chồng thêm vào', 'The snap-on part adds its own field') },
          { text: q('Miếng hít chặn mất sóng điện thoại', 'The snap-on part blocks the signal') },
          { text: q('Máy hết pin nên la bàn quay chậm', 'The low battery slows its compass') }
        ],
        answer: 2,
        reveal: q('Trong điện thoại có cảm biến đo từ trường. Nó cần đo từ trường yếu của Trái Đất, nhưng miếng nam châm ở ốp lưng nằm sát bên, mạnh hơn nhiều. Hai từ trường chồng lên nhau, nên máy chỉ theo hướng tổng cộng. Tháo ốp ra rồi thử lại.', 'Inside the phone is a sensor for magnetic fields. It looks for Earth’s weak field, but the magnet in the case sits right beside it and is far stronger. The two fields add up, so the phone shows the direction of the total. Take the case off and try again.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-magnetic-field/field-lab',
        tasks: [
          { id: 'p12mf-t1', auto: true, text: q('Mở Hút hay đẩy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Pull or push. Get 4 cases right on the first guess.') },
          { id: 'p12mf-t2', auto: true, text: q('Mở Nắm tay phải. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Right-hand grip. Get 4 cases right on the first guess.') },
          { id: 'p12mf-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong nhà con có những chỗ nào giấu nam châm?', 'Answer for yourself, then tick: where in your home are magnets hidden?') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Từ trường từ đâu ra', 'Where a field comes from'), items: [
              { svg: figSource, alt: q('Nam châm, dây có dòng điện, cuộn dây.', 'A magnet, a wire with current, a coil.'), text: q('**Từ trường** có quanh **nam châm** và quanh **dòng điện**. Nó tác dụng lực lên nam châm và dòng điện khác đặt trong đó.', 'A **magnetic field** surrounds **magnets** and **currents**. It pushes on other magnets and currents placed in it.') },
              { svg: figNeedle, alt: q('La bàn đặt cạnh cực Bắc của nam châm.', 'A compass beside the north pole of a magnet.'), text: q('Hướng của từ trường tại một điểm là hướng **cực Bắc của kim la bàn** chỉ ở đó.', 'The field’s direction at a point is where the **north end of a compass** points there.') },
              { svg: figEarth, alt: q('Trái Đất có từ trường; la bàn chỉ bắc.', 'Earth has a field; a compass points north.'), text: q('**Trái Đất** cũng là một nam châm lớn, nhưng từ trường ở mặt đất khá yếu.', '**Earth** is a giant magnet too, though its field at the ground is quite weak.') }
          ] },
          { type: 'check', question: mc('p12mf-c1', 'predict',
            q('Đặt la bàn ngay dưới một sợi dây đồng, kim nằm song song với dây. Con đóng mạch, dòng điện chạy trong dây. Kim la bàn thế nào?', 'A compass lies just under a copper wire, its needle along the wire. You close the circuit and current flows. What does the needle do?'),
            [
              [q('Nằm yên, vì đồng không hút kim', 'It stays put, as copper is not magnetic'), q('Khi có dòng điện, quanh dây xuất hiện gì?', 'With a current on, what appears around the wire?')],
              [q('Quay lệch, rồi dừng ở hướng khác', 'It swings and settles in a new line'), q('Dòng điện sinh ra từ trường kéo kim quay.', 'The current makes a field that turns the needle.'), true],
              [q('Quay tròn mãi cho tới lúc hết pin', 'It spins round and round until the cell dies'), q('Từ trường của dòng không đổi có xoay vòng không?', 'Does the field of a steady current rotate?')],
              [q('Bật dính chặt lên sợi dây đồng', 'It jumps up and sticks to the copper'), q('Từ trường này đẩy kim đi, hay xoay kim?', 'Does this field pull the needle, or turn it?')]
            ],
            q('Năm 1820, Oersted thấy chuyện này ngay trong giờ giảng. Từ đó người ta biết điện và từ có liên quan.', 'In 1820 Oersted noticed this during a lecture. That is how people learned electricity and magnetism are linked.'),
            { svg: figC1, alt: q('La bàn dưới sợi dây nối pin.', 'A compass under a wire joined to a cell.') }) },
          { type: 'chain', title: q('Vẽ từ trường', 'Drawing a field'), items: [
              { svg: figLines, alt: q('Đường sức khép kín quanh nam châm.', 'Closed field lines round a magnet.'), text: q('**Đường sức từ** khép kín, ở ngoài đi từ cực Bắc sang cực Nam. Vẽ **dày** là từ trường **mạnh**.', '**Field lines** are closed; outside they run from north to south. **Dense** lines mean a **strong** field.') },
              { svg: figWire, alt: q('Vòng tròn quanh dây dẫn thẳng.', 'Circles round a straight wire.'), text: q('Quanh **dây thẳng** là các vòng tròn. Nắm tay phải, ngón cái theo dòng điện thì bốn ngón chỉ chiều.', 'Round a **straight wire** they are circles. Right hand gripping, thumb along the current: fingers show the direction.') },
              { svg: figCoil, alt: q('Cuộn dây giống thanh nam châm.', 'A coil resembles a bar magnet.'), text: q('**Cuộn dây** có dòng điện giống một thanh nam châm có hai cực. Ngắt điện là mất từ trường.', 'A **coil** with current is like a bar magnet with two poles. Cut the current and the field is gone.') }
          ] },
          { type: 'check', question: mc('p12mf-c2', 'explain',
            q('Hai dây đồng song song có dòng điện cùng chiều thì xích lại gần nhau, dù đồng không phải nam châm. Vì sao?', 'Two parallel copper wires with currents the same way draw together, though copper is no magnet. Why?'),
            [
              [q('Điện tích của hai dây trái dấu nhau', 'The two wires carry opposite charges'), q('Dây đang dẫn điện có thừa electron không?', 'Does a wire carrying current have spare electrons?')],
              [q('Dây nóng lên nên không khí hút vào', 'Hot wires make the air suck them in'), q('Tắt điện mà dây còn nóng thì chúng còn hút không?', 'Once off but still hot, do they still pull?')],
              [q('Mỗi dây nằm trong từ trường dây kia', 'Each sits in the field of the other'), q('Từ trường của dây này tác dụng lực lên dòng điện ở dây kia.', 'The field of one pushes on the current in the other.'), true],
              [q('Trọng lực của hai sợi dây kéo nhau', 'Gravity between the wires pulls them'), q('Đổi chiều một dòng thì chúng đẩy nhau. Trọng lực có đẩy không?', 'Reverse one current and they repel. Can gravity repel?')]
            ],
            q('Trong dây điện nhà mình, hai dòng luôn ngược chiều nên đẩy nhau, nhưng lực quá nhỏ để thấy.', 'In your home cables the two currents run opposite ways and repel, but far too weakly to notice.'),
            { svg: figC2, alt: q('Hai dây có dòng cùng chiều.', 'Two wires with currents the same way.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figScan, alt: q('Người nằm trong máy MRI; cuộn dây lớn.', 'A person in an MRI scanner; a large coil.'), text: q('**Máy MRI** dùng cuộn dây tạo từ trường mạnh gấp hàng chục nghìn lần Trái Đất. Phải bỏ hết đồ kim loại ở ngoài.', 'An **MRI scanner** uses coils for a field tens of thousands of times Earth’s. All metal stays outside.') },
              { svg: figTurtle, alt: q('Rùa biển và la bàn.', 'A sea turtle and a compass.'), text: q('**Rùa biển** và nhiều loài chim cảm được từ trường Trái Đất, nhờ vậy tìm được đường qua đại dương.', '**Sea turtles** and many birds can sense Earth’s field, which helps them find their way across oceans.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Đường sức từ là hình ta vẽ ra để dễ thấy. Từ trường có ở mọi điểm, kể cả khoảng trống giữa hai đường.', 'Field lines are pictures we draw to help us see. The field is at every point, even in the gaps between lines.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đường sức của nam châm và của dây thẳng.', 'Field lines of a magnet and of a straight wire.') },
        keyPoints: [
          { svg: figSource, alt: q('Nam châm và dòng điện.', 'Magnets and currents.'), text: q('Từ trường có quanh nam châm và quanh dòng điện.', 'Magnets and currents both have fields.') },
          { svg: figLines, alt: q('Đường khép kín.', 'Closed lines.'), text: q('Đường sức khép kín; ở ngoài đi từ Bắc sang Nam.', 'Lines are closed; outside, north to south.') },
          { svg: figWire, alt: q('Nắm tay phải.', 'Right-hand grip.'), text: q('Ngón cái theo dòng điện, bốn ngón theo từ trường.', 'Thumb along the current, fingers along the field.') }
        ],
        links: [
          { lesson: 'p7-magnet', note: q('Hai cực của nam châm và cách chúng hút, đẩy.', 'The two poles of a magnet and how they pull and push.') },
          { lesson: 'p7-electromagnet', note: q('Cuộn dây quấn quanh lõi sắt thành nam châm điện.', 'A coil round an iron core becomes an electromagnet.') }
        ]
      },
      practice: {
        questions: [
          mc('p12mf-p1', 'find-error',
            q('Vy vẽ đường sức từ của thanh nam châm: đi ra ở cực Bắc, uốn cong, tới cực Nam thì dừng hẳn. Hình còn thiếu gì?', 'Vy draws a field line of a bar magnet: it leaves the north pole, bends round and stops dead at the south pole. What is missing?'),
            [
              [q('Phải vẽ thành đường thật thẳng', 'It should be perfectly straight'), q('Rắc mạt sắt, con thấy đường thẳng hay cong?', 'With iron filings, do you see straight lines or curves?')],
              [q('Phải đi từ cực Nam ra cực Bắc', 'It should leave the south pole instead'), q('Ở ngoài nam châm, cực Bắc của la bàn chỉ về cực nào?', 'Outside, which pole does a compass’s north end point to?')],
              [q('Phải cắt ngang đường bên cạnh', 'It should cross the line beside it'), q('Nếu hai đường cắt nhau, la bàn ở đó chỉ hướng nào?', 'If two lines crossed, which way would a compass point there?')],
              [q('Đoạn đi tiếp trong lòng nam châm', 'The part running back inside it'), q('Đường sức từ khép kín: bên trong đi từ Nam về Bắc.', 'Field lines close up: inside they run from south to north.'), true]
            ],
            q('Điện trường thì khác: đường sức bắt đầu ở điện tích dương, kết thúc ở điện tích âm.', 'Electric fields differ: their lines start on positive charges and end on negative ones.'),
            { svg: figP1, alt: q('Nam châm và một đường cong dừng ở hai cực.', 'A magnet and a curve that stops at each pole.') }),
          mc('p12mf-p2', 'what-if',
            q('Cưa đôi một thanh nam châm ngay chỗ giữa cực Bắc và cực Nam. Con được gì?', 'You saw a bar magnet in two, right between north and south. What do you get?'),
            [
              [q('Một nửa chỉ có Bắc, một nửa chỉ có Nam', 'One half all north, the other all south'), q('Đã ai tìm thấy một cực từ đứng một mình chưa?', 'Has anyone ever found a single pole on its own?')],
              [q('Hai mẩu sắt thường, mất hết từ tính', 'Two plain bits of iron, no longer magnetic'), q('Vết cưa có làm rối các nam châm tí hon bên trong không?', 'Does the cut scramble the tiny magnets inside?')],
              [q('Hai nam châm, mẩu nào cũng đủ hai cực', 'Two magnets, each with both poles'), q('Bên trong là vô số nam châm tí hon xếp cùng hướng.', 'Inside, countless tiny magnets line up the same way.'), true],
              [q('Một nam châm và một mẩu nhựa', 'One magnet and one lump of plastic'), q('Vật liệu có đổi khi bị cưa không?', 'Does sawing change the material?')]
            ],
            q('Cưa tiếp bao nhiêu lần cũng vậy, tới từng nguyên tử vẫn đủ hai cực.', 'Keep sawing and it stays true: even a single atom has both poles.'),
            { svg: figP2, alt: q('Thanh nam châm và đường cưa.', 'A bar magnet and a saw line.') }),
          mc('p12mf-p3', 'explain',
            q('Rắc mạt sắt lên tờ giấy phủ trên nam châm, gõ nhẹ. Mạt sắt xếp thành những đường cong. Vì sao chúng xếp hàng?', 'Sprinkle iron filings on paper over a magnet and tap it. The filings line up in curves. Why do they line up?'),
            [
              [q('Trên giấy có sẵn các rãnh nhỏ', 'The paper has tiny grooves in it'), q('Xoay nam châm đi, hình có đổi theo không?', 'Turn the magnet: does the pattern follow?')],
              [q('Mỗi hạt thành một nam châm nhỏ', 'Every bit becomes a small magnet'), q('Chúng xoay theo từ trường rồi nối đuôi nhau.', 'They turn along the field and link end to end.'), true],
              [q('Chúng bị gió từ tay thổi thành hàng', 'Air from your hand blows them in rows'), q('Làm trong hộp kín có còn hình đó không?', 'Would it still happen in a closed box?')],
              [q('Hạt nhẹ thì tự tránh xa hạt nặng', 'Light bits avoid the heavy ones'), q('Không có nam châm thì gõ giấy có ra hình không?', 'Without a magnet, does tapping make a pattern?')]
            ],
            q('Bọc nam châm trong túi nylon trước khi thử. Mạt sắt dính thẳng vào nam châm rất khó gỡ.', 'Wrap the magnet in a plastic bag first. Filings stuck straight on a magnet are very hard to remove.'),
            { svg: figP3, alt: q('Nam châm và mạt sắt quanh nó.', 'A magnet with filings around it.') }),
          {
            id: 'p12mf-p4', type: 'numeric', kind: 'compute',
            prompt: q('Tại chỗ đặt la bàn, từ trường Trái Đất là 30 µT hướng bắc, từ trường của một dây điện là 40 µT hướng đông. Từ trường tổng cộng là bao nhiêu µT?', 'Where a compass sits, Earth’s field is 30 µT to the north and a wire’s field is 40 µT to the east. What is the total field, in µT?'),
            figure: { svg: figP4, alt: q('Hai mũi tên vuông góc.', 'Two arrows at a right angle.') },
            answer: 50, tolerance: 0, unit: q('µT', 'µT'),
            commonErrors: [
              { value: 70, feedback: q('Hai mũi tên có cùng hướng để cộng thẳng không?', 'Do the arrows point the same way, so you can just add?') },
              { value: 10, feedback: q('Hai mũi tên có ngược hướng để trừ không?', 'Do the arrows point opposite ways, so you can subtract?') }
            ],
            wrongFeedback: q('Vẽ hai mũi tên, rồi vẽ đường chéo hình chữ nhật.', 'Draw both arrows, then the diagonal of the rectangle.'),
            hint: q('Dùng định lí Pythagoras.', 'Use Pythagoras.'),
            explain: q('30² + 40² = 2500 = 50². La bàn chỉ lệch hẳn về phía đông, nên đừng đặt la bàn cạnh dây điện.', '30² + 40² = 2500 = 50². The compass swings well to the east, so keep it away from cables.')
          },
          {
            id: 'p12mf-p5', type: 'order', kind: 'predict',
            prompt: q('Con muốn vẽ một đường sức từ quanh nam châm bằng một la bàn nhỏ. Xếp thứ tự các bước.', 'You want to draw one field line round a magnet with a small compass. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đặt nam châm lên giấy, tô viền quanh nó', 'Lay the magnet on paper and trace round it') },
              { text: q('Đặt la bàn sát cực Bắc, chấm chỗ đầu kim chỉ', 'Set the compass by the north pole; dot where it points') },
              { text: q('Dời la bàn tới chấm mới, chấm tiếp, lặp lại', 'Move the compass to the new dot, mark again, repeat') },
              { text: q('Tới cực Nam, nối các chấm, vẽ mũi tên', 'At the south pole, join the dots and add an arrow') }
            ],
            wrongFeedback: q('Chấm đầu tiên nằm ở đâu?', 'Where does the first dot go?'),
            hint: q('Tô viền, chấm đầu, dời dần, nối lại.', 'Trace, first dot, move along, join up.'),
            explain: q('Làm lại từ vài điểm khác nhau quanh cực Bắc, con có cả một bức tranh từ trường.', 'Repeat from a few other spots around the north pole and you have a whole picture of the field.')
          },
          mc('p12mf-p6', 'compute',
            q('Từ trường càng mạnh, đường sức vẽ càng dày. Ô thứ nhất rộng 4 cm² có 24 đường đi qua, ô thứ hai rộng 3 cm² có 6 đường. Ô thứ nhất mạnh gấp mấy?', 'The stronger the field, the denser its lines. Square one, 4 cm², has 24 lines through it; square two, 3 cm², has 6. How many times stronger is square one?'),
            [
              [q('Gấp 3 lần', '3 times'), q('Mỗi cm² có 6 đường so với 2 đường.', 'That is 6 lines per cm² against 2.'), true],
              [q('Gấp 4 lần', '4 times'), q('Con mới so số đường. Hai ô rộng bằng nhau không?', 'You compared lines alone. Are the squares equal in size?')],
              [q('Gấp 18 lần', '18 times'), q('Đó là hiệu số đường. Đề hỏi gấp mấy lần.', 'That is the difference. The question asks how many times.')],
              [q('Bằng nhau', 'They are equal'), q('Hai ô có dày như nhau không?', 'Are the two equally dense?')]
            ],
            q('24 : 4 = 6 và 6 : 3 = 2, nên 6 : 2 = 3. Phải so trên cùng một diện tích.', '24 : 4 = 6 and 6 : 3 = 2, so 6 : 2 = 3. Always compare over the same area.'),
            { svg: figP6, alt: q('Hai ô vuông có số đường khác nhau.', 'Two squares with different line counts.') })
        ]
      },
      apply: {
        intro: q('Máy tạo nhịp tim của ông, bản đồ gió, và bộ bi nam châm.', 'Grandad’s pacemaker, a wind map, and a set of magnetic beads.'),
        questions: [
          mc('p12mf-a1', 'real-world',
            q('Ông con đeo máy tạo nhịp tim. Điện thoại và tai nghe của con có nam châm mạnh. Khi ngồi cạnh ông, con làm gì?', 'Your grandad has a heart pacemaker. Your phone and earbuds hold strong magnets. When you sit beside him, what do you do?'),
            [
              [q('Giữ chúng cách ngực ông hơn 15 cm', 'Keep them more than 15 cm from his chest'), q('Nam châm mạnh ở sát có thể làm máy đổi chế độ.', 'A strong magnet up close can switch the device’s mode.'), true],
              [q('Bỏ vào túi áo ngực ông cho khỏi rơi', 'Slip them in his shirt pocket for safety'), q('Túi áo ngực cách máy tạo nhịp bao xa?', 'How far is a shirt pocket from the pacemaker?')],
              [q('Cứ để đâu cũng được, máy có vỏ rồi', 'Put them anywhere, as the device has a case'), q('Vỏ kim loại mỏng có chặn được từ trường không?', 'Can a thin metal case block a magnetic field?')],
              [q('Áp nam châm vào máy để nó khoẻ hơn', 'Hold a magnet to it to make it stronger'), q('Con có chắc chuyện gì xảy ra với nhịp tim không?', 'Are you sure what that does to his heartbeat?')]
            ],
            q('Mỗi loại máy có hướng dẫn riêng, nên hỏi bác sĩ của ông. Lỡ để gần mà ông chóng mặt thì đưa vật ra xa và gọi 115.', 'Each device has its own rules, so ask his doctor. If he feels dizzy near one, move it away and call 115.'),
            { svg: figA1, alt: q('Người có máy ở ngực và chiếc điện thoại.', 'A person with a device in the chest and a phone.') }),
          mc('p12mf-a2', 'connect',
            q('Bản đồ gió vẽ nhiều mũi tên: mũi tên chỉ hướng gió thổi, chỗ nào mũi tên dày thì gió mạnh. Giống thứ gì trong bài?', 'A wind map has many arrows: each shows which way the wind blows, and where they crowd the wind is strong. What in this lesson is like it?'),
            [
              [q('Sơ đồ mắc pin và dây', 'A diagram of cells and wires'), q('Sơ đồ mạch có cho biết chỗ nào mạnh chỗ nào yếu không?', 'Does a circuit diagram show where it is strong or weak?')],
              [q('Hai cực của nam châm', 'The two ends of a magnet'), q('Hai cực là hai chỗ. Còn khoảng không quanh nó thì sao?', 'Poles are two places. What about the space around?')],
              [q('Kim la bàn quay tròn', 'A compass needle spinning'), q('Một cây kim cho biết mấy chỗ cùng lúc?', 'How many places does one needle show at once?')],
              [q('Hình vẽ các đường sức từ', 'A drawing of field lines'), q('Cũng cho biết hướng, và dày là mạnh.', 'It shows direction too, and dense means strong.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: gió là không khí trôi thật, còn dọc đường sức từ không có gì chảy cả.', 'The picture breaks at one point: wind is real moving air, while nothing flows along a field line.'),
            { svg: figA2, alt: q('Bản đồ gió với các mũi tên.', 'A wind map with arrows.') }),
          {
            id: 'p12mf-a3', type: 'open', kind: 'explain',
            prompt: q('Chị họ tặng bộ bi nam châm nhỏ xíu, hút rất mạnh. Nhà con có em 2 tuổi hay bỏ đồ vào miệng. Con nói gì với mẹ, và vì sao?', 'A cousin gives you a set of tiny, very strong magnetic beads. You have a 2-year-old sibling who puts things in their mouth. What do you tell Mum, and why?'),
            figure: { svg: figA3, alt: q('Em nhỏ và các viên bi nam châm.', 'A small child and magnetic beads.') },
            points: [
              q('Nuốt hai viên, chúng hút nhau xuyên qua thành ruột.', 'Two swallowed beads attract through the gut wall.'),
              q('Ruột bị kẹp có thể thủng, rất nguy hiểm.', 'The pinched gut can tear, which is very dangerous.'),
              q('Cất hẳn khỏi nhà; lỡ nuốt thì đi cấp cứu ngay.', 'Remove them; if swallowed, go to emergency at once.')
            ],
            model: q('Mẹ ơi, nhà có em nhỏ thì đừng giữ bộ bi này. Nuốt từ hai viên trở lên, chúng hút nhau xuyên qua thành ruột, kẹp lại và làm thủng ruột. Lỡ em nuốt, dù chưa đau, mình cũng phải đưa em đi cấp cứu ngay, không chờ em đi tiêu ra.', 'Mum, we should not keep these with a small child at home. If two or more are swallowed, they attract through the gut wall, pinch it and tear it. If it happens, even without pain, we must go to emergency at once and not wait for them to pass.'),
            explain: q('Vật nhỏ thường thì có khi tự ra ngoài, còn nam châm thì không được chờ.', 'Other small objects may pass by themselves; with magnets you must never wait.')
          }
        ],
        mission: q('Mở la bàn trên điện thoại, đặt máy nằm yên trên bàn gỗ. Đưa từ từ một nam châm tủ lạnh lại gần rồi ra xa. Kim đổi hướng từ khoảng cách mấy xăng-ti-mét?', 'Open the compass on a phone lying on a wooden table. Slowly bring a fridge magnet near, then take it away. At how many centimetres does the needle start to turn?')
      },
      review: {
        cards: [
          { id: 'p12mf-r1', front: q('Từ trường có ở đâu?', 'Where are there magnetic fields?'), back: q('Quanh nam châm và quanh dòng điện.', 'Around magnets and around currents.') },
          { id: 'p12mf-r2', front: q('Hướng của từ trường được quy ước thế nào?', 'How is the field’s direction defined?'), back: q('Theo cực Bắc của kim la bàn đặt tại đó.', 'By the north end of a compass placed there.') },
          { id: 'p12mf-r3', front: q('Đường sức của dây thẳng có dạng gì?', 'What shape are the lines round a straight wire?'), back: q('Những vòng tròn, dây ở tâm.', 'Circles with the wire at the centre.') },
          { id: 'p12mf-r4', front: q('Cưa đôi nam châm thì được gì?', 'What do you get by halving a magnet?'), back: q('Hai nam châm, mỗi cái đủ hai cực.', 'Two magnets, each with two poles.') },
          { id: 'p12mf-r5', front: q('Trẻ nuốt nam châm thì làm gì?', 'A child swallows magnets: what do you do?'), back: q('Đi cấp cứu ngay, dù chưa thấy đau.', 'Go to emergency at once, even without pain.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
