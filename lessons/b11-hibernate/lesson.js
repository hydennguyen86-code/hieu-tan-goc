/* Lesson: b11-hibernate — Gấu ngủ đông: giảm trao đổi chất, thân nhiệt, nước từ mỡ, dùng lại urea (Sinh học 11, trao đổi chất, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-hibernate/den-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e', FT = '#fde68a', SN = '#e0f2fe';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function face(x, y, shut) { return ball(x - 18, y - 18, 9, BR) + ball(x + 18, y - 18, 9, BR) + ball(x, y, 24, BR) + '<ellipse cx="' + x + '" cy="' + (y + 9) + '" rx="11" ry="8" fill="#fcd9b6"/>' + ball(x, y + 5, 3, INK) + (shut ? path('M' + (x - 13) + ',' + (y - 5) + ' H' + (x - 6) + ' M' + (x + 6) + ',' + (y - 5) + ' H' + (x + 13), WH, 3) : ball(x - 9, y - 5, 3, WH) + ball(x + 9, y - 5, 3, WH)); }
  function lying(x, y) { return '<ellipse cx="' + (x + 10) + '" cy="' + y + '" rx="38" ry="22" fill="' + BR + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x - 30, y - 12, 6, BR) + ball(x - 24, y + 4, 15, BR) + path('M' + (x - 32) + ',' + (y + 2) + ' H' + (x - 25), WH, 3); }
  function heart(x, y, k, c) { return '<path d="M' + x + ',' + (y - 6 * k) + ' Q' + (x - 6 * k) + ',' + (y - 16 * k) + ' ' + (x - 14 * k) + ',' + (y - 9 * k) + ' Q' + (x - 19 * k) + ',' + (y + 2 * k) + ' ' + x + ',' + (y + 14 * k) + ' Q' + (x + 19 * k) + ',' + (y + 2 * k) + ' ' + (x + 14 * k) + ',' + (y - 9 * k) + ' Q' + (x + 6 * k) + ',' + (y - 16 * k) + ' ' + x + ',' + (y - 6 * k) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 11) + ' Q' + (x + 11) + ',' + (y + 4) + ' ' + x + ',' + (y + 8) + ' Q' + (x - 11) + ',' + (y + 4) + ' ' + x + ',' + (y - 11) + ' Z" fill="#93c5fd" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card('<path d="M54,104 Q58,22 104,20 Q152,22 156,104 Z" fill="' + SN + '" stroke="' + INK + '" stroke-width="3"/>' + lying(102, 78) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figFat = mid(face(82, 60, false) + ball(132, 42, 8, RD) + ball(148, 60, 8, RD) + ball(130, 76, 8, RD) + path('M54,102 H110', FT, 10));
  var figHeart = mid(heart(74, 48, 1.3, '#fca5a5') + path('M108,36 H118 L122,24 L128,48 L132,36 H138 L142,24 L148,48 L152,36 H156', RD, 3) + path('M56,92 H118 L122,80 L128,104 L132,92 H156', BL, 3));
  var figMeta = mid([0, 1, 2, 3].map(function (i) { return rect(62, 84 - 20 * i, 30, 18, OR, 2); }).join('') + rect(120, 84, 30, 18, '#93c5fd', 2) + path('M54,106 H158', INK, 4));

  /* learning part 2 */
  var figTemp = mid(rect(66, 18, 16, 66, WH, 8) + ball(74, 92, 12, RD) + path('M74,84 V40', RD, 6) + rect(126, 18, 16, 66, WH, 8) + ball(134, 92, 12, BL) + path('M134,84 V78', BL, 6));
  var figBurn = mid(rect(56, 44, 34, 36, FT, 6) + path('M98,62 H112 M105,54 L113,62 L105,70', DG, 4) + drop(136, 42) + ball(128, 86, 8, DG) + ball(142, 86, 8, RD) + ball(114, 86, 8, RD));
  var figUrea = mid(path('M104,22 Q148,26 146,66 M137,58 L146,68 L154,57', GN, 5) + path('M130,96 Q74,112 62,70 M55,81 L62,68 L73,77', GN, 5) + ball(78, 38, 11, YL) + rect(94, 54, 24, 22, '#f87171', 5));

  /* learning part 3 */
  var figMuscle = mid(rect(58, 54, 90, 16, '#f1f5f9', 8) + ball(58, 52, 9, '#f1f5f9') + ball(58, 72, 9, '#f1f5f9') + ball(148, 52, 9, '#f1f5f9') + ball(148, 72, 9, '#f1f5f9') + path('M92,98 L102,108 L122,86', GN, 6));
  var figStudy = mid(rect(56, 66, 96, 16, '#bae6fd', 4) + path('M62,82 V102 M146,82 V102', INK, 5) + ball(72, 54, 10, '#fcd9b6') + rect(86, 50, 60, 15, WH, 6) + path('M128,16 L132,26 L142,30 L132,34 L128,44 L124,34 L114,30 L124,26 L128,16', '#eab308', 4));

  /* questions */
  var figC1 = card('<path d="M54,104 Q58,22 104,20 Q152,22 156,104 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>' + lying(100, 80) + path('M150,22 L128,44', YL, 8) + sep(172) + ques(286, 84), 126);
  var figC2 = card(lying(92, 50) + '<ellipse cx="132" cy="98" rx="13" ry="8" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP1 = card(face(104, 66, true) + sep(172) + ques(286, 84), 126);
  var figP2 = card('<ellipse cx="104" cy="70" rx="40" ry="13" fill="' + BR + '" stroke="' + INK + '" stroke-width="3"/>' + ball(68, 58, 12, BR) + path('M86,82 V102 M122,82 V102', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP3 = card(face(84, 74, false) + ball(140, 32, 12, YL) + path('M120,100 H154', SN, 9) + sep(172) + ques(286, 84), 126);
  var figP4 = card(heart(104, 62, 2.1, '#fca5a5') + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(face(104, 48, true) + rect(62, 88, 84, 14, DG, 3) + sep(172) + ques(286, 84), 126);
  var figA1 = card('<path d="M66,84 Q70,42 104,40 Q138,42 142,84 Z" fill="#65a30d" stroke="' + INK + '" stroke-width="3"/>' + path('M58,86 H150', INK, 5) + path('M88,82 L96,58 H114 L122,82', '#3f6212', 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(78, 18, 52, 90, INK, 8) + rect(84, 28, 40, 66, '#334155', 3) + rect(92, 52, 20, 14, WH, 2) + rect(94, 54, 6, 10, RD, 1, RD, 1) + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(104, 64, 36, WH) + ball(104, 64, 22, SN) + path('M54,34 V96 M156,34 V96', DG, 5) + sep(172) + ques(286, 84), 126);
  var figSummary = figMeta;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-hibernate',
    version: 1,
    minutes: 45,
    summary: q('Gấu ngủ đông hạ nhịp tim và trao đổi chất còn khoảng một phần tư, thân vẫn ấm. Nó sống nhờ mỡ, dùng lại nitơ của urea để giữ cơ.', 'A hibernating bear cuts heartbeat and metabolism to about a quarter yet stays warm. It lives on fat and reuses urea nitrogen to keep muscle.'),
    terms: [q('ngủ đông', 'hibernation'), q('trao đổi chất', 'metabolism'), q('thân nhiệt', 'body temperature'), q('urea', 'urea')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Lớp học Online', verified: '2026-12-27', title: q('Vì sao gấu ngủ đông?', 'Why bears hibernate (Vietnamese)'), url: 'https://www.youtube.com/watch?v=C08KmqJ7KGA' },
      { kind: 'video', lang: 'en', source: 'Sketched Science', verified: '2026-12-27', title: q('Gấu sống cả mùa đông không ăn thế nào? (tiếng Anh)', 'How do bears survive all winter without eating?'), url: 'https://www.youtube.com/watch?v=8TFdnj9Nu-Q' }
    ],
    steps: {
      hook: {
        scenario: q('Nam bị sốt, nằm trên giường có một tuần mà lúc dậy chân run, leo cầu thang muốn không nổi. Tối đó Nam coi phim: con gấu nằm trong hang sáu tháng, không ăn, không uống, không đi vệ sinh. Mùa xuân tới, nó đứng dậy, bước ra tuyết như không có gì.', 'Nam had a fever and spent just a week in bed, yet his legs shook and he could barely climb the stairs. That night he saw a film: a bear lay in its den for six months without eating, drinking or going to the toilet. In spring it got up and strolled out into the snow as if nothing had happened.'),
        prompt: q('Con gấu làm cách nào vậy?', 'How does the bear manage it?'),
        figure: { svg: figHook, alt: q('Gấu nằm trong hang phủ tuyết.', 'A bear lying in a snowy den.') },
        options: [
          { text: q('Nó đông cứng lại rồi rã đông', 'It freezes solid, then thaws') },
          { text: q('Nó lén ra ngoài ăn ban đêm', 'It sneaks out to eat at night') },
          { text: q('Nó hạ mọi hoạt động và dùng lại chất thải', 'It turns everything down and reuses its waste') }
        ],
        answer: 2,
        reveal: q('Nó hạ mọi hoạt động và dùng lại chất thải. Tim đập chậm, hơi thở thưa, cơ thể đốt năng lượng ít hẳn. Kho mỡ mùa thu đủ nuôi nó tới xuân. Thứ mà mình thải ra theo nước tiểu, nó biết đem làm lại thành protein.', 'It turns everything down and reuses its waste. The heart slows, breaths are few and the body burns far less energy. Its autumn fat lasts until spring. And what we flush away in urine, it turns back into protein.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-hibernate/den-lab',
        tasks: [
          { id: 'b11hn-t1', auto: true, text: q('Mở Tốn hay đỡ tốn mỡ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Saving or burning fat. Get 4 cases right on the first guess.') },
          { id: 'b11hn-t2', auto: true, text: q('Mở Giấc ngủ của mình. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Sleep, ours and theirs. Get 4 cases right on the first guess.') },
          { id: 'b11hn-t3', auto: false, text: q('Đếm nhịp tim của con trong một phút lúc ngồi yên, rồi đếm lại sau khi nhảy tại chỗ một phút. Chênh nhau bao nhiêu? Rồi đánh dấu.', 'Count your heartbeats for one minute sitting still, then again after a minute of jumping. What is the difference? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Chế độ tiết kiệm', 'Saving mode'), items: [
              { svg: figFat, alt: q('Mặt gấu, mấy trái đỏ và một lớp mỡ.', 'A bear’s face, red berries and a layer of fat.'), text: q('Mùa thu, gấu ăn **gần như suốt ngày**, tích một lớp **mỡ dày**. Đó là toàn bộ năng lượng cho mùa đông.', 'In autumn a bear eats **almost all day** and lays down **thick fat**. That is all its energy for winter.') },
              { svg: figHeart, alt: q('Đường nhịp tim dày và đường nhịp tim thưa.', 'A busy heartbeat line and a sparse one.'), text: q('Vào hang, tim đang **55 lần mỗi phút** có lúc chỉ còn **9 lần**. Hơi thở cũng thưa hẳn.', 'In the den, a heart that beat **55 times a minute** may drop to **9**. Breathing becomes rare too.') },
              { svg: figMeta, alt: q('Bốn ô cam bên trái, một ô xanh bên phải.', 'Four orange blocks on the left, one blue on the right.'), text: q('**Trao đổi chất** chỉ còn khoảng **một phần tư** lúc nghỉ bình thường. Mỡ nhờ vậy cháy rất chậm.', '**Metabolism** falls to about **one quarter** of normal rest. So the fat burns very slowly.') }
          ] },
          { type: 'check', question: mc('b11hn-c1', 'predict',
            q('Mấy nhà khoa học rón rén chui vô hang gấu đang ngủ đông, lỡ làm rơi cái đèn. Chuyện gì dễ xảy ra?', 'Scientists creep into the den of a hibernating bear and drop a torch. What may well happen?'),
            [
              [q('Không sao, gấu ngủ say như chết tới mùa xuân', 'Nothing, it sleeps like a stone until spring'), q('Người gấu còn ấm hay lạnh ngắt?', 'Is its body still warm or ice cold?')],
              [q('Gấu tỉnh dậy, có khi chồm lên', 'The bear wakes and may lunge'), q('Thân gấu vẫn ấm nên nó tỉnh lại khá nhanh.', 'Its body stays warm, so it can wake fairly quickly.'), true],
              [q('Gấu vỡ ra như cục đá', 'It shatters like ice'), q('Gấu có đông cứng thật không?', 'Is the bear truly frozen?')],
              [q('Gấu ngáp một cái, hỏi mấy giờ rồi, xin thêm năm phút nữa rồi trùm mền ngủ tiếp', 'It yawns, asks the time, begs for five more minutes and pulls the blanket back over its head'), q('Gấu có biết nói không?', 'Can bears talk?')]
            ],
            q('Vì vậy người ta phải bắn thuốc mê trước khi đo đạc trong hang.', 'So researchers sedate a bear before measuring it in its den.'),
            { svg: figC1, alt: q('Hang gấu có tia đèn chiếu vào.', 'A den with a torch beam.') }) },
          { type: 'chain', title: q('Ấm, đủ nước, không phí', 'Warm, watered, no waste'), items: [
              { svg: figTemp, alt: q('Hai nhiệt kế, một cao một rất thấp.', 'Two thermometers, one high and one very low.'), text: q('Thân gấu vẫn **30–36 °C**. Nhiều loài nhỏ thì khác: **sóc đất** lạnh xuống **gần 0 °C**.', 'A bear stays at **30–36 °C**. Many small animals differ: a **ground squirrel** cools to **nearly 0 °C**.') },
              { svg: figBurn, alt: q('Cục mỡ, mũi tên, giọt nước và phân tử CO₂.', 'A lump of fat, an arrow, a drop and a CO₂ molecule.'), text: q('Đốt mỡ cho **năng lượng**, CO₂ và cả **nước**. Nhờ vậy gấu **không cần uống**.', 'Burning fat gives **energy**, CO₂ and **water** as well. So the bear **needs no drink**.') },
              { svg: figUrea, alt: q('Mũi tên vòng giữa chấm vàng và miếng thịt đỏ.', 'Arrows circling a yellow dot and red muscle.'), text: q('**Urea** không bị thải ra ngoài. Vi khuẩn ruột và gan gấu giúp **lấy lại nitơ** để làm **protein**.', '**Urea** is not passed out. Gut bacteria and the liver help **recover its nitrogen** to build **protein**.') }
          ] },
          { type: 'check', question: mc('b11hn-c2', 'explain',
            q('Sóc đất hạ thân nhiệt xuống gần 0 °C, còn gấu thì không. Vì sao con nhỏ lại phải hạ sâu như vậy?', 'Ground squirrels cool to nearly 0 °C, while bears do not. Why must the small animal go so low?'),
            [
              [q('Vì sóc thích lạnh', 'Squirrels like the cold'), q('Vậy sao nó đào hang sâu tránh gió?', 'Then why does it dig deep out of the wind?')],
              [q('Vì sóc không có tim', 'Squirrels have no heart'), q('Con thú nào sống mà không có tim?', 'What mammal lives without one?')],
              [q('Thân nhỏ mất nhiệt nhanh, mỡ lại ít; cố giữ ấm thì cạn mỡ sớm', 'A small body loses heat fast and carries little fat; staying warm would empty it early'), q('Càng nhỏ thì da càng nhiều so với khối lượng.', 'The smaller the body, the more skin for its mass.'), true],
              [q('Vì cái mền của sóc quá nhỏ, che được đầu thì hở đuôi nên nó bỏ cuộc luôn', 'Its blanket is too small: cover the head and the tail sticks out, so in the end it just gives up'), q('Sóc có đắp mền không?', 'Do squirrels use blankets?')]
            ],
            q('Vì vậy chuột chù phải ăn gần như suốt ngày đêm.', 'That is why tiny shrews eat almost day and night.'),
            { svg: figC2, alt: q('Con gấu lớn và con thú nhỏ.', 'A big bear and a small animal.') }) },
          { type: 'chain', title: q('Bài học từ con gấu', 'What the bear teaches'), items: [
              { svg: figMuscle, alt: q('Khúc xương và dấu tích.', 'A bone and a tick.'), text: q('Nằm cả mùa mà **cơ và xương** gấu hao rất ít. Người nằm lâu thì **teo cơ, loãng xương**.', 'After a season lying down, a bear loses little **muscle or bone**. People in bed for long **waste both**.') },
              { svg: figStudy, alt: q('Người nằm trên giường và một ngôi sao.', 'A person in bed and a star.'), text: q('Nhà khoa học tìm cách học theo, để giúp **người bệnh nằm lâu** và **phi hành gia** bay xa.', 'Scientists want to copy it to help **patients in long bed rest** and **astronauts** on far trips.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài lấy gấu đen làm mẫu. Mỗi loài ngủ đông một kiểu, và cách gấu dùng lại urea còn đang nghiên cứu.', 'We use the black bear as our model. Each species hibernates in its own way, and urea reuse is still being studied.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: con vật này đang tiết kiệm cái gì, và lấy năng lượng từ đâu?', 'Ask: what is this animal saving, and where does its energy come from?') },
        keyPoints: [
          { svg: figMeta, alt: q('Trao đổi chất còn khoảng một phần tư.', 'Metabolism falls to about a quarter.'), text: q('Nhờ vậy kho mỡ đủ tới xuân.', 'So the fat lasts until spring.') },
          { svg: figBurn, alt: q('Đốt mỡ cho năng lượng và nước.', 'Burning fat gives energy and water.'), text: q('Khỏi cần ăn uống.', 'No meals or drinks needed.') },
          { svg: figUrea, alt: q('Nitơ của urea được dùng lại.', 'Nitrogen in urea is reused.'), text: q('Cơ và xương ít bị hao.', 'Little muscle or bone is lost.') }
        ],
        links: [
          { lesson: 'b11-exchange', note: q('Con đã biết cơ thể luôn trao đổi chất và năng lượng với bên ngoài. Con gấu ngủ đông gần như đóng cửa, sống bằng kho có sẵn.', 'You know a body always trades matter and energy with the outside. A hibernating bear nearly shuts the door and lives on its stores.') }
        ]
      },
      practice: {
        questions: [
          mc('b11hn-p1', 'find-error',
            q('Bạn nói: “Ngủ đông là ngủ một giấc, chỉ dài hơn mình thôi.” Nhầm ở đâu?', 'A friend says, “Hibernation is a sleep like ours, just longer.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đêm con ngủ, tim có đập chậm đi năm sáu lần không?', 'Does your heart beat five or six times slower at night?')],
              [q('Phải nói là ngắn hơn mình', 'It should say shorter'), q('Từ cuối thu tới đầu xuân là mấy tháng?', 'How many months from late autumn to early spring?')],
              [q('Phải nói là gấu giả vờ ngủ để khỏi rửa chén', 'It should say bears pretend, to skip the washing-up'), q('Ai rửa chén trong rừng?', 'Who washes dishes in the forest?')],
              [q('Cả cơ thể chuyển sang chế độ tiết kiệm, khác hẳn giấc ngủ mỗi đêm', 'The whole body switches to saving mode, quite unlike a night’s sleep'), q('Tim, hơi thở và việc đốt năng lượng cùng hạ xuống.', 'Heartbeat, breathing and energy use all go down.'), true]
            ],
            q('Có loài ra khỏi trạng thái ngủ đông mà não còn phải… ngủ bù.', 'Some species come out of hibernation and still need to catch up on sleep.'),
            { svg: figP1, alt: q('Mặt gấu nhắm mắt.', 'A bear’s face with closed eyes.') }),
          mc('b11hn-p2', 'what-if',
            q('Giả sử mùa thu mất mùa trái rừng, con gấu vào hang mà vẫn gầy nhom. Chuyện gì dễ xảy ra?', 'Suppose the berries fail in autumn and a bear enters its den still skinny. What is likely?'),
            [
              [q('Nó ngủ ngon hơn vì nhẹ bụng', 'It sleeps better on an empty tummy'), q('Suốt mùa đông nó lấy năng lượng ở đâu?', 'Where does its winter energy come from?')],
              [q('Nó tự làm ra mỡ từ không khí', 'It makes fat out of air'), q('Không khí có chứa mỡ không?', 'Is there fat in air?')],
              [q('Nó cạn năng lượng giữa mùa, phải ra ngoài hoặc chết đói', 'It runs out of energy midwinter and must come out or starve'), q('Không có kho dự trữ thì tiết kiệm mấy cũng không đủ.', 'With no store, no amount of saving is enough.'), true],
              [q('Nó gọi giao đồ ăn tới tận cửa hang, dặn thêm nhiều mật ong và đừng bấm chuông', 'It orders a delivery to the den with extra honey and a note not to ring the bell'), q('Gấu có điện thoại không?', 'Has the bear got a phone?')]
            ],
            q('Gấu cái thiếu mỡ thường không sinh con năm đó.', 'A female without enough fat usually has no cubs that year.'),
            { svg: figP2, alt: q('Con gấu gầy.', 'A thin bear.') }),
          mc('b11hn-p3', 'explain',
            q('Mùa đông ấm bất thường, gấu tỉnh dậy sớm cả tháng. Vì sao chuyện này đáng lo?', 'In an oddly warm winter, bears wake a month early. Why is that worrying?'),
            [
              [q('Gấu bị nóng quá', 'The bears get too hot'), q('Cuối đông có nóng tới mức đó không?', 'Is late winter that hot?')],
              [q('Vừa tỉnh là đốt năng lượng nhiều trở lại, mà cây trái chưa có gì ăn', 'Once awake it burns far more energy, while the plants offer no food yet'), q('Đói thì nó mò vào làng, dễ đụng độ với người.', 'Hungry, it wanders into villages and meets people.'), true],
              [q('Gấu quên cách ngủ', 'Bears forget how to sleep'), q('Mỗi năm nó có phải học lại không?', 'Must it relearn that each year?')],
              [q('Lông gấu rụng hết', 'All their fur drops out'), q('Mấy ngày ấm có làm rụng hết lông không?', 'Would a few warm days do that?')]
            ],
            q('Khí hậu đổi làm lệch nhịp giữa con vật và thức ăn của nó.', 'A changing climate puts animals out of step with their food.'),
            { svg: figP3, alt: q('Gấu mở mắt dưới nắng cuối đông.', 'A bear awake in late winter sun.') }),
          {
            id: 'b11hn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Lúc tỉnh, tim gấu đập 55 lần mỗi phút. Lúc ngủ đông chỉ còn 10 lần. Trong một ngày, tim đỡ đập bao nhiêu lần?', 'Awake, a bear’s heart beats 55 times a minute. In hibernation it is 10. How many beats are saved in one day?'),
            figure: { svg: figP4, alt: q('Trái tim lớn.', 'A large heart.') },
            answer: 64800, tolerance: 0, unit: q('lần', 'beats'),
            commonErrors: [
              { value: 2700, feedback: q('Đó là số lần đỡ được trong một giờ.', 'That is the saving in one hour.') },
              { value: 14400, feedback: q('Đó là số lần tim vẫn đập trong một ngày ngủ đông.', 'That is how often it still beats in a day of hibernation.') }
            ],
            wrongFeedback: q('Mỗi phút đỡ được bao nhiêu lần?', 'How many are saved each minute?'),
            hint: q('Nhân với số phút trong một giờ, rồi với số giờ trong một ngày.', 'Multiply by the minutes in an hour, then the hours in a day.'),
            explain: q('Có lúc giữa hai nhịp tim cách nhau rất lâu, nghe như tim đã ngừng.', 'At times the gap between beats is so long that it seems to have stopped.')
          },
          {
            id: 'b11hn-p5', type: 'order', kind: 'predict',
            prompt: q('Một năm của con gấu. Xếp thứ tự.', 'A year in the life of a bear. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Mùa thu, ăn gần như suốt ngày', 'Autumn: eating almost all day') },
              { text: q('Trời lạnh, chui vào hang', 'It turns cold: into the den') },
              { text: q('Giữa đông, sống nhờ đốt mỡ', 'Midwinter: living on fat') },
              { text: q('Mùa xuân, ra ngoài, gầy đi nhiều', 'Spring: out again, much thinner') }
            ],
            wrongFeedback: q('Mỡ phải có trước hay sau khi vào hang?', 'Must the fat come before or after the den?'),
            hint: q('Ăn, vào hang, đốt mỡ, ra ngoài.', 'Eat, den, burn, out.'),
            explain: q('Gấu con sinh ra ngay trong hang, giữa mùa đông.', 'Cubs are born right there in the den in midwinter.')
          },
          mc('b11hn-p6', 'compute',
            q('Con gấu nặng 120 kg lúc vào hang. Sau 180 ngày, nó sụt 30% khối lượng. Trung bình mỗi ngày nó mất bao nhiêu gam?', 'A bear weighs 120 kg on entering its den. After 180 days it has lost 30% of its mass. How many grams a day is that on average?'),
            [
              [q('200 g', '200 g'), q('Tính số kilôgam đã sụt, đổi ra gam, chia cho số ngày.', 'Find the kilograms lost, change to grams, divide by the days.'), true],
              [q('667 g', '667 g'), q('Con chia cả con gấu chứ không phải phần sụt.', 'You divided the whole bear, not the loss.')],
              [q('467 g', '467 g'), q('Con lấy phần còn lại để chia.', 'You used the part that remains.')],
              [q('20 g', '20 g'), q('Đếm lại số chữ số không.', 'Count the zeros again.')]
            ],
            q('Phần sụt chủ yếu là mỡ.', 'Most of what is lost is fat.'),
            { svg: figP6, alt: q('Gấu trên cái cân.', 'A bear on a scale.') })
        ]
      },
      apply: {
        intro: q('Con rùa nằm im, cái điện thoại sắp hết pin, và chị họ hay bỏ bữa.', 'A motionless turtle, a phone low on power and a cousin who skips meals.'),
        questions: [
          mc('b11hn-a1', 'real-world',
            q('Con rùa cảnh của bạn nằm im mấy ngày, không ăn, trời đang lạnh. Bạn nói: “Chắc nó chết rồi, đem chôn đi.” Con khuyên gì?', 'Your friend’s pet turtle has not moved or eaten for days in the cold. “It must be dead. Let us bury it,” they say. What do you advise?'),
            [
              [q('Khoan chôn: giữ chỗ kín gió, yên tĩnh rồi nhờ bác sĩ thú y coi', 'Wait: keep it sheltered and quiet, and have a vet look at it'), q('Bò sát gặp lạnh thì chậm hẳn lại, nhìn rất giống đã chết.', 'Cold slows reptiles so much that they can look dead.'), true],
              [q('Chôn liền kẻo hôi', 'Bury it before it smells'), q('Lỡ nó còn sống thì sao?', 'What if it is still alive?')],
              [q('Thả vô nước sôi cho ấm', 'Drop it in boiling water'), q('Nước sôi làm gì với da thịt?', 'What does boiling water do to flesh?')],
              [q('Lắc thật mạnh, vừa lắc vừa mở nhạc xập xình sát mai coi nó có chịu dậy nhảy không', 'Shake it hard with loud disco music by its shell and see if it gets up to dance'), q('Con bị bệnh mà bị lắc thì thấy sao?', 'How would you feel, shaken while ill?')]
            ],
            q('Rùa nằm im cũng có thể là đang bệnh, nên đừng tự đoán là nó ngủ đông.', 'A still turtle may also be ill, so do not just assume it is hibernating.'),
            { svg: figA1, alt: q('Con rùa rút vào mai.', 'A turtle in its shell.') }),
          mc('b11hn-a2', 'connect',
            q('Điện thoại sắp hết pin, chuyển qua chế độ siêu tiết kiệm: màn hình tối, tắt gần hết ứng dụng, nhưng cuộc gọi tới vẫn reo. Giống điều gì trong bài?', 'A phone low on power goes into ultra-saving mode: dim screen, almost every app shut, yet it still rings for a call. What in the lesson is this like?'),
            [
              [q('Gấu ăn no trước mùa đông', 'A bear feasting before winter'), q('Lúc này điện thoại đang được sạc không?', 'Is the phone being charged now?')],
              [q('Đốt mỡ sinh ra nước', 'Burning fat makes water'), q('Ở đây có tạo ra cái gì mới không?', 'Is anything new being made?')],
              [q('Con nhỏ mất nhiệt nhanh', 'Small animals losing heat fast'), q('Điện thoại to hay nhỏ có được nhắc tới không?', 'Is the size of the phone mentioned?')],
              [q('Mọi việc hạ xuống mức vừa đủ sống, mà vẫn phản ứng được khi có biến', 'Everything drops to the bare minimum, yet it can still react to trouble'), q('Tiết kiệm, chứ không tắt hẳn.', 'Saving, not switched off.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: điện thoại chỉ đứng yên, còn gấu vẫn sửa chữa cơ và xương của mình.', 'The picture breaks at one point: the phone merely idles, while a bear keeps repairing muscle and bone.'),
            { svg: figA2, alt: q('Điện thoại có biểu tượng pin yếu.', 'A phone with a low battery sign.') }),
          {
            id: 'b11hn-a3', type: 'open', kind: 'explain',
            prompt: q('Chị họ nói: “Cuối tuần chị ngủ đông: nằm hoài, khỏi ăn, cho ốm!” Mấy tuần nay chị hay bỏ bữa. Con nói gì?', 'Your cousin says, “This weekend I will hibernate: stay in bed, eat nothing and get thin!” She has been skipping meals for weeks. What do you say?'),
            figure: { svg: figA3, alt: q('Cái đĩa trống.', 'An empty plate.') },
            points: [
              q('Người không ngủ đông được: nhịn ăn thì mất cơ, chóng mặt, xỉu.', 'People cannot hibernate: without food we lose muscle, get dizzy and faint.'),
              q('Nói với chị là con lo, và nghe chị kể, không chê hình dáng.', 'Say you are worried, and listen, with no remarks on her looks.'),
              q('Báo người lớn chị tin; bỏ bữa nhiều tuần thì nên đi khám.', 'Tell an adult she trusts; weeks of skipped meals call for a doctor.')
            ],
            model: q('Con nói: “Chị ơi, gấu mới có cái chế độ đó, mình nhịn là cơ teo, đầu óc quay cuồng luôn. Em thấy chị bỏ bữa hoài, em lo lắm. Có chuyện gì buồn hả? Chị kể em nghe đi, hay hai chị em mình nói với dì, rồi đi bác sĩ hỏi cho chắc. Giờ xuống ăn với em miếng nha.”', 'I say, “That mode is for bears. When we starve, our muscles shrink and our heads spin. You keep skipping meals and I am worried. Is something making you sad? Tell me, or let us talk to your mum together and ask a doctor. Now come down and have a bite with me.”'),
            explain: q('Cơ thể mỗi người mỗi khác. Lo về cân nặng thì hỏi bác sĩ, đừng tự nhịn.', 'Every body is different. If weight worries you, ask a doctor; do not starve yourself.')
          }
        ],
        mission: q('Lấy hai ly nước ấm bằng nhau, một ly bọc khăn dày, một ly để trần. Mười lăm phút sau thử bằng ngón tay. Ly nào còn ấm? Hang và lớp mỡ giúp gấu kiểu nào?', 'Take two equal cups of warm water, one wrapped in a thick towel, one bare. Test with a finger after fifteen minutes. Which is still warm? How do a den and fat help a bear?')
      },
      review: {
        cards: [
          { id: 'b11hn-r1', front: q('Ngủ đông khác giấc ngủ đêm ở đâu?', 'How is hibernation unlike a night’s sleep?'), back: q('Tim, hơi thở, trao đổi chất hạ rất sâu.', 'Heart, breath and metabolism drop very low.') },
          { id: 'b11hn-r2', front: q('Gấu ngủ đông có lạnh ngắt không?', 'Is a hibernating bear ice cold?'), back: q('Không, thân vẫn 30–36 °C.', 'No, it stays at 30–36 °C.') },
          { id: 'b11hn-r3', front: q('Gấu lấy nước ở đâu suốt mùa đông?', 'Where does the bear get water all winter?'), back: q('Từ việc đốt mỡ.', 'From burning fat.') },
          { id: 'b11hn-r4', front: q('Vì sao cơ gấu ít teo?', 'Why does a bear lose so little muscle?'), back: q('Nitơ của urea được dùng lại làm protein.', 'Nitrogen from urea is reused for protein.') },
          { id: 'b11hn-r5', front: q('Người có nên nhịn ăn để “ngủ đông” không?', 'Should people starve to “hibernate”?'), back: q('Không, mình mất cơ và dễ xỉu.', 'No, we lose muscle and may faint.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
