/* Lesson: b12-coral — San hô: tảo cộng sinh, tẩy trắng khi nước nóng kéo dài, hồi phục, vai trò của rạn (Sinh học 12, quần xã sinh vật, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-coral/reef-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e', PK = '#f9a8d4', SEA = '#bae6fd', AL = '#84cc16';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function branch(x, y, c) { var d = 'M' + x + ',' + y + ' V' + (y - 58) + ' M' + x + ',' + (y - 18) + ' L' + (x - 18) + ',' + (y - 34) + ' V' + (y - 50) + ' M' + x + ',' + (y - 26) + ' L' + (x + 18) + ',' + (y - 42) + ' V' + (y - 56); return path(d, INK, 15) + path(d, c, 9); }
  function polyp(x, y, c) { return path('M' + (x - 14) + ',' + (y - 22) + ' Q' + (x - 24) + ',' + (y - 34) + ' ' + (x - 20) + ',' + (y - 44) + ' M' + (x - 5) + ',' + (y - 24) + ' V' + (y - 50) + ' M' + (x + 5) + ',' + (y - 24) + ' V' + (y - 50) + ' M' + (x + 14) + ',' + (y - 22) + ' Q' + (x + 24) + ',' + (y - 34) + ' ' + (x + 20) + ',' + (y - 44), INK, 5) + rect(x - 20, y - 26, 40, 32, c, 9); }
  function sun(x, y) { return ball(x, y, 11, YL); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(branch(74, 100, WH) + branch(130, 100, PK) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figPolyp = mid(polyp(104, 72, PK) + rect(70, 80, 68, 26, '#f5f5f4', 3));
  var figAlgae = mid(rect(60, 34, 88, 70, PK, 16) + ball(80, 56, 7, AL) + ball(104, 50, 7, AL) + ball(128, 58, 7, AL) + ball(86, 84, 7, AL) + ball(112, 80, 7, AL) + ball(132, 86, 7, AL));
  var figTrade = mid(ball(72, 62, 16, AL) + ball(138, 62, 19, PK) + path('M88,42 Q104,30 120,42 M110,41 L121,43 L121,31', OR, 4) + path('M120,84 Q104,96 88,84 M98,83 L87,83 L87,95', BL, 4));

  /* learning part 2 */
  var figHot = mid(rect(56, 52, 96, 54, SEA, 3) + ball(104, 82, 13, AL) + path('M97,75 L111,89 M111,75 L97,89', RD, 4) + path('M72,44 Q66,34 72,24 M104,44 Q98,34 104,24 M136,44 Q130,34 136,24', RD, 4));
  var figLeave = mid(branch(86, 104, WH) + ball(126, 34, 6, AL) + ball(144, 50, 6, AL) + ball(130, 68, 6, AL) + path('M112,88 L148,88 M139,80 L149,88 L139,96', DG, 4));
  var figReturn = mid(branch(62, 104, WH) + path('M96,62 H114 M106,54 L115,62 L106,70', GN, 4) + branch(148, 104, PK));

  /* learning part 3 */
  var figHome = mid(path('M56,106 H152', '#a8a29e', 6) + branch(80, 104, PK) + '<path d="M110,44 Q124,30 140,44 L152,34 V54 L140,44 Q124,58 110,44 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M116,82 Q126,72 138,82 L148,74 V90 L138,82 Q126,92 116,82 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>');
  var figHelp = mid(rect(58, 72, 92, 34, SEA, 3) + ball(104, 66, 13, OR) + path('M104,52 V38', DG, 4) + path('M120,30 L128,38 L144,20', GN, 6) + path('M70,90 H92 M116,90 H138', BL, 3));

  /* questions */
  var figC1 = card(rect(58, 28, 92, 78, '#1e293b', 4) + branch(104, 100, PK) + sep(172) + ques(286, 84), 126);
  var figC2 = card(polyp(104, 78, WH) + path('M66,92 H142', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP1 = card(branch(104, 102, WH) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(58, 82, 92, 22, '#a8a29e', 3) + '<path d="M72,46 Q92,28 114,46 L132,32 V60 L114,46 Q92,64 72,46 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>' + path('M78,26 L126,68 M126,26 L78,68', RD, 6) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(58, 40, 92, 66, SEA, 3) + sun(76, 22) + branch(104, 102, PK) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(92, 18, 18, 62, WH, 9) + rect(97, 38, 8, 46, RD, 2, RD, 1) + ball(101, 90, 14, RD) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(56, 28, 96, 74, SEA, 3) + ball(76, 50, 9, PK) + ball(104, 66, 9, PK) + ball(130, 46, 9, PK) + ball(128, 84, 9, PK) + ball(78, 84, 9, PK) + sep(172) + ques(286, 84), 126);
  var figA1 = card('<path d="M76,20 V74 Q76,96 96,98 H142 Q152,88 138,80 L108,70 V20 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + path('M100,84 L114,90 M112,78 L126,86', RD, 5) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(64, 50, 80, 54, '#fef3c7', 3) + '<path d="M56,50 L104,20 L152,50 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + rect(84, 68, 40, 24, DG, 5) + path('M94,62 Q90,58 94,56 M114,62 Q110,58 114,56', RD, 3) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(64, 76, 80, 28, '#d6a76a', 3) + branch(104, 76, PK) + sep(172) + ques(286, 84), 126);
  var figSummary = figTrade;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-coral',
    version: 1,
    minutes: 45,
    summary: q('San hô là động vật, sống nhờ tảo cộng sinh trong mình. Nước quá nóng nhiều tuần thì tảo bị đẩy ra, san hô trắng và đói. Mát lại sớm thì còn cứu được.', 'Coral is an animal fed by algae living inside it. After weeks of hot water the algae are pushed out, and it turns white and hungry. Cool soon and it can recover.'),
    terms: [q('san hô', 'coral'), q('tảo cộng sinh', 'symbiotic algae'), q('tẩy trắng san hô', 'coral bleaching'), q('cộng sinh', 'mutualism')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV Thời Tiết', verified: '2026-12-27', title: q('Nguy cơ tẩy trắng các rạn san hô', 'Coral reefs at risk of bleaching (Vietnamese)'), url: 'https://www.youtube.com/watch?v=DHsCJlPSJLo' },
      { kind: 'video', lang: 'en', source: 'Great Barrier Reef Foundation', verified: '2026-12-27', title: q('Tẩy trắng san hô là gì? (tiếng Anh)', 'What is coral bleaching?'), url: 'https://www.youtube.com/watch?v=ELBrybrYrGo' }
    ],
    steps: {
      hook: {
        scenario: q('Hè năm ngoái, Nam lặn ngắm rạn: nâu, tím, xanh, cá lượn đầy. Hè nay trở lại đúng chỗ cũ, cả mảng rạn trắng toát như phủ tuyết. Nam ngoi lên hỏi: “Ai đổ thuốc tẩy xuống biển vậy?”', 'Last summer Nam snorkelled over a reef: brown, purple, green, full of fish. This summer, at the same spot, whole patches are white as snow. Nam pops up and asks, “Who poured bleach into the sea?”'),
        prompt: q('Vì sao san hô hoá trắng?', 'Why did the coral turn white?'),
        figure: { svg: figHook, alt: q('Một nhánh san hô trắng cạnh một nhánh hồng.', 'A white coral branch beside a pink one.') },
        options: [
          { text: q('Có người đổ thuốc tẩy', 'Someone poured in bleach') },
          { text: q('Tuyết rơi xuống biển', 'Snow fell into the sea') },
          { text: q('Nó mất các tảo nhỏ sống trong mình', 'It lost the tiny algae living in it') }
        ],
        answer: 2,
        reveal: q('Nó mất các tảo nhỏ sống trong mình. Màu nâu, xanh của rạn phần nhiều là màu của tảo. Mùa này nước biển nóng bất thường suốt nhiều tuần, tảo và san hô không sống chung nổi nữa. Tảo đi rồi, thịt san hô trong veo, để lộ bộ xương đá vôi trắng.', 'It lost the tiny algae living in it. Most of a reef’s browns and greens are the algae’s colours. This season the sea stayed unusually hot for weeks, and algae and coral could no longer live together. With the algae gone, the coral’s flesh is clear and its white limestone skeleton shows.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-coral/reef-lab',
        tasks: [
          { id: 'b12sh-t1', auto: true, text: q('Mở Rạn mạnh hay yếu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stronger or weaker. Get 4 cases right on the first guess.') },
          { id: 'b12sh-t2', auto: true, text: q('Mở Đi lặn ngắm rạn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Visiting a reef. Get 4 cases right on the first guess.') },
          { id: 'b12sh-t3', auto: false, text: q('Tìm trên bản đồ một nơi ở Việt Nam có rạn san hô, như Côn Đảo, Nha Trang hay Phú Quốc. Nơi đó cách nhà con bao xa? Rồi đánh dấu.', 'Find on a map a place in Viet Nam with coral reefs, such as Con Dao, Nha Trang or Phu Quoc. How far is it from your home? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Con vật nuôi tảo', 'An animal that keeps algae'), items: [
              { svg: figPolyp, alt: q('Con san hô nhỏ có xúc tu, ngồi trên nền đá.', 'A small coral animal with tentacles on a stone base.'), text: q('San hô là **động vật**. Mỗi con bé xíu, có **xúc tu**, và tự xây **bộ xương đá vôi** dưới chân.', 'Coral is an **animal**. Each one is tiny, has **tentacles** and builds a **limestone skeleton** beneath itself.') },
              { svg: figAlgae, alt: q('Lớp thịt hồng có nhiều chấm tảo xanh.', 'Pink flesh dotted with green algae.'), text: q('Trong lớp thịt của nó có vô số **tảo đơn bào**. Tảo **quang hợp** và cho rạn phần lớn **màu sắc**.', 'Its flesh holds countless **single-celled algae**. They **photosynthesise** and give reefs most of their **colour**.') },
              { svg: figTrade, alt: q('Tảo và san hô trao đổi qua lại.', 'Algae and coral trading both ways.'), text: q('Tảo cho **đường**, là phần lớn bữa ăn. San hô cho **chỗ ở, CO₂, chất khoáng**. Đó là **cộng sinh**.', 'Algae give **sugar**, most of the diet. Coral gives **shelter, CO₂ and minerals**. This is **mutualism**.') }
          ] },
          { type: 'check', question: mc('b12sh-c1', 'predict',
            q('Một hồ cá nuôi san hô: nước mát, sạch, cho ăn đủ. Đèn hồ hư, tối thui suốt hai tháng. San hô sẽ ra sao?', 'A coral tank has cool, clean water and regular food. Its lamp fails and it stays pitch dark for two months. What happens to the coral?'),
            [
              [q('Vẫn khoẻ, vì nó là động vật', 'It stays healthy, being an animal'), q('Trong mình nó còn ai cần ánh sáng?', 'Who inside it needs light?')],
              [q('Yếu và nhạt màu dần', 'It weakens and turns pale'), q('Tối thì tảo không quang hợp, phần ăn chính bị cắt.', 'In the dark the algae cannot photosynthesise, so the main meals stop.'), true],
              [q('Lớn nhanh hơn, vì được ngủ', 'It grows faster, being asleep'), q('Ngủ mà thiếu ăn thì có lớn không?', 'Would you grow asleep and unfed?')],
              [q('Mọc thêm cái đèn pin nhỏ trên đầu rồi tự soi đường đi kiếm ăn', 'It sprouts a tiny torch on its head and goes out looking for food'), q('San hô có đi được không?', 'Can coral walk?')]
            ],
            q('Người nuôi san hô phải chọn đèn rất kĩ. Với loài này, đèn chính là bữa cơm.', 'Coral keepers choose lamps with care. For these animals, light is dinner.'),
            { svg: figC1, alt: q('Hồ san hô tối đen.', 'A pitch-dark coral tank.') }) },
          { type: 'chain', title: q('Khi nước quá nóng', 'When the sea gets too hot'), items: [
              { svg: figHot, alt: q('Biển nóng, tảo bị gạch chéo.', 'A hot sea and a crossed-out alga.'), text: q('Nước chỉ cần **nóng hơn thường lệ một chút**, kéo dài **nhiều tuần**, là bộ máy quang hợp của tảo **trục trặc**.', 'Water just **slightly hotter than usual** for **many weeks** makes the algae’s photosynthesis **go wrong**.') },
              { svg: figLeave, alt: q('Tảo rời khỏi nhánh san hô trắng.', 'Algae leaving a white coral branch.'), text: q('Tảo hỏng sinh ra **chất gây hại**. San hô **đẩy tảo ra**, thịt trong suốt nên thấy **xương trắng**.', 'Faulty algae make **harmful substances**. The coral **pushes them out**; its clear flesh shows the **white skeleton**.') },
              { svg: figReturn, alt: q('Nhánh trắng trở lại màu hồng.', 'A white branch turning pink again.'), text: q('Trắng **chưa phải là chết**. Nước mát lại sớm thì tảo **quay về** sau vài tuần tới vài tháng.', 'White is **not yet dead**. If the sea cools soon, algae **return** within weeks to months.') }
          ] },
          { type: 'check', question: mc('b12sh-c2', 'explain',
            q('Một nhánh san hô trắng bệch, nhưng soi kính vẫn thấy xúc tu cử động. Người nghiên cứu nói: “Nó còn sống mà đang đói lả.” Vì sao đói?', 'A coral branch is stark white, yet through a lens its tentacles still move. A researcher says, “Alive, but starving.” Why starving?'),
            [
              [q('Vì xúc tu gãy hết', 'All its tentacles have snapped'), q('Đọc lại coi xúc tu đang làm gì?', 'Read again: what are the tentacles doing?')],
              [q('Vì nước hết muối', 'The sea ran out of salt'), q('Muối có phải đồ ăn không?', 'Is salt food?')],
              [q('Vì tảo đã đi rồi, không còn ai làm đường cho nó', 'The algae have gone, so nothing is making sugar for it'), q('Bắt mồi bằng xúc tu chỉ đủ lót dạ.', 'Prey caught by tentacles is just a snack.'), true],
              [q('Vì nó đang ăn kiêng cho kịp mặc đồ đẹp đi dự đám cưới của con cá hề', 'It is dieting to fit into its best outfit for the clownfish wedding next week'), q('San hô có mặc đồ không?', 'Does coral wear clothes?')]
            ],
            q('Nó sống nhờ phần dự trữ. Dự trữ cạn trước khi tảo quay lại thì nó chết.', 'It lives on its reserves. If they run out before the algae return, it dies.'),
            { svg: figC2, alt: q('Con san hô nhỏ màu trắng, xúc tu còn vươn.', 'A small white coral animal with tentacles out.') }) },
          { type: 'chain', title: q('Vì sao phải lo?', 'Why does it matter?'), items: [
              { svg: figHome, alt: q('Hai con cá bơi quanh nhánh san hô.', 'Two fish swimming by a coral branch.'), text: q('Rạn là **nhà trẻ của cá**, và **cản sóng** cho bờ biển. Rạn chết thì cả **lưới thức ăn** lung lay.', 'Reefs are a **nursery for fish** and **break waves** for the coast. If they die, the whole **food web** wobbles.') },
              { svg: figHelp, alt: q('Phao buộc tàu trên mặt biển và dấu tích xanh.', 'A mooring buoy on the sea and a green tick.'), text: q('Ta giúp bằng cách **giảm khí nhà kính**, giữ **nước sạch**, không **thả neo**, không **bẻ** san hô.', 'We help by **cutting greenhouse gases**, keeping **water clean**, not **anchoring** on coral and not **breaking** it.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài kể mọi san hô như nhau. Thật ra mỗi loài chịu nóng khác nhau, có loài còn đổi sang loại tảo chịu nóng hơn.', 'We treat all corals alike. Really, species differ in heat tolerance, and some swap to hardier algae.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: hai loài này cho nhau cái gì, và điều gì làm chúng rời nhau?', 'Ask: what do these two species give each other, and what drives them apart?') },
        keyPoints: [
          { svg: figTrade, alt: q('San hô và tảo nuôi nhau: cộng sinh.', 'Coral and algae feed each other: mutualism.'), text: q('Tảo cho đường, san hô cho chỗ ở.', 'Sugar for shelter.') },
          { svg: figLeave, alt: q('Nóng kéo dài làm san hô mất tảo, hoá trắng.', 'Long heat makes coral lose its algae and turn white.'), text: q('Màu của rạn là màu của tảo.', 'A reef’s colour is its algae.') },
          { svg: figReturn, alt: q('Trắng chưa phải chết, còn cứu được.', 'White is not dead; it can be saved.'), text: q('Phải mát lại kịp lúc.', 'It must cool in time.') }
        ],
        links: [
          { lesson: 'b12-community', note: q('Con đã biết các loài trong quần xã giúp nhau, hại nhau, giành nhau. San hô và tảo là một cặp cộng sinh nổi tiếng.', 'You know species in a community help, harm and compete. Coral and algae are a famous mutualist pair.') }
        ]
      },
      practice: {
        questions: [
          mc('b12sh-p1', 'find-error',
            q('Bạn nói: “San hô trắng là chết rồi, mình nhổ về trưng cũng đâu hại ai.” Nhầm ở đâu?', 'A friend says, “White coral is dead already, so taking it home harms no one.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Có chắc nó chết chưa?', 'Is it surely dead?')],
              [q('Phải nói là san hô đỏ mới chết', 'It should say red coral is the dead kind'), q('Màu đỏ do cái gì tạo ra?', 'What gives the red colour?')],
              [q('Phải nói là đem về thì nhớ cho nó coi phim hoạt hình mỗi tối cho đỡ nhớ biển', 'It should say that at home it needs cartoons every evening to cheer it up'), q('San hô có coi phim không?', 'Does coral watch films?')],
              [q('Có thể nó còn sống và đang hồi phục; ngay cả khung chết cũng là nhà của cá', 'It may be alive and recovering; even a dead frame shelters fish'), q('Nhổ lên thì hết đường cứu.', 'Once uprooted, nothing can save it.'), true]
            ],
            q('San hô chết hẳn thường bị rong phủ xám xanh, chứ không còn trắng tinh.', 'Coral that is truly dead is usually furred with grey-green weed, no longer pure white.'),
            { svg: figP1, alt: q('Nhánh san hô trắng.', 'A white coral branch.') }),
          mc('b12sh-p2', 'what-if',
            q('Nhiều san hô đã chết sau đợt nóng. Giả sử nước mát lại, nhưng cá ăn rong bị đánh bắt gần hết. Rạn dễ thành thế nào?', 'Many corals died in a heatwave. Suppose the water cools but weed-eating fish have nearly all been caught. What will the reef likely become?'),
            [
              [q('San hô mọc lại y như cũ', 'Coral regrows just as before'), q('Mặt đá trống sẽ bị ai giành trước?', 'Who will grab the bare rock first?')],
              [q('Thành rừng cây trên cạn', 'A forest on dry land'), q('Nước có rút đi đâu không?', 'Did the water go anywhere?')],
              [q('Rong mọc kín, san hô con không còn chỗ bám', 'Weed covers it, leaving young coral nowhere to settle'), q('Bớt kẻ ăn rong thì rong thắng cuộc giành chỗ.', 'With fewer grazers, weed wins the race for space.'), true],
              [q('Thành công viên nước, cá heo đứng bán vé còn rùa thì làm cứu hộ', 'A water park where dolphins sell tickets and turtles work as lifeguards'), q('Rùa có thổi còi được không?', 'Can a turtle blow a whistle?')]
            ],
            q('Vì vậy giữ cá ăn rong cũng là giúp rạn hồi phục.', 'So protecting weed-eating fish also helps reefs recover.'),
            { svg: figP2, alt: q('Mặt đá trống, con cá bị gạch chéo.', 'Bare rock and a crossed-out fish.') }),
          mc('b12sh-p3', 'explain',
            q('Rạn san hô ở biển ấm hầu như chỉ có ở chỗ nước nông và trong. Vì sao?', 'Warm-water coral reefs are found almost entirely where the sea is shallow and clear. Why?'),
            [
              [q('San hô sợ cá mập', 'Coral fears sharks'), q('Cá mập có vào chỗ nông không?', 'Do sharks visit shallow water?')],
              [q('Ánh sáng phải xuống tới nơi cho tảo quang hợp', 'Light must reach down for the algae to photosynthesise'), q('Đục hay sâu quá thì tảo thiếu nắng.', 'Too murky or too deep and the algae lack sun.'), true],
              [q('Chỗ sâu quá mặn', 'The deep is too salty'), q('Độ mặn ở hai chỗ có khác nhau nhiều không?', 'Does saltiness differ that much?')],
              [q('San hô cần thở không khí', 'Coral must breathe air'), q('San hô có ngoi lên mặt nước không?', 'Does coral come up for air?')]
            ],
            q('Dưới biển sâu và lạnh vẫn có san hô khác, sống không cần tảo.', 'Cold, deep seas have other corals that live without algae.'),
            { svg: figP3, alt: q('Nắng chiếu xuống vùng nước nông.', 'Sun shining into shallow water.') }),
          {
            id: 'b12sh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đo sức nóng: lấy số độ vượt mức san hô quen chịu nhân với số tuần. Nước vượt 1,5 °C suốt 6 tuần. Kết quả là bao nhiêu độ-tuần?', 'To gauge heat stress, multiply the degrees above what coral is used to by the weeks. The sea is 1.5 °C over for 6 weeks. How many degree-weeks is that?'),
            figure: { svg: figP4, alt: q('Nhiệt kế đo nước biển.', 'A thermometer for sea water.') },
            answer: 9, tolerance: 0, unit: q('độ-tuần', 'degree-weeks'),
            commonErrors: [
              { value: 7.5, feedback: q('Con cộng rồi. Đọc lại coi đề bảo làm phép gì?', 'You added. Which operation does the question ask for?') },
              { value: 4, feedback: q('Con chia rồi. Nóng lâu hơn thì sức nóng tăng hay giảm?', 'You divided. Does longer heat mean more stress or less?') }
            ],
            wrongFeedback: q('Nóng ít mà lâu cũng hại như nóng nhiều mà ngắn.', 'Mild but long can hurt as much as fierce but short.'),
            hint: q('Lấy số độ vượt nhân với số tuần.', 'Multiply the degrees over by the number of weeks.'),
            explain: q('Từ 4 độ-tuần thì dễ bị tẩy trắng; từ 8 trở lên thì nhiều san hô có thể chết.', 'From 4 degree-weeks bleaching is likely; from 8 up many corals may die.')
          },
          {
            id: 'b12sh-p5', type: 'order', kind: 'predict',
            prompt: q('San hô bị tẩy trắng. Xếp thứ tự.', 'Coral bleaches. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nước nóng bất thường nhiều tuần', 'The sea is unusually hot for weeks') },
              { text: q('Tảo trục trặc, sinh chất gây hại', 'The algae malfunction and make harmful substances') },
              { text: q('San hô đẩy tảo ra ngoài', 'The coral pushes the algae out') },
              { text: q('Thấy bộ xương trắng qua lớp thịt trong', 'The white skeleton shows through clear flesh') }
            ],
            wrongFeedback: q('San hô có đẩy tảo ra khi tảo còn làm việc tốt không?', 'Would coral push out algae that still work well?'),
            hint: q('Nóng, trục trặc, đẩy ra, trắng.', 'Hot, faulty, pushed out, white.'),
            explain: q('Nếu nước mát lại đủ sớm, chuỗi này có thể đảo ngược.', 'If the water cools soon enough, this can be reversed.')
          },
          mc('b12sh-p6', 'compute',
            q('Một vùng rạn rộng 60 ha, san hô sống phủ 40% diện tích. Đợt nóng làm chết một nửa số san hô đó. Còn lại bao nhiêu hecta san hô sống?', 'A reef area covers 60 ha, with living coral on 40% of it. A heatwave kills half of that coral. How many hectares of living coral remain?'),
            [
              [q('12 ha', '12 ha'), q('Tính phần có san hô trước, rồi mới chia đôi.', 'Find the coral part first, then halve it.'), true],
              [q('24 ha', '24 ha'), q('Đó là lúc chưa bị nóng.', 'That is before the heatwave.')],
              [q('30 ha', '30 ha'), q('Cả vùng rạn có kín san hô không?', 'Was the whole area covered in coral?')],
              [q('36 ha', '36 ha'), q('Đó là phần không có san hô ngay từ đầu.', 'That is the part with no coral to begin with.')]
            ],
            q('Người ta đo độ phủ mỗi năm để biết rạn đang khá lên hay xấu đi.', 'Scientists measure cover every year to see whether a reef is improving.'),
            { svg: figP6, alt: q('Vùng biển có các cụm san hô.', 'A patch of sea with coral clumps.') })
        ]
      },
      apply: {
        intro: q('Vết trầy của Nam, quán ăn mất đầu bếp, và nhánh san hô ở chợ.', 'Nam’s scratched foot, an inn without its cook and a coral branch at the market.'),
        questions: [
          mc('b12sh-a1', 'real-world',
            q('Đi lặn ngắm biển, Nam quẹt chân vào san hô, trầy mấy đường rớm máu. Con giúp Nam làm gì?', 'Snorkelling, Nam scrapes a foot on coral and gets a few bleeding scratches. What do you help Nam do?'),
            [
              [q('Lên bờ, báo người lớn, rửa kĩ bằng nước sạch và xà bông, lấy hết mảnh vụn', 'Get ashore, tell an adult, wash well with clean water and soap and remove any bits'), q('Mảnh san hô sót lại dễ làm vết thương nhiễm trùng.', 'Leftover bits of coral easily cause infection.'), true],
              [q('Lặn tiếp, nước mặn sát trùng', 'Keep swimming, salt water disinfects'), q('Nước biển có vi khuẩn không?', 'Are there germs in sea water?')],
              [q('Đắp cát lên cho khô', 'Pack sand on to dry it'), q('Cát bãi biển có sạch không?', 'Is beach sand clean?')],
              [q('Xin lỗi cụm san hô thật to rồi mời nó kí tên lên băng cá nhân làm kỉ niệm', 'Apologise loudly to the coral and invite it to sign the plaster as a souvenir'), q('San hô có cầm bút được không?', 'Can coral hold a pen?')]
            ],
            q('Vết sâu, còn mảnh kẹt, hay sưng đỏ, nóng, sốt thì đi khám. Nhớ hỏi về mũi tiêm uốn ván.', 'See a doctor for a deep cut, stuck bits, redness, heat or fever. Ask about a tetanus jab too.'),
            { svg: figA1, alt: q('Bàn chân có vết trầy.', 'A foot with scratches.') }),
          mc('b12sh-a2', 'connect',
            q('Đầu bếp ở nhờ trong quán, nấu cho cả nhà chủ. Trời nóng, bếp hư, khói mù mịt, chủ đành mời đầu bếp đi. Quán trống, chủ nhịn đói. Giống điều gì trong bài?', 'A cook lodges at an inn and feeds the owners. In a heatwave the stove breaks and smokes, so they send the cook away. The inn is empty and the owners go hungry. What in the lesson is this like?'),
            [
              [q('Cá con trốn trong các nhánh', 'Young fish hiding among the branches'), q('Trong chuyện này có ai đang trốn không?', 'Is anyone hiding in this story?')],
              [q('Rong giành chỗ bám trên đá', 'Weed taking over the rock'), q('Có ai tới chiếm quán không?', 'Did anyone move in and take over?')],
              [q('Mỏ neo làm gãy san hô', 'An anchor breaking coral'), q('Quán có bị vật gì rơi trúng không?', 'Was the inn hit by something?')],
              [q('Hai loài vốn nương nhau, trời nóng làm chúng phải tách ra và cùng thiệt', 'Two species that relied on each other are split by heat, and both lose'), q('Cộng sinh hỏng thì không bên nào có lợi.', 'When a partnership fails, neither side gains.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chủ quán biết suy tính, còn san hô chỉ phản ứng theo cơ chế của cơ thể.', 'The picture breaks at one point: innkeepers think it over, while coral just responds as its body dictates.'),
            { svg: figA2, alt: q('Cái quán có bếp bốc khói.', 'An inn with a smoking stove.') }),
          {
            id: 'b12sh-a3', type: 'open', kind: 'explain',
            prompt: q('Ở chợ biển, dì định mua một nhánh san hô về trưng: “Nó gãy thì mọc lại mấy hồi.” Con nói gì?', 'At a seaside market your aunt wants to buy a coral branch for display: “If it breaks, it grows back in no time.” What do you say?'),
            figure: { svg: figA3, alt: q('Nhánh san hô trên đế gỗ.', 'A coral branch on a wooden stand.') },
            points: [
              q('San hô lớn rất chậm; nhánh to bằng bàn tay có thể mất nhiều năm.', 'Coral grows slowly; a hand-sized branch may take many years.'),
              q('Nó là động vật, và là nhà của cá con, tôm, cua.', 'It is an animal, and home to young fish, shrimps and crabs.'),
              q('Mua thì người ta còn khai thác; chụp hình hoặc mua đồ thủ công thay.', 'Buying keeps the harvesting going; take photos or buy crafts instead.')
            ],
            model: q('Con nói: “Dì ơi, san hô là con vật đó. Nó lớn chậm lắm, nhánh cỡ này chắc mất cả chục năm. Bẻ đi là cá con mất nhà. Mình mua thì người ta lại đi bẻ tiếp. Hay mình chụp mấy tấm hình thật đẹp, rồi mua bức tranh vẽ tay đằng kia?”', 'I say, “Coral is an animal, Auntie. It grows so slowly that a branch like this may take ten years. Without it the little fish lose their home, and if we buy it people will break more. How about some lovely photos, and that hand-painted picture over there?”'),
            explain: q('Muốn giữ biển đẹp thì bắt đầu từ thứ mình không mua.', 'Keeping the sea lovely starts with what we choose not to buy.')
          }
        ],
        mission: q('Lấy hai ly nước, cắm vào mỗi ly một nhánh rong hoặc cành lá xanh. Một ly để chỗ sáng, một ly đậy hộp kín. Sau một tuần, cây nào nhạt màu, yếu hơn? Tảo trong san hô cũng cần nắng như vậy.', 'Put a sprig of waterweed or a leafy stem in each of two glasses of water. Keep one in the light and cover the other with a box. After a week, which is paler and weaker? Algae in coral need sun in the same way.')
      },
      review: {
        cards: [
          { id: 'b12sh-r1', front: q('San hô là cây, đá hay động vật?', 'Is coral a plant, a rock or an animal?'), back: q('Động vật, có xúc tu, xây xương đá vôi.', 'An animal with tentacles and a limestone skeleton.') },
          { id: 'b12sh-r2', front: q('Tảo cho san hô cái gì?', 'What do the algae give coral?'), back: q('Đường, làm từ quang hợp.', 'Sugar made by photosynthesis.') },
          { id: 'b12sh-r3', front: q('Vì sao san hô hoá trắng?', 'Why does coral turn white?'), back: q('Nóng lâu, tảo bị đẩy ra, lộ xương.', 'Long heat drives out the algae and shows the skeleton.') },
          { id: 'b12sh-r4', front: q('San hô trắng đã chết chưa?', 'Is white coral dead?'), back: q('Chưa chắc, mát lại sớm thì hồi phục được.', 'Not always; if it cools soon it can recover.') },
          { id: 'b12sh-r5', front: q('Đi lặn thì phải nhớ gì?', 'What should divers remember?'), back: q('Chỉ ngắm, không chạm, không đứng lên rạn.', 'Look, never touch or stand on the reef.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
