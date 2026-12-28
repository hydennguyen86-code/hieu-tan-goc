/* Lesson: c12-gum — Kẹo cao su: nền kẹo polymer kị nước, mạch dài trượt khi ấm (Hoá học 12, polymer, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-gum/chew-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#94a3b8', PK = '#f9a8d4', YE = '#fde047';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function lump(x, y) { return '<path d="M' + (x - 30) + ',' + (y + 4) + ' Q' + (x - 32) + ',' + (y - 20) + ' ' + (x - 8) + ',' + (y - 20) + ' Q' + (x + 8) + ',' + (y - 30) + ' ' + (x + 24) + ',' + (y - 14) + ' Q' + (x + 38) + ',' + (y + 4) + ' ' + (x + 20) + ',' + (y + 18) + ' Q' + (x - 4) + ',' + (y + 28) + ' ' + (x - 30) + ',' + (y + 4) + ' Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function drop(x, y, c) { return '<path d="M' + x + ',' + (y - 18) + ' Q' + (x + 18) + ',' + (y + 8) + ' ' + x + ',' + (y + 16) + ' Q' + (x - 18) + ',' + (y + 8) + ' ' + x + ',' + (y - 18) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(lump(104, 64) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figSugar = centred(ball(74, 40, 7, '#ffffff') + ball(104, 62, 7, '#ffffff') + ball(136, 38, 7, '#ffffff') + ball(84, 84, 7, '#ffffff') + ball(130, 84, 7, '#ffffff') + path('M58,106 Q74,96 90,106 Q106,116 122,106 Q138,96 152,106', BL, 4), 95);
  var figBase = centred(path('M58,44 Q74,24 90,44 Q106,64 122,44 Q138,24 152,44', PK, 8) + path('M58,84 Q74,64 90,84 Q106,104 122,84 Q138,64 152,84', PK, 8), 95);
  var figWarm = centred(path('M58,36 Q74,16 90,36 Q106,56 122,36 Q138,16 152,36', PK, 7) + path('M58,66 Q74,46 90,66 Q106,86 122,66 Q138,46 152,66', PK, 7) + path('M66,98 H92 M84,91 L94,98 L84,105 M144,98 H118 M126,91 L116,98 L126,105', RD, 4), 95);

  /* learning part 2 */
  var figWet = centred(rect(66, 66, 76, 36, '#ffffff', 10) + path('M66,58 Q104,44 142,58', BL, 6) + ball(104, 30, 12, PK), 96);
  var figDry = centred(path('M70,22 V104 M84,22 V104 M98,22 V104 M112,22 V104 M126,22 V104 M140,22 V104', INK, 3) + lump(104, 64), 95);
  var figSeep = centred('<path d="M58,40 H150 V62 L138,62 L132,86 L122,62 H100 L94,94 L84,62 H58 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>', 96);

  /* learning part 3 */
  var figRoad = centred(rect(56, 74, 96, 30, '#475569', 2) + '<ellipse cx="104" cy="74" rx="24" ry="7" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>', 96);
  var figGut = centred(path('M66,26 V44 Q66,54 78,54 H128 Q144,54 144,68 Q144,80 128,80 H80 Q66,80 66,92 V106', INK, 17) + path('M66,26 V44 Q66,54 78,54 H128 Q144,54 144,68 Q144,80 128,80 H80 Q66,80 66,92 V106', '#fecdd3', 11) + ball(110, 54, 7, PK), 95);

  /* questions */
  var figC1 = card('<path d="M74,30 H134 L126,104 H82 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="4"/>' + rect(88, 46, 14, 14, '#ffffff', 3, BL) + rect(108, 58, 14, 14, '#ffffff', 3, BL) + sep(172) + ques(286, 84), 126);
  var figC2 = card(path('M64,22 V104 M76,22 V104 M88,22 V104 M100,22 V104', INK, 3) + drop(136, 64, YE) + sep(172) + ques(286, 84), 126);
  var figP1 = card('<path d="M84,24 V44 Q62,54 64,80 Q70,106 104,102 Q146,96 142,62 Q136,42 112,50 Q100,52 100,40 V24" fill="#fecdd3" stroke="' + INK + '" stroke-width="4"/>' + sep(172) + ques(286, 84), 126);
  var figP2 = card('<path d="M104,22 Q118,40 104,54 Q90,40 104,22 Z M82,42 Q100,48 98,68 Q80,64 82,42 Z M126,42 Q108,48 110,68 Q128,64 126,42 Z" fill="' + YE + '" stroke="' + INK + '" stroke-width="3"/>' + path('M104,56 V106', GN, 5) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(64, 34, 32, 60, PK, 3) + path('M102,64 H118 M111,56 L120,64 L111,72', INK, 4) + ball(142, 64, 12, PK) + sep(172) + ques(286, 84), 126);
  var figP4 = card(ball(62, 74, 8, PK) + ball(78, 54, 8, PK) + ball(94, 74, 8, PK) + ball(110, 54, 8, PK) + ball(126, 74, 8, PK) + ball(142, 54, 8, PK) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(66, 46, 76, 36, PK, 6) + path('M58,40 L66,46 L58,52 M58,76 L66,82 L58,88 M150,40 L142,46 L150,52 M150,76 L142,82 L150,88', INK, 3) + sep(172) + ques(286, 84), 126);
  var figA1 = card(path('M56,48 H152 M66,48 V106 M142,48 V106', INK, 7) + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M58,56 H150 Q146,104 104,104 Q62,104 58,56 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' + path('M68,46 Q80,30 92,46 Q104,58 116,46 Q128,30 140,46', '#ca8a04', 5) + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(104, 44, 18, '#fed7aa') + path('M80,106 Q82,72 104,72 Q126,72 128,106', INK, 5) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(path('M58,44 Q74,24 90,44 Q106,64 122,44 Q138,24 152,44', PK, 8) + path('M58,84 Q74,64 90,84 Q106,104 122,84 Q138,64 152,84', PK, 8), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-gum',
    version: 1,
    minutes: 45,
    summary: q('Trong kẹo cao su, đường tan vào nước bọt, còn nền kẹo là polymer kị nước nên ở lại. Ấm thì mềm, lạnh thì cứng.', 'In gum the sugar dissolves in saliva, but the base is a water-avoiding polymer that stays. Warm it is soft, cold it is stiff.'),
    terms: [q('nền kẹo', 'gum base'), q('polymer', 'polymer'), q('kị nước', 'hydrophobic'), q('mắt xích', 'repeat unit')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Biển Tri Thức', verified: '2026-12-27', title: q('Cách gỡ kẹo cao su dễ dàng ra khỏi tóc', 'An easy way to get gum out of hair (Vietnamese)'), url: 'https://www.youtube.com/watch?v=00NrOk4OABk' },
      { kind: 'video', lang: 'en', source: 'How It Works', verified: '2026-12-27', title: q('Kẹo cao su được làm ra thế nào (tiếng Anh)', 'How chewing gum is made'), url: 'https://www.youtube.com/watch?v=P_d7T5kVA58' }
    ],
    steps: {
      hook: {
        scenario: q('Lan và Nam cùng bỏ kẹo vào miệng. Kẹo sữa của Lan hết trong hai phút. Kẹo cao su của Nam nhai từ lúc tan học tới lúc về nhà, vẫn còn một cục.', 'Lan and Nam each put a sweet in their mouth. Lan’s milk toffee is gone in two minutes. Nam chews gum from school all the way home and still has a lump.'),
        prompt: q('Vì sao cục kẹo của Nam không hết?', 'Why does Nam’s lump never run out?'),
        figure: { svg: figHook, alt: q('Một cục kẹo đã nhai.', 'A chewed lump of gum.') },
        options: [
          { text: q('Kẹo ấy quá cứng', 'It is too hard') },
          { text: q('Nam nhai chậm hơn', 'Nam chews more slowly') },
          { text: q('Có phần không tan được', 'Part of it cannot dissolve') }
        ],
        answer: 2,
        reveal: q('Kẹo sữa của Lan là đường, sữa và bơ: nước bọt làm nó tan và rã ra. Kẹo cao su còn có nền kẹo, làm từ những mạch polymer rất dài và kị nước. Nước bọt lấy hết đường và hương, còn nền kẹo thì đành chịu.', 'Lan’s toffee is sugar, milk and butter: saliva dissolves and breaks it up. Gum also has a base made of very long, water-avoiding polymer chains. Saliva takes away all the sugar and flavour, but can do nothing to the base.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-gum/chew-lab',
        tasks: [
          { id: 'c12kc-t1', auto: true, text: q('Mở Nhai thì sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open What if you chew it. Get 4 cases right on the first guess.') },
          { id: 'c12kc-t2', auto: true, text: q('Mở Mạch dài hay không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open A long chain or not. Get 4 cases right on the first guess.') },
          { id: 'c12kc-t3', auto: false, text: q('Đọc bảng thành phần trên một gói kẹo cao su. Con có thấy chữ “gum base” hay “cốt gôm” không? Kể rồi đánh dấu.', 'Read the ingredients on a packet of gum. Can you find the words “gum base”? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Một viên kẹo, hai phần', 'One piece, two parts'), items: [
              { svg: figSugar, alt: q('Hạt đường tan trong nước.', 'Sugar dissolving in water.'), text: q('**Đường** và chất tạo vị **tan** vào nước bọt, rồi con nuốt xuống.', '**Sugar** and flavourings **dissolve** in saliva, and you swallow them.') },
              { svg: figBase, alt: q('Hai mạch dài nằm cạnh nhau.', 'Two long chains side by side.'), text: q('**Nền kẹo** gồm các **mạch polymer** rất dài, **kị nước**. Nước bọt **không hoà tan** được.', 'The **gum base** is made of very long **polymer chains** that **avoid water**. Saliva **cannot dissolve** them.') },
              { svg: figWarm, alt: q('Hai mạch trượt qua nhau.', 'Two chains sliding past each other.'), text: q('Miệng ấm chừng **37 °C**. Các mạch **trượt qua nhau**, nên kẹo **mềm và dẻo**.', 'A mouth is about **37 °C**. The chains **slide past each other**, so the gum is **soft and stretchy**.') }
          ] },
          { type: 'check', question: mc('c12kc-c1', 'predict',
            q('Đang nhai kẹo cao su mềm dẻo, con ngậm một ngụm nước đá. Cục kẹo sẽ ra sao?', 'You are chewing soft gum and take a mouthful of iced water. What happens to the gum?'),
            [
              [q('Tan vào nước đá', 'It dissolves in the iced water'), q('Nước ấm còn không làm nó tan mà?', 'Even warm water does not dissolve it, does it?')],
              [q('Cứng lại', 'It turns stiff'), q('Lạnh thì các mạch khó trượt qua nhau.', 'In the cold the chains can hardly slide.'), true],
              [q('Mềm hơn nữa', 'It gets softer still'), q('Mỡ bỏ tủ lạnh thì mềm hay cứng?', 'Does fat in the fridge go soft or hard?')],
              [q('Đông thành viên đá rồi tự nhảy ra khỏi miệng, chạy về nằm lại trong gói kẹo cho đỡ lạnh', 'It freezes into an ice cube, hops out of your mouth and runs back to its packet to keep warm'), q('Cục kẹo có chân không?', 'Has gum got legs?')]
            ],
            q('Ngậm một lát cho ấm lại thì nó dẻo như cũ. Không có chất nào mới sinh ra.', 'Warm it for a while and it is chewy again. No new substance was made.'),
            { svg: figC1, alt: q('Một cốc nước đá.', 'A glass of iced water.') }) },
          { type: 'chain', title: q('Dính chỗ này, không dính chỗ kia', 'Sticks here, not there'), items: [
              { svg: figWet, alt: q('Lớp nước trên lưỡi.', 'A film of water on the tongue.'), text: q('Lưỡi và răng có **lớp nước bọt**. Nền kẹo kị nước nên **ít dính** trong miệng.', 'Tongue and teeth wear a **film of saliva**. The base avoids water, so it **hardly sticks** in the mouth.') },
              { svg: figDry, alt: q('Kẹo dính trên tóc.', 'Gum stuck in hair.'), text: q('**Tóc**, **vải**, **đế giày** thì khô. Kẹo áp sát vào được và **bám chặt**.', '**Hair**, **cloth** and **soles** are dry. The gum gets right up close and **holds tight**.') },
              { svg: figSeep, alt: q('Kẹo len vào các khe nhỏ.', 'Gum creeping into small gaps.'), text: q('Để lâu, kẹo **chảy rất chậm** vào từng khe nhỏ, rồi **khô cứng** lại. Gỡ sớm thì dễ hơn.', 'Left alone, gum **creeps** into tiny gaps, then **hardens**. It is easier to remove early.') }
          ] },
          { type: 'check', question: mc('c12kc-c2', 'explain',
            q('Kẹo dính vào tóc. Xả nước hoài không ra, thoa dầu ăn một lúc thì gỡ được. Vì sao?', 'Gum is stuck in hair. Rinsing with water does nothing, but after some cooking oil it comes off. Why?'),
            [
              [q('Dầu làm tóc dài ra', 'Oil makes hair longer'), q('Bôi dầu xong tóc có dài thêm không?', 'Is hair longer after oiling?')],
              [q('Dầu nóng hơn nước', 'Oil is hotter than water'), q('Hai chai để cùng một phòng thì sao?', 'What if both bottles stand in the same room?')],
              [q('Dầu và kẹo đều kị nước, nên dầu len vào làm kẹo mềm, tuột ra', 'Oil and gum both avoid water, so oil creeps in, softens it and lets it slide'), q('Chất giống nhau thì dễ trộn vào nhau.', 'Like mixes with like.'), true],
              [q('Cục kẹo thích mùi đồ chiên nên tự buông tóc ra, bò theo giọt dầu xuống bếp xem hôm nay ăn gì', 'The gum loves the smell of frying, lets go by itself and crawls after the oil to see what is for dinner'), q('Cục kẹo có mũi không?', 'Has gum got a nose?')]
            ],
            q('Gỡ xong thì gội bằng dầu gội để lấy lớp dầu đi. Khỏi cần cắt tóc.', 'Then shampoo the oil out. No haircut needed.'),
            { svg: figC2, alt: q('Tóc và một giọt dầu.', 'Hair and a drop of oil.') }) },
          { type: 'chain', title: q('Sau khi nhai xong', 'After the chewing'), items: [
              { svg: figRoad, alt: q('Bã kẹo trên mặt đường.', 'A wad on the road.'), text: q('Phần lớn nền kẹo ngày nay là **polymer tổng hợp**. Vứt ra đường, nó nằm đó **rất lâu**.', 'Most gum base today is **synthetic polymer**. Dropped on the street, it stays **for a very long time**.') },
              { svg: figGut, alt: q('Cục kẹo trong ruột.', 'A lump in the gut.'), text: q('Lỡ nuốt **một cục** thì thường **không sao**. Nhưng đừng tập thành thói quen.', 'Swallowing **one piece** by accident is usually **fine**. Just do not make it a habit.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ nền kẹo chỉ có một loại mạch. Nền kẹo thật trộn nhiều polymer, sáp và chất làm mềm.', 'We draw the base as one kind of chain. Real gum base mixes several polymers, waxes and softeners.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất này thích nước hay thích dầu? Muốn gỡ nó, hãy dùng thứ giống nó.', 'Ask: does this like water or oil? To remove it, use something like it.') },
        keyPoints: [
          { svg: figBase, alt: q('Nền kẹo là polymer, không tan.', 'Gum base is a polymer and does not dissolve.'), text: q('Đường thì tan hết.', 'The sugar all dissolves.') },
          { svg: figWarm, alt: q('Ấm thì mềm, lạnh thì cứng.', 'Soft when warm, stiff when cold.'), text: q('Mạch dài trượt hay không.', 'Whether the chains can slide.') },
          { svg: figRoad, alt: q('Bã kẹo ở lại rất lâu.', 'A wad stays for ages.'), text: q('Gói giấy, bỏ thùng rác.', 'Wrap it and bin it.') }
        ],
        links: [
          { lesson: 'c12-polymer', note: q('Con đã biết polymer là mạch dài gồm nhiều mắt xích. Kẹo dai chính là vì những mạch ấy rối vào nhau.', 'You know a polymer is a long chain of units. Gum is chewy because such chains tangle together.') }
        ]
      },
      practice: {
        questions: [
          mc('c12kc-p1', 'find-error',
            q('Bạn nói: “Lỡ nuốt kẹo cao su thì nó nằm trong bụng bảy năm.” Nhầm ở đâu?', 'A friend says, “Swallowed gum stays in your belly for seven years.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Vỏ hạt bắp cũng không tiêu, nó có ở lại không?', 'Corn skins are not digested either; do they stay?')],
              [q('Phải nói là bảy tháng', 'It should say seven months'), q('Thức ăn đi qua ruột mất cỡ bao lâu?', 'How long does food take to pass?')],
              [q('Phải nói là nó mọc rễ, tới mùa mưa thì nảy mầm thành cây kẹo, muốn ăn chỉ cần há miệng ra hái', 'It should say it takes root, sprouts into a gum tree in the rainy season, and you pick more by opening your mouth'), q('Kẹo cao su có hạt giống không?', 'Has gum got seeds?')],
              [q('Không tiêu được, nhưng ruột vẫn đẩy nó ra như các chất xơ khác', 'It is not digested, yet the gut pushes it out as it does fibre'), q('Không tiêu khác với không đi.', 'Not digested is not the same as not moving.'), true]
            ],
            q('Dù vậy vẫn đừng nuốt. Nuốt nhiều cục trong thời gian ngắn có thể làm tắc ruột, nhất là ở em nhỏ.', 'Still, do not swallow it. Many pieces in a short time can block the gut, above all in small children.'),
            { svg: figP1, alt: q('Cái dạ dày.', 'A stomach.') }),
          mc('c12kc-p2', 'what-if',
            q('Giả sử nhà máy làm kẹo bằng bột gạo thay cho nền kẹo. Nhai lên sẽ thế nào?', 'Suppose the factory used rice flour in place of the gum base. What would chewing be like?'),
            [
              [q('Dai mãi không hết', 'Chewy for ever'), q('Nhai một miếng bánh gạo, lát sau còn không?', 'Chew a rice cake: is it still there later?')],
              [q('Cứng như đá', 'Hard as stone'), q('Bột gạo gặp nước bọt thì sao?', 'What does saliva do to rice flour?')],
              [q('Rã dần thành bột nhão rồi trôi xuống bụng', 'It breaks into a paste and goes down'), q('Nước bọt có enzyme cắt được tinh bột.', 'Saliva has an enzyme that cuts starch.'), true],
              [q('Thổi được bong bóng to bằng căn nhà, cả xóm nắm tay nhau leo lên bay đi chơi biển cuối tuần', 'You could blow a bubble as big as a house, and the whole street would climb on and float to the seaside'), q('Bột nhão có giữ được hơi không?', 'Can paste hold air?')]
            ],
            q('Muốn nhai hoài thì cần chất vừa không tan, vừa không bị enzyme trong miệng cắt.', 'For endless chewing you need something that neither dissolves nor gets cut by enzymes in the mouth.'),
            { svg: figP2, alt: q('Một bông lúa.', 'An ear of grain.') }),
          mc('c12kc-p3', 'explain',
            q('Nhai mười phút, thanh kẹo nhỏ hẳn lại. Nhai thêm nửa tiếng, nó không nhỏ thêm nữa. Vì sao?', 'After ten minutes a stick of gum is far smaller. After another half hour it shrinks no more. Why?'),
            [
              [q('Răng mỏi nên nhai nhẹ', 'Tired teeth chew gently'), q('Nhai mạnh lên thì nó có nhỏ tiếp không?', 'Would harder chewing shrink it?')],
              [q('Phần tan được đã tan hết, còn lại nền kẹo', 'All that can dissolve has gone; the base is left'), q('Cái còn lại nước bọt không làm gì được.', 'Saliva can do nothing to what remains.'), true],
              [q('Nước bọt cạn', 'The saliva ran out'), q('Miệng con lúc ấy khô hay ướt?', 'Is your mouth dry then?')],
              [q('Kẹo hút nước nở ra', 'It soaks up water and swells'), q('Nền kẹo có thích nước không?', 'Does the base like water?')]
            ],
            q('Vì vậy vị ngọt mạnh nhất ở vài phút đầu rồi nhạt hẳn.', 'That is why the sweetness peaks in the first minutes and then fades.'),
            { svg: figP3, alt: q('Thanh kẹo và cục bã nhỏ.', 'A stick of gum and a small wad.') }),
          {
            id: 'c12kc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Polyisobutylene trong nền kẹo có mắt xích C₄H₈, khối lượng 56. Một mạch có khối lượng 84 000. Mạch ấy có bao nhiêu mắt xích?', 'Polyisobutylene in gum base has the repeat unit C₄H₈, mass 56. One chain has a mass of 84,000. How many units are in it?'),
            figure: { svg: figP4, alt: q('Một chuỗi mắt xích.', 'A chain of units.') },
            answer: 1500, tolerance: 0, unit: q('mắt xích', 'units'),
            commonErrors: [
              { value: 4704000, feedback: q('Cả mạch gồm nhiều mắt xích. Vậy số mắt xích là nhân hay chia?', 'A chain is made of many units. Multiply or divide to count them?') },
              { value: 83944, feedback: q('Con mới bớt đi một mắt xích.', 'You took away just one unit.') }
            ],
            wrongFeedback: q('Mỗi mắt xích góp vào khối lượng mạch như nhau.', 'Every unit adds the same mass.'),
            hint: q('Lấy khối lượng mạch chia khối lượng mắt xích.', 'Divide the chain mass by the unit mass.'),
            explain: q('Mạch dài như vậy rối vào nhau, nên kẹo dai mà không chảy ra như nước.', 'Chains this long tangle, so gum is chewy and does not run like water.')
          },
          {
            id: 'c12kc-p5', type: 'order', kind: 'predict',
            prompt: q('Gỡ bã kẹo dính trên áo: xếp thứ tự.', 'Getting gum off a shirt: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Cho áo vào túi rồi để ngăn đá', 'Bag the shirt and put it in the freezer') },
              { text: q('Kẹo cứng và giòn lại', 'The gum turns hard and brittle') },
              { text: q('Bẻ, cạo nhẹ từng mảng ra', 'Snap and gently scrape off the pieces') },
              { text: q('Giặt vết còn sót với nước rửa chén', 'Wash what is left with dish soap') }
            ],
            wrongFeedback: q('Muốn bẻ được thì phải làm gì trước?', 'What must happen before it can snap?'),
            hint: q('Lạnh, giòn, bẻ, giặt.', 'Chill, brittle, snap, wash.'),
            explain: q('Kẹo còn ấm mà kéo thì nó dài ra, càng len sâu vào vải.', 'Pull warm gum and it stretches and works deeper into the cloth.')
          },
          mc('c12kc-p6', 'compute',
            q('Viên kẹo cao su nặng 8 g, trong đó 75% là đường và các chất tan được. Nhai cho tan hết phần ấy thì cục bã còn bao nhiêu gam?', 'A piece of gum weighs 8 g, of which 75% is sugar and other things that dissolve. Once all that is gone, how many grams is the wad?'),
            [
              [q('2 g', '2 g'), q('Một phần tư ở lại.', 'A quarter stays.'), true],
              [q('6 g', '6 g'), q('Đó là phần tan đi hay phần ở lại?', 'Is that what dissolved or what stayed?')],
              [q('7,25 g', '7.25 g'), q('Con trừ phần trăm như trừ gam rồi.', 'You took the percentage off as if it were grams.')],
              [q('14 g', '14 g'), q('Nhai xong mà nặng hơn lúc đầu à?', 'Heavier after chewing?')]
            ],
            q('Số trong bài là số ví dụ. Cục bã thật còn ngậm thêm chút nước bọt.', 'The figures are examples. A real wad also holds a little saliva.'),
            { svg: figP6, alt: q('Viên kẹo cao su còn gói.', 'A wrapped piece of gum.') })
        ]
      },
      apply: {
        intro: q('Gầm bàn học, tô mì nguội, và một em nhỏ đòi kẹo.', 'The underside of a desk, cold noodles, and a small child asking for gum.'),
        questions: [
          mc('c12kc-a1', 'real-world',
            q('Nhai xong, bạn định dán bã kẹo xuống dưới mặt bàn học vì “chỗ đó đâu ai thấy”. Con nói sao?', 'Finished chewing, a friend is about to stick the wad under the desk, “where nobody will see”. What do you say?'),
            [
              [q('Gói vào giấy rồi bỏ thùng rác', 'Wrap it in paper and put it in the bin'), q('Bã kẹo gần như không tự phân huỷ, người khác phải cạo.', 'A wad hardly breaks down, so someone else has to scrape it.'), true],
              [q('Dán ở chỗ khuất hơn', 'Stick it somewhere better hidden'), q('Khuất thì nó có tự biến mất không?', 'Does hiding make it vanish?')],
              [q('Nuốt luôn cho gọn', 'Just swallow it'), q('Ruột có tiêu được nền kẹo không?', 'Can the gut digest the base?')],
              [q('Để dành nặn thành tượng, mỗi ngày thêm một cục, cuối năm mang đi triển lãm ở viện bảo tàng thành phố', 'Save it for a statue, adding a wad a day, and show it at the city museum at the end of the year'), q('Ai muốn sờ vào bức tượng ấy?', 'Who would want to touch it?')]
            ],
            q('Giữ lại tờ giấy gói lúc bóc kẹo thì lúc nào cũng có cái để gói bã.', 'Keep the wrapper when you open the gum and you will always have something to wrap it in.'),
            { svg: figA1, alt: q('Cái bàn học.', 'A desk.') }),
          mc('c12kc-a2', 'connect',
            q('Tô mì để nguội dính thành một tảng. Chan nước nóng vào, sợi mì lại rời ra và trượt. Giống điều gì trong bài?', 'A bowl of cold noodles sets into one slab. Pour on hot soup and the strands slide apart again. What in the lesson is this like?'),
            [
              [q('Đường tan vào nước bọt', 'Sugar dissolving in saliva'), q('Sợi mì có biến mất vào nước không?', 'Did the noodles vanish into the soup?')],
              [q('Kẹo dính vào vải khô', 'Gum sticking to dry cloth'), q('Ở đây có miếng vải nào không?', 'Is there any cloth here?')],
              [q('Ruột đẩy cục bã đi', 'The gut moving a wad along'), q('Có cái ống nào đang bóp không?', 'Is any tube squeezing?')],
              [q('Sợi dài rối nhau: nguội thì cứng, nóng thì linh động', 'Long tangled strands: stiff when cool, mobile when hot'), q('Bản thân từng sợi không đổi.', 'Each strand itself is unchanged.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: mì rời ra nhờ có nước, còn mạch polymer trong kẹo chỉ cần ấm lên.', 'The picture breaks at one point: noodles need water to come apart; the chains in gum just need warmth.'),
            { svg: figA2, alt: q('Một tô mì.', 'A bowl of noodles.') }),
          {
            id: 'c12kc-a3', type: 'open', kind: 'explain',
            prompt: q('Em ba tuổi thấy con nhai, đòi một viên kẹo cao su. Con làm gì, nói gì?', 'A three-year-old sees you chewing and begs for a piece of gum. What do you do and say?'),
            figure: { svg: figA3, alt: q('Một em nhỏ.', 'A small child.') },
            points: [
              q('Không cho: em chưa biết nhai mà không nuốt.', 'Say no: they cannot yet chew without swallowing.'),
              q('Viên kẹo có thể làm em hóc, nuốt nhiều có thể tắc ruột.', 'A piece can choke them; many can block the gut.'),
              q('Đưa món khác hợp tuổi, và để gói kẹo xa tầm tay.', 'Offer something fit for their age; keep gum out of reach.')
            ],
            model: q('Con không cho, dù em mè nheo. Em ba tuổi hay nuốt luôn, viên kẹo có thể làm em hóc, nuốt nhiều cục thì có thể tắc ruột. Con đưa em miếng chuối chín cắt nhỏ, ngồi ăn cùng cho vui, rồi cất gói kẹo lên cao. Lỡ em bị hóc, con la gọi người lớn và gọi 115.', 'I say no, even if they whine. At three they tend to swallow it: a piece can choke them and many can block the gut. I offer small bits of ripe banana, sit and eat together, then put the gum up high. If they ever choke, I shout for an adult and call 115.'),
            explain: q('Hỏi người lớn trước khi cho em nhỏ ăn bất cứ thứ gì.', 'Ask an adult before giving a small child anything to eat.')
          }
        ],
        mission: q('Nhai một viên kẹo cao su không đường cho tới khi hết vị. Ngậm nước mát rồi nhai: cứng hơn hay mềm hơn? Đợi ấm lại, nhai tiếp. Đoán trước rồi hãy thử. Ai niềng răng hoặc chưa quen nhổ bã thì bỏ qua.', 'Chew sugar-free gum until the taste is gone. Sip cool water and chew: stiffer or softer? Let it warm up and chew again. Guess before you try. Skip this if you wear braces or still tend to swallow gum.')
      },
      review: {
        cards: [
          { id: 'c12kc-r1', front: q('Phần nào của kẹo cao su tan?', 'Which part of gum dissolves?'), back: q('Đường và chất tạo vị.', 'Sugar and flavourings.') },
          { id: 'c12kc-r2', front: q('Nền kẹo là gì?', 'What is gum base?'), back: q('Polymer mạch dài, kị nước.', 'Long-chain polymer that avoids water.') },
          { id: 'c12kc-r3', front: q('Vì sao kẹo lạnh thì cứng?', 'Why is cold gum stiff?'), back: q('Các mạch khó trượt qua nhau.', 'The chains can hardly slide.') },
          { id: 'c12kc-r4', front: q('Gỡ kẹo khỏi tóc bằng gì?', 'What takes gum out of hair?'), back: q('Dầu ăn, rồi gội sạch.', 'Cooking oil, then shampoo.') },
          { id: 'c12kc-r5', front: q('Bã kẹo bỏ ở đâu?', 'Where does a wad go?'), back: q('Gói giấy, bỏ thùng rác.', 'Wrapped in paper, in the bin.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
