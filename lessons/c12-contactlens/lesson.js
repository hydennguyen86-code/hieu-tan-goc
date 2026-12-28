/* Lesson: c12-contactlens — Kính áp tròng: hydrogel, silicone hydrogel và oxygen tới giác mạc (Hoá 12, polymer, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-contactlens/lens-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', LB = '#bae6fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function eye(c) { return '<path d="M58,64 Q104,20 150,64 Q104,108 58,64 Z" fill="' + (c || '#ffffff') + '" stroke="' + INK + '" stroke-width="3"/>' + ball(104, 64, 17, '#7dd3fc') + ball(104, 64, 7, INK); }
  function lens(c) { return '<path d="M62,86 Q64,34 104,34 Q144,34 146,86 Q138,54 104,52 Q70,54 62,86 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function down(x, y, h, c) { return path('M' + x + ',' + y + ' V' + (y + h) + ' M' + (x - 5) + ',' + (y + h - 7) + ' L' + x + ',' + (y + h + 1) + ' L' + (x + 5) + ',' + (y + h - 7), c, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(eye('#fecaca') + path('M66,56 L80,60 M68,74 L82,68 M142,56 L128,60 M140,74 L126,68', RD, 2.5) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figCornea = centred('<path d="M150,24 Q104,20 80,46 Q66,64 80,82 Q104,108 150,104" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' + path('M80,42 Q58,64 80,86', BL, 7), 91);
  var figAir = centred(eye() + ball(80, 20, 6, RD) + ball(104, 14, 6, RD) + ball(128, 20, 6, RD) + down(104, 26, 14, RD), 96);
  var figShut = centred(path('M58,60 Q104,96 150,60', INK, 6) + path('M72,74 L66,86 M90,81 L87,94 M118,81 L121,94 M136,74 L142,86', INK, 4) + ball(104, 34, 6, RD), 96);

  /* learning part 2 */
  var figGel = centred(path('M58,36 Q82,24 104,44 Q126,64 150,42 M58,72 Q82,88 104,68 Q126,48 150,78 M58,100 Q84,92 104,104 Q130,112 150,98', BL, 4) + path('M80,33 V82 M128,54 V60 M92,75 V98 M132,66 V106', OR, 4), 96);
  var figWay = centred(rect(58, 48, 92, 34, LB, 5) + ball(80, 22, 6, RD) + ball(104, 22, 6, RD) + ball(128, 22, 6, RD) + down(80, 34, 60, RD) + down(104, 34, 60, RD) + down(128, 34, 60, RD), 96);
  var figSil = centred(path('M58,64 H150', INK, 5) + ball(70, 64, 10, '#fed7aa') + ball(93, 64, 7, RD) + ball(116, 64, 10, '#fed7aa') + ball(139, 64, 7, RD), 96);

  /* learning part 3 */
  var figNight = centred(rect(56, 74, 96, 22, LB, 6) + path('M66,62 Q82,72 98,62', INK, 4) + '<path d="M132,20 Q112,30 122,50 Q134,64 150,54 Q132,50 132,20 Z" fill="#fde047" stroke="' + INK + '" stroke-width="3"/>', 96);
  var figTap = centred(path('M62,40 H110 Q122,40 122,54 V60', INK, 12) + path('M84,40 V26 M72,26 H96', INK, 6) + '<path d="M122,72 Q110,90 122,98 Q134,90 122,72 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>', 107);

  /* questions */
  var figC1 = card(lens(GY) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(58, 78, 92, 16, '#fed7aa', 3) + '<path d="M84,78 Q84,48 104,48 Q124,48 124,78 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP1 = card(eye() + sep(172) + ques(286, 84), 126);
  var figP2 = card(path('M60,40 Q84,24 104,44 Q126,64 148,44 M60,70 Q84,86 104,68 Q126,50 148,72 M60,98 Q84,88 104,98 Q126,108 148,94', BL, 5) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(60, 58, 88, 40, '#e2e8f0', 6) + ball(82, 78, 12, '#ffffff') + ball(126, 78, 12, '#ffffff') + path('M66,42 L92,28', INK, 6) + sep(172) + ques(286, 84), 126);
  var figP4 = card(lens(LB) + '<path d="M104,72 Q90,92 104,102 Q118,92 104,72 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(58, 50, 40, 28, LB, 3) + rect(110, 50, 40, 28, '#fed7aa', 3) + sep(172) + ques(286, 84), 126);
  var figA1 = card(eye('#fecaca') + path('M58,104 H150', GY, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M82,30 L64,42 L72,58 L82,52 V104 H126 V52 L136,58 L144,42 L126,30 Q104,44 82,30 Z" fill="' + LB + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(82, 64, 20, '#c084fc') + ball(82, 64, 8, '#ffffff') + ball(130, 64, 20, '#86efac') + ball(130, 64, 8, '#ffffff') + sep(172) + ques(286, 84), 126);
  var figSummary = centred(lens(LB) + ball(104, 16, 6, RD) + down(104, 60, 34, RD), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-contactlens',
    version: 1,
    minutes: 45,
    summary: q('Giác mạc lấy oxygen từ không khí. Kính mềm là lưới polymer ngậm nước cho oxygen qua; loại mới thêm silicone để qua nhiều hơn.', 'The cornea takes oxygen from the air. A soft lens is a wet polymer net that oxygen crosses; newer ones add silicone to pass more.'),
    terms: [q('giác mạc', 'cornea'), q('hydrogel', 'hydrogel'), q('liên kết ngang', 'cross-link'), q('độ thấm oxygen', 'oxygen permeability')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KÊNH VTC9', verified: '2026-12-27', title: q('Sử dụng kính áp tròng: lợi bất cập hại', 'Contact lenses: more harm than good if misused (Vietnamese)'), url: 'https://www.youtube.com/watch?v=KwzwD27-wVI' },
      { kind: 'video', lang: 'en', source: 'Body Script', verified: '2026-12-27', title: q('Mắt lấy oxygen thế nào khi đeo kính áp tròng? (tiếng Anh)', 'How does your eye get oxygen under a contact lens?'), url: 'https://www.youtube.com/watch?v=R_O-LufXoQA' }
    ],
    steps: {
      hook: {
        scenario: q('Chị của Lan đeo kính áp tròng cả ngày đi làm, không sao. Tối đó mệt quá ngủ quên, quên tháo. Sáng ra mắt đỏ rực và nhức.', 'Lan’s sister wears contact lenses at work all day with no trouble. One night, worn out, she falls asleep in them. By morning her eye is bright red and aching.'),
        prompt: q('Vì sao ngủ quên với kính lại hại mắt?', 'Why is sleeping in lenses bad for the eye?'),
        figure: { svg: figHook, alt: q('Một con mắt đỏ.', 'A red eye.') },
        options: [
          { text: q('Kính chạy ra sau mắt', 'The lens slips behind the eye') },
          { text: q('Kính tan vào nước mắt', 'The lens melts into tears') },
          { text: q('Mắt thiếu oxygen, vi khuẩn dễ tấn công', 'Little oxygen, and germs get a chance') }
        ],
        answer: 2,
        reveal: q('Giác mạc trong suốt nên không có mạch máu, phải lấy oxygen từ không khí. Nhắm mắt là oxygen đã ít đi. Thêm tấm kính thì càng ít, nước mắt lại không rửa trôi được vi khuẩn. Người ngủ với kính bị nhiễm trùng mắt nhiều hơn khoảng 6 đến 8 lần.', 'A clear cornea has no blood vessels and takes oxygen from the air. Shut eyes already get less. A lens cuts it further, and tears cannot wash germs away. People who sleep in lenses have about 6 to 8 times the risk of eye infection.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-contactlens/lens-lab',
        tasks: [
          { id: 'c12cl-t1', auto: true, text: q('Mở Nên hay đừng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do or do not. Get 4 cases right on the first guess.') },
          { id: 'c12cl-t2', auto: true, text: q('Mở Oxygen đi lối nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way does oxygen go. Get 4 cases right on the first guess.') },
          { id: 'c12cl-t3', auto: false, text: q('Hỏi một người lớn từng đeo kính áp tròng: ngày đầu ai chỉ, hộp đựng bao lâu thay? Kể rồi đánh dấu.', 'Ask an adult who has worn contact lenses: who taught them, and how often is the case replaced? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mắt cũng cần thở', 'Eyes need to breathe too'), items: [
              { svg: figCornea, alt: q('Lớp trong suốt phía trước mắt.', 'The clear layer at the front of the eye.'), text: q('**Giác mạc** là lớp trong suốt trước mắt. Muốn trong thì **không có mạch máu**.', 'The **cornea** is the clear front of the eye. To stay clear it has **no blood vessels**.') },
              { svg: figAir, alt: q('Oxygen từ không khí vào mắt.', 'Oxygen from the air reaching the eye.'), text: q('Nó lấy **oxygen từ không khí**. Khí tan vào **nước mắt** rồi thấm vào.', 'It takes **oxygen from the air**. The gas dissolves in **tears** and soaks in.') },
              { svg: figShut, alt: q('Mắt đang nhắm.', 'A closed eye.'), text: q('Lúc **nhắm mắt**, oxygen đến từ mạch máu ở **mặt trong mi**, và **ít hơn** nhiều.', 'With eyes **shut**, oxygen comes from vessels **inside the lid**, and there is much **less**.') }
          ] },
          { type: 'check', question: mc('c12cl-c1', 'predict',
            q('Kính áp tròng đời đầu bằng nhựa cứng, khí không lọt qua. Đeo cả ngày thì giác mạc dễ bị gì?', 'Early contact lenses were hard plastic that air could not cross. Worn all day, what was likely to happen to the cornea?'),
            [
              [q('Dày lên thành móng tay', 'It grew into a fingernail'), q('Giác mạc có mọc móng được không?', 'Can a cornea grow nail?')],
              [q('Sưng lên, nhìn mờ như qua sương', 'It swelled, and sight went misty'), q('Tế bào thiếu oxygen không bơm nước ra kịp.', 'Cells short of oxygen cannot pump water out in time.'), true],
              [q('Chẳng sao cả', 'Nothing at all'), q('Vậy sao người ta đi tìm vật liệu mới?', 'Then why did people look for new materials?')],
              [q('Mắt đổi thành kính hiển vi, nhìn thấy từng con vi khuẩn đang xếp hàng chờ tới lượt soi gương chải tóc', 'The eye turned into a microscope and could see bacteria queueing for a turn at the mirror to comb their hair'), q('Nhựa cứng có làm mắt phóng to được vậy không?', 'Could hard plastic magnify that much?')]
            ],
            q('Nhờ người đeo than mờ mắt, nhà hoá học mới biết phải tìm loại polymer cho khí đi qua.', 'Wearers’ complaints of misty sight told chemists to look for a polymer that gases can cross.'),
            { svg: figC1, alt: q('Một tấm kính màu xám đặc.', 'A solid grey lens.') }) },
          { type: 'chain', title: q('Polymer mềm và ướt', 'A soft, wet polymer'), items: [
              { svg: figGel, alt: q('Các mạch được nối ngang.', 'Chains joined by cross-links.'), text: q('Kính mềm là các **mạch polymer** có nhóm **–OH ưa nước**, buộc nhau bằng **liên kết ngang**.', 'A soft lens is **polymer chains** with **water-loving –OH** groups, tied by **cross-links**.') },
              { svg: figWay, alt: q('Oxygen đi xuyên qua gel.', 'Oxygen passing through the gel.'), text: q('Lưới hút nước thành **hydrogel**. Oxygen **tan trong nước** đó mà đi qua.', 'The net takes up water and becomes a **hydrogel**. Oxygen **dissolves in that water** and crosses.') },
              { svg: figSil, alt: q('Mạch silicon và oxygen xen kẽ.', 'A chain of silicon and oxygen in turn.'), text: q('Loại mới ghép thêm **silicone**, mạch **Si–O** rất thoáng với khí. Khổ nỗi silicone **kị nước**.', 'Newer lenses add **silicone**, whose **Si–O** chains are very open to gas. The trouble: it **repels water**.') }
          ] },
          { type: 'check', question: mc('c12cl-c2', 'explain',
            q('Silicone rất kị nước. Nhà máy phải làm cho mặt kính silicone hydrogel ưa nước. Vì sao?', 'Silicone repels water. Factories make the face of a silicone hydrogel lens water-loving. Why?'),
            [
              [q('Để kính có màu đẹp', 'To give a nice colour'), q('Kính trong suốt có cần màu không?', 'Does a clear lens need colour?')],
              [q('Để kính nặng hơn', 'To make it heavier'), q('Kính nặng thì có dính mắt tốt hơn không?', 'Would weight help it stay on?')],
              [q('Để nước mắt trải thành màng đều, nhìn rõ và không cộm', 'So tears spread in an even film, clear and comfortable'), q('Nước co thành giọt thì hình sẽ nhoè.', 'Tears beading into drops would blur the view.'), true],
              [q('Để kính biết khóc cùng chủ mỗi khi xem phim buồn, nhờ vậy chủ đỡ thấy cô đơn và đỡ phải mua khăn giấy', 'So the lens can cry along with its owner at sad films, saving some loneliness and quite a few paper tissues'), q('Kính có biết xem phim không?', 'Can a lens watch films?')]
            ],
            q('Một polymer lo cho khí qua, một polymer lo giữ nước. Kính tốt là hai thứ đó ghép khéo với nhau.', 'One polymer lets gas through, another holds water. A good lens joins the two with care.'),
            { svg: figC2, alt: q('Giọt nước trên một mặt phẳng.', 'A water drop on a flat surface.') }) },
          { type: 'chain', title: q('Vì sao phải kĩ', 'Why take care'), items: [
              { svg: figNight, alt: q('Người ngủ ban đêm.', 'A person asleep at night.'), text: q('**Tháo kính trước khi ngủ**, kể cả ngủ trưa, trừ khi bác sĩ mắt cho phép loại riêng.', '**Take lenses out before sleep**, naps too, unless an eye doctor has approved a special kind.') },
              { svg: figTap, alt: q('Vòi nước đang nhỏ giọt.', 'A dripping tap.'), text: q('Nước máy, nước hồ có thể có **amip**. Nó hiếm khi gây bệnh, nhưng bệnh thì **rất nặng và khó chữa**.', 'Tap and pool water can hold **amoebas**. Infection is rare, but **severe and hard to treat**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gộp kính mềm thành hai nhóm. Thật ra có nhiều loại, cả kính cứng thấm khí và kính chỉnh giác mạc ban đêm do bác sĩ theo dõi.', 'We group soft lenses in two. There are many more, including rigid gas-permeable ones and night lenses worn under a doctor’s care.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: oxygen đi lối nào tới giác mạc? Có gì chặn không?', 'Ask: how does oxygen reach the cornea? Is anything in the way?') },
        keyPoints: [
          { svg: figAir, alt: q('Giác mạc thở từ không khí.', 'The cornea breathes from the air.'), text: q('Vì nó không có mạch máu.', 'Because it has no blood vessels.') },
          { svg: figGel, alt: q('Kính mềm là lưới ngậm nước.', 'A soft lens is a wet net.'), text: q('Liên kết ngang giữ dáng cho nó.', 'Cross-links hold its shape.') },
          { svg: figNight, alt: q('Ngủ thì tháo ra.', 'Take them out to sleep.'), text: q('Kính tốt mấy cũng vậy.', 'However good the lens is.') }
        ],
        links: [
          { lesson: 'c12-polymer', note: q('Con đã biết polymer là mạch dài nhiều mắt xích. Đổi mắt xích thì đổi tính chất: ưa nước, hay cho khí qua.', 'You know a polymer is a long chain of units. Change the units and you change it: water-loving, or open to gas.') },
          { lesson: 'c12-diaper', note: q('Bột trong tã cũng là lưới polymer hút nước. Kính áp tròng hút ít hơn nhiều, để còn giữ đúng độ cong.', 'Nappy powder is a water-absorbing polymer net too. A lens takes up far less, so it can keep its curve.') }
        ]
      },
      practice: {
        questions: [
          mc('c12cl-p1', 'find-error',
            q('Bạn nói: “Đeo kính áp tròng ghê lắm, lỡ nó chạy tuốt ra sau mắt rồi lên não thì sao.” Nhầm ở đâu?', 'A friend says, “Contact lenses are scary: one could slide behind the eye and into the brain.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Phía sau mi mắt có lối đi mở không?', 'Is there an open way behind the eyelid?')],
              [q('Phải nói là chạy xuống mũi', 'It should say into the nose'), q('Lỗ thoát nước mắt có vừa cái kính không?', 'Would a lens fit the tear drain?')],
              [q('Phải nói là kính đi du lịch một vòng quanh đầu, ghé thăm hai lỗ tai rồi tối về lại mắt để ngủ cho kịp giờ', 'It should say the lens tours the head, drops in on both ears and is back in the eye by bedtime'), q('Có đường nào từ mắt qua tai không?', 'Is there a road from eye to ear?')],
              [q('Một màng mỏng nối mi với nhãn cầu chặn lại; kính chỉ lạc dưới mi', 'A thin membrane joins lid to eyeball and blocks the way; a lens can just hide under the lid'), q('Nhờ người lớn hay bác sĩ giúp lấy ra.', 'An adult or a doctor can help get it out.'), true]
            ],
            q('Màng đó tên là kết mạc. Kính lạc dưới mi thì cộm, nhưng không đi đâu xa được.', 'That membrane is the conjunctiva. A lens under the lid feels gritty but cannot go far.'),
            { svg: figP1, alt: q('Một con mắt.', 'An eye.') }),
          mc('c12cl-p2', 'what-if',
            q('Giả sử nhà máy dùng một polymer rất ưa nước mà quên nối các mạch với nhau. Thả tấm kính vào nước thì dễ thế nào?', 'Suppose a factory used a very water-loving polymer but forgot to join its chains. What is likely when the lens goes in water?'),
            [
              [q('Cứng như đá', 'It turns rock hard'), q('Nước chen vào giữa các mạch thì cứng hay mềm?', 'Does water between chains harden or soften?')],
              [q('Nổi lên bốc cháy', 'It floats and burns'), q('Có gì đang cháy trong nước không?', 'Is anything on fire in water?')],
              [q('Mềm nhũn, mất dáng, có thể tan dần', 'It goes limp, loses shape and may dissolve'), q('Không có mối nối thì các mạch trôi xa nhau.', 'With no ties, the chains drift apart.'), true],
              [q('Các mạch rủ nhau bơi thi quanh ly, mạch nào về nhất thì được làm tròng kính, mạch thua đi làm gọng', 'The chains hold a swimming race round the glass; the winner becomes the lens and the losers become the frame'), q('Mạch polymer có biết bơi thi không?', 'Do polymer chains race?')]
            ],
            q('Chừng vài mối nối trên mỗi trăm mắt xích là đủ: kính hút nước mà vẫn giữ đúng độ cong.', 'A few ties per hundred links are enough: the lens takes up water and keeps its curve.'),
            { svg: figP2, alt: q('Ba mạch dài rời nhau.', 'Three separate long chains.') }),
          mc('c12cl-p3', 'explain',
            q('Lan quên đậy hộp, sáng ra tấm kính mềm khô quắt, giòn như vỏ bánh. Vì sao?', 'Lan leaves the case open, and by morning the soft lens is shrivelled and brittle as a crust. Why?'),
            [
              [q('Kính hết hạn đúng đêm đó', 'It expired that night'), q('Sao cái còn ngâm nước vẫn mềm?', 'Then why is the soaked one still soft?')],
              [q('Nước bay đi, lưới polymer co lại và cứng', 'Water left, so the polymer net shrank and stiffened'), q('Nước đang làm mềm cái lưới ấy.', 'Water was what kept that net soft.'), true],
              [q('Lạnh quá nên đông', 'It froze with cold'), q('Phòng ngủ có dưới 0 °C không?', 'Is a bedroom below 0 °C?')],
              [q('Kiến tha mất nước', 'Ants carried it off'), q('Có thấy con kiến nào không?', 'Did anyone see an ant?')]
            ],
            q('Ngâm lại thì nó mềm ra, nhưng có thể đã nứt li ti và bám bẩn. Kính khô thì bỏ đi.', 'Soaking softens it again, but it may have tiny cracks and dirt. A dried lens should be thrown away.'),
            { svg: figP3, alt: q('Hộp đựng kính mở nắp.', 'An open lens case.') }),
          {
            id: 'c12cl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một tấm kính silicone hydrogel nặng 45 mg, trong đó 24% khối lượng là nước. Nó chứa bao nhiêu miligam nước?', 'A silicone hydrogel lens weighs 45 mg, and 24% of its mass is water. How many milligrams of water does it hold?'),
            figure: { svg: figP4, alt: q('Tấm kính và giọt nước.', 'A lens and a drop of water.') },
            answer: 10.8, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 34.2, feedback: q('Đó là phần polymer. Câu hỏi hỏi phần nước.', 'That is the polymer. The question asks for the water.') },
              { value: 1080, feedback: q('24% là 24 phần của bao nhiêu?', '24% is 24 parts out of how many?') }
            ],
            wrongFeedback: q('Đổi 24% ra số thập phân.', 'Turn 24% into a decimal.'),
            hint: q('Nhân 45 mg với 0,24.', 'Multiply 45 mg by 0.24.'),
            explain: q('Có loại kính ít nước vậy mà lại cho oxygen qua nhiều hơn gel thường nhiều nước hơn.', 'Some lenses with this little water let more oxygen through than wetter ordinary gels.')
          },
          {
            id: 'c12cl-p5', type: 'order', kind: 'predict',
            prompt: q('Đeo kính áp tròng cho đúng: xếp thứ tự.', 'Putting a lens in properly: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Rửa tay bằng xà phòng, lau khô', 'Wash hands with soap and dry them') },
              { text: q('Lấy kính ra, xem mặt trong mặt ngoài', 'Take the lens out and check it is not inside out') },
              { text: q('Kéo mi, đặt kính nhẹ lên mắt', 'Hold the lids and set it gently on the eye') },
              { text: q('Chớp vài cái, nhìn thử, thấy cộm thì tháo', 'Blink, test your sight, and take it out if it scratches') }
            ],
            wrongFeedback: q('Trước khi chạm vào kính, tay phải thế nào?', 'What must hands be before touching a lens?'),
            hint: q('Rửa, xem, đặt, thử.', 'Wash, check, place, test.'),
            explain: q('Lần đầu phải có người ở phòng khám mắt chỉ tận tay.', 'The first time, someone at an eye clinic should teach you in person.')
          },
          mc('c12cl-p6', 'compute',
            q('Oxygen qua kính tỉ lệ thuận với độ thấm, tỉ lệ nghịch với bề dày. Kính A: độ thấm 21, dày 0,07 mm. Kính B: độ thấm 162, dày 0,06 mm. B cho qua gấp mấy lần A?', 'Oxygen crossing a lens is proportional to permeability and inversely to thickness. Lens A: permeability 21, 0.07 mm thick. Lens B: 162, 0.06 mm. How many times more does B pass?'),
            [
              [q('9 lần', '9 times'), q('A được 300, B được 2 700.', 'A gives 300 and B gives 2,700.'), true],
              [q('7,7 lần', '7.7 times'), q('Con mới so độ thấm. Còn bề dày?', 'You compared permeability alone. What about thickness?')],
              [q('6,6 lần', '6.6 times'), q('Dày hơn thì cho qua nhiều hơn hay ít hơn?', 'Does a thicker lens pass more or less?')],
              [q('141 lần', '141 times'), q('Con trừ. Hỏi gấp mấy lần thì làm phép gì?', 'You subtracted. Which operation gives “how many times”?')]
            ],
            q('Nhờ vậy kính mới giúp mắt thở tốt hơn hẳn. Nhưng thở tốt không có nghĩa là được đeo đi ngủ.', 'That is how new lenses let eyes breathe far better. Yet breathing well does not make it fine to sleep in them.'),
            { svg: figP6, alt: q('Hai miếng vật liệu.', 'Two pieces of material.') })
        ]
      },
      apply: {
        intro: q('Con mắt đỏ buổi sáng, chiếc áo thể thao, và cặp kính màu ở chợ đêm.', 'A red eye in the morning, a sports shirt, and night-market lenses.'),
        questions: [
          mc('c12cl-a1', 'real-world',
            q('Chị của Nam ngủ quên khi đang đeo kính. Sáng ra mắt đỏ, nhức, chói sáng. Chị định nhỏ đại chai thuốc cũ rồi đeo tiếp. Con khuyên gì?', 'Nam’s sister slept in her lenses. Her eye is now red, aching and light-shy. She plans to use some old eye drops and carry on wearing them. Your advice?'),
            [
              [q('Tháo kính, không đeo lại, đi khám mắt ngay trong ngày', 'Take the lens out, leave it out, and see an eye doctor that same day'), q('Mang theo cả kính và hộp đựng cho bác sĩ.', 'Bring the lens and case for the doctor.'), true],
              [q('Nhỏ thuốc rồi đeo tiếp', 'Use the drops and carry on'), q('Chai thuốc cũ chữa đúng bệnh gì?', 'What exactly would those old drops treat?')],
              [q('Đeo thêm một cái kính nữa chồng lên cái cũ, để cái mới che cho con mắt khỏi bị chói và khỏi thấy đau', 'Put a second lens on top of the first, so that the new one shades the eye from glare and stops the ache'), q('Hai lớp thì oxygen vào dễ hơn hay khó hơn?', 'With two layers, does oxygen get in more easily?')],
              [q('Dụi cho hết ngứa', 'Rub until it stops'), q('Giác mạc đang trầy mà dụi thì sao?', 'What does rubbing do to a scratched cornea?')]
            ],
            q('Nhiễm trùng giác mạc có thể để lại sẹo và làm giảm thị lực trong vài ngày. Thuốc cũ có steroid còn làm nặng thêm.', 'A corneal infection can scar and harm sight within days. Old drops with steroids can make it worse.'),
            { svg: figA1, alt: q('Con mắt đỏ.', 'A red eye.') }),
          mc('c12cl-a2', 'connect',
            q('Mặc áo mưa nilon chạy bộ thì bí rịn; áo thể thao thì dễ chịu hơn nhiều. Giống điều gì trong bài?', 'Running in a plastic raincoat is stifling; a sports shirt feels far better. What in the lesson is this like?'),
            [
              [q('Kính khô thì giòn', 'A dried lens turns brittle'), q('Cái áo có bị khô giòn không?', 'Did the shirt dry and crack?')],
              [q('Rửa tay trước khi đeo', 'Washing hands first'), q('Ở đây có ai lo chuyện sạch bẩn không?', 'Is anyone worried about dirt here?')],
              [q('Kính lạc dưới mi', 'A lens lost under the lid'), q('Có cái áo nào bị lạc không?', 'Has a shirt gone missing?')],
              [q('Thứ phủ lên cơ thể phải để khí đi qua', 'What covers the body must let gases pass'), q('Vật liệu kín quá thì cơ thể khổ.', 'Too tight a material makes the body suffer.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: áo cần cho hơi ẩm đi ra, còn kính cần cho oxygen đi vào.', 'The picture breaks at one point: a shirt must let moisture out, while a lens must let oxygen in.'),
            { svg: figA2, alt: q('Một chiếc áo.', 'A shirt.') }),
          {
            id: 'c12cl-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con mua cặp kính màu ở chợ đêm, đeo thử rồi rủ con đeo chung cho vui. Con trả lời sao?', 'A friend bought coloured lenses at a night market, tried them on and offers to share. What do you answer?'),
            figure: { svg: figA3, alt: q('Hai tấm kính màu.', 'Two coloured lenses.') },
            points: [
              q('Không đeo chung: vi khuẩn từ mắt này sang mắt kia.', 'Do not share: germs pass from eye to eye.'),
              q('Kính màu cũng phải khám và đo mắt, dù không có độ.', 'Coloured lenses need an eye exam too, even with no power.'),
              q('Khuyên bạn tháo ra; mắt đỏ, đau, mờ thì đi khám ngay.', 'Tell your friend to take them out; if red, sore or blurry, see a doctor.')
            ],
            model: q('Con cảm ơn mà không đeo. Kính nằm sát giác mạc, đeo chung là đưa vi khuẩn cho nhau. Loại ngoài chợ không ai đo cho mình, mà lớp màu có khi chặn oxygen hay cào vào mắt. Con khuyên bạn tháo ra, kể với ba mẹ. Nếu mắt đỏ, đau hay mờ thì đi khám liền.', 'I say thanks, but no. A lens sits right on the cornea, so sharing swaps germs. Nobody measured us for market lenses, and the dye may block oxygen or scratch. I suggest taking them out and telling a parent. If the eye is red, sore or blurry, see a doctor at once.'),
            explain: q('Muốn hoá trang thì có cách khác: kính gọng màu, vẽ mặt, đội tóc giả.', 'For dressing up there are other ways: coloured frames, face paint, a wig.')
          }
        ],
        mission: q('Cắt một lát rau câu thật mỏng, để trên đĩa cho khô qua một hai ngày. Thả nó vào nước. Đoán trước: nó mềm lại không, có to bằng lúc đầu không? Đây là lưới ngậm nước, giống kính mềm. Đừng đưa vào mắt.', 'Cut a very thin slice of agar jelly and let it dry on a plate for a day or two. Drop it in water. Guess first: will it soften, and regain its size? It is a wet net like a soft lens. Never put it in your eye.')
      },
      review: {
        cards: [
          { id: 'c12cl-r1', front: q('Vì sao giác mạc không có mạch máu?', 'Why has the cornea no blood vessels?'), back: q('Để trong suốt cho ánh sáng qua.', 'To stay clear for light.') },
          { id: 'c12cl-r2', front: q('Giác mạc lấy oxygen từ đâu?', 'Where does the cornea get oxygen?'), back: q('Từ không khí, qua nước mắt.', 'From the air, through tears.') },
          { id: 'c12cl-r3', front: q('Liên kết ngang để làm gì?', 'What are cross-links for?'), back: q('Giữ dáng cho lưới ngậm nước.', 'To hold the wet net in shape.') },
          { id: 'c12cl-r4', front: q('Silicone giúp gì cho kính?', 'What does silicone do for a lens?'), back: q('Cho oxygen qua dễ hơn nhiều.', 'It lets far more oxygen through.') },
          { id: 'c12cl-r5', front: q('Mắt đỏ, đau khi đeo kính thì sao?', 'Red, sore eye with lenses: what now?'), back: q('Tháo kính, đi khám ngay trong ngày.', 'Take them out and see a doctor that day.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
