/* Lesson: c11-highlighter — Bút dạ quang: vòng thơm nối nhau, huỳnh quang, chất tăng trắng, phai màu (Hoá học 11, arene, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-highlighter/glow-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', VI = '#7c3aed', LM = '#bef264', BR = '#92400e';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function wavy(x, y, c) { return path('M' + x + ',' + y + ' Q' + (x + 5) + ',' + (y - 9) + ' ' + (x + 10) + ',' + y + ' Q' + (x + 15) + ',' + (y + 9) + ' ' + (x + 20) + ',' + y + ' Q' + (x + 25) + ',' + (y - 9) + ' ' + (x + 30) + ',' + y, c, 4); }
  function hex(x, y) { return '<path d="M' + x + ',' + (y - 18) + ' L' + (x + 16) + ',' + (y - 9) + ' V' + (y + 9) + ' L' + x + ',' + (y + 18) + ' L' + (x - 16) + ',' + (y + 9) + ' V' + (y - 9) + ' Z" fill="' + LM + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function page(c) { return rect(62, 24, 84, 80, WH, 3) + rect(70, 54, 68, 20, c, 2, c, 1) + path('M74,64 H134 M74,40 H134 M74,88 H122', INK, 3); }
  function lampv(x, y) { return rect(x - 26, y - 8, 52, 15, VI, 5) + path('M' + (x - 14) + ',' + (y + 13) + ' V' + (y + 22) + ' M' + x + ',' + (y + 13) + ' V' + (y + 22) + ' M' + (x + 14) + ',' + (y + 13) + ' V' + (y + 22), VI, 4); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(lampv(104, 22) + rect(62, 54, 84, 56, WH, 3) + rect(70, 72, 68, 20, LM, 2, LM, 1) + path('M74,82 H134', INK, 3) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figEat = mid(rect(92, 72, 64, 24, '#1e3a8a', 2) + path('M58,30 L98,66', RD, 4) + path('M72,24 L112,66', YL, 4) + path('M86,18 L126,66', BL, 4) + path('M130,66 L150,36', BL, 4));
  var figRing = mid(hex(72, 54) + hex(104, 54) + hex(136, 54) + hex(88, 81) + hex(120, 81));

  /* learning part 2 */
  var figUp = mid(path('M62,96 H112 M62,34 H112', INK, 5) + path('M88,88 V44 M80,53 L88,43 L96,53', RD, 4) + wavy(122, 66, VI));
  var figShake = mid(path('M62,96 H112 M62,34 H112 M62,50 H112', INK, 4) + ball(86, 50, 7, BL) + path('M126,36 L134,44 L126,52 L134,60 M142,36 L150,44 L142,52 L150,60', OR, 4));
  var figDown = mid(path('M62,96 H112 M62,50 H112', INK, 5) + path('M88,56 V88 M80,79 L88,89 L96,79', RD, 4) + wavy(122, 72, '#65a30d'));

  /* learning part 3 */
  var figShirt = mid('<path d="M90,24 Q104,34 118,24 L146,42 L134,60 L125,53 V104 H83 V53 L74,60 L62,42 Z" fill="#eff6ff" stroke="' + INK + '" stroke-width="4"/>' + path('M104,60 V76 M96,68 H112', '#60a5fa', 4));
  var figNote = mid(rect(58, 40, 92, 48, '#e2e8f0', 3) + ball(82, 64, 12, WH) + path('M112,52 V76 M120,52 V76 M128,52 V76', '#84cc16', 5));
  var figFade = mid(ball(76, 32, 13, YL) + rect(84, 58, 66, 44, WH, 3) + rect(90, 70, 26, 18, LM, 1, LM, 1) + rect(118, 70, 26, 18, '#fefce8', 1, '#e7e5e4', 1));

  /* questions */
  var figC1 = card(lampv(104, 22) + rect(62, 58, 84, 50, WH, 3) + rect(68, 74, 72, 18, YL, 1, YL, 1) + rect(104, 50, 48, 64, '#bae6fd', 2) + sep(172) + ques(286, 84), 126);
  var figC2 = card(wavy(56, 40, VI) + rect(92, 52, 26, 26, YL, 3) + wavy(122, 90, '#65a30d') + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(56, 16, 96, 96, '#0f172a', 4) + rect(74, 54, 60, 20, '#334155', 2, '#64748b', 2) + sep(172) + ques(286, 84), 126);
  var figP2 = card(hex(104, 62) + ball(104, 62, 8, WH) + sep(172) + ques(286, 84), 126);
  var figP3 = card('<path d="M90,34 Q104,44 118,34 L146,52 L134,68 L125,62 V108 H83 V62 L74,68 L62,52 Z" fill="#f8fafc" stroke="' + INK + '" stroke-width="4"/>' + rect(78, 10, 52, 13, VI, 5) + sep(172) + ques(286, 84), 126);
  var figP4 = card(wavy(60, 63, VI) + wavy(90, 63, VI) + wavy(120, 63, VI) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(wavy(56, 44, VI) + wavy(56, 78, VI) + rect(94, 48, 24, 26, YL, 3) + wavy(124, 61, '#65a30d') + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(56, 52, 34, 18, VI, 4) + path('M96,56 H110 M96,66 H110', VI, 4) + '<path d="M114,61 Q133,40 152,61 Q133,82 114,61 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + ball(133, 61, 7, BR) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(56, 40, 42, 26, '#c4b5fd', 2) + path('M104,60 H116 M109,53 L117,60 L109,67', DG, 4) + ball(134, 40, 9, YL) + ball(130, 64, 9, YL) + ball(142, 86, 9, YL) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(74, 30, 60, 78, '#93c5fd', 4) + rect(82, 48, 44, 26, WH, 2) + path('M90,61 H118', BL, 4) + sep(172) + ques(286, 84), 126);
  var figSummary = figDown;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-highlighter',
    version: 1,
    minutes: 45,
    summary: q('Phân tử mực có nhiều vòng nối nhau. Nó nhận tia cực tím, mất chút năng lượng vì rung, rồi nhả ánh vàng xanh. Hết đèn là hết loé.', 'The ink molecule has many joined rings. It takes in ultraviolet, loses a little energy by jiggling and gives out yellow-green. No lamp, no glow.'),
    terms: [q('huỳnh quang', 'fluorescence'), q('tia cực tím', 'ultraviolet'), q('vòng thơm', 'aromatic ring'), q('bước sóng', 'wavelength')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'TẠI SAO?', verified: '2026-12-27', title: q('Bút dạ quang rực sáng dưới đèn tím', 'Highlighters blaze under violet light (Vietnamese)'), url: 'https://www.youtube.com/watch?v=n0B2cz0EDiw' },
      { kind: 'video', lang: 'en', source: 'Parts Unpacked', verified: '2026-12-27', title: q('Vì sao bút dạ quang trông như phát sáng? (tiếng Anh)', 'Why do highlighters look like they glow?'), url: 'https://www.youtube.com/watch?v=BmF9gWDqMZ8' }
    ],
    steps: {
      hook: {
        scenario: q('Lan tô vàng mấy dòng quan trọng trong vở. Tối đó, má để quyển vở kế bên máy soi tiền. Đèn tím vừa bật, mấy dòng chữ tô loé lên vàng xanh chói lọi, còn chữ viết bút bi vẫn đen thui.', 'Lan marks the key lines in her notebook in yellow. That evening Mum leaves it by the banknote checker. The violet lamp comes on and the marked lines blaze yellow-green, while the ballpoint words stay black.'),
        prompt: q('Ánh sáng chói đó từ đâu ra?', 'Where does that blaze come from?'),
        figure: { svg: figHook, alt: q('Dòng chữ tô loé lên dưới đèn tím.', 'A marked line blazing under a violet lamp.') },
        options: [
          { text: q('Mực cất nắng từ ban ngày', 'Ink stored the day’s sunshine') },
          { text: q('Trong mực có pin tí hon', 'Tiny batteries in the ink') },
          { text: q('Mực đổi tia mắt không thấy thành ánh sáng thấy được', 'Ink turns rays we cannot see into light we can') }
        ],
        answer: 2,
        reveal: q('Mực đổi tia mắt không thấy thành ánh sáng thấy được. Đèn trong máy soi tiền phát ra nhiều tia cực tím, mắt người không nhìn ra. Phân tử màu trong mực bắt lấy tia đó, rồi nhả lại thành ánh vàng xanh. Vì có thêm ánh sáng tự nó đổi ra, dòng chữ trông sáng hơn cả tờ giấy.', 'The ink turns rays we cannot see into light we can. The lamp gives out a lot of ultraviolet, invisible to us. Dye molecules in the ink catch it and give it back as yellow-green. With that extra light, the line looks brighter than the paper itself.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-highlighter/glow-lab',
        tasks: [
          { id: 'c11hl-t1', auto: true, text: q('Mở Mực dưới ánh đèn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Ink under the lamp. Get 4 cases right on the first guess.') },
          { id: 'c11hl-t2', auto: true, text: q('Mở Chơi với đèn tím. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Violet lamp safety. Get 4 cases right on the first guess.') },
          { id: 'c11hl-t3', auto: false, text: q('Tô một ô bằng bút dạ quang, một ô bằng bút chì màu vàng. Đem ra cửa sổ có nắng rồi vào góc phòng tối. Ô nào đổi nhiều hơn? Rồi đánh dấu.', 'Fill one box with highlighter and one with yellow pencil. Take them to a sunny window, then to a dim corner. Which changes more? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Mực thường và mực lạ', 'Plain ink and odd ink'), items: [
              { svg: figEat, alt: q('Mực thường nuốt vài màu, trả lại một màu.', 'Plain ink takes some colours, returns one.'), text: q('**Mực thường** chỉ biết **nuốt bớt** ánh sáng rồi trả lại phần còn thừa. Nên nó luôn tối hơn giấy trắng.', '**Plain ink** can just **swallow** some light and return the rest. So it is always darker than white paper.') },
              { svg: figRing, alt: q('Nhiều vòng thơm nối thành tấm phẳng.', 'Several aromatic rings in a flat sheet.'), text: q('Phân tử màu của bút dạ quang vàng có nhiều **vòng thơm** dính nhau. Electron **chạy khắp tấm** đó.', 'The dye in yellow highlighters has several **aromatic rings** fused together. Electrons **roam the whole sheet**.') }
          ] },
          { type: 'check', question: mc('c11hl-c1', 'predict',
            q('Lan phủ một tấm nhựa trong lên nửa dòng chữ tô vàng. Tấm này để ánh sáng thường đi qua mà chặn tia cực tím. Bật đèn cực tím lên thì sao?', 'Lan covers half a yellow-marked line with clear plastic. It lets ordinary light through but blocks ultraviolet. She switches on an ultraviolet lamp. What happens?'),
            [
              [q('Cả dòng cùng loé', 'The whole line glows'), q('Phần dưới tấm nhựa có nhận được tia cực tím không?', 'Does the covered part receive any ultraviolet?')],
              [q('Chỉ nửa không bị che loé sáng', 'Just the uncovered half glows'), q('Mực phải nhận năng lượng vào rồi mới có mà nhả ra.', 'Ink must take energy in before it can give any out.'), true],
              [q('Chỉ nửa bị che loé sáng', 'Just the covered half glows'), q('Tấm nhựa cho thêm hay lấy bớt tia?', 'Does the plastic add rays or remove them?')],
              [q('Tấm nhựa ganh tị nên cũng ráng sáng lên theo cho bằng bạn bằng bè', 'The plastic is jealous and tries its best to shine along like its friends'), q('Nhựa có biết ganh tị không?', 'Can plastic be jealous?')]
            ],
            q('Đó cũng là cách thử nhanh xem một tấm kính có chặn tia cực tím hay không.', 'This is also a quick way to test whether a pane blocks ultraviolet.'),
            { svg: figC1, alt: q('Dòng chữ bị che một nửa dưới đèn tím.', 'A line half covered under a violet lamp.') }) },
          { type: 'chain', title: q('Lên cao rồi rơi xuống', 'Up high, then down'), items: [
              { svg: figUp, alt: q('Electron nhảy lên mức cao.', 'An electron jumping to a high level.'), text: q('Một hạt **tia cực tím** tới, electron nuốt năng lượng và **nhảy lên** mức cao.', 'A photon of **ultraviolet** arrives; an electron takes its energy and **jumps** to a high level.') },
              { svg: figShake, alt: q('Electron tụt nấc nhỏ, phân tử rung.', 'The electron slips a step as the molecule shakes.'), text: q('Phân tử **rung lắc**, electron **tụt một nấc nhỏ** mà chưa phát sáng.', 'The molecule **jiggles** and the electron **slips a small step** without giving light.') },
              { svg: figDown, alt: q('Electron rơi về, nhả ánh vàng xanh.', 'The electron falls and gives yellow-green.'), text: q('Rồi electron **rơi về chỗ cũ**, nhả ra **ánh vàng xanh**. Đó là **huỳnh quang**.', 'Then the electron **falls home** and gives out **yellow-green light**. This is **fluorescence**.') }
          ] },
          { type: 'check', question: mc('c11hl-c2', 'explain',
            q('Ánh sáng đi vào là tia cực tím, ánh sáng đi ra lại là màu vàng xanh, năng lượng mỗi hạt nhỏ hơn. Phần thiếu đi đâu?', 'Ultraviolet goes in, yellow-green comes out, with less energy per photon. Where did the missing part go?'),
            [
              [q('Bị tờ giấy nuốt mất', 'The paper swallowed it'), q('Chuyện này xảy ra trong tờ giấy hay trong phân tử mực?', 'Does this happen in the paper or the ink molecule?')],
              [q('Biến mất hẳn', 'It vanished'), q('Năng lượng có tự mất đi được không?', 'Can energy just vanish?')],
              [q('Thành rung lắc, tức là nhiệt, trước khi electron rơi xuống', 'It became jiggling, that is, heat, before the electron fell'), q('Vì vậy ánh sáng ra luôn có bước sóng dài hơn.', 'So the light that comes out has a longer wavelength.'), true],
              [q('Mấy electron để dành trong ống heo, chờ tới Tết mới đập ra xài', 'The electrons put it in a piggy bank to smash open at New Year'), q('Electron có ống heo không?', 'Have electrons got piggy banks?')]
            ],
            q('Nhiệt đó ít tới mức sờ tờ giấy không thấy ấm.', 'The heat is so slight that the paper does not feel warm.'),
            { svg: figC2, alt: q('Ánh sáng tím vào, vàng xanh ra.', 'Violet in, yellow-green out.') }) },
          { type: 'chain', title: q('Ở quanh mình', 'All around us'), items: [
              { svg: figShirt, alt: q('Áo trắng có chất tăng trắng.', 'A white shirt with a brightener.'), text: q('Nhiều loại **bột giặt** có chất huỳnh quang nhả **ánh xanh**, làm áo trông trắng hơn.', 'Many **washing powders** hold a fluorescent agent that gives **blue light**, so clothes look whiter.') },
              { svg: figNote, alt: q('Tờ giấy có vạch ẩn.', 'A note with hidden bars.'), text: q('**Tờ tiền** và hộ chiếu có **dấu ẩn** in bằng mực huỳnh quang, soi đèn cực tím mới hiện.', '**Banknotes** and passports carry **hidden marks** in fluorescent ink that show under ultraviolet.') },
              { svg: figFade, alt: q('Nắng làm một nửa phai màu.', 'Sunlight fading one half.'), text: q('Mỗi lần nhận tia, phân tử có chút rủi ro bị **bẻ gãy**. Phơi nắng lâu thì mực **phai**.', 'Each hit carries a small risk of **breaking** the molecule. In long sunshine the ink **fades**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ electron như viên bi leo thang. Thật ra cả đám electron trong tấm vòng cùng đổi trạng thái.', 'We draw the electron as a marble on stairs. Really the whole cloud of electrons in the rings changes state.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: tia nào đi vào, ánh sáng nào đi ra, phần chênh đi đâu?', 'Ask: which ray goes in, which light comes out, where does the gap go?') },
        keyPoints: [
          { svg: figRing, alt: q('Nhiều vòng thơm nối nhau thì dễ bắt ánh sáng.', 'Fused aromatic rings catch light well.'), text: q('Electron chạy khắp tấm.', 'Electrons roam the whole sheet.') },
          { svg: figDown, alt: q('Nhận tia mạnh, nhả ánh sáng yếu hơn.', 'Takes a strong ray, gives weaker light.'), text: q('Phần chênh thành nhiệt.', 'The gap becomes heat.') },
          { svg: figFade, alt: q('Hết đèn thì hết loé, phơi nắng thì phai.', 'Lamp off, glow off; sunshine fades it.'), text: q('Mực không cất ánh sáng.', 'Ink stores no light.') }
        ],
        links: [
          { lesson: 'c11-arene', note: q('Con đã biết vòng benzene có electron dùng chung cả vòng. Nối nhiều vòng lại thì chúng bắt được ánh sáng.', 'You know benzene’s electrons are shared round the ring. Join several rings and they can catch light.') }
        ]
      },
      practice: {
        questions: [
          mc('c11hl-p1', 'find-error',
            q('Bạn nói: “Mực dạ quang tự phát sáng. Vô phòng kín tối thui, không đèn đóm gì, chữ vẫn sáng trưng.” Nhầm ở đâu?', 'A friend says, “Highlighter ink makes its own light. In a sealed, pitch-dark room the words still shine.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Phòng tối thì electron lấy năng lượng ở đâu?', 'Where do electrons get energy in the dark?')],
              [q('Phải nói là chữ chỉ sáng khi viết đẹp', 'It should say just neat writing shines'), q('Chữ xấu dưới nắng có loé không?', 'Does messy writing glow in sunlight?')],
              [q('Phải nói là chữ chờ mọi người ngủ hết rồi mới dám sáng lên', 'It should say words wait until all are asleep before they dare to shine'), q('Chữ có biết ai ngủ chưa không?', 'Do words know who is asleep?')],
              [q('Nó chỉ đổi ánh sáng nhận được; tắt đèn là tắt loé gần như ngay', 'It just converts light it receives; lamp off, glow off almost at once'), q('Khác với ngôi sao dán tường, thứ đó nhả sáng rất chậm.', 'Unlike wall stars, which release light very slowly.'), true]
            ],
            q('Ngôi sao dán tường gọi là lân quang: nó giữ năng lượng lại rồi nhả từ từ nhiều phút.', 'Wall stars are phosphorescent: they hold energy and release it over many minutes.'),
            { svg: figP1, alt: q('Phòng tối thui.', 'A pitch-dark room.') }),
          mc('c11hl-p2', 'what-if',
            q('Giả sử phân tử màu chỉ còn đúng một vòng, như benzene, thay vì nhiều vòng dính nhau. Mực còn loé vàng xanh không?', 'Suppose the dye molecule had just one ring, like benzene, instead of several joined together. Would the ink still blaze yellow-green?'),
            [
              [q('Còn, y như cũ', 'Yes, just as before'), q('Electron có sân rộng hay hẹp thì có khác nhau không?', 'Does it matter if electrons have a wide or narrow playground?')],
              [q('Còn, mà sáng hơn', 'Yes, and brighter'), q('Benzene trong lọ có màu gì?', 'What colour is benzene in a bottle?')],
              [q('Không: nó bắt và nhả toàn tia cực tím, mắt mình không thấy', 'No: it takes in and gives out ultraviolet, which we cannot see'), q('Ít vòng thì các mức năng lượng cách xa nhau hơn.', 'With fewer rings the energy levels lie further apart.'), true],
              [q('Không, vì vòng lẻ loi buồn quá nên bỏ đi tìm bạn, để quên luôn cây bút', 'No, the lonely ring gets so sad that it leaves to look for friends and forgets the pen'), q('Phân tử có biết buồn không?', 'Can a molecule be sad?')]
            ],
            q('Nối thêm vòng, ánh sáng nhả ra dời dần từ cực tím sang xanh rồi vàng, đỏ. Nhà hoá học chỉnh màu mực nhờ vậy.', 'Add rings and the light shifts from ultraviolet to blue, then yellow and red. That is one way chemists tune colours.'),
            { svg: figP2, alt: q('Một vòng sáu cạnh đứng một mình.', 'A single six-sided ring.') }),
          mc('c11hl-p3', 'explain',
            q('Đi ăn ở quán có đèn tím, áo thun trắng của Nam bỗng sáng xanh lè, mà áo len trắng của Lan thì không. Vì sao?', 'At a cafe with violet lamps, Nam’s white T-shirt shines blue but Lan’s white jumper does not. Why?'),
            [
              [q('Áo Nam sạch hơn', 'Nam’s is cleaner'), q('Sạch thì có phát ra ánh sáng xanh không?', 'Does being clean give off blue light?')],
              [q('Bột giặt để lại chất huỳnh quang trên áo Nam', 'Washing powder left a fluorescent agent on it'), q('Chất tăng trắng nhận tia cực tím, nhả ra ánh xanh.', 'Brighteners take ultraviolet and give out blue.'), true],
              [q('Áo Nam mỏng hơn', 'Nam’s shirt is thinner'), q('Áo mỏng màu đen có sáng không?', 'Would a thin black shirt shine?')],
              [q('Nam đứng gần đèn', 'Nam stood nearer'), q('Hai bạn đổi chỗ cho nhau thì sao?', 'And if they swapped places?')]
            ],
            q('Giấy trắng tinh cũng hay có chất này, nên soi đèn tím cũng sáng xanh.', 'Very white paper often has it too, so it shines blue under violet light.'),
            { svg: figP3, alt: q('Áo trắng dưới đèn tím.', 'A white shirt under a violet lamp.') }),
          {
            id: 'c11hl-p4', type: 'numeric', kind: 'compute',
            prompt: q('Năng lượng một hạt ánh sáng (tính bằng eV) bằng 1240 chia cho bước sóng (tính bằng nm). Tia cực tím 310 nm thì mỗi hạt mang bao nhiêu eV?', 'A photon’s energy in eV is 1240 divided by its wavelength in nm. How many eV does each photon of 310 nm ultraviolet carry?'),
            figure: { svg: figP4, alt: q('Một tia cực tím.', 'An ultraviolet ray.') },
            answer: 4, tolerance: 0, unit: q('eV', 'eV'),
            commonErrors: [
              { value: 0.25, feedback: q('Con chia ngược rồi. Đề bảo lấy số nào chia cho số nào?', 'You divided the wrong way. Which number goes on top?') },
              { value: 930, feedback: q('Con lấy hiệu. Đề bảo làm phép gì?', 'You subtracted. Which operation does the prompt give?') }
            ],
            wrongFeedback: q('Bước sóng nằm ở mẫu số.', 'The wavelength goes underneath.'),
            hint: q('Chia hai số trong đề, số lớn ở trên.', 'Divide the two numbers, the bigger one on top.'),
            explain: q('Bước sóng càng ngắn, mỗi hạt càng mạnh. Vì vậy tia cực tím bẻ được phân tử, còn ánh đỏ thì không.', 'The shorter the wavelength, the stronger each photon. So ultraviolet can break molecules and red light cannot.')
          },
          {
            id: 'c11hl-p5', type: 'order', kind: 'predict',
            prompt: q('Một lần loé của phân tử mực. Xếp thứ tự.', 'One flash of an ink molecule. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Phân tử nhận một hạt tia cực tím', 'The molecule takes in an ultraviolet photon') },
              { text: q('Electron nhảy lên mức cao', 'An electron jumps to a high level') },
              { text: q('Phân tử rung lắc, electron tụt một nấc nhỏ', 'The molecule jiggles; the electron slips a small step') },
              { text: q('Electron rơi về chỗ cũ, nhả ánh vàng xanh', 'The electron falls home, giving out yellow-green') }
            ],
            wrongFeedback: q('Muốn rơi xuống thì trước đó phải ở đâu?', 'To fall, where must it be first?'),
            hint: q('Nhận, nhảy, rung, rơi.', 'Take, jump, jiggle, fall.'),
            explain: q('Cả chuỗi xong trong vài phần tỉ giây.', 'The whole chain takes a few billionths of a second.')
          },
          mc('c11hl-p6', 'compute',
            q('Một vệt mực nhận 250 hạt tia cực tím và nhả ra 200 hạt ánh sáng thấy được. Hiệu suất loé là bao nhiêu?', 'A streak of ink takes in 250 ultraviolet photons and gives out 200 visible ones. What is its glow efficiency?'),
            [
              [q('80%', '80%'), q('Số hạt ra chia cho số hạt vào.', 'Photons out divided by photons in.'), true],
              [q('20%', '20%'), q('Đó là phần không nhả ra ánh sáng.', 'That is the share that gave no light.')],
              [q('50%', '50%'), q('Con lấy hiệu hai số. Hiệu có phải là phần trăm không?', 'You took the difference. Is a difference a percentage?')],
              [q('125%', '125%'), q('Ra nhiều hơn vào được sao?', 'Can more come out than went in?')]
            ],
            q('Những hạt không nhả ra thì năng lượng của chúng thành nhiệt.', 'For photons not given back, the energy turns to heat.'),
            { svg: figP6, alt: q('Nhiều tia vào, ít tia ra.', 'More rays in than out.') })
        ]
      },
      apply: {
        intro: q('Cây đèn pin cực tím, tiệm đổi tiền, và quảng cáo bột giặt.', 'An ultraviolet torch, a money changer and a washing powder advert.'),
        questions: [
          mc('c11hl-a1', 'real-world',
            q('Nam mượn được cây đèn pin cực tím, tính rọi vô mặt em bé coi răng em có sáng không. Con nói gì?', 'Nam borrows an ultraviolet torch and plans to shine it in a baby’s face to see if the teeth glow. What do you say?'),
            [
              [q('Dừng lại: tia này hại mắt và da mà không thấy chói; rọi xuống giấy thôi', 'Stop: it harms eyes and skin without seeming bright; aim it at paper'), q('Mắt không thấy chói nên không kịp nheo lại.', 'Eyes do not feel the glare, so they do not squint.'), true],
              [q('Rọi nhanh thì được', 'A quick flash is fine'), q('Em bé có biết quay mặt đi không?', 'Would a baby know to turn away?')],
              [q('Cho em nhắm mắt rồi rọi', 'Shut the baby’s eyes first'), q('Em bé có nhắm mắt theo lời mình không? Còn da thì sao?', 'Will a baby keep them shut? And the skin?')],
              [q('Rọi đi, rồi chụp hình gửi lên Bắc Cực cho ông già Noel coi răng em sáng cỡ nào', 'Go ahead, then send a photo to Santa so he can see how bright they are'), q('Ông già Noel có chữa mắt được không?', 'Can Santa treat eyes?')]
            ],
            q('Lỡ nhìn vào mà mắt đỏ, đau hay cộm thì nói người lớn, đi khám mắt.', 'If eyes turn red, sore or gritty after looking, tell an adult and see an eye doctor.'),
            { svg: figA1, alt: q('Đèn tím rọi vào mắt.', 'A violet torch aimed at an eye.') }),
          mc('c11hl-a2', 'connect',
            q('Khách đưa tờ tiền nước ngoài, ngoài chợ không ai nhận. Tiệm đổi ra tiền lẻ xài được, giữ lại một chút phí. Giống điều gì trong bài?', 'A visitor has a foreign note that no stall will take. A shop changes it into usable coins and keeps a small fee. What in the lesson is this like?'),
            [
              [q('Mực thường nuốt bớt màu', 'Plain ink swallowing colours'), q('Khách có nhận lại được gì không?', 'Does the visitor get anything back?')],
              [q('Nắng làm mực phai', 'Sun fading the ink'), q('Tiệm đổi tiền có bị hỏng dần không?', 'Is the shop wearing out?')],
              [q('Các vòng phẳng nối nhau trong phân tử màu', 'The flat rings joined together in a dye molecule'), q('Chuyện nói về hình dạng hay về sự trao đổi?', 'Is this about shape or exchange?')],
              [q('Tia mắt không thấy được đổi thành ánh sáng thấy được, mất chút nhiệt', 'A ray we cannot see becomes light we can, minus a little heat'), q('Phí đổi tiền chính là phần rung lắc.', 'The fee is the jiggling.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tiệm đưa lại nhiều đồng lẻ, còn mỗi hạt tia cực tím chỉ đổi được nhiều nhất một hạt ánh sáng.', 'The picture breaks at one point: the shop hands back many coins, but each ultraviolet photon yields at most one photon of light.'),
            { svg: figA2, alt: q('Tờ tiền đổi thành đồng lẻ.', 'A note changed into coins.') }),
          {
            id: 'c11hl-a3', type: 'open', kind: 'explain',
            prompt: q('Quảng cáo bột giặt nói: “Áo trắng sáng hơn tức là sạch hơn!” Con giải thích gì cho cả nhà?', 'A washing powder advert says, “Brighter white means cleaner!” What would you explain to the family?'),
            figure: { svg: figA3, alt: q('Hộp bột giặt.', 'A box of washing powder.') },
            points: [
              q('Sáng xanh có thể nhờ chất huỳnh quang còn bám trên vải.', 'The bright blue-white may come from a fluorescent agent on the cloth.'),
              q('Chất đó không lấy vết bẩn hay vi khuẩn đi.', 'That agent removes no dirt or germs.'),
              q('Sạch là nhờ xà bông, vò và xả nước. Có thể soi đèn tím để thấy.', 'Cleaning is done by soap, rubbing and rinsing. A violet lamp shows the agent.')
            ],
            model: q('Con nói: “Áo sáng hơn chưa chắc sạch hơn đâu. Trong bột giặt có chất huỳnh quang, nó đổi tia cực tím trong nắng thành ánh xanh, nên mắt mình thấy trắng hơn.” Con chỉ cho cả nhà coi áo dưới máy soi tiền, rồi nói thêm: vết dơ hết là nhờ xà bông và xả kĩ.', 'I say, “Brighter is not always cleaner. The powder has a fluorescent agent that turns ultraviolet in sunlight into blue light, so it looks whiter to us.” I show them a shirt in a banknote checker and add: stains go because of soap and good rinsing.'),
            explain: q('Mắt thấy trắng và áo thật sự sạch là hai chuyện khác nhau.', 'Looking white and being clean are two different things.')
          }
        ],
        mission: q('Tô hai ô vàng giống nhau bằng bút dạ quang. Lấy bìa cứng che kín một ô, rồi dán tờ giấy lên cửa sổ có nắng trong hai tuần. Gỡ ra, hai ô khác nhau chỗ nào? Đoán trước nha.', 'Fill two equal boxes with yellow highlighter. Cover one with thick card and tape the sheet to a sunny window for two weeks. Uncover it: how do they differ? Guess first.')
      },
      review: {
        cards: [
          { id: 'c11hl-r1', front: q('Huỳnh quang là gì?', 'What is fluorescence?'), back: q('Nhận tia này rồi nhả ngay ánh sáng khác.', 'Taking in one ray and at once giving out another.') },
          { id: 'c11hl-r2', front: q('Vì sao ánh sáng nhả ra yếu hơn tia nhận vào?', 'Why is the emitted light weaker than the ray?'), back: q('Một phần đã thành nhiệt.', 'Part has become heat.') },
          { id: 'c11hl-r3', front: q('Phòng tối thui thì chữ tô có sáng không?', 'Do marked words shine in total darkness?'), back: q('Không, vì chẳng có gì để đổi.', 'No, there is nothing to convert.') },
          { id: 'c11hl-r4', front: q('Vì sao mực dạ quang phai ngoài nắng?', 'Why does highlighter fade in the sun?'), back: q('Tia cực tím bẻ gãy phân tử màu.', 'Ultraviolet breaks the dye molecules.') },
          { id: 'c11hl-r5', front: q('Áo sáng hơn có chắc là sạch hơn không?', 'Is a brighter shirt surely cleaner?'), back: q('Không, có thể nhờ chất tăng trắng.', 'No, it may be a brightener.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
