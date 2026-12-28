/* Lesson: b11-dognose — Mũi chó: ngăn ngửi, thụ thể mùi, mã tổ hợp, huấn luyện có thưởng (Sinh học 11, cảm ứng ở động vật, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-dognose/nose-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BK = '#334155', SK = '#fcd9b6', PK = '#fda4af', SB = '#93c5fd';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }
  var ABC = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  function q2(inner) { return card(inner + sep(172) + ques(286, 84), 126); }
  function nose(x, y) { return '<path d="M' + (x - 34) + ',' + (y - 6) + ' Q' + x + ',' + (y - 40) + ' ' + (x + 34) + ',' + (y - 6) + ' Q' + (x + 22) + ',' + (y + 28) + ' ' + x + ',' + (y + 30) + ' Q' + (x - 22) + ',' + (y + 28) + ' ' + (x - 34) + ',' + (y - 6) + ' Z" fill="' + BK + '" stroke="' + INK + '" stroke-width="3"/><circle cx="' + (x - 13) + '" cy="' + (y + 2) + '" r="6" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/><circle cx="' + (x + 13) + '" cy="' + (y + 2) + '" r="6" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>'; }
  function foot(x, y, c) { return '<path d="M' + (x - 7) + ',' + (y - 16) + ' H' + (x + 7) + ' L' + (x + 5) + ',' + (y + 16) + ' H' + (x - 5) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  var figHook = q2(nose(84, 62) + foot(138, 62, '#d6b48a'));

  /* learning part 1 */
  var figSplit = mid(path('M56,62 H96 M96,62 Q112,62 118,40 H150 M96,62 Q112,62 118,88 H150', BL, 6) + ball(150, 40, 6, OR));
  var figRoom = mid(rect(56, 30, 96, 64, '#fce7f3', 12) + path('M108,38 V72 M122,52 V86 M136,38 V72', '#db2777', 6) + ball(78, 62, 8, OR));
  var figOut = mid(nose(104, 58) + path('M64,64 L54,82 M144,64 L154,82', '#94a3b8', 6));

  /* learning part 2 */
  var figLock = mid('<path d="M58,82 H78 V70 Q88,58 98,70 V82 H150 V102 H58 Z" fill="#fbcfe8" stroke="' + INK + '" stroke-width="3"/>' + ball(88, 40, 11, OR) + path('M88,54 V58', GN, 4));
  var figMany = mid([[62, 30], [82, 30], [102, 30], [122, 30], [142, 30], [62, 54], [82, 54], [102, 54], [122, 54], [142, 54], [62, 78], [82, 78], [102, 78], [122, 78], [142, 78]].map(function (p, i) { return ball(p[0], p[1], 7, i === 7 ? BL : '#fbcfe8'); }).join(''));
  var figCode = mid([[62, 36], [90, 36], [118, 36], [146, 36], [62, 86], [90, 86], [118, 86], [146, 86]].map(function (p, i) { return ball(p[0], p[1], 10, [0, 2, 5].indexOf(i) >= 0 ? YL : GY); }).join(''));

  /* learning part 3 */
  var figTrain = mid(rect(56, 58, 40, 40, '#fbbf24', 3) + path('M106,78 H122 M114,70 L123,78 L114,86', DG, 4) + ball(140, 78, 12, RD));
  var figLimit = mid(ball(104, 62, 38, WH) + path('M104,62 V36 M104,62 L122,72', INK, 5));

  /* questions */
  var figC1 = q2('<path d="M58,48 Q104,16 150,48 V72 Q104,104 58,72 Z" fill="#d6b48a" stroke="' + INK + '" stroke-width="3"/><path d="M92,70 H120 Q122,100 106,100 Q90,100 92,70 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>');
  var figC2 = q2(foot(66, 62, '#e7d3b8') + foot(92, 62, '#d6b48a') + foot(118, 62, '#d6b48a') + foot(144, 62, '#e7d3b8'));
  var figP1 = q2(nose(104, 60));
  var figP2 = q2(rect(82, 46, 44, 58, PK, 6) + rect(92, 24, 24, 18, DG, 2));
  var figP3 = q2(path('M56,62 L70,40 L84,62 L98,40 L112,62 L126,40 L140,62 L152,46', BL, 5));
  var figP4 = q2(nose(84, 62) + '<path d="M132,30 Q136,56 150,76 Q140,88 126,80 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>');
  var figP5 = ABC;
  var figP6 = q2(nose(104, 48) + path('M80,104 V88 M104,104 V88 M128,104 V88', BL, 5));
  var figA1 = q2(rect(60, 62, 62, 32, '#d6b48a', 12) + ball(134, 50, 15, '#d6b48a') + rect(74, 58, 30, 14, OR, 3));
  var figA2 = q2(rect(56, 30, 96, 66, WH, 3) + path('M75,32 V94 M94,32 V94 M113,32 V94 M132,32 V94', INK, 3) + ball(66, 80, 6, YL) + ball(104, 80, 6, YL) + ball(142, 80, 6, YL));
  var figA3 = q2('<path d="M58,88 V56 H88 L104,70 Q146,72 150,96 H58 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="3"/>');
  var figSummary = figRoom;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-dognose',
    version: 1,
    minutes: 45,
    summary: q('Mũi chó có ngăn ngửi riêng với rất nhiều tế bào thụ cảm. Mỗi mùi bật một tổ hợp thụ thể, và não đọc tổ hợp đó.', 'A dog’s nose has a separate smelling chamber with a huge number of receptor cells. Each scent triggers a mix of receptors, which the brain reads.'),
    terms: [q('khứu giác', 'sense of smell'), q('thụ thể mùi', 'olfactory receptor'), q('phân tử mùi', 'odour molecule'), q('chó nghiệp vụ', 'working dog')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Trucker’s Lens', verified: '2026-12-27', title: q('Chó là chuyên gia đánh hơi', 'Dogs, the world’s top sniffers (Vietnamese)'), url: 'https://www.youtube.com/watch?v=GwjzgEcG504' },
      { kind: 'video', lang: 'en', source: 'The Hidden Science', verified: '2026-12-27', title: q('Vì sao chó ngửi giỏi vậy (tiếng Anh)', 'How dogs smell so well'), url: 'https://www.youtube.com/watch?v=drPfZiZbkN4' }
    ],
    steps: {
      hook: {
        scenario: q('Nam làm rơi chùm chìa khoá trong đám cỏ cao tới gối, trời sập tối. Cả nhà rọi đèn pin nửa tiếng không ra. Chú hàng xóm dắt con Mực qua, cho nó ngửi tay Nam. Mực cúi mũi, đi zích zắc một lúc rồi ngồi bệt xuống. Dưới chân nó là chùm chìa khoá.', 'Nam drops his keys in knee-high grass as night falls. The family searches by torch for half an hour with no luck. A neighbour brings his dog, Inky, and lets it sniff Nam’s hand. Inky lowers its nose, zigzags for a while, then sits. At its feet are the keys.'),
        prompt: q('Con Mực đã làm cách nào?', 'How did Inky do it?'),
        figure: { svg: figHook, alt: q('Mũi chó và dấu giày.', 'A dog’s nose and a shoe print.') },
        options: [
          { text: q('Mắt nó thấy rõ trong bóng tối', 'It saw them in the dark') },
          { text: q('Nó nghe tiếng chìa khoá kêu', 'It heard the keys jingle') },
          { text: q('Nó dò mùi tay Nam còn trên chìa khoá', 'It traced the scent of Nam’s hand on them') }
        ],
        answer: 2,
        reveal: q('Nó dò mùi tay Nam còn trên chìa khoá. Tay mình để lại mồ hôi và chất béo trên mọi thứ mình cầm. Mình không ngửi thấy, nhưng mũi chó thì có. Nó đi về phía mùi đậm dần, tới chỗ đậm nhất thì ngồi xuống báo.', 'It traced the scent of Nam’s hand on them. Our hands leave sweat and oils on whatever we hold. We cannot smell that, but a dog can. It moved towards the stronger scent and sat down where it was strongest.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-dognose/nose-lab',
        tasks: [
          { id: 'b11cn-t1', auto: true, text: q('Mở Mũi thính hay không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open A keen nose or not. Get 4 cases right on the first guess.') },
          { id: 'b11cn-t2', auto: true, text: q('Mở Ở gần chó. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Around dogs. Get 4 cases right on the first guess.') },
          { id: 'b11cn-t3', auto: false, text: q('Nhờ người nhà giấu một miếng vỏ cam trong phòng. Nhắm mắt, hít ngắn mấy cái, thử đi tìm. Cẩn thận kẻo vấp. Rồi đánh dấu.', 'Ask someone to hide some orange peel in a room. Eyes shut, take short sniffs and try to find it. Mind you do not trip. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Không khí đi đường nào?', 'Which way does the air go?'), items: [
              { svg: figSplit, alt: q('Một luồng khí chia làm hai.', 'One air stream splitting in two.'), text: q('Không khí hít vào **chia hai đường**: phần lớn xuống **phổi**, một phần nhỏ đi lên **ngăn ngửi**.', 'Inhaled air **splits in two**: most goes to the **lungs**, while a small part goes up to a **smelling chamber**.') },
              { svg: figRoom, alt: q('Ngăn có các lá cuộn bên trong.', 'A chamber with folded sheets inside.'), text: q('Ngăn này ở **phía sau mũi**, có các **lá xương cuộn**. Không khí ở đó chậm lại, đủ lâu để **bắt mùi**.', 'It lies at the **back of the nose**, full of **curled bony sheets**. Air slows down there, long enough to **catch scents**.') },
              { svg: figOut, alt: q('Mũi chó, hơi ra ở hai khe bên.', 'A dog’s nose with air leaving by side slits.'), text: q('Khi thở ra, hơi thoát qua **hai khe bên**. Luồng này còn **cuốn thêm mùi mới** vào mũi.', 'On breathing out, air leaves by the **side slits**. That stream helps **draw in fresh scent**.') }
          ] },
          { type: 'check', question: mc('b11cn-c1', 'predict',
            q('Con chó vừa chạy một vòng giữa trưa, há miệng thở hổn hển. Lúc đó mà bắt nó tìm đồ thì sao?', 'A dog has just run round in the midday heat and is panting with its mouth open. What if you ask it to search right now?'),
            [
              [q('Tìm giỏi hơn vì thở nhiều', 'It searches better, as it breathes more'), q('Không khí đang đi đường miệng hay đường mũi?', 'Is the air going by mouth or nose?')],
              [q('Tìm kém hơn hẳn', 'It does much worse'), q('Thở bằng miệng thì ít không khí lên tới ngăn ngửi.', 'Mouth breathing sends little air to the smelling chamber.'), true],
              [q('Không khác gì', 'No difference'), q('Con nghẹt mũi, ăn cơm có thấy thơm không?', 'Does food smell when your nose is blocked?')],
              [q('Nó sẽ đòi một ly nước mía, một cái quạt máy và ký hợp đồng đàng hoàng rồi mới chịu làm', 'It will ask for a sugar-cane juice, an electric fan and a proper contract before it agrees to work'), q('Chó có ký tên được không?', 'Can a dog sign its name?')]
            ],
            q('Vì vậy chó nghiệp vụ được nghỉ mát giữa các lượt làm việc.', 'So working dogs get cool rests between searches.'),
            { svg: figC1, alt: q('Con chó há miệng thở.', 'A dog with its mouth open.') }) },
          { type: 'chain', title: q('Mũi đọc mùi', 'The nose reads scent'), items: [
              { svg: figLock, alt: q('Phân tử mùi khớp vào thụ thể.', 'A scent molecule fitting a receptor.'), text: q('**Phân tử mùi** tan vào lớp nhầy rồi gắn vào **thụ thể** trên tế bào thụ cảm. Tế bào phát **tín hiệu**.', '**Scent molecules** dissolve in mucus and bind to **receptors** on sensory cells. The cells send **signals**.') },
              { svg: figMany, alt: q('Nhiều chấm hồng, một chấm xanh.', 'Many pink dots and one blue.'), text: q('Người có khoảng **5–6 triệu** tế bào thụ cảm. Chó có **hơn 100 triệu**.', 'People have about **5–6 million** receptor cells. Dogs have **over 100 million**.') },
              { svg: figCode, alt: q('Tám chấm, ba chấm sáng.', 'Eight dots, three of them lit.'), text: q('Một mùi làm **nhiều loại thụ thể** cùng đáp. **Não** đọc cả bộ rồi so với trí nhớ.', 'One scent makes **several kinds of receptor** answer. The **brain** reads the whole set and checks its memory.') }
          ] },
          { type: 'check', question: mc('b11cn-c2', 'explain',
            q('Chó lần theo dấu giày, chỉ cần ngửi vài dấu là biết người đi về hướng nào. Nhờ đâu?', 'A tracking dog needs to sniff just a few footprints to know which way the person went. How?'),
            [
              [q('Nó nhìn mũi giày', 'It looks at the toe shape'), q('Trong bóng tối nó có làm được không?', 'Could it do that in the dark?')],
              [q('Nó đoán đại', 'It guesses'), q('Đoán đại thì trúng mấy lần trong mười?', 'How often would a guess be right?')],
              [q('Dấu mới còn đậm mùi hơn dấu cũ', 'Newer prints smell stronger than older ones'), q('Mùi bay bớt dần, nên có dấu đậm, dấu nhạt.', 'Scent fades, so some prints are strong, some weak.'), true],
              [q('Mỗi dấu giày có ghi sẵn địa chỉ nhà, số điện thoại và giờ ăn cơm của người đó bằng chữ thật nhỏ', 'Each print has the person’s home address, phone number and dinner time written on it in tiny letters'), q('Đế giày có in địa chỉ không?', 'Do soles print addresses?')]
            ],
            q('Chênh lệch giữa hai dấu liền nhau chỉ vài giây thôi.', 'Two neighbouring prints are just seconds apart.'),
            { svg: figC2, alt: q('Bốn dấu giày.', 'Four shoe prints.') }) },
          { type: 'chain', title: q('Chó đi làm', 'Dogs at work'), items: [
              { svg: figTrain, alt: q('Hộp mùi, mũi tên, quả bóng.', 'A scent box, an arrow and a ball.'), text: q('Chó học rằng **tìm ra mùi này thì được chơi bóng**. Đó là **học có thưởng**, không phải phép lạ.', 'A dog learns that **finding this scent earns a ball game**. It is **learning by reward**, not magic.') },
              { svg: figLimit, alt: q('Chiếc đồng hồ.', 'A clock.'), text: q('Chó cũng **mệt** và **nhầm**. Vì vậy người ta cho nghỉ thường xuyên và **kiểm tra lại** kết quả.', 'Dogs also **tire** and **make mistakes**. So they rest often and people **double-check** the result.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Số tế bào thụ cảm khác nhau tuỳ giống chó và tuỳ cách đếm. Hình vẽ chỉ là sơ đồ.', 'Receptor numbers vary with breed and method of counting. The drawings are just diagrams.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: phân tử nào bay tới, thụ thể nào đáp, và não so với cái gì?', 'Ask: which molecules arrive, which receptors answer, and what does the brain compare them with?') },
        keyPoints: [
          { svg: figSplit, alt: q('Chó có đường khí riêng để ngửi.', 'Dogs have a separate air path for smell.'), text: q('Thở và ngửi không giành chỗ nhau.', 'Breathing and smelling do not compete.') },
          { svg: figMany, alt: q('Rất nhiều tế bào thụ cảm.', 'A huge number of receptor cells.'), text: q('Mùi rất loãng cũng bắt được.', 'Even faint scents are caught.') },
          { svg: figCode, alt: q('Não đọc cả tổ hợp thụ thể.', 'The brain reads the whole mix.'), text: q('Rồi so với mùi đã nhớ.', 'Then it checks its memory.') }
        ],
        links: [
          { lesson: 'b11-taste', note: q('Con đã biết mũi người có thụ thể mùi và góp phần tạo hương vị. Chó dùng cùng nguyên tắc, nhưng dụng cụ lớn hơn nhiều.', 'You know the human nose has scent receptors and helps make flavour. Dogs use the same principle with far bigger equipment.') }
        ]
      },
      practice: {
        questions: [
          mc('b11cn-p1', 'find-error',
            q('Bạn nói: “Chó ngửi giỏi chỉ vì lỗ mũi nó to.” Nhầm ở đâu?', 'A friend says, “Dogs smell well just because their nostrils are big.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Con bò lỗ mũi to hơn, sao người ta không dẫn bò đi tìm?', 'A cow has bigger ones. Why not a tracker cow?')],
              [q('Phải nói là nhờ tai to', 'It should say big ears'), q('Tai có thụ thể mùi không?', 'Do ears have scent receptors?')],
              [q('Phải nói là nhờ bốn chân', 'It should say four legs'), q('Con ghế cũng có bốn chân.', 'A chair has four legs too.')],
              [q('Nhờ nhiều thứ cộng lại: ngăn ngửi riêng, rất nhiều tế bào thụ cảm, và phần não lo việc ngửi', 'It takes several things: a separate chamber, a huge number of receptor cells and the brain area for smell'), q('Thiếu một thứ thì mũi to cũng vậy thôi.', 'Without any one, big nostrils do little.'), true]
            ],
            q('Bên trong mũi có những lá xương cuộn, nên diện tích lớn hơn lỗ mũi rất nhiều.', 'Curled bony sheets inside give far more area than the nostrils suggest.'),
            { svg: figP1, alt: q('Mũi chó.', 'A dog’s nose.') }),
          mc('b11cn-p2', 'what-if',
            q('Trong một buổi diễn tập, người trốn xịt nước hoa khắp mình để đánh lạc hướng con chó. Kết quả thường ra sao?', 'In a drill, the person hiding sprays perfume all over to fool the dog. What usually happens?'),
            [
              [q('Chó mất dấu ngay', 'The dog is lost at once'), q('Nước hoa có xoá được mùi cơ thể không, hay chỉ thêm vào?', 'Does perfume erase body scent, or add to it?')],
              [q('Chó hết ngửi được suốt đời', 'It can never smell again'), q('Một chai nước hoa mạnh tới vậy sao?', 'Is one bottle that strong?')],
              [q('Chó vẫn tìm ra', 'The dog still finds the way'), q('Nó tách được từng mùi trong một hỗn hợp.', 'It can pick single scents out of a mixture.'), true],
              [q('Con chó thích mùi đó quá, bỏ luôn cuộc tìm kiếm để mở một tiệm nước hoa ngay cạnh đồn', 'It loves the scent so much that it gives up the search and opens a perfume shop next to the station'), q('Chó có mở tiệm được không?', 'Can a dog run a shop?')]
            ],
            q('Mùi nước hoa có khi còn giúp nó, vì thêm một thứ để theo.', 'The perfume may even help, as one more thing to follow.'),
            { svg: figP2, alt: q('Chai nước hoa.', 'A bottle of perfume.') }),
          mc('b11cn-p3', 'explain',
            q('Khi đánh hơi, chó hít nhiều hơi ngắn liên tục, không hít một hơi thật dài. Làm vậy có lợi gì?', 'When tracking, a dog takes many short sniffs in a row, not one long breath. What is the gain?'),
            [
              [q('Cho đỡ buồn ngủ', 'It keeps it awake'), q('Lúc đang tìm nó có buồn ngủ không?', 'Is it sleepy on a search?')],
              [q('Mỗi hơi là một mẫu không khí mới để so với mẫu trước', 'Each sniff is a fresh air sample to compare with the last'), q('Đậm dần là đi đúng, nhạt dần là đi lạc.', 'Stronger means on track; weaker means off.'), true],
              [q('Cho đẹp', 'It looks smart'), q('Có ai chấm điểm không?', 'Is anybody giving marks?')],
              [q('Vì phổi nó rất nhỏ', 'Its lungs are tiny'), q('Chạy xa được thì phổi có nhỏ không?', 'Would tiny lungs let it run far?')]
            ],
            q('Con cũng tự nhiên hít ngắn mấy cái khi tìm xem mùi lạ từ đâu ra.', 'You also take short sniffs when hunting for a strange smell.'),
            { svg: figP3, alt: q('Đường gấp khúc lên xuống.', 'A zigzag line.') }),
          {
            id: 'b11cn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một giống chó có khoảng 220 triệu tế bào thụ cảm mùi. Người có khoảng 5 triệu. Con chó có gấp bao nhiêu lần?', 'One breed has about 220 million scent receptor cells. A person has about 5 million. How many times as many does the dog have?'),
            figure: { svg: figP4, alt: q('Mũi chó và mũi người.', 'A dog’s nose and a person’s.') },
            answer: 44, tolerance: 0, unit: q('lần', 'times'),
            commonErrors: [
              { value: 215, feedback: q('Con lấy hiệu. Đề hỏi gấp mấy lần.', 'You took the difference. The question asks how many times.') },
              { value: 1100, feedback: q('Con nhân rồi. Thử phép ngược lại.', 'You multiplied. Try the opposite.') }
            ],
            wrongFeedback: q('Muốn biết gấp mấy lần thì làm phép gì?', 'Which operation tells you how many times?'),
            hint: q('Chia số của chó cho số của người.', 'Divide the dog’s number by the person’s.'),
            explain: q('Các nguồn ghi số khác nhau, từ hơn 100 tới gần 300 triệu, tuỳ giống chó.', 'Sources differ, from over 100 to nearly 300 million, by breed.')
          },
          {
            id: 'b11cn-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc hít tới lúc nhận ra mùi, chuyện gì xảy ra? Xếp thứ tự.', 'From sniff to recognition, what happens? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Hơi hít vào mang theo phân tử mùi', 'A sniff brings in scent molecules') },
              { text: q('Phân tử gắn vào thụ thể', 'The molecules bind to receptors') },
              { text: q('Dây thần kinh truyền tín hiệu đi', 'Nerves carry signals away') },
              { text: q('Não so với mùi đã nhớ', 'The brain compares with remembered scents') }
            ],
            wrongFeedback: q('Tín hiệu có được khi chưa có gì gắn vào không?', 'Can there be a signal before anything binds?'),
            hint: q('Hít, gắn, truyền, so.', 'Sniff, bind, send, compare.'),
            explain: q('Đây là một cung cảm ứng: kích thích, thụ thể, dây thần kinh, não.', 'This is sensing in general: stimulus, receptor, nerve, brain.')
          },
          mc('b11cn-p6', 'compute',
            q('Giả sử một con chó hít 4 hơi mỗi giây, mỗi hơi 75 mL. Sau 20 giây, nó đã lấy mẫu bao nhiêu lít không khí?', 'Suppose a dog takes 4 sniffs a second, 75 mL each. How many litres of air has it sampled after 20 seconds?'),
            [
              [q('6 lít', '6 litres'), q('Nhân đủ ba số rồi đổi đơn vị.', 'You used all three numbers and changed units.'), true],
              [q('1,5 lít', '1.5 litres'), q('Mỗi giây có mấy hơi?', 'How many sniffs in each second?')],
              [q('60 lít', '60 litres'), q('Một lít là bao nhiêu mililít?', 'How many millilitres are in a litre?')],
              [q('0,6 lít', '0.6 litres'), q('Kiểm lại chỗ đổi đơn vị.', 'Check the change of units.')]
            ],
            q('Chỉ một phần nhỏ của số không khí đó đi tới ngăn ngửi.', 'Just a small share of that air goes to the smelling chamber.'),
            { svg: figP6, alt: q('Mũi chó và các luồng hơi.', 'A dog’s nose with streams of air.') })
        ]
      },
      apply: {
        intro: q('Con chó làm việc ở sân bay, cây đàn piano, và chuyến đi dạo bị giục.', 'A working dog at the airport, a piano and a hurried walk.'),
        questions: [
          mc('b11cn-a1', 'real-world',
            q('Ở sân bay, một con chó đeo áo làm việc đi ngang. Lan thích quá, muốn vuốt và cho nó cây xúc xích. Lan nên làm gì?', 'At the airport a dog in a working vest walks by. Lan is thrilled and wants to stroke it and give it a sausage. What should she do?'),
            [
              [q('Đứng yên nhìn thôi, muốn gì thì hỏi người dắt chó trước', 'Stand still and just watch; ask the handler before anything else'), q('Nó đang tập trung, đồ ăn và cái vuốt làm nó sao lãng.', 'It is concentrating; food and strokes distract it.'), true],
              [q('Vuốt thật nhanh rồi thôi', 'Give it one quick stroke'), q('Chó lạ có biết trước ý con không?', 'Does a strange dog know what you intend?')],
              [q('Ném xúc xích từ xa', 'Throw the sausage from afar'), q('Con chó đang tìm gì, và nó sẽ chú ý gì?', 'What is it searching for, and what will it notice?')],
              [q('Mặc áo giống nó, bò bốn chân lại gần rồi xin làm đồng nghiệp, hứa đi làm đúng giờ và không sủa bậy', 'Put on a vest like it, crawl up on all fours and apply to be its colleague, promising to be on time'), q('Con chó có tuyển người không?', 'Is the dog hiring?')]
            ],
            q('Chó dẫn đường cho người mù cũng vậy: gọi hay vuốt nó có thể làm chủ nó gặp nguy hiểm.', 'The same goes for guide dogs: calling or stroking one can put its owner in danger.'),
            { svg: figA1, alt: q('Con chó mặc áo làm việc.', 'A dog in a working vest.') }),
          mc('b11cn-a2', 'connect',
            q('Đàn piano chỉ có 88 phím. Bấm mấy phím cùng lúc thì ra một hợp âm, mà số hợp âm thì nhiều vô kể. Giống điều gì trong bài?', 'A piano has just 88 keys. Press a few at once for a chord, and the number of chords is beyond counting. What in the lesson is this like?'),
            [
              [q('Thở ra bằng khe bên', 'Breathing out by side slits'), q('Hợp âm có liên quan tới đường thoát khí không?', 'Do chords concern an air exit?')],
              [q('Chó cần nghỉ mát', 'A dog needing cool rests'), q('Có ai mệt ở đây không?', 'Is anyone tired here?')],
              [q('Dấu mới, dấu cũ', 'New prints and old'), q('Câu này nói về thời gian hay về tổ hợp?', 'Is this about time or combinations?')],
              [q('Mỗi mùi bật sáng một tổ hợp thụ thể, nên ít loại vẫn phân biệt được rất nhiều', 'Each scent lights up its own mix of receptors, so a few kinds can tell many apart'), q('Não đọc cả bộ, không đọc từng cái.', 'The brain reads the set, not single ones.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: phím đàn chỉ có bấm hay không, còn thụ thể có thể đáp mạnh hay yếu.', 'The picture breaks at one point: we think of keys as pressed or not, while receptors may answer strongly or weakly.'),
            { svg: figA2, alt: q('Phím đàn piano.', 'Piano keys.') }),
          {
            id: 'b11cn-a3', type: 'open', kind: 'explain',
            prompt: q('Dắt chó đi dạo, bạn con bực: “Đi thì đi, cứ dừng lại ngửi gốc cây hoài!” rồi giật mạnh dây. Con nói gì?', 'On a dog walk your friend grumbles, “Walk or do not walk, but stop sniffing trees!” and yanks the lead. What do you say?'),
            figure: { svg: figA3, alt: q('Chiếc giày.', 'A shoe.') },
            points: [
              q('Ngửi là cách chó đọc tin tức: ai vừa đi qua, khoẻ hay yếu.', 'Sniffing is how dogs read the news: who passed, and how they are.'),
              q('Giật dây mạnh làm chó đau cổ và sợ.', 'Yanking the lead hurts its neck and scares it.'),
              q('Có thể thoả thuận: chỗ này cho ngửi, chỗ kia đi nhanh.', 'Make a deal: sniff here, walk briskly there.')
            ],
            model: q('Con nói: “Khoan, nó đang coi tin nhắn đó. Gốc cây này như cái bảng tin của tụi chó vậy. Mày thử đang đọc truyện mà có người giật cái cổ mày coi. Cho nó ngửi một phút, rồi mình gọi nó đi, thưởng miếng bánh là nó theo liền à.”', 'I say, “Wait, it is checking its messages. This tree is the dogs’ notice board. Imagine somebody yanking your neck while you read a comic. Give it a minute, then we call it, offer a treat, and it will come along at once.”'),
            explain: q('Được ngửi thoải mái cũng làm chó mệt và vui như được chạy.', 'A good sniff can leave a dog as tired and happy as a run.')
          }
        ],
        mission: q('Nhỏ một giọt dầu gió hay vani vào một chén, bốn chén kia để không. Che lại, xáo chỗ. Đứng xa một sải tay, con tìm ra chén nào không?', 'Put a drop of vanilla in one of five cups. Cover and shuffle them. From an arm’s length away, can you find which one it is?')
      },
      review: {
        cards: [
          { id: 'b11cn-r1', front: q('Trong mũi chó, không khí chia mấy đường?', 'How many ways does air split in a dog’s nose?'), back: q('Hai: xuống phổi và lên ngăn ngửi.', 'Two: to the lungs and to the smelling chamber.') },
          { id: 'b11cn-r2', front: q('Phân tử mùi gắn vào đâu?', 'What do scent molecules bind to?'), back: q('Thụ thể trên tế bào thụ cảm.', 'Receptors on sensory cells.') },
          { id: 'b11cn-r3', front: q('Chó biết hướng đi của dấu chân nhờ đâu?', 'How does a dog tell the direction of a trail?'), back: q('Dấu mới đậm mùi hơn dấu cũ.', 'Newer prints smell stronger than older ones.') },
          { id: 'b11cn-r4', front: q('Chó nghiệp vụ học bằng cách nào?', 'How do working dogs learn?'), back: q('Tìm đúng thì được thưởng.', 'They are rewarded for a find.') },
          { id: 'b11cn-r5', front: q('Bị chó cắn thì làm gì?', 'What if a dog bites you?'), back: q('Rửa xà phòng 15 phút, báo người lớn, đi tiêm ngừa dại.', 'Wash with soap for 15 minutes, tell an adult, get rabies shots.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
