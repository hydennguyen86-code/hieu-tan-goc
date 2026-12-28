/* Lesson: b11-sleepwalk — Mộng du: não thức dở dang trong ngủ sâu, di truyền, giữ an toàn (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-sleepwalk/night-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', SK = '#fed7aa', NT = '#1e3a8a', YL = '#fde047', VL = '#c4b5fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function walker(x, y) { return ball(x, y, 14, SK) + path('M' + x + ',' + (y + 16) + ' V' + (y + 46) + ' M' + x + ',' + (y + 26) + ' H' + (x + 30) + ' M' + x + ',' + (y + 46) + ' L' + (x - 14) + ',' + (y + 68) + ' M' + x + ',' + (y + 46) + ' L' + (x + 14) + ',' + (y + 68), INK, 6); }
  function moon(x, y) { return '<path d="M' + x + ',' + (y - 16) + ' Q' + (x - 22) + ',' + (y - 8) + ' ' + (x - 14) + ',' + (y + 12) + ' Q' + x + ',' + (y + 24) + ' ' + (x + 14) + ',' + (y + 12) + ' Q' + (x - 6) + ',' + (y + 8) + ' ' + x + ',' + (y - 16) + ' Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function brain(x, y, a, b) { return '<path d="M' + x + ',' + (y - 34) + ' Q' + (x - 48) + ',' + (y - 34) + ' ' + (x - 44) + ',' + (y + 4) + ' Q' + (x - 38) + ',' + (y + 34) + ' ' + x + ',' + (y + 30) + ' Z" fill="' + a + '" stroke="' + INK + '" stroke-width="4"/><path d="M' + x + ',' + (y - 34) + ' Q' + (x + 48) + ',' + (y - 34) + ' ' + (x + 44) + ',' + (y + 4) + ' Q' + (x + 38) + ',' + (y + 34) + ' ' + x + ',' + (y + 30) + ' Z" fill="' + b + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(walker(80, 32) + moon(138, 40) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figStages = centred(path('M60,34 H72 V96 H96 V52 H106 V82 H120 V40 H134 V60 H148', BL, 5), 96);
  var figHalf = centred(brain(104, 64, YL, NT), 96);
  var figBlank = centred(rect(66, 24, 76, 80, '#ffffff', 4) + path('M78,46 H130 M78,64 H130 M78,82 H112', '#cbd5e1', 4) + path('M70,100 L138,28', RD, 5), 96);

  /* learning part 2 */
  var figFamily = centred(ball(80, 36, 15, SK) + ball(128, 36, 15, SK) + ball(104, 92, 13, SK) + path('M80,54 V66 H128 V54 M104,66 V76', INK, 4), 96);
  var figTired = centred(rect(60, 48, 60, 32, '#ffffff', 4) + rect(122, 57, 8, 14, INK, 1) + rect(65, 53, 12, 22, RD, 1) + moon(148, 40), 89);
  var figGrow = centred(ball(70, 84, 9, SK) + path('M70,95 V108', INK, 5) + ball(100, 66, 11, SK) + path('M100,79 V108', INK, 5) + ball(134, 44, 13, SK) + path('M134,59 V108', INK, 5), 96);

  /* learning part 3 */
  var figLock = centred(rect(76, 58, 56, 46, YL, 5) + path('M86,56 V42 Q86,24 104,24 Q122,24 122,42 V56', INK, 6) + ball(104, 80, 6, INK), 96);
  var figHands = centred(walker(76, 32) + ball(130, 24, 14, SK) + path('M130,40 V74 M130,56 H110 M130,74 L118,100 M130,74 L142,100', INK, 6), 98);

  /* questions */
  var figC1 = card(walker(76, 32) + rect(112, 26, 40, 28, '#ffffff', 6) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(60, 42, 88, 54, '#fef9c3', 3) + path('M104,42 V96 M70,58 H94 M70,74 H94 M114,58 H138 M114,74 H138', INK, 3) + sep(172) + ques(286, 84), 126);
  var figP1 = card(walker(92, 32) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(60, 70, 88, 24, '#bfdbfe', 4) + ball(76, 56, 12, SK) + path('M60,70 V104 M148,70 V104', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(104, 64, 38, '#ffffff') + path('M104,64 V92 M104,64 L90,50', INK, 5) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(62, 40, 84, 64, '#fecaca', 2) + path('M56,42 L104,16 L152,42', INK, 5) + rect(94, 74, 20, 30, '#7c2d12', 1) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M60,64 Q71,30 82,64 Q93,98 104,64 Q115,30 126,64 Q137,98 148,64', BL, 6) + sep(172) + ques(286, 84), 126);
  var figA1 = card(walker(78, 32) + path('M116,60 H152 M116,102 H152 M122,60 V102 M134,60 V102 M146,60 V102', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(60, 44, 24, 60, NT) + rect(92, 28, 24, 76, NT) + rect(124, 56, 24, 48, YL) + sep(172) + ques(286, 84), 126);
  var figA3 = card(walker(82, 32) + rect(124, 36, 26, 44, '#334155', 4) + rect(129, 42, 16, 28, '#dbeafe', 1) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(brain(104, 64, YL, NT), 96);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-sleepwalk',
    version: 1,
    minutes: 45,
    summary: q('Mộng du xảy ra khi não thức dở dang giữa giấc ngủ sâu: phần vận động đã thức, phần suy nghĩ còn ngủ. Trẻ em hay gặp, lớn lên thường tự hết.', 'Sleepwalking is a half-waking from deep sleep: the moving brain is up, the thinking brain is not. It is common in children and usually fades.'),
    terms: [q('mộng du', 'sleepwalking'), q('ngủ sâu', 'deep sleep'), q('ngủ mơ (REM)', 'REM sleep'), q('di truyền', 'heredity')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bé iu khoa học', verified: '2026-12-27', title: q('Vì sao đang ngủ mà vẫn đi lại? Hiện tượng mộng du', 'Why do some people walk in their sleep? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=KpsTpFFoMFo' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Chuyện gì xảy ra khi ta mộng du? (tiếng Anh)', 'What happens when you sleepwalk'), url: 'https://www.youtube.com/watch?v=o_JLTmIFq_A' }
    ],
    steps: {
      hook: {
        scenario: q('Mười một giờ đêm, mẹ thấy Nam ra bếp, mắt mở, lấy cái chảo đặt lên gối rồi quay về giường nằm. Sáng ra, Nam ngơ ngác nhìn cái chảo: “Ai để cái này ở đây vậy?”', 'At eleven at night, Mum sees Nam walk to the kitchen, eyes open, fetch a frying pan, set it on his pillow and lie down. In the morning he stares at it: “Who put this here?”'),
        prompt: q('Mắt mở, đi được, sao Nam không nhớ gì?', 'Eyes open and walking, so why no memory?'),
        figure: { svg: figHook, alt: q('Người đi trong đêm trăng.', 'A person walking on a moonlit night.') },
        options: [
          { text: q('Nam giả vờ quên', 'Nam is pretending to forget') },
          { text: q('Nam đang diễn lại một giấc mơ', 'Nam was acting out a dream') },
          { text: q('Não Nam mới thức có một phần', 'Just part of Nam’s brain had woken') }
        ],
        answer: 2,
        reveal: q('Lúc ấy Nam đang ở đoạn ngủ sâu thì não thức dở dang. Phần lo đi lại đã dậy nên Nam bước được, mở tủ được. Phần suy nghĩ và ghi nhớ vẫn ngủ, nên Nam không biết mình làm gì, sáng ra cũng không nhớ. Nam không hề giả vờ.', 'Nam was in deep sleep when his brain woke halfway. The part that handles movement was up, so he could walk and open cupboards. The parts for thinking and memory slept on, so he had no idea what he did and recalled nothing. He was not pretending.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-sleepwalk/night-lab',
        tasks: [
          { id: 'b11md-t1', auto: true, text: q('Mở Đang ở đoạn nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which stage is it. Get 4 cases right on the first guess.') },
          { id: 'b11md-t2', auto: true, text: q('Mở Giúp cho đúng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Helping well. Get 4 cases right on the first guess.') },
          { id: 'b11md-t3', auto: false, text: q('Hỏi ba mẹ hay ông bà: hồi nhỏ trong nhà có ai nói mớ hoặc mộng du không? Chuyện gì vui nhất? Kể rồi đánh dấu.', 'Ask your parents or grandparents if anyone in the family talked or walked in their sleep as a child. What was the funniest story? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Não thức có một nửa', 'A half-awake brain'), items: [
              { svg: figStages, alt: q('Bậc thang của giấc ngủ.', 'The staircase of sleep.'), text: q('Giấc ngủ có nhiều đoạn. **Ngủ sâu** nằm nhiều ở **vài giờ đầu**, và **mộng du** hay xảy ra lúc này.', 'Sleep has several stages. **Deep sleep** fills the **first few hours**, and **sleepwalking** tends to come then.') },
              { svg: figHalf, alt: q('Bộ não nửa sáng nửa tối.', 'A brain half lit, half dark.'), text: q('Có khi não **thức dở dang**: vùng **vận động** đã dậy, vùng **suy nghĩ** còn ngủ.', 'Sometimes the brain wakes **halfway**: the **movement** areas are up, the **thinking** areas asleep.') },
              { svg: figBlank, alt: q('Trang giấy trắng bị gạch.', 'A blank page crossed out.'), text: q('Vì vậy họ **mở mắt**, **đi được**, mà **không biết** mình làm gì. Sáng ra **không nhớ**.', 'So their **eyes are open** and they **walk**, yet are **unaware**. By morning they **remember nothing**.') }
          ] },
          { type: 'check', question: mc('b11md-c1', 'predict',
            q('Giữa đêm, Nam đang mộng du ngoài phòng khách. Con hỏi: “Đi đâu đó?” Nam thường sẽ thế nào?', 'In the night Nam is sleepwalking in the living room. You ask, “Where are you going?” What will he usually do?'),
            [
              [q('Kể lại rõ ràng', 'Explain it clearly'), q('Phần não suy nghĩ của Nam đang thế nào?', 'What state is Nam’s thinking brain in?')],
              [q('Ậm ừ, mắt nhìn đờ đẫn', 'Mumble with a blank stare'), q('Phần lo việc trò chuyện vẫn chưa thức.', 'The part that handles conversation is still asleep.'), true],
              [q('Ngã lăn ra xỉu', 'Faint on the spot'), q('Câu hỏi nhỏ nhẹ có làm ai xỉu không?', 'Does a gentle question make people faint?')],
              [q('Mời con ngồi xuống uống trà, bàn chuyện mua nhà trên cung trăng rồi kí hợp đồng ngay trong đêm', 'Invite you for tea, discuss buying a house on the moon and sign the contract that very night'), q('Đang ngủ có kí tên được không?', 'Can a sleeper sign a contract?')]
            ],
            q('Có khi người mộng du trả lời một hai tiếng, nhưng thường không ăn khớp với câu hỏi.', 'Sleepwalkers may say a word or two, but it seldom fits the question.'),
            { svg: figC1, alt: q('Người mộng du và ô thoại trống.', 'A sleepwalker and an empty speech bubble.') }) },
          { type: 'chain', title: q('Vì sao có người bị', 'Why some people do it'), items: [
              { svg: figFamily, alt: q('Ba mẹ và con.', 'Parents and a child.'), text: q('Có phần do **di truyền**: ba hoặc mẹ từng mộng du thì con **dễ bị hơn**.', 'It is partly **inherited**: if a parent did it, a child is **more likely** to.') },
              { svg: figTired, alt: q('Pin gần cạn và mặt trăng.', 'A low battery and the moon.'), text: q('**Thiếu ngủ**, **sốt**, **căng thẳng** hay một vài loại thuốc làm nó **dễ xảy ra** hơn.', '**Lack of sleep**, **fever**, **stress** and some medicines make it **more likely**.') },
              { svg: figGrow, alt: q('Ba người cao dần.', 'Three people of growing height.'), text: q('**Trẻ em** gặp nhiều hơn người lớn. Phần đông **lớn lên tự hết**.', '**Children** do it more than adults. Most **grow out of it**.') }
          ] },
          { type: 'check', question: mc('b11md-c2', 'explain',
            q('Thức khuya ôn thi mấy đêm liền, tới đêm ngủ bù thì lại dễ mộng du hơn. Vì sao?', 'After several late nights of study, the catch-up night brings more sleepwalking. Why?'),
            [
              [q('Vì học nhiều làm chân khoẻ ra', 'Study makes legs stronger'), q('Ngồi học thì chân có tập không?', 'Do legs exercise while you sit?')],
              [q('Vì đêm đó trời sáng hơn', 'That night is brighter'), q('Trăng có biết con ôn thi không?', 'Does the moon know about your exam?')],
              [q('Cơ thể ngủ bù rất sâu, khó thức cho trọn', 'The body makes up with very deep sleep and cannot wake fully'), q('Ngủ càng sâu thì càng dễ thức dở dang.', 'The deeper the sleep, the easier it is to wake halfway.'), true],
              [q('Mấy quyển sách giận vì bị bỏ quên, nửa đêm rủ nhau kéo con dậy đi trả bài cho cái tủ lạnh', 'Neglected books get cross and drag you up at midnight to recite lessons to the fridge'), q('Sách có tay để kéo không?', 'Have books got hands?')]
            ],
            q('Ngủ đủ và đúng giờ là cách phòng đơn giản nhất.', 'Enough sleep at regular hours is the simplest prevention.'),
            { svg: figC2, alt: q('Quyển sách mở.', 'An open book.') }) },
          { type: 'chain', title: q('Giữ cho an toàn', 'Keeping safe'), items: [
              { svg: figLock, alt: q('Ổ khoá.', 'A padlock.'), text: q('Cái đáng lo là **té ngã** và **ra khỏi nhà**. Dọn sàn, **khoá cửa**, đừng nằm **giường tầng trên**.', 'The danger is **falling** or **leaving the house**. Clear the floor, **lock doors**, avoid the **top bunk**.') },
              { svg: figHands, alt: q('Một người dắt người kia.', 'One person leading another.'), text: q('Gặp thì **nhẹ nhàng dắt** về giường. Bị **thường xuyên** hoặc **nguy hiểm** thì **đi khám**.', 'If you meet one, **gently lead** them to bed. **Frequent** or **dangerous** episodes need a **doctor**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ não chia hai nửa cho dễ thấy. Thật ra các vùng thức và ngủ nằm xen nhau.', 'We draw the brain in two halves for clarity. In reality waking and sleeping areas are mixed together.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: vùng não nào đang thức, và người ấy có an toàn không?', 'Ask: which part of the brain is awake, and is the person safe?') },
        keyPoints: [
          { svg: figHalf, alt: q('Mộng du là não thức dở dang.', 'Sleepwalking is a half-awake brain.'), text: q('Đi được mà không biết.', 'Walking without knowing.') },
          { svg: figTired, alt: q('Thiếu ngủ, sốt làm dễ mộng du.', 'Lost sleep and fever make it likelier.'), text: q('Ngủ đủ giúp phòng.', 'Enough sleep helps.') },
          { svg: figHands, alt: q('Nhẹ nhàng dắt về giường.', 'Gently lead them back to bed.'), text: q('Đừng hét, đừng giữ chặt.', 'No shouting, no gripping.') }
        ],
        links: [
          { lesson: 'b11-sleep', note: q('Con đã biết giấc ngủ có các đoạn nối nhau. Mộng du là lúc chuyển từ đoạn này sang đoạn khác bị trục trặc.', 'You know sleep runs through stages. Sleepwalking is a hitch in moving from one to the next.') }
        ]
      },
      practice: {
        questions: [
          mc('b11md-p1', 'find-error',
            q('Bạn nói: “Người mộng du đang diễn lại giấc mơ.” Nhầm ở đâu?', 'A friend says, “Sleepwalkers are acting out a dream.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Lúc mơ nhiều nhất thì tay chân ra sao?', 'What are your limbs like when you dream most?')],
              [q('Phải nói là họ đang giả vờ', 'It should say they are pretending'), q('Giả vờ thì sáng ra có nhớ không?', 'Would a pretender remember in the morning?')],
              [q('Phải nói là họ đi casting cho phim kinh dị, đạo diễn chỉ tuyển người biết đi mà nhắm mắt', 'It should say they are auditioning for a horror film whose director wants people who walk with eyes shut'), q('Mắt người mộng du thường mở hay nhắm?', 'Are a sleepwalker’s eyes usually open or shut?')],
              [q('Mộng du xảy ra trong ngủ sâu; lúc mơ nhiều thì các cơ gần như bị khoá', 'It happens in deep sleep; during vivid dreams the muscles are nearly locked'), q('Tên gọi “mộng” làm ta tưởng nhầm.', 'The Vietnamese name, “dream walking”, misleads.'), true]
            ],
            q('Vài người lớn có kể lại mảnh hình ảnh lúc đi. Nhưng đó không phải giấc mơ dài như lúc ngủ REM.', 'Some adults do recall scraps of images. Yet these are not the long dreams of REM sleep.'),
            { svg: figP1, alt: q('Người mộng du.', 'A sleepwalker.') }),
          mc('b11md-p2', 'what-if',
            q('Giả sử lúc đang mơ, não quên khoá các cơ. Chuyện gì dễ xảy ra?', 'Suppose the brain forgot to lock the muscles during a dream. What might happen?'),
            [
              [q('Hết mơ luôn', 'Dreams stop'), q('Khoá cơ có phải là thứ tạo ra giấc mơ không?', 'Does the lock create the dream?')],
              [q('Ngủ ngon hơn', 'Better sleep'), q('Vừa ngủ vừa đá chân thì có ngon không?', 'Is kicking all night restful?')],
              [q('Đá, đấm theo cảnh trong mơ', 'Kicking and punching along with the dream'), q('Có một bệnh hiếm đúng như vậy, hay gặp ở người lớn tuổi.', 'A rare illness does just this, mostly in older people.'), true],
              [q('Giấc mơ tràn ra khỏi đầu, chảy xuống gầm giường, sáng mai mẹ phải lấy chổi quét cả buổi', 'The dream spills out of your head and under the bed, and Mum sweeps it up all morning'), q('Giấc mơ có quét được không?', 'Can you sweep up a dream?')]
            ],
            q('Vì vậy cái khoá ấy rất có ích: nó giữ cho con nằm yên trong lúc mơ chạy nhảy.', 'So the lock is useful: it keeps you still while you dream of running.'),
            { svg: figP2, alt: q('Người nằm trên giường.', 'A person in bed.') }),
          mc('b11md-p3', 'explain',
            q('Bé hay mộng du lúc 22 giờ 30. Bác sĩ dặn ba mẹ khẽ lay bé dậy lúc 22 giờ 15 trong vài tuần. Vì sao có ích?', 'A child often sleepwalks at 22:30. The doctor says to rouse them gently at 22:15 for some weeks. Why does it help?'),
            [
              [q('Bé tập dậy sớm đi học', 'It trains them for school mornings'), q('Dậy lúc nào thì mới là dậy đi học?', 'Is that the time for school?')],
              [q('Nó ngắt đoạn ngủ sâu trước khi xảy ra chuyện', 'It breaks up the deep sleep before trouble starts'), q('Đoạn dễ gây mộng du bị cắt ngang.', 'The risky stretch is interrupted.'), true],
              [q('Bé sợ quá nên không dám đi', 'They become too scared to walk'), q('Khẽ lay có làm bé sợ không?', 'Is a gentle touch scary?')],
              [q('Bé đói nên ăn thêm', 'They are hungry and eat'), q('Mộng du có phải do đói không?', 'Is hunger the cause?')]
            ],
            q('Cách này nên hỏi bác sĩ trước, và chỉ hợp khi chuyện xảy ra gần như đúng giờ mỗi đêm.', 'Ask a doctor first. It suits children whose episodes come at nearly the same time each night.'),
            { svg: figP3, alt: q('Cái đồng hồ.', 'A clock.') }),
          {
            id: 'b11md-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một trường có 800 em. Trong năm, 12% số em có lần mộng du. Ba phần tư số ấy chỉ bị một, hai lần. Bao nhiêu em bị nhiều hơn?', 'A school has 800 children. In a year 12% sleepwalk at some time. Three quarters of those do so just once or twice. How many children do so more often?'),
            figure: { svg: figP4, alt: q('Ngôi trường.', 'A school.') },
            answer: 24, tolerance: 0, unit: q('em', 'children'),
            commonErrors: [
              { value: 96, feedback: q('Đó là tất cả các em từng bị.', 'That is everyone who ever did.') },
              { value: 72, feedback: q('Đó là nhóm bị một, hai lần.', 'That is the once-or-twice group.') }
            ],
            wrongFeedback: q('Tìm số em từng mộng du trước.', 'Find how many ever sleepwalked.'),
            hint: q('Bỏ đi ba phần tư, còn lại một phần tư.', 'Take away three quarters; one quarter is left.'),
            explain: q('Số trong bài là số ví dụ. Các nghiên cứu thật đưa ra con số khác nhau, tuỳ cách hỏi.', 'The figures are examples. Real studies differ, depending on how they ask.')
          },
          {
            id: 'b11md-p5', type: 'order', kind: 'predict',
            prompt: q('Một lần mộng du: xếp thứ tự.', 'One sleepwalking episode: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chìm vào giấc ngủ sâu', 'Sinking into deep sleep') },
              { text: q('Có gì đó khiến não thức dở dang', 'Something half wakes the brain') },
              { text: q('Ngồi dậy, đi lại trong nhà', 'Sitting up and walking about') },
              { text: q('Sáng ra không nhớ gì', 'Remembering nothing by morning') }
            ],
            wrongFeedback: q('Phải ngủ trước đã.', 'Sleep comes first.'),
            hint: q('Ngủ, thức dở, đi, quên.', 'Sleep, half wake, walk, forget.'),
            explain: q('Phần lớn các lần chỉ kéo dài vài phút.', 'Most episodes last just a few minutes.')
          },
          mc('b11md-p6', 'compute',
            q('Một đêm Lan ngủ 10 giờ. Các đoạn ngủ sâu dài 48 phút, 30 phút và 12 phút. Ngủ sâu chiếm bao nhiêu phần trăm giấc ngủ?', 'Lan sleeps 10 hours one night. Her deep-sleep stretches last 48, 30 and 12 minutes. What percentage of the night is deep sleep?'),
            [
              [q('15%', '15%'), q('Cộng các đoạn, rồi đổi cả đêm ra phút.', 'Add the stretches and turn the night into minutes.'), true],
              [q('8%', '8%'), q('Con mới tính đoạn đầu tiên.', 'You counted just the first stretch.')],
              [q('85%', '85%'), q('Đó là phần không phải ngủ sâu.', 'That is the part that is not deep sleep.')],
              [q('9%', '9%'), q('Một giờ có bao nhiêu phút?', 'How many minutes are in an hour?')]
            ],
            q('Nhìn các đoạn ngắn dần: càng về sáng càng ít ngủ sâu.', 'See the stretches shrink: toward dawn there is less deep sleep.'),
            { svg: figP6, alt: q('Sóng chậm.', 'Slow waves.') })
        ]
      },
      apply: {
        intro: q('Ban công lầu ba, thành phố lúc bốn giờ sáng, và một đoạn phim lén.', 'A third-floor balcony, a city at four in the morning, and a secret clip.'),
        questions: [
          mc('b11md-a1', 'real-world',
            q('Trại hè, nửa đêm, bạn cùng phòng mắt đờ đẫn đang mở cửa ban công lầu ba. Con làm gì?', 'Summer camp, midnight: your room-mate, staring blankly, is opening the third-floor balcony door. What do you do?'),
            [
              [q('Chắn trước cửa, nói khẽ dắt bạn vào, gọi thầy cô', 'Block the door, softly lead them back and call a teacher'), q('Sau đó khoá cửa và nhờ thầy cô canh.', 'Then lock it and ask a teacher to keep watch.'), true],
              [q('Chạy tới hét “Dừng lại!”', 'Run up yelling “Stop!”'), q('Giật mình ngay sát lan can thì sao?', 'What if they are startled right by the railing?')],
              [q('Trùm chăn ngủ tiếp', 'Go back to sleep'), q('Bạn ấy có thấy lan can không?', 'Can they see the railing?')],
              [q('Đi theo sau lưng bạn thật khẽ để xem trên ban công có mở tiệc bí mật mà quên mời mình hay không', 'Tiptoe behind to see if there is a secret balcony party that they forgot to invite you to'), q('Ra tới ban công rồi thì có kịp không?', 'Would it be too late out there?')]
            ],
            q('Đi trại, nhớ báo trước cho thầy cô nếu con hay bạn từng mộng du, để được nằm giường dưới.', 'Before a camp, tell the teachers if you or a friend sleepwalk, and ask for a lower bunk.'),
            { svg: figA1, alt: q('Người mộng du gần lan can.', 'A sleepwalker near a railing.') }),
          mc('b11md-a2', 'connect',
            q('Bốn giờ sáng, xe rác và xe buýt đã chạy, còn văn phòng thành phố vẫn tắt đèn. Giống điều gì trong bài?', 'At four in the morning bin lorries and buses are running, but the city offices are dark. What in the lesson is this like?'),
            [
              [q('Ba mẹ truyền gene cho con', 'Parents passing on genes'), q('Xe buýt có gene không?', 'Do buses have genes?')],
              [q('Sốt làm giấc ngủ xáo trộn', 'Fever upsetting sleep'), q('Thành phố có đang sốt không?', 'Has the city got a fever?')],
              [q('Khoá cửa cho an toàn', 'Locking doors for safety'), q('Ở đây có ai khoá gì không?', 'Is anyone locking anything here?')],
              [q('Vùng này hoạt động, vùng kia ngủ yên', 'One area at work while another sleeps on'), q('Mỗi vùng não có thể thức vào lúc khác nhau.', 'Brain regions can wake at different times.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tài xế biết mình đi đâu, còn người mộng du thì không.', 'The picture breaks at one point: drivers know where they are going; sleepwalkers do not.'),
            { svg: figA2, alt: q('Các toà nhà tối và một toà nhà sáng.', 'Dark buildings and one lit.') }),
          {
            id: 'b11md-a3', type: 'open', kind: 'explain',
            prompt: q('Ở trại, một bạn quay phim lúc bạn khác mộng du, định đăng lên nhóm lớp cho vui. Con nói gì, làm gì?', 'At camp someone filmed a friend sleepwalking and wants to post it to the class group for fun. What do you say and do?'),
            figure: { svg: figA3, alt: q('Người mộng du và cái điện thoại.', 'A sleepwalker and a phone.') },
            points: [
              q('Bảo đừng đăng, và xoá đoạn phim.', 'Say not to post it, and to delete the clip.'),
              q('Giải thích: bạn ấy không điều khiển được, và không hề đồng ý cho quay.', 'Explain: they had no control and never agreed to be filmed.'),
              q('Kể riêng cho bạn ấy và thầy cô biết để giữ an toàn.', 'Tell that friend privately, and a teacher, for safety.')
            ],
            model: q('Con nói: “Xoá đi, bạn ấy có biết mình bị quay đâu.” Mộng du không phải trò cười: lúc ấy não chưa thức hẳn, bạn không điều khiển được mình. Con kể riêng cho bạn nghe và báo thầy cô để tối nay khoá cửa. Đăng lên thì cả lớp cười, bạn sẽ rất buồn.', 'I say, “Delete it; they had no idea they were being filmed.” Sleepwalking is no joke: the brain is half asleep and they have no control. I tell my friend privately, and a teacher, so doors are locked tonight. If it is posted the whole class laughs and they will be hurt.'),
            explain: q('Lỡ đã đăng rồi thì gỡ xuống ngay, xin lỗi, và nhờ mọi người đừng chuyển tiếp.', 'If it is already posted, take it down at once, apologise and ask people not to share it.')
          }
        ],
        mission: q('Vẽ sơ đồ đường từ giường con tới cửa phòng. Đoán xem có mấy thứ dễ vấp khi trời tối. Bật đèn đi kiểm tra, đánh dấu từng chỗ rồi dọn. So với số con đoán.', 'Draw a map from your bed to the bedroom door. Guess how many things could trip someone in the dark. With the light on, check, mark each one and clear it. Compare with your guess.')
      },
      review: {
        cards: [
          { id: 'b11md-r1', front: q('Mộng du hay xảy ra lúc nào?', 'When does sleepwalking tend to happen?'), back: q('Trong ngủ sâu, vài giờ đầu.', 'In deep sleep, in the first few hours.') },
          { id: 'b11md-r2', front: q('Vùng não nào đã thức?', 'Which part of the brain is up?'), back: q('Vùng vận động.', 'The movement areas.') },
          { id: 'b11md-r3', front: q('Điều gì làm dễ mộng du hơn?', 'What makes it likelier?'), back: q('Thiếu ngủ, sốt, căng thẳng.', 'Lost sleep, fever, stress.') },
          { id: 'b11md-r4', front: q('Gặp người mộng du thì làm gì?', 'What do you do for a sleepwalker?'), back: q('Nhẹ nhàng dắt về giường.', 'Gently lead them to bed.') },
          { id: 'b11md-r5', front: q('Khi nào cần đi khám?', 'When is a doctor needed?'), back: q('Khi bị thường xuyên hoặc nguy hiểm.', 'When it is frequent or dangerous.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
