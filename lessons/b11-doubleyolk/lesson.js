/* Lesson: b11-doubleyolk — Trứng hai lòng đỏ: rụng trứng ở gà, ống dẫn trứng, hormone tuyến yên và ánh sáng, an toàn khi ăn trứng (Sinh học 11, sinh sản, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-doubleyolk/hen-lab'].model, D = M.draw;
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
  var YK = '#f59e0b';
  function egg(x, y, k, c) { return '<path d="M' + x + ',' + (y - 28 * k) + ' Q' + (x + 21 * k) + ',' + (y - 14 * k) + ' ' + (x + 21 * k) + ',' + (y + 6 * k) + ' Q' + (x + 20 * k) + ',' + (y + 26 * k) + ' ' + x + ',' + (y + 26 * k) + ' Q' + (x - 20 * k) + ',' + (y + 26 * k) + ' ' + (x - 21 * k) + ',' + (y + 6 * k) + ' Q' + (x - 21 * k) + ',' + (y - 14 * k) + ' ' + x + ',' + (y - 28 * k) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function hen(x, y, k) { function p(a, b) { return (x + a * k).toFixed(1) + ',' + (y + b * k).toFixed(1); }
    return path('M' + p(-6, 20) + ' V' + (y + 34 * k).toFixed(1) + ' M' + p(6, 20) + ' V' + (y + 34 * k).toFixed(1), OR, 4) + '<path d="M' + p(-30, -14) + ' Q' + p(-20, 2) + ' ' + p(4, -4) + ' Q' + p(10, -28) + ' ' + p(22, -24) + ' Q' + p(32, -18) + ' ' + p(26, 4) + ' Q' + p(20, 24) + ' ' + p(-2, 24) + ' Q' + p(-28, 20) + ' ' + p(-30, -14) + ' Z" fill="#fed7aa" stroke="' + INK + '" stroke-width="4"/>' + ball(x + 21 * k, y - 15 * k, 2.4, INK) + '<path d="M' + p(28, -16) + ' L' + p(37, -12) + ' L' + p(28, -8) + ' Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="2"/>' + path('M' + p(14, -28) + ' L' + p(17, -34) + ' L' + p(20, -28) + ' L' + p(24, -33) + ' L' + p(26, -25), RD, 4); }
  function sun(x, y, r) { return ball(x, y, r, YL) + path('M' + x + ',' + (y - r - 9) + ' V' + (y - r - 4) + ' M' + (x - r - 9) + ',' + y + ' H' + (x - r - 4) + ' M' + (x + r + 4) + ',' + y + ' H' + (x + r + 9) + ' M' + x + ',' + (y + r + 4) + ' V' + (y + r + 9), OR, 4); }
  function glassd() { return '<path d="M84,30 H124 L118,92 H90 Z" fill="#fffbeb" stroke="' + INK + '" stroke-width="4"/>' + ball(97, 70, 8, YK) + ball(112, 72, 8, YK); }
  var figHook = q2('<ellipse cx="104" cy="66" rx="46" ry="24" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + ball(88, 64, 12, YK) + ball(118, 66, 12, YK));

  /* learning part 1 */
  var figYolks = mid(ball(66, 74, 5, YK) + ball(80, 68, 8, YK) + ball(100, 62, 11, YK) + ball(130, 58, 17, YK));
  var figTube = mid(ball(64, 40, 8, YK) + path('M78,40 H140 Q150,40 150,52 Q150,64 140,64 H76 Q64,64 64,76 Q64,88 76,88 H112', '#fda4af', 11) + path('M78,40 H140 Q150,40 150,52 Q150,64 140,64 H76 Q64,64 64,76 Q64,88 76,88 H112', '#fff1f2', 4) + egg(134, 86, 0.5, WH));
  var figDay = mid(egg(70, 62, 0.62, WH) + egg(104, 62, 0.62, WH) + egg(138, 62, 0.62, WH) + path('M80,90 H94 M88,85 L94,90 L88,95 M114,90 H128 M122,85 L128,90 L122,95', DG, 3));

  /* learning part 2 */
  var figBrain = mid(hen(84, 60, 0.95) + path('M112,42 Q132,34 138,50 M132,45 L138,51 L143,44', BL, 4) + ball(138, 70, 10, YK));
  var figClose = mid(path('M58,60 H150', '#fda4af', 34) + path('M58,60 H150', '#fff1f2', 26) + ball(88, 60, 10, YK) + ball(110, 60, 10, YK) + path('M126,60 H142 M136,54 L142,60 L136,66', DG, 4));
  var figYoung = mid(hen(80, 66, 0.62) + hen(128, 58, 0.92));

  /* learning part 3 */
  var figPan = mid('<ellipse cx="92" cy="64" rx="34" ry="20" fill="' + DG + '" stroke="' + INK + '" stroke-width="4"/>' + path('M126,64 H152', INK, 8) + '<ellipse cx="92" cy="63" rx="24" ry="12" fill="' + WH + '" stroke="none"/>' + ball(84, 62, 6, YK) + ball(100, 63, 6, YK));
  var figFrat = mid(ball(82, 38, 8, '#fecaca') + ball(126, 38, 8, '#fecaca') + path('M82,50 V62 M126,50 V62', DG, 4) + ball(82, 74, 9, SK) + ball(126, 74, 9, SK) + rect(74, 85, 16, 13, BL, 3) + rect(118, 85, 16, 13, OR, 3));

  /* questions */
  var figC1 = q2(hen(100, 62, 1));
  var figC2 = q2(egg(104, 62, 1.25, '#fef3c7') + ball(95, 68, 9, YK) + ball(113, 68, 9, YK));
  var figP1 = q2(ball(86, 62, 13, YK) + ball(118, 62, 13, YK) + path('M72,92 H136', INK, 4));
  var figP2 = q2(path('M60,60 H146', '#fda4af', 30) + path('M60,60 H146', '#fff1f2', 22) + rect(96, 55, 9, 9, RD, 2));
  var figP3 = q2(hen(84, 66, 0.85) + sun(134, 44, 9));
  var figP4 = q2(rect(64, 34, 40, 56, WH, 3) + path('M64,48 H104 M78,34 V28 M92,34 V28', INK, 4) + egg(130, 64, 0.72, WH));
  var figP5 = ABC;
  var figP6 = q2(rect(58, 34, 92, 56, GY, 3) + egg(74, 62, 0.42, WH) + egg(94, 62, 0.42, WH) + egg(114, 62, 0.42, WH) + egg(134, 62, 0.42, WH));
  var figA1 = q2(glassd());
  var figA2 = q2(path('M56,84 H152', DG, 9) + rect(68, 56, 18, 22, BL, 2) + rect(90, 56, 18, 22, BL, 2) + rect(126, 30, 24, 46, GY, 3) + path('M112,66 H122 M117,61 L122,66 L117,71', RD, 3));
  var figA3 = q2(ball(80, 42, 12, SK) + '<path d="M66,58 H94 L98,92 H62 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="4"/>' + egg(130, 66, 0.85, WH));
  var figSummary = figClose;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-doubleyolk',
    version: 1,
    minutes: 45,
    summary: q('Mỗi lòng đỏ là một tế bào trứng. Khi hai lòng đỏ rụng sát giờ nhau, ống dẫn trứng bọc chung một vỏ. Hay gặp ở gà mới đẻ, vì hormone chưa vào nhịp.', 'Each yolk is one egg cell. When two are released close together, the oviduct wraps them in one shell. It is common in young hens.'),
    terms: [q('sự rụng trứng', 'ovulation'), q('ống dẫn trứng', 'oviduct'), q('tuyến yên', 'pituitary gland'), q('thụ tinh', 'fertilisation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bé Cơm Nắm', verified: '2026-12-27', title: q('Vì sao gà lại đẻ trứng có hai lòng đỏ?', 'Why do hens lay eggs with two yolks? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=xq_KHenkg8Q' },
      { kind: 'video', lang: 'en', source: 'INFINITINY Explained', verified: '2026-12-27', title: q('Vì sao có trứng hai lòng đỏ? (tiếng Anh)', 'Why do some eggs have two yolks?'), url: 'https://www.youtube.com/watch?v=qRjtWkF2XKY' }
    ],
    steps: {
      hook: {
        scenario: q('Lan đập trứng vào chảo. “Bộp!” Hai lòng đỏ tròn xoe nằm cạnh nhau. Lan đập quả thứ hai trong cùng vỉ: lại hai lòng đỏ. Mẹ bảo vỉ này mua của trại gà mới nuôi lứa đầu. Lan nhìn vỏ trứng: không có vết nối nào cả.', 'Lan cracks an egg into the pan. Two round yolks lie side by side. The next egg from the same box has two as well. Mum says the box came from a farm with its very first flock. Lan checks the shell: there is no seam anywhere.'),
        prompt: q('Vì sao một vỏ lại có tới hai lòng đỏ?', 'Why would one shell hold two yolks?'),
        figure: { svg: figHook, alt: q('Trứng trong chảo có hai lòng đỏ.', 'A fried egg with two yolks.') },
        options: [
          { text: q('Một lòng đỏ tự tách làm đôi', 'One yolk split in two') },
          { text: q('Hai quả trứng dính vào nhau', 'Two eggs got stuck together') },
          { text: q('Hai lòng đỏ rụng gần như cùng lúc', 'Two were released close together') }
        ],
        answer: 2,
        reveal: q('Hai lòng đỏ rụng gần như cùng lúc. Thường thì mỗi lần chỉ một lòng đỏ rời buồng trứng, rồi được bọc lòng trắng và vỏ. Nếu hai cái đi sát nhau, ống dẫn trứng bọc chung cả hai. Gà mái tơ hormone chưa vào nhịp nên hay gặp hơn.', 'Two were released close together. Usually one yolk at a time leaves the ovary and is wrapped in white and shell. If two travel side by side, the oviduct wraps both at once. Young hens, whose hormones have not settled into rhythm, do this more often.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-doubleyolk/hen-lab',
        tasks: [
          { id: 'b11dy-t1', auto: true, text: q('Mở Gà đẻ nhiều hay ít. Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer eggs. Get 4 cases right on the first guess.') },
          { id: 'b11dy-t2', auto: true, text: q('Mở An toàn với trứng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Safe with eggs. Get 4 cases right on the first guess.') },
          { id: 'b11dy-t3', auto: false, text: q('Trong phòng tối, chiếu đèn pin sát đầu to của quả trứng. Con thấy buồng khí và bóng lòng đỏ không? Rửa tay sau đó. Rồi đánh dấu.', 'In a dark room, hold a torch to the wide end of an egg. Can you see the air space and the shadow of the yolk? Wash your hands after. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Dây chuyền làm trứng', 'The egg assembly line'), items: [
              { svg: figYolks, alt: q('Các lòng đỏ to dần.', 'Yolks growing larger.'), text: q('**Buồng trứng** gà có nhiều **lòng đỏ** lớn nhỏ. Mỗi lòng đỏ là **một tế bào trứng** đầy thức ăn.', 'A hen’s **ovary** holds many **yolks** of all sizes. Each is **one egg cell** packed with food.') },
              { svg: figTube, alt: q('Lòng đỏ đi vào ống dài, trứng ra ở cuối.', 'A yolk entering a long tube with an egg at the end.'), text: q('Lòng đỏ chín thì **rụng** vào **ống dẫn trứng**. Ở đó nó được bọc **lòng trắng, màng, vỏ**.', 'A ripe yolk is **released** into the **oviduct**, where **white, membranes and shell** are added.') },
              { svg: figDay, alt: q('Ba quả trứng nối tiếp nhau.', 'Three eggs one after another.'), text: q('Cả chặng mất **hơn một ngày** một chút. Đẻ xong quả này, lòng đỏ kế mới **rụng**.', 'The trip takes **a little over a day**. After one egg is laid, the next yolk is **released**.') }
          ] },
          { type: 'check', question: mc('b11dy-c1', 'predict',
            q('Nhà Lan nuôi ba con gà mái, không có gà trống nào. Đủ ăn, đủ nước. Sáng mai ra ổ thì thấy gì?', 'Lan’s family keeps three hens and no rooster. They have plenty of feed and water. What will be in the nest tomorrow?'),
            [
              [q('Không bao giờ có trứng', 'Never any eggs'), q('Trứng rụng có cần gà trống ra lệnh không?', 'Does a hen need a rooster’s orders to ovulate?')],
              [q('Vẫn có trứng, mà không nở được', 'Eggs, yet none can hatch'), q('Gà mái vẫn rụng trứng đều. Không có tinh trùng thì không có phôi.', 'Hens ovulate anyway. With no sperm there is no embryo.'), true],
              [q('Chỉ có vỏ trứng rỗng', 'Just empty shells'), q('Lòng đỏ tới từ con nào?', 'Which bird makes the yolk?')],
              [q('Một tờ giấy ghi “Hôm nay nghỉ, mai quay lại nhé” kèm chữ ký ba con gà', 'A note saying “Closed today, please come back tomorrow”, signed by all three hens'), q('Gà có biết viết giấy không?', 'Can hens write notes?')]
            ],
            q('Trứng bán ở siêu thị phần lớn là loại này.', 'Most supermarket eggs are of this kind.'),
            { svg: figC1, alt: q('Con gà mái.', 'A hen.') }) },
          { type: 'chain', title: q('Lỡ một nhịp', 'One beat missed'), items: [
              { svg: figBrain, alt: q('Mũi tên từ đầu gà tới lòng đỏ.', 'An arrow from the hen’s head to a yolk.'), text: q('**Tuyến yên** trong não tiết **hormone** ra lệnh **rụng trứng**.', 'The **pituitary** at the brain sends **hormones** that order **ovulation**.') },
              { svg: figYoung, alt: q('Gà nhỏ và gà lớn.', 'A smaller hen and a larger one.'), text: q('**Gà mái tơ** mới đẻ, hormone **chưa vào nhịp**, đôi khi **hai lòng đỏ** chín cùng lúc.', 'In **young hens** hormones are **not yet in rhythm**, so **two yolks** may ripen at once.') },
              { svg: figClose, alt: q('Hai lòng đỏ đi sát nhau trong ống.', 'Two yolks close together in the tube.'), text: q('Hai lòng đỏ **đi sát nhau** thì ống bọc **chung một vỏ**. Quả trứng **to hơn** thường.', 'Two yolks **close together** get **one shared shell**. The egg is **larger** than usual.') }
          ] },
          { type: 'check', question: mc('b11dy-c2', 'explain',
            q('Trứng hai lòng đỏ đã thụ tinh, đem ấp cẩn thận. Vậy mà rất hiếm khi nở được hai gà con khoẻ. Vì sao?', 'A fertilised egg with two yolks is incubated with care. Yet two healthy chicks very rarely hatch. Why?'),
            [
              [q('Gà mẹ không thích sinh đôi', 'Hens dislike twins'), q('Máy ấp thì có thích hay không?', 'Does an incubator have likes?')],
              [q('Lòng đỏ này là đồ giả', 'One yolk is a fake'), q('Hai lòng đỏ có giống nhau không?', 'Are the yolks different?')],
              [q('Chật chỗ và thiếu không khí', 'Too little room and air'), q('Một chiếc vỏ chỉ được thiết kế cho một con lớn lên và xoay mình.', 'One shell has space for just one chick to grow and turn.'), true],
              [q('Hai gà con cãi nhau xem ai được ra trước nên cuối cùng cả hai giận, ở luôn trong đó', 'The two chicks argue about who goes first and end up so cross that both stay inside'), q('Gà con trong vỏ có cãi nhau không?', 'Do unhatched chicks argue?')]
            ],
            q('Vì vậy trại ấp thường loại trứng hai lòng đỏ ra.', 'So hatcheries usually set double-yolk eggs aside.'),
            { svg: figC2, alt: q('Quả trứng có hai lòng đỏ bên trong.', 'An egg with two yolks inside.') }) },
          { type: 'chain', title: q('Trên đĩa và ở người', 'On the plate and in people'), items: [
              { svg: figPan, alt: q('Trứng chiên hai lòng đỏ.', 'A fried egg with two yolks.'), text: q('Trứng hai lòng đỏ **ăn được** như trứng thường. Nhớ **nấu chín**.', 'They are **fine to eat** like any egg. Remember to **cook them through**.') },
              { svg: figFrat, alt: q('Hai tế bào trứng, hai em bé.', 'Two egg cells and two babies.'), text: q('Ở người, **hai trứng rụng** cùng kì có thể cho **sinh đôi khác trứng**. **Ăn trứng gà** không gây ra điều đó.', 'In people, **two eggs released** together may give **fraternal twins**. **Eating eggs** does not cause it.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta kể một nguyên nhân chính. Có khi lòng đỏ đi chậm nằm lại, bị cái sau đuổi kịp, cũng ra trứng hai lòng đỏ.', 'We tell the main cause. Sometimes a slow yolk lingers and the next catches up, with the same result.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lỗi xảy ra ở buồng trứng, ở ống dẫn, hay ở vỏ? Vì sao con nghĩ vậy?', 'Ask: did the slip happen in the ovary, the tube or the shell? Why do you think so?') },
        keyPoints: [
          { svg: figYolks, alt: q('Mỗi lòng đỏ là một tế bào trứng.', 'Each yolk is one egg cell.'), text: q('Không cần gà trống vẫn có.', 'No rooster is needed for it.') },
          { svg: figBrain, alt: q('Hormone giữ nhịp rụng trứng.', 'Hormones keep ovulation in time.'), text: q('Gà mới đẻ hay lỡ nhịp.', 'Young hens often miss a beat.') },
          { svg: figClose, alt: q('Hai lòng đỏ sát nhau, chung một vỏ.', 'Two close yolks share one shell.'), text: q('Ăn được, nhớ nấu chín.', 'Edible; cook it through.') }
        ],
        links: [
          { lesson: 'b11-animal-repro', note: q('Con đã biết hormone tuyến yên điều khiển trứng chín và rụng ở động vật. Ở gà, nhịp ấy lặp lại gần như mỗi ngày.', 'You know that pituitary hormones control ripening and release of eggs in animals. In hens the rhythm repeats almost daily.') }
        ]
      },
      practice: {
        questions: [
          mc('b11dy-p1', 'find-error',
            q('Bạn nói: “Trứng hai lòng đỏ là do gà bị tiêm thuốc lạ, ăn vào sẽ bị độc.” Nhầm ở đâu?', 'A friend says, “Double-yolk eggs come from hens injected with strange drugs. Eating them poisons you.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Gà nhà ông bà không tiêm gì có đẻ loại này không?', 'Do untreated farmyard hens lay them?')],
              [q('Thuốc đó thật ra rất ngon', 'The drug tastes nice'), q('Có thuốc nào ở đây không?', 'Is there a drug at all?')],
              [q('Phải ăn sống mới hết độc', 'Raw ones are not toxic'), q('Ăn sống thì an toàn hơn sao?', 'Is raw any safer?')],
              [q('Gà khoẻ vẫn thỉnh thoảng rụng hai trứng sát giờ nhau; bên trong vẫn là lòng đỏ thường, nấu chín thì ăn được', 'Healthy hens now and then release two at nearly the same time; inside are ordinary yolks, fine to eat when cooked'), q('Chuyện này xảy ra tự nhiên từ khi có gà.', 'It has happened naturally for as long as there have been hens.'), true]
            ],
            q('Muốn biết trứng còn tốt không thì xem vỏ, mùi và ngày, đừng đếm lòng đỏ.', 'To judge an egg, check its shell, smell and date, not the number of yolks.'),
            { svg: figP1, alt: q('Hai lòng đỏ nằm cạnh nhau.', 'Two yolks side by side.') }),
          mc('b11dy-p2', 'what-if',
            q('Giả sử một mẩu mô nhỏ rơi vào ống dẫn trứng, chẳng có lòng đỏ nào theo. Ống vẫn làm việc. Quả trứng sẽ ra sao?', 'Suppose a tiny scrap of tissue drops into the oviduct with no yolk at all. The tube works as usual. What kind of egg comes out?'),
            [
              [q('Không có quả nào hết', 'No egg at all'), q('Ống có biết kiểm tra lòng đỏ không?', 'Can the tube check for a yolk?')],
              [q('Quả trứng có ba lòng đỏ', 'One with three yolks'), q('Lòng đỏ lấy từ đâu ra?', 'Where would yolks come from?')],
              [q('Trứng bé xíu, không lòng đỏ', 'A tiny one with no yolk'), q('Ống cứ bọc lòng trắng và vỏ quanh thứ đi qua.', 'The tube wraps white and shell round whatever passes.'), true],
              [q('Một quả trứng vàng, bán đi là đủ tiền mua cả trang trại lẫn chiếc máy cày', 'A golden egg worth enough to buy the entire farm and a tractor as well'), q('Truyện cổ tích hay sinh học đây?', 'Is this biology or a fairy tale?')]
            ],
            q('Người Anh ngày xưa gọi đùa quả trứng tí hon ấy là “trứng gà trống”.', 'In old England such tiny eggs were jokingly called “cock’s eggs”.'),
            { svg: figP2, alt: q('Ống dẫn trứng có một mẩu nhỏ màu đỏ.', 'An oviduct with a small red scrap.') }),
          mc('b11dy-p3', 'explain',
            q('Mùa đông ngày ngắn, gà đẻ thưa. Người nuôi thắp thêm đèn buổi tối cho chuồng sáng khoảng 16 giờ. Gà đẻ đều lại. Vì sao?', 'Short winter days make hens lay less. Farmers add evening light to give about 16 bright hours, and laying picks up. Why?'),
            [
              [q('Có đèn thì gà đọc sách', 'Lamps let hens read'), q('Đọc sách có ra trứng không?', 'Does reading make eggs?')],
              [q('Não gà coi ngày dài là mùa ấm nhiều thức ăn, nên tuyến yên tiết hormone thúc trứng chín và rụng', 'The hen’s brain takes long days as the warm season with plenty to eat, so its pituitary sends hormones that ripen and release eggs'), q('Ánh sáng là tín hiệu, hormone là lời nhắn.', 'Light is the signal and hormones carry the message.'), true],
              [q('Đèn làm vỏ trứng khô', 'Lamps dry the shells'), q('Vỏ khô thì có thêm quả nào không?', 'Would dry shells mean more eggs?')],
              [q('Đèn đuổi hết gà trống', 'Lamps scare off roosters'), q('Có cần gà trống để rụng trứng không?', 'Is a rooster needed at all?')]
            ],
            q('Gà vẫn cần đêm tối để ngủ, nên không ai thắp đèn suốt ngày đêm.', 'Hens still need dark hours to sleep, so lamps are not left on all night.'),
            { svg: figP3, alt: q('Con gà và nguồn sáng.', 'A hen and a source of light.') }),
          {
            id: 'b11dy-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một con gà mái cứ 26 giờ đẻ một quả, đều đặn. Trong 13 ngày nó đẻ được bao nhiêu quả?', 'A hen lays one egg every 26 hours without a break. How many eggs does it lay in 13 days?'),
            figure: { svg: figP4, alt: q('Tờ lịch và quả trứng.', 'A calendar and an egg.') },
            answer: 12, tolerance: 0, unit: q('quả', 'eggs'),
            commonErrors: [
              { value: 13, feedback: q('Mỗi quả cần hơn một ngày mà.', 'Each egg takes more than one day.') },
              { value: 338, feedback: q('Con nhân thay vì chia. Đổi ngày ra giờ trước đã.', 'You multiplied instead of dividing. Turn days into hours first.') }
            ],
            wrongFeedback: q('Đổi 13 ngày ra giờ.', 'Turn 13 days into hours.'),
            hint: q('Lấy 312 giờ chia cho 26 giờ.', 'Divide 312 hours by 26 hours.'),
            explain: q('Vì vậy giờ đẻ cứ trễ dần, rồi gà nghỉ một ngày.', 'So laying gets later each day, and then the hen skips one.')
          },
          {
            id: 'b11dy-p5', type: 'order', kind: 'predict',
            prompt: q('Đường đi của quả trứng: xếp thứ tự.', 'The making of an egg: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lòng đỏ chín rồi rụng', 'The yolk ripens and is released') },
              { text: q('Được bọc lòng trắng', 'It is wrapped in white') },
              { text: q('Có thêm lớp màng mỏng', 'Thin membranes are added') },
              { text: q('Vỏ cứng hình thành', 'The hard shell forms') }
            ],
            wrongFeedback: q('Cái gì nằm trong cùng của quả trứng?', 'What lies at the very centre of an egg?'),
            hint: q('Lòng đỏ, lòng trắng, màng, vỏ.', 'Yolk, white, membranes, shell.'),
            explain: q('Riêng phần làm vỏ đã mất gần hai chục giờ.', 'Making the shell alone takes nearly twenty hours.')
          },
          mc('b11dy-p6', 'compute',
            q('Một trại soi 2 400 quả trứng của đàn gà mới lớn và thấy 60 quả có hai lòng đỏ. Tỉ lệ là bao nhiêu?', 'A farm shines light through 2,400 eggs from young hens and finds 60 with two yolks. What share is that?'),
            [
              [q('2,5%', '2.5%'), q('Lấy phần chia cho tổng.', 'Part divided by total.'), true],
              [q('0,4%', '0.4%'), q('Sai chỗ dấu phẩy và chia ngược.', 'Wrong way round and the point misplaced.')],
              [q('25%', '25%'), q('Dư một số không rồi.', 'You are ten times too high.')],
              [q('40%', '40%'), q('Con lấy tổng chia cho phần.', 'You divided the total by the part.')]
            ],
            q('Ở gà đã đẻ lâu, tỉ lệ này thấp hơn hẳn.', 'In older hens the share is far lower.'),
            { svg: figP6, alt: q('Khay trứng.', 'A tray of eggs.') })
        ]
      },
      apply: {
        intro: q('Li trứng sống, băng chuyền áo, và quả trứng ép dì ăn.', 'A glass of raw egg, a belt of shirts and an egg pressed on an aunt.'),
        questions: [
          mc('b11dy-a1', 'real-world',
            q('Anh họ đập quả trứng hai lòng đỏ vào li, bảo Nam: “Uống sống đi, khoẻ gấp đôi!” Con nói sao?', 'An older cousin cracks a double-yolk egg into a glass and tells Nam, “Drink it raw and be twice as strong!” What do you say?'),
            [
              [q('Đừng uống. Trứng sống có thể mang vi khuẩn, chiên chín rồi hai người chia nhau', 'Do not drink it. Raw egg may carry germs, so fry it well and share it'), q('Nấu chín còn giúp cơ thể tiêu hoá chất đạm tốt hơn.', 'Cooking also helps the body digest the protein.'), true],
              [q('Uống nhanh cho khỏi tanh', 'Gulp it down fast'), q('Uống nhanh thì vi khuẩn có chết không?', 'Does speed kill germs?')],
              [q('Thêm đá lạnh rồi uống', 'Add ice and drink it'), q('Lạnh có giết được vi khuẩn không?', 'Does cold kill germs?')],
              [q('Đưa li cho hai lòng đỏ oẳn tù tì, bên nào thắng thì bên đó được nhảy vào chảo trước', 'Let the two yolks play rock, paper, scissors, and the winner gets to jump into the pan first'), q('Lòng đỏ có tay để chơi không?', 'Do yolks have hands?')]
            ],
            q('Lỡ uống rồi mà sốt, đau bụng, tiêu chảy thì đi khám.', 'If you did drink it and get fever, tummy pain or diarrhoea, see a doctor.'),
            { svg: figA1, alt: q('Li có hai lòng đỏ sống.', 'A glass with two raw yolks.') }),
          mc('b11dy-a2', 'connect',
            q('Ở nhà máy, hai chiếc áo đi sát nhau trên băng chuyền. Máy đóng gói chỉ nhận ra một món, gói cả hai vào chung một bao. Giống điều gì trong bài?', 'In a factory two shirts ride close together on the belt. The packing machine senses one item and seals both in one bag. What in the lesson is this like?'),
            [
              [q('Ngày dài làm gà đẻ nhiều', 'Long days mean more eggs'), q('Có ai đổi giờ làm việc không?', 'Did the working hours change?')],
              [q('Trứng không có gà trống', 'Eggs without a rooster'), q('Trên băng chuyền thiếu ai à?', 'Is anyone missing on the belt?')],
              [q('Nấu chín rồi mới ăn', 'Cooking before eating'), q('Có ai nấu chiếc áo không?', 'Is anyone cooking shirts?')],
              [q('Hai thứ tới quá gần nhau, nên khâu bọc bên ngoài xử lí như thể chỉ có một', 'Two things arrive too close together, so the wrapping stage treats them as if there were one'), q('Lỗi nằm ở nhịp đưa hàng, không phải ở khâu gói.', 'The fault lies in the timing, not in the packing.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: máy sai thì người ta sửa, còn cơ thể gà tự điều chỉnh dần khi nó lớn.', 'The picture breaks at one point: people repair a machine, while a hen’s body settles down by itself with age.'),
            { svg: figA2, alt: q('Hai chiếc áo trên băng chuyền.', 'Two shirts on a conveyor belt.') }),
          {
            id: 'b11dy-a3', type: 'open', kind: 'explain',
            prompt: q('Dì mong có em bé đã lâu. Trong bữa giỗ, một bà khách gắp trứng hai lòng đỏ ép dì ăn: “Ăn đi cho mau đẻ sinh đôi!” Dì cười gượng, mắt đỏ hoe. Con làm gì, nói gì?', 'Your aunt has hoped for a baby for a long time. At a family feast a guest presses a double-yolk egg on her: “Eat up and have twins!” She forces a smile, eyes red. What do you do or say?'),
            figure: { svg: figA3, alt: q('Người dì và quả trứng.', 'An aunt and an egg.') },
            points: [
              q('Hiểu dì đang buồn, tìm cách đỡ lời cho dì.', 'See that she is sad and help her out of it.'),
              q('Trứng gà không làm người ta sinh đôi.', 'Eating eggs does not give anyone twins.'),
              q('Giữ lễ phép với bà khách, không kể chuyện riêng của dì.', 'Stay polite and keep her private matters private.')
            ],
            model: q('Con cười nói: “Dạ con mới học, hai lòng đỏ là do con gà lỡ nhịp thôi, ai ăn cũng vậy à. Cho con xin quả này nha bà!” Rồi con kéo tay dì: “Dì ơi, ra coi giùm con cái xe đạp.” Ra sân, con không hỏi gì, chỉ ngồi cạnh dì.', 'I smile and say, “I have just learnt that two yolks are a slip in the hen’s timing, the same for whoever eats it. May I have this one?” Then I take my aunt’s hand: “Could you look at my bike?” Outside I ask nothing and just sit with her.'),
            explain: q('Chuyện mong con là chuyện riêng. Ai cần thì có bác sĩ giúp, không phải quả trứng.', 'Hoping for a child is private. Doctors can help those who want it; eggs cannot.')
          }
        ],
        mission: q('Lần tới cả nhà nấu trứng, đếm xem mấy quả có hai lòng đỏ. Ghi lại trong một tháng, rồi tính tỉ lệ.', 'Whenever your family cooks eggs, count those with two yolks. Keep a record for a month, then work out the share.')
      },
      review: {
        cards: [
          { id: 'b11dy-r1', front: q('Một lòng đỏ là gì?', 'What is one yolk?'), back: q('Một tế bào trứng.', 'One egg cell.') },
          { id: 'b11dy-r2', front: q('Vì sao có trứng hai lòng đỏ?', 'Why do two-yolk eggs form?'), back: q('Hai lòng đỏ rụng sát giờ nhau.', 'Two yolks are released close together.') },
          { id: 'b11dy-r3', front: q('Gà nào hay đẻ trứng hai lòng đỏ?', 'Which hens lay them more often?'), back: q('Gà mái mới bắt đầu đẻ.', 'Hens that have just started laying.') },
          { id: 'b11dy-r4', front: q('Không có gà trống, gà có đẻ không?', 'Do hens lay without a rooster?'), back: q('Có, nhưng trứng không nở được.', 'Yes, but the eggs cannot hatch.') },
          { id: 'b11dy-r5', front: q('Ngày dài ảnh hưởng gà mái thế nào?', 'How do long days affect hens?'), back: q('Não tiết hormone, gà đẻ đều hơn.', 'The brain sends hormones and they lay more.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
