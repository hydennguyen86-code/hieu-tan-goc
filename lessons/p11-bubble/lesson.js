/* Lesson: p11-bubble — Giao thoa màng mỏng (Vật lí 11, sóng ánh sáng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-bubble/film'].model, D = M.draw;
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
  var RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function wav(x, y, a, c) { return path('M' + x + ',' + y + ' Q' + (x + 9) + ',' + (y - a) + ' ' + (x + 18) + ',' + y + ' Q' + (x + 27) + ',' + (y + a) + ' ' + (x + 36) + ',' + y + ' Q' + (x + 45) + ',' + (y - a) + ' ' + (x + 54) + ',' + y + ' Q' + (x + 63) + ',' + (y + a) + ' ' + (x + 72) + ',' + y, c, 4); }
  function bub(x) { return '<circle cx="' + x + '" cy="64" r="27" fill="#ecfeff"/>' + '<circle cx="' + x + '" cy="64" r="27" fill="none" stroke="#a78bfa" stroke-width="4"/><circle cx="' + x + '" cy="64" r="22" fill="none" stroke="#34d399" stroke-width="3"/>'; }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(bub(86) + sep(130) + big(265, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figTwo = centred('<rect x="56" y="62" width="84" height="22" fill="#bae6fd"/>' + path('M56,62 H140 M56,84 H140', INK, 3) + path('M62,36 L82,61 L102,36', OR, 4) + path('M82,62 L97,83 L126,38', BL, 4), 102);
  var figAdd = centred(wav(58, 52, 16, OR) + wav(58, 78, 16, BL), 106);
  var figCancel = centred(wav(58, 52, 16, OR) + wav(58, 78, -16, BL), 106);

  /* learning part 2 */
  var figWhite = centred(wav(58, 46, 12, RD) + path('M58,78 Q64,64 70,78 Q76,92 82,78 Q88,64 94,78 Q100,92 106,78 Q112,64 118,78 Q124,92 130,78', BL, 4), 106);
  var figThick = centred('<path d="M88,38 L98,38 L122,90 L64,90 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="3"/>', 107);
  var figBlack = centred('<rect x="60" y="36" width="64" height="16" fill="#0f172a"/><rect x="60" y="52" width="64" height="14" fill="#fde047"/><rect x="60" y="66" width="64" height="13" fill="#f472b6"/><rect x="60" y="79" width="64" height="13" fill="#34d399"/>', 108);

  /* learning part 3 */
  var figLens = centred(ball(76, 64, 17, '#ddd6fe') + ball(118, 64, 17, '#ddd6fe') + path('M94,60 Q97,56 100,60', INK, 3), 103);
  var figCD = centred(ball(88, 64, 27, '#e2e8f0') + path('M88,54 L74,42 M92,54 L98,40', '#a78bfa', 5) + path('M80,58 L66,54', '#34d399', 5) + ball(88, 64, 6, '#fff'), 112);

  /* questions */
  var figC1 = card(rect(60, 34, 56, 60, '#ecfeff', 4) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M56,68 Q62,48 90,50 Q126,50 126,68 Q122,84 92,82 Q60,84 56,68 Z" fill="#475569"/>' + sep(144) + big(272, 84, '?', RED, 54), 126);
  var figP1 = card(path('M56,42 L100,62', OR, 5) + path('M56,86 L100,66', BL, 5) + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figP2 = card(rect(56, 46, 34, 34, '#fde047', 6) + path('M98,64 H124', '#eab308', 5) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP3 = card(ball(76, 64, 17, '#e0f2fe') + ball(118, 64, 17, '#e0f2fe') + path('M94,60 Q97,56 100,60', INK, 3) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figP4 = card(rect(58, 48, 14, 40, '#c4b5fd', 1) + rect(72, 40, 46, 54, '#e0f2fe', 2) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M60,88 Q74,34 92,64 Q108,92 122,40', '#451a03', 6) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M56,78 Q62,62 90,64 Q124,64 124,78 Q120,92 92,90 Q60,92 56,78 Z" fill="#a78bfa"/><path d="M68,78 Q74,70 92,71 Q112,71 112,78 Q108,85 92,84 Q70,85 68,78 Z" fill="#34d399"/>' + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figA2 = card(path('M60,36 H124 M78,36 V80 M106,36 V80', INK, 4) + rect(72, 80, 40, 9, '#b45309', 2) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figA3 = card(ball(74, 48, 10, '#fed7aa') + rect(62, 62, 24, 32, '#fca5a5', 7) + bub(130) + sep(174) + big(287, 84, '?', RED, 54), 126);
  var figSummary = centred(bub(86), 114);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-bubble',
    version: 1,
    minutes: 45,
    summary: q('Ánh sáng dội về từ hai mặt của một màng mỏng rồi gặp nhau. Bề dày màng quyết định màu nào sáng lên, màu nào tắt.', 'Light comes back from both faces of a thin film and meets. The thickness decides which colours brighten and which go out.'),
    terms: [q('màng mỏng', 'thin film'), q('giao thoa', 'interference'), q('bước sóng', 'wavelength'), q('lớp phủ chống phản xạ', 'anti-reflection coating')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Cốm hỏi vì sao', verified: '2026-12-27', title: q('Vì sao bong bóng xà phòng có đủ màu?', 'Why do soap bubbles have every colour? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=e7v7gx1qBLY' },
      { kind: 'video', lang: 'en', source: 'Khan Academy India - English', verified: '2026-12-27', title: q('Vì sao bong bóng xà phòng nhiều màu? (tiếng Anh)', 'Why do soap bubbles appear colourful?'), url: 'https://www.youtube.com/watch?v=eGJvcBFkHzg' }
    ],
    steps: {
      hook: {
        scenario: q('Con pha nước xà phòng, nhìn trong ly thì trong veo. Thổi lên, bong bóng lại đủ xanh, hồng, vàng, mà màu còn trôi và đổi liên tục.', 'You mix soap and water; in the glass it is clear. Blow, and the bubble shows green, pink and gold, sliding and changing all the time.'),
        prompt: q('Màu ở đâu ra vậy?', 'Where do the colours come from?'),
        figure: { svg: figHook, alt: q('Bong bóng xà phòng.', 'A soap bubble.') },
        options: [
          { text: q('Trong xà phòng có phẩm màu', 'There is dye in the soap') },
          { text: q('Bong bóng soi lại màu của đồ vật chung quanh', 'The bubble mirrors the colours of things around it') },
          { text: q('Ánh sáng dội từ hai mặt màng rồi gặp nhau', 'Light bounces off both faces of the film and meets') }
        ],
        answer: 2,
        reveal: q('Nước xà phòng không có màu. Ánh sáng trắng dội về từ mặt ngoài và mặt trong của cái vỏ mỏng. Hai phần ấy gặp nhau, màu thì mạnh lên, màu thì tắt đi. Vỏ chỗ dày chỗ mỏng nên màu khác nhau. Bong bóng cũng soi được cảnh vật, nhưng mờ thôi.', 'Soapy water has no colour. White light comes back from the outer and inner faces of the thin skin. The two parts meet: some colours grow stronger, others go out. The skin varies in thickness, so the colours vary. A bubble does mirror its surroundings too, but faintly.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-bubble/film',
        tasks: [
          { id: 'p11bb-t1', auto: true, text: q('Mở Hai tia gặp lại. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Two rays meet again. Get 4 cases right on the first guess.') },
          { id: 'p11bb-t2', auto: true, text: q('Mở Màu này từ đâu ra. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is the colour from. Get 4 cases right on the first guess.') },
          { id: 'p11bb-t3', auto: false, text: q('Nhúng một cái vòng vào nước xà phòng, dựng đứng trước cửa sổ. Màu nào nằm trên, màu nào nằm dưới? Kể rồi đánh dấu.', 'Dip a ring in soapy water and hold it upright by a window. Which colours sit on top, which below? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai mặt, hai tia', 'Two faces, two rays'), items: [
              { svg: figTwo, alt: q('Tia sáng dội ở mặt trên và mặt dưới của màng.', 'Rays coming back from both faces of a film.'), text: q('Ánh sáng tới màng: một phần dội ở **mặt ngoài**, một phần vào trong rồi dội ở **mặt trong**.', 'Light meets the film: part comes back from the **outer face**, part goes in and comes back from the **inner face**.') },
              { svg: figAdd, alt: q('Hai sóng cùng nhịp.', 'Two waves in step.'), text: q('Hai tia ra tới mắt con mà **khớp nhịp**, đỉnh gặp đỉnh, thì màu ấy **sáng lên**.', 'If the two rays reach your eye **in step**, crest on crest, that colour **grows bright**.') },
              { svg: figCancel, alt: q('Hai sóng ngược nhịp.', 'Two waves out of step.'), text: q('Nếu **ngược nhịp**, đỉnh gặp đáy, thì màu ấy **tắt**.', 'If they are **out of step**, crest on trough, that colour **goes out**.') }
          ] },
          { type: 'check', question: mc('p11bb-c1', 'predict',
            q('Nhúng khung dây vào nước xà phòng rồi dựng đứng, để yên. Các dải màu trên màng sẽ ra sao?', 'Dip a wire frame in soap solution, stand it upright and leave it. What will the bands of colour do?'),
            [
              [q('Đứng yên một chỗ, vì có ai đụng vào khung đâu', 'Stay where they are, since nobody is touching the frame at all'), q('Nước trong màng có nặng không?', 'Does the water in the film have weight?')],
              [q('Trôi dần xuống, vì phía trên mỏng đi', 'Drift downward, because the top gets thinner'), q('Nước chảy xuống, nên mỗi bề dày cũng dời xuống theo.', 'Water drains down, so each thickness moves down with it.'), true],
              [q('Chạy ngược lên trên', 'Move upward'), q('Nước trong màng chảy về phía nào?', 'Which way does the water drain?')],
              [q('Biến mất ngay khi dựng khung lên, vì màng bị khô', 'Vanish as soon as the frame is upright, as the film dries'), q('Màng có khô ngay trong một giây không?', 'Could it dry in a second?')]
            ],
            q('Mỗi màu đánh dấu một bề dày, như đường đồng mức trên bản đồ. Nhìn màu là biết chỗ nào mỏng.', 'Each colour marks one thickness, like contour lines on a map. From the colours you can tell where it is thin.'),
            { svg: figC1, alt: q('Khung màng xà phòng dựng đứng.', 'An upright frame of soap film.') }) },
          { type: 'chain', title: q('Bề dày chọn màu', 'Thickness picks the colour'), items: [
              { svg: figWhite, alt: q('Sóng dài màu đỏ, sóng ngắn màu xanh.', 'A long red wave and a short blue one.'), text: q('Ánh sáng trắng gồm nhiều màu. **Đỏ bước sóng dài**, **xanh tím ngắn**, nên mỗi màu khớp ở một **bề dày** khác.', 'White light holds many colours. **Red waves are long**, **violet ones short**, so each fits a different **thickness**.') },
              { svg: figThick, alt: q('Màng trên mỏng dưới dày.', 'A film thin above, thick below.'), text: q('Màng **trên mỏng, dưới dày**, nên thành từng **dải màu** nằm ngang.', 'The film is **thin above and thick below**, so the colours lie in level **bands**.') },
              { svg: figBlack, alt: q('Dải đen trên cùng.', 'A black band on top.'), text: q('Chỗ **mỏng nhất** hoá **đen**: tia ở mặt ngoài bị lật ngược khi dội, nên **mọi màu đều tắt**.', 'The **thinnest** part turns **black**: the outer ray flips as it comes back, so **every colour cancels**.') }
          ] },
          { type: 'check', question: mc('p11bb-c2', 'explain',
            q('Chút dầu loang trên đường ướt thì sặc sỡ. Cũng dầu ấy đổ đầy chậu thì không. Vì sao?', 'A little oil on a wet road is brightly coloured. A basin full of the same oil is not. Why?'),
            [
              [q('Vì dầu trong chậu cũ hơn', 'Because the oil in the basin is older'), q('Đề nói cùng một thứ dầu mà?', 'Is it not the same oil?')],
              [q('Vì nước mưa có sẵn nhiều màu', 'Because rain has colours in it'), q('Nước mưa trong ly có màu không?', 'Is rain in a glass coloured?')],
              [q('Vì lớp dầu trên nước mới đủ mỏng', 'Because just the oil on water is thin enough'), q('Dày quá thì các màu chồng lên nhau, ta thấy như cũ.', 'If too thick, the colours overlap and it looks plain.'), true],
              [q('Vì mặt đường nhám làm dầu bị vỡ ra thành những hạt màu nhỏ', 'Because the rough road breaks the oil up into many small coloured grains'), q('Dầu có đổi màu khi chia nhỏ không?', 'Does oil change colour when split?')]
            ],
            q('Dầu nhẹ hơn nước nên loang ra rất rộng. Một muỗng có thể phủ cả mặt ao: vì vậy đổ nhớt xuống cống hại lắm.', 'Oil floats and spreads very wide. A spoonful can cover a pond, which is why pouring engine oil down a drain does such harm.'),
            { svg: figC2, alt: q('Vũng dầu.', 'A patch of oil.') }) },
          { type: 'chain', title: q('Người ta dùng vào việc gì?', 'What is it good for?'), items: [
              { svg: figLens, alt: q('Cặp kính ánh tím.', 'Glasses with a violet sheen.'), text: q('Phủ lên kính một **lớp mỏng đúng cỡ**, tia dội **tắt bớt**: kính **đỡ chói**, sáng rõ hơn.', 'Put a layer of **just the right thickness** on glass and reflections **fade**: **less glare**, a clearer view.') },
              { svg: figCD, alt: q('Mặt đĩa CD.', 'The face of a CD.'), text: q('**Đĩa CD**, **cánh bướm xanh**, lông công cũng lấy màu từ **khía cực nhỏ**, gần như không cần phẩm.', '**CDs**, **blue butterflies** and peacock feathers also get colour from **very fine structure**, with little or no dye.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta chỉ tính hai tia đầu. Thật ra còn các tia dội thêm nhiều lần, và nhìn nghiêng thì đường đi cũng đổi.', 'We count just the first two rays. There are further bounces, and looking at a slant changes the path too.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: hai tia về tới mắt khớp nhịp hay ngược nhịp?', 'Ask: do the two rays arrive in step or out of step?') },
        keyPoints: [
          { svg: figTwo, alt: q('Hai tia dội.', 'Two reflected rays.'), text: q('Màng mỏng gửi về hai tia từ hai mặt.', 'A thin film sends back two rays, one per face.') },
          { svg: figThick, alt: q('Màng dày mỏng.', 'A film of varying thickness.'), text: q('Bề dày quyết định màu nào sáng, màu nào tắt.', 'Thickness decides which colours shine or fade.') },
          { svg: figLens, alt: q('Kính có lớp phủ.', 'Coated glasses.'), text: q('Lớp phủ đúng cỡ làm kính bớt chói.', 'A layer of the right thickness cuts glare.') }
        ],
        links: [
          { lesson: 'p11-interference', note: q('Con đã biết hai sóng gặp nhau thì có chỗ mạnh, chỗ tắt. Bài này cho hai tia sáng tách ra từ cùng một tia gặp lại nhau.', 'You know that where two waves meet, some places are strong and some still. Here two rays split from a single ray meet again.') }
        ]
      },
      practice: {
        questions: [
          mc('p11bb-p1', 'find-error',
            q('Bạn con nói: “Thêm ánh sáng vào ánh sáng thì lúc nào cũng sáng hơn.” Nhầm ở đâu?', 'Your friend says, “Light added to light always gives more light.” Where is the slip?'),
            [
              [q('Không nhầm, cộng thêm thì phải nhiều hơn chứ sao ít đi được', 'No slip: when you add something there must be more, for how could it be less'), q('Hai sóng nước ngược nhịp gặp nhau thì mặt nước ra sao?', 'What does water do when opposite waves meet?')],
              [q('Ánh sáng không cộng với nhau được, chúng dội ra', 'Light cannot add up at all, because rays bounce off each other'), q('Hai đèn pin cắt nhau có dội ra không?', 'Do two torch beams bounce apart?')],
              [q('Phải là hai màu khác nhau mới sáng hơn', 'It takes two different colours to be brighter'), q('Hai bóng đèn trắng có sáng hơn một bóng không?', 'Are two white lamps brighter than one?')],
              [q('Gặp nhau ngược nhịp thì chúng tắt nhau', 'Meeting out of step, they cancel'), q('Hai nửa nhịp ngược nhau cộng lại bằng không.', 'Two opposite half-beats add up to nothing.'), true]
            ],
            q('Hai bóng đèn thường thì nhịp loạn xạ nên ta chỉ thấy sáng thêm. Hai tia tách ra từ một tia thì mới giữ được nhịp.', 'Two ordinary lamps have no steady rhythm, so we just see more light. Two rays split from one ray do keep time.'),
            { svg: figP1, alt: q('Hai tia sáng gặp nhau.', 'Two rays meeting.') }),
          mc('p11bb-p2', 'what-if',
            q('Nếu trong phòng chỉ có đèn vàng một bước sóng thì màng xà phòng dựng đứng trông thế nào?', 'In a room lit by yellow light of a single wavelength, how does an upright soap film look?'),
            [
              [q('Đủ màu như ngoài nắng', 'All colours, as in sunlight'), q('Đèn ấy có tia đỏ hay tia xanh không?', 'Does that lamp give red or blue?')],
              [q('Vàng đều từ trên xuống dưới', 'Even yellow from top to bottom'), q('Bề dày trên dưới có bằng nhau không?', 'Is it equally thick all the way?')],
              [q('Các vạch vàng và tối xen nhau', 'Yellow and dark stripes in turn'), q('Chỗ thì khớp nhịp, chỗ thì ngược nhịp.', 'In step in some places, opposed in others.'), true],
              [q('Đen thui, vì màng xà phòng chỉ dội được ánh sáng trắng thôi', 'Fully black, since a soap film can send back white light and nothing else'), q('Ánh sáng trắng gồm những gì?', 'What is white light made of?')]
            ],
            q('Người thợ kính dùng đúng mẹo này: chiếu đèn một màu, đếm vạch, là biết mặt kính lồi lõm tới phần triệu mét.', 'Lens makers use this very trick: shine one colour, count the stripes, and see bumps of a millionth of a metre.'),
            { svg: figP2, alt: q('Đèn vàng.', 'A yellow lamp.') }),
          mc('p11bb-p3', 'explain',
            q('Kính mắt có lớp chống chói. Nghiêng đi thì thấy ánh xanh hoặc tím mờ. Vì sao?', 'Glasses have an anti-glare coating. Tilt them and you see a faint green or violet sheen. Why?'),
            [
              [q('Vì thợ pha thêm phẩm màu vào kính để người ta dễ nhận ra hàng thật', 'Because makers add dye to the glass so that buyers can tell it is the real thing'), q('Nhìn thẳng qua kính có thấy màu ấy không?', 'Do you see that colour looking through?')],
              [q('Vì lớp phủ không tắt đều mọi màu', 'Because the coating does not cancel all colours equally'), q('Một bề dày chỉ hợp nhất với một bước sóng.', 'One thickness suits one wavelength best.'), true],
              [q('Vì kính bị trầy', 'Because the glass is scratched'), q('Kính mới có ánh ấy không?', 'Do new glasses show it?')],
              [q('Vì mắt mình mỏi', 'Because your eyes are tired'), q('Người khác nhìn có thấy không?', 'Do others see it too?')]
            ],
            q('Lớp phủ giúp ánh sáng đi qua nhiều hơn, dội lại ít hơn. Ống kính máy ảnh phủ nhiều lớp để bớt dội được nhiều màu cùng lúc.', 'The coating lets more light through and sends less back. Camera lenses have many layers, to cut the bounce of many colours at once.'),
            { svg: figP3, alt: q('Cặp kính.', 'A pair of glasses.') }),
          {
            id: 'p11bb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Tia xanh lục dài 520 nm trong không khí. Vào lớp phủ, bước sóng ngắn đi 1,3 lần. Lớp phủ dày một phần tư bước sóng mới ấy. Nó dày bao nhiêu nm?', 'Green light has a wavelength of 520 nm in air. In the coating it is 1.3 times shorter. The coating is a quarter of that new wavelength. How many nm thick is it?'),
            figure: { svg: figP4, alt: q('Tấm kính có lớp phủ.', 'Coated glass.') },
            answer: 100, tolerance: 0, unit: q('nm', 'nm'),
            commonErrors: [
              { value: 130, feedback: q('Con quên rằng trong lớp phủ bước sóng ngắn đi.', 'You forgot the wavelength is shorter inside.') },
              { value: 400, feedback: q('Đó là bước sóng trong lớp phủ. Còn một bước nữa.', 'That is the wavelength in the coating. One step left.') }
            ],
            wrongFeedback: q('Tìm bước sóng trong lớp phủ trước.', 'First find the wavelength in the coating.'),
            hint: q('520 : 1,3 = 400 nm.', '520 ÷ 1.3 = 400 nm.'),
            explain: q('400 : 4 = 100 nm. Tia đi vào rồi đi ra là nửa bước sóng, nên hai tia dội ngược nhịp và tắt nhau.', '400 ÷ 4 = 100 nm. In and out makes half a wavelength, so the two reflections oppose and cancel.')
          },
          {
            id: 'p11bb-p5', type: 'order', kind: 'predict',
            prompt: q('Đời một bong bóng đi qua những bước nào? Xếp thứ tự.', 'What happens in the life of a bubble? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Thổi hơi vào, màng căng tròn', 'Air is blown in and the film rounds out') },
              { text: q('Nước trong màng chảy dần xuống đáy', 'Water in the film drains to the bottom') },
              { text: q('Đỉnh mỏng tới mức hoá đen', 'The top gets so thin that it turns black') },
              { text: q('Màng thủng ở đỉnh và vỡ tung', 'The film breaks at the top and bursts') }
            ],
            wrongFeedback: q('Phải có nước chảy đi thì đỉnh mới mỏng.', 'The top thins after water has drained.'),
            hint: q('Căng, chảy, đen, vỡ.', 'Round, drain, black, burst.'),
            explain: q('Con canh thử: thấy mảng đen ở đỉnh là đếm ngược được rồi. Chậm lắm cũng chỉ vài giây.', 'Try it: once you see black at the top, start counting down. It rarely lasts more than a few seconds.')
          },
          mc('p11bb-p6', 'compute',
            q('Màng bong bóng dày 500 nm. Sợi tóc dày chừng 80 nghìn nm. Phải chồng bao nhiêu lớp màng mới dày bằng sợi tóc?', 'A bubble’s film is 500 nm thick. A hair is about 80 thousand nm. How many films stacked up are as thick as the hair?'),
            [
              [q('160 lớp', '160 layers'), q('80 nghìn : 500 = 160.', '80 thousand ÷ 500 = 160.'), true],
              [q('16 lớp', '16 layers'), q('Con rớt một số không. Nhân lại với 500 xem.', 'You dropped a zero. Multiply back by 500.')],
              [q('79500 lớp', '79500 layers'), q('Con trừ. Muốn biết gấp mấy lần thì làm phép gì?', 'You subtracted. How do you find “how many times”?')],
              [q('1600 lớp', '1600 layers'), q('Con dư một số không. Nhân lại với 500 xem.', 'One zero too many. Multiply back by 500.')]
            ],
            q('Mỏng vậy mà mắt con thấy được chỗ dày chỗ mỏng chênh nhau vài chục nanomét, chỉ nhờ màu. Chẳng thước nào ở nhà làm nổi.', 'So thin, yet by colour alone your eye can spot differences of a few tens of nanometres. No ruler at home can do that.'),
            { svg: figP6, alt: q('Sợi tóc.', 'A hair.') })
        ]
      },
      apply: {
        intro: q('Khúc cua sau mưa, chiếc xích đu, và em nhỏ thổi bong bóng.', 'A wet bend, a swing, and a child blowing bubbles.'),
        questions: [
          mc('p11bb-a1', 'real-world',
            q('Trời vừa mưa. Con đạp xe tới khúc cua, thấy mặt đường loang loáng xanh tím. Con làm gì?', 'It has just rained. Cycling towards a bend, you see green and violet shimmering on the road. What do you do?'),
            [
              [q('Thắng nhẹ từ xa, vòng tránh chỗ ấy', 'Brake gently early and steer around it'), q('Có lớp dầu trên nước, bánh xe mất bám.', 'There is oil on the water, so tyres lose grip.'), true],
              [q('Thắng gấp ngay lúc bánh xe vừa chạm vào chỗ loang màu đó', 'Brake hard at the very moment the wheels reach the coloured patch'), q('Bánh trượt trên dầu thì thắng còn ăn không?', 'Do brakes help when wheels slide on oil?')],
              [q('Chạy nhanh qua cho mau hết', 'Speed up to get it over with'), q('Đang cua mà bánh trượt thì ngã về đâu?', 'If wheels slip in a bend, where do you fall?')],
              [q('Dừng lại sờ thử', 'Stop there to touch it'), q('Đứng giữa khúc cua có xe tới thì sao?', 'What if a car comes round the bend?')]
            ],
            q('Lúc mới mưa là trơn nhất: nước đẩy dầu nhớt đọng trên đường nổi lên. Mưa lâu thì trôi bớt.', 'Roads are slickest as rain begins: water lifts the oil left by traffic. Long rain washes some of it away.'),
            { svg: figA1, alt: q('Vết dầu nhiều màu.', 'A coloured oil patch.') }),
          mc('p11bb-a2', 'connect',
            q('Hai bạn cùng đẩy một chiếc xích đu. Cùng nhịp thì lên cao vút. Ngược nhịp thì nó đứng im. Giống điều gì trong bài?', 'Two friends push one swing. In rhythm it soars. In opposite rhythm it stays still. What in the lesson is this like?'),
            [
              [q('Nước chảy xuống đáy màng', 'Water draining down the film'), q('Nước chảy có theo nhịp nào không?', 'Does draining water keep a beat?')],
              [q('Thuốc nhuộm trên áo', 'The dye in a shirt'), q('Thuốc nhuộm có hai bên đẩy nhau không?', 'Does a dye have two pushers?')],
              [q('Bong bóng vỡ', 'A bubble bursting'), q('Lúc vỡ thì còn tia nào gặp nhau không?', 'Do any rays meet once it bursts?')],
              [q('Hai tia dội về từ hai mặt màng', 'The two rays sent back by the film’s two faces'), q('Khớp nhịp thì mạnh thêm, ngược nhịp thì mất.', 'In time they build up; opposed they vanish.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hai bạn đẩy thì mệt, công mất đi. Ánh sáng tắt ở phía dội về thì đi xuyên qua màng, không mất.', 'The picture breaks at one point: the pushers waste effort. Light cancelled on the way back passes through the film instead; none is lost.'),
            { svg: figA2, alt: q('Chiếc xích đu.', 'A swing.') }),
          {
            id: 'p11bb-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ khóc: “Bong bóng nào của em cũng vỡ!” Con giải thích và giúp em thế nào?', 'A little one cries, “All my bubbles pop!” How do you explain and help?'),
            figure: { svg: figA3, alt: q('Em nhỏ và bong bóng.', 'A small child and a bubble.') },
            points: [
              q('Dỗ em trước, đừng cười.', 'Comfort first, do not laugh.'),
              q('Nói dễ hiểu: màng mỏng dần rồi rách.', 'Say simply: the film thins and tears.'),
              q('Rủ em thử cách làm nó lâu vỡ hơn.', 'Try together to make them last.')
            ],
            model: q('Ừ, tiếc ghê ha. Cái vỏ bong bóng mỏng hơn sợi tóc cả trăm lần. Nước trong vỏ cứ chảy xuống, trên đỉnh mỏng quá thì rách. Mình pha thêm chút đường cho nước đặc lại, thổi chỗ mát, ít gió nha. Rồi hai đứa mình canh: hễ thấy đỉnh hết màu là la lên “sắp vỡ!”.', 'Yes, what a pity. A bubble’s skin is over a hundred times thinner than a hair. Its water keeps sliding down, and when the top is too thin it tears. Let us add a little sugar to thicken it and blow where it is cool and still. Then we watch: when the top loses its colour, shout “It is going to pop!”'),
            explain: q('Đường hay glycerin giữ nước lại, nên màng lâu khô. Đừng để nước xà phòng vào mắt hay miệng em.', 'Sugar or glycerine holds water, so the film dries more slowly. Keep the soap out of small eyes and mouths.')
          }
        ],
        mission: q('Pha nước rửa chén với nước và một muỗng đường. Nhúng miệng ly vào cho có màng, dựng nghiêng ly dưới đèn. Bấm giờ từ lúc thấy dải màu tới lúc đỉnh hoá đen. Thử lại khi không có đường.', 'Mix washing-up liquid, water and a spoonful of sugar. Dip the rim of a glass to get a film and tilt it under a lamp. Time it from the first bands to a black top. Repeat without sugar.')
      },
      review: {
        cards: [
          { id: 'p11bb-r1', front: q('Vì sao bong bóng có màu?', 'Why do bubbles have colours?'), back: q('Hai tia dội từ hai mặt màng giao thoa với nhau.', 'Rays from the film’s two faces interfere.') },
          { id: 'p11bb-r2', front: q('Màu phụ thuộc vào gì?', 'What sets the colour?'), back: q('Bề dày của màng ở chỗ đó.', 'How thick the film is at that spot.') },
          { id: 'p11bb-r3', front: q('Vì sao đỉnh hoá đen trước khi vỡ?', 'Why does the top go black before it bursts?'), back: q('Màng quá mỏng, mọi màu đều tắt.', 'It is too thin, and every colour cancels.') },
          { id: 'p11bb-r4', front: q('Lớp phủ chống chói dày bao nhiêu?', 'How thick is an anti-glare layer?'), back: q('Một phần tư bước sóng trong lớp phủ.', 'A quarter of the wavelength inside it.') },
          { id: 'p11bb-r5', front: q('Đường loang màu sau mưa nghĩa là gì?', 'What do colours on a wet road mean?'), back: q('Có dầu, rất trơn: chạy chậm, tránh ra.', 'Oil, very slippery: slow down and avoid it.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
