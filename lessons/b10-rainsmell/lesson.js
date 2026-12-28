/* Lesson: b10-rainsmell — Mùi đất sau mưa: xạ khuẩn, geosmin, bào tử, kháng sinh (Sinh học 10, vi sinh vật, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b10-rainsmell/rain-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', SO = '#a16207', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function drop(x, y, k) { return '<path d="M' + x + ',' + (y - 2 * k) + ' Q' + (x + 1.6 * k) + ',' + y + ' ' + x + ',' + (y + k) + ' Q' + (x - 1.6 * k) + ',' + y + ' ' + x + ',' + (y - 2 * k) + ' Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(drop(72, 34, 9) + drop(104, 26, 9) + drop(136, 36, 9) + rect(56, 92, 104, 16, SO) + path('M84,84 Q76,74 84,66 Q92,58 84,50 M124,84 Q116,74 124,66 Q132,58 124,50', OR, 4) + sep(176) + ques(288, 84), 126);

  /* learning part 1 */
  var figStrep = centred(rect(56, 26, 100, 78, SO, 4) + path('M70,90 Q84,70 78,50 M78,66 Q100,64 106,42 M78,78 Q110,84 138,60 M112,80 Q124,90 140,92', '#ffffff', 4), 94);
  var figGeo = centred(path('M66,102 Q66,74 90,70 M90,70 Q112,66 112,44', GN, 5) + ball(112, 34, 6, '#ffffff') + ball(124, 24, 6, '#ffffff') + path('M134,56 Q126,66 134,76 Q142,86 134,96', OR, 4), 98);
  var figNose = centred(path('M84,24 Q86,56 62,80 Q60,96 82,94 H104', INK, 5) + ball(136, 56, 3, OR) + ball(130, 86, 3, OR) + path('M128,70 H112 M118,64 L111,70 L118,76', OR, 4), 100);

  /* learning part 2 */
  var figDrop = centred(rect(56, 74, 100, 32, SO, 3) + drop(104, 46, 16) + ball(92, 82, 5, '#ffffff') + ball(114, 84, 5, '#ffffff'), 94);
  var figFizz = centred(rect(56, 88, 100, 18, SO, 3) + '<path d="M70,88 Q104,40 138,88 Z" fill="#7dd3fc" stroke="' + INK + '" stroke-width="2.5"/>' + ball(94, 78, 4, '#ffffff') + ball(114, 76, 4, '#ffffff') + ball(84, 42, 3, OR) + ball(104, 30, 3, OR) + ball(124, 42, 3, OR), 94);
  var figWind = centred(path('M56,40 H132 M124,32 L133,40 L124,48 M56,70 H148 M140,62 L149,70 L140,78', '#38bdf8', 4) + ball(76, 54, 3, OR) + ball(104, 56, 3, OR) + ball(92, 88, 3, OR) + ball(124, 90, 3, OR), 98);

  /* learning part 3 */
  var figSpring = centred(rect(82, 58, 48, 18, '#c4b5fd', 9) + ball(136, 66, 9, '#c4b5fd') + path('M94,77 L90,90 M108,77 L106,90 M122,77 L122,90 M82,66 Q64,72 74,92', INK, 3) + ball(94, 50, 4, '#ffffff') + ball(110, 48, 4, '#ffffff'), 92);
  var figDrug = centred(rect(68, 42, 46, 62, '#ffffff', 6) + rect(74, 26, 34, 16, BL, 3) + rect(76, 60, 30, 22, '#86efac', 2) + rect(124, 88, 32, 14, OR, 7), 88);

  /* questions */
  var figC1 = card(rect(60, 50, 88, 52, '#e2e8f0', 4) + rect(74, 68, 60, 20, SO) + path('M80,40 Q74,32 80,24 M104,40 Q98,32 104,24 M128,40 Q122,32 128,24', RD, 4) + sep(166) + ques(283, 84), 126);
  var figC2 = card(drop(80, 50, 8) + drop(130, 56, 18) + rect(56, 92, 100, 14, SO) + sep(172) + ques(286, 84), 126);
  var figP1 = card(drop(104, 72, 26) + sep(166) + ques(283, 84), 126);
  var figP2 = card(path('M66,102 Q66,74 90,70 M90,70 Q112,66 112,44', GN, 5) + ball(112, 34, 6, '#ffffff') + ball(124, 24, 6, '#ffffff') + path('M130,60 L150,84 M150,60 L130,84', RD, 5) + sep(168) + ques(284, 84), 126);
  var figP3 = card(path('M60,46 H112 Q126,46 126,62', INK, 9) + path('M84,46 V30 M72,28 H96', INK, 6) + drop(126, 88, 7) + sep(166) + ques(283, 84), 126);
  var figP4 = card(rect(56, 50, 96, 48, '#7dd3fc', 4) + ball(104, 74, 3, OR) + sep(168) + ques(284, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(70, 54, 60, 22, '#c4b5fd', 11) + ball(84, 44, 5, '#ffffff') + ball(100, 42, 5, '#ffffff') + ball(116, 44, 5, '#ffffff') + path('M84,77 V90 M100,77 V90 M116,77 V90', INK, 3) + sep(166) + ques(283, 84), 126);
  var figA1 = card(rect(56, 84, 100, 22, SO) + path('M104,78 V40', '#92400e', 6) + rect(92, 24, 24, 18, GY, 3) + ball(138, 60, 8, SK) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M76,40 L84,104 H124 L132,40', INK, 4) + rect(82, 62, 44, 38, '#b45309', 3) + ball(96, 74, 4, '#ffffff') + ball(112, 82, 4, '#ffffff') + ball(94, 48, 3, OR) + ball(114, 44, 3, OR) + sep(166) + ques(283, 84), 126);
  var figA3 = card(rect(70, 54, 32, 50, '#fecaca', 5) + rect(78, 40, 16, 14, INK, 2) + rect(116, 92, 42, 14, SO) + path('M137,90 V70', GN, 4) + sep(174) + ques(287, 84), 126);
  var figSummary = centred(rect(56, 88, 100, 18, SO, 3) + drop(104, 60, 14) + ball(76, 50, 3, OR) + ball(132, 50, 3, OR) + ball(68, 72, 3, OR) + ball(140, 72, 3, OR), 94);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b10-rainsmell',
    version: 1,
    minutes: 45,
    summary: q('Xạ khuẩn trong đất làm ra geosmin. Giọt mưa nhốt không khí trong đất khô, bọt nổ hất hạt li ti mang chất thơm lên, rồi gió đưa tới mũi.', 'Soil Streptomyces make geosmin. Raindrops trap air in dry soil; bubbles burst and toss scented mist up, and wind takes it to your nose.'),
    terms: [q('xạ khuẩn', 'Streptomyces'), q('geosmin', 'geosmin'), q('bào tử', 'spore'), q('kháng sinh', 'antibiotic')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ơ hay thế nhỉ', verified: '2026-12-27', title: q('Vì sao sau cơn mưa có mùi đất thơm?', 'Why is there an earthy smell after rain? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=cVAxnD8FDsc' },
      { kind: 'video', lang: 'en', source: 'Brain Autocomplete', verified: '2026-12-27', title: q('Vì sao mưa có mùi? (tiếng Anh)', 'Why Does Rain Smell?'), url: 'https://www.youtube.com/watch?v=Pqt9pLSfhZc' }
    ],
    steps: {
      hook: {
        scenario: q('Nắng gắt hai tuần liền. Chiều nay mấy giọt mưa đầu tiên rơi xuống sân, và một mùi thơm ngai ngái bốc lên, ai cũng hít một hơi.', 'Two weeks of hot sun. This afternoon the first raindrops hit the yard, and a fresh earthy smell rises. Everybody takes a deep breath.'),
        prompt: q('Mùi ấy ở đâu ra?', 'Where does that smell come from?'),
        figure: { svg: figHook, alt: q('Mưa rơi xuống đất, mùi bay lên.', 'Rain falling on soil, a smell rising.') },
        options: [
          { text: q('Mưa mang mùi từ mây xuống', 'Rain brings it from the clouds') },
          { text: q('Đá nóng gặp nước lạnh', 'Hot stones meet cold water') },
          { text: q('Vi khuẩn trong đất làm ra', 'Bacteria in the soil make it') }
        ],
        answer: 2,
        reveal: q('Trong đất có xạ khuẩn, những vi khuẩn mọc thành sợi. Chúng làm ra geosmin, nghĩa là mùi của đất. Khi đất khô, chất này dồn lại. Giọt mưa rơi xuống nhốt không khí, bọt khí nổi lên và nổ, hất hạt li ti mang geosmin vào không khí. Mũi người lại cực nhạy với chất này.', 'Soil holds Streptomyces, bacteria that grow in threads. They make geosmin, which means earth smell. It builds up while soil is dry. A raindrop traps air; bubbles rise and burst, tossing up mist with geosmin in it. And human noses are extremely sensitive to it.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b10-rainsmell/rain-lab',
        tasks: [
          { id: 'b10ra-t1', auto: true, text: q('Mở Mùi này của ai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Who makes this smell. Get 4 cases right on the first guess.') },
          { id: 'b10ra-t2', auto: true, text: q('Mở Có mùi đất không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will it smell of earth. Get 4 cases right on the first guess.') },
          { id: 'b10ra-t3', auto: false, text: q('Lần tới có mưa, hay khi tưới cây, đứng ngửi rồi ghi lại: đất khô hay ướt, mùi rõ hay nhạt? Kể rồi đánh dấu.', 'Next time it rains, or when watering plants, stop and smell, then note: dry or wet soil, strong or faint? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ai làm ra mùi', 'Who makes the smell'), items: [
              { svg: figStrep, alt: q('Sợi trắng mọc trong đất.', 'White threads growing in soil.'), text: q('**Xạ khuẩn** là **vi khuẩn** nhưng mọc thành **sợi** như nấm, sống khắp nơi trong đất.', '**Streptomyces** are **bacteria**, yet they grow in **threads** like fungi, everywhere in soil.') },
              { svg: figGeo, alt: q('Sợi mang bào tử, mùi bay ra.', 'A thread with spores giving off scent.'), text: q('Khi thiếu thức ăn, chúng làm **bào tử** và nhả **geosmin**, chất có **mùi đất**.', 'When food runs short they make **spores** and give off **geosmin**, the **earthy scent**.') },
              { svg: figNose, alt: q('Vài hạt bay vào mũi.', 'A few bits entering a nose.'), text: q('Mũi người **cực nhạy** với geosmin: chỉ **vài phần nghìn tỉ** đã nhận ra.', 'Human noses are **extremely sensitive** to geosmin: **a few parts per trillion** are enough.') }
          ] },
          { type: 'check', question: mc('b10ra-c1', 'predict',
            q('Nam nung một khay đất vườn trong lò thật nóng rồi để nguội, sau đó nhỏ nước lên. Mùi đất sẽ thế nào?', 'Nam bakes a tray of garden soil in a very hot oven, lets it cool, then drips water on it. What of the earthy smell?'),
            [
              [q('Thơm hơn vì đất khô hơn', 'Stronger, as it is drier'), q('Chất thơm có chịu nổi lò nóng không?', 'Can the scent survive a hot oven?')],
              [q('Gần như mất, vì chất thơm bay hết, vi khuẩn cũng chết', 'Almost gone, as the scent flew off and the bacteria died'), q('Muốn có lại phải để vi khuẩn sống trở lại trong đất.', 'To get it back, bacteria must live there again.'), true],
              [q('Y như cũ', 'Just the same'), q('Nước có tự mang mùi tới không?', 'Does water bring the smell?')],
              [q('Khay đất nhớ mùi bánh mì nướng trong lò nên từ nay hễ mưa xuống là cả vườn thơm phức mùi bơ sữa', 'The soil remembers the bread once baked in there, so from now on every rain makes the garden smell of butter'), q('Đất có trí nhớ không?', 'Does soil have a memory?')]
            ],
            q('Đây cũng là cách nhà khoa học kiểm tra: bỏ sinh vật đi mà mùi mất theo thì mùi là của sinh vật.', 'Scientists test this way too: remove the living things, and if the smell goes, it was theirs.'),
            { svg: figC1, alt: q('Khay đất trong lò nóng.', 'A tray of soil in a hot oven.') }) },
          { type: 'chain', title: q('Mưa đưa mùi lên', 'Rain lifts the scent'), items: [
              { svg: figDrop, alt: q('Giọt nước đè lên đất, có bọt ở dưới.', 'A drop on soil with bubbles beneath.'), text: q('Đất khô có **nhiều lỗ nhỏ** chứa không khí. Giọt mưa rơi xuống **nhốt không khí** ấy lại.', 'Dry soil has **many tiny gaps** full of air. A falling drop **traps that air**.') },
              { svg: figFizz, alt: q('Bọt nổ, bắn hạt nhỏ lên.', 'Bubbles bursting and throwing specks up.'), text: q('Bọt khí **nổi lên và nổ** như nước có ga, **bắn hạt li ti** mang geosmin.', 'Bubbles **rise and burst** like a fizzy drink, **throwing up fine mist** with geosmin.') },
              { svg: figWind, alt: q('Gió đưa các hạt đi.', 'Wind carrying the specks.'), text: q('**Gió** đưa hạt li ti đi xa. Vì vậy có lúc con **ngửi thấy mưa trước** khi mưa tới.', '**Wind** carries the mist far. So at times you **smell rain before** it reaches you.') }
          ] },
          { type: 'check', question: mc('b10ra-c2', 'explain',
            q('Mưa lâm râm thường làm dậy mùi đất hơn mưa như trút. Vì sao?', 'A drizzle often stirs up more earthy smell than a downpour. Why?'),
            [
              [q('Mưa to làm lạnh mũi', 'Heavy rain chills the nose'), q('Đứng trong nhà mũi có lạnh không?', 'Is your nose cold indoors?')],
              [q('Mưa to không chạm đất', 'Heavy rain misses the ground'), q('Vậy nước ngập sân từ đâu ra?', 'Then what floods the yard?')],
              [q('Giọt chậm kịp giữ không khí bên dưới; giọt quá mạnh thì không', 'A slow drop has time to trap air beneath; a violent one does not'), q('Ít không khí bị giữ thì ít chất thơm bắn lên.', 'Less trapped air, less scent thrown up.'), true],
              [q('Mưa lâm râm rảnh rỗi nên có thì giờ đi hỏi thăm từng hạt đất một, còn mưa lớn thì lúc nào cũng vội về', 'A drizzle has time to stop and chat with every grain of soil, while a downpour is always rushing home'), q('Mưa có biết vội không?', 'Can rain be in a hurry?')]
            ],
            q('Nhà nghiên cứu quay phim tốc độ cao cũng thấy vậy: giọt rơi vừa phải trên đất xốp cho nhiều hạt bay lên nhất.', 'High-speed films agree: drops of moderate speed on porous soil send up the most mist.'),
            { svg: figC2, alt: q('Giọt nhỏ và giọt to trên đất.', 'A small and a large drop over soil.') }) },
          { type: 'chain', title: q('Mùi ấy để làm gì', 'What the scent is for'), items: [
              { svg: figSpring, alt: q('Con bọ đuôi bật mang bào tử.', 'A springtail carrying spores.'), text: q('**Bọ đuôi bật** theo mùi tìm tới ăn, rồi **mang bào tử** đi chỗ khác.', '**Springtails** follow the scent to feed, then **carry the spores** elsewhere.') },
              { svg: figDrug, alt: q('Lọ thuốc và viên thuốc.', 'A medicine bottle and a pill.'), text: q('Xạ khuẩn còn cho ta nhiều **kháng sinh**, như **streptomycin** chữa bệnh **lao**.', 'Streptomyces also give us many **antibiotics**, such as **streptomycin** against **tuberculosis**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài chỉ nói về geosmin. Mùi thật còn có dầu cây và chất khác. Các nguồn cũng đưa ra ngưỡng ngửi khác nhau.', 'We speak of geosmin alone. The real smell also has plant oils and more, and sources disagree on how little a nose can detect.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: ai làm ra chất thơm? Cái gì đưa nó lên không khí?', 'Ask: who makes the scent? What lifts it into the air?') },
        keyPoints: [
          { svg: figGeo, alt: q('Xạ khuẩn làm geosmin.', 'Streptomyces make geosmin.'), text: q('Mùi đất là mùi của vi khuẩn.', 'The smell of earth is made by bacteria.') },
          { svg: figFizz, alt: q('Bọt nổ hất mùi lên.', 'Bursting bubbles lift it.'), text: q('Đất khô, xốp cho nhiều bọt nhất.', 'Dry, porous soil gives the most bubbles.') },
          { svg: figSpring, alt: q('Mùi để mời bọ.', 'A scent that invites.'), text: q('Con vật nhỏ tới ăn, mang bào tử đi.', 'Small animals feed and spread spores.') }
        ],
        links: [
          { lesson: 'b10-microbes', note: q('Con đã biết vi sinh vật có ở khắp nơi và sinh sôi nhanh. Mùi đất là cách dễ nhất để nhận ra chúng.', 'You know microbes are everywhere and multiply fast. The smell of earth is the easiest way to notice them.') },
          { lesson: 'b10-prokaryote', note: q('Xạ khuẩn mọc thành sợi nhưng không có nhân, nên nó là vi khuẩn, không phải nấm.', 'Streptomyces grow in threads but have no nucleus, so they are bacteria, not fungi.') }
        ]
      },
      practice: {
        questions: [
          mc('b10ra-p1', 'find-error',
            q('Bạn nói: “Mùi sau cơn mưa là mùi của nước mưa.” Nhầm ở đâu?', 'A friend says, “The smell after rain is the smell of rainwater.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Hứng nước mưa vào ly sạch rồi ngửi xem?', 'What if you smell rain in a clean glass?')],
              [q('Phải nói là mùi của mây', 'It should say the smell of clouds'), q('Mây làm bằng gì?', 'What are clouds made of?')],
              [q('Phải nói là mùi dầu gội của các cô tiên trên trời, mỗi lần gội đầu xong thì xả nước xuống cho cả làng', 'It should say the shampoo of sky fairies, who rinse their hair and let the water fall on the whole village'), q('Có ai gặp cô tiên nào chưa?', 'Has anyone met one?')],
              [q('Nước sạch không mùi; chất thơm đã nằm sẵn trong đất', 'Clean water has no smell; the scent was in the soil already'), q('Mưa chỉ là người đưa thư.', 'Rain is just the messenger.'), true]
            ],
            q('Người ta đặt tên riêng cho mùi này là petrichor. Dầu do cây tiết ra lúc khô hạn cũng góp phần.', 'This smell has its own name, petrichor. Oils that plants give off in dry spells also play a part.'),
            { svg: figP1, alt: q('Một giọt nước.', 'A drop of water.') }),
          mc('b10ra-p2', 'what-if',
            q('Trong phòng thí nghiệm có dòng xạ khuẩn bị hỏng gene làm geosmin. Điều gì dễ xảy ra với nó ngoài đất?', 'A lab has a strain of Streptomyces with a broken geosmin gene. What is likely to happen to it out in the soil?'),
            [
              [q('Nó chết ngay', 'It dies at once'), q('Chất thơm có phải thức ăn của nó không?', 'Is the scent its food?')],
              [q('Nó lớn thành cây', 'It grows into a plant'), q('Hỏng một gene có đổi được loài không?', 'Can one broken gene change its kind?')],
              [q('Vẫn sống, nhưng ít con vật nhỏ tìm tới giúp phát tán', 'It lives, but fewer small animals come and help it spread'), q('Mất lời mời thì vắng khách.', 'No invitation, fewer guests.'), true],
              [q('Nó buồn vì không còn thơm nên mua nước hoa về xịt, làm cả khu vườn thơm nức mũi suốt mùa mưa năm đó', 'Sad to have lost its scent, it buys perfume and sprays itself, so that the garden smells lovely all rainy season'), q('Vi khuẩn có đi mua đồ không?', 'Do bacteria go shopping?')]
            ],
            q('So hai dòng chỉ khác nhau một gene là cách rất hay để biết gene ấy dùng làm gì.', 'Comparing two strains that differ in one gene is a fine way to learn what that gene is for.'),
            { svg: figP2, alt: q('Sợi xạ khuẩn, mùi bị gạch bỏ.', 'A Streptomyces thread with its scent crossed out.') }),
          mc('b10ra-p3', 'explain',
            q('Mùa nóng, nước máy đạt chuẩn mà thỉnh thoảng có mùi bùn nhẹ. Vì sao?', 'In hot months tap water that passes its tests sometimes smells faintly of mud. Why?'),
            [
              [q('Có người đổ bùn vào ống', 'Someone poured mud into the pipe'), q('Nước vẫn trong thì bùn ở đâu?', 'If the water is clear, where is the mud?')],
              [q('Vi khuẩn trong hồ chứa nhả geosmin, và mũi người nhận ra lượng cực nhỏ', 'Bacteria in the reservoir give off geosmin, and noses notice the tiniest amount'), q('Trời ấm thì chúng sinh sôi nhanh.', 'They multiply fast in warm weather.'), true],
              [q('Ống nước bị nắng nướng', 'The sun baked the pipes'), q('Ống chôn dưới đất có bị nắng chiếu không?', 'Does sun reach buried pipes?')],
              [q('Mùi từ tay con', 'It comes from your hands'), q('Rót vào ly mà vẫn có mùi thì sao?', 'What if it smells in a glass too?')]
            ],
            q('Bản thân geosmin không độc. Nhưng nước đục, có màu hay mùi lạ khác thì đừng uống, hãy báo người lớn và nhà máy nước.', 'Geosmin itself is harmless. But if water is cloudy, coloured or smells odd in another way, do not drink it; tell an adult and the supplier.'),
            { svg: figP3, alt: q('Vòi nước nhỏ giọt.', 'A dripping tap.') }),
          {
            id: 'b10ra-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử mũi người nhận ra geosmin khi mỗi lít nước có 6 ng. Hồ bơi chứa 400 m³ nước. Cần ít nhất bao nhiêu miligam geosmin để cả hồ có mùi đất?', 'Suppose a nose can notice geosmin at 6 ng in each litre of water. A swimming pool holds 400 m³. How many milligrams at least make the whole pool smell of earth?'),
            figure: { svg: figP4, alt: q('Hồ nước với một chấm nhỏ.', 'A pool of water with one tiny speck.') },
            answer: 2.4, tolerance: 0, unit: q('mg', 'mg'),
            commonErrors: [
              { value: 2400, feedback: q('Đó là microgam. Đổi tiếp ra miligam?', 'That is micrograms. What is it in milligrams?') },
              { value: 0.24, feedback: q('Một mét khối là bao nhiêu lít?', 'How many litres are in a cubic metre?') }
            ],
            wrongFeedback: q('Đổi hồ bơi ra lít trước.', 'Turn the pool into litres first.'),
            hint: q('400 000 lít nhân 6 ng, rồi chia một triệu.', '400,000 litres times 6 ng, then divide by a million.'),
            explain: q('Nhẹ hơn một hạt gạo nhiều lần. Cá nuôi ở ao nhiều bùn cũng ngấm chất này nên có mùi bùn.', 'Many times lighter than a grain of rice. Fish from muddy ponds soak it up too, so they taste of mud.')
          },
          {
            id: 'b10ra-p5', type: 'order', kind: 'predict',
            prompt: q('Từ giọt mưa tới mũi con: xếp thứ tự.', 'From a raindrop to your nose: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Giọt mưa đập xuống đất khô', 'A raindrop hits dry soil') },
              { text: q('Bọt khí bị nhốt dưới giọt nước', 'Air bubbles are trapped under the drop') },
              { text: q('Bọt nổi lên, nổ, bắn ra hạt li ti', 'Bubbles rise, burst and throw up mist') },
              { text: q('Gió đưa hạt li ti tới mũi con', 'Wind carries the mist to your nose') }
            ],
            wrongFeedback: q('Muốn có bọt thì nước phải chạm đất đã.', 'For bubbles, water must meet soil first.'),
            hint: q('Đập, nhốt, nổ, bay.', 'Hit, trap, burst, drift.'),
            explain: q('Hạt li ti ấy có thể mang theo cả vi khuẩn. Đó là một đường để vi khuẩn đất đi xa.', 'That mist can carry bacteria as well. It is one way soil bacteria travel.')
          },
          mc('b10ra-p6', 'compute',
            q('Một nhóm 75 con bọ đuôi bật, mỗi con mang 40 bào tử. Chỉ 12% số bào tử rơi đúng chỗ tốt và nảy mầm. Có bao nhiêu bào tử nảy mầm?', 'A group of 75 springtails each carry 40 spores. Just 12% of the spores land somewhere good and sprout. How many sprout?'),
            [
              [q('360', '360'), q('Tổng số bào tử nhân với 12%.', 'All the spores times 12%.'), true],
              [q('3 000', '3,000'), q('Đó là tất cả bào tử. Bao nhiêu phần nảy mầm?', 'That is every spore. What share sprouts?')],
              [q('9', '9'), q('Con lấy 12% của số bọ. Mỗi con mang mấy bào tử?', 'You took 12% of the animals. How many spores does each carry?')],
              [q('2 640', '2,640'), q('Đó là số không nảy mầm.', 'Those are the ones that do not sprout.')]
            ],
            q('Phần lớn bào tử hỏng, vì vậy vi sinh vật làm ra rất nhiều. Cây rải phấn nhờ gió cũng theo cách này.', 'Most spores fail, so microbes make huge numbers. Plants that send pollen on the wind do the same.'),
            { svg: figP6, alt: q('Bọ đuôi bật mang bào tử.', 'A springtail carrying spores.') })
        ]
      },
      apply: {
        intro: q('Vết trầy của Lan, ly nước ngọt có ga, và chai thuốc của chú hàng xóm.', 'Lan’s scrape, a fizzy drink, and a neighbour’s bottle of poison.'),
        questions: [
          mc('b10ra-a1', 'real-world',
            q('Cả lớp đi trồng cây ở vườn trường. Tay Lan có vết trầy mới. Con dặn bạn điều gì?', 'The class is planting trees in the school garden. Lan has a fresh scrape on her hand. What do you tell her?'),
            [
              [q('Băng kín vết trầy, đeo găng, xong thì rửa tay bằng xà phòng', 'Cover the scrape, wear gloves, and wash with soap after'), q('Đất có vi khuẩn lành và cả vi khuẩn gây bệnh.', 'Soil holds harmless and harmful bacteria.'), true],
              [q('Bôi đất vào cho mau lành', 'Rub soil on it to heal it'), q('Đất có sạch như thuốc không?', 'Is soil as clean as medicine?')],
              [q('Nghỉ hẳn, đừng bao giờ chạm vào đất nữa, vì cứ chỗ nào có mùi thơm sau mưa là chỗ đó có chất độc bay lên', 'Stop for good and never touch soil again, for wherever it smells sweet after rain there is poison in the air'), q('Chất thơm đó có độc không?', 'Is that scent poisonous?')],
              [q('Chỉ cần phủi tay', 'Just dust off your hands'), q('Phủi có lấy được vi khuẩn ra khỏi vết trầy không?', 'Does dusting clean a scrape?')]
            ],
            q('Vết thương sưng đỏ, mưng mủ, hay sốt sau khi lội bùn: đi khám và kể là có tiếp xúc đất. Bệnh Whitmore là một lí do.', 'If a wound swells or oozes, or fever follows wading in mud, see a doctor and mention the soil. Whitmore’s disease is one reason.'),
            { svg: figA1, alt: q('Cái xẻng trong đất và bàn tay.', 'A spade in soil and a hand.') }),
          mc('b10ra-a2', 'connect',
            q('Rót nước ngọt có ga ra ly. Kề mặt lại gần, con thấy li ti lấm tấm trên da và mùi thơm hẳn lên. Giống điều gì trong bài?', 'Pour a fizzy drink into a glass. Bring your face close: tiny specks prick your skin and the smell gets stronger. What in the lesson is this like?'),
            [
              [q('Xạ khuẩn mọc thành sợi', 'Streptomyces growing in threads'), q('Trong ly có gì đang mọc không?', 'Is anything growing in the glass?')],
              [q('Bọ đuôi bật mang bào tử', 'Springtails carrying spores'), q('Có con vật nào trong chuyện này không?', 'Is there an animal here?')],
              [q('Đất nung mất mùi', 'Baked soil losing its smell'), q('Ly nước này mất mùi hay thêm mùi?', 'Does the drink lose smell or gain it?')],
              [q('Bọt vỡ hất chất thơm từ đất ướt lên không khí', 'Bursting bubbles toss scent from wet soil into the air'), q('Ở cả hai chỗ, bọt là cái bệ phóng.', 'In both, a bubble is the launch pad.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ga vốn hoà tan trong nước ngọt, còn bọt trong đất là không khí bị giọt mưa nhốt lại.', 'The picture breaks at one point: the drink’s gas was dissolved in it, while in soil it is air trapped by the raindrop.'),
            { svg: figA2, alt: q('Ly nước ngọt có bọt.', 'A glass of fizzy drink.') }),
          {
            id: 'b10ra-a3', type: 'open', kind: 'explain',
            prompt: q('Chú hàng xóm nói: “Mùi đất là do vi khuẩn, phải đổ thuốc diệt sạch cho vườn an toàn.” Con trả lời sao?', 'A neighbour says, “That earthy smell is bacteria, so I will pour on poison to kill them all and make the garden safe.” What do you answer?'),
            figure: { svg: figA3, alt: q('Chai thuốc và mầm cây.', 'A bottle of poison and a seedling.') },
            points: [
              q('Phần lớn vi khuẩn đất có ích: phân huỷ lá, trả chất nuôi cây.', 'Most soil bacteria help: they rot leaves and feed plants.'),
              q('Diệt sạch thì đất nghèo, giun và bọ cũng chết, thuốc ngấm vào nước.', 'Killing all makes poor soil, kills worms and seeps into water.'),
              q('An toàn cho người: đeo găng, che vết trầy, rửa tay là đủ.', 'Safety for people: gloves, covered cuts and clean hands will do.')
            ],
            model: q('Con nói chú nghe là mùi ấy không độc, còn cho biết đất đang sống. Vi khuẩn phân huỷ lá rụng thành chất nuôi cây, có loài còn cho mình thuốc kháng sinh. Đổ thuốc thì giun chết, thuốc ngấm xuống giếng. Muốn an toàn, chú đeo găng, băng vết trầy và rửa tay là được.', 'I say that the smell is not poisonous; it shows the soil is alive. Bacteria turn fallen leaves into plant food, and some give us antibiotics. Poison would kill the worms and seep into the well. To be safe, just wear gloves, cover cuts and wash your hands.'),
            explain: q('Một nắm đất khoẻ có nhiều vi khuẩn hơn số người trên Trái Đất. Gần hết chúng chẳng làm hại ai.', 'A handful of healthy soil has more bacteria than there are people on Earth. Nearly all harm nobody.')
          }
        ],
        mission: q('Lấy hai khay: một khay đất vườn phơi khô, một khay sỏi đã rửa sạch. Nhỏ nước lên từng khay. Đoán trước: khay nào có mùi? Ngửi cách chừng một gang tay, đừng hít sát bụi. Xong rửa tay.', 'Take two trays: dried garden soil and well-washed pebbles. Drip water on each. Guess first: which will smell? Sniff from a hand’s length away, not close to the dust. Wash your hands after.')
      },
      review: {
        cards: [
          { id: 'b10ra-r1', front: q('Ai làm ra mùi đất?', 'Who makes the earthy smell?'), back: q('Xạ khuẩn trong đất.', 'Streptomyces in the soil.') },
          { id: 'b10ra-r2', front: q('Chất đó tên gì?', 'What is the substance called?'), back: q('Geosmin.', 'Geosmin.') },
          { id: 'b10ra-r3', front: q('Mưa đưa mùi lên bằng cách nào?', 'How does rain lift the scent?'), back: q('Nhốt không khí, bọt nổ hất hạt li ti.', 'It traps air; bubbles burst and toss up mist.') },
          { id: 'b10ra-r4', front: q('Mùi ấy có lợi gì cho vi khuẩn?', 'How does the scent help the bacteria?'), back: q('Mời bọ đuôi bật tới mang bào tử đi.', 'It invites springtails to carry spores.') },
          { id: 'b10ra-r5', front: q('Làm vườn cần nhớ gì?', 'What to remember when gardening?'), back: q('Che vết trầy, đeo găng, rửa tay.', 'Cover cuts, wear gloves, wash hands.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
