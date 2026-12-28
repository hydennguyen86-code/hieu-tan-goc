/* Lesson: b11-epidemic — Dịch bệnh ở người (Chuyên đề Sinh học 11). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-epidemic/outbreak-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', SK = '#fca5a5', OK = '#e2e8f0';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function cross(x, y, r) { return path('M' + (x - r) + ',' + (y - r) + ' L' + (x + r) + ',' + (y + r) + ' M' + (x + r) + ',' + (y - r) + ' L' + (x - r) + ',' + (y + r), RD, 6); }
  function man(x, y, c) { return '<circle cx="' + x + '" cy="' + (y - 11) + '" r="8" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x - 13) + ',' + (y + 19) + ' Q' + (x - 13) + ',' + (y + 1) + ' ' + x + ',' + (y + 1) + ' Q' + (x + 13) + ',' + (y + 1) + ' ' + (x + 13) + ',' + (y + 19) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
  function arr(x1, x2, y, c) { return path('M' + x1 + ',' + y + ' H' + x2 + ' M' + (x2 - 8) + ',' + (y - 7) + ' L' + x2 + ',' + y + ' L' + (x2 - 8) + ',' + (y + 7), c, 4); }
  function clock(x) { return '<circle cx="' + x + '" cy="64" r="22" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M' + x + ',52 V64 H' + (x + 9), INK, 4); }
  function glass(x) { return '<path d="M' + (x - 19) + ',38 H' + (x + 19) + ' L' + (x + 14) + ',94 H' + (x - 14) + ' Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M' + (x - 16) + ',56 H' + (x + 16), BL, 5); }
  function bug(x) { return '<ellipse cx="' + (x - 4) + '" cy="46" rx="8" ry="16" fill="#bae6fd" stroke="' + INK + '" stroke-width="2"/><ellipse cx="' + (x + 8) + '" cy="46" rx="8" ry="16" fill="#bae6fd" stroke="' + INK + '" stroke-width="2"/>' + rect(x - 20, 60, 36, 7, '#334155', 3) + '<circle cx="' + (x + 20) + '" cy="64" r="6" fill="#334155"/>' + path('M' + (x + 25) + ',67 L' + (x + 34) + ',75 M' + (x - 12) + ',68 L' + (x - 18) + ',90 M' + x + ',68 V92 M' + (x + 10) + ',68 L' + (x + 16) + ',90', INK, 3); }
  function pump(x) { return rect(x - 9, 34, 18, 66, '#64748b', 4) + path('M' + (x + 10) + ',54 H' + (x + 26) + ' V66 M' + (x - 10) + ',46 L' + (x - 28) + ',30 V52', INK, 5); }
  function virus(x, y) { return path('M' + (x - 17) + ',' + y + ' H' + (x + 17) + ' M' + x + ',' + (y - 17) + ' V' + (y + 17) + ' M' + (x - 12) + ',' + (y - 12) + ' L' + (x + 12) + ',' + (y + 12) + ' M' + (x + 12) + ',' + (y - 12) + ' L' + (x - 12) + ',' + (y + 12), INK, 3) + '<circle cx="' + x + '" cy="' + y + '" r="10" fill="#86efac" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(48, 48, 26, 50, '#fecaca') + rect(80, 36, 26, 62, '#fecaca') + sep(126) + man(158, 64, '#fde68a') + man(190, 64, '#fde68a') + sep(222) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figLinks = card(virus(70, 64) + sep(104) + arr(120, 156, 64, RD) + sep(172) + man(204, 64, OK) + sep(236) + tick(270, 62), 126);
  var figRoutes = centred([[52, 58], [68, 46], [72, 70], [88, 56]].map(function (p) { return dot(p[0], p[1], 5, '#38bdf8'); }).join('') + sep(110) + glass(144) + sep(178) + bug(214), 52);
  var figHidden = centred(man(68, 64, OK) + arr(90, 116, 64, BL) + clock(148) + arr(180, 206, 64, BL) + man(230, 64, SK), 51);

  /* learning part 2 */
  var figR = centred(big(62, 82, 'R', RD, 46) + sep(96) + man(122, 64, SK) + arr(142, 164, 64, RD) + man(186, 64, SK) + man(218, 64, SK), 61);
  var figOne = centred(path('M48,94 Q92,92 104,30', RD, 6) + sep(124) + path('M146,62 H200', BL, 6) + sep(220) + path('M242,32 Q250,92 298,96', GN, 6), 27);
  var figLevers = centred(man(58, 64, OK) + path('M78,64 H112', '#94a3b8', 4) + man(132, 64, OK) + sep(164) + rect(186, 48, 44, 30, '#bae6fd', 8) + path('M186,54 L176,48 M230,54 L240,48', INK, 3) + sep(256) + path('M280,30 V44 M270,30 H290', INK, 4) + rect(272, 46, 16, 36, '#fff', 2) + path('M280,84 V102', INK, 3), 32);

  /* where you meet it */
  var figHome = card(bug(76) + sep(122) + '<path d="M142,92 L150,52 H190 L198,92 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M150,50 H190', INK, 5) + sep(218) + tick(252, 62), 126);
  var figSchool = card(man(66, 64, SK) + sep(98) + '<path d="M118,64 L150,36 L182,64 V98 H118 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(202) + tick(236, 62), 126);

  /* questions */
  var figC1 = card(path('M44,96 H132 M48,96 Q50,24 88,24 Q126,24 128,96', '#64748b', 4) + man(88, 66, SK) + sep(152) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(man(66, 64, SK) + arr(88, 116, 64, RD) + man(140, 64, OK) + man(172, 64, OK) + sep(204) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(man(70, 64, OK) + sep(102) + tick(136, 62) + sep(170) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(pump(80) + sep(124) + rect(144, 50, 28, 48, '#fde047', 5) + rect(150, 34, 16, 15, '#64748b', 2) + sep(192) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(rect(46, 72, 74, 14, '#93c5fd', 4) + dot(60, 60, 9, SK) + path('M50,88 V100 M116,88 V100', INK, 4) + sep(140) + man(170, 64, SK) + arr(190, 212, 64, RD) + sep(230) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(man(66, 64, SK) + sep(98) + clock(134) + sep(170) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(46, 30, 90, 68, '#fff', 4) + path('M58,86 V66 M74,86 V50 M90,86 V58 M106,86 V42 M122,86 V70', BL, 7) + sep(156) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(rect(52, 24, 46, 80, '#fff', 8) + rect(60, 36, 30, 14, '#bbf7d0', 4) + rect(60, 58, 30, 14, '#fecaca', 4) + sep(118) + virus(156, 64) + sep(194) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card([50, 72, 94].map(function (x) { return rect(x, 40, 9, 54, '#fdba74', 2); }).join('') + rect(148, 40, 9, 54, '#fdba74', 2) + rect(170, 40, 9, 54, '#fdba74', 2) + sep(200) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card('<path d="M46,48 H106 L98,96 H54 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M52,60 H100', BL, 5) + sep(126) + bug(162) + sep(210) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(virus(70, 64) + sep(104) + arr(120, 156, 64, RD) + cross(138, 64, 15) + sep(172) + man(204, 64, OK) + sep(236) + tick(270, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-epidemic',
    version: 1,
    minutes: 45,
    summary: q('Dịch cần mầm bệnh, đường lây và người dễ nhiễm. Chặn đúng đường lây thì dịch dừng. Mỗi người bệnh lây chưa tới một người thì dịch tắt dần.', 'An outbreak needs a germ, a route and people who can catch it. Block the right route and it stops. Below one new case each, it fades.'),
    terms: [q('dịch bệnh', 'epidemic'), q('đường lây truyền', 'route of transmission'), q('thời kì ủ bệnh', 'incubation period'), q('hệ số lây nhiễm R', 'reproduction number R')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bảo Linh Edu', verified: '2026-12-27', title: q('Sinh học 11: Một số dịch bệnh phổ biến ở người', 'Biology 11: some common human epidemics (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Dy3qboYIDq8' },
      { kind: 'video', lang: 'en', source: 'Harvard Online', verified: '2026-12-27', title: q('John Snow và trận dịch tả năm 1854 (tiếng Anh)', 'John Snow and the 1854 Broad Street cholera outbreak'), url: 'https://www.youtube.com/watch?v=lNjrAXGRda4' }
    ],
    steps: {
      hook: {
        scenario: q('London, năm 1854. Trong khoảng mười ngày, dịch tả cướp đi hơn 500 người quanh một góc phố. Ngay phố ấy có xưởng bia với chừng 70 người thợ, không ai chết.', 'London, 1854. In about ten days cholera killed over 500 people round one street corner. On that very street stood a brewery with some 70 workers, and none of them died.'),
        prompt: q('Vì sao thợ nấu bia thoát?', 'Why were the brewers spared?'),
        figure: { svg: figHook, alt: q('Dãy nhà có dịch và hai người thợ.', 'Houses with cholera and two workers.') },
        options: [
          { text: q('Họ khoẻ mạnh hơn người trong phố', 'They were stronger than their neighbours') },
          { text: q('Mùi men bia đuổi được bệnh', 'The smell of yeast drove it away') },
          { text: q('Họ không uống nước ở cái bơm chung', 'They did not drink from the shared pump') }
        ],
        answer: 2,
        reveal: q('Hồi đó ai cũng tin bệnh tả bay trong không khí hôi. Bác sĩ John Snow đi hỏi từng nhà và thấy người chết hầu hết uống nước ở một cái bơm. Thợ bia thì uống bia và nước giếng riêng của xưởng. Tay bơm bị tháo đi. Không phải bia chữa bệnh: họ chỉ tránh được nguồn nước bẩn.', 'People then believed cholera floated in foul air. Doctor John Snow asked house by house and found that most of the dead had drunk from one pump. The brewers drank beer and water from their own well. The pump handle was taken off. Beer cured nothing: they had just missed the dirty water.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-epidemic/outbreak-lab',
        tasks: [
          { id: 'b11ep-t1', auto: true, text: q('Mở Lây đường nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How it spreads. Get 4 cases right on the first guess.') },
          { id: 'b11ep-t2', auto: true, text: q('Mở Dịch lớn hay tắt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Grow or fade. Get 4 cases right on the first guess.') },
          { id: 'b11ep-t3', auto: false, text: q('Cùng người lớn đi một vòng quanh nhà, tìm chỗ nước đọng: lốp xe, chậu cây, máng xối. Đổ đi được mấy chỗ? Làm xong thì đánh dấu.', 'With an adult, walk round your home for standing water: tyres, plant pots, gutters. How many could you empty? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Dịch cần những gì', 'What an outbreak needs'), items: [
              { svg: figLinks, alt: q('Mầm bệnh, mũi tên, một người.', 'A germ, an arrow, a person.'), text: q('Dịch cần đủ ba thứ: **mầm bệnh**, **đường lây**, và **người dễ nhiễm**.', 'An outbreak needs all three: a **germ**, a **route**, and **people who can catch it**.') },
              { svg: figRoutes, alt: q('Giọt bắn, cốc nước, con muỗi.', 'Droplets, a glass of water, a mosquito.'), text: q('Đường lây có nhiều loại: **hơi thở**, **ăn uống**, **vật đốt**, **máu và dịch cơ thể**, **từ mẹ sang con**.', 'Routes differ: **breath**, **food and water**, **biting animals**, **blood and body fluids**, **mother to child**.') },
              { svg: figHidden, alt: q('Người khoẻ, đồng hồ, người bệnh.', 'A well person, a clock, a sick person.'), text: q('**Ủ bệnh**: đã nhiễm mà **chưa thấy gì**. Cúm vài ngày, có bệnh kéo dài **nhiều năm** như HIV.', '**Incubation**: infected but **feeling nothing**. Days for flu; for some, such as HIV, **years**.') }
          ] },
          { type: 'check', question: mc('b11ep-c1', 'explain',
            q('Bác sĩ dặn: người đang sốt xuất huyết phải nằm trong màn, cả ban ngày. Bệnh đã mắc rồi, còn nằm màn để làm gì?', 'The doctor says a dengue patient must stay under a net, even by day. They already have the disease, so why the net?'),
            [
              [q('Để người bệnh khỏi bị gió làm sốt cao hơn', 'So the wind does not push the fever higher'), q('Màn có chắn được gió không?', 'Does a net stop wind?')],
              [q('Để muỗi không hút virus rồi mang đi nơi khác', 'So mosquitoes cannot carry the virus elsewhere'), q('Muỗi đốt người bệnh xong mới trở nên nguy hiểm.', 'It is after biting a patient that a mosquito turns dangerous.'), true],
              [q('Để hơi thở của người bệnh không bay ra phòng', 'So the patient’s breath stays out of the room'), q('Bệnh này có lây qua hơi thở không?', 'Does this one spread by breath?')],
              [q('Để virus trong người bệnh chết nhanh hơn nhiều', 'So the virus inside the patient dies much sooner'), q('Tấm màn tác động gì tới máu của người bệnh?', 'What can a net do to someone’s blood?')]
            ],
            q('Cái màn ở đây bảo vệ những người xung quanh. Muỗi vằn đốt ban ngày, mạnh nhất lúc sáng sớm và chiều tối.', 'Here the net protects everybody else. Aedes mosquitoes bite by day, most of all early in the morning and before dusk.'),
            { svg: figC1, alt: q('Người bệnh nằm trong màn.', 'A patient under a net.') }) },
          { type: 'chain', title: q('Lớn lên hay tắt đi', 'Growing or fading'), items: [
              { svg: figR, alt: q('Chữ R, một người bệnh lây hai người.', 'The letter R; one patient infecting two.'), text: q('**R** là số người mà **một người bệnh** lây cho, tính **trung bình**.', '**R** is how many people **one patient** infects **on average**.') },
              { svg: figOne, alt: q('Đường đi lên, đi ngang, đi xuống.', 'A rising, a level and a falling line.'), text: q('R **trên 1**: dịch **lớn lên**. R **bằng 1**: đi ngang. R **dưới 1**: **tắt dần**.', 'R **above 1**: it **grows**. R **equal to 1**: level. R **below 1**: it **fades**.') },
              { svg: figLevers, alt: q('Hai người đứng xa, khẩu trang, ống tiêm.', 'Two people apart, a mask, a syringe.'), text: q('Có ba cách kéo R xuống: **gặp ít người hơn**, **khó nhiễm hơn**, và **tiêm chủng** để bớt người dễ nhiễm.', 'Three ways to pull R down: **meet fewer people**, **make catching harder**, and **vaccinate** so fewer can catch it.') }
          ] },
          { type: 'check', question: mc('b11ep-c2', 'predict',
            q('Mỗi người bệnh đang lây cho 2 người. Cả xã giảm một nửa số lần gặp gỡ. Số ca mới mỗi đợt sẽ ra sao?', 'Each patient now infects 2 people. The whole village halves its meetings. What happens to new cases per round?'),
            [
              [q('Vẫn gấp đôi sau mỗi đợt như cũ', 'They still double each round as before'), q('Gặp ít đi thì mỗi người lây cho mấy người?', 'With fewer meetings, how many does each infect?')],
              [q('Hết sạch ngay trong đợt kế tiếp', 'They vanish in the very next round'), q('Người đang bệnh có còn gặp ai không?', 'Do the sick still meet anyone?')],
              [q('Đứng yên, không tăng cũng không giảm', 'They hold steady, neither up nor down'), q('2 giảm một nửa còn 1: một người thay một người.', 'Half of 2 is 1: one replaces one.'), true],
              [q('Tăng gấp bốn lần sau mỗi đợt', 'They grow four times each round'), q('Bớt gặp gỡ mà sao lại lây nhiều hơn?', 'Why would fewer meetings spread more?')]
            ],
            q('Muốn dịch tắt thì phải xuống dưới 1. Thêm khẩu trang, rửa tay hay tiêm chủng nữa là đủ kéo xuống.', 'To make it fade it must drop below 1. Add masks, hand washing or vaccines and it can get there.'),
            { svg: figC2, alt: q('Một người bệnh, mũi tên, hai người khoẻ.', 'One patient, an arrow and two healthy people.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figHome, alt: q('Con muỗi và cái chậu úp.', 'A mosquito and an upturned tub.'), text: q('Chống **sốt xuất huyết**: mỗi tuần **đổ nước đọng**, cọ sạch chậu. Phun thuốc chỉ diệt **muỗi trưởng thành**.', 'Against **dengue**: **empty standing water** weekly and scrub tubs. Spraying just kills **adult mosquitoes**.') },
              { svg: figSchool, alt: q('Người bệnh và ngôi nhà.', 'A patient and a house.'), text: q('Bị sốt, ho, tiêu chảy: **nghỉ ở nhà**, rửa tay **xà phòng**, và **báo cho trường**.', 'With fever, cough or diarrhoea: **stay home**, wash hands with **soap**, and **tell the school**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây coi ai cũng lây như nhau. Thật ra có người lây cho rất nhiều người, có người không lây ai.', 'Here everyone spreads it equally. In truth some infect a great many and others nobody.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Mầm bệnh, mũi tên bị gạch, người khoẻ.', 'A germ, a crossed-out arrow, a healthy person.') },
        keyPoints: [
          { svg: figRoutes, alt: q('Biết đường lây trước.', 'Know the route first.'), text: q('Chặn sai đường thì dịch vẫn đi.', 'Block the wrong one and it goes on.') },
          { svg: figOne, alt: q('So R với 1.', 'Compare R with 1.'), text: q('Dưới 1 thì dịch tắt dần.', 'Below 1 the outbreak fades.') },
          { svg: figHidden, alt: q('Ủ bệnh.', 'Incubation.'), text: q('Trông khoẻ chưa chắc là chưa nhiễm.', 'Looking well may not mean uninfected.') }
        ],
        links: [
          { lesson: 'b11-immunity', note: q('Vaccine tập cho hệ miễn dịch nhớ trước mầm bệnh, nên bớt người dễ nhiễm.', 'Vaccines train the immune system beforehand, so fewer people can catch it.') },
          { lesson: 'b8-herd-immunity', note: q('Đủ nhiều người miễn dịch thì mầm bệnh không tìm được người kế tiếp.', 'With enough immune people the germ cannot find its next host.') }
        ]
      },
      practice: {
        questions: [
          mc('b11ep-p1', 'find-error',
            q('Một bạn nói: “Mình không ho, không sốt. Vậy mình chắc chắn không lây cho ai.” Bạn ấy nhầm ở đâu?', 'A classmate says: “I have no cough and no fever, so I surely cannot infect anyone.” Where is the slip?'),
            [
              [q('Chỉ người sốt cao mới thật sự lây bệnh', 'Just people with a high fever infect others'), q('Sốt là virus, hay là phản ứng của cơ thể?', 'Is a fever the virus, or the body’s reaction?')],
              [q('Ai cũng lây được, kể cả người chưa từng nhiễm', 'Anyone can infect, even those never infected'), q('Trong người không có mầm bệnh thì lấy gì mà lây?', 'With no germ inside, what is there to pass on?')],
              [q('Người đã tiêm phòng mới là người đi lây bệnh', 'It is the vaccinated who go round infecting'), q('Vaccine thường có mầm bệnh còn khoẻ không?', 'Do vaccines usually hold a healthy germ?')],
              [q('Có bệnh lây từ trước khi người ta thấy mệt', 'Some diseases spread before one feels ill'), q('Cúm lây được từ khoảng một ngày trước khi phát bệnh.', 'Flu can spread from about a day before symptoms.'), true]
            ],
            q('Vì thế khi vừa tiếp xúc gần với người bệnh, đeo khẩu trang và tránh thăm ông bà vài ngày là cách giữ cho người khác.', 'So after close contact with a patient, wearing a mask and not visiting grandparents for some days protects others.'),
            { svg: figP1, alt: q('Một người trông khoẻ mạnh.', 'A person who looks well.') }),
          mc('b11ep-p2', 'what-if',
            q('Xóm có dịch tả vì chung một giếng bẩn. Nếu chỉ phun thuốc khử khuẩn khắp đường phố thì sao?', 'A hamlet has cholera from one dirty well. What if people just spray disinfectant all over the streets?'),
            [
              [q('Dịch tắt ngay, vì phố đã sạch bóng', 'It stops at once, as the streets are spotless'), q('Người ta mắc bệnh vì đi trên đường à?', 'Did people catch it by walking on the road?')],
              [q('Nước giếng cũng tự sạch theo đường phố', 'The well gets clean along with the streets'), q('Thuốc phun trên đường có xuống giếng không?', 'Does spray on the road reach the well?')],
              [q('Vẫn có ca mới, vì người ta còn uống nước ấy', 'New cases go on, as people still drink that water'), q('Chặn sai đường lây thì tốn công vô ích.', 'Blocking the wrong route is wasted work.'), true],
              [q('Bệnh chuyển sang lây bằng muỗi đốt', 'The disease switches to spreading by mosquito'), q('Vi khuẩn tả có sống trong muỗi không?', 'Do cholera bacteria live in mosquitoes?')]
            ],
            q('Phải đóng giếng, đun sôi hoặc khử trùng nước uống, xử lí phân, và cho người bệnh uống oresol sớm.', 'They must close the well, boil or disinfect drinking water, deal with waste, and give patients rehydration drink early.'),
            { svg: figP2, alt: q('Bơm giếng và bình thuốc phun.', 'A well pump and a spray bottle.') }),
          mc('b11ep-p3', 'explain',
            q('Hai bệnh cùng lây qua tiếp xúc gần. Bệnh A làm người ta nằm liệt ngay ngày đầu. Bệnh B chỉ hơi sổ mũi cả tuần. Vì sao B hay lan rộng hơn?', 'Two diseases spread by close contact. A knocks people flat on day one. B is just a runny nose for a week. Why does B often spread wider?'),
            [
              [q('Vì bệnh nhẹ có mầm bệnh to hơn nên bay được xa hơn nhiều', 'Mild diseases have bigger germs, which fly much farther'), q('Bệnh nhẹ hay nặng có liên quan tới kích thước mầm bệnh?', 'Has mildness to do with the size of a germ?')],
              [q('Vì người bệnh B vẫn đi học, đi chợ và gặp rất nhiều người', 'People with B still go to school and shops and meet many'), q('Người bệnh A nằm một chỗ nên ít gặp ai.', 'Those with A lie in one place and meet few.'), true],
              [q('Vì cơ thể không hề chống lại những bệnh nhẹ như bệnh B', 'The body does not fight mild illnesses such as B at all'), q('Nếu không chống thì sao sau một tuần lại khỏi?', 'Then why does it clear up in a week?')],
              [q('Vì ai mắc bệnh A cũng được tiêm phòng ngay trong ngày đầu', 'Everyone who gets A is vaccinated on the very first day'), q('Vaccine dùng để ngừa trước hay chữa sau?', 'Is a vaccine for before, or after?')]
            ],
            q('Không phải bệnh nặng nào cũng dừng sớm: bệnh lây qua nước hay qua muỗi thì người nằm liệt vẫn là nguồn lây.', 'Not every severe disease stops early: when water or mosquitoes carry it, even someone flat in bed is a source.'),
            { svg: figP3, alt: q('Một người nằm giường, một người đi lại.', 'One person in bed, one walking about.') }),
          {
            id: 'b11ep-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một bệnh có R = 3, cứ 5 ngày lại sang một đợt lây mới. Bắt đầu từ 1 người bệnh, đợt lây ở ngày thứ 20 có bao nhiêu ca mới?', 'A disease has R = 3, with a new round every 5 days. Starting from 1 patient, how many new cases are in the round on day 20?'),
            figure: { svg: figP4, alt: q('Một người bệnh và đồng hồ.', 'A patient and a clock.') },
            answer: 81, tolerance: 0, unit: q('ca', 'cases'),
            commonErrors: [
              { value: 12, feedback: q('Con nhân 3 với số đợt. Mỗi ca mới lại lây tiếp cho mấy người?', 'You multiplied 3 by the rounds. How many does each new case infect in turn?') },
              { value: 27, feedback: q('Con đếm thiếu một đợt. 20 ngày có mấy lần 5 ngày?', 'You missed a round. How many 5-day spells are in 20 days?') }
            ],
            wrongFeedback: q('Đợt một có 3 ca. Đợt hai có mấy ca?', 'Round one has 3 cases. How many in round two?'),
            hint: q('4 đợt: nhân 3 bốn lần.', '4 rounds: times 3, four times over.'),
            explain: q('3 × 3 × 3 × 3 = 81. Phản ứng sớm vài ngày là bớt được cả một tầng như thế.', '3 × 3 × 3 × 3 = 81. Acting a few days earlier cuts off a whole layer like that.')
          },
          {
            id: 'b11ep-p5', type: 'order', kind: 'predict',
            prompt: q('Đội chống dịch truy tìm một ổ bệnh lạ. Xếp các bước.', 'A team tracks down a strange outbreak. Put the steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Thấy nhiều ca giống nhau bất thường', 'Notice unusually many similar cases') },
              { text: q('Hỏi từng người đã ở đâu, ăn gì', 'Ask each one where they were and ate') },
              { text: q('Ghép các câu trả lời, tìm điểm chung', 'Compare answers for a common point') },
              { text: q('Chặn điểm chung rồi đếm tiếp ca mới', 'Block that point and keep counting cases') }
            ],
            wrongFeedback: q('Muốn tìm điểm chung thì cần có gì trước?', 'What must you have before looking for a common point?'),
            hint: q('Thấy, hỏi, ghép, chặn.', 'Notice, ask, compare, block.'),
            explain: q('Đếm tiếp là để biết mình chặn có trúng không. Nếu ca mới vẫn tăng thì quay lại bước hỏi.', 'Counting on shows whether you blocked the right thing. If cases still rise, go back to asking.')
          },
          mc('b11ep-p6', 'compute',
            q('Một đợt dịch ghi nhận 500 ca bệnh, có 10 người chết. Tỉ lệ chết trên số ca ghi nhận là bao nhiêu?', 'An outbreak has 500 recorded cases and 10 deaths. What share of recorded cases died?'),
            [
              [q('2%', '2%'), q('10 : 500 = 0,02, tức 2%.', '10 : 500 = 0.02, that is 2%.'), true],
              [q('50%', '50%'), q('Có phải cứ hai người bệnh thì một người chết?', 'Did one in every two patients die?')],
              [q('5%', '5%'), q('5% của 500 là bao nhiêu người?', 'How many people is 5% of 500?')],
              [q('10%', '10%'), q('10 là số người. Đã chia cho tổng số ca chưa?', '10 is a number of people. Did you divide by all cases?')]
            ],
            q('Nếu còn nhiều ca nhẹ chưa được đếm thì tỉ lệ thật thấp hơn. Đọc tin về dịch, luôn hỏi: chia cho số nào?', 'If many mild cases went uncounted, the true share is lower. When reading outbreak news, always ask: divided by what?'),
            { svg: figP6, alt: q('Biểu đồ cột số ca bệnh.', 'A bar chart of cases.') })
        ]
      },
      apply: {
        intro: q('Tin đồn về bạn bị sởi, hàng domino, và cái chậu của ông.', 'A rumour about measles, a row of dominoes, and Grandpa’s tub.'),
        questions: [
          mc('b11ep-a1', 'real-world',
            q('Nhóm chat của lớp lan tin: “Lớp bên có bạn bị sởi, cả nhà nó đáng tránh! Uống nước tỏi là khỏi lây.” Con làm gì?', 'The class chat says: “Someone next door has measles, shun the whole family! Garlic water keeps you safe.” What do you do?'),
            [
              [q('Không chuyển tiếp, hỏi cô y tế, và xem lại sổ tiêm của mình', 'Do not forward it, ask the school nurse, check your own jabs'), q('Tin đúng nguồn và mũi tiêm mới là thứ bảo vệ được con.', 'A sound source and a vaccine are what protect you.'), true],
              [q('Chuyển tiếp cho thật nhiều nhóm để ai cũng kịp thời đề phòng', 'Forward it to as many groups as you can so all can take care'), q('Trong tin ấy chỗ nào đã được kiểm chứng?', 'Which part of it has been checked?')],
              [q('Uống nước tỏi mỗi ngày rồi đi học chung như không có gì xảy ra', 'Drink garlic water daily and go to school as if all were fine'), q('Có bằng chứng nào nước tỏi chặn được sởi không?', 'Is there proof that garlic water stops measles?')],
              [q('Nhắn cho bạn bị bệnh rằng vì nhà bạn ấy mà cả trường khổ lây', 'Text the sick pupil that their family made the school suffer'), q('Có ai chọn để bị bệnh không?', 'Does anyone choose to be ill?')]
            ],
            q('Kì thị khiến người ta giấu bệnh, và dịch càng khó chặn. Nếu con chưa tiêm đủ mà vừa tiếp xúc với người bị sởi, báo bố mẹ đưa đi hỏi bác sĩ sớm.', 'Shaming makes people hide illness, and that makes outbreaks harder to stop. If you are not fully vaccinated and met someone with measles, have your parents ask a doctor soon.'),
            { svg: figA1, alt: q('Điện thoại có tin nhắn và con virus.', 'A phone with messages and a virus.') }),
          mc('b11ep-a2', 'connect',
            q('Một hàng domino đang đổ. Ai đó nhấc ra ba quân ở giữa, thế là phần còn lại đứng yên. Giống ý nào trong bài?', 'A row of dominoes is falling. Someone lifts out three in the middle, and the rest stay up. Which idea here is that like?'),
            [
              [q('Đã nhiễm mà chưa thấy gì', 'Infected but feeling nothing'), q('Có quân nào đang giấu gì không?', 'Is any domino hiding something?')],
              [q('Mỗi người lây cho ba người', 'Each one infects three'), q('Mỗi quân làm đổ mấy quân kế bên?', 'How many neighbours does each knock down?')],
              [q('Muỗi mang virus đi xa', 'Mosquitoes carry the virus'), q('Có con vật nào ở giữa các quân không?', 'Is there an animal between them?')],
              [q('Mất một khâu thì hết lây', 'Break a step and it stops'), q('Không còn đường để đi tiếp thì nó dừng.', 'With no way onward, it halts.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: mỗi quân chỉ đổ sang một quân, còn một người có thể lây cho nhiều người ở nhiều hướng.', 'The picture breaks at one point: each domino hits just one, while a person can infect many in all directions.'),
            { svg: figA2, alt: q('Hàng domino có khoảng trống ở giữa.', 'A row of dominoes with a gap.') }),
          {
            id: 'b11ep-a3', type: 'open', kind: 'explain',
            prompt: q('Hết mùa mưa, ông bảo: “Xóm hết sốt xuất huyết rồi, úp xô chậu làm gì nữa cho mệt.” Con giải thích sao?', 'After the rains Grandpa says: “Dengue is gone from here, so why bother turning buckets over?” How do you explain?'),
            figure: { svg: figA3, alt: q('Cái chậu đọng nước và con muỗi.', 'A tub of standing water and a mosquito.') },
            points: [
              q('Muỗi vằn đẻ trứng ở chỗ nước đọng quanh nhà.', 'Aedes lay eggs in standing water round the house.'),
              q('Trứng bám thành chậu, khô vẫn sống nhiều tháng.', 'Eggs stick to the sides and survive dry for months.'),
              q('Ít muỗi từ trước thì mùa sau dịch khó bùng.', 'Fewer mosquitoes now make the next outbreak harder.')
            ],
            model: q('Con nói ông ơi, trứng muỗi vẫn nằm trên thành chậu đấy. Nó khô mà sống được mấy tháng, gặp mưa là nở. Mình cọ sạch, úp chậu xuống mỗi tuần thì muỗi hết chỗ đẻ. Không có muỗi thì có người bệnh về xóm cũng khó lây.', 'I would say the mosquito eggs are still on the side of that tub. Dry, they live for months and hatch with the rain. If we scrub it and turn it over each week, they have nowhere to lay. With no mosquitoes, even a sick visitor would hardly spread it.'),
            explain: q('Khi sốt cao mà nghi sốt xuất huyết: đi khám, đừng tự uống aspirin hay ibuprofen vì dễ chảy máu. Đau bụng dữ, nôn nhiều, chảy máu, lừ đừ thì vào viện ngay.', 'With a high fever that may be dengue: see a doctor and do not take aspirin or ibuprofen, which raise bleeding risk. Bad belly pain, much vomiting, bleeding or drowsiness mean hospital at once.')
          }
        ],
        mission: q('Cùng bố mẹ mở sổ tiêm chủng của con. Mũi nào đã tiêm, mũi nào đến hạn?', 'Open your vaccination record with your parents. Which jabs are done, and which are due?')
      },
      review: {
        cards: [
          { id: 'b11ep-r1', front: q('Dịch cần ba thứ gì?', 'What three things does an outbreak need?'), back: q('Mầm bệnh, đường lây, người dễ nhiễm.', 'A germ, a route, people who can catch it.') },
          { id: 'b11ep-r2', front: q('R là gì?', 'What is R?'), back: q('Số người một ca bệnh lây cho, trung bình.', 'How many one case infects on average.') },
          { id: 'b11ep-r3', front: q('Khi nào dịch tắt dần?', 'When does it fade?'), back: q('Khi R dưới 1.', 'When R is below 1.') },
          { id: 'b11ep-r4', front: q('Ủ bệnh là gì?', 'What is incubation?'), back: q('Đã nhiễm mà chưa có triệu chứng.', 'Infected but with no symptoms yet.') },
          { id: 'b11ep-r5', front: q('Chống sốt xuất huyết thế nào?', 'How to fight dengue?'), back: q('Đổ nước đọng, diệt loăng quăng, nằm màn.', 'Empty standing water, kill larvae, use nets.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
