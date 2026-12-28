/* Lesson: c11-enamel — Men răng: cân bằng tan và kết tinh, pH, fluoride (Hoá học 11, cân bằng hoá học, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-enamel/tooth-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', WA = '#7dd3fc', YE = '#fde047', PK = '#fbcfe8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function tooth(x, y, c) { return '<path d="M' + (x - 24) + ',' + (y - 20) + ' Q' + (x - 20) + ',' + (y - 34) + ' ' + x + ',' + (y - 28) + ' Q' + (x + 20) + ',' + (y - 34) + ' ' + (x + 24) + ',' + (y - 20) + ' Q' + (x + 25) + ',' + y + ' ' + (x + 16) + ',' + (y + 28) + ' Q' + (x + 10) + ',' + (y + 32) + ' ' + (x + 7) + ',' + (y + 12) + ' Q' + x + ',' + (y + 3) + ' ' + (x - 7) + ',' + (y + 12) + ' Q' + (x - 10) + ',' + (y + 32) + ' ' + (x - 16) + ',' + (y + 28) + ' Q' + (x - 25) + ',' + y + ' ' + (x - 24) + ',' + (y - 20) + ' Z" fill="' + (c || '#fff') + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function drip(x, y, c) { return '<path d="M' + x + ',' + (y - 14) + ' Q' + (x + 13) + ',' + (y + 2) + ' ' + (x + 8) + ',' + (y + 9) + ' Q' + x + ',' + (y + 16) + ' ' + (x - 8) + ',' + (y + 9) + ' Q' + (x - 13) + ',' + (y + 2) + ' ' + x + ',' + (y - 14) + ' Z" fill="' + (c || WA) + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function out(x, y) { return path('M' + x + ',' + y + ' H' + (x + 28) + ' M' + (x + 20) + ',' + (y - 7) + ' L' + (x + 28) + ',' + y + ' L' + (x + 20) + ',' + (y + 7), RD, 4); }
  function back(x, y) { return path('M' + (x + 28) + ',' + y + ' H' + x + ' M' + (x + 8) + ',' + (y - 7) + ' L' + x + ',' + y + ' L' + (x + 8) + ',' + (y + 7), GN, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(tooth(84, 62) + rect(122, 40, 26, 48, '#fca5a5', 4) + path('M136,38 L144,24', INK, 4) + sep(168) + ques(284, 84), 126);

  /* learning part 1 */
  var figEnamel = centred(ball(70, 46, 9, WA) + ball(94, 46, 9, YE) + ball(118, 46, 9, WA) + ball(70, 70, 9, YE) + ball(94, 70, 9, WA) + ball(118, 70, 9, YE), 106);
  var figBalance = centred(tooth(84, 62) + out(118, 50) + back(118, 74), 97);
  var figAcid = centred(tooth(84, 62) + ball(126, 36, 7, OR) + ball(144, 46, 7, OR) + ball(128, 56, 7, OR) + out(118, 80), 95);

  /* learning part 2 */
  var figBac = centred(tooth(84, 62) + '<ellipse cx="126" cy="38" rx="11" ry="6" fill="#86efac" stroke="' + INK + '" stroke-width="2.5"/><ellipse cx="144" cy="54" rx="11" ry="6" fill="#86efac" stroke="' + INK + '" stroke-width="2.5"/><ellipse cx="126" cy="70" rx="11" ry="6" fill="#86efac" stroke="' + INK + '" stroke-width="2.5"/>', 93);
  var figCrit = centred(path('M60,30 V94 H150', INK, 3) + path('M64,42 H78 Q86,42 90,78 Q96,84 104,74 Q116,46 146,42', RD, 4) + path('M64,64 H146', GY, 2.5), 95);
  var figSaliva = centred(tooth(84, 62) + drip(134, 40) + back(118, 74), 97);

  /* learning part 3 */
  var figF = centred(ball(70, 46, 9, WA) + ball(94, 46, 9, '#4ade80') + ball(118, 46, 9, WA) + ball(70, 70, 9, '#4ade80') + ball(94, 70, 9, WA) + ball(118, 70, 9, '#4ade80'), 106);
  var figHole = centred(tooth(94, 62) + ball(94, 44, 8, '#44403c'), 106);

  /* questions */
  var figC1 = card('<path d="M66,34 H126 V86 Q126,94 118,94 H74 Q66,94 66,86 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M84,62 Q86,54 96,58 Q106,54 108,62 Q108,72 104,84 Q100,86 99,76 Q96,72 93,76 Q92,86 88,84 Q84,72 84,62 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + sep(150) + ques(275, 84), 126);
  var figC2 = card(ball(64, 44, 6, RD) + ball(78, 44, 6, RD) + ball(92, 44, 6, RD) + ball(64, 82, 6, RD) + ball(104, 82, 6, RD) + ball(144, 82, 6, RD) + sep(166) + ques(283, 84), 126);
  var figP1 = card(ball(76, 62, 18, '#fdba74') + rect(108, 62, 42, 7, WA, 3) + rect(130, 48, 20, 13, '#fff', 2) + sep(168) + ques(284, 84), 126);
  var figP2 = card(drip(96, 62) + path('M72,38 L122,90', RD, 5) + sep(146) + ques(273, 84), 126);
  var figP3 = card(ball(76, 62, 14, '#4ade80') + ball(120, 62, 14, OR) + sep(152) + ques(276, 84), 126);
  var figP4 = card(tooth(80, 62) + path('M112,90 H150 M131,90 V48 M116,48 H146', INK, 4) + sep(170) + ques(285, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M60,48 H124 L134,40 V88 L124,80 H60 Z" fill="' + WA + '" stroke="' + INK + '" stroke-width="3"/>' + ball(148, 64, 6, '#fff') + sep(172) + ques(286, 84), 126);
  var figA1 = card('<path d="M78,50 H118 V88 Q118,94 112,94 H84 Q78,94 78,88 Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + rect(74, 42, 48, 9, WA) + '<path d="M90,40 Q90,26 98,26 Q106,26 106,40 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' + sep(144) + ques(272, 84), 126);
  var figA2 = card('<path d="M56,92 Q84,54 112,92 Z" fill="' + YE + '" stroke="' + INK + '" stroke-width="3"/>' + path('M118,80 Q126,70 134,80 Q142,90 150,80 M118,92 Q126,82 134,92 Q142,102 150,92', BL, 4) + sep(170) + ques(285, 84), 126);
  var figA3 = card(ball(80, 62, 18, YE) + path('M80,46 V78 M64,62 H96', '#fff', 2.5) + rect(110, 46, 36, 36, '#fff', 4) + sep(166) + ques(283, 84), 126);
  var figSummary = centred(tooth(84, 62) + out(118, 50) + back(118, 74), 97);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-enamel',
    version: 1,
    minutes: 45,
    summary: q('Men răng luôn vừa tan vừa kết lại. Acid kéo cân bằng về phía tan; nước miếng và fluoride kéo nó về phía răng.', 'Enamel is always dissolving and re-forming. Acid tips the balance towards loss; saliva and fluoride tip it back towards the tooth.'),
    terms: [q('men răng', 'tooth enamel'), q('cân bằng động', 'dynamic equilibrium'), q('khử khoáng', 'demineralisation'), q('fluoride', 'fluoride')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VDS Nha Khoa', verified: '2026-12-27', title: q('Vì sao bị sâu răng? Vi khuẩn biến đường thành acid', 'Why do teeth decay? Germs turn sugar into acid (Vietnamese)'), url: 'https://www.youtube.com/watch?v=s2ZqCbD3_5I' },
      { kind: 'video', lang: 'en', source: 'Teeth Explained', verified: '2026-12-27', title: q('Fluoride chặn lỗ sâu bằng cách nào? (tiếng Anh)', 'How does fluoride actually stop a cavity?'), url: 'https://www.youtube.com/watch?v=hZw_Nqq5iDk' }
    ],
    steps: {
      hook: {
        scenario: q('Mỗi lần con uống nước ngọt, men răng mất đi một chút khoáng. Vậy mà năm này qua năm khác, phần lớn răng vẫn còn nguyên.', 'Each time you have a fizzy drink, your enamel loses a little mineral. Yet year after year most teeth stay whole.'),
        prompt: q('Cái gì đắp lại phần đã mất?', 'What puts back the part that was lost?'),
        figure: { svg: figHook, alt: q('Chiếc răng và ly nước ngọt.', 'A tooth and a fizzy drink.') },
        options: [
          { text: q('Răng tự dày thêm từ bên trong', 'The tooth thickens from inside') },
          { text: q('Bàn chải chà cho đầy lại', 'Brushing fills it in') },
          { text: q('Nước miếng chở khoáng tới', 'Saliva brings mineral') }
        ],
        answer: 2,
        reveal: q('Nước miếng. Nó rửa acid rồi chở ion calcium và phosphate tới, để khoáng kết lại lên men. Răng chỉ thua khi acid tới quá thường xuyên.', 'Saliva. It clears the acid, then brings calcium and phosphate ions so that mineral settles back on the enamel. Teeth lose just when acid comes too often.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-enamel/tooth-lab',
        tasks: [
          { id: 'c11en-t1', auto: true, text: q('Mở Nghiêng bên nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which way it tips. Get 4 cases right on the first guess.') },
          { id: 'c11en-t2', auto: true, text: q('Mở Giúp hay hại. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Help or harm. Get 4 cases right on the first guess.') },
          { id: 'c11en-t3', auto: false, text: q('Đếm trong một ngày: con ăn hay uống đồ ngọt mấy lần? Ghi giờ từng lần. Khoảng nghỉ dài nhất là bao lâu? Kể rồi đánh dấu.', 'For one day, count how many times you have something sweet. Write down each time. What was your longest break? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Men răng không đứng yên', 'Enamel never sits still'), items: [
              { svg: figEnamel, alt: q('Các ion xếp thành tinh thể.', 'Ions packed in a crystal.'), text: q('**Men răng** gần như toàn khoáng **hydroxyapatite**, ghép từ ion **calcium**, **phosphate** và **OH⁻**.', '**Enamel** is nearly all **hydroxyapatite**, a mineral built from **calcium**, **phosphate** and **OH⁻** ions.') },
              { svg: figBalance, alt: q('Khoáng đi ra và đi vào.', 'Mineral leaving and returning.'), text: q('Trong miệng, men luôn **tan ra** một ít và **kết lại** một ít. Đó là **cân bằng động**.', 'In the mouth a little enamel is always **dissolving** and a little **settling back**. This is **dynamic equilibrium**.') },
              { svg: figAcid, alt: q('H⁺ tới, khoáng tan ra.', 'H⁺ arrives and mineral leaves.'), text: q('**Acid** mang **H⁺** tới. H⁺ bắt mất **OH⁻** và **phosphate**, nên cân bằng nghiêng về phía **tan**.', '**Acid** brings **H⁺**. It grabs **OH⁻** and **phosphate**, so the balance tips towards **dissolving**.') }
          ] },
          { type: 'check', question: mc('c11en-c1', 'predict',
            q('Thả chiếc răng sữa đã rụng vào nước miếng nhân tạo, trung tính, đầy calcium và phosphate. Một tháng sau nó ra sao?', 'A lost milk tooth sits in artificial saliva: neutral, rich in calcium and phosphate. How is it after a month?'),
            [
              [q('Tan sạch', 'Gone completely'), q('Trong nước có gì đẩy cân bằng về phía tan không?', 'Does anything in there push towards dissolving?')],
              [q('Gần như nguyên: tan ra bao nhiêu, kết lại bấy nhiêu', 'Almost the same: as much settles back as dissolves'), q('Hai chiều chạy bằng nhau.', 'Both directions run at the same rate.'), true],
              [q('Đổi thành màu đen', 'Turned black'), q('Có chất nào nhuộm răng trong đó không?', 'Is there anything in it to stain a tooth?')],
              [q('Lớn lên thành răng người lớn, vì được ngâm trong nước miếng thì chiếc răng nào cũng tiếp tục mọc dài ra mãi', 'Grown into an adult tooth, since any tooth left soaking in saliva will simply keep getting longer for ever'), q('Răng lớn lên nhờ tế bào sống hay nhờ ngâm?', 'Do teeth grow by living cells or by soaking?')]
            ],
            q('Đứng yên mà bên trong vẫn chạy. Đó là dấu hiệu của cân bằng động.', 'Still on the outside, busy inside. That is what dynamic equilibrium looks like.'),
            { svg: figC1, alt: q('Chiếc răng trong cốc.', 'A tooth in a beaker.') }) },
          { type: 'chain', title: q('Acid tới, nước miếng tới', 'Acid comes, saliva comes'), items: [
              { svg: figBac, alt: q('Vi khuẩn bám trên răng.', 'Germs on a tooth.'), text: q('Vi khuẩn trong **mảng bám** ăn **đường** rồi thải **acid** ngay sát mặt răng.', 'Germs in **plaque** eat **sugar** and give off **acid** right against the tooth.') },
              { svg: figCrit, alt: q('pH tụt rồi hồi lại.', 'pH dips, then recovers.'), text: q('Khi pH xuống dưới khoảng **5,5**, men **tan nhiều hơn kết**. Mốc này mỗi người mỗi khác.', 'Below about pH **5.5** enamel **loses more than it gains**. The exact point varies between people.') },
              { svg: figSaliva, alt: q('Nước miếng đem khoáng về.', 'Saliva bringing mineral back.'), text: q('**Nước miếng** rửa bớt acid, **trung hoà**, và chở **Ca²⁺** cùng phosphate tới. Men được **đắp lại**.', '**Saliva** rinses and **neutralises** acid and carries in **Ca²⁺** and phosphate. Enamel is **rebuilt**.') }
          ] },
          { type: 'check', question: mc('c11en-c2', 'explain',
            q('Nam ăn hết gói kẹo trong một lúc. Lan ăn đúng gói như vậy nhưng ngậm rải cả buổi chiều. Vì sao răng Lan dễ hại hơn?', 'Nam eats a bag of sweets in one go. Lan eats the same bag but spreads it over an afternoon. Why are Lan’s teeth at more risk?'),
            [
              [q('Lan ăn nhiều kẹo hơn', 'Lan eats more sweets'), q('Hai bạn có cùng một gói không?', 'Did both have the same bag?')],
              [q('Kẹo để lâu thì chua', 'Old sweets go sour'), q('Acid đến từ kẹo cũ hay từ vi khuẩn?', 'Does the acid come from old sweets or from germs?')],
              [q('Acid tới liên tục, khoáng không kịp quay về', 'Acid keeps coming, so mineral has no time to return'), q('Răng cần khoảng nghỉ giữa hai đợt.', 'Teeth need a break between waves.'), true],
              [q('Buổi chiều trời nóng hơn nên men răng của Lan mềm chảy ra như sáp, còn Nam ăn lúc mát nên không sao', 'Afternoons are hotter, so Lan’s enamel softens and runs like wax, while Nam ate in the cool and was fine'), q('Trong miệng nhiệt độ có đổi nhiều không?', 'Does the inside of a mouth change temperature much?')]
            ],
            q('Vì vậy nha sĩ hỏi “mấy lần một ngày” trước khi hỏi “bao nhiêu”.', 'That is why dentists ask “how often” before “how much”.'),
            { svg: figC2, alt: q('Kẹo ăn một lúc và ăn rải ra.', 'Sweets eaten at once and spread out.') }) },
          { type: 'chain', title: q('Khi nào thắng, khi nào thua', 'When teeth win or lose'), items: [
              { svg: figF, alt: q('Fluoride nằm trong tinh thể.', 'Fluoride inside the crystal.'), text: q('**Fluoride** vào thay **OH⁻**, tạo **fluorapatite**. Khoáng này **khó tan** hơn khi gặp acid.', '**Fluoride** takes the place of **OH⁻** and forms **fluorapatite**, which acid finds **harder to dissolve**.') },
              { svg: figHole, alt: q('Răng có lỗ sâu.', 'A tooth with a cavity.'), text: q('Thua mãi, men thủng thành **lỗ sâu**. Lúc ấy nước miếng **không vá nổi**, phải **đi trám**.', 'Lose for too long and a **cavity** opens. Saliva **cannot fill it**; a **dentist** must.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài coi men là khoáng tinh khiết. Thật ra trong men có chút carbonate, nên nó tan dễ hơn hydroxyapatite tinh khiết.', 'We treat enamel as pure mineral. It really holds some carbonate, so it dissolves more easily than pure hydroxyapatite.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lúc này acid đang thắng, hay khoáng đang quay về?', 'Ask: is acid winning right now, or is mineral coming back?') },
        keyPoints: [
          { svg: figBalance, alt: q('Hai chiều.', 'Both ways.'), text: q('Men luôn vừa tan vừa kết lại.', 'Enamel is always dissolving and re-forming.') },
          { svg: figSaliva, alt: q('Cần khoảng nghỉ.', 'Teeth need breaks.'), text: q('Nước miếng cần thời gian để đắp lại.', 'Saliva needs time to rebuild.') },
          { svg: figF, alt: q('Fluoride giúp bền.', 'Fluoride toughens.'), text: q('Fluoride làm men khó tan trong acid hơn.', 'Fluoride makes enamel harder for acid to dissolve.') }
        ],
        links: [
          { lesson: 'c11-equilibrium', note: q('Con đã biết cân bằng dịch chuyển khi một chất bị lấy bớt. Ở đây H⁺ lấy bớt OH⁻ và phosphate.', 'You know equilibrium shifts when something is removed. Here H⁺ removes OH⁻ and phosphate.') },
          { lesson: 'c11-ph', note: q('Con đã biết pH giảm nghĩa là H⁺ tăng. Mốc 5,5 cho biết khi nào men bắt đầu thua.', 'You know a lower pH means more H⁺. The 5.5 mark shows when enamel starts to lose.') }
        ]
      },
      practice: {
        questions: [
          mc('c11en-p1', 'find-error',
            q('Bạn khoe: “Uống nước cam xong mình đánh răng liền, chà thật kĩ cho hết acid.” Nhầm ở đâu?', 'A friend boasts, “Right after orange juice I brush hard to get rid of the acid.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Men vừa gặp acid thì cứng lên hay mềm đi?', 'Does acid leave enamel harder or softer?')],
              [q('Phải chà bằng nước nóng', 'You should brush with hot water'), q('Nhiệt có trả khoáng về cho men không?', 'Does heat put mineral back?')],
              [q('Nước cam không có acid, chỉ có nước ngọt mới có, nên uống nước cam cả ngày cũng chẳng ảnh hưởng gì tới răng', 'Orange juice has no acid, just fizzy drinks do, so sipping it all day long has no effect on teeth at all'), q('Vị chua cho biết trong đó có gì?', 'What does a sour taste tell you?')],
              [q('Lúc ấy men đang mềm, chà mạnh dễ mòn: súc nước rồi chờ', 'Enamel is soft just then and wears off: rinse with water and wait'), q('Cho nước miếng thời gian làm việc.', 'Give saliva time to do its work.'), true]
            ],
            q('Nhiều nha sĩ khuyên chờ khoảng 30 phút. Dùng bàn chải mềm, chải nhẹ tay.', 'Many dentists suggest waiting about 30 minutes. Use a soft brush and a light hand.'),
            { svg: figP1, alt: q('Quả cam và bàn chải.', 'An orange and a toothbrush.') }),
          mc('c11en-p2', 'what-if',
            q('Một số thuốc làm miệng khô, nước miếng ra rất ít. Răng của người uống thuốc ấy sẽ thế nào?', 'Some medicines dry the mouth so that little saliva flows. What happens to the teeth of someone taking them?'),
            [
              [q('Trắng và bền hơn', 'Whiter and stronger'), q('Ai chở calcium tới cho men?', 'What brings calcium to enamel?')],
              [q('Không khác gì', 'No different'), q('Nước miếng chỉ để nuốt thôi sao?', 'Is saliva just for swallowing?')],
              [q('Dễ sâu hơn, vì thiếu thứ rửa acid và chở khoáng', 'Decay comes more easily, with less to rinse acid and carry mineral'), q('Cân bằng mất người đứng về phía răng.', 'The balance loses its helper.'), true],
              [q('Răng khô thì vi khuẩn chết hết, nên người khô miệng không bao giờ cần đánh răng hay đi khám răng nữa', 'In a dry mouth all germs die, so people with one never need to brush their teeth or see a dentist again'), q('Mảng bám có còn dính trên răng không?', 'Is plaque still stuck to the teeth?')]
            ],
            q('Đừng tự bỏ thuốc. Hãy hỏi bác sĩ, uống nước thường xuyên, dùng kem có fluoride và khám răng đều.', 'Never stop a medicine on your own. Ask the doctor, sip water, use fluoride paste and see a dentist regularly.'),
            { svg: figP2, alt: q('Giọt nước miếng bị gạch.', 'A drop of saliva crossed out.') }),
          mc('c11en-p3', 'explain',
            q('Lớp men có fluoride thay chỗ OH⁻ lại chịu acid giỏi hơn. Vì sao?', 'Enamel with fluoride in place of OH⁻ stands up to acid better. Why?'),
            [
              [q('Fluoride làm răng dày gấp đôi', 'Fluoride makes teeth twice as thick'), q('Nó đổi bề dày hay đổi thành phần?', 'Does it change thickness or make-up?')],
              [q('Bớt OH⁻ cho H⁺ bắt, tinh thể lại khít hơn', 'Less OH⁻ for H⁺ to grab, and a tighter crystal'), q('Tan khó hơn thì chịu được pH thấp hơn.', 'Harder to dissolve means it stands a lower pH.'), true],
              [q('Fluoride có vị ngọt', 'Fluoride tastes sweet'), q('Vị có liên quan tới độ tan không?', 'Does taste affect how it dissolves?')],
              [q('Fluoride là một acid rất mạnh, mà hai acid gặp nhau thì đánh nhau nên không còn acid nào ăn được răng', 'Fluoride is a very strong acid, and two acids fight when they meet, so none is left to attack the tooth'), q('Ion F⁻ trong kem có phải là acid mạnh không?', 'Is the F⁻ ion in toothpaste a strong acid?')]
            ],
            q('Nhiều nơi còn cho một chút fluoride vào nước máy để cả vùng ít sâu răng.', 'Some places add a little fluoride to tap water so that a whole town has less decay.'),
            { svg: figP3, alt: q('Ion fluoride và ion H⁺.', 'A fluoride ion and an H⁺ ion.') }),
          {
            id: 'c11en-p4', type: 'numeric', kind: 'compute',
            prompt: q('Hydroxyapatite Ca₁₀(PO₄)₆(OH)₂ có khối lượng mol 1004 g/mol, còn Ca là 40 g/mol. Trong 502 g chất này có bao nhiêu gam calcium?', 'Hydroxyapatite, Ca₁₀(PO₄)₆(OH)₂, has a molar mass of 1004 g/mol; Ca is 40 g/mol. How many grams of calcium are in 502 g of it?'),
            figure: { svg: figP4, alt: q('Chiếc răng và cái cân.', 'A tooth and a balance.') },
            answer: 200, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 20, feedback: q('Con mới tính một nguyên tử Ca. Công thức có mấy?', 'You counted one Ca atom. How many does the formula have?') },
              { value: 400, feedback: q('Đó là lượng Ca trong cả một mol.', 'That is the calcium in a whole mole.') }
            ],
            wrongFeedback: q('502 g là mấy phần của một mol?', 'What part of a mole is 502 g?'),
            hint: q('Nửa mol. Một mol có 10 × 40 g calcium.', 'Half a mole. One mole holds 10 × 40 g of calcium.'),
            explain: q('Gần bốn phần mười men răng là calcium. Xương cũng dùng khoáng này nhưng xen nhiều protein nên dẻo hơn.', 'Nearly four tenths of enamel is calcium. Bone uses the same mineral with plenty of protein, so it is less brittle.')
          },
          {
            id: 'c11en-p5', type: 'order', kind: 'predict',
            prompt: q('Từ miếng bánh tới lúc răng được đắp lại: xếp thứ tự.', 'From a bite of cake to a mended tooth: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đường từ bánh ngấm vào mảng bám', 'Sugar from cake soaks into plaque') },
              { text: q('Vi khuẩn ăn đường, thải acid', 'Germs eat the sugar and give off acid') },
              { text: q('pH tụt, khoáng trong men tan bớt', 'pH drops and some mineral dissolves') },
              { text: q('Nước miếng rửa acid, khoáng kết lại', 'Saliva clears the acid and mineral settles back') }
            ],
            wrongFeedback: q('Vi khuẩn phải có thức ăn trước.', 'Germs need food first.'),
            hint: q('Đường, acid, tan, kết lại.', 'Sugar, acid, loss, repair.'),
            explain: q('Vòng này chạy lại sau mỗi lần ăn đồ ngọt.', 'The cycle runs again after each sweet snack.')
          },
          mc('c11en-p6', 'compute',
            q('Kem đánh răng có 1,4 mg fluoride trong mỗi gam. Một lượng cỡ hạt đậu nặng 0,25 g. Trong đó có bao nhiêu mg fluoride?', 'A toothpaste has 1.4 mg of fluoride in each gram. A pea-sized blob weighs 0.25 g. How many mg of fluoride is that?'),
            [
              [q('0,35 mg', '0.35 mg'), q('1,4 nhân 0,25.', '1.4 times 0.25.'), true],
              [q('1,65 mg', '1.65 mg'), q('Con cộng mg với g. Hai thứ ấy cộng được không?', 'You added mg to g. Can those be added?')],
              [q('5,6 mg', '5.6 mg'), q('Con chia. Chưa tới 1 g mà nhiều hơn cả 1 g sao?', 'You divided. Can less than 1 g hold more than 1 g does?')],
              [q('1,15 mg', '1.15 mg'), q('Con trừ. Phép trừ này không có nghĩa gì ở đây.', 'You subtracted. That has no meaning here.')]
            ],
            q('Trẻ dưới 3 tuổi chỉ cần một vệt cỡ hạt gạo. Nhổ bọt ra, đừng nuốt kem.', 'Children under 3 need just a smear the size of a rice grain. Spit it out; do not swallow.'),
            { svg: figP6, alt: q('Ống kem đánh răng.', 'A tube of toothpaste.') })
        ]
      },
      apply: {
        intro: q('Bình sữa ban đêm, bãi cát, và mẹo chà răng bằng chanh.', 'A bottle at night, a sandy beach, and a lemon trick.'),
        questions: [
          mc('c11en-a1', 'real-world',
            q('Em bé nhà con quen ngậm bình sữa ngủ cả đêm. Răng cửa em có vệt trắng đục sát nướu. Con làm gì?', 'The baby in your family falls asleep each night with a milk bottle. There are chalky white marks on the front teeth near the gum. What do you do?'),
            [
              [q('Chỉ vệt trắng cho ba mẹ, xin cho em đi khám răng sớm', 'Show your parents the marks and ask for a dental visit soon'), q('Vệt trắng là lúc men mất khoáng, còn kịp cứu.', 'White marks mean lost mineral, and there is still time.'), true],
              [q('Kệ, vì răng sữa đằng nào cũng rụng, có sâu hết cả hàm thì răng mới mọc lên sau này vẫn đẹp như thường', 'Leave it, as milk teeth fall out anyway, and even if they all rot the new ones will come in perfectly'), q('Răng sữa sâu có làm em đau và nhiễm trùng không?', 'Can rotten milk teeth hurt and get infected?')],
              [q('Đổi sang nước ngọt', 'Switch to a fizzy drink'), q('Nước ngọt có đường và acid không?', 'Does a fizzy drink have sugar and acid?')],
              [q('Chà mạnh cho hết trắng', 'Scrub until the white goes'), q('Chà có trả khoáng về không?', 'Does scrubbing put mineral back?')]
            ],
            q('Sữa cũng có đường. Lúc ngủ nước miếng ra ít, sữa đọng quanh răng cả đêm. Nên cho bú xong, lau răng rồi mới ngủ.', 'Milk has sugar too. Saliva slows in sleep, and milk pools round the teeth all night. Feed first, wipe the teeth, then sleep.'),
            { svg: figA1, alt: q('Bình sữa.', 'A baby’s bottle.') }),
          mc('c11en-a2', 'connect',
            q('Sóng cuốn cát khỏi bãi biển, dòng nước khác lại chở cát tới. Nhìn từ năm này qua năm khác, bãi vẫn rộng như cũ. Giống điều gì trong bài?', 'Waves carry sand off a beach while another current brings sand in. Year after year the beach looks just as wide. What in the lesson is this like?'),
            [
              [q('Vi khuẩn ăn đường', 'Germs eating sugar'), q('Bãi biển có đang làm ra acid không?', 'Is the beach making acid?')],
              [q('Lỗ sâu phải đi trám', 'A cavity that needs filling'), q('Bãi này có bị thủng mãi không?', 'Is this beach left with a hole for good?')],
              [q('Fluoride chen vào men', 'Fluoride getting into enamel'), q('Có loại cát mới bền hơn không?', 'Is there a new, tougher kind of sand?')],
              [q('Phần mất đi được bù đúng bằng ấy nên trông như không có gì xảy ra', 'What is lost is made up in equal measure, so nothing seems to happen'), q('Bớt nguồn chở tới là bãi lở ngay.', 'Cut the supply and the beach shrinks.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bãi cát hẹp đi vẫn đắp lại được. Men đã thủng thành lỗ thì không tự đầy.', 'The picture breaks at one point: a shrunken beach can be refilled. Enamel with a hole cannot fill itself.'),
            { svg: figA2, alt: q('Đụn cát và sóng.', 'A sand bank and waves.') }),
          {
            id: 'c11en-a3', type: 'open', kind: 'explain',
            prompt: q('Trên mạng có người dạy chà răng mỗi ngày bằng chanh trộn muối nở cho trắng. Chị con định làm thử. Con nói gì với chị?', 'Someone online says to scrub your teeth daily with lemon and baking soda to whiten them. Your older sister wants to try. What do you tell her?'),
            figure: { svg: figA3, alt: q('Chanh và hộp muối nở.', 'A lemon and a box of baking soda.') },
            points: [
              q('Nói về acid: nước chanh có pH khoảng 2, làm men tan ra.', 'Acid: lemon juice is about pH 2 and dissolves enamel.'),
              q('Nói về chà: men đang mềm mà chà thì mòn, mòn rồi không mọc lại.', 'Scrubbing: softened enamel wears off and does not grow back.'),
              q('Đưa cách khác: kem có fluoride, bàn chải mềm, muốn trắng thì hỏi nha sĩ.', 'Offer a better way: fluoride paste, a soft brush, and a dentist for whitening.')
            ],
            model: q('Chị khoan làm nha. Nước chanh chua cỡ pH 2, nó hoà tan men răng đó. Men mềm ra mà chị còn chà nữa là mòn luôn, không mọc lại được. Mòn men thì lộ lớp vàng bên trong, răng còn vàng hơn, lại ê buốt. Chị dùng kem có fluoride với bàn chải mềm, muốn trắng thì hỏi nha sĩ.', 'Please hold on. Lemon juice is about pH 2, and it dissolves enamel. Scrub while it is soft and the enamel wears off for good. Then the yellow layer inside shows, so teeth look yellower and ache with cold. Use fluoride paste and a soft brush, and ask a dentist about whitening.'),
            explain: q('Trắng lên vài hôm đầu là do lớp men ngoài bị bào đi. Đó là lấy răng ra trả giá.', 'Any whiteness in the first days comes from grinding off the outer enamel. You are paying with your teeth.')
          }
        ],
        mission: q('Cho một vỏ trứng vào ly giấm, một vỏ vào ly nước, để qua đêm. Vỏ trứng là khoáng khác nhưng cũng tan trong acid. Đoán trước: sáng mai sờ vào hai vỏ khác nhau thế nào? Rửa tay sau khi làm.', 'Put one eggshell in vinegar and one in water overnight. Eggshell is a different mineral, but acid dissolves it too. Guess first: how will the two feel in the morning? Wash your hands after.')
      },
      review: {
        cards: [
          { id: 'c11en-r1', front: q('Men răng làm bằng khoáng gì?', 'What mineral is enamel?'), back: q('Hydroxyapatite.', 'Hydroxyapatite.') },
          { id: 'c11en-r2', front: q('Acid làm gì với men?', 'What does acid do to enamel?'), back: q('Kéo cân bằng về phía tan.', 'It tips the balance towards loss.') },
          { id: 'c11en-r3', front: q('Ai đắp khoáng lại?', 'What puts mineral back?'), back: q('Nước miếng.', 'Saliva.') },
          { id: 'c11en-r4', front: q('Fluoride giúp thế nào?', 'How does fluoride help?'), back: q('Thay OH⁻, men khó tan hơn.', 'It replaces OH⁻, so enamel resists acid.') },
          { id: 'c11en-r5', front: q('Vì sao ăn vặt liên tục hại răng?', 'Why is constant snacking bad?'), back: q('Răng không có khoảng nghỉ.', 'Teeth get no break.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
