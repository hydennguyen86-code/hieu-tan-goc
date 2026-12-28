/* Lesson: c12-jelly — Thạch gelatin và rau câu: lưới protein, lưới polysaccharide, enzyme cắt protein (Hoá 12, hợp chất chứa nitrogen, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-jelly/set-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SK = '#fcd9b6', JE = '#fca5a5', YL = '#fde68a';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function jelly(x, c) { return '<path d="M' + (x - 24) + ',98 L' + (x - 16) + ',56 H' + (x + 16) + ' L' + (x + 24) + ',98 Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function runny(x, c) { return '<path d="M' + (x - 20) + ',70 H' + (x + 20) + ' V98 H' + (x - 20) + ' Z" fill="' + c + '"/>' + path('M' + (x - 20) + ',50 V98 H' + (x + 20) + ' V50 M' + (x - 20) + ',70 H' + (x + 20), INK, 3); }
  function net(c) { return path('M60,40 Q84,24 104,48 Q126,72 150,44', c, 5) + path('M60,72 Q82,92 106,68 Q128,44 150,76', c, 5) + path('M66,100 Q76,62 98,58 Q128,54 142,102', c, 5); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(runny(80, YL) + jelly(134, YL) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figNet = centred(net(BL), 95);
  var figWater = centred(net(BL) + ball(84, 54, 5, '#7dd3fc') + ball(126, 38, 5, '#7dd3fc') + ball(108, 84, 5, '#7dd3fc') + ball(74, 84, 5, '#7dd3fc') + ball(146, 60, 5, '#7dd3fc'), 95);
  var figBone = centred(path('M78,64 H130', INK, 20) + path('M78,64 H130', '#ffffff', 14) + ball(72, 55, 10, '#ffffff') + ball(72, 73, 10, '#ffffff') + ball(136, 55, 10, '#ffffff') + ball(136, 73, 10, '#ffffff'), 96);

  /* learning part 2 */
  var figCut = centred(path('M56,84 H92 M116,84 H152', BL, 7) + path('M92,30 L114,74 M116,30 L94,74', INK, 5) + '<circle cx="90" cy="24" r="7" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="118" cy="24" r="7" fill="none" stroke="' + INK + '" stroke-width="4"/>', 96);
  function hexa(x, y) { return '<path d="M' + (x - 14) + ',' + y + ' L' + (x - 7) + ',' + (y - 13) + ' H' + (x + 7) + ' L' + (x + 14) + ',' + y + ' L' + (x + 7) + ',' + (y + 13) + ' H' + (x - 7) + ' Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var figAgar = centred(path('M56,64 H152', INK, 4) + hexa(74, 64) + hexa(104, 64) + hexa(134, 64), 96);
  var figHeat = centred(path('M58,46 Q74,30 90,46 Q106,62 122,46 Q138,30 150,46', BL, 5) + path('M78,104 Q66,90 80,72 Q92,88 78,104 M106,104 Q94,90 108,72 Q120,88 106,104 M134,104 Q122,90 136,72 Q148,88 134,104', OR, 5), 96);

  /* learning part 3 */
  function thermo(x, h, c) { return rect(x - 7, 22, 14, 68, '#ffffff', 7) + rect(x - 3, 90 - h, 6, h, c, 1, c, 1) + ball(x, 98, 11, c); }
  var figTemps = centred(thermo(80, 28, BL) + thermo(132, 58, RD), 94);
  var figDish = centred('<ellipse cx="104" cy="72" rx="46" ry="24" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>' + path('M58,72 V84 Q58,108 104,108 Q150,108 150,84 V72', INK, 3) + ball(88, 66, 5, '#ffffff') + ball(112, 78, 6, '#ffffff') + ball(124, 64, 4, '#ffffff'), 96);

  /* questions */
  function pine(x) { return ball(x, 60, 22, YL) + ball(x, 60, 8, '#ffffff'); }
  var figC1 = card(path('M64,60 V100 H144 V60 M54,66 H64 M144,66 H154', INK, 5) + ball(88, 80, 13, YL) + ball(120, 80, 13, YL) + path('M84,48 Q78,38 84,28 M104,48 Q98,38 104,28 M124,48 Q118,38 124,28', GY, 4) + sep(174) + ques(287, 84), 126);
  var figC2 = card(path('M62,50 Q104,26 146,50 Q104,100 62,50 Z', INK, 4) + path('M62,50 Q104,62 146,50', INK, 3) + rect(96, 66, 16, 12, JE, 2) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(60, 36, 36, 62, '#ffffff', 4) + rect(112, 36, 36, 62, '#ffffff', 4) + rect(66, 54, 24, 26, JE, 2) + rect(118, 54, 24, 26, YL, 2) + sep(172) + ques(286, 84), 126);
  var figP2 = card(jelly(104, JE) + ball(104, 42, 13, YL) + ball(104, 42, 4, '#ffffff') + sep(172) + ques(286, 84), 126);
  var figP3 = card(runny(80, JE) + runny(134, JE) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(60, 80, 88, 22, '#e2e8f0', 4) + path('M54,76 H154', INK, 5) + '<path d="M82,72 Q104,34 126,72 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M58,64 H150', BL, 5) + ball(62, 64, 8, OR) + ball(83, 64, 8, GN) + ball(104, 64, 8, OR) + ball(125, 64, 8, GN) + ball(146, 64, 8, OR) + sep(172) + ques(286, 84), 126);
  var figA1 = card('<path d="M72,46 L84,98 H124 L136,46 Z" fill="' + JE + '" stroke="' + INK + '" stroke-width="3"/>' + path('M64,44 H144', INK, 6) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M60,30 H148 M60,54 H92 M116,54 H148 M60,78 H92 M116,78 H148 M60,102 H148 M60,30 V102 M82,30 V54 M82,78 V102 M126,30 V54 M126,78 V102 M148,30 V102', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA3 = card(jelly(82, JE) + pine(134) + sep(174) + ques(287, 84), 126);
  var figSummary = centred(net(BL) + ball(84, 54, 5, '#7dd3fc') + ball(126, 38, 5, '#7dd3fc') + ball(108, 84, 5, '#7dd3fc'), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-jelly',
    version: 1,
    minutes: 45,
    summary: q('Thạch là một tấm lưới chuỗi dài giữ nước. Lưới gelatin là protein nên dứa tươi cắt đứt được; lưới agar là chuỗi đường nên không sao.', 'Jelly is a net of long chains holding water. Gelatin’s net is protein, so raw pineapple cuts it; agar’s is a sugar chain and is safe.'),
    terms: [q('gelatin', 'gelatin'), q('agar (bột rau câu)', 'agar'), q('enzyme', 'enzyme'), q('thuỷ phân', 'hydrolysis')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học Làm Bánh Út Thiện', verified: '2026-12-27', title: q('Gelatin là gì? Phân biệt gelatin với rau câu', 'What is gelatin, and how does it differ from agar? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=xI9XYxnuB2E' },
      { kind: 'video', lang: 'en', source: 'BioKatman', verified: '2026-12-27', title: q('Vì sao dứa tươi làm thạch không đông? (tiếng Anh)', 'Why does fresh pineapple stop Jell-O setting?'), url: 'https://www.youtube.com/watch?v=7-ZDHFkNLmE' }
    ],
    steps: {
      hook: {
        scenario: q('Lan làm hai khay thạch dứa tươi. Khay gelatin để tủ lạnh cả đêm vẫn lỏng như nước. Khay rau câu để ngoài bếp thì đông từ hồi nào.', 'Lan makes two trays of raw pineapple jelly. The gelatin one spends all night in the fridge and is still runny. The agar one set on the counter long ago.'),
        prompt: q('Vì sao gelatin gặp dứa tươi thì không đông?', 'Why will gelatin not set with raw pineapple?'),
        figure: { svg: figHook, alt: q('Một ly lỏng và một khối thạch.', 'A runny glass and a set jelly.') },
        options: [
          { text: q('Dứa làm nước bớt lạnh', 'Pineapple keeps it warm') },
          { text: q('Dứa chua quá', 'Pineapple is too sour') },
          { text: q('Dứa có chất cắt đứt gelatin', 'Pineapple cuts gelatin apart') }
        ],
        answer: 2,
        reveal: q('Gelatin là protein: những chuỗi dài đan thành lưới giữ nước. Dứa tươi có enzyme bromelain chuyên cắt protein. Chuỗi bị cắt vụn thì không đan lưới được, nên nước cứ chảy. Rau câu cũng là lưới, nhưng đan bằng chuỗi đường. Bromelain không cắt được loại chuỗi đó.', 'Gelatin is a protein: long chains that weave a net and hold water. Raw pineapple has bromelain, an enzyme that cuts protein. Chopped chains cannot weave, so the water runs. Agar is a net too, but woven of sugar chains, which bromelain cannot cut.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-jelly/set-lab',
        tasks: [
          { id: 'c12jl-t1', auto: true, text: q('Mở Đông hay không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will it set. Get 4 cases right on the first guess.') },
          { id: 'c12jl-t2', auto: true, text: q('Mở Nó là chất gì. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What is it made of. Get 4 cases right on the first guess.') },
          { id: 'c12jl-t3', auto: false, text: q('Tìm trong bếp hay tiệm tạp hoá một gói thạch hoặc kẹo dẻo. Đọc thành phần: có gelatin hay agar? Kể rồi đánh dấu.', 'Find a jelly or gummy packet at home or in a shop. Read the label: gelatin or agar? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Tấm lưới giữ nước', 'A net that holds water'), items: [
              { svg: figNet, alt: q('Các chuỗi dài đan vào nhau.', 'Long chains woven together.'), text: q('Khi nguội, các **chuỗi dài** xoắn vào nhau thành một **tấm lưới** khắp khay.', 'As it cools, **long chains** twist together into a **net** across the tray.') },
              { svg: figWater, alt: q('Nước nằm trong lưới.', 'Water sitting in the net.'), text: q('Nước **bám vào chuỗi** và kẹt trong mắt lưới. Khối thạch **gần như toàn nước** mà không chảy.', 'Water **clings to the chains** and is caught in the net. Jelly is **mostly water**, yet it does not run.') },
              { svg: figBone, alt: q('Một khúc xương.', 'A bone.'), text: q('Gelatin đến từ **collagen** trong **da và xương**. Nồi canh xương để lạnh **đông lại** cũng nhờ nó.', 'Gelatin comes from **collagen** in **skin and bone**. It is why cold bone broth **sets**.') }
          ] },
          { type: 'check', question: mc('c12jl-c1', 'predict',
            q('Nam luộc dứa thật sôi mấy phút, để nguội, rồi mới trộn vào gelatin. Sáng mai mở tủ lạnh, Nam thấy gì?', 'Nam boils pineapple hard for several minutes, cools it, then mixes it into gelatin. What is in the fridge next morning?'),
            [
              [q('Một ly nước lỏng', 'A runny liquid'), q('Enzyme bị luộc rồi có còn nguyên dáng không?', 'Does a boiled enzyme keep its shape?')],
              [q('Một khối thạch đông như thường', 'A jelly, set as usual'), q('Nóng làm enzyme mất dáng, nên nó hết cắt.', 'Heat ruins the enzyme’s shape, so it stops cutting.'), true],
              [q('Một cục đá cứng', 'A hard lump of ice'), q('Ngăn mát có lạnh dưới 0 °C không?', 'Is the fridge shelf below 0 °C?')],
              [q('Một cây dứa con mọc lên giữa khay, lá xanh um, đội luôn cả cái nắp và ló đầu ra chào Nam buổi sáng', 'A baby pineapple plant growing out of the tray, leafy and green, pushing up the lid to say good morning'), q('Miếng dứa đã luộc có mọc được không?', 'Can a boiled chunk sprout?')]
            ],
            q('Dứa hộp cũng đã qua nhiệt khi đóng hộp, nên làm thạch gelatin vẫn đông.', 'Canned pineapple was heated in canning too, so gelatin made with it still sets.'),
            { svg: figC1, alt: q('Nồi dứa đang sôi.', 'A pot of pineapple boiling.') }) },
          { type: 'chain', title: q('Hai loại chuỗi', 'Two kinds of chain'), items: [
              { svg: figCut, alt: q('Chiếc kéo cắt một chuỗi.', 'Scissors cutting a chain.'), text: q('**Bromelain** cắt **liên kết peptide**, thứ nối các amino acid trong gelatin.', '**Bromelain** cuts **peptide bonds**, the links between amino acids in gelatin.') },
              { svg: figAgar, alt: q('Chuỗi các vòng sáu cạnh.', 'A chain of six-sided rings.'), text: q('**Agar** là chuỗi **đường**, lấy từ **rong biển đỏ**. Không có liên kết peptide để mà cắt.', '**Agar** is a chain of **sugars** from **red seaweed**. There is no peptide bond to cut.') },
              { svg: figHeat, alt: q('Chuỗi dài bị hơ nóng.', 'A long chain being heated.'), text: q('**Nóng** làm các chuỗi **rời nhau**, thạch chảy ra. Để nguội, chúng **đan lại**.', '**Heat** makes the chains **let go**, and jelly melts. On cooling they **weave again**.') }
          ] },
          { type: 'check', question: mc('c12jl-c2', 'explain',
            q('Ngậm miếng thạch gelatin, nó tan dần. Ngậm miếng rau câu thì phải nhai. Vì sao?', 'Hold gelatin in your mouth and it melts away. Agar has to be chewed. Why?'),
            [
              [q('Rau câu có đường', 'Agar has sugar in it'), q('Gelatin làm bánh cũng có đường mà?', 'Are gelatin desserts not sweet too?')],
              [q('Nước bọt ghét rau câu', 'Saliva dislikes agar'), q('Nước bọt có biết ghét không?', 'Can saliva dislike things?')],
              [q('Hơi ấm của miệng đủ gỡ rối lưới gelatin, chưa đủ với lưới agar', 'The warmth of a mouth can untangle gelatin’s net but not agar’s'), q('Mỗi loại lưới chịu nóng một kiểu.', 'Each net stands heat in its own way.'), true],
              [q('Miếng rau câu gồng mình lên vì sợ bị nuốt, còn miếng gelatin thì tính tình dễ chịu nên chịu tan cho con vui', 'The agar tenses up for fear of being swallowed, while gelatin is easy-going and melts to please you'), q('Miếng thạch có biết sợ không?', 'Can a jelly be afraid?')]
            ],
            q('Thợ bánh chọn gelatin khi muốn tan trong miệng, chọn rau câu khi phải bày tiệc ngoài trời nóng.', 'Cooks pick gelatin for a melting feel, and agar for a party in the heat.'),
            { svg: figC2, alt: q('Miếng thạch trong miệng.', 'A piece of jelly in a mouth.') }) },
          { type: 'chain', title: q('Agar lạ ở chỗ nào', 'What is odd about agar'), items: [
              { svg: figTemps, alt: q('Hai nhiệt kế, một thấp một cao.', 'Two thermometers, one low, one high.'), text: q('Agar **đông** ở chừng **40 °C**, nhưng phải tới chừng **85 °C** mới **chảy** lại.', 'Agar **sets** at about **40 °C**, yet it takes about **85 °C** to **melt** it again.') },
              { svg: figDish, alt: q('Đĩa thạch có các chấm vi khuẩn.', 'A jelly dish with dots of bacteria.'), text: q('Phòng thí nghiệm **nuôi vi khuẩn** ở **37 °C** trên đĩa agar. Gelatin ở đó thì **chảy mất**.', 'Labs **grow bacteria** at **37 °C** on agar dishes. Gelatin would **melt away** there.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chỉ nói hai chất tạo thạch. Rau câu dẻo ngoài tiệm hay trộn thêm bột khác; nhiệt độ đông và chảy đổi theo loại và độ đặc.', 'We cover just two gelling agents. Shop powders are often blends; setting and melting points vary with type and strength.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lưới đan bằng chuỗi gì? Có gì cắt được chuỗi đó?', 'Ask: what chain is the net made of? Can anything here cut it?') },
        keyPoints: [
          { svg: figWater, alt: q('Thạch là lưới giữ nước.', 'Jelly is a net holding water.'), text: q('Rất ít chuỗi giữ được rất nhiều nước.', 'A few chains hold a lot of water.') },
          { svg: figCut, alt: q('Dứa tươi cắt protein.', 'Raw pineapple cuts protein.'), text: q('Gelatin là protein nên bị cắt vụn.', 'Gelatin is protein, so it is chopped.') },
          { svg: figAgar, alt: q('Agar là chuỗi đường.', 'Agar is a sugar chain.'), text: q('Bromelain không cắt được agar.', 'Bromelain cannot cut agar.') }
        ],
        links: [
          { lesson: 'c12-protein', note: q('Con đã biết protein là chuỗi amino acid, đun nóng thì mất dáng. Gelatin và enzyme trong dứa đều là protein.', 'You know proteins are amino acid chains that lose shape when heated. Gelatin and pineapple’s enzyme are both proteins.') },
          { lesson: 'c12-starch', note: q('Tinh bột cũng là chuỗi đường dài như agar, nhưng nối bằng gốc đường khác nên tính chất khác.', 'Starch is a long sugar chain like agar, but built of different sugars, so it behaves differently.') }
        ]
      },
      practice: {
        questions: [
          mc('c12jl-p1', 'find-error',
            q('Bạn nói: “Gelatin với bột rau câu là một thứ, bà ăn chay dùng loại nào cũng được.” Nhầm ở đâu?', 'A friend says, “Gelatin and agar are the same, so a vegetarian grandma can have either.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Hai gói bột ấy làm từ đâu?', 'What were those two powders made from?')],
              [q('Phải nói là bà không được ăn đường', 'It should say grandma cannot have sugar'), q('Người ăn chay có kiêng đường không?', 'Do vegetarians avoid sugar?')],
              [q('Phải nói là cả hai đều được đào từ mỏ thạch dưới lòng đất, nên muốn ăn phải xin phép người thợ mỏ trước', 'It should say both are dug from jelly mines deep underground, so you must first ask the miners for leave'), q('Có mỏ thạch nào dưới đất không?', 'Are there any jelly mines?')],
              [q('Gelatin lấy từ da, xương động vật; rau câu lấy từ rong biển', 'Gelatin is taken from animal skin and bone; agar from seaweed'), q('Nhìn giống nhau mà gốc gác khác hẳn.', 'They look alike but have very different origins.'), true]
            ],
            q('Đọc bao bì: “gelatin” thì từ động vật, “agar” thì từ rong biển. Có gói rau câu trộn thêm chất khác.', 'Read the pack: “gelatin” is from animals, “agar” from seaweed. Some agar packs are blends.'),
            { svg: figP1, alt: q('Hai gói bột khác nhau.', 'Two different packets of powder.') }),
          mc('c12jl-p2', 'what-if',
            q('Khay thạch gelatin đã đông cứng. Nam mới bày dứa tươi lên mặt rồi cất tủ lạnh tới hôm sau. Chuyện gì dễ xảy ra?', 'A tray of gelatin is firmly set. Nam lays raw pineapple on top and chills it until next day. What is likely?'),
            [
              [q('Thạch cứng gấp đôi', 'It gets twice as firm'), q('Enzyme nối thêm hay cắt bớt?', 'Does the enzyme join or cut?')],
              [q('Không có gì đổi', 'Nothing changes'), q('Đã đông rồi thì có hết là protein không?', 'Once set, is it no longer protein?')],
              [q('Chỗ chạm dứa nhũn ra rồi rỉ nước', 'The spots touching pineapple go mushy and weep'), q('Lạnh thì enzyme cắt chậm, chứ không nghỉ.', 'Cold slows the cutting but does not stop it.'), true],
              [q('Dứa và thạch kết bạn, nắm tay nhau đi ra khỏi tủ lạnh lúc nửa đêm để tìm thêm vài trái dâu cho vui', 'Pineapple and jelly make friends and stroll out of the fridge at midnight to look for a few strawberries'), q('Đồ ăn có tự đi được không?', 'Can food walk?')]
            ],
            q('Muốn bày dứa tươi lên thạch gelatin thì bày ngay trước lúc ăn.', 'To top gelatin with raw pineapple, add it right before eating.'),
            { svg: figP2, alt: q('Miếng dứa trên khối thạch.', 'A pineapple ring on a jelly.') }),
          mc('c12jl-p3', 'explain',
            q('Thạch gelatin chảy vì trời nóng, cất tủ lạnh thì đông lại. Thạch hỏng vì dứa thì cất mấy ngày vẫn lỏng. Vì sao khác nhau?', 'Gelatin melted by a hot day sets again in the fridge. Gelatin spoiled by pineapple stays runny for days. Why the difference?'),
            [
              [q('Dứa có nhiều nước', 'Pineapple is watery'), q('Dưa hấu nhiều nước hơn, sao thạch vẫn đông?', 'Watermelon is wetter, so why does that set?')],
              [q('Nóng chỉ làm chuỗi rời nhau; enzyme làm chuỗi đứt vụn', 'Heat just parts the chains; the enzyme chops them up'), q('Chuỗi vụn quá ngắn, không đan lưới lại được.', 'The bits are too short to weave a net again.'), true],
              [q('Tủ lạnh bị hỏng', 'The fridge is broken'), q('Khay kia cùng tủ sao đông được?', 'Then how did the other tray set?')],
              [q('Dứa chua quá', 'Pineapple is too sour'), q('Chanh cũng chua, thạch chanh có đông không?', 'Lemon is sour; does lemon jelly set?')]
            ],
            q('Một bên là đổi cách sắp xếp, làm lại được. Một bên là phản ứng thuỷ phân, liên kết đã đứt.', 'One is a change of arrangement and can be undone. The other is hydrolysis: bonds are broken.'),
            { svg: figP3, alt: q('Hai ly thạch lỏng.', 'Two glasses of runny jelly.') }),
          {
            id: 'c12jl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cứ 100 g thạch cần 2,5 g gelatin. Nam muốn làm 640 g thạch cho cả lớp. Cần bao nhiêu gam gelatin?', 'Every 100 g of jelly needs 2.5 g of gelatin. Nam wants to make 640 g for the class. How many grams of gelatin are needed?'),
            figure: { svg: figP4, alt: q('Bột trên cái cân.', 'Powder on a scale.') },
            answer: 16, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 256, feedback: q('Con chia cho 2,5 rồi. Bột có nặng gần nửa khay thạch không?', 'You divided by 2.5. Would the powder weigh nearly half the tray?') },
              { value: 1600, feedback: q('Con mới nhân, còn quên chia cho 100.', 'You multiplied but forgot to divide by 100.') }
            ],
            wrongFeedback: q('640 g gấp mấy lần 100 g?', 'How many times 100 g is 640 g?'),
            hint: q('6,4 lần, rồi nhân với 2,5 g.', '6.4 times, then multiply by 2.5 g.'),
            explain: q('Chỉ vài phần trăm là chuỗi, còn lại gần như toàn nước và đường. Vậy mà cả khối đứng yên.', 'Just a few percent is chains; the rest is mostly water and sugar. Yet the whole block stands still.')
          },
          {
            id: 'c12jl-p5', type: 'order', kind: 'predict',
            prompt: q('Gelatin từ bột thành thạch: xếp thứ tự.', 'Gelatin from powder to jelly: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ngâm bột khô vào nước lạnh cho nở mềm', 'Soak the dry powder in cold water until it swells') },
              { text: q('Hâm ấm và khuấy cho tan hết', 'Warm and stir until it all dissolves') },
              { text: q('Để nguội, các chuỗi bắt đầu xoắn vào nhau', 'Cool it, and the chains start to twist together') },
              { text: q('Lưới kín khắp khay, nghiêng khay không chảy', 'The net fills the tray, and tipping it spills nothing') }
            ],
            wrongFeedback: q('Bột phải nở rồi mới tan đều.', 'The powder must swell before it dissolves evenly.'),
            hint: q('Ngâm, hâm, nguội, đông.', 'Soak, warm, cool, set.'),
            explain: q('Đổ thẳng bột vào nước nóng thì ngoài tan, trong khô: vón cục.', 'Tip dry powder into hot water and the outside melts round a dry core: lumps.')
          },
          mc('c12jl-p6', 'compute',
            q('Một chuỗi gelatin dài 960 gốc amino acid. Enzyme cắt 7 chỗ, thành các đoạn dài bằng nhau. Mỗi đoạn có bao nhiêu gốc?', 'A gelatin chain is 960 amino acid units long. An enzyme cuts it in 7 places into equal pieces. How many units are in each piece?'),
            [
              [q('120 gốc', '120 units'), q('7 vết cắt cho ra 8 đoạn.', '7 cuts give 8 pieces.'), true],
              [q('137 gốc', '137 units'), q('Cắt sợi dây một nhát thì được mấy đoạn?', 'One cut in a string gives how many pieces?')],
              [q('953 gốc', '953 units'), q('Mỗi vết cắt có làm mất một gốc không?', 'Does each cut remove one unit?')],
              [q('6 720 gốc', '6,720 units'), q('Đoạn cắt ra có dài hơn chuỗi ban đầu không?', 'Can a piece be longer than the chain?')]
            ],
            q('Mỗi vết cắt cần một phân tử nước chen vào. Vì vậy người ta gọi là thuỷ phân.', 'Each cut needs one water molecule to step in. That is why it is called hydrolysis.'),
            { svg: figP6, alt: q('Một chuỗi hạt.', 'A chain of beads.') })
        ]
      },
      apply: {
        intro: q('Viên thạch và em nhỏ, tấm lưới rách, và món cho tiệc lớp.', 'A jelly cup and a small child, a torn net, and a class party dessert.'),
        questions: [
          mc('c12jl-a1', 'real-world',
            q('Em của Lan ba tuổi, thấy anh chị hút viên thạch nhỏ trong cốc nhựa nên đòi hút theo. Con làm gì?', 'Lan’s little sibling is three and wants to suck a jelly cup like the older children. What do you do?'),
            [
              [q('Không cho em hút; nhờ người lớn cắt nhỏ, em ngồi ăn và có người trông', 'Do not allow it; ask an adult to cut it up, and have someone watch while the child sits and eats'), q('Viên thạch trơn, có thể bít kín cổ họng em bé.', 'A slippery cup jelly can seal a small throat.'), true],
              [q('Cho em hút thật nhanh', 'Let the child suck it fast'), q('Hút mạnh thì viên thạch chạy vào đâu?', 'Where does a hard suck send it?')],
              [q('Cho em vừa hút vừa chạy quanh sân, vì chạy nhiều thì cổ họng rộng ra và viên thạch sẽ trôi xuống dễ hơn', 'Let the child suck it while running round the yard, since running widens the throat and helps it slide down'), q('Vừa chạy vừa ăn thì dễ sặc hơn hay ít hơn?', 'Does running make choking more or less likely?')],
              [q('Đưa em nguyên cốc rồi đi chơi', 'Hand over the cup and go play'), q('Nếu em nghẹn thì ai thấy?', 'Who would notice if the child choked?')]
            ],
            q('Nghẹn mà không ho, không khóc, không thở được: la lớn gọi người lớn sơ cứu ngay và gọi 115.', 'Choking with no cough, cry or breath: shout for an adult to give first aid at once and call 115.'),
            { svg: figA1, alt: q('Một cốc thạch nhỏ.', 'A small jelly cup.') }),
          mc('c12jl-a2', 'connect',
            q('Tấm lưới bóng chuyền bị cắt đứt nhiều sợi. Sợi vẫn còn đó, mà lưới không cản được bóng nữa. Giống điều gì trong bài?', 'A volleyball net has many strings cut. The string is still there, yet it cannot stop a ball. What in the lesson is this like?'),
            [
              [q('Rau câu đông trên bếp', 'Agar setting on the counter'), q('Lúc đó lưới đang hình thành hay đang hỏng?', 'Is a net forming or failing then?')],
              [q('Collagen nấu ra nước', 'Collagen cooked into broth'), q('Bài đang hỏi về lưới đã đan xong mà?', 'Is the question not about a finished net?')],
              [q('Bột nở trong nước lạnh', 'Powder swelling in cold water'), q('Lúc bột nở, có sợi nào bị đứt không?', 'Is any strand cut while it swells?')],
              [q('Gelatin vẫn đủ số amino acid mà không giữ nổi nước', 'Gelatin with all its amino acids but unable to hold water'), q('Không mất chất nào, chỉ mất độ dài.', 'No matter is lost, just length.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: lưới bóng để nước mưa chảy qua, còn lưới gelatin giữ được nước vì nước bám vào chuỗi.', 'The picture breaks at one point: rain runs through a ball net, while a gelatin net holds water because water clings to its chains.'),
            { svg: figA2, alt: q('Tấm lưới bị đứt ở giữa.', 'A net with its middle cut.') }),
          {
            id: 'c12jl-a3', type: 'open', kind: 'explain',
            prompt: q('Lớp con định làm thạch gelatin dứa tươi cho tiệc cuối năm, có bạn ăn chay. Con góp ý sao?', 'Your class plans gelatin with raw pineapple for a year-end party, and one classmate is vegetarian. What do you suggest?'),
            figure: { svg: figA3, alt: q('Khối thạch và khoanh dứa.', 'A jelly and a pineapple ring.') },
            points: [
              q('Đổi sang bột rau câu: đông được với dứa, và bạn ăn chay ăn được.', 'Switch to agar: it sets with pineapple and suits the vegetarian.'),
              q('Lí do: dứa tươi cắt protein của gelatin, còn agar thì không bị cắt.', 'Why: raw pineapple cuts gelatin’s protein, while agar is not cut.'),
              q('An toàn: người lớn nấu nước sôi; hỏi trước ai dị ứng.', 'Safety: an adult handles boiling water; ask about allergies first.')
            ],
            model: q('Con đề nghị dùng bột rau câu thay gelatin. Rau câu từ rong biển nên bạn ăn chay ăn được, và dứa tươi không cắt được nó. Nếu lớp vẫn muốn gelatin thì dùng dứa hộp, làm riêng cho bạn một phần rau câu. Con nhờ cô nấu phần nước sôi và hỏi ai dị ứng.', 'I suggest agar in place of gelatin. Agar is from seaweed, so our classmate can eat it, and raw pineapple cannot cut it. If the class still wants gelatin, use canned pineapple and make an agar portion too. I ask the teacher to handle the boiling water and check for allergies.'),
            explain: q('Làm thử một ly nhỏ trước ngày tiệc là cách chắc ăn nhất.', 'A small trial cup before the party is the surest check.')
          }
        ],
        mission: q('Nhờ người lớn pha một ít gelatin với nước ấm, chia hai ly. Một ly thêm dứa tươi, một ly thêm dứa hộp. Cất tủ lạnh qua đêm. Đoán trước: ly nào nghiêng mà không chảy?', 'Ask an adult to dissolve some gelatin in warm water and share it between two glasses. Add raw pineapple to one, canned to the other. Chill overnight. Guess first: which one can you tip without a spill?')
      },
      review: {
        cards: [
          { id: 'c12jl-r1', front: q('Vì sao thạch không chảy?', 'Why does jelly not run?'), back: q('Lưới chuỗi dài giữ nước lại.', 'A net of long chains holds the water.') },
          { id: 'c12jl-r2', front: q('Dứa tươi làm gì gelatin?', 'What does raw pineapple do to gelatin?'), back: q('Enzyme cắt vụn chuỗi protein.', 'Its enzyme chops the protein chains.') },
          { id: 'c12jl-r3', front: q('Vì sao agar không sợ dứa?', 'Why is agar safe from pineapple?'), back: q('Agar là chuỗi đường, không phải protein.', 'It is a sugar chain, not a protein.') },
          { id: 'c12jl-r4', front: q('Làm sao dùng dứa với gelatin?', 'How can you use pineapple with gelatin?'), back: q('Nấu chín dứa hoặc dùng dứa hộp.', 'Cook the pineapple or use canned.') },
          { id: 'c12jl-r5', front: q('Em nhỏ ăn thạch thế nào cho an toàn?', 'How can a small child eat jelly safely?'), back: q('Cắt nhỏ, ngồi ăn, có người trông.', 'Cut small, sitting down, with someone watching.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
