/* Lesson: b11-hiccup — Nấc cụt: cơ hoành, thanh môn, cung phản xạ (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-hiccup/reflex-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', YE = '#fbbf24', SK = '#fcd9b6', PK = '#fda4af';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function face(x, y, mouth) { return ball(x, y, 20, SK) + ball(x - 7, y - 4, 2, INK) + ball(x + 7, y - 4, 2, INK) + (mouth ? '<circle cx="' + x + '" cy="' + (y + 9) + '" r="4" fill="' + RD + '" stroke="' + INK + '" stroke-width="2"/>' : path('M' + (x - 6) + ',' + (y + 9) + ' H' + (x + 6), INK, 2.5)); }
  /* chest box: two lungs above a diaphragm; low = pulled down */
  function chest(x, low) { var h = low ? 86 : 74; return '<path d="M' + x + ',50 Q' + (x + 2) + ',38 ' + (x + 16) + ',40 V' + (h - 6) + ' H' + x + ' Z M' + (x + 40) + ',50 Q' + (x + 38) + ',38 ' + (x + 24) + ',40 V' + (h - 6) + ' H' + (x + 40) + ' Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="2.5"/>' + path(low ? 'M' + (x - 6) + ',89 H' + (x + 46) : 'M' + (x - 6) + ',90 Q' + (x + 20) + ',66 ' + (x + 46) + ',90', RD, 5); }
  function down(x, y1, y2, c) { return path('M' + x + ',' + y1 + ' V' + y2 + ' M' + (x - 6) + ',' + (y2 - 7) + ' L' + x + ',' + y2 + ' L' + (x + 6) + ',' + (y2 - 7), c, 3); }
  function gate(x, shut) { return path('M' + x + ',36 V92 M' + (x + 36) + ',36 V92', INK, 4) + (shut ? path('M' + (x + 3) + ',64 H' + (x + 33), RD, 6) : path('M' + (x + 3) + ',64 L' + (x + 10) + ',80 M' + (x + 33) + ',64 L' + (x + 26) + ',80', RD, 6)); }
  function brain(x, y, c) { return '<path d="M' + (x - 24) + ',' + y + ' Q' + (x - 24) + ',' + (y - 26) + ' ' + x + ',' + (y - 26) + ' Q' + (x + 24) + ',' + (y - 26) + ' ' + (x + 24) + ',' + y + ' Q' + (x + 18) + ',' + (y + 9) + ' ' + (x + 6) + ',' + (y + 9) + ' H' + (x - 6) + ' Q' + (x - 18) + ',' + (y + 9) + ' ' + (x - 24) + ',' + y + ' Z" fill="' + (c || '#e2e8f0') + '" stroke="' + INK + '" stroke-width="3"/>' + rect(x - 5, y + 10, 10, 20, OR, 2); }
  function belly(x) { return '<path d="M' + x + ',40 V52 Q' + (x - 4) + ',84 ' + (x + 22) + ',88 Q' + (x + 48) + ',86 ' + (x + 42) + ',60 Q' + (x + 30) + ',46 ' + (x + 14) + ',56 V40 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(face(84, 64, 1) + path('M112,54 L122,48 M112,64 H124 M112,74 L122,80', RD, 3) + sep(142) + big(271, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figDome = centred(chest(64, 0), 116);
  var figPull = centred(chest(64, 1) + down(130, 40, 76, BL), 104);
  var figShut = centred(gate(62, 1) + path('M114,54 L124,46 M114,64 H128 M114,74 L124,82', RD, 3), 105);

  /* learning part 2 */
  var figIn = centred(belly(64) + path('M116,70 Q134,70 134,40 M127,48 L134,39 L141,48', OR, 3.5), 98);
  var figCentre = centred(brain(90, 62), 110);
  var figOut = centred(rect(64, 36, 10, 24, OR, 2) + path('M78,48 H92 V76 M85,69 L92,77 L99,69', OR, 3.5) + path('M66,92 Q92,76 118,92', RD, 6), 108);

  /* learning part 3 */
  var figHold = centred(face(84, 64, 0) + path('M62,44 L54,38 M106,44 L114,38', BL, 3), 116);
  var figDoc = centred(path('M66,38 V54 Q66,70 80,70 Q94,70 94,54 V38 M80,70 V78 Q80,92 96,92 Q112,92 112,78 V72', INK, 4) + ball(112, 62, 7, BL), 108);

  /* questions */
  var figC1 = card(path('M66,36 V92 M100,36 V56 M100,74 V92', INK, 4) + '<rect x="88" y="60" width="32" height="10" rx="3" fill="' + BL + '" stroke="' + INK + '" stroke-width="2.5"/>' + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figC2 = card(brain(92, 62, '#fecdd3') + sep(138) + big(269, 84, '?', RED, 54), 126);
  var figP1 = card(face(82, 66, 1) + '<path d="M112,38 H158 V62 H132 L122,72 V62 H112 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + sep(178) + big(289, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M64,64 Q64,36 96,36 Q128,36 128,64 Q128,93 96,93 Q64,93 64,64 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + ball(86, 58, 10, SK) + path('M94,66 Q110,70 102,80 Q92,84 86,74', '#d97706', 6) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figP3 = card('<path d="M66,40 H106 L100,92 H72 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>' + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figP4 = card(ball(88, 64, 27, '#fff') + path('M88,48 V64 L100,70', INK, 4) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(60, 36, 12, 22, OR, 2) + path('M76,46 H146', OR, 3.5) + path('M126,90 Q146,74 166,90', RD, 6) + path('M146,46 V74', OR, 3.5) + sep(186) + big(293, 84, '?', RED, 54), 126);
  var figA1 = card(face(82, 64, 1) + rect(112, 62, 30, 24, YE, 4) + path('M118,56 L122,50 M128,56 L132,50', GY, 3) + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figA2 = card(rect(66, 36, 40, 56, '#d97706', 2) + ball(98, 66, 3, YE) + path('M118,50 Q128,42 138,50 M118,66 Q130,58 142,66 M118,82 Q128,74 138,82', BL, 3) + sep(162) + big(281, 84, '?', RED, 54), 126);
  var figA3 = card(face(82, 64, 1) + path('M68,46 Q82,36 96,46', '#cbd5e1', 6) + rect(116, 42, 34, 42, '#fff', 3) + path('M116,54 H150', RD, 5) + sep(170) + big(285, 84, '?', RED, 54), 126);
  var figSummary = centred(chest(64, 1) + down(130, 40, 76, BL), 104);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-hiccup',
    version: 1,
    minutes: 45,
    summary: q('Nấc là một phản xạ: cơ hoành giật xuống, khí ùa vào, thanh môn sập lại thành tiếng. Phần lớn tự hết. Quá hai ngày thì đi khám.', 'A hiccup is a reflex: the diaphragm jerks down, air rushes in, and the glottis snaps shut. Most pass. After two days, see a doctor.'),
    terms: [q('cơ hoành', 'diaphragm'), q('thanh môn', 'glottis'), q('cung phản xạ', 'reflex arc'), q('dây thần kinh hoành', 'phrenic nerve')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thư Viện Nhỏ', verified: '2026-12-27', title: q('Vì sao chúng ta bị nấc cụt?', 'Why do we hiccup? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=4ME2e1Z0QJI' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Vì sao ta nấc? (tiếng Anh)', 'Why do we hiccup?'), url: 'https://www.youtube.com/watch?v=-AdQLkUkui8' }
    ],
    steps: {
      hook: {
        scenario: q('Giờ chào cờ im phăng phắc. Con bỗng “hức” một tiếng, rồi lại một tiếng nữa. Bụng giật lên mà con không hề muốn.', 'Assembly is dead quiet. You let out a “hic”, then another. Your belly jerks though you never asked it to.'),
        prompt: q('Tiếng “hức” ấy từ đâu ra?', 'Where does that “hic” come from?'),
        figure: { svg: figHook, alt: q('Một bạn đang nấc.', 'A child hiccuping.') },
        options: [
          { text: q('Hơi trong bao tử trào lên', 'Gas rising from the stomach') },
          { text: q('Thức ăn mắc trong cổ', 'Food stuck in the throat') },
          { text: q('Lối khí ở cổ sập lại', 'The airway in the throat snapping shut') }
        ],
        answer: 2,
        reveal: q('Cơ hoành giật xuống nên khí ùa vào phổi. Vừa ùa vào thì thanh môn, khe hẹp giữa hai dây thanh, sập lại. Luồng khí bị chặn ngang, kêu “hức”. Không phải ợ: ợ là hơi đi ra, còn nấc là hơi đi vào.', 'The diaphragm jerks down and air rushes in. At once the glottis, the gap between the vocal cords, snaps shut. The blocked stream makes the “hic”. It is not a burp: a burp is air going out, a hiccup is air going in.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-hiccup/reflex-lab',
        tasks: [
          { id: 'b11hc-t1', auto: true, text: q('Mở Ai ra lệnh. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who gives the order. Get 4 cases right on the first guess.') },
          { id: 'b11hc-t2', auto: true, text: q('Mở Nấc này tính sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What to do about it. Get 4 cases right on the first guess.') },
          { id: 'b11hc-t3', auto: false, text: q('Lần tới con hoặc người nhà nấc, ghi lại: vừa ăn uống gì, mấy giây một cái, bao lâu thì hết. Kể rồi đánh dấu.', 'Next time someone at home hiccups, note what they had just eaten, the seconds between hiccups, and when it stopped. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một cú giật, một tiếng kêu', 'One jerk, one sound'), items: [
              { svg: figDome, alt: q('Hai lá phổi trên cơ hoành.', 'Two lungs above the diaphragm.'), text: q('**Cơ hoành** là tấm cơ hình vòm nằm **dưới phổi**. Khi nghỉ, nó cong lên.', 'The **diaphragm** is a dome of muscle **under the lungs**. At rest it curves up.') },
              { svg: figPull, alt: q('Cơ hoành bị kéo xuống phẳng.', 'The diaphragm pulled down flat.'), text: q('Nó **co** thì hạ xuống, phổi nở ra, **khí ùa vào**. Lúc nấc, nó co **đột ngột** và mạnh.', 'When it **contracts** it drops, the lungs widen and **air rushes in**. In a hiccup it does so **suddenly** and hard.') },
              { svg: figShut, alt: q('Lối khí bị khép lại.', 'The airway shut.'), text: q('Vài phần trăm giây sau, **thanh môn** ở cổ **sập lại**. Khí bị chặn, phát ra tiếng **hức**.', 'A few hundredths of a second later the **glottis** in the throat **snaps shut**. The blocked air goes **hic**.') }
          ] },
          { type: 'check', question: mc('b11hc-c1', 'predict',
            q('Một người phải thở qua ống nhỏ đặt ở cổ, nằm dưới thanh môn. Khi người ấy nấc thì sao?', 'A patient breathes through a small tube in the neck, below the glottis. What happens when they hiccup?'),
            [
              [q('Không nấc được nữa', 'They can no longer hiccup'), q('Ống ở cổ có chạm vào cơ hoành không?', 'Does the tube touch the diaphragm?')],
              [q('Người giật lên, mà gần như không có tiếng', 'The body jerks, with almost no sound'), q('Khí đi đường khác, không gặp chỗ bị khép.', 'Air takes another way and never meets the closed spot.'), true],
              [q('Tiếng to hơn', 'It is louder'), q('Tiếng sinh ra ở đâu trong cổ?', 'Where in the throat is the sound made?')],
              [q('Vẫn hức như mọi người, vì tiếng ấy là do bao tử kêu lên rồi vọng qua ống ra ngoài cho mình nghe', 'The same hic as everyone, since the sound is the stomach calling out and echoing through the tube'), q('Bao tử có dây thanh để kêu không?', 'Has the stomach any vocal cords?')]
            ],
            q('Nhờ những ca như vậy người ta tách được hai việc: cú giật ở dưới, tiếng kêu ở trên.', 'Cases like this let us separate two events: the jerk below and the sound above.'),
            { svg: figC1, alt: q('Ống thở đặt dưới thanh môn.', 'A breathing tube below the glottis.') }) },
          { type: 'chain', title: q('Vòng phản xạ', 'The reflex loop'), items: [
              { svg: figIn, alt: q('Bao tử báo tin lên trên.', 'The stomach sends word upward.'), text: q('Ăn nhanh, uống **nước có ga** làm bao tử **căng**. Dây thần kinh gần đó bị kích thích và **báo lên**.', 'Eating fast or **fizzy drinks** make the stomach **swell**. Nerves nearby are stirred and **report up**.') },
              { svg: figCentre, alt: q('Thân não nằm dưới bộ não.', 'The brainstem below the brain.'), text: q('Tin tới **thân não**, nơi lo chuyện **thở**. Nó xử lí liền, không cần con **nghĩ**.', 'The news reaches the **brainstem**, which runs **breathing**. It acts at once without your **thinking**.') },
              { svg: figOut, alt: q('Lệnh đi xuống cơ hoành.', 'An order goes down to the diaphragm.'), text: q('Lệnh theo **dây thần kinh hoành** chạy xuống, cơ hoành **giật**. Xong một vòng, nó lại **bắt đầu**.', 'The order runs down the **phrenic nerve** and the diaphragm **jerks**. One loop done, it **starts again**.') }
          ] },
          { type: 'check', question: mc('b11hc-c2', 'explain',
            q('Con nín thở được khi muốn. Sao con không ra lệnh cho cơn nấc dừng ngay được?', 'You can hold your breath at will. Why can you not order hiccups to stop at once?'),
            [
              [q('Vì con chưa đủ tập trung', 'You are not focused enough'), q('Vận động viên giỏi có hết bị nấc không?', 'Do top athletes never hiccup?')],
              [q('Vì cơ hoành không có dây thần kinh', 'The diaphragm has no nerve'), q('Vậy lệnh thở đi bằng đường nào?', 'Then how does the order to breathe arrive?')],
              [q('Vì vòng này chạy tắt ở thân não, không chờ phần não suy nghĩ', 'The loop takes a short cut through the brainstem and does not wait for the thinking part'), q('Cũng như con không ra lệnh cho mình đừng hắt hơi.', 'Just as you cannot order a sneeze away.'), true],
              [q('Vì cơn nấc chỉ nghe lời của người lớn, còn trẻ con thì phải chờ lớn lên não mới đủ sức điều khiển', 'Because hiccups obey just grown-ups, and children must wait until the brain is strong enough to steer them'), q('Người lớn có tự tắt cơn nấc được không?', 'Can adults switch hiccups off?')]
            ],
            q('Vì là vòng lặp nên nó cứ nhịp đều. Muốn dừng thì phải làm vòng ấy bị nhiễu.', 'Being a loop, it keeps a steady beat. To stop it, something must disturb the loop.'),
            { svg: figC2, alt: q('Bộ não và thân não.', 'The brain and brainstem.') }) },
          { type: 'chain', title: q('Sống chung với cơn nấc', 'Living with hiccups'), items: [
              { svg: figHold, alt: q('Bạn đang nín thở.', 'A child holding their breath.'), text: q('Nín thở **một chút** làm **CO₂** trong máu tăng, có thể làm dịu cơ hoành. Thấy **chóng mặt** thì thở lại ngay.', 'Holding your breath **briefly** raises **CO₂** in the blood and may calm the diaphragm. If **dizzy**, breathe at once.') },
              { svg: figDoc, alt: q('Ống nghe của bác sĩ.', 'A doctor’s stethoscope.'), text: q('Nấc **quá hai ngày** thì **đi khám**. Nấc kèm **tê yếu, nói khó hay đau ngực** thì gọi **115** ngay.', '**Past two days**, **see a doctor**. Hiccups with **weakness, slurred speech or chest pain**: call **115** at once.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ một vòng gọn gàng. Thật ra nơi điều khiển cơn nấc nằm rải ở thân não và tuỷ cổ, và chưa ai hiểu hết.', 'We draw one tidy loop. The control of hiccups is really spread over the brainstem and neck cord, and is not fully understood.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cú giật từ đâu, tiếng kêu từ đâu, và đã kéo dài bao lâu?', 'Ask: where is the jerk, where is the sound, and how long has it lasted?') },
        keyPoints: [
          { svg: figPull, alt: q('Cơ hoành giật xuống.', 'The diaphragm jerks down.'), text: q('Cơ hoành co đột ngột làm khí ùa vào.', 'The diaphragm contracts suddenly and air rushes in.') },
          { svg: figShut, alt: q('Thanh môn đóng.', 'The glottis shut.'), text: q('Tiếng hức sinh ra ở thanh môn.', 'The hic is made at the glottis.') },
          { svg: figDoc, alt: q('Ống nghe.', 'A stethoscope.'), text: q('Nấc quá hai ngày thì đi khám.', 'Past two days, see a doctor.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết cung phản xạ gồm nhận tin, xử lí, đáp lại. Nấc đi đúng ba chặng ấy.', 'You know a reflex arc senses, processes and responds. A hiccup follows those very stages.') },
          { lesson: 'b11-breathing', note: q('Con đã biết khí vào phổi nhờ lồng ngực nở ra. Cơ hoành là cơ làm việc ấy nhiều nhất.', 'You know air enters as the chest widens. The diaphragm does most of that work.') }
        ]
      },
      practice: {
        questions: [
          mc('b11hc-p1', 'find-error',
            q('Bạn nói: “Con nấc là vì ở nhà có ai đang nhắc tên con.” Nhầm ở đâu?', 'A friend says, “You hiccup because someone at home is saying your name.” Where is the slip?'),
            [
              [q('Phải có ít nhất hai người cùng nhắc một lúc thì sóng âm mới đủ mạnh để truyền tới cơ hoành', 'At least two people must say it together for the sound wave to be strong enough to reach the diaphragm'), q('Ở xa mấy cây số, sóng âm còn lại gì?', 'What is left of a voice some kilometres away?')],
              [q('Không nhầm', 'There is no slip'), q('Thử hỏi người ở nhà xem lúc ấy đang nói gì?', 'What were they really saying just then?')],
              [q('Nhắc tên thì hắt hơi', 'That causes sneezing'), q('Hắt hơi do bụi, hay do cái tên?', 'Do sneezes come from dust or from names?')],
              [q('Cơn nấc bắt đầu từ dây thần kinh trong người con, không ai ở xa bấm được', 'It starts with nerves inside you; nobody far away can press the button'), q('Trùng hợp vài lần thì dễ tin là thật.', 'A few coincidences make it feel true.'), true]
            ],
            q('Muốn kiểm tra thì ghi lại cả những lần không nấc mà vẫn có người nhắc tên. Ta hay quên mấy lần đó.', 'To test it, also note the times your name was said and no hiccup came. We tend to forget those.'),
            { svg: figP1, alt: q('Bạn đang nấc và một lời nói.', 'A hiccuping child and a speech bubble.') }),
          mc('b11hc-p2', 'what-if',
            q('Em bé trong bụng mẹ cũng nấc, dù quanh em toàn là nước. Mẹ sẽ thấy gì?', 'A baby in the womb hiccups too, though it is surrounded by fluid. What does the mother notice?'),
            [
              [q('Nghe tiếng hức', 'She hears a hic'), q('Có luồng khí nào đi qua cổ em không?', 'Is any air passing the baby’s throat?')],
              [q('Bụng xẹp xuống', 'Her belly shrinks'), q('Nước có thoát đi đâu không?', 'Does the fluid leave?')],
              [q('Những cú nảy nhẹ, đều nhịp', 'Gentle bumps with a steady beat'), q('Cơ hoành của em đã tập co từ sớm.', 'The baby’s diaphragm practises early.'), true],
              [q('Mẹ cũng nấc theo cùng một nhịp, vì hai mẹ con dùng chung một cơ hoành và chung một bộ não', 'She hiccups in the same rhythm, since mother and baby share one diaphragm and one brain between them'), q('Hai người có chung bộ não được không?', 'Can two people share a brain?')]
            ],
            q('Nhiều nhà khoa học đoán nấc là dấu vết của lúc tập thở hoặc tập bú. Chưa ai chắc.', 'Many scientists guess that hiccups are left over from practising to breathe or suckle. Nobody is sure.'),
            { svg: figP2, alt: q('Em bé trong bụng mẹ.', 'A baby in the womb.') }),
          mc('b11hc-p3', 'explain',
            q('Uống liền mấy ngụm nước nhỏ đôi khi làm hết nấc. Cách giải thích nào hợp lí nhất?', 'Taking several small sips in a row sometimes stops hiccups. Which explanation makes most sense?'),
            [
              [q('Nước rửa trôi cơn nấc', 'Water rinses the hiccup away'), q('Cơn nấc có phải là một thứ nằm trong cổ không?', 'Is a hiccup a thing stuck in the throat?')],
              [q('Nuốt liên tục gửi tín hiệu mới vào dây thần kinh, chen ngang nhịp cũ', 'Constant swallowing sends new signals along the nerves and breaks the old beat'), q('Cùng một dây thần kinh lo cả hai việc.', 'The same nerve serves both jobs.'), true],
              [q('Nước làm nặng bao tử', 'Water weighs the stomach down'), q('Bao tử nặng hơn thì cơ hoành yên hay bị kéo?', 'Does a heavier stomach calm the diaphragm?')],
              [q('Vì nước lạnh đóng băng tạm thời dây thanh ở trong cổ, nên trong lúc ấy nó không khép lại được', 'Because cold water freezes the vocal cords for a moment, so during that time they are unable to close'), q('Nước uống có lạnh tới mức đóng băng cổ họng không?', 'Is drinking water cold enough to freeze a throat?')]
            ],
            q('Mẹo thì nhiều, bằng chứng thì ít. Cơn nấc ngắn đằng nào cũng tự hết, nên khó biết mẹo nào thật sự có công.', 'There are many tricks and little proof. Short spells end anyway, so it is hard to tell which trick deserves credit.'),
            { svg: figP3, alt: q('Ly nước.', 'A glass of water.') }),
          {
            id: 'b11hc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cơn nấc dài 15 phút, cứ 5 giây một cái. Con nấc tất cả bao nhiêu cái?', 'A spell lasts 15 minutes, with one hiccup every 5 seconds. How many hiccups is that?'),
            figure: { svg: figP4, alt: q('Đồng hồ.', 'A clock.') },
            answer: 180, tolerance: 0, unit: q('cái', 'hiccups'),
            commonErrors: [
              { value: 75, feedback: q('Con nhân 15 với 5. Hãy đếm số giây trước.', 'You did 15 × 5. Count the seconds first.') },
              { value: 3, feedback: q('Con chia phút cho giây. Hai đơn vị còn khác nhau.', 'You divided minutes by seconds. The units differ.') }
            ],
            wrongFeedback: q('Mỗi phút có mấy cái nấc?', 'How many hiccups each minute?'),
            hint: q('60 : 5, rồi nhân với 15.', '60 ÷ 5, then times 15.'),
            explain: q('Có một người Mỹ nấc suốt mấy chục năm. Nhưng những ca như vậy hiếm vô cùng.', 'One American hiccupped for decades. Cases like that are extremely rare.')
          },
          {
            id: 'b11hc-p5', type: 'order', kind: 'predict',
            prompt: q('Từ bữa ăn vội tới tiếng nấc: xếp thứ tự.', 'From a rushed meal to the sound: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Bao tử căng, dây thần kinh bị kích thích', 'The stomach swells and stirs a nerve') },
              { text: q('Thân não phát lệnh', 'The brainstem sends an order') },
              { text: q('Cơ hoành giật, khí ùa vào', 'The diaphragm jerks, air rushes in') },
              { text: q('Thanh môn sập lại: hức!', 'The glottis snaps shut: hic!') }
            ],
            wrongFeedback: q('Phải có khí ùa vào rồi mới có tiếng.', 'Air must rush in before there is a sound.'),
            hint: q('Báo lên, ra lệnh, giật, sập.', 'Report, order, jerk, snap.'),
            explain: q('Phản xạ nào cũng có ba chặng: nhận tin, xử lí, đáp lại. Tiếng hức nằm ở chặng cuối.', 'Every reflex has three stages: sense, process, respond. The hic belongs to the last.')
          },
          mc('b11hc-p6', 'compute',
            q('Dây thần kinh từ cổ xuống cơ hoành dài chừng 40 cm. Tín hiệu chạy 50 m mỗi giây. Đi hết đường ấy mất bao lâu?', 'The nerve from the neck to the diaphragm is about 40 cm long. The signal runs 50 m each second. How long does the trip take?'),
            [
              [q('8 ms', '8 ms'), q('0,4 m chia cho 50 m/s được 8 phần ngàn giây.', '0.4 m ÷ 50 m/s is 8 thousandths of a second.'), true],
              [q('20 ms', '20 ms'), q('Con nhân quãng đường với tốc độ.', 'You multiplied distance by speed.')],
              [q('800 ms', '800 ms'), q('Con quên đổi 40 cm ra mét.', 'You forgot to turn 40 cm into metres.')],
              [q('2000 ms', '2000 ms'), q('Con nhân, lại quên đổi đơn vị.', 'You multiplied, and forgot the units too.')]
            ],
            q('Nhanh hơn một cái chớp mắt cả chục lần. Vì vậy cú giật đến bất ngờ, không kịp chuẩn bị.', 'That is over ten times quicker than a blink. So the jerk takes you by surprise.'),
            { svg: figP6, alt: q('Dây thần kinh từ cổ xuống cơ hoành.', 'The nerve from neck to diaphragm.') })
        ]
      },
      apply: {
        intro: q('Trò hù bạn, cánh cửa đóng rầm, và ông ngoại nấc mấy ngày.', 'Scaring a friend, a slamming door, and Grandpa’s long hiccups.'),
        questions: [
          mc('b11hc-a1', 'real-world',
            q('Bạn con đang vừa ăn xôi vừa nấc. Cả nhóm định rình sau lưng hù một tiếng thật to cho hết nấc. Con làm gì?', 'A friend is eating sticky rice and hiccuping. The group plans to sneak up and scare them to cure it. What do you do?'),
            [
              [q('Cản lại, và nhắc bạn ngưng ăn cho tới khi hết nấc', 'Stop them, and ask your friend to pause eating until it passes'), q('Giật mình lúc đang nhai thì dễ hít thức ăn vào đường thở.', 'A start while chewing can send food down the airway.'), true],
              [q('Hù chung cho vui, vì giật mình càng mạnh thì cơ hoành càng sợ và sẽ ngưng luôn cả ngày hôm đó', 'Join in for fun: the bigger the scare, the more the diaphragm fears it and stays quiet for the whole day'), q('Miệng bạn đang có gì?', 'What is in your friend’s mouth?')],
              [q('Quay phim lại', 'Film it'), q('Bạn hóc thì ai giúp?', 'Who helps if they choke?')],
              [q('Đút thêm miếng nữa', 'Feed them another bite'), q('Đang giật từng cơn thì nuốt có an toàn không?', 'Is swallowing safe between jerks?')]
            ],
            q('Nếu bạn bị hóc, không nói và không ho được, phải gọi người lớn ngay để vỗ lưng, ép bụng và gọi 115.', 'If a friend chokes and cannot speak or cough, get an adult at once for back blows and belly thrusts, and call 115.'),
            { svg: figA1, alt: q('Bạn đang nấc với hộp xôi.', 'A hiccuping friend with food.') }),
          mc('b11hc-a2', 'connect',
            q('Trời nổi gió, một luồng gió lùa qua nhà. Cánh cửa đang mở bỗng đóng rầm. Giống điều gì trong bài?', 'The wind gets up and a gust sweeps through the house. The open door slams with a bang. What in the lesson is this like?'),
            [
              [q('Tín hiệu chạy lên não', 'A signal running to the brain'), q('Tiếng rầm có đi theo dây nào không?', 'Does the bang travel along a nerve?')],
              [q('Nín thở cho dịu cơn', 'Holding your breath to calm it'), q('Ở đây khí đứng yên hay đang chạy?', 'Is the air still here, or moving?')],
              [q('Bao tử căng vì ăn no', 'A stomach tight after eating'), q('Cửa phồng lên hay khép lại?', 'Does the door swell or close?')],
              [q('Tiếng hức lúc lối khí bị bít đột ngột', 'The hic when the airway is blocked all of a sudden'), q('Gió là hơi hít vào, cánh cửa là thanh môn.', 'The gust is the breath in; the door is the glottis.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: gió đẩy cho cửa đóng. Còn thanh môn khép là nhờ cơ của chính nó, theo lệnh thần kinh.', 'The picture breaks at one point: wind pushes the door. The glottis is closed by its own muscles, on a nerve’s order.'),
            { svg: figA2, alt: q('Cánh cửa và gió.', 'A door and the wind.') }),
          {
            id: 'b11hc-a3', type: 'open', kind: 'explain',
            prompt: q('Ông ngoại nấc đã bốn ngày, đêm không ngủ được. Ông nói: “Kệ, uống nước là hết.” Con nói gì với ông?', 'Grandpa has had hiccups for four days and cannot sleep. He says, “Never mind, water will fix it.” What do you say?'),
            figure: { svg: figA3, alt: q('Ông đang nấc và tờ lịch.', 'Grandpa hiccuping and a calendar.') },
            points: [
              q('Hỏi thăm ông mệt không, nói lễ phép.', 'Ask kindly how tired Grandpa is.'),
              q('Nói lí do: nấc quá hai ngày thì nên khám, vì có thể do thuốc hoặc bệnh khác.', 'Give the reason: past two days it needs a check, as a medicine or illness may be behind it.'),
              q('Rủ ba mẹ đưa ông đi, mang theo các thuốc ông đang uống.', 'Ask your parents to take him, with the medicines he uses.')
            ],
            model: q('Ông ơi, bốn ngày không ngủ chắc ông mệt lắm. Nấc một lát thì không sao, nhưng quá hai ngày thì nên để bác sĩ coi thử, có khi do thuốc hay do bao tử. Con nói với ba mẹ đưa ông đi nha. Con gom sẵn mấy vỉ thuốc ông đang uống để bác sĩ xem.', 'Grandpa, four days without sleep must be exhausting. A short spell is fine, but past two days a doctor should look, as it may be a medicine or your stomach. I will ask Mum and Dad to take you. I will gather the pills you use so the doctor can see them.'),
            explain: q('Nếu ông bỗng méo miệng, nói khó, yếu tay chân, hay đau thắt ngực thì gọi 115 liền, không chờ tới sáng.', 'If his mouth droops, speech slurs, a limb goes weak or his chest hurts badly, call 115 at once; do not wait for morning.')
          }
        ],
        mission: q('Đặt tay ngay dưới xương sườn, hít sâu: bụng phồng lên vì cơ hoành hạ xuống. Rồi hít thật nhanh và khép cổ họng giữa chừng. Con có làm giả được tiếng hức không? Thử vài lần thôi, chóng mặt thì nghỉ.', 'Rest a hand just below your ribs and breathe in deeply: the belly rises as the diaphragm drops. Then breathe in fast and close your throat midway. Can you fake a hic? Try a few times, and rest if dizzy.')
      },
      review: {
        cards: [
          { id: 'b11hc-r1', front: q('Cơ nào giật khi con nấc?', 'Which muscle jerks in a hiccup?'), back: q('Cơ hoành.', 'The diaphragm.') },
          { id: 'b11hc-r2', front: q('Tiếng hức sinh ra ở đâu?', 'Where is the hic made?'), back: q('Ở thanh môn, lúc nó sập lại.', 'At the glottis as it snaps shut.') },
          { id: 'b11hc-r3', front: q('Nấc khác ợ ở chỗ nào?', 'How does a hiccup differ from a burp?'), back: q('Nấc là khí đi vào, ợ là hơi đi ra.', 'In a hiccup air goes in; in a burp it goes out.') },
          { id: 'b11hc-r4', front: q('Vì sao không ra lệnh cho nấc dừng được?', 'Why can you not order it to stop?'), back: q('Nó là phản xạ chạy qua thân não.', 'It is a reflex through the brainstem.') },
          { id: 'b11hc-r5', front: q('Khi nào nấc cần đi khám?', 'When do hiccups need a doctor?'), back: q('Quá hai ngày, hoặc có dấu hiệu lạ.', 'After two days, or with odd signs.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
