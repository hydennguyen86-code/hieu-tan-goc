/* Lesson: p12-airfryer — Nồi chiên không dầu: đối lưu cưỡng bức, lớp khí sát mặt, bay hơi trước khi vàng (Vật lí 12, vật lí nhiệt, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-airfryer/wind-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#f97316', YL = '#f59e0b', SK = '#fed7aa', GY = '#cbd5e1';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function fryer(x, y) { return rect(x, y, 66, 80, '#475569', 12) + rect(x + 9, y + 34, 48, 36, '#e2e8f0', 4) + rect(x + 24, y + 48, 18, 7, INK, 2); }
  function chip(x, y, c, b) { return rect(x, y, 60, 24, c || YL, 3, b || INK, b ? 7 : 3); }
  function gust(x, y, w, c) { return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 9) + ',' + (y - 8) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 9) + ',' + (y + 8), c || RD, 5); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(fryer(71, 22) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figFan = centred(ball(104, 34, 5, INK) + '<ellipse cx="86" cy="34" rx="15" ry="7" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/><ellipse cx="122" cy="34" rx="15" ry="7" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + path('M76,54 L84,46 L92,54 L100,46 L108,54 L116,46 L124,54 L132,46', RD, 4) + path('M84,66 V98 M76,89 L84,99 L92,89 M124,66 V98 M116,89 L124,99 L132,89', OR, 5), 96);
  var figLayer = centred(rect(70, 38, 72, 50, '#bfdbfe', 14, '#60a5fa', 3) + chip(76, 51), 94);
  var figThin = centred(rect(72, 47, 64, 32, '#bfdbfe', 6, '#60a5fa', 2) + chip(74, 51) + gust(60, 26, 88) + gust(60, 102, 88), 96);

  /* learning part 2 */
  var figSteam = centred(chip(74, 74) + path('M84,62 Q76,50 84,38 Q92,26 84,16 M104,62 Q96,50 104,38 Q112,26 104,16 M124,62 Q116,50 124,38 Q132,26 124,16', BL, 4), 96);
  var figBrown = centred(chip(74, 52, YL, '#7c2d12') + path('M84,34 L78,20 M104,32 V16 M124,34 L130,20', OR, 5), 96);
  var figInside = centred(rect(66, 38, 76, 52, '#fef3c7', 5, '#7c2d12', 8) + '<circle cx="86" cy="58" r="5" fill="' + BL + '"/><circle cx="106" cy="70" r="5" fill="' + BL + '"/><circle cx="124" cy="56" r="5" fill="' + BL + '"/>', 96);

  /* learning part 3 */
  var figOil = centred('<path d="M62,46 H146 V88 Q146,102 132,102 H76 Q62,102 62,88 Z" fill="#fcd34d" stroke="' + INK + '" stroke-width="4"/>' + rect(78, 62, 52, 14, YL, 2) + path('M80,32 V22 M104,32 V22 M128,32 V22', '#94a3b8', 4), 96);
  var figPlate = centred('<ellipse cx="104" cy="70" rx="44" ry="26" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' + rect(74, 62, 26, 14, YL, 2) + ball(120, 64, 9, GN) + ball(126, 78, 7, RD), 96);

  /* questions */
  var figC1 = card(rect(60, 36, 38, 54, GY, 3) + rect(110, 36, 38, 54, GY, 3) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(66, 24, 76, 80, '#e2e8f0', 4) + rect(74, 30, 60, 14, YL, 2) + rect(74, 47, 60, 14, YL, 2) + rect(74, 64, 60, 14, YL, 2) + rect(74, 81, 60, 14, YL, 2) + sep(172) + ques(286, 84), 126);
  var figP1 = card(chip(74, 50) + sep(172) + ques(286, 84), 126);
  var figP2 = card(ball(104, 64, 5, INK) + '<ellipse cx="82" cy="64" rx="18" ry="9" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/><ellipse cx="126" cy="64" rx="18" ry="9" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + path('M74,34 L134,94', RD, 7) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(60, 28, 88, 74, '#334155', 6) + path('M68,74 H140', GY, 6) + sep(172) + ques(286, 84), 126);
  var figP4 = card('<path d="M104,22 Q142,70 131,90 Q123,106 104,106 Q85,106 77,90 Q66,70 104,22 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M112,18 L78,70 H100 L92,108 L132,52 H108 Z" fill="#facc15" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figA1 = card(fryer(60, 24) + path('M138,96 Q128,82 138,68 Q148,54 138,40 Q130,30 138,20', '#64748b', 7) + sep(172) + ques(286, 84), 126);
  var figA2 = card(ball(80, 50, 16, SK) + path('M56,106 Q58,74 80,74 Q102,74 104,106', INK, 5) + path('M150,44 H112 M150,62 H118 M150,80 H112', BL, 5) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(74, 52, 60, 50, RD, 4) + rect(80, 24, 9, 34, YL, 1) + rect(94, 18, 9, 40, YL, 1) + rect(108, 22, 9, 36, YL, 1) + rect(121, 28, 9, 30, YL, 1) + rect(74, 52, 60, 50, RD, 4) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(rect(72, 47, 64, 32, '#bfdbfe', 6, '#60a5fa', 2) + chip(74, 51) + gust(60, 26, 88) + gust(60, 102, 88), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-airfryer',
    version: 1,
    minutes: 45,
    summary: q('Nồi chiên không dầu là lò nhỏ có quạt mạnh. Gió nóng thổi mỏng lớp khí ẩm quanh đồ ăn, nên nhiệt vào nhanh, nước bay nhanh, vỏ khô và giòn.', 'An air fryer is a small oven with a strong fan. Hot wind thins the damp layer round food, so heat gets in, water leaves and the crust crisps.'),
    terms: [q('đối lưu cưỡng bức', 'forced convection'), q('lớp biên', 'boundary layer'), q('bay hơi', 'evaporation'), q('phản ứng Maillard', 'Maillard reaction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HIỂU THẾ GIỚI', verified: '2026-12-27', title: q('Nồi chiên không dầu hoạt động như thế nào?', 'How does an air fryer work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=TVibjwAmSTM' },
      { kind: 'video', lang: 'en', source: '3D Science Lab', verified: '2026-12-27', title: q('Nồi chiên không dầu chiên bằng gì? (tiếng Anh)', 'How Does an Air Fryer Fry With No Oil?'), url: 'https://www.youtube.com/watch?v=Or78GoOPcMw' }
    ],
    steps: {
      hook: {
        scenario: q('Mẹ nướng khoai trong lò to mất bốn mươi phút. Hôm nay mẹ dùng nồi chiên không dầu, cũng 180 °C, chưa tới hai mươi phút khoai đã vàng giòn. Nam mở ra tìm: không thấy giọt dầu nào.', 'Mum’s chips take forty minutes in the big oven. Today she uses an air fryer, also at 180 °C, and in under twenty minutes they are golden and crisp. Nam looks inside: not a drop of oil.'),
        prompt: q('Cùng nhiệt độ, sao nồi này giòn nhanh vậy?', 'Same temperature, so why so much faster?'),
        figure: { svg: figHook, alt: q('Nồi chiên không dầu.', 'An air fryer.') },
        options: [
          { text: q('Trong nồi có dầu giấu dưới đáy', 'Oil is hidden at the bottom') },
          { text: q('Nồi nói dối, nó nóng hơn 180 °C nhiều', 'It lies; it is far hotter than 180 °C') },
          { text: q('Gió nóng thổi rất mạnh quanh khoai', 'Hot wind rushes round the chips') }
        ],
        answer: 2,
        reveal: q('Quanh miếng khoai luôn có một lớp khí ẩm nằm yên, cản nhiệt lại. Trong lò to, lớp ấy khá dày. Nồi nhỏ có quạt mạnh thổi nó mỏng đi, nên nhiệt vào nhanh, hơi nước ra cũng nhanh. Mặt khoai khô sớm rồi vàng giòn, dù nhiệt độ vẫn như lò.', 'A still, damp layer of air always clings to a chip and slows the heat. In a big oven it is fairly thick. The small fryer’s strong fan thins it, so heat gets in fast and steam gets out fast. The surface dries early and crisps, at the same temperature.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-airfryer/wind-lab',
        tasks: [
          { id: 'p12af-t1', auto: true, text: q('Mở Nhiệt đi đường nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open How does the heat travel. Get 4 cases right on the first guess.') },
          { id: 'p12af-t2', auto: true, text: q('Mở Giòn hay ỉu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Crisp or soft. Get 4 cases right on the first guess.') },
          { id: 'p12af-t3', auto: false, text: q('Tìm trong nhà một máy thổi gió nóng: máy sấy tóc, lò, nồi chiên. Khi máy tắt và nguội, hãy tìm chỗ gió vào và chỗ gió ra. Kể rồi đánh dấu.', 'Find something at home that blows hot air: a hair dryer, oven or fryer. With it off and cool, point to where air goes in and out. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ngọn gió mang nhiệt', 'A wind that carries heat'), items: [
              { svg: figFan, alt: q('Quạt và dây đốt.', 'A fan and a heating wire.'), text: q('**Dây đốt** làm nóng không khí. **Quạt** thổi khí ấy **chạy rất nhanh** quanh đồ ăn.', 'A **wire** heats the air. A **fan** drives it **very fast** round the food.') },
              { svg: figLayer, alt: q('Lớp khí quanh miếng khoai.', 'A layer of air round a chip.'), text: q('Sát mặt đồ ăn có một **lớp khí ẩm, nguội hơn**, gần như **đứng yên**. Nó **cản nhiệt**.', 'Next to the food lies a **cooler, damp layer** of air, almost **still**. It **holds heat back**.') },
              { svg: figThin, alt: q('Gió thổi, lớp khí mỏng đi.', 'Wind thinning the layer.'), text: q('Thổi mạnh thì lớp ấy **mỏng đi**: nhiệt **vào nhanh**, hơi nước **ra nhanh**.', 'A strong wind makes that layer **thinner**: heat gets **in fast** and steam **out fast**.') }
          ] },
          { type: 'check', question: mc('p12af-c1', 'predict',
            q('Hai lò cùng để 180 °C, bỏ hai cánh gà y hệt vào. Một lò lặng gió, một lò có quạt. Cánh gà nào vàng trước?', 'Two ovens at 180 °C hold identical chicken wings. One has still air, the other a fan. Which wing browns first?'),
            [
              [q('Hai cánh cùng lúc', 'Both together'), q('Cùng nhiệt độ thì nhiệt vào có nhanh như nhau không?', 'Same temperature: does heat enter equally fast?')],
              [q('Cánh trong lò có quạt', 'The one in the fan oven'), q('Gió giúp nhiệt vào nhanh hơn, dù nhiệt độ không đổi.', 'The breeze gets heat in faster at the same temperature.'), true],
              [q('Cánh trong lò lặng gió', 'The one in the still oven'), q('Hơi ẩm quanh cánh gà ấy đi đâu?', 'Where does the moisture round it go?')],
              [q('Cánh nào nhớ mẹ gà hơn, vì nó sẽ buồn tới đỏ mặt rồi vàng ươm cả hai bên má', 'Whichever misses the mother hen more, as it blushes with sorrow and turns golden on both cheeks'), q('Cánh gà có biết nhớ không?', 'Can a wing miss anyone?')]
            ],
            q('Vì vậy công thức cho lò có quạt thường dặn hạ chừng 20 °C hoặc nướng ngắn hơn.', 'That is why recipes for fan ovens often say to use about 20 °C less or a shorter time.'),
            { svg: figC1, alt: q('Hai cái lò.', 'Two ovens.') }) },
          { type: 'chain', title: q('Vì sao vỏ giòn', 'Why the crust crisps'), items: [
              { svg: figSteam, alt: q('Hơi nước bay lên.', 'Steam rising.'), text: q('Mặt ngoài còn **nước** thì cứ quanh quẩn **100 °C**: nhiệt lo làm nước **bay hơi**.', 'While the surface holds **water** it stays near **100 °C**: heat goes into **evaporation**.') },
              { svg: figBrown, alt: q('Miếng khoai có vỏ nâu.', 'A chip with a brown crust.'), text: q('**Khô rồi**, mặt ngoài mới nóng quá **140 °C**. **Phản ứng Maillard** tạo màu nâu, mùi thơm.', 'Once **dry**, it climbs past **140 °C**. **Maillard reactions** bring colour and aroma.') },
              { svg: figInside, alt: q('Bên trong còn nước.', 'Water still inside.'), text: q('**Bên trong** vẫn còn nước nên **mềm**. Vỏ khô, ruột ẩm: đó là **giòn**.', 'The **inside** still holds water, so it stays **soft**. Dry shell, moist heart: that is **crisp**.') }
          ] },
          { type: 'check', question: mc('p12af-c2', 'explain',
            q('Lan chất khoai đầy giỏ cho mau xong. Kết quả: khoai chín mà mềm èo. Vì sao?', 'Lan fills the basket to the top to save time. The chips are cooked but limp. Why?'),
            [
              [q('Khoai nặng quá nên nồi mệt', 'The load tired the fryer'), q('Cái nồi có biết mệt không?', 'Does a fryer get tired?')],
              [q('Khoai chồng nhau nên hết nóng', 'Stacked chips cool each other to cold'), q('Khoai đã chín, vậy có nóng không?', 'They are cooked, so were they hot?')],
              [q('Gió không luồn qua, hơi nước bị kẹt lại', 'Air cannot pass, so steam stays trapped'), q('Mặt khoai cứ ẩm hoài thì khó vàng.', 'A damp surface can hardly brown.'), true],
              [q('Khoai chen nhau đông quá nên ngại, không miếng nào dám giòn trước mặt mấy miếng còn lại', 'So crowded that they turn shy, and no chip dares go crisp in front of the others'), q('Khoai có biết ngại không?', 'Can a chip be shy?')]
            ],
            q('Chia làm hai mẻ, giữa chừng xóc giỏ một lần, là khoai giòn đều.', 'Cook two batches and shake the basket once halfway for even crispness.'),
            { svg: figC2, alt: q('Giỏ khoai chất đầy.', 'A basket packed full.') }) },
          { type: 'chain', title: q('So với chảo dầu', 'Compared with a pan of oil'), items: [
              { svg: figOil, alt: q('Khoai trong chảo dầu.', 'Chips in a pan of oil.'), text: q('**Dầu** truyền nhiệt vào khoai **tốt hơn không khí nhiều**, nên chiên ngập còn **nhanh hơn**.', '**Oil** passes heat into chips **far better than air**, so deep frying is **faster still**.') },
              { svg: figPlate, alt: q('Dĩa thức ăn có khoai và rau.', 'A plate with chips and vegetables.'), text: q('Nồi này **bớt nhiều dầu**. Nhưng món nhiều muối, nhiều mỡ thì **vẫn vậy**.', 'This fryer **cuts a lot of oil**. Yet salty, fatty foods **stay salty and fatty**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi nhiệt chỉ tới bằng gió. Trong nồi thật, dây đốt còn chiếu tia hồng ngoại xuống đồ ăn.', 'We treat the wind as the lone carrier. In a real fryer the wire also shines infrared onto the food.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cái gì đang mang nhiệt, và nước ở mặt ngoài đã bay hết chưa?', 'Ask: what is carrying the heat, and has the surface water gone yet?') },
        keyPoints: [
          { svg: figThin, alt: q('Gió thổi mỏng lớp khí ẩm.', 'Wind thins the damp layer.'), text: q('Nhiệt vào nhanh hơn.', 'Heat enters faster.') },
          { svg: figBrown, alt: q('Mặt khô rồi mới vàng giòn.', 'The surface browns after it dries.'), text: q('Nên đừng xếp chồng.', 'So do not stack food.') },
          { svg: figPlate, alt: q('Bớt dầu, nhưng món ăn vẫn là món ấy.', 'Less oil, but still the same food.'), text: q('Nên đổi món thường xuyên.', 'Vary your meals.') }
        ],
        links: [
          { lesson: 'p12-latent', note: q('Con đã biết nhiệt hoá hơi riêng của nước rất lớn. Vì vậy làm khô mặt khoai tốn nhiều nhiệt nhất.', 'You know water has a large specific latent heat. That is why drying the surface takes most of the heat.') }
        ]
      },
      practice: {
        questions: [
          mc('p12af-p1', 'find-error',
            q('Bạn nói: “Nồi này không dùng dầu nên khoai chiên hết béo, hết calo.” Nhầm ở đâu?', 'A friend says, “This fryer uses no oil, so chips have no fat and no calories.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Tinh bột trong khoai có cho năng lượng không?', 'Does the starch give energy?')],
              [q('Phải nói là khoai có nhiều calo hơn', 'It should say there are more calories'), q('Bớt dầu thì calo tăng hay giảm?', 'Less oil: more or fewer calories?')],
              [q('Phải nói là calo bị quạt thổi bay ra cửa sổ, sang nhà hàng xóm, làm nhà bên ấy mập lên', 'It should say the fan blows calories out of the window and the neighbours put on weight'), q('Gió có mang calo đi được không?', 'Can wind carry calories?')],
              [q('Chỉ bớt phần dầu thấm vào; khoai vẫn còn tinh bột', 'Just the soaked-up oil is less; the starch is still there'), q('Nhiều loại khoai đông lạnh còn tẩm dầu sẵn.', 'Many frozen chips are oiled beforehand, too.'), true]
            ],
            q('Đọc nhãn gói khoai sẽ biết trong đó đã có bao nhiêu chất béo.', 'The packet label tells you how much fat is already in there.'),
            { svg: figP1, alt: q('Miếng khoai.', 'A chip.') }),
          mc('p12af-p2', 'what-if',
            q('Giả sử quạt trong nồi bị hỏng mà dây đốt vẫn nóng. Đồ ăn sẽ ra sao?', 'Suppose the fan breaks but the heating wire still glows. How would the food turn out?'),
            [
              [q('Vẫn ngon như thường', 'As good as ever'), q('Ai đưa nhiệt tới mặt dưới miếng khoai?', 'What brings heat to the underside?')],
              [q('Lạnh ngắt', 'Stone cold'), q('Dây đốt có còn nóng không?', 'Is the wire still hot?')],
              [q('Mặt trên dễ cháy, bên dưới còn sống', 'Burnt on top, raw underneath'), q('Dây đốt nằm phía trên, không có gió chia nhiệt.', 'The wire is on top and no wind spreads its heat.'), true],
              [q('Khoai tự đứng dậy xếp hàng, thay phiên nhau bay vòng vòng để bù cho cái quạt đang nghỉ ốm', 'Chips would stand up, queue and take turns flying in circles to cover for the sick fan'), q('Khoai có tự bay được không?', 'Can chips fly?')]
            ],
            q('Quạt hỏng thì ngưng dùng: dây đốt quá nóng có thể làm hỏng nồi hoặc gây cháy.', 'Stop using it if the fan fails: an overheated wire can ruin the fryer or start a fire.'),
            { svg: figP2, alt: q('Cánh quạt bị gạch chéo.', 'A crossed-out fan.') }),
          mc('p12af-p3', 'explain',
            q('Mẹ mở lò 200 °C, hơi nóng phả vào tay mà không sao. Lỡ chạm khay kim loại thì bỏng liền. Vì sao?', 'Mum opens a 200 °C oven. Hot air on her hand does no harm, but touching the metal tray burns at once. Why?'),
            [
              [q('Khay nóng hơn không khí nhiều', 'The tray is far hotter than the air'), q('Hai thứ nằm chung lò đã lâu, nhiệt độ thế nào?', 'They shared an oven for ages: how do they compare?')],
              [q('Kim loại truyền nhiệt vào tay nhanh hơn không khí nhiều', 'Metal passes heat into the hand far faster than air'), q('Cùng nhiệt độ, khác nhau ở tốc độ truyền.', 'Same temperature, different speed of transfer.'), true],
              [q('Không khí không có nhiệt độ', 'Air has no temperature'), q('Vậy lò nướng chín bánh bằng gì?', 'Then what bakes the cake?')],
              [q('Tay mẹ quen nóng rồi', 'Mum’s hand is used to heat'), q('Vậy sao chạm khay vẫn bỏng?', 'Then why does the tray burn?')]
            ],
            q('Đừng thử. Hơi nước nóng bốc ra khi mở nắp có thể gây bỏng nặng, khác với không khí khô.', 'Do not try it. Unlike dry air, steam from an opened lid can burn badly.'),
            { svg: figP3, alt: q('Bên trong lò có cái khay.', 'An oven with a tray.') }),
          {
            id: 'p12af-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mẻ khoai 500 g mất 90 g nước trong lúc nướng. Làm bay hơi 1 g nước ở 100 °C cần 2,3 kJ. Riêng việc ấy tốn bao nhiêu kJ?', 'A 500 g batch of chips loses 90 g of water as it cooks. Evaporating 1 g of water at 100 °C takes 2.3 kJ. How many kJ does that alone need?'),
            figure: { svg: figP4, alt: q('Giọt nước.', 'A drop of water.') },
            answer: 207, tolerance: 0, unit: q('kJ', 'kJ'),
            commonErrors: [
              { value: 1150, feedback: q('Cả mẻ khoai có bay hơi hết không?', 'Did the whole batch evaporate?') },
              { value: 39.1, feedback: q('Nhiều nước hơn thì tốn nhiều hay ít hơn?', 'Does more water need more or less?') }
            ],
            wrongFeedback: q('Chỉ tính phần nước đã bay đi.', 'Count just the water that left.'),
            hint: q('Dùng Q = mL, với m tính bằng gam.', 'Use Q = mL with m in grams.'),
            explain: q('Vì vậy lau khô khoai trước là đỡ tốn điện và mau giòn.', 'So drying chips first saves electricity and crisps them sooner.')
          },
          {
            id: 'p12af-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc bật nồi tới lúc giòn: xếp thứ tự.', 'From switching on to crisp: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Dây đốt làm nóng không khí', 'The wire heats the air') },
              { text: q('Quạt đẩy khí nóng qua đồ ăn', 'The fan pushes hot air past the food') },
              { text: q('Mặt ngoài khô dần', 'The surface dries out') },
              { text: q('Lớp vỏ vàng và thơm', 'The crust turns golden and fragrant') }
            ],
            wrongFeedback: q('Phải có khí nóng trước.', 'Hot air comes first.'),
            hint: q('Nóng, thổi, khô, vàng.', 'Heat, blow, dry, brown.'),
            explain: q('Bước khô tốn thời gian nhất. Vàng rồi thì cháy rất nhanh, nhớ canh.', 'Drying takes longest. After browning comes burning, quickly, so watch it.')
          },
          mc('p12af-p6', 'compute',
            q('Nồi công suất 1,5 kW chạy liên tục 18 phút. Nó dùng bao nhiêu điện?', 'A 1.5 kW fryer runs for 18 minutes without a break. How much electricity does it use?'),
            [
              [q('0,45 kWh', '0.45 kWh'), q('Đổi phút ra giờ, rồi nhân.', 'Turn minutes into hours, then multiply.'), true],
              [q('27 kWh', '27 kWh'), q('Đơn vị là giờ hay phút?', 'Is the unit hours or minutes?')],
              [q('5 kWh', '5 kWh'), q('Chạy lâu hơn thì tốn nhiều hơn. Con nhân hay chia?', 'Longer use costs more. Multiply or divide?')],
              [q('0,08 kWh', '0.08 kWh'), q('Con vừa lấy công suất chia cho số phút.', 'You divided the power by the minutes.')]
            ],
            q('Nồi thật có lúc tự ngắt dây đốt cho khỏi quá nóng, nên dùng ít hơn con số này.', 'A real fryer switches its wire off at times to avoid overheating, so it uses less.'),
            { svg: figP6, alt: q('Tia chớp.', 'A lightning bolt.') })
        ]
      },
      apply: {
        intro: q('Khói đen trong bếp, ngọn gió lạnh, và lời khoe về khoai chiên.', 'Black smoke in the kitchen, a cold wind, and a boast about chips.'),
        questions: [
          mc('p12af-a1', 'real-world',
            q('Con ở nhà với bà, nồi chiên bốc khói đen, mùi khét. Con làm gì?', 'You are home with Grandma. The air fryer gives off black smoke and a burnt smell. What do you do?'),
            [
              [q('Báo bà rút phích điện, để nồi đóng kín, đứng xa', 'Tell Grandma to unplug it, keep it shut and stand back'), q('Mở ra là thêm không khí cho lửa. Lửa lan thì chạy ra ngoài gọi 114.', 'Opening feeds the fire with air. If it spreads, get out and call 114.'), true],
              [q('Kéo giỏ ra xem cháy tới đâu', 'Pull out the basket to see how bad it is'), q('Mở ra thì lửa được thêm gì?', 'What does opening give the fire?')],
              [q('Tạt nước vào nồi', 'Throw water on it'), q('Nồi có đang cắm điện không?', 'Is it still plugged in?')],
              [q('Mời cả xóm sang xem ảo thuật khói đen, bán vé cho ai muốn đứng gần rồi lấy tiền mua nồi mới', 'Invite the street to a black-smoke magic show, sell front-row tickets and buy a new fryer with the money'), q('Đứng gần khói thì sao?', 'What does standing near smoke do?')]
            ],
            q('Rửa sạch mỡ đọng trong giỏ sau mỗi lần dùng là cách phòng tốt.', 'Washing off the grease after each use is good prevention.'),
            { svg: figA1, alt: q('Nồi bốc khói.', 'A smoking fryer.') }),
          mc('p12af-a2', 'connect',
            q('Trời 15 °C, đứng yên thì thấy vừa, có gió là run lập cập. Nhiệt kế vẫn chỉ 15 °C. Giống điều gì trong bài?', 'At 15 °C you feel fine standing still, but a wind sets you shivering. The thermometer still says 15 °C. What in the lesson is this like?'),
            [
              [q('Vỏ khoai vàng và thơm', 'The crust browning'), q('Con có bị vàng đi không?', 'Are you browning?')],
              [q('Dầu bao quanh miếng khoai', 'Oil round a chip'), q('Con có đang ngâm trong dầu không?', 'Are you sitting in oil?')],
              [q('Bên trong khoai còn ẩm', 'The moist inside of a chip'), q('Con run vì bên trong bị ướt à?', 'Are you shivering from damp insides?')],
              [q('Không khí chuyển động làm nhiệt đi nhanh hơn', 'Moving air makes heat travel faster'), q('Gió đổi tốc độ truyền, không đổi nhiệt độ.', 'Wind alters the rate, not the temperature.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: gió lạnh lấy nhiệt của con đi, còn gió trong nồi đưa nhiệt vào.', 'The picture breaks at one point: a cold wind takes your heat away; the fryer’s wind brings heat in.'),
            { svg: figA2, alt: q('Người đứng trong gió.', 'A person in the wind.') }),
          {
            id: 'p12af-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn khoe: “Nhà tớ có nồi chiên không dầu nên ngày nào cũng ăn khoai chiên, xúc xích, khoẻ re.” Con nói gì?', 'A friend boasts, “We have an air fryer, so I eat chips and sausages every day and stay healthy.” What do you say?'),
            figure: { svg: figA3, alt: q('Gói khoai chiên.', 'A packet of chips.') },
            points: [
              q('Đúng một phần: bớt dầu hơn chiên ngập.', 'Partly right: less oil than deep frying.'),
              q('Khoai chiên, xúc xích vẫn nhiều muối, chất béo có sẵn.', 'Chips and sausages still carry salt and fat of their own.'),
              q('Gợi ý dùng nồi ấy làm rau củ, cá, và đổi món.', 'Suggest using it for vegetables and fish, and varying meals.')
            ],
            model: q('Con nói: “Bớt dầu thì hơn chiên ngập rồi đó.” Nhưng xúc xích vẫn mặn, có mỡ sẵn, ăn mỗi ngày không tốt. Cái nồi chỉ đổi cách nấu, không đổi món ăn. Bữa nào thử nướng cà rốt, bí hay cá xem, giòn mà ngon lắm.', 'I say, “Less oil does beat deep frying.” But sausages are still salty and fatty, and not good every day. The fryer changes how food is cooked, not what the food is. Try carrots, pumpkin or fish in it some time; they come out crisp and tasty.'),
            explain: q('Khoai chỉ nên nướng tới vàng nhạt. Cháy sém thì bỏ phần đó đi.', 'Cook chips to light gold. If a part is charred, leave it.')
          }
        ],
        mission: q('Thấm ướt đều hai tờ khăn giấy. Treo một tờ trước quạt máy, một tờ ở chỗ lặng gió. Đoán xem tờ nào khô trước, và nhanh gấp mấy lần. Bấm giờ rồi so với số con đoán.', 'Wet two paper towels evenly. Hang one in front of a fan and one in still air. Guess which dries first, and how many times faster. Time them and compare with your guess.')
      },
      review: {
        cards: [
          { id: 'p12af-r1', front: q('Nồi chiên không dầu mang nhiệt bằng gì?', 'What carries heat in an air fryer?'), back: q('Gió nóng do quạt thổi.', 'Hot air blown by a fan.') },
          { id: 'p12af-r2', front: q('Lớp khí sát đồ ăn làm gì?', 'What does the layer next to food do?'), back: q('Cản nhiệt lại.', 'Holds heat back.') },
          { id: 'p12af-r3', front: q('Vì sao phải khô mới vàng?', 'Why must food dry to brown?'), back: q('Còn nước thì chỉ quanh 100 °C.', 'With water it stays near 100 °C.') },
          { id: 'p12af-r4', front: q('Vì sao không nên xếp chồng?', 'Why not stack the food?'), back: q('Gió không luồn qua được.', 'Air cannot get through.') },
          { id: 'p12af-r5', front: q('Chiên ngập dầu nhanh hơn vì sao?', 'Why is deep frying faster?'), back: q('Dầu truyền nhiệt tốt hơn không khí.', 'Oil passes heat better than air.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
