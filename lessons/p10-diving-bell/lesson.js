/* Lesson: p10-diving-bell — Nhện nước: lực đẩy, áp suất, khuếch tán khí qua chuông tơ (Vật lí 10, áp suất chất lỏng, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p10-diving-bell/bell-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bfdbfe', GY = '#cbd5e1', DG = '#475569', BR = '#92400e', SK = '#fed7aa', WH = '#ffffff';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function pond() { return rect(54, 18, 106, 92, LB, 4, LB, 1); }
  function spider(x, y) { return path('M' + (x - 5) + ',' + y + ' L' + (x - 20) + ',' + (y - 13) + ' M' + (x - 5) + ',' + (y + 2) + ' H' + (x - 22) + ' M' + (x - 5) + ',' + (y + 4) + ' L' + (x - 20) + ',' + (y + 15) + ' M' + (x + 5) + ',' + y + ' L' + (x + 20) + ',' + (y - 13) + ' M' + (x + 5) + ',' + (y + 2) + ' H' + (x + 22) + ' M' + (x + 5) + ',' + (y + 4) + ' L' + (x + 20) + ',' + (y + 15), BR, 3) + ball(x, y + 5, 9, BR) + ball(x, y - 7, 5, BR); }
  function bell(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + WH + '" stroke="' + BL + '" stroke-width="4"/>'; }
  function weed() { return path('M66,106 Q58,80 68,58 M148,106 Q156,80 146,58', GN, 5); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(pond() + spider(106, 64) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figCoat = centred(pond() + '<ellipse cx="106" cy="70" rx="17" ry="20" fill="' + WH + '" stroke="' + BL + '" stroke-width="3"/>' + spider(106, 64), 93);
  var figBell = centred(pond() + weed() + bell(106, 62, 29) + spider(106, 62), 93);
  var figPush = centred(pond() + bell(106, 54, 20) + path('M90,68 L66,104 M122,68 L148,104', DG, 4) + path('M106,104 V84 M98,92 L106,83 L114,92', RD, 5), 93);

  /* learning part 2 */
  var figIn = centred(pond() + bell(118, 64, 28) + path('M62,64 H100 M91,55 L101,64 L91,73', RD, 5) + ball(68, 42, 5, RD) + ball(68, 88, 5, RD) + ball(118, 64, 5, RD), 93);
  var figWaste = centred(pond() + bell(90, 64, 28) + path('M106,64 H148 M139,55 L149,64 L139,73', DG, 5) + ball(84, 64, 6, DG), 93);
  var figOut = centred(pond() + '<circle cx="106" cy="64" r="36" fill="none" stroke="' + BL + '" stroke-width="3" stroke-dasharray="6 6"/>' + bell(106, 64, 19), 93);

  /* learning part 3 */
  var figTrip = centred(rect(54, 46, 106, 64, LB, 4, LB, 1) + path('M54,46 H160', BL, 4) + spider(84, 80) + path('M126,100 V58 M117,68 L126,57 L135,68', RD, 5), 93);
  var figBeetle = centred(pond() + '<ellipse cx="104" cy="62" rx="32" ry="17" fill="' + DG + '" stroke="' + INK + '" stroke-width="4"/>' + path('M104,46 V78 M88,80 L78,94 M118,80 L128,94', INK, 4) + ball(144, 64, 9, WH), 93);

  /* questions */
  var figC1 = card(pond() + ball(106, 36, 10, WH) + path('M106,54 V98 M97,88 L106,99 L115,88', RD, 5) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(54, 18, 106, 92, '#d9c79b', 4, '#d9c79b', 1) + '<path d="M66,98 Q78,82 94,96 Q80,106 66,98 Z M112,100 Q126,84 146,96 Q130,108 112,100 Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="3"/>' + bell(106, 54, 20) + sep(172) + ques(286, 84), 126);
  var figP1 = card('<path d="M60,64 Q92,28 128,64 Q92,100 60,64 Z M126,64 L150,44 V84 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + ball(78, 58, 4, INK) + sep(172) + ques(286, 84), 126);
  var figP2 = card(pond() + bell(106, 64, 32) + ball(92, 56, 6, RD) + ball(118, 54, 6, RD) + ball(106, 78, 6, RD) + sep(172) + ques(286, 84), 126);
  var figP3 = card(pond() + '<circle cx="106" cy="68" r="28" fill="#e2e8f0" stroke="#94a3b8" stroke-width="4"/>' + path('M92,56 Q98,48 108,48', WH, 5) + sep(172) + ques(286, 84), 126);
  var figP4 = card(pond() + bell(106, 48, 22) + path('M92,64 L66,104 M99,68 L86,104 M106,70 V104 M113,68 L126,104 M120,64 L146,104', DG, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(pond() + bell(106, 64, 28) + path('M58,40 L82,52 M58,88 L82,76', RD, 5) + sep(172) + ques(286, 84), 126);
  var figA1 = card('<path d="M76,34 H132 L144,92 H64 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + path('M76,34 Q104,6 132,34', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card('<ellipse cx="104" cy="54" rx="26" ry="30" fill="#f9a8d4" stroke="' + INK + '" stroke-width="4"/>' + path('M104,86 Q96,98 106,110', INK, 3) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(94, 14, 20, 14, DG, 2) + rect(74, 28, 60, 80, LB, 12) + spider(104, 68) + sep(172) + ques(286, 84), 126);
  var figSummary = figBell;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p10-diving-bell',
    version: 1,
    minutes: 45,
    summary: q('Nhện nước giữ không khí trong chuông tơ. Nước đẩy chuông lên, tơ neo lại. Oxygen từ nước chui vào, nitrogen rỉ ra nên chuông nhỏ dần và phải thay khí.', 'A water spider keeps air in a silk bell. Water pushes it up; silk holds it. Oxygen enters from the water while nitrogen leaks out, so the air must be renewed.'),
    terms: [q('chuông khí', 'air bell'), q('khuếch tán', 'diffusion'), q('lực đẩy Archimedes', 'buoyant force'), q('áp suất', 'pressure')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Nhật Ký Hoang Dã', verified: '2026-12-27', title: q('Argyroneta aquatica: loài nhện sống dưới nước', 'Argyroneta aquatica: the spider that lives under water (Vietnamese)'), url: 'https://www.youtube.com/watch?v=huAlNnRE2v8' },
      { kind: 'video', lang: 'en', source: 'Nature Lens', verified: '2026-12-27', title: q('Con nhện sống dưới nước (tiếng Anh)', 'This spider lives underwater'), url: 'https://www.youtube.com/watch?v=Wxfhdu9WxFk' }
    ],
    steps: {
      hook: {
        scenario: q('Dưới đáy một cái ao, có con nhện tám chân ngồi giữa đám rong. Nó bắt mồi, ăn, ngủ, đẻ trứng, tất cả đều dưới nước. Mà nó không có mang. Ngụp đầu một phút là con đã đỏ mặt rồi!', 'At the bottom of a pond an eight-legged spider sits among the weeds. It hunts, eats, sleeps and lays eggs, all under water. Yet it has no gills. You go red after a minute with your head under!'),
        prompt: q('Vậy nó thở bằng cách nào?', 'So how does it breathe?'),
        figure: { svg: figHook, alt: q('Con nhện dưới nước.', 'A spider under water.') },
        options: [
          { text: q('Nó nín thở suốt đời', 'It holds its breath for life') },
          { text: q('Nó uống nước rồi lọc lấy oxygen', 'It drinks water and filters the oxygen') },
          { text: q('Nó chở không khí xuống dưới', 'It carries air down with it') }
        ],
        answer: 2,
        reveal: q('Nhện ngoi lên, bọc một lớp khí quanh bụng rồi lặn xuống, thả dưới tấm tơ. Nhiều chuyến như vậy thành một cái chuông đầy khí. Hay hơn nữa, oxygen trong nước tự chui thêm vào chuông. Nhờ vậy có con chỉ cần lấy khí mới chừng mỗi ngày một lần.', 'The spider surfaces, wraps air round its belly, dives and releases it under a silk sheet. After many trips there is a bell full of air. Better still, oxygen from the water moves into the bell by itself. So some need fresh air just about once a day.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p10-diving-bell/bell-lab',
        tasks: [
          { id: 'p10sp-t1', auto: true, text: q('Mở Chuông to hay nhỏ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Bigger or smaller bell. Get 4 cases right on the first guess.') },
          { id: 'p10sp-t2', auto: true, text: q('Mở Giữ lấy không khí. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Holding on to air. Get 4 cases right on the first guess.') },
          { id: 'p10sp-t3', auto: false, text: q('Cầm cái ly không, úp thẳng xuống thau nước. Không khí trong ly đi đâu? Nghiêng ly thì sao? Kể rồi đánh dấu.', 'Push an empty glass, mouth down, into a basin of water. Where is the air? What if you tilt it? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đem không khí xuống nước', 'Taking air under water'), items: [
              { svg: figCoat, alt: q('Lớp khí quanh bụng nhện.', 'Air round the belly.'), text: q('Bụng nhện đầy **lông mịn kị nước**. Khi lặn, một **lớp khí** kẹt lại giữa đám lông.', 'Its belly is covered in **fine water-repelling hairs**. As it dives, a **layer of air** stays trapped.') },
              { svg: figBell, alt: q('Chuông khí giữa đám rong.', 'An air bell among weeds.'), text: q('Nhện thả khí dưới **tấm tơ**. Tấm tơ phồng lên thành cái **chuông**, đủ chỗ cho nó chui vào.', 'It releases the air under a **silk sheet**, which swells into a **bell** big enough to live in.') },
              { svg: figPush, alt: q('Nước đẩy lên, tơ giữ lại.', 'Water pushes, silk holds.'), text: q('Khí nhẹ hơn nước nên bị **đẩy lên**: đó là **lực đẩy Archimedes**. **Tơ neo** vào rong giữ chuông lại.', 'Air is lighter than water, so it is **pushed up**: the **buoyant force**. **Silk anchors** hold the bell down.') }
          ] },
          { type: 'check', question: mc('p10sp-c1', 'predict',
            q('Nhện kẹp một bọt khí ở mặt nước rồi bơi xuống sâu hai mét. Dọc đường, bọt khí thay đổi thế nào?', 'A spider grips an air bubble at the surface and swims two metres down. How does the bubble change on the way?'),
            [
              [q('Phồng to lên', 'It swells'), q('Xuống sâu, nước ép mạnh hơn hay nhẹ hơn?', 'Deeper down, does water press harder or more gently?')],
              [q('Hơi co lại vì bị ép', 'It is squeezed a little'), q('Càng sâu áp suất càng lớn, khí nén được nên co lại.', 'Pressure rises with depth, and gas can be squeezed.'), true],
              [q('Đông cứng thành đá', 'It freezes solid'), q('Không khí đông thành đá ở nhiệt độ ao được không?', 'Can air freeze at pond temperature?')],
              [q('Nó sợ bóng tối nên bám chặt lấy nhện, đòi hát cho nghe mới chịu đi tiếp', 'Afraid of the dark, it clings to the spider and wants a song before going on'), q('Bọt khí có biết sợ không?', 'Can a bubble be afraid?')]
            ],
            q('Người thợ lặn cũng gặp điều này: khí trong phổi và bình thở thay đổi theo độ sâu, nên phải học kĩ mới được lặn.', 'Divers face this too: gas in lungs and tanks changes with depth, so diving takes proper training.'),
            { svg: figC1, alt: q('Bọt khí đi xuống.', 'A bubble going down.') }) },
          { type: 'chain', title: q('Cái chuông biết trao đổi khí', 'A bell that trades gases'), items: [
              { svg: figIn, alt: q('Oxygen từ nước đi vào chuông.', 'Oxygen moving in from the water.'), text: q('Nhện thở làm **oxygen trong chuông vơi đi**. Oxygen tan trong nước liền **khuếch tán vào**.', 'Breathing **lowers the oxygen inside**. Oxygen dissolved in the water then **diffuses in**.') },
              { svg: figWaste, alt: q('Khí thải tan ra nước.', 'Waste gas dissolving away.'), text: q('**Carbon dioxide** nhện thở ra **tan rất nhanh** vào nước, nên chuông không bị ngộp.', 'The **carbon dioxide** it breathes out **dissolves quickly** in the water, so the bell stays fresh.') },
              { svg: figOut, alt: q('Chuông nhỏ dần.', 'The bell getting smaller.'), text: q('Nhưng **nitrogen** cũng rỉ **từ từ ra nước**. Vì vậy chuông **nhỏ dần**.', 'But **nitrogen** also seeps **slowly out**. So the bell **gradually shrinks**.') }
          ] },
          { type: 'check', question: mc('p10sp-c2', 'explain',
            q('Một ao tù nhiều lá mục, nước rất ít oxygen. Nhện sống ở đó phải đổi thói quen thế nào?', 'A still pond full of rotting leaves has very little oxygen. How must a spider living there change its habits?'),
            [
              [q('Ngủ cả ngày lẫn đêm', 'Sleep day and night'), q('Ngủ thì có cần thở không?', 'Do sleepers need to breathe?')],
              [q('Chuyển sang uống nước thay cho thở', 'Drink water in place of breathing'), q('Uống nước có đưa khí tới cơ thể nhện không?', 'Does drinking bring it gas?')],
              [q('Ngoi lên lấy khí nhiều lần hơn', 'Come up for air more often'), q('Nước không bù được thì phải tự đi chở.', 'If the water cannot supply it, it must be carried.'), true],
              [q('Viết đơn xin cá dọn hết lá mục, hẹn cuối tuần cả ao cùng làm tổng vệ sinh', 'Write to the fish asking them to clear the leaves, with a pond clean-up at the weekend'), q('Nhện có biết viết đơn không?', 'Can spiders write letters?')]
            ],
            q('Ao sạch, nhiều rong thì nhện đỡ phải ngoi lên, cũng đỡ gặp kẻ săn mồi.', 'In a clean, weedy pond it surfaces less and meets fewer hunters.'),
            { svg: figC2, alt: q('Ao có lá mục.', 'A pond with rotting leaves.') }) },
          { type: 'chain', title: q('Sống nhờ bong bóng', 'Living by bubble'), items: [
              { svg: figTrip, alt: q('Nhện đi lên mặt nước.', 'The spider heading up.'), text: q('Nên nhện phải **thay khí**. Ở nước nhiều oxygen, các nhà khoa học tính ra khoảng **mỗi ngày một lần**.', 'So it must **renew the air**. In oxygen-rich water, scientists worked out about **once a day**.') },
              { svg: figBeetle, alt: q('Con bọ nước mang bọt khí.', 'A water beetle with a bubble.'), text: q('Nhiều loài **bọ nước** cũng mang theo **một bọt khí** khi lặn, nhưng không xây chuông.', 'Many **water beetles** also carry **a bubble** when they dive, but build no bell.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ chuông tròn như quả bóng. Chuông thật méo theo rong và tơ, to nhỏ tuỳ con.', 'We draw the bell as round as a ball. Real ones are shaped by weed and silk, and vary in size.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: khí nào đi vào, khí nào đi ra, và lực nào đang đẩy bong bóng?', 'Ask: which gas goes in, which goes out, and what force acts on the bubble?') },
        keyPoints: [
          { svg: figPush, alt: q('Nước đẩy chuông khí lên.', 'Water pushes the bell up.'), text: q('Tơ neo giữ nó lại.', 'Silk anchors hold it.') },
          { svg: figIn, alt: q('Oxygen từ nước chui vào.', 'Oxygen enters from the water.'), text: q('Từ chỗ nhiều sang chỗ ít.', 'From more to less.') },
          { svg: figOut, alt: q('Nitrogen rỉ ra, chuông nhỏ dần.', 'Nitrogen leaks and the bell shrinks.'), text: q('Nên phải thay khí.', 'So the air must be renewed.') }
        ],
        links: [
          { lesson: 'p10-pressure', note: q('Con đã biết càng xuống sâu nước ép càng mạnh. Bọt khí nhện mang theo cũng bị ép như vậy.', 'You know water presses harder with depth. The spider’s bubble is squeezed in just that way.') }
        ]
      },
      practice: {
        questions: [
          mc('p10sp-p1', 'find-error',
            q('Bạn nói: “Sống được dưới nước thì chắc chắn con nhện này có mang như cá.” Nhầm ở đâu?', 'A friend says, “If it lives under water, this spider must have gills like a fish.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Có mang rồi thì nó cần cái chuông làm gì?', 'With gills, why would it need a bell?')],
              [q('Phải nói là nó không cần thở', 'It should say it need not breathe'), q('Con vật nào sống mà không cần oxygen vậy?', 'Which animal lives without oxygen?')],
              [q('Phải nói là nó mượn mang của con cá hàng xóm, chiều tối đem trả lại', 'It should say it borrows gills from the fish next door and returns them at dusk'), q('Mang có tháo ra cho mượn được không?', 'Can gills be taken off and lent?')],
              [q('Nó vẫn thở không khí, nhờ cái chuông', 'It still breathes air, thanks to its bell'), q('Cái chuông làm việc gần giống mang, nhưng nằm ngoài cơ thể.', 'The bell works rather like a gill, but outside the body.'), true]
            ],
            q('Các nhà khoa học gọi nó là “mang vật lí”: một bong bóng biết trao đổi khí.', 'Scientists call it a “physical gill”: a bubble that exchanges gas.'),
            { svg: figP1, alt: q('Con cá.', 'A fish.') }),
          mc('p10sp-p2', 'what-if',
            q('Giả sử nhện chỉ chứa toàn oxygen trong chuông, không có chút nitrogen nào. Chuyện gì xảy ra?', 'Suppose the bell held pure oxygen and no nitrogen at all. What would happen?'),
            [
              [q('Chuông ở mãi không cần thay', 'The bell would last for ever'), q('Oxygen bị dùng hết thì còn gì trong đó?', 'When the oxygen is used, what is left?')],
              [q('Nhện khoẻ gấp đôi', 'The spider would be twice as strong'), q('Nhiều oxygen hơn có làm cơ to ra không?', 'Does more oxygen build muscle?')],
              [q('Thở một lúc là chuông xẹp hẳn', 'After some breathing the bell would collapse'), q('Không còn khí nào ở lại chiếm chỗ.', 'No gas would stay to fill the space.'), true],
              [q('Chuông biến thành cái đèn lồng, đêm nào cả ao cũng kéo tới múa lân', 'The bell would turn into a lantern and the pond would come for a lion dance'), q('Oxygen có tự phát sáng không?', 'Does oxygen glow by itself?')]
            ],
            q('Nitrogen không giúp nhện thở, nhưng nó giữ cho chuông phồng để oxygen có chỗ chui vào.', 'Nitrogen does not feed the spider, but it keeps the bell open so oxygen has room to enter.'),
            { svg: figP2, alt: q('Chuông chỉ có một loại khí.', 'A bell with one kind of gas.') }),
          mc('p10sp-p3', 'explain',
            q('Nhìn từ ngoài, chuông khí của nhện lấp lánh như một giọt bạc. Vì sao?', 'From outside, the spider’s air bell glitters like a drop of silver. Why?'),
            [
              [q('Nhện sơn bạc lên tơ', 'The spider paints it silver'), q('Nhện lấy sơn ở đâu?', 'Where would it get paint?')],
              [q('Ánh sáng dội lại ở chỗ nước giáp không khí', 'Light bounces where water meets air'), q('Nhúng ly không nghiêng xuống nước, con cũng thấy thành ly sáng bạc.', 'Push an empty glass into water and its side looks silver too.'), true],
              [q('Trong chuông có kim loại', 'There is metal inside'), q('Trong không khí có mảnh kim loại không?', 'Are there metal bits in air?')],
              [q('Tơ nhện tự phát sáng', 'Spider silk makes light'), q('Tắt hết đèn thì chuông còn sáng không?', 'With all lights off, does it still shine?')]
            ],
            q('Tên khoa học của nó, Argyroneta, có nghĩa gần như “kẻ kéo sợi bạc”.', 'Its scientific name, Argyroneta, means roughly “silver spinner”.'),
            { svg: figP3, alt: q('Chuông khí sáng bạc.', 'A silvery air bell.') }),
          {
            id: 'p10sp-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một chuông khí lớn chứa 8 cm³ không khí. Nước đẩy lên 10 mN cho mỗi cm³. Có 5 sợi tơ chia đều nhau giữ. Mỗi sợi chịu bao nhiêu mN?', 'A large bell holds 8 cm³ of air. Water pushes up with 10 mN for each cm³. The load is shared equally by 5 silk threads. How many mN does each bear?'),
            figure: { svg: figP4, alt: q('Chuông khí có tơ neo.', 'An air bell with anchor threads.') },
            answer: 16, tolerance: 0, unit: q('mN', 'mN'),
            commonErrors: [
              { value: 80, feedback: q('Đó là lực đẩy cả chuông. Có mấy sợi cùng giữ?', 'That is the push on the whole bell. How many threads share it?') },
              { value: 400, feedback: q('Con nhân với số sợi rồi. Nhiều sợi thì mỗi sợi nặng hơn hay nhẹ hơn?', 'You multiplied by the threads. With more threads, does each bear more or less?') }
            ],
            wrongFeedback: q('Tính lực đẩy cả chuông trước.', 'Find the push on the whole bell first.'),
            hint: q('Chia đều cho số sợi tơ.', 'Share it among the threads.'),
            explain: q('Đó là định luật Archimedes. Bỏ qua trọng lượng của khí vì nó rất nhỏ.', 'That is Archimedes’ law. The weight of the air is tiny, so we ignore it.')
          },
          {
            id: 'p10sp-p5', type: 'order', kind: 'predict',
            prompt: q('Nhện xây nhà: xếp thứ tự.', 'The spider builds its home: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Dệt một tấm tơ giữa các cọng rong', 'Weave a silk sheet among the weeds') },
              { text: q('Ngoi lên, bọc khí quanh bụng', 'Go up and wrap air round the belly') },
              { text: q('Lặn xuống, thả khí dưới tấm tơ', 'Dive and release the air under the sheet') },
              { text: q('Tấm tơ phồng thành chuông, nhện dọn vào', 'The sheet swells into a bell and the spider moves in') }
            ],
            wrongFeedback: q('Chưa có tơ thì thả khí ra sẽ đi đâu?', 'With no silk, where would the air go?'),
            hint: q('Tơ, khí, thả, ở.', 'Silk, air, release, live.'),
            explain: q('Thật ra nó đi đi về về nhiều chuyến thì chuông mới đủ to.', 'In fact it takes many trips before the bell is big enough.')
          },
          mc('p10sp-p6', 'compute',
            q('Mỗi giờ nhện dùng 40 phần oxygen. Nước đưa vào chuông được 28 phần. Nước lo được bao nhiêu phần trăm?', 'Each hour a spider uses 40 parts of oxygen. The water brings 28 parts into the bell. What percentage does the water supply?'),
            [
              [q('70%', '70%'), q('Lấy phần nước đưa vào chia cho phần nhện dùng.', 'Divide what the water brings by what the spider uses.'), true],
              [q('28%', '28%'), q('Đó là số phần. Tổng có phải là một trăm phần không?', 'That is a number of parts. Are there a hundred in all?')],
              [q('30%', '30%'), q('Đó là phần còn thiếu. Đề hỏi phần nào?', 'That is what is missing. Which share is asked for?')],
              [q('12%', '12%'), q('Con vừa trừ. Trừ ra số phần hay ra phần trăm?', 'You subtracted. Does that give parts or a percentage?')]
            ],
            q('Một bài báo kể về nghiên cứu thật cũng nêu cỡ này. Phần thiếu thì nhện lấy từ khí có sẵn trong chuông.', 'A report on the real study gives a similar share. The rest comes from air already in the bell.'),
            { svg: figP6, alt: q('Oxygen vào chuông.', 'Oxygen entering the bell.') })
        ]
      },
      apply: {
        intro: q('Cái xô úp lên đầu, quả bóng bay xẹp, và con nhện trong chai.', 'A bucket on the head, a tired balloon, and a spider in a bottle.'),
        questions: [
          mc('p10sp-a1', 'real-world',
            q('Coi xong phim về nhện nước, Nam rủ úp xô nhựa lên đầu rồi lặn xuống hồ bơi “cho giống nó”. Con nói sao?', 'After a film about water spiders, Nam wants to put a bucket over the head and dive in the pool “just like it”. What do you say?'),
            [
              [q('Đừng thử. Muốn ngắm dưới nước thì đeo kính bơi, có người lớn kèm', 'Do not try it. To look under water, wear goggles with an adult beside you'), q('Khí trong xô mau thiếu oxygen, có thể ngất mà không kịp biết.', 'The air soon runs short of oxygen; you may faint without warning.'), true],
              [q('Lấy xô to hơn cho chắc', 'Take a bigger bucket to be safe'), q('Xô to thì nước đẩy lên mạnh hơn hay nhẹ hơn?', 'Does water push a bigger bucket harder or less?')],
              [q('Buộc đá vào chân để khỏi nổi', 'Tie stones to the feet to stay down'), q('Muốn lên gấp thì làm sao?', 'What if you must come up fast?')],
              [q('Rủ mười bạn chui chung một cái xô, kể chuyện ma cho vui, ai cười trước thua', 'Squeeze ten friends under one bucket for ghost stories; first to laugh loses'), q('Mười người thở chung thì khí hết nhanh hay chậm?', 'Ten people breathing: does air last longer or shorter?')]
            ],
            q('Người cần nhiều oxygen hơn nhện rất nhiều lần. Khí trong xô không đủ, nước cũng bù không kịp.', 'A person needs vastly more oxygen than a spider. A bucket holds too little and water cannot top it up.'),
            { svg: figA1, alt: q('Cái xô.', 'A bucket.') }),
          mc('p10sp-a2', 'connect',
            q('Quả bóng bay buộc ở góc lớp, không thủng lỗ nào, mà một tuần sau nhăn nheo và bé hẳn. Giống điều gì trong bài?', 'A balloon tied in the classroom has no hole, yet a week later it is wrinkled and far smaller. What in the lesson is this like?'),
            [
              [q('Tơ neo vào cọng rong', 'Silk tied to weeds'), q('Sợi dây buộc bóng có làm nó bé đi không?', 'Does its string make a balloon smaller?')],
              [q('Bọt khí bị nước sâu ép', 'Deep water squeezing a bubble'), q('Lớp học có xuống sâu dưới nước không?', 'Did the classroom sink?')],
              [q('Lông bụng kị nước', 'Belly hairs repelling water'), q('Quả bóng có lông không?', 'Has a balloon got hair?')],
              [q('Chất khí len qua vách mỏng mà đi mất', 'Gas slipping away through a thin wall'), q('Không cần lỗ thủng thấy được, phân tử vẫn lách ra.', 'Molecules slip out with no hole you can see.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: vách chuông gần như chỉ là nước, và oxygen còn chui ngược vào được.', 'The picture breaks at one point: the bell’s wall is mostly water, and oxygen can also come in.'),
            { svg: figA2, alt: q('Quả bóng bay.', 'A balloon.') }),
          {
            id: 'p10sp-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn khoe bắt được con nhện nước, tính nuôi trong chai đậy kín: “Nó có chuông mà, thở hoài được!” Con nói gì?', 'A friend has caught a water spider and wants to keep it in a sealed bottle: “It has its bell; it can breathe for ever!” What do you say?'),
            figure: { svg: figA3, alt: q('Con nhện trong chai.', 'A spider in a bottle.') },
            points: [
              q('Chai kín thì oxygen trong nước cạn dần, chuông hết chỗ lấy.', 'In a sealed bottle the water’s oxygen runs down, so the bell has no supply.'),
              q('Nó vẫn cần ngoi lên lấy khí và cần rong để neo tơ.', 'It must still surface for air and needs weeds to anchor silk.'),
              q('Thả nó về ao; đừng bắt tay không vì có thể bị cắn.', 'Return it to the pond; do not grab it bare-handed, as it may bite.')
            ],
            model: q('Con nói: “Chuông không tự làm ra khí đâu bạn.” Oxygen là từ nước chui vào. Chai đậy kín thì nước cạn oxygen, chuông cũng nhỏ dần. Nó cần mặt nước để lấy khí mới, cần rong để giăng tơ. Mình thả nó về chỗ cũ, nhờ người lớn giúp, rồi ngồi bờ ao coi.', 'I say, “The bell does not make air.” Oxygen comes in from the water. In a sealed bottle the water runs out and the bell shrinks. It needs a surface for fresh air and weeds for its silk. Let us put it back with an adult’s help, then watch from the bank.'),
            explain: q('Muốn hiểu một con vật thì nhìn nó ở đúng nhà của nó là hay nhất.', 'The best place to understand an animal is its own home.')
          }
        ],
        mission: q('Vo khăn giấy khô nhét chặt vào đáy ly nhựa. Úp ly thẳng đứng, ấn xuống thau nước. Đoán trước: khăn có ướt không? Kéo thẳng ly lên rồi sờ thử. Không khí trong ly đã làm gì?', 'Pack dry tissue into the base of a plastic cup. Push it straight down, mouth first, into a basin of water. Guess first: will the tissue get wet? Lift it straight up and feel. What did the air do?')
      },
      review: {
        cards: [
          { id: 'p10sp-r1', front: q('Nhện nước giữ khí ở đâu?', 'Where does it keep its air?'), back: q('Trong chuông tơ.', 'In a silk bell.') },
          { id: 'p10sp-r2', front: q('Lực nào đẩy chuông lên?', 'What pushes the bell up?'), back: q('Lực đẩy Archimedes.', 'The buoyant force.') },
          { id: 'p10sp-r3', front: q('Vì sao oxygen vào chuông?', 'Why does oxygen enter?'), back: q('Trong chuông ít hơn ngoài nước.', 'There is less inside than outside.') },
          { id: 'p10sp-r4', front: q('Vì sao chuông nhỏ dần?', 'Why does the bell shrink?'), back: q('Nitrogen rỉ ra nước.', 'Nitrogen leaks into the water.') },
          { id: 'p10sp-r5', front: q('Người úp xô để lặn được không?', 'May people dive with a bucket?'), back: q('Không, rất nguy hiểm.', 'No, it is very dangerous.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
