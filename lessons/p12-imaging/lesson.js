/* Lesson: p12-imaging — Vật lí trong chẩn đoán y học (Chuyên đề Vật lí 12). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-imaging/scan-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', FL = '#fecaca', DK = '#334155', NT = '#0f172a';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function probe(x, y) { return rect(x - 10, y, 20, 28, DK, 5); }
  function arr(x1, y1, x2, y2, c) { var L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)), u = (x2 - x1) / L, v = (y2 - y1) / L, r = function (n) { return Math.round(n * 10) / 10; }; return path('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + r(x2 - 8 * u + 6 * v) + ',' + r(y2 - 8 * v - 6 * u) + ' L' + x2 + ',' + y2 + ' L' + r(x2 - 8 * u - 6 * v) + ',' + r(y2 - 8 * v + 6 * u), c, 4); }
  function film(x) { return rect(x, 24, 56, 78, NT, 5) + path('M' + (x + 20) + ',34 V92 M' + (x + 38) + ',34 V60 M' + (x + 38) + ',68 V92', '#f8fafc', 8); }
  function mri(x) { return '<circle cx="' + x + '" cy="64" r="38" fill="#e2e8f0" stroke="' + INK + '" stroke-width="4"/><circle cx="' + x + '" cy="64" r="19" fill="#475569" stroke="' + INK + '" stroke-width="3"/>'; }
  function man(x, c) { return '<circle cx="' + x + '" cy="36" r="10" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + path('M' + x + ',48 V72 M' + (x - 13) + ',56 H' + (x + 13) + ' M' + x + ',72 L' + (x - 10) + ',96 M' + x + ',72 L' + (x + 10) + ',96', c || INK, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card('<path d="M44,98 Q104,40 164,98 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + '<ellipse cx="104" cy="66" rx="24" ry="7" fill="#38bdf8" stroke="' + INK + '" stroke-width="2"/>' + probe(104, 26) + sep(190) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figEcho = card(rect(44, 56, 76, 46, FL) + probe(82, 24) + path('M54,92 H110', '#7c2d12', 6) + arr(74, 58, 74, 82, BL) + arr(92, 82, 92, 58, GN) + sep(140) + '<circle cx="180" cy="64" r="24" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + path('M180,50 V64 H190', INK, 4) + sep(222) + tick(256, 62), 126);
  var figHalf = card(big(62, 80, 'd', BL, 44) + big(98, 80, '=', INK, 36) + big(160, 58, 'v×t', INK, 34) + path('M124,68 H196', INK, 4) + big(160, 100, '2', RD, 32) + sep(224) + tick(260, 62), 126);
  var figLayer = centred(rect(44, 30, 62, 34, FL) + rect(44, 64, 62, 34, '#fda4af') + arr(62, 34, 62, 58, BL) + arr(82, 60, 82, 48, GN) + sep(124) + rect(144, 30, 62, 34, FL) + rect(144, 64, 62, 34, '#fff') + arr(160, 34, 160, 58, BL) + arr(188, 60, 188, 36, RD), 75);

  /* learning part 2 */
  var figXray = card(rect(46, 26, 26, 22, DK) + path('M59,50 L46,94 M59,50 L59,94 M59,50 L74,94', '#f59e0b', 4) + sep(94) + film(114) + sep(190) + tick(226, 62), 126);
  var figCt = card('<circle cx="84" cy="64" r="36" fill="none" stroke="' + INK + '" stroke-width="7"/>' + '<ellipse cx="84" cy="64" rx="18" ry="12" fill="' + FL + '" stroke="' + INK + '" stroke-width="3"/>' + dot(84, 28, 7, '#f59e0b') + dot(120, 64, 7, '#f59e0b') + dot(48, 64, 7, '#f59e0b') + sep(144) + [0, 1, 2, 3].map(function (i) { return '<ellipse cx="' + (178 + i * 15) + '" cy="64" rx="9" ry="30" fill="' + FL + '" stroke="' + INK + '" stroke-width="3"/>'; }).join('') + sep(256) + tick(290, 62), 126);
  var figMri = card(mri(86) + sep(144) + path('M160,64 Q168,34 176,64 Q184,94 192,64', BL, 5) + big(222, 78, 'H', RD, 40) + sep(254) + tick(290, 62), 126);

  /* where you meet it */
  var figBaby = centred(man(66) + '<circle cx="66" cy="62" r="10" fill="#fda4af" stroke="' + INK + '" stroke-width="3"/>' + sep(98) + probe(126, 46) + sep(154) + rect(174, 40, 26, 22, DK) + path('M170,76 L206,104 M206,76 L170,104', RD, 7), 70);
  var figMetal = centred(mri(86) + sep(144) + '<circle cx="174" cy="56" r="10" fill="none" stroke="#a16207" stroke-width="6"/>' + path('M184,60 L206,72 M198,68 L194,78', '#a16207', 6) + sep(226) + path('M250,44 L286,84 M286,44 L250,84', RD, 8), 32);

  /* questions */
  var figC1 = card('<path d="M84,30 Q48,40 50,98 H80 Z" fill="' + FL + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M100,30 Q136,40 134,98 H104 Z" fill="' + FL + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + path('M92,24 V46', INK, 5) + sep(156) + probe(184, 48) + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(path('M62,102 V44 M78,102 V34 M94,102 V38 M110,102 V48', '#fcd9b6', 13) + '<ellipse cx="78" cy="72" rx="11" ry="5" fill="none" stroke="#eab308" stroke-width="5"/>' + sep(136) + rect(156, 26, 52, 76, NT, 5) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(mri(86) + sep(144) + '<circle cx="184" cy="64" r="24" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + dot(184, 64, 5, INK) + path('M184,56 V44 M177,68 L167,74 M191,68 L201,74', INK, 9) + sep(228) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(man(64) + '<circle cx="100" cy="60" r="8" fill="none" stroke="#a16207" stroke-width="5"/>' + path('M108,62 L124,70', '#a16207', 5) + sep(142) + mri(200) + sep(254) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(man(66, BL) + rect(94, 24, 14, 78, '#94a3b8') + rect(136, 34, 28, 22, DK) + man(188) + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(rect(44, 52, 84, 50, FL) + probe(86, 22) + path('M58,92 H114', '#7c2d12', 6) + arr(76, 56, 76, 82, BL) + arr(96, 82, 96, 56, GN) + sep(150) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(film(46) + sep(122) + '<circle cx="172" cy="64" r="32" fill="none" stroke="' + INK + '" stroke-width="7"/>' + '<ellipse cx="172" cy="64" rx="15" ry="10" fill="' + FL + '" stroke="' + INK + '" stroke-width="3"/>' + sep(226) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(man(66) + sep(98) + '<circle cx="146" cy="64" r="32" fill="none" stroke="' + INK + '" stroke-width="7"/>' + sep(196) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card(man(62) + arr(84, 48, 130, 48, BL) + arr(130, 78, 84, 78, GN) + '<path d="M140,102 L152,40 L170,26 L196,102 Z" fill="#a8a29e" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(216) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(man(64) + sep(96) + film(114) + sep(190) + '<circle cx="222" cy="50" r="9" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + path('M222,60 V80 M212,68 H232 M222,80 L214,98 M222,80 L230,98', INK, 4) + sep(252) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(probe(66, 48) + sep(92) + film(110) + sep(184) + mri(242) + sep(298) + tick(332, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-imaging',
    version: 1,
    minutes: 45,
    summary: q('Siêu âm đo tiếng vang. X-quang và CT dựa vào chỗ chặn tia nhiều hay ít. Cộng hưởng từ dùng nam châm và sóng vô tuyến. Mỗi máy hợp một việc.', 'Ultrasound times echoes. X-ray and CT show what blocks rays. MRI uses a magnet and radio waves. Each machine suits its own job.'),
    terms: [q('siêu âm', 'ultrasound'), q('tia X', 'X-rays'), q('chụp cắt lớp (CT)', 'CT scan'), q('chụp cộng hưởng từ (MRI)', 'magnetic resonance imaging (MRI)')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Vật lý THPT QT', verified: '2026-12-27', title: q('Chuyên đề Vật lí 12: Siêu âm và cộng hưởng từ', 'Grade 12 special topic: ultrasound and MRI (Vietnamese)'), url: 'https://www.youtube.com/watch?v=vAihQ578o2k' },
      { kind: 'video', lang: 'en', source: 'Radiology Frameworks', verified: '2026-12-27', title: q('Vì sao X-quang, CT, siêu âm, MRI cho ra hình (tiếng Anh)', 'Why X-ray, CT, Ultrasound, MRI & PET Imaging Work'), url: 'https://www.youtube.com/watch?v=RYWamzzbeSc' }
    ],
    steps: {
      hook: {
        scenario: q('Trước khi siêu âm, bác sĩ luôn bôi lên bụng một lớp gel lạnh và nhớt. Lau khô rồi thì màn hình tối om.', 'Before an ultrasound the doctor always spreads cold, slippery gel on the belly. Wipe it dry and the screen goes dark.'),
        prompt: q('Lớp gel để làm gì?', 'What is the gel for?'),
        figure: { svg: figHook, alt: q('Đầu dò đặt trên lớp gel ở bụng.', 'A probe on gel over a belly.') },
        options: [
          { text: q('Làm mát cho da khỏi bỏng', 'It cools the skin to stop burns') },
          { text: q('Diệt vi khuẩn trên đầu dò', 'It kills germs on the probe') },
          { text: q('Đẩy lớp không khí ở giữa đi', 'It pushes out the air between') }
        ],
        answer: 2,
        reveal: q('Giữa đầu dò và da luôn có một lớp không khí mỏng. Siêu âm đi từ đầu dò gặp không khí thì dội lại gần hết, chẳng vào được bụng. Gel lấp đầy khe ấy, cho âm đi thẳng vào trong. Nó không phải thuốc, lau đi là xong.', 'There is always a thin layer of air between probe and skin. Ultrasound meeting air bounces back almost completely and never enters the belly. Gel fills the gap and lets the sound go in. It is not a medicine; just wipe it off.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-imaging/scan-lab',
        tasks: [
          { id: 'p12im-t1', auto: true, text: q('Mở Chọn máy nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which machine. Get 4 cases right on the first guess.') },
          { id: 'p12im-t2', auto: true, text: q('Mở Chỗ nào sâu hơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which is deeper. Get 4 cases right on the first guess.') },
          { id: 'p12im-t3', auto: false, text: q('Áp tai lên mặt bàn gỗ, nhờ bạn gõ nhẹ ở đầu kia. Rồi nhấc tai lên một chút và nghe lại. Lớp không khí mỏng làm tiếng khác đi thế nào? Làm xong thì đánh dấu.', 'Put your ear on a wooden table while a friend taps the far end. Lift your ear slightly and listen again. What does that thin layer of air change? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Siêu âm: gửi đi, chờ vang', 'Ultrasound: send and wait'), items: [
              { svg: figEcho, alt: q('Đầu dò, âm đi xuống và vang lên, đồng hồ.', 'A probe, sound down, echo up, a clock.'), text: q('Đầu dò phát **siêu âm**, tức âm cao quá tai người nghe, rồi **đo giờ tiếng vang** quay về.', 'A probe sends **ultrasound**, too high for us to hear, and **times the echo** coming back.') },
              { svg: figHalf, alt: q('d bằng v nhân t chia 2.', 'd equals v times t over 2.'), text: q('Vang đi **cả xuống lẫn lên**, nên độ sâu phải **chia đôi**.', 'An echo travels **down and up**, so the depth is **half** of that.') },
              { svg: figLayer, alt: q('Hai mô giống nhau dội ít; gặp khí dội gần hết.', 'Similar tissues reflect a little; air reflects almost all.'), text: q('Hai mô **gần giống nhau** chỉ dội **một ít**. Gặp **không khí** hay **xương** thì dội **rất nhiều**.', '**Similar tissues** reflect **a little**. **Air** or **bone** reflects **a lot**.') }
          ] },
          { type: 'check', question: mc('p12im-c1', 'explain',
            q('Máy siêu âm xem gan, thận rất rõ, nhưng xem phần sâu trong lá phổi khoẻ mạnh thì gần như không thấy gì. Vì sao?', 'Ultrasound shows the liver and kidneys clearly, yet deep inside a healthy lung it shows almost nothing. Why?'),
            [
              [q('Phổi luôn động đậy nên máy nào cũng bị mờ', 'Lungs always move, so any machine blurs'), q('Tim cũng động đậy, sao vẫn xem được?', 'The heart moves too. Why can we see that?')],
              [q('Phổi đầy hơi, sóng quay lại ngay ở mặt ngoài', 'Lungs are full of air, so waves turn back at the edge'), q('Mô mềm gặp khí thì sóng dội gần hết.', 'Where soft tissue meets air, almost all bounces.'), true],
              [q('Phổi nằm sâu hơn gan với thận rất nhiều', 'Lungs lie far deeper than liver and kidneys'), q('Phổi ở ngay dưới xương sườn, có sâu không?', 'Lungs are just under the ribs. Is that deep?')],
              [q('Phổi có màu sẫm nên sóng âm bị hút hết', 'Lungs are dark, so they soak up the sound'), q('Sóng âm có quan tâm tới màu sắc không?', 'Does sound care about colour?')]
            ],
            q('Vì vậy muốn xem phổi, bác sĩ thường cho chụp X-quang hay CT. Với chúng, hơi trong phổi lại giúp hình rõ hơn.', 'So to see the lungs doctors often use X-ray or CT, where the air inside actually makes the picture clearer.'),
            { svg: figC1, alt: q('Hai lá phổi và đầu dò.', 'Two lungs and a probe.') }) },
          { type: 'chain', title: q('Soi bằng tia và nam châm', 'Rays and magnets'), items: [
              { svg: figXray, alt: q('Máy phát tia và tấm phim có xương trắng.', 'A ray source and a film with white bones.'), text: q('**X-quang**: xương chặn tia nên **trắng**, thịt cho tia qua nên **xám**, khí thì **đen**.', '**X-ray**: bone blocks rays and is **white**, flesh lets them through and is **grey**, air is **black**.') },
              { svg: figCt, alt: q('Nguồn tia quay quanh người, nhiều lát mỏng.', 'A source circling a body, many thin slices.'), text: q('**CT**: quay nguồn tia X **một vòng quanh người**, máy tính dựng thành **từng lát cắt**. Rất rõ, nhưng **liều cao hơn**.', '**CT**: X-rays go **right round the body** and a computer builds **slices**. Very clear, but a **higher dose**.') },
              { svg: figMri, alt: q('Vòng nam châm, chữ H và sóng.', 'A ring magnet, the letter H and a wave.'), text: q('**Cộng hưởng từ**: nam châm cực mạnh làm **hydrogen trong nước** của cơ thể **đáp lại** sóng vô tuyến. Thấy rõ **mô mềm**.', '**MRI**: a huge magnet makes **hydrogen in the body’s water answer** radio waves. **Soft tissue** shows clearly.') }
          ] },
          { type: 'check', question: mc('p12im-c2', 'predict',
            q('Chụp X-quang bàn tay mà quên tháo nhẫn vàng. Trên phim, chiếc nhẫn hiện ra thế nào?', 'A hand is X-rayed with a gold ring left on. How does the ring look on the film?'),
            [
              [q('Màu vàng, y như ở ngoài', 'Yellow, as in real life'), q('Phim này ghi màu hay ghi lượng tia đi qua?', 'Does the film record colour, or how much gets through?')],
              [q('Đen kịt, đen hơn cả nền', 'Jet black, darker than the rest'), q('Chỗ đen là nơi tia tới nhiều hay ít?', 'Do dark places get many rays, or few?')],
              [q('Trắng sáng, rõ hơn xương', 'Bright white, clearer than bone'), q('Vàng rất đặc nên chặn gần hết tia.', 'Gold is so dense that it stops nearly all rays.'), true],
              [q('Không hiện ra chút gì hết', 'It does not show up at all'), q('Kim loại có cho tia X đi qua dễ dàng không?', 'Does metal let X-rays through easily?')]
            ],
            q('Nhẫn che mất phần xương phía sau, nên trước khi chụp phải tháo trang sức, cởi đồ có kim loại.', 'The ring hides the bone behind it, so jewellery and metal come off before the picture.'),
            { svg: figC2, alt: q('Bàn tay đeo nhẫn và tấm phim.', 'A hand with a ring, and a film.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figBaby, alt: q('Người mẹ mang thai, đầu dò, máy tia bị gạch.', 'A pregnant mother, a probe, and a crossed-out ray source.'), text: q('**Khám thai** dùng **siêu âm**, vì nó **không có tia X** và thấy được em bé cử động.', '**Pregnancy checks** use **ultrasound**: there are **no X-rays**, and you can see the baby move.') },
              { svg: figMetal, alt: q('Máy cộng hưởng từ, chìa khoá, dấu cấm.', 'An MRI machine, a key and a ban sign.'), text: q('Vào phòng **cộng hưởng từ** phải bỏ hết **đồ kim loại**: nam châm của máy **luôn bật**.', 'Leave all **metal** outside the **MRI** room: its magnet is **always on**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bảng chọn máy ở đây đã giản lược. Ngoài đời, bác sĩ chọn theo bệnh, tuổi, thai kì và máy đang có.', 'This guide to choosing is simplified. Real doctors weigh the illness, age, pregnancy and what machines they have.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Đầu dò, tấm phim và máy cộng hưởng từ.', 'A probe, a film and an MRI machine.') },
        keyPoints: [
          { svg: figHalf, alt: q('Vang đi hai lượt.', 'Echoes go twice.'), text: q('Nhớ chia đôi khi tính độ sâu.', 'Halve it to get the depth.') },
          { svg: figXray, alt: q('Trắng là chặn nhiều.', 'White means blocked.'), text: q('Xương và kim loại chặn tia X.', 'Bone and metal stop X-rays.') },
          { svg: figMri, alt: q('Không có tia X.', 'No X-rays.'), text: q('Sóng vô tuyến hỏi, hydrogen đáp.', 'Radio waves ask, hydrogen answers.') }
        ],
        links: [
          { lesson: 'p12-em-waves', note: q('Tia X và sóng vô tuyến cùng là sóng điện từ, chỉ khác tần số.', 'X-rays and radio waves are both electromagnetic; just the frequency differs.') },
          { lesson: 'p12-magnetic-field', note: q('Nam châm trong máy cộng hưởng từ là cuộn dây có dòng điện rất lớn.', 'The magnet in an MRI machine is a coil carrying a very large current.') }
        ]
      },
      practice: {
        questions: [
          mc('p12im-p1', 'find-error',
            q('Một bạn viết: “Chụp cộng hưởng từ là chiếu tia phóng xạ, chụp nhiều sẽ nhiễm xạ.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “MRI shoots radioactive rays, so many scans make you radioactive.” Where is the slip?'),
            [
              [q('Chỉ nhiễm xạ khi chụp lâu hơn một giờ', 'You become radioactive just after an hour'), q('Máy này có phát ra tia phóng xạ không?', 'Does this machine give off such rays at all?')],
              [q('Tia phóng xạ có, nhưng áo chì đã chặn hết', 'There are such rays, but a lead apron stops them'), q('Vào phòng ấy có được mặc đồ kim loại không?', 'Is metal clothing allowed in that room?')],
              [q('Máy ấy dùng sóng âm nên mới kêu rất to', 'It uses sound waves, which is why it is loud'), q('Tiếng ồn có phải là thứ tạo ra hình không?', 'Is the noise what makes the picture?')],
              [q('Máy ấy dùng nam châm mạnh và sóng vô tuyến', 'It uses a very strong magnet and radio waves'), q('Sóng vô tuyến không đủ sức làm hỏng DNA.', 'Radio waves are too weak to damage DNA.'), true]
            ],
            q('Chữ “hạt nhân” trong tên cũ của máy là nói hạt nhân hydrogen có sẵn trong nước của cơ thể, không phải chất phóng xạ.', 'The word “nuclear” in its old name means the hydrogen nuclei already in your body’s water, not radioactive matter.'),
            { svg: figP1, alt: q('Máy cộng hưởng từ và biển phóng xạ.', 'An MRI machine and a radiation sign.') }),
          mc('p12im-p2', 'what-if',
            q('Trước phòng cộng hưởng từ có bảng “cấm kim loại”. Nếu ai đó vẫn bước vào với chùm chìa khoá thép trong túi thì sao?', 'The MRI room says “no metal”. What if someone walks in anyway with steel keys in a pocket?'),
            [
              [q('Chìa khoá nóng chảy ngay trong túi', 'The keys melt right there in the pocket'), q('Nam châm hút sắt hay nung chảy sắt?', 'Does a magnet pull steel, or melt it?')],
              [q('Không sao, vì máy chưa bấm nút chụp', 'No harm, as the scan has not started'), q('Nam châm của máy có tắt sau mỗi ca không?', 'Is the magnet switched off between scans?')],
              [q('Chìa khoá lao vụt vào máy như viên đạn', 'The keys fly into the machine like a bullet'), q('Từ trường ở đó mạnh gấp hàng chục nghìn lần Trái Đất.', 'The field there is tens of thousands of times the Earth’s.'), true],
              [q('Hình chụp ra có thêm bóng chùm chìa khoá', 'The picture just shows the keys as well'), q('Chuyện hình đẹp hay xấu có phải là điều đáng lo nhất?', 'Is picture quality the main worry here?')]
            ],
            q('Ai có máy tạo nhịp tim, kẹp mạch máu, mảnh kim loại trong người phải báo trước. Nhân viên sẽ xem có chụp được không.', 'Anyone with a pacemaker, a vessel clip or metal in the body must say so first. Staff will check whether a scan is safe.'),
            { svg: figP2, alt: q('Người cầm chìa khoá và máy cộng hưởng từ.', 'A person with keys and an MRI machine.') }),
          mc('p12im-p3', 'explain',
            q('Mỗi lần chụp X-quang, người chụp bước ra sau vách chắn, còn bệnh nhân đứng yên trong phòng. Vì sao lại khác nhau như vậy?', 'For each X-ray the operator steps behind a screen while the patient stays in the room. Why the difference?'),
            [
              [q('Bệnh nhân đã được uống thuốc chống tia X trước rồi', 'Patients have already taken a medicine against X-rays'), q('Con đi chụp có ai cho uống thuốc gì không?', 'Were you given any medicine before an X-ray?')],
              [q('Người chụp ở đó cả ngày, nhiều liều nhỏ cộng thành lớn', 'Operators are there all day, and small doses add up'), q('Bệnh nhân lâu lâu mới chụp một lần.', 'A patient has one just now and then.'), true],
              [q('Người chụp cần chỗ tối để nhìn màn hình cho rõ hơn', 'The operator needs a dark place to see the screen well'), q('Vách ấy thường có chì. Chì để làm gì?', 'Such screens often hold lead. What is it for?')],
              [q('Máy chỉ chạy khi trong phòng có đúng một người đứng', 'The machine works just when one person is in the room'), q('Bố mẹ vẫn được vào giữ em bé, có đúng không?', 'May a parent not stay to hold a baby?')]
            ],
            q('Nguyên tắc là: chụp khi có ích, liều càng thấp càng tốt, đứng xa và có che chắn.', 'The rule: scan when it helps, keep the dose as low as possible, stand back and use shielding.'),
            { svg: figP3, alt: q('Người chụp sau vách, bệnh nhân trước máy.', 'An operator behind a screen and a patient.') }),
          {
            id: 'p12im-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trong mô mềm, siêu âm đi được 1,5 mm mỗi micro giây. Tiếng vang về sau 120 micro giây. Chỗ dội nằm sâu bao nhiêu mm?', 'In soft tissue ultrasound goes 1.5 mm each microsecond. The echo returns after 120 microseconds. How many mm deep is the reflector?'),
            figure: { svg: figP4, alt: q('Đầu dò gửi âm xuống rồi nhận vang.', 'A probe sending sound down and getting an echo.') },
            answer: 90, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 180, feedback: q('Đó là cả lượt đi lẫn lượt về. Chỗ ấy sâu mấy phần của số này?', 'That is there and back. What part of it is the depth?') },
              { value: 40, feedback: q('Con chia thời gian cho vận tốc. Quãng đường tính thế nào?', 'You divided time by speed. How do you find a distance?') }
            ],
            wrongFeedback: q('Âm đi xuống rồi quay lên, tất cả hết 120 micro giây.', 'The sound goes down and up in 120 microseconds.'),
            hint: q('1,5 nhân 120, rồi chia đôi.', '1.5 times 120, then halve.'),
            explain: q('1,5 × 120 : 2 = 90 (mm), cỡ độ sâu của quả thận. Máy làm phép tính này hàng nghìn lần mỗi giây.', '1.5 × 120 : 2 = 90 (mm), about as deep as a kidney. The machine does this thousands of times a second.')
          },
          {
            id: 'p12im-p5', type: 'order', kind: 'predict',
            prompt: q('Một hình siêu âm hiện lên màn hình qua các bước nào?', 'By what steps does an ultrasound picture reach the screen?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Bôi gel lên da', 'Gel goes on the skin') },
              { text: q('Đầu dò phát xung âm', 'The probe sends a pulse') },
              { text: q('Âm dội ở ranh giới hai mô', 'It bounces where tissues meet') },
              { text: q('Máy đo giờ vang rồi vẽ hình', 'Echo times are turned into a picture') }
            ],
            wrongFeedback: q('Chưa có tiếng vang thì máy lấy gì để vẽ?', 'With no echo yet, what could it draw?'),
            hint: q('Gel, phát, dội, vẽ.', 'Gel, send, bounce, draw.'),
            explain: q('Đầu dò vừa là loa vừa là tai: phát xong một xung ngắn, nó im để nghe.', 'The probe is both speaker and ear: it sends a short pulse, then goes quiet to listen.')
          },
          mc('p12im-p6', 'compute',
            q('Một lần chụp X-quang phổi chừng 0,1 mSv. Một lần chụp CT bụng chừng 8 mSv. CT bụng bằng mấy lần chụp phổi?', 'One chest X-ray is about 0.1 mSv. One CT of the belly is about 8 mSv. How many chest X-rays is that CT worth?'),
            [
              [q('80', '80'), q('8 : 0,1 = 80 lần.', '8 : 0.1 = 80 times.'), true],
              [q('0,8', '0.8'), q('CT nhiều liều hơn, vậy kết quả lớn hay nhỏ hơn 1?', 'A CT has more dose. Should the answer be above or below 1?')],
              [q('8,1', '8.1'), q('Cộng hai liều lại thì trả lời câu hỏi nào?', 'What question does adding the doses answer?')],
              [q('7,9', '7.9'), q('Hỏi gấp mấy lần thì dùng phép tính nào?', 'Which sum tells how many times as much?')]
            ],
            q('Mỗi năm ai cũng nhận chừng 2 đến 3 mSv từ thiên nhiên. CT rất có ích khi cần, nhưng không chụp cho vui.', 'Everyone gets about 2 to 3 mSv a year from nature. CT is very useful when needed, but it is not for fun.'),
            { svg: figP6, alt: q('Tấm phim phổi và máy CT.', 'A chest film and a CT machine.') })
        ]
      },
      apply: {
        intro: q('Bác đòi chụp CT, tiếng vọng ở núi, và bà vừa chụp phim.', 'An uncle wanting a CT, an echo in the hills, and Grandma after an X-ray.'),
        questions: [
          mc('p12im-a1', 'real-world',
            q('Bác con hơi mỏi lưng, đòi chụp CT toàn thân “cho chắc”. Bác sĩ khám xong bảo chưa cần. Con khuyên bác thế nào?', 'Your uncle has a slightly tired back and wants a whole-body CT “to be sure”. The doctor says it is not needed. Your advice?'),
            [
              [q('Theo bác sĩ: chỉ chụp khi ích lợi lớn hơn cái hại của tia', 'Trust the doctor: scan when the good outweighs the harm'), q('Chụp không cần thiết là nhận liều mà chẳng được gì.', 'A needless scan is dose with nothing gained.'), true],
              [q('Sang bệnh viện khác, cứ trả tiền là có người chụp cho ngay', 'Try another hospital, as someone will do it if you pay'), q('Trả tiền rồi thì liều tia có nhỏ đi không?', 'Does paying make the dose any smaller?')],
              [q('Chụp mỗi tháng một lần cho quen, cơ thể sẽ tự chống được tia', 'Have one every month, and the body will get used to the rays'), q('Liều tia có cộng dồn lại không?', 'Do the doses add up?')],
              [q('Không bao giờ được chụp CT, kể cả lúc cấp cứu cũng vẫn không', 'Never have a CT at all, not even in an emergency at hospital'), q('Tai nạn chảy máu trong thì thấy bằng cách nào?', 'How would you see bleeding inside after an accident?')]
            ],
            q('Bác nhớ quay lại khám nếu tê chân, yếu chân, sốt, hay đau tăng về đêm. Ai đang hoặc có thể đang mang thai phải báo trước khi chụp.', 'He should go back if a leg goes numb or weak, with fever, or if pain grows at night. Anyone who is or may be pregnant must say so before a scan.'),
            { svg: figA1, alt: q('Người bác và máy CT.', 'The uncle and a CT machine.') }),
          mc('p12im-a2', 'connect',
            q('Hét to về phía vách núi, một lúc sau nghe tiếng vọng. Đếm số giây là đoán được núi xa chừng nào. Giống ý nào trong bài?', 'Shout at a cliff and wait for the echo. Count the seconds and you can guess how far it is. Which idea here is that like?'),
            [
              [q('Xương chặn tia nên trắng', 'Bone blocks rays and looks white'), q('Ở đây có chiếu tia nào không?', 'Are any rays used here?')],
              [q('Ghép nhiều lát thành khối', 'Many slices make a solid'), q('Con hét từ mấy phía?', 'From how many sides did you shout?')],
              [q('Nam châm hút đồ sắt', 'A magnet pulls steel'), q('Tiếng vọng có liên quan nam châm không?', 'Has an echo to do with magnets?')],
              [q('Giờ vang cho biết độ sâu', 'Echo time gives the depth'), q('Cùng một cách: chờ, đo giờ, rồi chia đôi.', 'The same trick: wait, time it, halve it.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: núi chỉ có một vách dội, còn trong người có rất nhiều lớp, lớp nào cũng dội một chút.', 'The picture breaks at one point: a cliff is one wall, while the body has many layers, each giving a little echo.'),
            { svg: figA2, alt: q('Người hét, vách núi, âm đi và về.', 'A person, a cliff, sound going and coming.') }),
          {
            id: 'p12im-a3', type: 'open', kind: 'explain',
            prompt: q('Bà vừa chụp X-quang xong, bảo: “Bà đang nhiễm tia, cháu đừng lại gần.” Con giải thích cho bà thế nào?', 'Grandma has just had an X-ray and says: “I am full of rays, stay away from me.” How do you explain?'),
            figure: { svg: figA3, alt: q('Bà, tấm phim và đứa cháu.', 'Grandma, a film and a grandchild.') },
            points: [
              q('Tắt máy là hết tia, như tắt đèn.', 'Machine off, no rays, like a lamp.'),
              q('Tia đi qua chứ không ở lại trong người.', 'The rays pass through and do not stay.'),
              q('Nên ôm cháu ngay được.', 'So a hug is fine at once.')
            ],
            model: q('Con nói bà cứ ôm con. Tia X giống như ánh đèn: bấm thì có, tắt là hết. Nó đi qua người bà trong tích tắc chứ không nằm lại, nên bà không phát ra tia nào cả. Bà chỉ nhận một liều nhỏ thôi, và bác sĩ đã cân nhắc rồi.', 'I would say come and hug me. X-rays are like lamplight: on when switched on, gone when off. They went through you in a blink and did not stay, so you give off none. You had just a small dose, and the doctor weighed it up.'),
            explain: q('Trường hợp khác là uống hay tiêm thuốc phóng xạ để chụp hoặc chữa bệnh. Khi ấy bệnh viện sẽ dặn riêng phải giữ khoảng cách bao lâu.', 'It is different after swallowing or being injected with a radioactive medicine. Then the hospital will say how long to keep a distance.')
          }
        ],
        mission: q('Hỏi người nhà ai đã từng siêu âm, X-quang, CT hay cộng hưởng từ. Vì sao lần ấy bác sĩ chọn máy đó?', 'Ask at home who has had an ultrasound, X-ray, CT or MRI. Why did the doctor choose that machine?')
      },
      review: {
        cards: [
          { id: 'p12im-r1', front: q('Gel siêu âm để làm gì?', 'What is ultrasound gel for?'), back: q('Đẩy lớp không khí đi để âm vào được.', 'To push out air so sound can enter.') },
          { id: 'p12im-r2', front: q('Tính độ sâu từ tiếng vang?', 'Depth from an echo?'), back: q('Vận tốc nhân thời gian, chia đôi.', 'Speed times time, halved.') },
          { id: 'p12im-r3', front: q('Xương trên phim X-quang màu gì?', 'What colour is bone on X-ray film?'), back: q('Trắng, vì chặn nhiều tia.', 'White, as it blocks many rays.') },
          { id: 'p12im-r4', front: q('Cộng hưởng từ có tia X không?', 'Does MRI use X-rays?'), back: q('Không, dùng nam châm và sóng vô tuyến.', 'No: a magnet and radio waves.') },
          { id: 'p12im-r5', front: q('Khám thai dùng máy nào?', 'Which machine for pregnancy checks?'), back: q('Siêu âm.', 'Ultrasound.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
