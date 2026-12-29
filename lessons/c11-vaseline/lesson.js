/* Lesson: c11-vaseline — Vaseline: hydrocarbon mạch dài, không phân cực, làm chậm mất nước qua da; vì sao liếm môi càng khô; bỏng thì làm mát trước (Hoá 11, alkane, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c11-vaseline/lip-lab'].model, D = M.draw;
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
  var JL = '#fef08a';
  function lips(x, y, k, c) { return '<path d="M' + (x - 34 * k) + ',' + y + ' Q' + (x - 14 * k) + ',' + (y - 24 * k) + ' ' + x + ',' + (y - 12 * k) + ' Q' + (x + 14 * k) + ',' + (y - 24 * k) + ' ' + (x + 34 * k) + ',' + y + ' Q' + x + ',' + (y + 38 * k) + ' ' + (x - 34 * k) + ',' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>' + path('M' + (x - 28 * k) + ',' + y + ' Q' + x + ',' + (y + 8 * k) + ' ' + (x + 28 * k) + ',' + y, INK, 3); }
  function jar(x, y) { return rect(x - 18, y - 4, 36, 26, JL, 5) + rect(x - 20, y - 16, 40, 12, BL, 3); }
  function drop(x, y) { return '<path d="M' + x + ',' + (y - 9) + ' Q' + (x + 8) + ',' + (y + 2) + ' ' + x + ',' + (y + 6) + ' Q' + (x - 8) + ',' + (y + 2) + ' ' + x + ',' + (y - 9) + ' Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function up(x, y, c) { return path('M' + x + ',' + (y + 14) + ' V' + y + ' M' + (x - 5) + ',' + (y + 6) + ' L' + x + ',' + y + ' L' + (x + 5) + ',' + (y + 6), c, 4); }
  function zig(x, y, n, c) { var i, s = 'M' + x + ',' + y; for (i = 1; i <= n; i += 1) { s += ' L' + (x + i * 8) + ',' + (i % 2 ? y - 8 : y); } return path(s, c, 4); }
  var figHook = q2(lips(84, 62, 0.8, '#fb7185') + path('M76,50 L79,58 M92,52 L89,60', RD, 3) + jar(134, 60));

  /* learning part 1 */
  var figChains = mid(zig(60, 40, 11, INK) + zig(60, 62, 11, INK) + zig(60, 84, 11, INK));
  var figOil = mid(rect(64, 58, 80, 36, SB, 4) + rect(64, 42, 80, 16, JL, 4) + drop(92, 80) + drop(118, 80));
  var figFilm = mid(rect(56, 72, 96, 22, SK, 3) + rect(56, 62, 96, 10, JL, 3) + up(72, 88, BL) + up(104, 88, BL) + up(136, 88, BL) + path('M66,54 L78,42 M78,54 L66,42 M98,54 L110,42 M110,54 L98,42 M130,54 L142,42 M142,54 L130,42', RD, 4));

  /* learning part 2 */
  var figLick = mid(lips(104, 68, 0.9, '#fb7185') + up(82, 26, BL) + up(104, 22, BL) + up(126, 26, BL));
  var figSpread = mid(zig(58, 46, 5, INK) + zig(74, 58, 5, INK) + zig(112, 42, 4, INK) + zig(112, 62, 4, INK) + path('M56,82 H152', SK, 12));
  var figRefine = mid(rect(60, 48, 26, 44, INK, 3) + path('M92,70 H110 M103,63 L110,70 L103,77', DG, 4) + jar(134, 70));

  /* learning part 3 */
  var figBurn = mid(path('M70,26 H92 V44', GY, 9) + drop(92, 58) + drop(92, 78) + rect(108, 60, 40, 22, SK, 10) + ball(122, 70, 6, RD));
  var figSore = mid(lips(96, 62, 0.9, '#fb7185') + path('M88,48 L92,58 L87,66', RD, 4) + path('M142,40 V64 M130,52 H154', GN, 7));

  /* questions */
  var figC1 = q2('<circle cx="78" cy="60" r="19" fill="#bbf7d0" stroke="' + INK + '" stroke-width="4"/>' + '<circle cx="128" cy="60" r="23" fill="' + JL + '" stroke="' + INK + '" stroke-width="3"/>' + ball(128, 60, 16, '#bbf7d0'));
  var figC2 = q2(path('M62,34 H88 V46', GY, 8) + drop(88, 62) + drop(80, 82) + jar(130, 62));
  var figP1 = q2(rect(66, 44, 28, 48, INK, 3) + jar(130, 64));
  var figP2 = q2(zig(66, 44, 5, INK) + zig(100, 68, 5, INK) + zig(66, 88, 5, INK));
  var figP3 = q2(path('M66,90 L112,44', GY, 10) + rect(104, 28, 32, 20, DG, 3) + ball(142, 78, 9, JL));
  var figP4 = q2(zig(60, 62, 11, INK));
  var figP5 = ABC;
  var figP6 = q2(path('M62,88 H146 M104,88 V44 M70,46 H138', INK, 4) + rect(74, 30, 16, 14, JL, 3) + rect(116, 26, 18, 18, GY, 2));
  var figA1 = q2(rect(60, 50, 50, 26, SK, 12) + ball(84, 62, 9, RD) + jar(136, 58));
  var figA2 = q2('<path d="M72,58 H136 V84 Q136,96 124,96 H84 Q72,96 72,84 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + path('M66,54 H142 M104,54 V44', INK, 6));
  var figA3 = q2(ball(104, 58, 34, SK) + ball(92, 50, 3, INK) + ball(116, 50, 3, INK) + '<ellipse cx="104" cy="72" rx="17" ry="11" fill="#fca5a5" stroke="none"/>' + path('M96,72 H112', RD, 5));
  var figSummary = figFilm;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c11-vaseline',
    version: 1,
    minutes: 45,
    summary: q('Vaseline là hỗn hợp hydrocarbon mạch dài, không tan trong nước. Nó không thêm nước cho môi, chỉ làm nước thoát ra chậm hơn. Bỏng thì phải làm mát trước.', 'Petroleum jelly mixes long hydrocarbons and does not dissolve in water. It adds no water; it slows loss from lips. Cool burns first.'),
    terms: [q('vaseline', 'petroleum jelly'), q('alkane mạch dài', 'long-chain alkane'), q('không phân cực', 'non-polar'), q('bay hơi', 'evaporation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thế Giới Có Gì Hay?', verified: '2026-12-27', title: q('Những cách không nên dùng vaseline', 'How not to use petroleum jelly (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Gx6qv9HUZy0' },
      { kind: 'video', lang: 'en', source: 'Mayo Clinic', verified: '2026-12-27', title: q('Công dụng của vaseline (tiếng Anh)', 'The many benefits of petroleum jelly'), url: 'https://www.youtube.com/watch?v=ubpsosv7mHM' }
    ],
    steps: {
      hook: {
        scenario: q('Gió mùa về, môi Lan nứt nẻ. Lan liếm cho ướt, một lúc sau lại rát hơn. Chị đưa hũ vaseline. Lan đọc nhãn: chỉ có một thành phần, không hề có nước. Vậy mà thoa vài hôm, môi mềm lại.', 'The cold wind arrives and Lan’s lips crack. Licking makes them wet, but soon they sting more. Lan’s sister hands over petroleum jelly. The label lists one ingredient and no water at all. Yet after a few days the lips are soft again.'),
        prompt: q('Không có nước, sao nó làm môi hết khô?', 'With no water in it, how does it help dry lips?'),
        figure: { svg: figHook, alt: q('Đôi môi nứt và hũ vaseline.', 'Cracked lips and a jar of petroleum jelly.') },
        options: [
          { text: q('Nó tự biến thành nước', 'It turns into water') },
          { text: q('Nó là vitamin cho môi', 'It is a vitamin for lips') },
          { text: q('Nó giữ nước của chính môi', 'It keeps the lips’ own water') }
        ],
        answer: 2,
        reveal: q('Nó giữ nước của chính môi. Vaseline gồm những phân tử dài, không hoà với nước. Thoa lên, chúng cản hơi nước thoát ra. Nước từ bên trong lên tới môi và ở lại, nên da mềm và lành dần. Nước bọt thì ngược lại: bay hơi rồi kéo môi khô thêm.', 'It keeps the lips’ own water. Petroleum jelly is made of long molecules that do not mix with water. Spread on skin, they hold water vapour back. Water rising from inside stays, so skin softens and mends. Saliva does the opposite: it evaporates and leaves lips drier.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c11-vaseline/lip-lab',
        tasks: [
          { id: 'c11vs-t1', auto: true, text: q('Mở Môi khô hay bớt khô. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Drier or less dry. Get 4 cases right on the first guess.') },
          { id: 'c11vs-t2', auto: true, text: q('Mở Dùng cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Using it safely. Get 4 cases right on the first guess.') },
          { id: 'c11vs-t3', auto: false, text: q('Nhỏ một giọt nước lên giấy thường, một giọt lên giấy đã xoa vaseline. Giọt nào thấm, giọt nào đứng tròn? Rồi đánh dấu.', 'Put a drop of water on plain paper and one on paper rubbed with petroleum jelly. Which soaks in and which sits round? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bên trong hũ vaseline', 'Inside the jar'), items: [
              { svg: figChains, alt: q('Ba mạch carbon dài hình gấp khúc.', 'Three long zigzag carbon chains.'), text: q('Vaseline là hỗn hợp **hydrocarbon mạch dài**, phần lớn trên **20 carbon**.', 'Petroleum jelly is a mix of **long hydrocarbons**, mostly with over **20 carbons**.') },
              { svg: figOil, alt: q('Lớp vàng nằm trên nước.', 'A yellow layer on top of water.'), text: q('Chúng **không phân cực**, còn nước **phân cực**. Hai bên **không hoà vào nhau**.', 'They are **non-polar** while water is **polar**. The two **do not mix**.') },
              { svg: figFilm, alt: q('Lớp vàng trên da, hơi nước bị cản.', 'A yellow film on skin holding vapour back.'), text: q('Trên da, vaseline **làm chậm** hẳn sự **bay hơi** của nước từ **bên trong**.', 'On skin it greatly **slows** the **evaporation** of water from **inside**.') }
          ] },
          { type: 'check', question: mc('c11vs-c1', 'predict',
            q('Cắt hai khoanh dưa leo bằng nhau. Một khoanh bọc kín lớp vaseline mỏng, một khoanh để trần. Hôm sau khoanh nào còn tươi hơn?', 'Cut two equal slices of cucumber. One gets a thin coat of petroleum jelly all over, the other stays bare. Which is fresher next day?'),
            [
              [q('Khoanh để trần', 'The bare one'), q('Nước trong khoanh đó đi đâu?', 'Where does its water go?')],
              [q('Khoanh được bọc', 'The coated one'), q('Nước bên trong khó bay ra ngoài.', 'The water inside can hardly escape.'), true],
              [q('Hai khoanh héo y nhau', 'Both equally wilted'), q('Lớp mỏng có cản hơi nước không?', 'Does the layer hold back vapour?')],
              [q('Khoanh nào được khen nhiều hơn thì vui vẻ mọc rễ và nở hoa ngay trên dĩa', 'Whichever gets more praise will happily grow roots and bloom right there on the plate'), q('Khoanh dưa có nghe lời khen không?', 'Can a slice hear praise?')]
            ],
            q('Người ta cũng phủ sáp mỏng lên vỏ táo để táo lâu héo.', 'Apples get a thin coat of wax to slow wilting in much the same way.'),
            { svg: figC1, alt: q('Hai khoanh dưa leo, một khoanh có lớp vàng.', 'Two cucumber slices, one with a yellow coat.') }) },
          { type: 'chain', title: q('Vì sao dẻo mà không chảy', 'Why it is soft but not runny'), items: [
              { svg: figSpread, alt: q('Các mạch dài nằm trên da.', 'Long chains lying on skin.'), text: q('Mạch dài **hút nhau** nhiều nên **đặc quánh**. Gặp **hơi ấm của da** thì mềm ra, dễ thoa.', 'Long chains **attract** one another, so it is **thick**. The **warmth of skin** softens it.') },
              { svg: figLick, alt: q('Môi vừa liếm, hơi nước bay lên.', 'Just-licked lips with vapour rising.'), text: q('**Nước bọt** thì khác: nó **bay hơi** nhanh, để lại môi **khô và rát** hơn.', '**Saliva** is different: it **evaporates** fast and leaves lips **drier and sorer**.') },
              { svg: figRefine, alt: q('Thùng dầu thành hũ vaseline.', 'An oil drum becoming a jar.'), text: q('Người ta lấy nó từ **dầu mỏ**, rồi **tinh chế** kĩ để bỏ các chất độc.', 'It comes from **crude oil** and is then **refined** to remove harmful matter.') }
          ] },
          { type: 'check', question: mc('c11vs-c2', 'explain',
            q('Bác sĩ da liễu khuyên thoa vaseline ngay sau khi tắm, lúc da còn hơi ẩm, đừng đợi khô hẳn. Vì sao?', 'Skin doctors advise putting petroleum jelly on just after a shower, while skin is still a bit damp. Why?'),
            [
              [q('Da ướt thì đẹp hơn', 'Wet skin looks nicer'), q('Thoa để ngắm hay để đỡ khô?', 'Is it for looks or for dryness?')],
              [q('Vaseline tan trong nước', 'It dissolves in water'), q('Dầu mỡ có tan trong nước không?', 'Does grease dissolve in water?')],
              [q('Lúc đó có nước để giữ', 'There is water to keep in'), q('Nó không tự thêm nước, nên phải có sẵn cái để giữ.', 'It adds no water itself, so there must be some to hold.'), true],
              [q('Để khăn tắm khỏi ghen tị vì cả buổi sáng chỉ mình nó được ôm da thôi', 'So that the towel does not feel jealous at being the one thing that hugged the skin all morning'), q('Khăn có biết ghen không?', 'Can a towel be jealous?')]
            ],
            q('Da đã khô nẻ thì thoa lên vẫn đỡ mất thêm nước, nhưng ít hiệu quả hơn.', 'On skin already dry it still slows further loss, just less effectively.'),
            { svg: figC2, alt: q('Vòi nước, giọt nước và hũ vaseline.', 'A tap, drops and a jar.') }) },
          { type: 'chain', title: q('Khi nào thì đừng', 'When not to use it'), items: [
              { svg: figBurn, alt: q('Nước chảy, cánh tay có vết đỏ.', 'Running water and an arm with a red mark.'), text: q('Vết **bỏng mới**: đừng thoa. Trước hết xả **nước mát 20 phút**.', 'A **fresh burn**: do not smear it. First, **cool running water for 20 minutes**.') },
              { svg: figSore, alt: q('Môi có vết nứt và dấu thập xanh.', 'Lips with a crack and a green cross.'), text: q('Vết nứt **chảy mủ**, lở lâu **không lành** thì cần **bác sĩ**.', 'Cracks that **ooze** or **will not heal** need a **doctor**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta kể như một lớp màng kín. Thật ra nó còn len vào lớp sừng của da, và vẫn cho một ít nước thoát ra.', 'We picture a sealed film. In truth it also seeps into the outer skin layer and still lets some water out.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: vaseline đưa nước vào môi, hay giữ nước ở lại? Dựa vào đâu?', 'Ask: does the jelly bring water to the lips or keep it there? How do you know?') },
        keyPoints: [
          { svg: figChains, alt: q('Vaseline gồm hydrocarbon mạch dài.', 'Petroleum jelly is long hydrocarbons.'), text: q('Không tan trong nước.', 'They do not dissolve in water.') },
          { svg: figFilm, alt: q('Nó giữ nước, không thêm nước.', 'It keeps water in and adds none.'), text: q('Nên thoa lúc da còn ẩm.', 'So use it on damp skin.') },
          { svg: figBurn, alt: q('Bỏng thì làm mát trước.', 'Cool a burn first.'), text: q('Nước mát chảy nhẹ 20 phút.', 'Cool running water, 20 minutes.') }
        ],
        links: [
          { lesson: 'c11-alkane', note: q('Con đã biết alkane không phân cực, mạch càng dài thì nhiệt độ sôi càng cao. Vaseline là phần mạch dài của họ ấy.', 'You know that alkanes are non-polar and that longer chains boil higher. Petroleum jelly is the long-chain end of that family.') }
        ]
      },
      practice: {
        questions: [
          mc('c11vs-p1', 'find-error',
            q('Bạn nói: “Vaseline làm từ dầu mỏ. Vậy thoa lên môi chẳng khác gì thoa xăng!” Nhầm ở đâu?', 'A friend says, “Petroleum jelly comes from crude oil. So putting it on lips is the same as petrol!” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Hai chất có cùng loại phân tử không?', 'Do the two hold the same molecules?')],
              [q('Nó làm từ rau má', 'It is made from herbs'), q('Tên tiếng Anh của nó nhắc tới gì?', 'What does its English name hint at?')],
              [q('Xăng thoa môi cũng tốt', 'Petrol suits lips as well'), q('Mùi xăng có làm con chóng mặt không?', 'Does petrol make you giddy?')],
              [q('Cùng nguồn không có nghĩa là cùng chất; loại dùng cho da gồm phân tử to, không bay hơi, và đã được tinh chế kĩ', 'Same source does not mean same substance; the skin grade holds big molecules that do not evaporate, and is well refined'), q('Xăng gồm phân tử nhỏ, bay hơi nhanh và độc.', 'Petrol holds small, fast-evaporating, toxic molecules.'), true]
            ],
            q('Vì vậy chỉ dùng loại ghi rõ dành cho da, đừng dùng mỡ bôi trơn máy móc.', 'So use just the kind labelled for skin, never machine grease.'),
            { svg: figP1, alt: q('Thùng dầu đen và hũ vaseline.', 'A black oil drum and a jar.') }),
          mc('c11vs-p2', 'what-if',
            q('Giả sử thay các phân tử trong hũ bằng alkane chỉ có 6 carbon. Hũ “dưỡng môi” mới sẽ thế nào?', 'Suppose the molecules in the jar are swapped for alkanes with just 6 carbons. What would the new “lip balm” be like?'),
            [
              [q('Đặc cứng như đá', 'Hard as rock'), q('Phân tử ngắn hút nhau mạnh hay yếu?', 'Do short molecules attract strongly?')],
              [q('Y như cũ, không khác gì', 'Exactly as before'), q('Hexane trong phòng thí nghiệm trông ra sao?', 'What does hexane look like in a lab?')],
              [q('Lỏng, bay hơi, làm khô da', 'Runny, evaporating, drying'), q('Lực hút giữa các phân tử ngắn rất yếu.', 'Forces between short molecules are weak.'), true],
              [q('Hoá thành nước cam có ga, uống vào là hát hay như ca sĩ suốt một tuần liền', 'It turns into fizzy orange juice, and one sip makes you sing like a star for a whole week'), q('Đổi độ dài mạch có ra nước cam không?', 'Would shorter chains make juice?')]
            ],
            q('Hexane còn độc và rất dễ cháy, nên chỉ dùng trong phòng thí nghiệm.', 'Hexane is also toxic and very flammable, and stays in laboratories.'),
            { svg: figP2, alt: q('Các phân tử ngắn rời rạc.', 'Short scattered molecules.') }),
          mc('c11vs-p3', 'explain',
            q('Bác thợ mộc lau khô cái đục rồi xoa một lớp vaseline mỏng trước khi cất vào mùa mưa. Lớp đó giúp gì?', 'A carpenter wipes a chisel dry and rubs on a thin film of petroleum jelly before storing it for the rainy season. How does that help?'),
            [
              [q('Làm đục bén hơn', 'It sharpens the blade'), q('Chất mềm có mài được thép không?', 'Can something soft grind steel?')],
              [q('Nước và oxygen khó chạm vào sắt, mà gỉ thì cần cả hai thứ đó, nên thép lâu gỉ hơn', 'Water and oxygen can hardly reach the iron, and rusting needs both of them, so the steel stays bright for longer'), q('Lớp không tan trong nước che kín bề mặt.', 'A layer that water cannot dissolve covers the surface.'), true],
              [q('Làm thép nhẹ đi', 'It makes steel lighter'), q('Thêm một lớp thì nhẹ đi sao?', 'Lighter with a layer added?')],
              [q('Để đục có mùi thơm', 'To make it smell nice'), q('Vaseline nguyên chất có mùi không?', 'Does pure jelly have a smell?')]
            ],
            q('Dầu máy và sơn chống gỉ cũng theo cách ấy.', 'Machine oil and paint prevent rust in the same way.'),
            { svg: figP3, alt: q('Cái đục và một chấm vaseline.', 'A chisel and a dab of jelly.') }),
          {
            id: 'c11vs-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một alkane trong vaseline có 25 nguyên tử carbon. Mỗi phân tử có bao nhiêu nguyên tử hydrogen?', 'One alkane in petroleum jelly has 25 carbon atoms. How many hydrogen atoms are in each molecule?'),
            figure: { svg: figP4, alt: q('Một mạch carbon dài.', 'A long carbon chain.') },
            answer: 52, tolerance: 0, unit: q('nguyên tử', 'atoms'),
            commonErrors: [
              { value: 50, feedback: q('Con quên hai nguyên tử ở hai đầu mạch.', 'You forgot the two atoms at the ends of the chain.') },
              { value: 27, feedback: q('Mỗi carbon giữa mạch mang mấy hydrogen?', 'How many hydrogens does each middle carbon carry?') }
            ],
            wrongFeedback: q('Viết công thức chung của alkane.', 'Write the general formula of alkanes.'),
            hint: q('CₙH₂ₙ₊₂, thay n vào.', 'CₙH₂ₙ₊₂, put in n.'),
            explain: q('Vaseline thật là hỗn hợp nhiều hydrocarbon dài ngắn khác nhau.', 'Real petroleum jelly mixes many hydrocarbons of different lengths.')
          },
          {
            id: 'c11vs-p5', type: 'order', kind: 'predict',
            prompt: q('Chuyện của đôi môi khô: xếp thứ tự.', 'The story of dry lips: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Gió khô lấy nước khỏi môi', 'Dry wind takes water from the lips') },
              { text: q('Môi căng rồi nứt', 'The lips tighten and crack') },
              { text: q('Thoa một lớp vaseline', 'A film of petroleum jelly goes on') },
              { text: q('Nước ở lại, da lành dần', 'Water stays and the skin mends') }
            ],
            wrongFeedback: q('Chuyện gì xảy ra trước khi môi nứt?', 'What happens before lips crack?'),
            hint: q('Mất nước, nứt, thoa, lành.', 'Water loss, cracks, film, mending.'),
            explain: q('Vaseline chỉ tạo điều kiện. Người vá vết nứt chính là tế bào da.', 'The jelly just sets the scene. The cells of the skin do the mending.')
          },
          mc('c11vs-p6', 'compute',
            q('Cân 14,1 g alkane C₂₀H₄₂ (282 g/mol). Lượng chất là bao nhiêu mol?', 'You weigh out 14.1 g of the alkane C₂₀H₄₂ (282 g/mol). How many moles is that?'),
            [
              [q('0,05 mol', '0.05 mol'), q('Khối lượng chia khối lượng mol.', 'Mass divided by molar mass.'), true],
              [q('20 mol', '20 mol'), q('Con chia ngược rồi.', 'You divided the wrong way round.')],
              [q('0,5 mol', '0.5 mol'), q('Lệch dấu phẩy một hàng.', 'The decimal point is one place off.')],
              [q('0,10 mol', '0.10 mol'), q('Con lấy nửa khối lượng mol để chia.', 'You divided by half the molar mass.')]
            ],
            q('Phân tử nặng như vậy nên cả thìa cũng chỉ là một phần nhỏ của mol.', 'With molecules this heavy, a whole spoonful is a small part of a mole.'),
            { svg: figP6, alt: q('Cân thăng bằng có miếng vaseline.', 'A balance with a piece of jelly.') })
        ]
      },
      apply: {
        intro: q('Vết bỏng nước sôi, nồi canh đậy nắp, và vòng đỏ quanh miệng em.', 'A scald, a pot with a lid and a red ring round a mouth.'),
        questions: [
          mc('c11vs-a1', 'real-world',
            q('Em út bị nước sôi văng vào tay, da đỏ rát. Bà chạy đi lấy hũ vaseline định thoa ngay. Con nên làm gì?', 'Boiling water splashes on a little brother’s hand and the skin is red and sore. Grandma runs for the jelly to put on at once. What should you do?'),
            [
              [q('Đưa tay em vào vòi nước mát chảy nhẹ 20 phút trước đã', 'Hold the hand under cool running water for 20 minutes first'), q('Phải lấy nhiệt ra trước. Lớp mỡ thoa sớm còn giữ nhiệt lại.', 'Heat has to come out first. Grease put on early keeps heat in.'), true],
              [q('Thoa thật dày cho mau hết', 'Smear on a thick layer'), q('Lớp dày có cho nhiệt thoát ra không?', 'Does a thick layer let heat out?')],
              [q('Chườm đá cục lên da', 'Press ice cubes on it'), q('Lạnh quá có làm hại da thêm không?', 'Can extreme cold hurt the skin more?')],
              [q('Thổi phù phù và kể cho vết bỏng nghe chuyện nàng Bạch Tuyết tới khi nó ngủ', 'Blow on it and tell the burn the story of Snow White until it falls asleep'), q('Vết bỏng có ngủ không?', 'Do burns fall asleep?')]
            ],
            q('Phồng rộp, bỏng rộng, hoặc bỏng ở mặt, bàn tay của trẻ nhỏ thì đi khám ngay.', 'Blisters, a large burn, or a burn on a small child’s face or hands: see a doctor at once.'),
            { svg: figA1, alt: q('Cánh tay có vết đỏ và hũ vaseline.', 'An arm with a red mark and a jar.') }),
          mc('c11vs-a2', 'connect',
            q('Đậy nắp nồi canh đang âm ỉ trên bếp. Chẳng ai châm thêm nước mà nồi lâu cạn hẳn. Giống điều gì trong bài?', 'You put a lid on a simmering pot of soup. No one adds water, yet it takes far longer to boil dry. What in the lesson is this like?'),
            [
              [q('Nước bọt làm môi khô thêm', 'Saliva drying the lips'), q('Cái nắp làm cạn nhanh hay chậm?', 'Does the lid speed or slow it?')],
              [q('Tách vaseline từ dầu mỏ', 'Getting jelly from crude oil'), q('Trong nồi có đang tách chất nào không?', 'Is anything being separated?')],
              [q('Rửa vết bỏng dưới vòi', 'Rinsing a burn at the tap'), q('Có ai làm nguội nồi không?', 'Is anyone cooling the pot?')],
              [q('Không thêm giọt nào, chỉ chắn bớt đường thoát của hơi, nên phần có sẵn ở lại lâu hơn', 'It adds not a drop; it just blocks much of the way out for vapour, so what is there stays longer'), q('Giữ lại cũng là một cách làm ẩm.', 'Keeping water in is one way to moisten.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hơi đọng dưới nắp rồi nhỏ giọt trở lại, còn trên da thì nước chỉ thoát chậm đi.', 'The picture breaks at one point: steam gathers on the lid and drips back, while on skin the water just leaves more slowly.'),
            { svg: figA2, alt: q('Nồi canh đậy nắp.', 'A soup pot with a lid.') }),
          {
            id: 'c11vs-a3', type: 'open', kind: 'explain',
            prompt: q('Em họ hay liếm môi, quanh miệng đỏ thành vòng. Ở lớp bị gọi là “chú hề”, em giấu mặt không muốn đi học. Con nói gì với em?', 'A young cousin licks their lips a lot and has a red ring round the mouth. Classmates call them “the clown”, and they do not want to go to school. What do you say?'),
            figure: { svg: figA3, alt: q('Gương mặt có vòng đỏ quanh miệng.', 'A face with a red ring round the mouth.') },
            points: [
              q('Bênh em: bị trêu không phải lỗi của em.', 'Stand by them: being teased is not their fault.'),
              q('Giải thích vì sao liếm làm môi khô hơn.', 'Explain why licking makes lips drier.'),
              q('Cùng nói với ba mẹ, cô giáo; đỏ lâu thì đi khám.', 'Tell parents and teacher; see a doctor if it lasts.')
            ],
            model: q('Con nói: “Mấy bạn gọi vậy là sai, em không có lỗi. Môi khô nên em liếm, mà nước bọt bay đi thì càng khô. Mình thử thoa cái này mỗi khi muốn liếm nha. Chị em mình kể với mẹ và cô, để cô nhắc các bạn. Một tuần chưa đỡ thì đi bác sĩ.”', 'I say, “They are wrong to call you that, and it is not your fault. You lick because it is dry, but as the saliva dries off it gets worse. Try this each time you want to lick. Let us tell Mum and your teacher. If it is no better in a week, we see a doctor.”'),
            explain: q('Liếm môi hoài đôi khi là do lo lắng. Hỏi han em trước khi nhắc nhở.', 'Constant licking can come from worry. Ask how they feel before correcting them.')
          }
        ],
        mission: q('Đọc nhãn một hũ dưỡng môi ở nhà. Có vaseline (petrolatum) không? Còn chất gì khác?', 'Read the label of a lip balm at home. Does it list petrolatum? What else is in it?')
      },
      review: {
        cards: [
          { id: 'c11vs-r1', front: q('Vaseline gồm những chất gì?', 'What is petroleum jelly made of?'), back: q('Hydrocarbon mạch dài.', 'Long-chain hydrocarbons.') },
          { id: 'c11vs-r2', front: q('Vaseline có đưa nước vào môi không?', 'Does it bring water to the lips?'), back: q('Không, nó làm nước thoát ra chậm hơn.', 'No, it slows the loss of water.') },
          { id: 'c11vs-r3', front: q('Vì sao liếm môi càng khô?', 'Why does licking dry the lips?'), back: q('Nước bọt bay hơi nhanh.', 'Saliva evaporates fast.') },
          { id: 'c11vs-r4', front: q('Bị bỏng thì làm gì trước?', 'What comes first for a burn?'), back: q('Xả nước mát chảy nhẹ 20 phút.', 'Cool running water for 20 minutes.') },
          { id: 'c11vs-r5', front: q('Vì sao nó không hoà với nước?', 'Why does it not mix with water?'), back: q('Nó không phân cực, nước phân cực.', 'It is non-polar; water is polar.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
