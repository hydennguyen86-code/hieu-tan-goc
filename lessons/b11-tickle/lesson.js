/* Lesson: b11-tickle — Vì sao tự cù không nhột: bản sao lệnh, tiểu não đoán trước (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-tickle/touch-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#94a3b8', SK = '#fed7aa', PK = '#fbcfe8', VI = '#7c3aed';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  /* foot sole seen from below */
  function sole(x, y) { return '<path d="M' + (x - 16) + ',' + (y + 34) + ' Q' + (x - 26) + ',' + (y + 4) + ' ' + (x - 24) + ',' + (y - 18) + ' H' + (x + 20) + ' Q' + (x + 22) + ',' + (y + 6) + ' ' + (x + 10) + ',' + (y + 34) + ' Q' + (x - 3) + ',' + (y + 46) + ' ' + (x - 16) + ',' + (y + 34) + ' Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x - 19, y - 29, 9, SK) + ball(x - 4, y - 31, 6, SK) + ball(x + 9, y - 29, 5, SK) + ball(x + 20, y - 25, 4.5, SK); }
  function feather(x, y) { return '<path d="M' + x + ',' + (y + 14) + ' Q' + (x + 2) + ',' + (y - 24) + ' ' + (x + 30) + ',' + (y - 34) + ' Q' + (x + 32) + ',' + (y - 4) + ' ' + x + ',' + (y + 14) + ' Z" fill="#e0e7ff" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 10) + ',' + (y + 26) + ' L' + (x + 22) + ',' + (y - 22), INK, 2.5); }
  /* side view of a brain; the cerebellum is the small striped part at the back */
  function brain(x, y, lit) { return '<path d="M' + (x - 42) + ',' + (y + 6) + ' Q' + (x - 46) + ',' + (y - 26) + ' ' + (x - 14) + ',' + (y - 32) + ' Q' + (x + 26) + ',' + (y - 40) + ' ' + (x + 40) + ',' + (y - 8) + ' Q' + (x + 42) + ',' + (y + 12) + ' ' + (x + 22) + ',' + (y + 14) + ' H' + (x - 22) + ' Q' + (x - 38) + ',' + (y + 18) + ' ' + (x - 42) + ',' + (y + 6) + ' Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>' + '<ellipse cx="' + (x + 25) + '" cy="' + (y + 25) + '" rx="16" ry="11" fill="' + (lit || '#ffffff') + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x + 14) + ',' + (y + 25) + ' H' + (x + 36), INK, 2) + path('M' + (x - 2) + ',' + (y + 18) + ' V' + (y + 42), INK, 7); }
  function laugh(x, y) { return ball(x, y, 38, SK) + path('M' + (x - 20) + ',' + (y - 8) + ' Q' + (x - 14) + ',' + (y - 18) + ' ' + (x - 8) + ',' + (y - 8) + ' M' + (x + 8) + ',' + (y - 8) + ' Q' + (x + 14) + ',' + (y - 18) + ' ' + (x + 20) + ',' + (y - 8), INK, 4) + '<path d="M' + (x - 20) + ',' + (y + 6) + ' H' + (x + 20) + ' Q' + (x + 16) + ',' + (y + 28) + ' ' + x + ',' + (y + 28) + ' Q' + (x - 16) + ',' + (y + 28) + ' ' + (x - 20) + ',' + (y + 6) + ' Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(sole(104, 62) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figLight = centred(feather(94, 66) + path('M58,100 H150', SK, 10), 96);
  var figHard = centred(laugh(104, 62), 96);
  var figSelf = centred(sole(92, 64) + path('M150,64 H122 M131,55 L121,64 L131,73', BL, 6), 92);

  /* learning part 2 */
  var figCopy = centred(brain(104, 50, '#ddd6fe') + path('M78,44 Q104,62 122,68', VI, 4), 97);
  var figGuess = centred(ball(76, 64, 16, '#ddd6fe') + path('M100,64 H112 M106,56 L114,64 L106,72', INK, 4) + rect(122, 46, 34, 36, '#ffffff', 6, VI) + path('M130,66 L137,73 L149,56', VI, 4), 92);
  var figLess = centred(rect(70, 28, 24, 76, BL, 3) + rect(116, 74, 24, 30, GN, 3), 95);

  /* learning part 3 */
  var figNot = centred(laugh(104, 62) + path('M64,102 L146,22', INK, 6), 95);
  var figStop = centred('<path d="M88,22 H120 L144,46 V78 L120,102 H88 L64,78 V46 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="4"/>' + path('M80,62 H128', '#ffffff', 12), 96);

  /* questions */
  var figC1 = card(rect(60, 70, 30, 34, GY, 4) + path('M75,70 V40 L112,34 L126,58', INK, 7) + ball(75, 40, 7, '#ffffff') + ball(112, 34, 7, '#ffffff') + path('M96,92 H152', SK, 14) + path('M126,58 V80', BL, 5) + sep(172) + ques(286, 84), 126);
  var figC2 = card(brain(104, 52) + sep(172) + ques(286, 84), 126);
  var figP1 = card(path('M58,82 H152', SK, 22) + path('M58,71 H152 M58,93 H152', INK, 3) + path('M104,26 V56 M94,46 L104,58 L114,46', BL, 5) + sep(172) + ques(286, 84), 126);
  var figP2 = card(sole(88, 64) + feather(130, 66) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(82, 56, 8, INK) + ball(100, 56, 9, INK) + ball(122, 56, 12, INK) + path('M88,64 L80,80 M100,66 V82 M110,66 L118,82 M76,50 L64,38', INK, 3) + path('M56,94 H152', SK, 14) + sep(172) + ques(286, 84), 126);
  var figP4 = card(brain(100, 42) + path('M98,86 V106', BL, 5) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(62, 26, 86, 76, '#ffffff', 4) + path('M74,46 H136 M74,64 H136 M74,82 H112', GY, 5) + sep(172) + ques(286, 84), 126);
  var figA1 = card(laugh(104, 62) + sep(172) + ques(286, 84), 126);
  var figA2 = card(path('M66,72 Q66,24 104,24 Q142,24 142,72', INK, 7) + rect(56, 64, 22, 38, BL, 8) + rect(130, 64, 22, 38, BL, 8) + sep(172) + ques(286, 84), 126);
  var figA3 = card(ball(80, 48, 18, SK) + path('M56,104 Q58,74 80,74 Q102,74 104,104', INK, 5) + ball(130, 64, 12, SK) + path('M114,104 Q116,84 130,84 Q144,84 146,104', INK, 5) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(rect(70, 28, 24, 76, BL, 3) + rect(116, 74, 24, 30, GN, 3), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-tickle',
    version: 1,
    minutes: 45,
    summary: q('Khi tự cù, não ra lệnh nên đoán trước được cảm giác và hạ bớt. Người khác cù thì não không đoán được, nên nhột.', 'When you tickle yourself the brain gave the order, so it predicts the feeling and turns it down. Someone else’s tickle cannot be predicted.'),
    terms: [q('tiểu não', 'cerebellum'), q('bản sao lệnh', 'efference copy'), q('thụ thể xúc giác', 'touch receptor'), q('dự đoán cảm giác', 'sensory prediction')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ủa, Tại Sao?', verified: '2026-12-27', title: q('Tại sao tự cù mình lại không thấy nhột?', 'Why does tickling yourself not work? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=BmaQQ-x9cr4' },
      { kind: 'video', lang: 'en', source: 'BrainFacts.org', verified: '2026-12-27', title: q('Vì sao con không tự cù mình được? (tiếng Anh)', 'Why can’t you tickle yourself?'), url: 'https://www.youtube.com/watch?v=wepIMhmJCiw' }
    ],
    steps: {
      hook: {
        scenario: q('Bạn vừa đụng vào lòng bàn chân, Nam đã co giò cười lăn. Nam thử tự cù đúng chỗ ấy, đúng kiểu ấy. Không có gì xảy ra.', 'A friend barely touches the sole of Nam’s foot and Nam curls up laughing. Nam tries the same spot in the same way. Nothing happens.'),
        prompt: q('Cùng một chỗ, cùng một cú chạm, vì sao khác nhau?', 'Same spot, same touch: why the difference?'),
        figure: { svg: figHook, alt: q('Lòng bàn chân.', 'The sole of a foot.') },
        options: [
          { text: q('Tay mình quen da mình', 'My hand is used to my skin') },
          { text: q('Tự cù thì yếu hơn', 'My own touch is weaker') },
          { text: q('Não biết trước cú chạm', 'The brain knew it was coming') }
        ],
        answer: 2,
        reveal: q('Lúc ra lệnh cho ngón tay, não gửi thêm một bản sao lệnh cho tiểu não. Tiểu não tính luôn cảm giác sắp tới. Cú chạm tới đúng như đã tính, nên não hạ bớt nó. Tay bạn thì não Nam không điều khiển, nên cảm giác tới nguyên vẹn.', 'When the brain orders a finger to move, it sends a copy to the cerebellum, which works out the feeling to come. The touch arrives as expected, so it is turned down. Nam’s brain does not steer the friend’s hand, so that feeling arrives in full.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-tickle/touch-lab',
        tasks: [
          { id: 'b11ti-t1', auto: true, text: q('Mở Não có đoán trước không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the brain see it coming. Get 4 cases right on the first guess.') },
          { id: 'b11ti-t2', auto: true, text: q('Mở Nhột kiểu nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which kind of tickle. Get 4 cases right on the first guess.') },
          { id: 'b11ti-t3', auto: false, text: q('Dùng đầu lưỡi lướt thật nhẹ lên vòm miệng. Tự làm mà có hơi nhột không? Kể rồi đánh dấu.', 'Run the tip of your tongue very lightly over the roof of your mouth. Does it tickle a little, even though you did it? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Có hai kiểu nhột', 'There are two kinds of tickle'), items: [
              { svg: figLight, alt: q('Chiếc lông lướt trên da.', 'A feather brushing the skin.'), text: q('**Lướt nhẹ** trên da: thấy **ngứa ngứa**, muốn phủi đi. Kiểu này **tự làm cũng được** một chút.', 'A **light brush** feels **itchy**; you want it off. You **can** do this to yourself a little.') },
              { svg: figHard, alt: q('Mặt người cười to.', 'A face laughing out loud.'), text: q('**Chọc mạnh hơn**, lặp lại, ở nách hay lòng bàn chân: **bật cười**, co người.', '**Firmer**, repeated touch on armpits or soles makes you **burst out laughing** and curl up.') },
              { svg: figSelf, alt: q('Mũi tên chỉ vào bàn chân.', 'An arrow pointing at a foot.'), text: q('Kiểu thứ hai thì hầu như **không ai tự làm** cho mình được.', 'Hardly **anyone** can do the second kind to themselves.') }
          ] },
          { type: 'check', question: mc('b11ti-c1', 'predict',
            q('Con cầm cần gạt, robot quẹt miếng xốp lên lòng bàn tay con theo đúng cử động ấy. Giờ cho robot làm trễ một chút xíu. Con thấy sao?', 'You move a lever and a robot strokes your palm with foam, copying you exactly. Now the robot lags by a tiny bit. How does it feel?'),
            [
              [q('Y như lúc trước', 'Just the same'), q('Lúc cảm giác tới, tay con đang làm gì?', 'What is your hand doing when the feeling arrives?')],
              [q('Nhột hơn', 'More ticklish'), q('Người ta đã thử thật và thấy như vậy.', 'People really tried it and found this.'), true],
              [q('Mất hết cảm giác', 'No feeling at all'), q('Miếng xốp có còn chạm da không?', 'Is the foam still touching you?')],
              [q('Con robot thấy nhột thay cho con, cười tới rớt cả ốc vít rồi xin nghỉ phép một tuần để về quê dưỡng bệnh', 'The robot feels it for you, laughs until its screws fall out, and asks for a week off to recover in the country'), q('Robot có da và não không?', 'Has a robot got skin and a brain?')]
            ],
            q('Vẫn con điều khiển, vẫn miếng xốp ấy. Chỉ lệch thời gian mà cảm giác khác đi. Phần sau giải thích.', 'You are still in control and the foam is the same. Just the timing is off, yet it feels different. The next part explains.'),
            { svg: figC1, alt: q('Cánh tay robot và lòng bàn tay.', 'A robot arm and a palm.') }) },
          { type: 'chain', title: q('Bản sao gửi cho tiểu não', 'A copy for the cerebellum'), items: [
              { svg: figCopy, alt: q('Lệnh được chép sang tiểu não.', 'An order copied to the cerebellum.'), text: q('Não ra lệnh cho tay, đồng thời gửi **bản sao** cho **tiểu não** ở phía sau.', 'The brain orders the hand and sends a **copy** to the **cerebellum** at the back.') },
              { svg: figGuess, alt: q('Tiểu não tính trước.', 'The cerebellum working ahead.'), text: q('Từ bản sao, tiểu não **tính trước** cảm giác: ở đâu, **lúc nào**, mạnh cỡ nào.', 'From the copy it **predicts** the feeling: where, **when** and how strong.') },
              { svg: figLess, alt: q('Cột cao và cột thấp.', 'A tall bar and a short one.'), text: q('Cảm giác thật **khớp** với lời đoán thì bị **hạ bớt**. **Lệch** thì được giữ nguyên.', 'If the real feeling **matches** the prediction it is **turned down**. A **mismatch** is left as it is.') }
          ] },
          { type: 'check', question: mc('b11ti-c2', 'explain',
            q('Não hạ bớt những cảm giác do chính mình gây ra. Việc ấy giúp gì cho con?', 'The brain turns down feelings you cause yourself. How does that help you?'),
            [
              [q('Giúp da dày lên', 'It thickens the skin'), q('Não có đổi được độ dày da không?', 'Can the brain change skin thickness?')],
              [q('Giúp tay khoẻ hơn', 'It makes the arms stronger'), q('Cảm thấy ít đi thì cơ có to ra không?', 'Do muscles grow from feeling less?')],
              [q('Để dành chú ý cho thứ bất ngờ từ bên ngoài', 'Attention is saved for surprises from outside'), q('Con đi lại cả ngày mà ít khi để ý lòng bàn chân chạm đất.', 'You walk about all day and seldom notice your soles touching the ground.'), true],
              [q('Để cuối tháng não được cộng điểm tiết kiệm, đổi lấy một chuyến đi biển ba ngày hai đêm cùng với tim và phổi', 'So the brain earns saving points at the end of the month and trades them for a seaside trip with heart and lungs'), q('Ai cộng điểm cho não?', 'Who gives the brain points?')]
            ],
            q('Một con nhện bò trên gáy cần được chú ý hơn cổ áo do con tự kéo.', 'A spider on your neck deserves more notice than a collar you pulled yourself.'),
            { svg: figC2, alt: q('Bộ não nhìn nghiêng.', 'A brain from the side.') }) },
          { type: 'chain', title: q('Cười mà không vui', 'Laughing without joy'), items: [
              { svg: figNot, alt: q('Mặt cười bị gạch chéo.', 'A laughing face crossed out.'), text: q('Bị cù thì cười là **phản xạ**. Người đang cười **chưa chắc thấy thích**.', 'Laughing at a tickle is a **reflex**. The person laughing **may not like it**.') },
              { svg: figStop, alt: q('Biển báo dừng.', 'A stop sign.'), text: q('Nghe **“dừng”** là **dừng ngay**, dù người ấy vẫn đang cười.', 'Hear **“stop”** and **stop at once**, even if the person is still laughing.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gom việc đoán trước vào tiểu não. Thật ra nhiều vùng não cùng tham gia, và chưa ai hiểu hết chuyện nhột.', 'We place prediction in the cerebellum. In fact many brain areas join in, and nobody fully understands tickling.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cảm giác này do mình gây ra, hay tới từ bên ngoài?', 'Ask: did I cause this feeling, or did it come from outside?') },
        keyPoints: [
          { svg: figCopy, alt: q('Tiểu não nhận bản sao lệnh.', 'The cerebellum gets a copy of the order.'), text: q('Nhờ vậy nó đoán trước được.', 'So it can predict.') },
          { svg: figLess, alt: q('Đoán trúng thì cảm giác giảm.', 'A correct prediction weakens the feeling.'), text: q('Vì vậy tự cù ít nhột.', 'So self-tickling is weak.') },
          { svg: figStop, alt: q('Cười không phải là đồng ý.', 'Laughing is not saying yes.'), text: q('Nghe “dừng” là dừng.', '“Stop” means stop.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết tín hiệu chạy dọc dây thần kinh. Ở đây, tín hiệu tới não rồi còn bị so với lời đoán trước.', 'You know signals run along nerves. Here, once a signal reaches the brain it is compared with a prediction.') }
        ]
      },
      practice: {
        questions: [
          mc('b11ti-p1', 'find-error',
            q('Bạn nói: “Khi mình tự chạm, da không gửi tín hiệu nào lên não.” Nhầm ở đâu?', 'A friend says, “When I touch myself, the skin sends nothing to the brain.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Tự chạm tay mình, con có biết chỗ nào không?', 'Touch your arm: can you tell where?')],
              [q('Phải nói là da gửi tín hiệu xuống chân', 'It should say the skin sends signals to the feet'), q('Chân có phải nơi cảm nhận không?', 'Do feet do the feeling?')],
              [q('Phải nói là da gửi thư tay, mà thư đi đường bưu điện nên mấy hôm sau não mới đọc được và cười một mình', 'It should say the skin posts a letter, so the brain reads it days later and giggles by itself'), q('Tín hiệu thần kinh đi chậm vậy sao?', 'Are nerve signals that slow?')],
              [q('Da vẫn gửi; chính não mới hạ bớt', 'The skin does send; it is the brain that turns it down'), q('Da không biết ai đang chạm.', 'Skin cannot tell who is touching.'), true]
            ],
            q('Bộ phận nhận cảm ở da làm việc như nhau. Khác nhau nằm ở chỗ xử lí.', 'Skin receptors work the same either way. The difference lies in the processing.'),
            { svg: figP1, alt: q('Một cú chạm lên da.', 'A touch on the skin.') }),
          mc('b11ti-p2', 'what-if',
            q('Giả sử bạn con nói trước: “Tớ sắp cù chân cậu đó,” và con nhìn rõ tay bạn. Con còn nhột không?', 'Suppose your friend says, “I am about to tickle your foot,” and you can see the hand. Will it still tickle?'),
            [
              [q('Hết nhột hẳn', 'Not at all'), q('Con có điều khiển được tay bạn không?', 'Do you control that hand?')],
              [q('Thành đau', 'It turns into pain'), q('Bạn cù vẫn nhẹ như cũ mà?', 'Is the touch not as light as before?')],
              [q('Vẫn nhột, vì não con không ra lệnh cho tay ấy', 'It still does, as your brain gives that hand no orders'), q('Biết trước bằng tai khác với tự mình cử động.', 'Hearing a warning is not the same as moving yourself.'), true],
              [q('Bạn sẽ tự thấy nhột ở chân bạn, còn con thì được miễn, vì ai báo trước thì phải chịu theo luật', 'Your friend’s foot will tickle and you are let off, since the rules say whoever gives warning must take it'), q('Có luật nào chuyển cảm giác được không?', 'Can a rule move a feeling?')]
            ],
            q('Nhiều người chưa bị chạm đã rụt chân. Chờ đợi đôi khi còn làm nhột hơn.', 'Many people pull back before being touched. Waiting can even make it worse.'),
            { svg: figP2, alt: q('Bàn chân và chiếc lông.', 'A foot and a feather.') }),
          mc('b11ti-p3', 'explain',
            q('Con kiến bò trên chân nhẹ hơn ngón tay con gãi rất nhiều. Vậy mà con nhận ra nó ngay. Vì sao?', 'An ant on your leg presses far less than your own scratching finger. Yet you notice it at once. Why?'),
            [
              [q('Kiến nặng hơn ngón tay', 'Ants weigh more than fingers'), q('Cái nào ấn mạnh hơn?', 'Which presses harder?')],
              [q('Cú chạm ấy không nằm trong lệnh nào của não', 'No order from your brain included that touch'), q('Thứ não không tính trước thì được để nguyên.', 'What the brain did not plan for is left as it is.'), true],
              [q('Da chỉ biết cảm nhận kiến', 'Skin can feel just ants'), q('Vậy con cảm thấy áo quần bằng gì?', 'Then how do you feel clothes?')],
              [q('Kiến phát ra tiếng lớn', 'Ants are loud'), q('Con có nghe tiếng chân kiến không?', 'Can you hear an ant walk?')]
            ],
            q('Nhột kiểu lướt nhẹ có lẽ có ích: nó nhắc ta phủi côn trùng đi.', 'The light kind of tickle is probably useful: it tells us to brush insects off.'),
            { svg: figP3, alt: q('Con kiến bò trên da.', 'An ant walking on skin.') }),
          {
            id: 'b11ti-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cú chạm ở bàn chân cách não 1,5 m. Tín hiệu chạy 60 m/s. Sau bao nhiêu mili giây thì tới não?', 'A touch on the foot is 1.5 m from the brain. The signal runs at 60 m/s. How many milliseconds until it arrives?'),
            figure: { svg: figP4, alt: q('Não và dây thần kinh đi xuống.', 'A brain and a nerve running down.') },
            answer: 25, tolerance: 0, unit: q('ms', 'ms'),
            commonErrors: [
              { value: 90, feedback: q('Thời gian là quãng đường chia tốc độ, không phải nhân.', 'Time is distance divided by speed, not multiplied.') },
              { value: 2.5, feedback: q('Một giây có bao nhiêu mili giây?', 'How many milliseconds are in a second?') }
            ],
            wrongFeedback: q('Lấy quãng đường chia tốc độ, ra giây.', 'Divide distance by speed to get seconds.'),
            hint: q('Đổi giây sang mili giây.', 'Change seconds to milliseconds.'),
            explain: q('Tín hiệu tới trễ một chút. Lời đoán trước giúp não khỏi phải đợi.', 'The signal arrives a little late. A prediction saves the brain from waiting.')
          },
          {
            id: 'b11ti-p5', type: 'order', kind: 'predict',
            prompt: q('Con tự gãi tay: xếp thứ tự chuyện xảy ra trong hệ thần kinh.', 'You scratch your own arm: put the nervous system’s steps in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Vỏ não ra lệnh cho ngón tay', 'The cortex orders the finger to move') },
              { text: q('Tiểu não nhận bản sao và tính trước', 'The cerebellum gets a copy and works ahead') },
              { text: q('Da bị chạm, gửi tín hiệu về', 'The skin is touched and reports back') },
              { text: q('Não so hai bên rồi hạ bớt', 'The brain compares the two and turns it down') }
            ],
            wrongFeedback: q('Chưa có lệnh thì chưa có gì để sao chép.', 'No order, nothing to copy.'),
            hint: q('Lệnh, sao, chạm, so.', 'Order, copy, touch, compare.'),
            explain: q('Bốn bước ấy xong trong chưa tới một phần mấy giây.', 'All four are over in a small fraction of a second.')
          },
          mc('b11ti-p6', 'compute',
            q('Trong một thử nghiệm, robot cù thì người ta chấm trung bình 3,5 điểm nhột. Tự cù thì điểm giảm 40%. Điểm tự cù là bao nhiêu?', 'In a trial, people rate a robot’s tickle at 3.5 points on average. Self-tickling scores 40% lower. What is the self-tickle score?'),
            [
              [q('2,1', '2.1'), q('Còn lại sáu phần mười.', 'Six tenths remain.'), true],
              [q('1,4', '1.4'), q('Đó là phần bị mất, hay phần còn lại?', 'Is that the part lost or the part left?')],
              [q('4,9', '4.9'), q('Giảm mà lại lớn hơn lúc đầu?', 'Lower, yet bigger than at the start?')],
              [q('3,1', '3.1'), q('Con trừ phần trăm như trừ điểm rồi.', 'You took the percentage off as if it were points.')]
            ],
            q('Số trong bài là số ví dụ. Tự cù vẫn có cảm giác, chỉ yếu hơn.', 'The figures are examples. Self-tickling is still felt, just more weakly.'),
            { svg: figP6, alt: q('Tờ phiếu chấm điểm.', 'A score sheet.') })
        ]
      },
      apply: {
        intro: q('Trò cù trong nhà, tai nghe chống ồn, và một câu cần nói thẳng.', 'A tickling game at home, noise-cancelling headphones, and something to say out loud.'),
        questions: [
          mc('b11ti-a1', 'real-world',
            q('Anh đang cù em. Em cười ngặt nghẽo mà la: “Dừng lại!” Bạn con nói: “Nó cười mà, chơi tiếp đi.” Con khuyên sao?', 'A boy is tickling his little sister. She is laughing hard but shouts, “Stop!” Your friend says, “She is laughing, keep going.” What do you advise?'),
            [
              [q('Dừng ngay, rồi hỏi em có muốn chơi nữa không', 'Stop at once, then ask if she wants more'), q('Tiếng cười ở đây là phản xạ, lời nói mới là ý muốn.', 'Here the laugh is a reflex; her words say what she wants.'), true],
              [q('Cù thêm một phút rồi dừng', 'One more minute, then stop'), q('Trong một phút ấy em có thở kịp không?', 'Can she catch her breath in that minute?')],
              [q('Cù nhẹ hơn thôi', 'Just be gentler'), q('Em xin nhẹ hơn hay xin dừng?', 'Did she ask for gentler or for stop?')],
              [q('Bấm giờ xem em cười được bao lâu, nếu phá kỉ lục của xóm thì in giấy khen dán lên cửa tủ lạnh', 'Time how long she can laugh, and if it beats the street record, print a certificate for the fridge door'), q('Kỉ lục ấy có vui với em không?', 'Is that record any fun for her?')]
            ],
            q('Bị cù lâu có thể khó thở và hoảng. Nhà con có thể hẹn một từ để ai nói ra là dừng.', 'Long tickling can leave a person breathless and scared. Your family could agree on a stop word.'),
            { svg: figA1, alt: q('Khuôn mặt đang cười.', 'A laughing face.') }),
          mc('b11ti-a2', 'connect',
            q('Tai nghe chống ồn thu tiếng ù ù đều đều rồi phát sóng ngược để xoá bớt. Tiếng gọi bất chợt vẫn lọt qua. Giống điều gì trong bài?', 'Noise-cancelling headphones pick up a steady hum and play the opposite wave to erase it. A sudden call still gets through. What in the lesson is this like?'),
            [
              [q('Bật cười khi bị chọc sườn', 'Laughing when poked in the ribs'), q('Tai nghe có cười không?', 'Do headphones laugh?')],
              [q('Tín hiệu chạy từ chân lên', 'Signals running up from the foot'), q('Ở đây có quãng đường nào cần tính không?', 'Is any distance being worked out here?')],
              [q('Tóc không có dây thần kinh', 'Hair having no nerves'), q('Cái tai nghe có mất tín hiệu không?', 'Did the headphones lose their signal?')],
              [q('Thứ tính trước được thì bị trừ bớt, thứ lạ được giữ lại', 'What can be worked out ahead is subtracted; what is new is kept'), q('Cả hai đều lọc để cái mới nổi bật.', 'Both filter so that the new stands out.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tai nghe phải nghe tiếng thật trước, còn não đoán từ lệnh của chính nó.', 'The picture breaks at one point: headphones must hear the real sound first, while the brain predicts from its own order.'),
            { svg: figA2, alt: q('Một chiếc tai nghe.', 'A pair of headphones.') }),
          {
            id: 'b11ti-a3', type: 'open', kind: 'explain',
            prompt: q('Có người lớn hay cù con. Con không thích, nhưng họ nói: “Đùa thôi, cười kìa!” Con làm gì?', 'A grown-up often tickles you. You dislike it, but they say, “Just joking, look, you are laughing!” What do you do?'),
            figure: { svg: figA3, alt: q('Một người lớn và một đứa trẻ.', 'A grown-up and a child.') },
            points: [
              q('Nói rõ: “Con không thích, dừng lại.” Rồi bước ra chỗ khác.', 'Say clearly, “I do not like it, stop.” Then move away.'),
              q('Cười vì nhột không phải là đồng ý.', 'Laughing from a tickle is not saying yes.'),
              q('Kể với người lớn con tin. Có thể gọi 111.', 'Tell an adult you trust. You can call 111.')
            ],
            model: q('Con nói lớn: “Con không thích, dừng lại,” rồi đi tới chỗ có người khác. Cười lúc bị cù là phản xạ, không phải con đồng ý. Con kể ngay cho người lớn con tin, kể cả khi người kia dặn giữ kín. Nếu chưa ai giúp, con gọi 111.', 'I say loudly, “I do not like it, stop,” and go where other people are. Laughing at a tickle is a reflex, not a yes. I tell an adult I trust straight away, even if asked to keep it secret. If nobody helps, I call 111.'),
            explain: q('Cơ thể là của con. Nói “dừng” với người lớn không phải là hỗn.', 'Your body is yours. Saying “stop” to a grown-up is not rude.')
          }
        ],
        mission: q('Rủ một người nhà đồng ý chơi. Dùng bông gòn quẹt lòng bàn tay con ba lần: con tự quẹt, người ấy quẹt, rồi người ấy quẹt mà tay con đặt trên tay họ. Đoán trước lần nào nhột nhất. Chấm điểm từ 0 tới 10. Ai nói “dừng” thì dừng.', 'Ask someone at home who agrees to play. Stroke your palm with cotton wool three ways: you do it, they do it, then they do it with your hand resting on theirs. Guess which tickles most. Score from 0 to 10. If anyone says “stop”, stop.')
      },
      review: {
        cards: [
          { id: 'b11ti-r1', front: q('Vì sao tự cù ít nhột?', 'Why is self-tickling weak?'), back: q('Não đoán trước được nên hạ bớt cảm giác.', 'The brain predicts it and turns it down.') },
          { id: 'b11ti-r2', front: q('Phần não nào nhận bản sao lệnh?', 'Which part of the brain gets a copy of the order?'), back: q('Tiểu não.', 'The cerebellum.') },
          { id: 'b11ti-r3', front: q('Robot làm trễ thì sao?', 'What if the robot lags?'), back: q('Nhột hơn, vì lệch với lời đoán.', 'More ticklish, as it misses the prediction.') },
          { id: 'b11ti-r4', front: q('Có mấy kiểu nhột?', 'How many kinds of tickle are there?'), back: q('Hai: lướt nhẹ và chọc cho cười.', 'Two: the light brush and the laughing kind.') },
          { id: 'b11ti-r5', front: q('Người đang cười nói “dừng” thì làm gì?', 'A laughing person says “stop”. What now?'), back: q('Dừng ngay.', 'Stop at once.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
