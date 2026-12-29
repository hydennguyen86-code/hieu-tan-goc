/* Lesson: b11-leech — Con đỉa: hirudin khoá thrombin, vì sao máu chảy lâu, cách gỡ, đỉa trong y khoa, lời đồn (Sinh học 11, tuần hoàn và đông máu, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-leech/bite-lab'].model, D = M.draw;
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
  var LG = '#4d7c0f';
  function leech(x, y, k) { function p(a, b) { return (x + a * k) + ',' + (y + b * k); }
    return '<path d="M' + p(-30, 10) + ' Q' + p(-22, -14) + ' ' + p(-2, -4) + ' Q' + p(12, 2) + ' ' + p(24, -14) + ' Q' + p(32, -14) + ' ' + p(32, -6) + ' Q' + p(18, 18) + ' ' + p(-2, 14) + ' Q' + p(-16, 8) + ' ' + p(-22, 16) + ' Q' + p(-30, 18) + ' ' + p(-30, 10) + ' Z" fill="' + LG + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function drop(x, y, k, c) { return '<path d="M' + x + ',' + (y - 16 * k) + ' Q' + (x - 13 * k) + ',' + (y + 2 * k) + ' ' + (x - 11 * k) + ',' + (y + 8 * k) + ' Q' + (x - 6 * k) + ',' + (y + 16 * k) + ' ' + x + ',' + (y + 16 * k) + ' Q' + (x + 6 * k) + ',' + (y + 16 * k) + ' ' + (x + 11 * k) + ',' + (y + 8 * k) + ' Q' + (x + 13 * k) + ',' + (y + 2 * k) + ' ' + x + ',' + (y - 16 * k) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function net(x, y) { return path('M' + x + ',' + y + ' L' + (x + 44) + ',' + (y + 34) + ' M' + (x + 22) + ',' + (y - 4) + ' L' + (x + 50) + ',' + (y + 18) + ' M' + x + ',' + (y + 34) + ' L' + (x + 44) + ',' + y + ' M' + (x - 2) + ',' + (y + 16) + ' H' + (x + 50) + ' M' + (x + 22) + ',' + (y + 38) + ' L' + (x + 48) + ',' + (y + 20), DG, 3); }
  function tube(x, y, c) { return '<path d="M' + (x - 13) + ',' + (y - 38) + ' V' + (y + 22) + ' Q' + (x - 13) + ',' + (y + 36) + ' ' + x + ',' + (y + 36) + ' Q' + (x + 13) + ',' + (y + 36) + ' ' + (x + 13) + ',' + (y + 22) + ' V' + (y - 38) + ' Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + '<path d="M' + (x - 10) + ',' + (y - 8) + ' V' + (y + 22) + ' Q' + (x - 10) + ',' + (y + 33) + ' ' + x + ',' + (y + 33) + ' Q' + (x + 10) + ',' + (y + 33) + ' ' + (x + 10) + ',' + (y + 22) + ' V' + (y - 8) + ' Z" fill="' + c + '"/>'; }
  var figHook = q2(rect(72, 18, 30, 84, SK, 10) + drop(88, 62, 0.55, RD) + drop(88, 86, 0.5, RD) + leech(130, 88, 0.62));

  /* learning part 1 */
  var figJaw = mid('<circle cx="104" cy="60" r="36" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + path('M104,60 V34 M104,60 L82,74 M104,60 L126,74', RD, 7));
  var figSpit = mid(leech(92, 48, 0.9) + path('M56,64 V74', BL, 3) + ball(62, 72, 5, SB) + ball(76, 82, 5, SB) + ball(64, 92, 5, SB) + path('M54,102 H150', SK, 8));
  var figNet = mid(net(72, 42) + ball(82, 52, 8, RD) + ball(108, 66, 8, RD) + ball(88, 74, 8, RD) + ball(112, 46, 7, RD));

  /* learning part 2 */
  var figHold = mid(ball(94, 62, 26, OR) + '<path d="M96,62 L124,44 L132,62 L124,80 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="4"/>');
  var figFull = mid(leech(80, 40, 0.55) + path('M104,48 L116,58 M108,60 L117,59 L116,50', INK, 3) + '<ellipse cx="122" cy="82" rx="30" ry="17" fill="' + LG + '" stroke="' + INK + '" stroke-width="4"/>');
  var figFarm = mid(rect(58, 40, 42, 54, SB, 4) + leech(79, 68, 0.5) + path('M128,38 V66 M114,52 H142', RD, 9) + rect(110, 76, 36, 16, WH, 3));

  /* learning part 3 */
  var figOff = mid(rect(54, 82, 98, 16, SK, 5) + leech(112, 66, 0.75) + '<path d="M56,50 L86,72 L80,80 L52,60 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>' + path('M58,34 H84 M76,28 L85,34 L76,40', GN, 4));
  var figWash = mid(drop(74, 50, 1, SB) + rect(100, 40, 48, 36, WH, 4) + path('M124,48 V68 M114,58 H134', RD, 6));

  /* questions */
  var figC1 = q2(tube(82, 62, RD) + drop(124, 58, 0.8, SB));
  var figC2 = q2(rect(84, 28, 32, 74, '#a855f7', 14) + path('M80,72 H120', INK, 4) + path('M88,68 V76 M96,68 V76 M104,68 V76 M112,68 V76', INK, 3) + leech(136, 40, 0.42));
  var figP1 = q2(leech(76, 62, 0.65) + leech(130, 62, 0.65) + path('M103,28 V96', RD, 4));
  var figP2 = q2(leech(92, 62, 0.95) + path('M132,28 L148,44 M148,28 L132,44', RD, 5));
  var figP3 = q2(leech(76, 66, 0.62) + rect(108, 38, 38, 50, WH, 5) + ball(120, 54, 5, RD) + ball(134, 54, 5, RD) + ball(120, 72, 5, RD) + ball(134, 72, 5, RD));
  var figP4 = q2(rect(58, 46, 40, 30, WH, 3) + drop(78, 62, 0.5, RD) + '<circle cx="128" cy="60" r="22" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M128,60 V46 M128,60 L138,66', INK, 4));
  var figP5 = ABC;
  var figP6 = q2(leech(76, 62, 0.45) + '<ellipse cx="126" cy="62" rx="26" ry="18" fill="' + LG + '" stroke="' + INK + '" stroke-width="4"/>');
  var figA1 = q2(ball(104, 56, 36, SK) + ball(90, 46, 4, INK) + ball(118, 46, 4, INK) + path('M104,50 L98,66 H110', INK, 3) + drop(110, 78, 0.45, RD));
  var figA2 = q2(rect(62, 50, 50, 50, OR, 2) + path('M56,52 L87,26 L118,52', INK, 5) + '<path d="M128,52 Q128,38 138,38 Q148,38 148,52 L152,62 H124 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="4"/>' + path('M120,72 L130,82 M130,72 L120,82', RD, 4) + path('M112,78 H118 M134,78 H142', INK, 4));
  var figA3 = q2(ball(74, 40, 11, SK) + rect(62, 53, 24, 40, PK, 6) + '<path d="M106,46 H146 V92 Q146,98 140,98 H112 Q106,98 106,92 Z" fill="#e0f2fe" stroke="' + INK + '" stroke-width="4"/>' + leech(126, 76, 0.45));
  var figSummary = figHold;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-leech',
    version: 1,
    minutes: 45,
    summary: q('Nước bọt đỉa có hirudin, chất khoá thrombin nên máu không đông. Vì vậy vết cắn rỉ máu lâu. Gỡ đỉa bằng cách lách nhẹ, rửa sạch rồi ép băng.', 'Leech saliva holds hirudin, which locks thrombin so blood cannot clot. That is why bites ooze for hours. Slide the leech off, wash and press.'),
    terms: [q('con đỉa', 'leech'), q('hirudin', 'hirudin'), q('thrombin', 'thrombin'), q('đông máu', 'blood clotting')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thấu Kính Động Vật', verified: '2026-12-27', title: q('Đỉa hút máu như thế nào?', 'How does a leech suck blood? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=SdeZ84kPnDQ' },
      { kind: 'video', lang: 'en', source: 'Helium Prep', verified: '2026-12-27', title: q('Đỉa uống máu con thế nào? Hirudin (tiếng Anh)', 'How does a leech drink your blood? Hirudin explained'), url: 'https://www.youtube.com/watch?v=QyHsuntzqKc' }
    ],
    steps: {
      hook: {
        scenario: q('Nam theo ngoại đi cấy lúa. Lên bờ, Nam thấy một con đỉa căng tròn vừa rớt khỏi bắp chân. Vết cắn bé xíu, chẳng đau. Vậy mà máu cứ rỉ thành dòng. Mười phút, hai mươi phút, vẫn chưa chịu cầm.', 'Nam helps to plant rice with Grandma. Back on the bank, Nam sees a fat, round leech drop off one calf. The bite is tiny and does not hurt. Yet blood keeps trickling. Ten minutes, twenty minutes, and it still will not stop.'),
        prompt: q('Vì sao vết cắn bé xíu mà máu chảy hoài?', 'Why does such a tiny bite keep bleeding?'),
        figure: { svg: figHook, alt: q('Bắp chân có giọt máu và con đỉa.', 'A calf with drops of blood, and a leech.') },
        options: [
          { text: q('Nó cắn đứt động mạch rồi', 'It cut through an artery') },
          { text: q('Nam bị thiếu vitamin C', 'Nam is short of vitamin C') },
          { text: q('Nó để lại một chất trong đó', 'It left something in there') }
        ],
        answer: 2,
        reveal: q('Nó để lại một chất trong đó. Khi cắn, đỉa nhả nước bọt vào vết thương. Nước bọt này có chất làm máu không đông được, để nó uống cho thoải mái. Con đỉa đi rồi, chất đó vẫn còn, nên máu rỉ thêm một lúc lâu.', 'It left something in there. As it bites, a leech lets saliva into the wound. It holds a substance that stops blood from clotting, so the leech can drink in peace. The leech is gone but the substance stays, and so the bite oozes for a good while.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-leech/bite-lab',
        tasks: [
          { id: 'b11lc-t1', auto: true, text: q('Mở Cầm máu nhanh hay lâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Sooner or later. Get 4 cases right on the first guess.') },
          { id: 'b11lc-t2', auto: true, text: q('Mở Lội ruộng an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Safe wading. Get 4 cases right on the first guess.') },
          { id: 'b11lc-t3', auto: false, text: q('Hỏi người lớn trong nhà ai từng bị đỉa cắn. Lúc đó họ gỡ bằng cách nào? So với cách trong bài. Rồi đánh dấu.', 'Ask the adults at home who has been bitten by a leech. How did they get it off? Compare with this lesson. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Vết cắn và tấm lưới', 'The bite and the net'), items: [
              { svg: figJaw, alt: q('Vết cắn đỏ hình ba nhánh trên da.', 'A red three-armed bite on skin.'), text: q('Miệng đỉa có **ba hàm** đầy răng li ti. Vết cắn hình **ba nhánh**, nông và nhỏ.', 'A leech’s mouth has **three jaws** with tiny teeth. The bite has **three arms**, shallow and small.') },
              { svg: figSpit, alt: q('Con đỉa nhả các giọt xanh xuống da.', 'A leech dripping blue drops onto skin.'), text: q('Nó vừa hút vừa **nhả nước bọt** vào vết cắn. Trong đó có **hirudin**.', 'As it sucks it **lets saliva** into the bite. In it is **hirudin**.') },
              { svg: figNet, alt: q('Tấm lưới xám giữ các hồng cầu đỏ.', 'A grey net holding red blood cells.'), text: q('Bình thường, **thrombin** biến chất hoà tan thành **sợi fibrin**. Sợi đan **lưới**, giữ hồng cầu, **bịt vết thương**.', 'Normally **thrombin** turns a dissolved protein into **fibrin threads**. They weave a **net**, trap red cells and **plug the wound**.') }
          ] },
          { type: 'check', question: mc('b11lc-c1', 'predict',
            q('Cô y tá lấy hai ống máu tươi. Một ống để yên, một ống nhỏ thêm nước bọt đỉa. Một giờ sau, ống thứ hai thế nào?', 'A nurse draws two tubes of fresh blood. One is left alone and leech saliva is dripped into the other. An hour later, what is the second like?'),
            [
              [q('Đông cứng', 'Set solid'), q('Ống nào mới giống vết thương bình thường?', 'Which tube is like an ordinary cut?')],
              [q('Vẫn lỏng', 'Still runny'), q('Lưới không kết được nên máu không đặc lại.', 'No net can form, so the blood does not thicken.'), true],
              [q('Trong veo', 'Clear as water'), q('Hồng cầu biến đi đâu được?', 'Where could red cells go?')],
              [q('Tự sủi bọt, đổi thành nước dâu có ga rồi xin thêm đá với một cái ống hút màu hồng', 'It fizzes into sparkling strawberry juice and asks for ice and a pink drinking straw'), q('Máu có thành nước dâu được không?', 'Can blood turn into juice?')]
            ],
            q('Vậy vết đỉa cắn rỉ máu lâu không có nghĩa là vết thương nặng.', 'So a leech bite that oozes for long is not necessarily a bad wound.'),
            { svg: figC1, alt: q('Ống máu đỏ và giọt nước bọt xanh.', 'A tube of red blood and a blue drop.') }) },
          { type: 'chain', title: q('Khoá đúng một chỗ', 'Locking the right spot'), items: [
              { svg: figHold, alt: q('Khối cam bị mảnh xanh cắm vào.', 'An orange ball with a blue wedge stuck in it.'), text: q('**Hirudin** gắn chặt vào **thrombin** như que kẹt trong ổ khoá. Thrombin **ngừng việc**, lưới không kết được.', '**Hirudin** grips **thrombin** like a stick jammed in a lock. Thrombin **stops working** and no net forms.') },
              { svg: figFull, alt: q('Con đỉa ốm biến thành con đỉa tròn.', 'A thin leech becoming a round one.'), text: q('Đỉa uống no gấp **nhiều lần** cơ thể rồi **tự rớt ra**. Một bữa no dùng được **nhiều tháng**.', 'A leech drinks **many times** its own mass and then **drops off**. One full meal lasts for **months**.') },
              { svg: figFarm, alt: q('Hộp nuôi đỉa và dấu thập đỏ.', 'A leech tank and a red cross sign.'), text: q('Ngành y nuôi **đỉa sạch** để dùng sau **phẫu thuật nối ghép**. Từ hirudin, người ta còn làm ra **thuốc chống đông**.', 'Medicine farms **clean leeches** for use after **reattachment surgery**. Hirudin also led to **anti-clotting drugs**.') }
          ] },
          { type: 'check', question: mc('b11lc-c2', 'explain',
            q('Bác sĩ vừa nối lại ngón tay đứt. Máu chảy vào được mà chưa thoát ra kịp, ngón tay tím dần. Họ đặt đỉa nuôi sạch lên. Để làm gì?', 'Surgeons have rejoined a severed finger. Blood gets in but cannot yet drain, and it is turning purple. They put on clean, farmed leeches. What for?'),
            [
              [q('Dọa cho ngón tay sợ', 'To scare the finger'), q('Ngón tay có biết sợ không?', 'Can a finger be scared?')],
              [q('Ăn phần thịt chết', 'To eat dead flesh'), q('Đỉa ăn gì, thịt hay máu?', 'What do leeches eat, flesh or blood?')],
              [q('Rút bớt máu ứ ra', 'To drain trapped blood'), q('Đỉa hút một ít, rồi vết cắn còn rỉ thêm, chờ tĩnh mạch mới mọc.', 'It sucks a little and the bite oozes on, while new veins grow.'), true],
              [q('Làm bạn với ngón tay trong mấy ngày nằm viện, kể chuyện dưới ao cho nó đỡ buồn', 'To keep the finger company in hospital and cheer it up with stories about life in the pond'), q('Đỉa có biết kể chuyện không?', 'Do leeches tell stories?')]
            ],
            q('Đỉa dùng xong bị huỷ, không dùng lại cho người khác, để khỏi lây bệnh.', 'Used leeches are destroyed and never shared, so that no disease spreads.'),
            { svg: figC2, alt: q('Ngón tay tím có đường khâu, con đỉa nhỏ.', 'A purple stitched finger and a small leech.') }) },
          { type: 'chain', title: q('Khi bị đỉa bám', 'When one is on you'), items: [
              { svg: figOff, alt: q('Mép thẻ trắng lách vào dưới đầu con đỉa.', 'The edge of a white card sliding under a leech.'), text: q('Dùng **móng tay hoặc mép thẻ lách ngang** sát da, ở **đầu nhỏ** trước. **Đừng** xát muối, đốt hay giật mạnh.', '**Slide a fingernail or card edge** along the skin, at the **thin end** first. **Do not** salt, burn or yank it.') },
              { svg: figWash, alt: q('Giọt nước và miếng băng.', 'A drop of water and a dressing.'), text: q('**Rửa sạch, ép gạc, băng lại**. Đi khám nếu **nhiễm trùng, dị ứng**, không gỡ được, hoặc **chảy mãi không cầm**.', '**Wash, press with gauze, bandage**. See a doctor for **infection, allergy**, a leech you cannot remove, or **bleeding that goes on**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta kể như chỉ có hirudin. Thật ra nước bọt đỉa có hàng chục chất, mỗi chất giúp một việc.', 'We speak of hirudin alone. In truth leech saliva has dozens of substances, each with its own job.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chuỗi đông máu bị chặn ở mắt xích nào, và chặn thì ai được lợi?', 'Ask: which link of the clotting chain is blocked, and who gains from it?') },
        keyPoints: [
          { svg: figNet, alt: q('Lưới fibrin bịt vết thương.', 'A fibrin net plugs a wound.'), text: q('Thrombin tạo ra sợi fibrin.', 'Thrombin makes the threads.') },
          { svg: figHold, alt: q('Hirudin khoá thrombin, máu không đông.', 'Hirudin locks thrombin; no clot forms.'), text: q('Vết cắn rỉ lâu là vì vậy.', 'That is why bites ooze.') },
          { svg: figOff, alt: q('Lách ngang để gỡ, đừng đốt.', 'Slide it off; do not burn it.'), text: q('Rồi rửa và ép băng.', 'Then wash and press.') }
        ],
        links: [
          { lesson: 'b11-clotting', note: q('Con đã biết máu đông theo một chuỗi phản ứng. Con đỉa cho thấy chỉ cần chặn một mắt xích là cả chuỗi dừng.', 'You know clotting is a chain of reactions. The leech shows that blocking one link stops the whole chain.') }
        ]
      },
      practice: {
        questions: [
          mc('b11lc-p1', 'find-error',
            q('Bạn nói: “Con đỉa cắt đôi thì thành hai con. Đốt ra tro, gặp nước nó sống lại.” Nhầm ở đâu?', 'A friend says, “Cut a leech in two and you get two leeches. Burn it to ash and water brings it back.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Có ai thử rồi quay phim lại chưa?', 'Has anyone filmed it?')],
              [q('Cắt làm ba mới được', 'You must cut it in three'), q('Thêm một nhát thì khác gì?', 'What does one more cut change?')],
              [q('Phải dùng nước nóng', 'The water must be hot'), q('Nước nóng có ghép lại tro được không?', 'Can hot water rebuild ash?')],
              [q('Nó là con vật có ruột, dây thần kinh, mạch máu; cắt đứt hay đốt cháy thì chết, không mọc lại như cành cây giâm', 'It is an animal with gut, nerves and vessels; cut or burnt it dies, and does not regrow like a planted twig'), q('Chuyện kể truyền miệng nhiều lần cũng chưa thành bằng chứng.', 'A story told many times is still not evidence.'), true]
            ],
            q('Lời đồn chắc đến từ chỗ nó rất dai, lại đẻ kén trứng trong bùn, bắt hoài không hết.', 'The tale may come from how tough it is and from its egg cocoons in the mud.'),
            { svg: figP1, alt: q('Hai con đỉa hai bên vạch đỏ.', 'Two leeches either side of a red line.') }),
          mc('b11lc-p2', 'what-if',
            q('Giả sử có một con đỉa đột biến, nước bọt không có chất chống đông. Bữa ăn của nó sẽ ra sao?', 'Suppose a mutant leech had no anti-clotting substance in its saliva. How would its meal go?'),
            [
              [q('Uống nhanh hơn', 'It would drink faster'), q('Máu đặc lại thì dễ hút hay khó hút?', 'Is thickening blood easier to suck?')],
              [q('Vẫn như mọi ngày', 'Just as usual'), q('Vết cắt bình thường có tự kín lại không?', 'Do ordinary cuts seal themselves?')],
              [q('Nghẹn giữa chừng', 'It would get blocked'), q('Máu đông ngay ở vết cắn và cả trong ruột nó.', 'Blood would clot in the bite and even in its gut.'), true],
              [q('Chuyển sang ăn chay, mở quán bún chay cạnh bờ ao và được cả làng khen nức nở', 'It would turn vegetarian, open a noodle stall by the pond and win praise from the whole village'), q('Đỉa có mở quán được không?', 'Can a leech run a stall?')]
            ],
            q('Muỗi, ve, dơi hút máu cũng có chất chống đông riêng của chúng.', 'Mosquitoes, ticks and vampire bats have anti-clotting substances of their own.'),
            { svg: figP2, alt: q('Con đỉa và dấu gạch đỏ.', 'A leech and a red cross.') }),
          mc('b11lc-p3', 'explain',
            q('Ông nội đang uống thuốc chống đông máu. Bác sĩ dặn: đi ruộng mà bị đỉa cắn thì phải gọi ngay. Vì sao?', 'Grandpa takes a blood-thinning medicine. The doctor says to ring at once if a leech bites him in the paddy. Why?'),
            [
              [q('Đỉa thích vị thuốc', 'Leeches like the taste'), q('Thích hay không thì ông có nguy hiểm hơn không?', 'Would that put him in more danger?')],
              [q('Thuốc và nước bọt đỉa cùng cản một việc, cộng lại thì vết cắn nhỏ cũng có thể chảy rất lâu, khó tự cầm', 'The medicine and the saliva hold back the same process, so together even a small bite may bleed on and on'), q('Hai thứ cùng chiều thì tác dụng chồng lên nhau.', 'Two things pulling the same way add up.'), true],
              [q('Thuốc làm đỉa to ra', 'It makes leeches grow'), q('Đỉa to hay nhỏ có liên quan tới lời dặn không?', 'Is size the point?')],
              [q('Để ông khỏi đi ruộng', 'To keep him at home'), q('Bác sĩ có cấm ông ra ruộng không?', 'Did the doctor forbid it?')]
            ],
            q('Ông cũng đừng tự ngưng thuốc. Ngưng ngang có khi còn nguy hiểm hơn.', 'Nor should he stop the medicine by himself. That can be even more dangerous.'),
            { svg: figP3, alt: q('Con đỉa và vỉ thuốc.', 'A leech and a strip of pills.') }),
          {
            id: 'b11lc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Vết đỉa cắn rỉ đều 0,5 mL máu cứ mỗi 10 phút, suốt 5 giờ. Tổng cộng mất bao nhiêu mililít?', 'A leech bite oozes a steady 0.5 mL of blood every 10 minutes for 5 hours. How many millilitres are lost in all?'),
            figure: { svg: figP4, alt: q('Miếng gạc và đồng hồ.', 'A gauze pad and a clock.') },
            answer: 15, tolerance: 0, unit: q('mL', 'mL'),
            commonErrors: [
              { value: 2.5, feedback: q('Con tính mỗi giờ một lần. Một giờ có mấy lần 10 phút?', 'You counted once an hour. How many tens of minutes are in one?') },
              { value: 25, feedback: q('Một giờ không phải 100 phút.', 'An hour is not 100 minutes.') }
            ],
            wrongFeedback: q('Đếm xem 5 giờ có bao nhiêu lần 10 phút.', 'Count how many 10-minute spells are in 5 hours.'),
            hint: q('Số lần nhân với 0,5.', 'That count times 0.5.'),
            explain: q('Khoảng một muỗng canh. Nhìn trên vải thì tưởng nhiều lắm.', 'About a tablespoon. On cloth it looks like far more.')
          },
          {
            id: 'b11lc-p5', type: 'order', kind: 'predict',
            prompt: q('Một vết đứt bình thường tự cầm máu: xếp thứ tự.', 'An ordinary cut stops bleeding: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Mạch máu bị rách', 'A vessel is torn') },
              { text: q('Tiểu cầu dính vào chỗ rách', 'Platelets stick to the tear') },
              { text: q('Thrombin được bật lên', 'Thrombin is switched on') },
              { text: q('Sợi fibrin đan thành lưới', 'Fibrin threads weave a net') }
            ],
            wrongFeedback: q('Thứ gì tới trước: miếng vá tạm hay tấm lưới?', 'What comes first: the quick patch or the net?'),
            hint: q('Rách, dính, bật, đan.', 'Tear, stick, switch, weave.'),
            explain: q('Hirudin chặn đúng ở bước thứ ba.', 'Hirudin blocks precisely the third step.')
          },
          mc('b11lc-p6', 'compute',
            q('Con đỉa đói nặng 1,5 g. Ăn no xong nó nặng 9 g. Lượng máu nó uống gấp mấy lần cơ thể lúc đói?', 'A hungry leech weighs 1.5 g. After a full meal it weighs 9 g. How many times its hungry mass did it drink?'),
            [
              [q('5 lần', '5 times'), q('Lấy phần tăng thêm chia cho lúc đói.', 'The gain divided by the hungry mass.'), true],
              [q('6 lần', '6 times'), q('Con quên trừ thân con đỉa ra.', 'You forgot to take away the leech itself.')],
              [q('7,5 lần', '7.5 times'), q('Đó là số gam máu, chưa phải số lần.', 'That is grams of blood, not how many times.')],
              [q('13,5 lần', '13.5 times'), q('Con nhân hai số với nhau rồi.', 'You multiplied the two.')]
            ],
            q('Nhờ vậy nó có thể nhịn nhiều tháng tới bữa sau.', 'That is how it can go months until its next meal.'),
            { svg: figP6, alt: q('Con đỉa ốm và con đỉa căng tròn.', 'A thin leech and a round one.') })
        ]
      },
      apply: {
        intro: q('Cái mũi chảy máu, chuông báo động, và đầu gối của bà.', 'A bleeding nose, an alarm bell and Grandma’s knee.'),
        questions: [
          mc('b11lc-a1', 'real-world',
            q('Nam đi tắm suối về. Hai tuần nay một bên mũi cứ chảy máu lặt vặt, thỉnh thoảng thấy nhột như có gì ngọ nguậy. Nên làm gì?', 'Nam went swimming in a stream. For two weeks one nostril has kept bleeding a little, and at times something seems to wriggle. What should be done?'),
            [
              [q('Kể ba mẹ chuyện tắm suối và đi khám tai mũi họng sớm', 'Tell your parents about the stream and see an ear, nose and throat doctor soon'), q('Có thể có đỉa nhỏ trong mũi. Bác sĩ có dụng cụ để gắp ra.', 'A small leech may be inside. Doctors have tools to take it out.'), true],
              [q('Lấy cây tăm khều ra', 'Poke it out with a toothpick'), q('Khều trong mũi thì dễ trúng gì?', 'What might you hit in there?')],
              [q('Nhỏ nước muối thật đậm', 'Pour in very strong brine'), q('Niêm mạc mũi gặp muối đậm thì sao?', 'What does that do to the lining?')],
              [q('Mở nhạc trước mũi để dụ nó bò ra nhảy, rồi trao giải nhất cuộc thi khiêu vũ dưới nước', 'Play music by the nostril to lure it out to dance, then award it first prize in water ballet'), q('Đỉa có nghe nhạc không?', 'Do leeches like music?')]
            ],
            q('Khó thở, ói ra máu hay chảy nhiều không cầm thì gọi 115.', 'Trouble breathing, vomiting blood or heavy bleeding that will not stop: call 115.'),
            { svg: figA1, alt: q('Gương mặt có giọt máu dưới mũi.', 'A face with a drop of blood under the nose.') }),
          mc('b11lc-a2', 'connect',
            q('Trong phim, tên trộm cắt sợi dây chuông báo động trước, rồi mới thong thả vào nhà. Giống điều gì trong bài?', 'In a film a burglar first cuts the alarm wire, and then strolls into the house. What in the lesson is this like?'),
            [
              [q('Đỉa no thì tự rớt', 'A full leech dropping off'), q('Tên trộm đã xong việc chưa?', 'Has the burglar finished?')],
              [q('Đỉa nuôi trong bệnh viện', 'Leeches farmed for hospital'), q('Tên trộm có đang giúp ai không?', 'Is the burglar helping anyone?')],
              [q('Chân kê cao thì đỡ chảy', 'A raised leg bleeding less'), q('Có gì được nâng lên không?', 'Is anything being raised?')],
              [q('Vô hiệu hoá một mắt xích then chốt của hệ thống bảo vệ để có đủ thời gian làm việc của mình', 'Disable one key link of the defence system to gain enough time for one’s own business'), q('Không cần phá hết, chỉ cần đúng chỗ.', 'No need to wreck it all, just the right spot.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tên trộm có ý định, còn con đỉa thì không. Nó mang sẵn chất đó nhờ tiến hoá.', 'The picture breaks at one point: a burglar has a plan and a leech has none. Evolution gave it that substance.'),
            { svg: figA2, alt: q('Ngôi nhà và chiếc chuông bị cắt dây.', 'A house and a bell with its wire cut.') }),
          {
            id: 'b11lc-a3', type: 'open', kind: 'explain',
            prompt: q('Hàng xóm mách bà ngoại mua đỉa về cho hút “máu độc” ở đầu gối đang đau. Bà nghe xuôi tai, định làm. Con nói gì?', 'A neighbour tells Grandma to buy leeches to suck the “bad blood” out of her sore knee. She likes the idea. What do you say?'),
            figure: { svg: figA3, alt: q('Bà ngoại và hũ đỉa.', 'Grandma and a jar of leeches.') },
            points: [
              q('Đỉa ngoài chợ, ngoài ruộng mang vi khuẩn, dễ nhiễm trùng.', 'Leeches from markets or fields carry germs and can infect.'),
              q('Trong bệnh viện là đỉa nuôi sạch, bác sĩ theo dõi.', 'Hospitals use clean, farmed ones, watched by doctors.'),
              q('Rủ bà đi khám để biết vì sao đau.', 'Offer to go with her to find out why it hurts.')
            ],
            model: q('Con nói: “Bác sĩ có dùng đỉa thật đó bà, mà là đỉa nuôi sạch, để rút máu ứ sau khi mổ thôi. Đỉa ruộng dơ lắm, bà lại đang uống thuốc tim nữa. Cuối tuần con với mẹ chở bà đi khám khớp nha. Tối nay con lấy khăn ấm chườm gối cho bà trước.”', 'I say, “Doctors do use leeches, Grandma, but clean farmed ones, to drain blood after surgery. Field ones are dirty, and you are on heart medicine. Mum and I will take you to have that knee looked at this weekend. Tonight let me put a warm towel on it.”'),
            explain: q('Đầu gối sưng nóng đỏ hoặc kèm sốt thì đi khám ngay, đừng chờ cuối tuần.', 'If the knee is hot, red and swollen, or there is fever, go at once.')
          }
        ],
        mission: q('Tìm hiểu xem trong nhà có ai đang uống thuốc chống đông máu. Cùng họ ghi tên thuốc lên một tấm thẻ nhỏ để trong ví.', 'Find out whether anyone at home takes an anti-clotting medicine. Help them write its name on a small card for their wallet.')
      },
      review: {
        cards: [
          { id: 'b11lc-r1', front: q('Hirudin làm gì?', 'What does hirudin do?'), back: q('Khoá thrombin, máu không đông.', 'It locks thrombin, so blood does not clot.') },
          { id: 'b11lc-r2', front: q('Vì sao vết đỉa cắn rỉ máu lâu?', 'Why does a leech bite ooze for long?'), back: q('Hirudin còn lại trong vết cắn.', 'Hirudin stays in the bite.') },
          { id: 'b11lc-r3', front: q('Gỡ đỉa thế nào?', 'How do you remove a leech?'), back: q('Lách móng tay hay mép thẻ sát da.', 'Slide a nail or card along the skin.') },
          { id: 'b11lc-r4', front: q('Vì sao đừng xát muối hay đốt?', 'Why not salt or burn it?'), back: q('Dễ làm vết cắn nhiễm trùng.', 'It can lead to infection.') },
          { id: 'b11lc-r5', front: q('Bác sĩ dùng đỉa để làm gì?', 'What do doctors use leeches for?'), back: q('Rút máu ứ sau khi nối ghép.', 'To drain trapped blood after reattachment.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
