/* Lesson: p12-cavitation — Xâm thực: áp suất hơi, nước sôi khi áp suất tụt, bong bóng bẹp, tôm gõ mõ (Vật lí 12, chuyển thể, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-cavitation/bubble-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bae6fd', GY = '#cbd5e1', DG = '#475569', SK = '#fed7aa', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function glass(x, y, c) { return rect(x - 18, y + 14, 36, 34, c, 2, c, 1) + path('M' + (x - 19) + ',' + y + ' V' + (y + 50) + ' H' + (x + 19) + ' V' + y, INK, 4); }
  function claw(x, y, open) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="16" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>' + (open ? path('M' + (x + 14) + ',' + (y - 10) + ' L' + (x + 34) + ',' + (y - 28), INK, 9) + path('M' + (x + 20) + ',' + (y + 6) + ' L' + (x + 42) + ',' + (y + 2), INK, 9) : path('M' + (x + 14) + ',' + (y - 6) + ' L' + (x + 42) + ',' + (y - 4) + ' M' + (x + 18) + ',' + (y + 6) + ' L' + (x + 42) + ',' + (y + 4), INK, 8)); }
  function prop(x, y) { return '<ellipse cx="' + x + '" cy="' + (y - 22) + '" rx="10" ry="21" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>' + '<path d="M' + x + ',' + y + ' Q' + (x + 38) + ',' + (y - 4) + ' ' + (x + 36) + ',' + (y + 20) + ' Q' + (x + 14) + ',' + (y + 24) + ' ' + x + ',' + y + ' Z M' + x + ',' + y + ' Q' + (x - 38) + ',' + (y - 4) + ' ' + (x - 36) + ',' + (y + 20) + ' Q' + (x - 14) + ',' + (y + 24) + ' ' + x + ',' + y + ' Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>' + ball(x, y, 9, GY); }
  function inward(x, y) { return path('M' + (x - 42) + ',' + y + ' H' + (x - 24) + ' M' + (x - 30) + ',' + (y - 6) + ' L' + (x - 23) + ',' + y + ' L' + (x - 30) + ',' + (y + 6) + ' M' + (x + 42) + ',' + y + ' H' + (x + 24) + ' M' + (x + 30) + ',' + (y - 6) + ' L' + (x + 23) + ',' + y + ' L' + (x + 30) + ',' + (y + 6) + ' M' + x + ',' + (y - 44) + ' V' + (y - 24) + ' M' + (x - 6) + ',' + (y - 30) + ' L' + x + ',' + (y - 23) + ' L' + (x + 6) + ',' + (y - 30) + ' M' + x + ',' + (y + 44) + ' V' + (y + 24) + ' M' + (x - 6) + ',' + (y + 30) + ' L' + x + ',' + (y + 23) + ' L' + (x + 6) + ',' + (y + 30), BL, 4); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(claw(88, 66, true) + path('M64,82 L56,104 M78,84 L74,106', INK, 4) + ball(68, 58, 3, INK) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figPush = centred(glass(104, 56, LB) + path('M84,14 V40 M77,33 L84,41 L91,33 M124,14 V40 M117,33 L124,41 L131,33', RD, 4) + path('M104,66 V48 M97,55 L104,47 L111,55', BL, 4), 96);
  var figPump = centred(rect(66, 24, 76, 84, WH, 10) + glass(104, 52, LB) + ball(98, 76, 4, WH) + ball(112, 84, 4, WH) + ball(106, 92, 4, WH) + path('M124,24 V12 H146', DG, 5), 94);
  var figFast = centred(path('M56,36 Q104,62 152,36 M56,92 Q104,66 152,92', INK, 5) + path('M60,64 H78 M88,64 H122 M114,57 L123,64 L114,71 M132,64 H148', BL, 4), 96);

  /* learning part 2 */
  var figBorn = centred(claw(82, 64, false) + ball(140, 63, 13, WH), 96);
  var figCrush = centred(inward(104, 63) + ball(104, 63, 13, WH), 96);
  var figFlash = centred(path('M104,18 V40 M104,86 V108 M60,63 H82 M126,63 H148 M74,33 L88,47 M120,79 L134,93 M134,33 L120,47 M88,79 L74,93', '#f59e0b', 5) + ball(104, 63, 9, YL), 96);

  /* learning part 3 */
  var figShip = centred(prop(104, 60) + ball(70, 34, 4, WH) + ball(60, 46, 5, WH) + ball(140, 34, 4, WH) + ball(148, 46, 5, WH), 96);
  var figClean = centred(path('M58,40 V106 H150 V40', INK, 5) + rect(61, 56, 86, 47, LB, 1, LB, 1) + '<circle cx="86" cy="80" r="13" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/><circle cx="122" cy="80" r="13" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M99,80 H109', INK, 4) + ball(70, 66, 3, WH) + ball(104, 64, 3, WH) + ball(140, 66, 3, WH), 96);

  /* questions */
  var figC1 = card(glass(84, 52, LB) + ball(78, 78, 4, WH) + ball(90, 88, 4, WH) + rect(120, 50, 24, 44, SK, 8) + sep(172) + ques(286, 84), 126);
  var figC2 = card(ball(78, 63, 17, WH) + ball(134, 63, 17, WH) + path('M78,38 V20 M71,27 L78,19 L85,27', GY, 4) + sep(172) + ques(286, 84), 126);
  var figP1 = card(path('M60,54 V104 H132 V54 M132,66 H152', INK, 5) + '<path d="M96,106 Q80,118 96,122 Q112,118 96,106 Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="2"/>' + sep(172) + ques(286, 84), 126);
  var figP2 = card(claw(94, 64, true) + sep(172) + ques(286, 84), 126);
  var figP3 = card('<ellipse cx="100" cy="76" rx="42" ry="17" fill="' + DG + '" stroke="' + INK + '" stroke-width="3"/>' + rect(92, 44, 18, 16, DG, 2) + path('M146,64 V88', INK, 5) + path('M56,20 Q68,12 80,20 Q92,28 104,20 Q116,12 128,20 Q140,28 152,20', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP4 = card(path('M56,18 Q68,10 80,18 Q92,26 104,18 Q116,10 128,18 Q140,26 152,18', BL, 4) + path('M104,32 V100 M95,91 L104,101 L113,91', DG, 5) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(claw(82, 64, false) + path('M130,64 H152 M145,57 L153,64 L145,71', BL, 4) + sep(172) + ques(286, 84), 126);
  var figA1 = card(path('M58,58 V108 H150 V58', INK, 5) + rect(61, 74, 86, 31, LB, 1, LB, 1) + '<path d="M96,14 H112 V50 Q104,60 96,50 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figA2 = card('<path d="M66,92 Q66,34 104,34 Q142,34 142,92 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="4"/>' + path('M142,80 L156,72 M144,88 H158', RD, 4) + sep(172) + ques(286, 84), 126);
  var figA3 = card(prop(104, 58) + ball(82, 70, 2, INK) + ball(76, 74, 2, INK) + ball(124, 70, 2, INK) + ball(130, 76, 2, INK) + ball(104, 32, 2, INK) + sep(172) + ques(286, 84), 126);
  var figSummary = figCrush;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-cavitation',
    version: 1,
    minutes: 45,
    summary: q('Nước chảy nhanh thì áp suất tụt, có thể hoá hơi dù đang mát. Bong bóng đó bẹp lại rất mạnh: tôm dùng để săn mồi, chân vịt thì bị rỗ.', 'Fast water has low pressure and may turn to vapour while cool. The bubble is crushed hard: a shrimp hunts with it, a propeller is pitted by it.'),
    terms: [q('xâm thực', 'cavitation'), q('áp suất hơi', 'vapour pressure'), q('ngưng tụ', 'condense'), q('chân vịt', 'propeller')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bí Mật Động Vật', verified: '2026-12-27', title: q('Tôm gõ mõ tạo tiếng nổ dưới nước thế nào?', 'How does a snapping shrimp bang under water? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Sody-KkCVaI' },
      { kind: 'video', lang: 'en', source: 'BBC Earth Science', verified: '2026-12-27', title: q('Bong bóng của tôm súng (tiếng Anh)', 'Pistol shrimp’s cavitation bubble'), url: 'https://www.youtube.com/watch?v=1wBYPjkGRdo' }
    ],
    steps: {
      hook: {
        scenario: q('Lặn gần rạn san hô, tai nghe lách tách như rang bắp. Thủ phạm là một con tôm bằng ngón tay, một càng nhỏ, một càng to đùng. Nó sập càng cách con cua một chút, không hề chạm, mà cua lăn ra.', 'Dive near a reef and you hear crackling, like popcorn. The culprit is a finger-sized shrimp with one small claw and one huge one. It snaps near a crab, never touching it, and the crab keels over.'),
        prompt: q('Tiếng nổ phát ra từ đâu?', 'Where does the bang come from?'),
        figure: { svg: figHook, alt: q('Con tôm có càng rất to.', 'A shrimp with a huge claw.') },
        options: [
          { text: q('Hai ngón càng đập vào nhau', 'The two halves of the claw clacking') },
          { text: q('Vỏ con cua bị nứt', 'The crab’s shell cracking') },
          { text: q('Một bong bóng bị bẹp', 'A bubble being crushed') }
        ],
        answer: 2,
        reveal: q('Từ một bong bóng. Càng sập nhanh tới mức phóng ra một tia nước. Áp suất ở đó tụt xuống, nước bỗng hoá hơi thành bong bóng, dù biển vẫn mát. Rồi nước xung quanh xô vào, bong bóng bẹp dí và nổ đoàng. Cú dội đó làm con cua choáng.', 'From a bubble. The claw shuts so fast that it fires a jet. Pressure there drops and water turns to a bubble of vapour, though the sea is cool. Then the water around shoves in, the bubble is crushed, and bang. The shock stuns the crab.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-cavitation/bubble-lab',
        tasks: [
          { id: 'p12cv-t1', auto: true, text: q('Mở Nước có sôi không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Will it boil?. Get 4 cases right on the first guess.') },
          { id: 'p12cv-t2', auto: true, text: q('Mở Hại hay lợi. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Harm or help. Get 4 cases right on the first guess.') },
          { id: 'p12cv-t3', auto: false, text: q('Mở vòi nước thật mạnh rồi khép dần, lắng nghe. Lúc nào ống kêu rít to nhất? Khoá vòi lại cho khỏi phí nước, rồi đánh dấu.', 'Open a tap fully, then close it bit by bit and listen. When is the hiss loudest? Turn it off to save water, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Sôi mà không cần lửa', 'Boiling with no fire'), items: [
              { svg: figPush, alt: q('Hơi nước đẩy lên, không khí ép xuống.', 'Vapour pushing up, air pressing down.'), text: q('Nước sôi khi **áp suất hơi** của nó thắng **sức ép bên ngoài**. Bình thường phải đun nóng mới thắng nổi.', 'Water boils when its **vapour pressure** beats the **push from outside**. Normally that takes heating.') },
              { svg: figPump, alt: q('Hộp hút khí, nước sôi bên trong.', 'A pumped-out box with boiling water.'), text: q('Ở 20 °C, hơi nước chỉ đẩy được cỡ **2%** khí quyển. Ép ít hơn mức đó thì nước **sôi ngay**.', 'At 20 °C, water vapour pushes with about **2%** of an atmosphere. Press less than that and water **boils at once**.') },
              { svg: figFast, alt: q('Nước qua chỗ hẹp thì chảy nhanh.', 'Water speeding through a narrow part.'), text: q('Trong dòng nước, chỗ nào **chảy nhanh hơn** thì **áp suất thấp hơn**.', 'In a stream of water, wherever it **flows faster** the **pressure is lower**.') }
          ] },
          { type: 'check', question: mc('p12cv-c1', 'predict',
            q('Đặt ly nước nguội vào hộp kín rồi hút gần hết không khí. Nước sùng sục sôi. Mở hộp ra nhúng tay vào liền thì thấy sao?', 'Put a glass of cool water in a sealed box and pump out nearly all the air. It bubbles and boils. Open up and dip a finger in at once. How does it feel?'),
            [
              [q('Bỏng rát như nước pha trà', 'Scalding, like water for tea'), q('Có ai đốt lửa dưới ly không?', 'Was there a fire under the glass?')],
              [q('Mát, còn lạnh hơn lúc đầu', 'Cool, even colder than before'), q('Phân tử bay đi mang theo nhiệt của phần ở lại.', 'Escaping molecules take heat from those that stay.'), true],
              [q('Ấm như nước tắm', 'Warm like a bath'), q('Nhiệt đó lấy từ đâu ra?', 'Where would the heat come from?')],
              [q('Nhột, vì mấy bọt nước đang rủ nhau cù lét ngón tay', 'Ticklish, as the bubbles plot to tickle your finger'), q('Mở hộp rồi thì nước còn sôi không?', 'Does it still boil once opened?')]
            ],
            q('Sôi không có nghĩa là nóng. Sôi là lúc hơi nước thắng được sức ép từ bên ngoài.', 'Boiling does not mean hot. It means the vapour has beaten the push from outside.'),
            { svg: figC1, alt: q('Ly nước có bọt và một ngón tay.', 'A glass with bubbles and a finger.') }) },
          { type: 'chain', title: q('Bong bóng sinh ra rồi bẹp', 'A bubble is born, then crushed'), items: [
              { svg: figBorn, alt: q('Bong bóng hiện ra trước càng tôm.', 'A bubble appearing before the claw.'), text: q('Tia nước quá nhanh thì áp suất tụt tới mức nước **hoá hơi**: đó là **xâm thực**.', 'When a jet is fast enough, pressure falls until water **turns to vapour**: this is **cavitation**.') },
              { svg: figCrush, alt: q('Nước bốn phía ép bong bóng.', 'Water pressing a bubble from all sides.'), text: q('Bong bóng trôi khỏi chỗ đó, **áp suất trở lại**. Nước xung quanh **xô vào** và ép nó bẹp dí.', 'The bubble leaves that spot and **pressure returns**. The surrounding water **shoves in** and flattens it.') },
              { svg: figFlash, alt: q('Bong bóng loé sáng lúc bẹp.', 'A flash as the bubble is crushed.'), text: q('Hơi bị nén đột ngột nên **nóng trên 4000 °C** trong chớp mắt, có khi **loé sáng**.', 'Vapour squeezed so suddenly gets **hotter than 4000 °C** for an instant, sometimes with a **flash**.') }
          ] },
          { type: 'check', question: mc('p12cv-c2', 'explain',
            q('Bong bóng trong nồi nước sôi nổi lên, vỡ lụp bụp nhẹ nhàng. Bong bóng do tôm tạo ra thì bẹp cái đoàng. Khác ở đâu?', 'Bubbles in a boiling pot rise and pop softly. The shrimp’s bubble is crushed with a bang. What is the difference?'),
            [
              [q('Nước biển mặn hơn', 'Sea water is saltier'), q('Muối có đẩy bong bóng bẹp lại không?', 'Does salt squash a bubble?')],
              [q('Tôm mạnh hơn bếp', 'A shrimp beats a stove'), q('Lúc bong bóng bẹp, tôm còn đang làm gì nó không?', 'Is the shrimp still touching it then?')],
              [q('Áp suất trở lại, hơi ngưng tụ, bên trong rỗng tuếch', 'Pressure returns, the vapour condenses, nothing is left inside'), q('Không còn gì chống đỡ thì nước xô vào hết tốc lực.', 'With nothing holding it up, water rushes in at full speed.'), true],
              [q('Bong bóng của tôm nhát gan, thấy cá mập là co rúm người lại', 'The shrimp’s bubble is timid and curls up when a shark swims by'), q('Bong bóng có mắt không?', 'Has a bubble got eyes?')]
            ],
            q('Trong nồi, nước xung quanh cũng nóng, nên bong bóng vẫn đầy hơi cho tới lúc lên mặt nước.', 'In a pot the water around is hot too, so a bubble stays full of vapour until it reaches the top.'),
            { svg: figC2, alt: q('Hai bong bóng, một cái đang nổi lên.', 'Two bubbles, one rising.') }) },
          { type: 'chain', title: q('Khổ cho tàu, lợi cho tiệm kính', 'Bad for ships, good for opticians'), items: [
              { svg: figShip, alt: q('Bọt quanh cánh chân vịt.', 'Bubbles around a propeller.'), text: q('**Chân vịt** quay quá nhanh cũng sinh bọt. Bọt bẹp sát mặt thép, gõ mãi thành **lỗ rỗ**, lại **ồn**.', 'A **propeller** turning too fast makes bubbles too. Crushed against steel, they **pit** it and make **noise**.') },
              { svg: figClean, alt: q('Mắt kính trong bể siêu âm.', 'Glasses in an ultrasonic bath.'), text: q('**Bể siêu âm** cố ý tạo bọt nhỏ để gõ **chất bẩn** khỏi kẽ kính, nữ trang, đồ y tế.', 'An **ultrasonic bath** makes tiny bubbles on purpose to knock **dirt** from glasses, jewels and medical tools.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ bong bóng tròn và chỉ có hơi nước. Thật ra nó méo, có lẫn khí tan trong nước, và thường đi cả đám.', 'We draw round bubbles of pure vapour. Real ones are lopsided, hold some dissolved gas and come in crowds.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chỗ nào áp suất tụt, và chỗ nào nó trở lại?', 'Ask: where does pressure drop, and where does it return?') },
        keyPoints: [
          { svg: figFast, alt: q('Chảy nhanh thì áp suất thấp.', 'Fast flow, low pressure.'), text: q('Đủ thấp thì nước mát cũng hoá hơi.', 'Low enough, and cool water vaporises.') },
          { svg: figCrush, alt: q('Áp suất trở lại thì bong bóng bẹp.', 'Pressure returns and the bubble is crushed.'), text: q('Cú bẹp rất mạnh và ồn.', 'The crush is hard and loud.') },
          { svg: figShip, alt: q('Bọt làm rỗ thép, mà cũng rửa sạch kính.', 'Bubbles pit steel, yet clean glasses.'), text: q('Hại hay lợi là do mình đặt đúng chỗ.', 'Harm or help depends on where.') }
        ],
        links: [
          { lesson: 'p12-latent', note: q('Con đã biết hoá hơi cần nhiệt. Ở đây nước hoá hơi nhờ áp suất tụt, và lấy nhiệt từ chính nó.', 'You know that turning to vapour takes heat. Here a pressure drop does it, and the heat comes from the water itself.') }
        ]
      },
      practice: {
        questions: [
          mc('p12cv-p1', 'find-error',
            q('Bạn nói: “Muốn nước sôi thì phải đun nóng. Không còn cách nào khác.” Nhầm ở đâu?', 'A friend says, “To boil water you must heat it. There is no other way.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Trên núi cao, nước sôi có cần nóng bằng ở nhà không?', 'On a high mountain, must water be as hot to boil?')],
              [q('Phải nói là đun bằng củi mới sôi', 'It should say firewood is needed'), q('Bếp điện thì sao?', 'What about an electric stove?')],
              [q('Phải nói là nước chỉ sôi khi có người đứng canh và huýt sáo', 'It should say water boils when someone watches and whistles'), q('Nước có nghe được không?', 'Can water hear?')],
              [q('Hạ áp suất đủ thấp thì nước nguội cũng sôi', 'Lower the pressure enough and cool water boils too'), q('Có hai cách: tăng sức đẩy, hoặc bớt sức ép.', 'Two ways: more push from inside, or less from outside.'), true]
            ],
            q('Người ta sấy thực phẩm, làm cô đặc sữa ở áp suất thấp để khỏi phải đun nóng nhiều.', 'Low pressure is used to dry food and thicken milk without much heating.'),
            { svg: figP1, alt: q('Nồi trên lửa.', 'A pot over a flame.') }),
          mc('p12cv-p2', 'what-if',
            q('Giả sử con tôm khép càng thật chậm, từ từ như người ta đóng cửa sổ. Chuyện gì xảy ra?', 'Suppose the shrimp shut its claw slowly, like someone closing a window. What would happen?'),
            [
              [q('Tiếng nổ to hơn', 'A louder bang'), q('Nước bị đẩy ra nhanh hay chậm?', 'Is the water pushed out fast or slowly?')],
              [q('Vẫn nổ như thường', 'The same bang'), q('Bong bóng cần điều kiện gì?', 'What does the bubble need?')],
              [q('Nước chảy ra lững lờ, chẳng có bong bóng nào', 'Water drifts out and no bubble forms'), q('Nước chảy chậm thì áp suất không tụt đủ.', 'Slow water means too small a pressure drop.'), true],
              [q('Con mồi vỗ tay khen tôm lịch sự rồi mời vào nhà uống trà', 'The prey claps, praises its manners and invites it in for tea'), q('Cua có pha trà không?', 'Do crabs make tea?')]
            ],
            q('Tôm có khớp càng như lẫy nỏ: gài lại, dồn sức, rồi bật ra một lần.', 'The claw joint works like a crossbow catch: lock, load, then let go at once.'),
            { svg: figP2, alt: q('Cái càng đang mở.', 'An open claw.') }),
          mc('p12cv-p3', 'explain',
            q('Tàu ngầm muốn đi êm. Thuyền trưởng cho lặn sâu hơn, chân vịt vẫn quay y như cũ, và tiếng ồn giảm hẳn. Vì sao?', 'A submarine wants to be quiet. The captain dives deeper, the propeller turning just as before, and the noise drops. Why?'),
            [
              [q('Dưới sâu tối quá', 'It is too dark down there'), q('Tối thì tiếng có nhỏ đi không?', 'Does darkness lower sound?')],
              [q('Nước ép mạnh hơn nên khó sinh ra bọt', 'Water presses harder, so bubbles hardly form'), q('Ít bọt thì ít tiếng bẹp.', 'Fewer bubbles, fewer bangs.'), true],
              [q('Cá ở dưới đó ít hơn', 'There are fewer fish'), q('Cá có làm chân vịt ồn không?', 'Do fish make propellers noisy?')],
              [q('Nước dưới đó hết muối', 'There is no salt down there'), q('Biển sâu có hết mặn không?', 'Is the deep sea fresh water?')]
            ],
            q('Muốn êm thì còn cách khác: cánh to, quay chậm, uốn cong khéo.', 'There are other ways to be quiet: big, slow, cleverly curved blades.'),
            { svg: figP3, alt: q('Tàu ngầm dưới mặt nước.', 'A submarine under the surface.') }),
          {
            id: 'p12cv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Trên mặt biển áp suất là 100 kPa. Cứ xuống sâu thêm 1 m thì tăng 10 kPa. Ở độ sâu 15 m, áp suất là bao nhiêu?', 'At the sea surface the pressure is 100 kPa. Every 1 m further down adds 10 kPa. What is the pressure 15 m down?'),
            figure: { svg: figP4, alt: q('Mặt biển và mũi tên đi xuống.', 'The sea surface and an arrow down.') },
            answer: 250, tolerance: 0, unit: q('kPa', 'kPa'),
            commonErrors: [
              { value: 150, feedback: q('Đó là phần do nước. Không khí trên mặt biển còn ép không?', 'That is the water’s share. Is the air above still pressing?') },
              { value: 1500, feedback: q('Con nhân áp suất trên mặt với độ sâu. Mỗi mét thêm bao nhiêu?', 'You multiplied the surface pressure by the depth. How much does each metre add?') }
            ],
            wrongFeedback: q('Tính phần tăng thêm do nước trước.', 'First find what the water adds.'),
            hint: q('Phần của nước cộng với phần của không khí.', 'The water’s share plus the air’s share.'),
            explain: q('Càng sâu, nước càng bị ép, nên càng khó hoá hơi.', 'The deeper, the harder water is squeezed, and the harder it is to turn to vapour.')
          },
          {
            id: 'p12cv-p5', type: 'order', kind: 'predict',
            prompt: q('Một phát bắn của con tôm. Xếp thứ tự.', 'One shot from the shrimp. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Càng sập lại thật nhanh', 'The claw snaps shut very fast') },
              { text: q('Một tia nước phóng ra', 'A jet of water shoots out') },
              { text: q('Áp suất tụt, bong bóng hơi hiện ra', 'Pressure drops and a vapour bubble appears') },
              { text: q('Bong bóng bẹp lại, kêu đoàng', 'The bubble is crushed with a bang') }
            ],
            wrongFeedback: q('Cái gì đẩy nước đi?', 'What pushes the water out?'),
            hint: q('Sập, phóng, phồng, bẹp.', 'Snap, shoot, swell, crush.'),
            explain: q('Từ đầu tới cuối chưa hết một cái chớp mắt.', 'It is all over in less than a blink.')
          },
          mc('p12cv-p6', 'compute',
            q('Tia nước bay 25 m/s tới con mồi cách đó 5 mm. Mất bao lâu? (1 ms là một phần nghìn giây.)', 'The jet travels at 25 m/s to prey 5 mm away. How long does it take? (1 ms is a thousandth of a second.)'),
            [
              [q('0,2 ms', '0.2 ms'), q('Đổi mm ra m rồi chia cho tốc độ.', 'Change mm to m, then divide by the speed.'), true],
              [q('5 ms', '5 ms'), q('Con chia ngược, và quên đổi đơn vị.', 'You divided the wrong way and skipped the units.')],
              [q('125 ms', '125 ms'), q('Quãng đường nhân tốc độ có ra thời gian không?', 'Does distance times speed give time?')],
              [q('2 ms', '2 ms'), q('Con đổi mm ra m bị lệch một lần mười.', 'Your change from mm to m is off by ten.')]
            ],
            q('Một cái chớp mắt dài hơn vậy cả nghìn lần, nên con mồi không kịp né.', 'A blink lasts a thousand times longer, so prey cannot dodge.'),
            { svg: figP6, alt: q('Càng tôm và mũi tên.', 'A claw and an arrow.') })
        ]
      },
      apply: {
        intro: q('Bể rửa ở tiệm kính, cái nhà hơi bị xì, và chiếc ghe của chú Tư.', 'An optician’s bath, a leaky bouncy tent and a noisy boat.'),
        questions: [
          mc('p12cv-a1', 'real-world',
            q('Tiệm kính có bể siêu âm đang rung ù ù để rửa gọng. Nam tính thò ngón tay vào coi có nhột không. Con nói gì?', 'An optician’s ultrasonic bath is humming away, cleaning frames. Nam wants to stick a finger in to see if it tickles. What do you say?'),
            [
              [q('Đừng, bọt trong đó gõ được cả chất bẩn cứng thì cũng làm đau tay', 'Do not: bubbles that chip off hard dirt can hurt a finger too'), q('Muốn lấy đồ ra thì chờ tắt máy.', 'To take things out, wait until it is off.'), true],
              [q('Nhúng nhanh thì không sao', 'A quick dip is fine'), q('Sóng siêu âm rung mấy lần trong một giây?', 'How often does ultrasound shake in a second?')],
              [q('Nhúng cả bàn tay cho đều', 'Put the whole hand in'), q('Nhiều da hơn thì an toàn hơn sao?', 'Is more skin safer?')],
              [q('Rủ thêm mấy bạn, mỗi đứa nhúng một ngón rồi chấm điểm', 'Invite friends, dip a finger each and give marks out of ten'), q('Đông người thì máy có nhẹ tay hơn không?', 'Is the machine gentler with a crowd?')]
            ],
            q('Đồ trong tiệm thì hỏi chủ trước. Lỡ nhúng tay mà thấy rát hay tê thì rút ra liền, báo người lớn.', 'Ask before touching things in a shop. If a hand did go in and stings or feels numb, pull it out and tell an adult.'),
            { svg: figA1, alt: q('Ngón tay trên bể nước.', 'A finger above a water bath.') }),
          mc('p12cv-a2', 'connect',
            q('Cả nhóm ngồi tựa quanh một nhà hơi. Van bung, hơi thoát sạch, ai cũng ngã nhào vô giữa, cụng đầu cái cốp. Giống điều gì trong bài?', 'Friends lean all round a bouncy tent. The valve bursts, the air is gone, and everyone tumbles into the middle and bumps heads. What in the lesson is this like?'),
            [
              [q('Lò xo càng tôm đang gài lại', 'The claw locking before a shot'), q('Lúc này đang dồn sức hay đang mất chỗ dựa?', 'Is force building, or support vanishing?')],
              [q('Nước sâu ép khó sinh bọt', 'Deep water keeping bubbles away'), q('Cái nhà hơi đang sinh ra hay mất đi?', 'Is the tent appearing or vanishing?')],
              [q('Nước sôi khi nóng', 'Water boiling when hot'), q('Ở đây có ai đun nóng gì không?', 'Is anyone heating anything?')],
              [q('Hơi biến mất, nước bốn phía ùa vào một chỗ', 'Vapour vanishes and water from all sides rushes to one spot'), q('Ruột rỗng thì bên ngoài sụp vào.', 'An empty inside lets the outside fall in.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: các bạn ngã chậm, còn nước lao nhanh tới mức chút hơi còn lại bị ép nóng rực.', 'The picture breaks at one point: friends fall slowly, but water comes so fast that leftover vapour is squeezed white-hot.'),
            { svg: figA2, alt: q('Nhà hơi bị xì.', 'A leaking bouncy tent.') }),
          {
            id: 'p12cv-a3', type: 'open', kind: 'explain',
            prompt: q('Ghe chú Tư dạo này ồn, cánh chân vịt rỗ lỗ chỗ. Chú nói: “Chắc nước mặn ăn.” Con giải thích thêm và khuyên chú sao?', 'A neighbour’s boat has become noisy and its propeller is full of tiny pits. “Must be the salt water,” he says. What can you add and advise?'),
            figure: { svg: figA3, alt: q('Chân vịt có nhiều lỗ rỗ.', 'A pitted propeller.') },
            points: [
              q('Quay nhanh quá thì áp suất sau cánh tụt, nước hoá hơi thành bọt.', 'Spin too fast and pressure behind the blade drops, making bubbles.'),
              q('Bọt bẹp sát cánh, gõ hàng triệu lần nên rỗ. Nước mặn góp thêm.', 'Bubbles crushed by the blade hit it millions of times. Salt adds to it.'),
              q('Bớt ga, nhờ thợ coi cánh. Tắt máy hẳn rồi mới lại gần.', 'Ease off, have it checked. Engine fully off before going near.')
            ],
            model: q('Con nói: “Nước mặn có góp phần, mà còn thủ phạm nữa chú. Chân vịt quay nhanh quá thì sinh ra bọt hơi, bọt bẹp lại gõ vô cánh như búa tí hon.” Con khuyên chú bớt ga, chở ít lại, rồi nhờ thợ coi cánh có hợp với máy không. Con dặn chú tắt máy hẳn rồi hãy sờ vô.', 'I say, “Salt plays a part, but there is another culprit. A propeller turning too fast makes vapour bubbles, and when they are crushed they hit it like tiny hammers.” I suggest easing off, carrying less, and asking a mechanic if the propeller suits the engine. And: engine fully off before touching it.'),
            explain: q('Kĩ sư phải tính cả bong bóng khi vẽ một chân vịt.', 'Engineers must plan for bubbles when they draw a propeller.')
          }
        ],
        mission: q('Lấy ống tiêm nhựa mới, KHÔNG có kim. Hút một ít nước ấm vừa tay, đẩy hết khí ra, bịt đầu ống bằng ngón tay rồi kéo mạnh pít-tông. Bọt hiện ra! Thả tay thì sao? Phần lớn bọt là khí tan trong nước, một phần là hơi nước.', 'Take a new plastic syringe with NO needle. Draw in some hand-warm water, push out all the air, seal the tip with a finger and pull the plunger hard. Bubbles appear! What if you let go? Most of it is gas that was dissolved, part is vapour.')
      },
      review: {
        cards: [
          { id: 'p12cv-r1', front: q('Nước mát sôi được không?', 'Can cool water boil?'), back: q('Được, nếu áp suất đủ thấp.', 'Yes, if the pressure is low enough.') },
          { id: 'p12cv-r2', front: q('Chỗ nước chảy nhanh thì áp suất sao?', 'What is the pressure where water runs fast?'), back: q('Thấp hơn.', 'Lower.') },
          { id: 'p12cv-r3', front: q('Xâm thực là gì?', 'What is cavitation?'), back: q('Bọt hơi sinh ra khi áp suất tụt, rồi bẹp lại.', 'Vapour bubbles form as pressure drops, then get crushed.') },
          { id: 'p12cv-r4', front: q('Vì sao chân vịt bị rỗ?', 'Why do propellers get pitted?'), back: q('Bọt bẹp sát mặt thép, gõ hoài.', 'Bubbles crushed against the steel keep hitting it.') },
          { id: 'p12cv-r5', front: q('Xâm thực có ích ở đâu?', 'Where is cavitation useful?'), back: q('Bể siêu âm rửa kính.', 'Ultrasonic cleaning baths.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
