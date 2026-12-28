/* Lesson: p11-radio — Truyền thông tin bằng sóng vô tuyến (Chuyên đề Vật lí 11). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-radio/radio-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c';
  function tick(x, y) { return path('M' + (x - 13) + ',' + y + ' L' + (x - 3) + ',' + (y + 11) + ' L' + (x + 15) + ',' + (y - 13), GN, 7); }
  function rect(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function tower(x, c) { return path('M' + x + ',34 L' + (x - 14) + ',100 M' + x + ',34 L' + (x + 14) + ',100 M' + (x - 8) + ',74 H' + (x + 8), c || INK, 4) + ball(x, 32, 5, RD); }
  function radio(x) { return rect(x - 32, 48, 64, 46, '#fdba74', 7) + ball(x - 13, 71, 12, '#fff') + path('M' + (x + 9) + ',62 H' + (x + 22) + ' M' + (x + 9) + ',78 H' + (x + 22), INK, 4) + path('M' + (x + 18) + ',46 L' + (x + 28) + ',26', INK, 4); }
  function phone(x) { return rect(x - 17, 28, 34, 72, '#334155', 7) + rect(x - 12, 38, 24, 48, '#bae6fd', 2); }
  /** carrier: k 0 plain, 1 AM, 2 FM */
  function wav(x, w, y, a, k, c) { var d = '', ph = 0, i, t, h; for (i = 0; i <= w; i += 1) { t = i / w; h = k === 1 ? a * (0.6 + 0.4 * Math.sin(t * 2 * Math.PI)) : a; ph += 2 * Math.PI / (k === 2 ? 11 + 5.5 * Math.sin(t * 2 * Math.PI) : k === 3 ? w : 9); d += (i ? ' L' : 'M') + (x + i) + ',' + (Math.round((y - h * Math.sin(ph)) * 10) / 10); } return path(d, c, 3); }
  function bits(x, y, h, c) { var b = [1, 0, 1, 1, 0], d = 'M' + x + ',' + (y - h), i; for (i = 0; i < 5; i++) d += ' V' + (b[i] ? y - h : y + h) + ' H' + (x + (i + 1) * 14); return path(d, c, 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(radio(78) + sep(126) + '<path d="M176,38 Q142,42 142,66 Q142,90 176,94 Q158,84 158,66 Q158,48 176,38 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>' + sep(190) + ball(222, 64, 17, '#fde047') + sep(256) + big(334, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figCarrier = card(wav(46, 70, 64, 22, 3, OR) + sep(130) + wav(146, 70, 64, 24, 0, BL) + sep(230) + tick(264, 62), 126);
  var figAm = centred(wav(46, 130, 64, 36, 1, RD) + sep(192) + big(242, 78, 'AM', RD, 38), 41);
  var figFm = centred(wav(46, 130, 64, 30, 2, GN) + sep(192) + big(242, 78, 'FM', GN, 38), 42);

  /* learning part 2 */
  var figFade = centred(tower(66) + wav(92, 34, 64, 26, 0, BL) + wav(134, 34, 64, 14, 0, BL) + wav(176, 34, 64, 6, 0, BL), 69);
  var figSample = centred(path('M46,100 V80 M60,100 V56 M74,100 V44 M88,100 V52 M102,100 V74 M116,100 V88', BL, 5) + path('M42,100 H122', INK, 4) + sep(138) + bits(154, 64, 20, BL), 67);
  var figClean = card(path('M46,46 L54,38 L62,44 L66,84 L74,92 L82,82 L86,44 L94,36 L104,46 L114,40 L118,86 L126,92', OR, 4) + sep(142) + tower(172, BL) + sep(202) + bits(218, 64, 20, GN) + sep(302) + tick(334, 62), 126);

  /* where you meet it */
  var figPhone = centred(phone(68) + path('M94,50 Q104,64 94,78 M108,42 Q122,64 108,86', BL, 4) + sep(136) + tower(168) + sep(198) + path('M212,82 Q240,40 268,82', GN, 7), 40);
  var figWifi = centred(rect(46, 66, 52, 24, '#e2e8f0', 5) + path('M58,64 V38 M86,64 V38', INK, 5) + sep(114) + path('M128,54 Q136,64 128,74 M140,46 Q152,64 140,82', BL, 4) + rect(164, 28, 14, 74, '#fca5a5', 2) + path('M192,56 Q198,64 192,72', BL, 4) + sep(210) + phone(242), 48);

  /* questions */
  var figC1 = card('<path d="M76,24 L52,68 H72 L62,104 L100,56 H78 L92,24 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(116) + radio(166) + sep(214) + big(334, 84, '?', RED, 54), 126);
  var figC2 = card(rect(44, 42, 72, 46, '#fdba74', 6) + ball(65, 65, 9, '#fff') + ball(95, 65, 9, '#fff') + sep(132) + rect(150, 30, 46, 68, '#dbeafe', 4) + path('M166,78 V48 H182 V74', BL, 4) + ball(161, 78, 6, BL) + ball(177, 75, 6, BL) + sep(212) + big(334, 84, '?', RED, 54), 126);
  var figP1 = card(path('M46,100 V72 M66,100 V44 M86,100 V68', BL, 5) + path('M42,100 H92', INK, 4) + sep(108) + path('M124,100 V72 M132,100 V56 M140,100 V46 M148,100 V44 M156,100 V52 M164,100 V68', BL, 5) + path('M120,100 H170', INK, 4) + sep(188) + big(334, 84, '?', RED, 54), 126);
  var figP2 = card(tower(68, RD) + tower(110, BL) + sep(140) + radio(188) + sep(236) + big(334, 84, '?', RED, 54), 126);
  var figP3 = card(path('M44,96 Q130,44 216,96', GN, 7) + tower(66) + sep(232) + big(334, 84, '?', RED, 54), 126);
  var figP4 = card(radio(78) + sep(126) + path('M160,28 V100 M152,28 H168 M152,100 H168', RD, 5) + sep(194) + big(334, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(phone(68) + sep(104) + bits(122, 64, 20, BL) + sep(210) + big(334, 84, '?', RED, 54), 126);
  var figA1 = card(path('M52,64 Q52,36 82,36 Q112,36 112,62 Q112,86 84,86 Q64,86 64,66 Q64,52 82,52 Q96,52 94,64', '#64748b', 6) + sep(130) + '<path d="M150,58 L182,32 L214,58 V96 H150 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + sep(232) + big(334, 84, '?', RED, 54), 126);
  var figA2 = card('<path d="M44,70 L66,64 Q82,80 104,58 L112,70 Q100,90 72,86 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M70,68 Q62,34 84,26 Q86,50 98,64 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + ball(112, 56, 10, '#cbd5e1') + '<path d="M122,53 L132,57 L122,60 Z" fill="#fb923c" stroke="' + INK + '" stroke-width="2"/>' + path('M84,88 V94', INK, 3) + rect(72, 94, 24, 12, '#fef3c7', 2) + sep(148) + big(334, 84, '?', RED, 54), 126);
  var figA3 = card(radio(78) + sep(126) + rect(142, 36, 74, 54, '#334155', 5) + path('M168,90 V100 H190 V90', INK, 4) + sep(234) + big(334, 84, '?', RED, 54), 126);
  var figSummary = card(wav(46, 60, 64, 22, 3, OR) + sep(120) + wav(134, 80, 64, 34, 1, RD) + sep(228) + bits(244, 64, 20, BL) + sep(328) + tick(356, 62), 126);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-radio',
    version: 1,
    minutes: 45,
    summary: q('Tiếng nói cưỡi trên sóng mang: AM đổi độ cao, FM đổi độ dày. Đổi ra 0 và 1 thì mỗi trạm dựng lại được, nhiễu không cộng dồn.', 'Sound rides on a carrier: AM changes height, FM changes spacing. As 0 and 1, each station rebuilds it, and noise does not pile up.'),
    terms: [q('sóng mang', 'carrier wave'), q('biến điệu', 'modulation'), q('lấy mẫu', 'sampling'), q('tín hiệu số', 'digital signal')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học nhanh 6 phút', verified: '2026-12-27', title: q('Chuyên đề Vật lí 11, Bài 4: Biến điệu', 'Grade 11 special topic: modulation (Vietnamese)'), url: 'https://www.youtube.com/watch?v=oIsHEEKo0OY' },
      { kind: 'video', lang: 'en', source: 'Inspire Sound Pro', verified: '2026-12-27', title: q('AM và FM: sóng vô tuyến chở âm thanh thế nào (tiếng Anh)', 'Radio Modulation Explained: AM vs FM'), url: 'https://www.youtube.com/watch?v=wnbmlxMYwSo' }
    ],
    steps: {
      hook: {
        scenario: q('Khuya, cái đài cũ của ông bắt được một đài AM nước ngoài, xa cả nghìn km. Trưa hôm sau vặn đúng chỗ đó, chỉ nghe rè.', 'Late at night Grandpa’s old radio picks up a foreign AM station a thousand km away. Next noon, at the same spot, there is just hiss.'),
        prompt: q('Vì sao ban đêm mới nghe được?', 'Why just at night?'),
        figure: { svg: figHook, alt: q('Chiếc đài, mặt trăng, mặt trời.', 'A radio, the Moon, the Sun.') },
        options: [
          { text: q('Ban ngày đài ấy nghỉ phát', 'The station rests by day') },
          { text: q('Đêm lạnh nên đài chạy khoẻ hơn', 'Radios work better in the cold') },
          { text: q('Đêm, sóng dội được từ trên cao về', 'At night waves bounce back from high up') }
        ],
        answer: 2,
        reveal: q('Trên cao chừng trăm km có những lớp khí mang điện, dội sóng AM trở lại mặt đất. Ban ngày, nắng tạo thêm một lớp thấp hơn, nuốt mất sóng trước khi nó lên tới nơi. Đêm xuống, lớp thấp ấy tan đi. Sóng lên cao, dội về, và rơi xuống tận nhà ông.', 'About a hundred km up, layers of charged gas bounce AM waves back to the ground. By day sunlight makes a lower layer that swallows the waves on the way. At night that layer fades. Waves go up, bounce back and land at Grandpa’s home.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-radio/radio-lab',
        tasks: [
          { id: 'p11rd-t1', auto: true, text: q('Mở Sóng loại nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which kind of wave. Get 4 cases right on the first guess.') },
          { id: 'p11rd-t2', auto: true, text: q('Mở Qua nhiều trạm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Through many stations. Get 4 cases right on the first guess.') },
          { id: 'p11rd-t3', auto: false, text: q('Gọi một điện thoại khác, bọc nó trong giấy bạc bếp rồi gọi lại. Còn đổ chuông không? Làm xong thì đánh dấu.', 'Call another phone, wrap it in kitchen foil and call again. Does it still ring? Tick when done.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mượn sóng chở tiếng', 'Borrowing a wave to carry sound'), items: [
              { svg: figCarrier, alt: q('Một sóng thưa, một sóng dày.', 'A slow wave and a rapid wave.'), text: q('Tiếng nói **dao động chậm**, phát thẳng thì cần ăng ten dài **hàng km**. Vì vậy phải nhờ **sóng mang** tần số cao.', 'Speech **vibrates slowly**; sent directly it needs aerials **km long**. So we use a high-frequency **carrier wave**.') },
              { svg: figAm, alt: q('Sóng có đỉnh cao thấp, chữ AM.', 'A wave with tall and short peaks, the letters AM.'), text: q('**AM**: tiếng làm sóng mang **cao thấp** khác nhau. Độ dày giữ nguyên.', '**AM**: the sound makes the carrier **taller or shorter**. The spacing stays the same.') },
              { svg: figFm, alt: q('Sóng chỗ dày chỗ thưa, chữ FM.', 'A wave crowded then spread, the letters FM.'), text: q('**FM**: tiếng làm sóng mang **dày thưa** khác nhau. Độ cao giữ nguyên.', '**FM**: the sound makes the carrier **crowded or spread out**. The height stays the same.') }
          ] },
          { type: 'check', question: mc('p11rd-c1', 'explain',
            q('Trời giông, mỗi lần chớp là đài AM kêu lẹt xẹt. Đài FM gần như không sao. Vì sao?', 'In a thunderstorm an AM radio crackles at each flash. FM is hardly bothered. Why?'),
            [
              [q('Đài FM phát từ dưới lòng đất nên tránh được sét', 'FM is sent from under the ground, well away from lightning'), q('Ăng ten FM thường đặt ở đâu?', 'Where are FM masts usually put?')],
              [q('Sét làm đổi độ cao sóng, mà FM không ghi tiếng ở đó', 'Lightning alters wave height, but FM keeps no sound there'), q('Máy FM chỉ đọc độ dày thưa.', 'An FM set just reads the spacing.'), true],
              [q('Sét chỉ đánh vào những chiếc đài đời cũ, có vỏ gỗ', 'Lightning just hits old radios in wooden cases'), q('Đài có bị sét đánh trúng không, hay chỉ kêu?', 'Was the radio struck, or did it just crackle?')],
              [q('FM chạy nhanh hơn AM nên tới trước tia chớp', 'FM travels faster than AM and beats the flash'), q('Hai loại sóng ấy có tốc độ khác nhau không?', 'Do the two waves differ in speed?')]
            ],
            q('Bù lại, AM cần dải tần hẹp hơn và đi được xa hơn, nên vẫn còn chỗ dùng, như liên lạc của máy bay.', 'In return AM needs a narrower band and can go farther, so it still has uses, such as aircraft radio.'),
            { svg: figC1, alt: q('Tia chớp và chiếc đài.', 'A lightning flash and a radio.') }) },
          { type: 'chain', title: q('Đi xa mà vẫn rõ', 'Far yet clear'), items: [
              { svg: figFade, alt: q('Cột phát, sóng nhỏ dần.', 'A mast and shrinking waves.'), text: q('Càng xa, sóng càng **yếu**. Trạm giữa đường khuếch đại lên, nhưng to luôn cả **nhiễu**.', 'Farther out, waves grow **weaker**. A relay station boosts them, but boosts the **noise** too.') },
              { svg: figSample, alt: q('Các vạch đo, rồi xung vuông.', 'Sampling bars, then square pulses.'), text: q('**Đổi ra số**: đo tín hiệu thật dày (**lấy mẫu**), ghi mỗi lần đo bằng dãy **0 và 1**.', '**Going digital**: measure the signal very often (**sampling**) and write each reading as **0 and 1**.') },
              { svg: figClean, alt: q('Xung méo qua trạm thành xung vuông.', 'Bent pulses leave a station square.'), text: q('Số bị méo chút ít vẫn **đoán lại được**. Mỗi trạm **dựng lại như mới**, bỏ nhiễu đi.', 'Slightly bent digits can still be **recognised**. Each station **rebuilds them as new** and drops the noise.') }
          ] },
          { type: 'check', question: mc('p11rd-c2', 'predict',
            q('Chép băng cát xét, rồi chép lại từ bản chép, qua 20 đời. Làm y vậy với tệp nhạc số. Bản cuối nghe ra sao?', 'Copy a cassette, then copy the copy, 20 times over. Do the same with a digital music file. How do the last ones sound?'),
            [
              [q('Cả hai đều rè như nhau', 'Both hiss equally'), q('Tệp số có thêm nhiễu mỗi lần chép không?', 'Does a file gain noise at each copy?')],
              [q('Tệp nhạc rè, băng thì trong', 'The file hisses, the tape stays clear'), q('Băng từ ghi 0 với 1, hay ghi cả nhiễu?', 'Does tape store 0 and 1, or the noise too?')],
              [q('Băng rè, tệp nhạc y như đầu', 'The tape hisses, the file is as new'), q('0 vẫn là 0, 1 vẫn là 1.', '0 stays 0, and 1 stays 1.'), true],
              [q('Cả hai đều to dần lên', 'Both grow louder'), q('Chép lại có làm tăng âm lượng không?', 'Does copying raise the volume?')]
            ],
            q('Nhưng nén tệp lại nhiều lần thì có mất chi tiết. Ảnh gửi qua gửi lại bị mờ là vì ứng dụng nén, không phải vì chép.', 'Squeezing a file again and again does lose detail. Photos blur when forwarded because apps compress them, not because they are copied.'),
            { svg: figC2, alt: q('Băng cát xét và tệp nhạc.', 'A cassette and a music file.') }) },
          { type: 'chain', title: q('Gặp ở đâu', 'Where you meet it'), items: [
              { svg: figPhone, alt: q('Điện thoại, cột sóng, sợi cáp.', 'A phone, a mast, a cable.'), text: q('**Điện thoại** nói bằng sóng tới **trạm gần nhất**. Từ đó phần lớn chặng đường đi bằng **cáp quang**.', 'A **phone** talks by radio to the **nearest mast**. From there most of the way is by **optical fibre**.') },
              { svg: figWifi, alt: q('Bộ phát, bức tường, điện thoại.', 'A router, a wall, a phone.'), text: q('**Wi-Fi** yếu đi khi qua **tường dày**, tủ sắt. Đặt bộ phát **giữa nhà, trên cao**.', '**Wi-Fi** weakens through **thick walls** and metal. Put the box **mid-house, up high**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ở đây vẽ tiếng nói như một sóng đơn. Tiếng thật gồm rất nhiều sóng chồng lên nhau.', 'Sound is drawn here as one simple wave. Real sound is very many waves on top of each other.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tiếng nói lên sóng mang, rồi thành xung vuông.', 'Sound on a carrier, then square pulses.') },
        keyPoints: [
          { svg: figAm, alt: q('AM: độ cao đổi.', 'AM: height changes.'), text: q('FM thì độ dày thưa đổi.', 'With FM the spacing changes.') },
          { svg: figFade, alt: q('Đi xa thì yếu, lẫn nhiễu.', 'Distance weakens and adds noise.'), text: q('Khuếch đại thì to luôn nhiễu.', 'Boosting raises the noise too.') },
          { svg: figClean, alt: q('Số thì dựng lại được.', 'Digits can be rebuilt.'), text: q('Trừ khi méo quá, đoán sai.', 'Unless bent so far that guesses fail.') }
        ],
        links: [
          { lesson: 'p11-waves', note: q('Biên độ, tần số và bước sóng học ở đó là đúng ba thứ dùng để chở tiếng ở đây.', 'Amplitude, frequency and wavelength from there are just what carries sound here.') },
          { lesson: 'p12-em-waves', note: q('Sóng vô tuyến là sóng điện từ, họ hàng với ánh sáng, đi được trong chân không.', 'Radio waves are electromagnetic, cousins of light, and travel through empty space.') }
        ]
      },
      practice: {
        questions: [
          mc('p11rd-p1', 'find-error',
            q('Một bạn viết: “Mỗi giây đo tiếng nhiều lần hơn thì tiếng ghi được sẽ to hơn.” Bạn ấy nhầm ở đâu?', 'A classmate writes: “Sampling a sound more times a second makes the recording louder.” Where is the slip?'),
            [
              [q('Đo nhiều lần làm tiếng bị nhỏ đi mất', 'More samples make the sound softer'), q('Độ to nằm ở số lần đo hay ở giá trị đo được?', 'Is loudness in how often, or in the values read?')],
              [q('Máy chỉ đo được đúng một lần mỗi giây', 'Machines can sample just once a second'), q('Một lần mỗi giây có theo kịp giọng nói không?', 'Could one a second follow a voice?')],
              [q('Tiếng nói thì không đo được bằng máy', 'Voices cannot be measured by machines'), q('Micro đổi tiếng thành gì?', 'What does a microphone turn sound into?')],
              [q('Đo dày thì giống bản gốc hơn, đâu có to hơn', 'It gets closer to the original, not louder'), q('Giống chấm nhiều điểm thì đường cong mượt hơn.', 'Like plotting more points for a smoother curve.'), true]
            ],
            q('Đĩa nhạc đo 44100 lần mỗi giây, vì tai người nghe tới chừng 20 nghìn dao động mỗi giây và cần đo gấp hơn hai lần số đó.', 'A music CD samples 44100 times a second: ears hear up to about 20 thousand vibrations a second, and more than twice that is needed.'),
            { svg: figP1, alt: q('Ít vạch đo và nhiều vạch đo.', 'A few sampling bars and many bars.') }),
          mc('p11rd-p2', 'what-if',
            q('Nếu hai đài AM ở cùng thành phố phát trên cùng một tần số thì máy thu sẽ ra sao?', 'What if two AM stations in one city used the same frequency?'),
            [
              [q('Hai sóng va nhau rồi cùng rơi hết xuống mặt đất', 'The waves would crash and then fall to the ground'), q('Sóng gặp nhau có rơi như quả bóng không?', 'Do waves drop like balls when they meet?')],
              [q('Máy thu tự chọn đài hay hơn để phát', 'The set would choose the better show'), q('Máy thu có biết nghe hay dở không?', 'Can a radio judge a show?')],
              [q('Máy nhận cả hai, tiếng nọ chồng tiếng kia', 'It would catch both, one voice over the other'), q('Máy lọc theo tần số, mà ở đây giống nhau.', 'A set sorts by frequency, and here they match.'), true],
              [q('Tiếng của cả hai sẽ nhanh gấp đôi', 'Both voices would run at double speed'), q('Tần số sóng mang có làm lời nói nhanh lên không?', 'Does the carrier speed up speech?')]
            ],
            q('Vì vậy nhà nước cấp phép tần số cho từng đài. Tự lắp máy phát mạnh là phạm luật và có thể làm nhiễu liên lạc của máy bay.', 'So the state licenses each frequency. Building your own strong transmitter is illegal and may disturb aircraft radio.'),
            { svg: figP2, alt: q('Hai cột phát và một chiếc đài.', 'Two masts and a radio.') }),
          mc('p11rd-p3', 'explain',
            q('Đài FM ở Hà Nội phát rất mạnh, vậy mà ở Huế bật đúng tần số chỉ nghe rè. Vì sao?', 'A Hanoi FM station is very powerful, yet in Hue the same frequency gives just hiss. Why?'),
            [
              [q('Sóng FM chạy chậm nên cả ngày mới vào tới Huế', 'FM waves are slow and need a whole day to reach Hue'), q('Sóng vô tuyến đi nhanh cỡ nào?', 'How fast do radio waves travel?')],
              [q('Sóng FM đi thẳng, mặt đất cong che khuất mất Huế', 'FM goes straight, and the curved Earth hides Hue'), q('Ở xa quá thì ăng ten nằm dưới chân trời.', 'So far away, the mast is below the horizon.'), true],
              [q('Người ở Huế phải mua một loại đài dành riêng', 'People in Hue need to buy a special kind of radio'), q('Cùng chiếc đài đó mang ra Hà Nội thì sao?', 'What if you took that same radio to Hanoi?')],
              [q('Gió biển thổi sóng bay ngược trở ra ngoài khơi', 'The sea breeze blows the waves back out to sea'), q('Gió có đẩy được sóng vô tuyến không?', 'Can wind push radio waves?')]
            ],
            q('Muốn phủ xa, người ta đặt ăng ten trên núi, dựng nhiều trạm, hoặc nhờ vệ tinh.', 'To cover more land, masts go on mountains, many stations are built, or satellites help.'),
            { svg: figP3, alt: q('Mặt đất cong và cột phát.', 'Curved ground and a mast.') }),
          {
            id: 'p11rd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đài FM phát 100 MHz, sóng đi 300 triệu mét mỗi giây. Ăng ten hợp nhất dài một phần tư bước sóng. Dài mấy cm?', 'An FM station sends at 100 MHz; waves go 300 million metres a second. The best aerial is a quarter wavelength. How many cm?'),
            figure: { svg: figP4, alt: q('Chiếc đài và mũi đo chiều dài.', 'A radio and a length mark.') },
            answer: 75, tolerance: 0, unit: q('cm', 'cm'),
            commonErrors: [
              { value: 300, feedback: q('Đó là cả bước sóng. Đề cần bao nhiêu phần của nó?', 'That is the whole wavelength. What part of it is asked for?') },
              { value: 0.75, feedback: q('Số này tính bằng mét. Đề hỏi đơn vị nào?', 'That is in metres. Which unit is asked for?') }
            ],
            wrongFeedback: q('Tính bước sóng trước: tốc độ chia tần số.', 'First the wavelength: speed divided by frequency.'),
            hint: q('300 triệu : 100 triệu, rồi chia 4.', '300 million : 100 million, then divide by 4.'),
            explain: q('300 : 100 = 3 (m); 3 : 4 = 0,75 (m) = 75 (cm). Cần ăng ten rút trên đài cầm tay dài cỡ đó. Kéo hết ra thì nghe rõ hơn.', '300 : 100 = 3 (m); 3 : 4 = 0.75 (m) = 75 (cm). The pull-out aerial on a portable radio is about that long. Pull it right out to hear better.')
          },
          {
            id: 'p11rd-p5', type: 'order', kind: 'predict',
            prompt: q('Con nói “A lô”. Tiếng ấy tới máy bạn qua các bước nào?', 'You say “Hello”. By what steps does it reach your friend’s phone?'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Micro đổi tiếng thành điện', 'The mic turns sound into electricity') },
              { text: q('Điện được đo, đổi ra 0 và 1', 'It is sampled into 0 and 1') },
              { text: q('Sóng chở dãy số đi xa', 'Waves carry the numbers away') },
              { text: q('Loa máy kia dựng lại tiếng', 'The other speaker rebuilds the sound') }
            ],
            wrongFeedback: q('Sóng chở số. Vậy số phải có từ khi nào?', 'Waves carry numbers. So when must the numbers exist?'),
            hint: q('Micro, đo, sóng, loa.', 'Mic, sample, waves, speaker.'),
            explain: q('Cả chặng đường chỉ mất chừng một phần mười giây, nên con không nhận ra.', 'The whole trip takes about a tenth of a second, so you hardly notice.')
          },
          mc('p11rd-p6', 'compute',
            q('Điện thoại đo giọng nói 8000 lần mỗi giây, mỗi lần ghi bằng 8 bit. Một giây nói chuyện cần bao nhiêu bit?', 'A phone samples your voice 8000 times a second, 8 bits each time. How many bits does one second need?'),
            [
              [q('64 nghìn bit', '64 thousand bits'), q('8000 × 8 = 64 nghìn.', '8000 × 8 = 64 thousand.'), true],
              [q('16 nghìn bit', '16 thousand bits'), q('Mỗi lần đo cần 2 bit hay hơn?', 'Does each sample need 2 bits, or more?')],
              [q('1 nghìn bit', '1 thousand bits'), q('Con chia rồi. Càng đo càng cần thêm hay bớt bit?', 'You divided. Do more samples need more bits, or fewer?')],
              [q('8 nghìn bit', '8 thousand bits'), q('Đó mới là số lần đo.', 'That is just the number of samples.')]
            ],
            q('Điện thoại ngày nay còn nén bớt, bỏ những gì tai khó nhận ra, nên thật ra gửi ít hơn thế nhiều.', 'Phones today compress too, dropping what ears hardly notice, so they really send far less.'),
            { svg: figP6, alt: q('Điện thoại và dãy xung vuông.', 'A phone and square pulses.') })
        ]
      },
      apply: {
        intro: q('Tin bão, bồ câu đưa thư, và chiếc ti vi của ông.', 'Storm news, a letter-carrying pigeon, and Grandpa’s television.'),
        questions: [
          mc('p11rd-a1', 'real-world',
            q('Bão lớn sắp vào, xã con có thể mất điện, mất sóng điện thoại vài ngày. Nên chuẩn bị gì để vẫn nghe được tin?', 'A big storm is coming; power and phone signal may be gone for days. What should your family prepare to keep hearing the news?'),
            [
              [q('Một chiếc radio chạy pin, thêm pin mới, và dò sẵn tần số đài tỉnh', 'A battery radio, fresh batteries, and the local station tuned beforehand'), q('Đài phát ở xa vẫn tới được khi trạm gần nhà đã hỏng.', 'A distant station still reaches you when nearby masts are down.'), true],
              [q('Một chiếc ti vi thật to, vì màn hình lớn thì bắt sóng khoẻ hơn hẳn', 'A really big television, as a large screen catches waves much better'), q('Mất điện thì ti vi chạy bằng gì?', 'What would run the television?')],
              [q('Một bộ phát Wi-Fi mới, để ở cửa sổ cho dễ đón sóng từ trên trời', 'A new Wi-Fi box by the window, to catch waves from the sky'), q('Bộ phát Wi-Fi lấy mạng và điện từ đâu?', 'Where does the box get its power and internet?')],
              [q('Không cần gì, vì điện thoại đầy pin thì ở đâu gọi cũng luôn được', 'Nothing: a fully charged phone can always call from anywhere'), q('Trạm gần nhà mất điện thì điện thoại nói với ai?', 'With the nearest mast dead, whom does the phone talk to?')]
            ],
            q('Sạc đầy cả điện thoại lẫn đèn pin. Khi có người bị nạn thì gọi 112. Không gọi được thì thử nhắn tin, vì tin nhắn cần ít sóng hơn.', 'Charge phones and torches too. If someone is in danger call 112. If calls fail try a text message, which needs less signal.'),
            { svg: figA1, alt: q('Xoáy bão và ngôi nhà.', 'A storm swirl and a house.') }),
          mc('p11rd-a2', 'connect',
            q('Lá thư không tự bay được. Người ta buộc nó vào chân bồ câu, tới nơi thì tháo thư ra, thả chim đi. Giống ý nào?', 'A letter cannot fly. It is tied to a pigeon’s leg, taken off on arrival, and the bird let go. Which idea is that like?'),
            [
              [q('FM đổi độ dày thưa', 'FM changes the spacing'), q('Chim có bay nhanh chậm theo lời thư không?', 'Does the bird speed up with the words?')],
              [q('Tường làm sóng yếu đi', 'Walls weaken waves'), q('Có gì chặn đường chim không?', 'Is anything in the bird’s way?')],
              [q('Trạm dựng lại số 0, 1', 'Stations rebuild 0 and 1'), q('Dọc đường có ai chép lại thư không?', 'Does anyone rewrite the letter on the way?')],
              [q('Sóng mang chở tiếng', 'A carrier takes sound'), q('Tới nơi, máy thu tách tiếng ra, bỏ sóng mang.', 'On arrival the set takes the sound off and drops the carrier.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: thư và chim là hai vật rời, còn tiếng nói làm chính sóng mang đổi hình.', 'The picture breaks at one point: letter and bird are separate, while sound reshapes the carrier itself.'),
            { svg: figA2, alt: q('Con chim mang lá thư nhỏ.', 'A bird carrying a small letter.') }),
          {
            id: 'p11rd-a3', type: 'open', kind: 'explain',
            prompt: q('Ông chê: “Ti vi số dở quá, sóng yếu là đứng hình rồi mất. Ti vi xưa nhiễu mà vẫn xem được.” Con giải thích sao?', 'Grandpa grumbles: “Digital TV is poor: weak signal and it freezes, then dies. Old TV was snowy but watchable.” How do you explain?'),
            figure: { svg: figA3, alt: q('Chiếc đài cũ và ti vi.', 'An old radio and a television.') },
            points: [
              q('Kiểu cũ: nhiễu lẫn vào hình, xấu dần.', 'Old style: noise mixes in, bit by bit worse.'),
              q('Kiểu số: còn đoán ra 0, 1 thì hình đẹp.', 'Digital: while 0 and 1 can be told, it is perfect.'),
              q('Yếu quá thì đoán sai, hình mất luôn.', 'Too weak and guesses fail, so it is gone.')
            ],
            model: q('Con nói ông ơi, ti vi xưa sóng yếu tới đâu thì hạt nhiễu lẫn vào tới đó, nên xấu dần. Ti vi số chỉ cần phân biệt 0 với 1, phân biệt được là hình nét như mới. Yếu quá, nó đoán sai nhiều, thế là đứng hình. Mình xoay lại ăng ten là được ông ạ.', 'I would say with old TV the snow grows as the signal weakens, so it gets worse slowly. Digital just has to tell 0 from 1, and while it can the picture is perfect. Too weak and it guesses wrong, so it freezes. Let us turn the aerial, Grandpa.'),
            explain: q('Đừng tự trèo lên mái chỉnh ăng ten, nhất là gần đường dây điện hoặc khi trời giông.', 'Never climb on the roof to fix an aerial, least of all near power lines or in a thunderstorm.')
          }
        ],
        mission: q('Dò hết dải FM trên một chiếc đài: bắt được mấy đài? Kéo ăng ten ra rồi thu vào, tiếng đổi ra sao?', 'Scan the whole FM band: how many stations? Pull the aerial out, then push it in: how does the sound change?')
      },
      review: {
        cards: [
          { id: 'p11rd-r1', front: q('Sóng mang để làm gì?', 'What is a carrier wave for?'), back: q('Chở tiếng đi xa bằng ăng ten ngắn.', 'To take sound far with a short aerial.') },
          { id: 'p11rd-r2', front: q('AM khác FM ở đâu?', 'How do AM and FM differ?'), back: q('AM đổi độ cao, FM đổi độ dày thưa.', 'AM changes height, FM changes spacing.') },
          { id: 'p11rd-r3', front: q('Lấy mẫu là gì?', 'What is sampling?'), back: q('Đo tín hiệu đều đặn, rất nhiều lần mỗi giây.', 'Measuring a signal regularly, many times a second.') },
          { id: 'p11rd-r4', front: q('Vì sao tín hiệu số ít bị rè?', 'Why does digital hiss less?'), back: q('Mỗi trạm dựng lại 0 và 1 như mới.', 'Each station rebuilds 0 and 1 as new.') },
          { id: 'p11rd-r5', front: q('Vì sao FM không đi xa được?', 'Why does FM not reach far?'), back: q('Nó đi thẳng, bị mặt đất cong che.', 'It goes straight, and the curved Earth hides it.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
