/* Lesson: p11-stethoscope — Ống nghe: âm toả ra thì yếu, ống kín giữ năng lượng sóng, màng và chuông, tiếng van tim, giữ thính lực (Vật lí 11, sóng âm, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-stethoscope/chest-lab'].model, D = M.draw;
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
  function heart(x, y, k) { return '<path d="M' + x + ',' + (y + 16 * k) + ' Q' + (x - 24 * k) + ',' + (y - 2 * k) + ' ' + (x - 14 * k) + ',' + (y - 14 * k) + ' Q' + (x - 4 * k) + ',' + (y - 20 * k) + ' ' + x + ',' + (y - 8 * k) + ' Q' + (x + 4 * k) + ',' + (y - 20 * k) + ' ' + (x + 14 * k) + ',' + (y - 14 * k) + ' Q' + (x + 24 * k) + ',' + (y - 2 * k) + ' ' + x + ',' + (y + 16 * k) + ' Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ear(x, y) { return '<path d="M' + (x - 6) + ',' + (y - 18) + ' Q' + (x + 15) + ',' + (y - 22) + ' ' + (x + 13) + ',' + (y - 2) + ' Q' + (x + 11) + ',' + (y + 10) + ' ' + (x + 2) + ',' + (y + 20) + ' Q' + (x - 9) + ',' + (y + 20) + ' ' + (x - 8) + ',' + (y + 4) + ' Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 1) + ',' + (y - 9) + ' Q' + (x + 7) + ',' + (y - 8) + ' ' + (x + 3) + ',' + (y + 3), INK, 3); }
  function arc(x, y, r, c, w) { return path('M' + (x + r * 0.6) + ',' + (y - r * 0.8) + ' Q' + (x + r * 1.35) + ',' + y + ' ' + (x + r * 0.6) + ',' + (y + r * 0.8), c, w); }
  function scope(x, y, k) { var d = 'M' + (x - 22 * k) + ',' + (y - 38 * k) + ' Q' + (x - 24 * k) + ',' + (y + 2 * k) + ' ' + x + ',' + (y + 4 * k) + ' Q' + (x + 24 * k) + ',' + (y + 2 * k) + ' ' + (x + 22 * k) + ',' + (y - 38 * k) + ' M' + x + ',' + (y + 4 * k) + ' V' + (y + 20 * k); return path(d, INK, 8) + path(d, BL, 4) + ball(x, y + 28 * k, 10 * k, GY); }
  var figHook = q2(heart(70, 62, 0.95) + rect(94, 52, 34, 20, WH, 2) + ear(142, 62));

  /* learning part 1 */
  var figSpread = mid(ball(104, 60, 8, RD) + '<circle cx="104" cy="60" r="20" fill="none" stroke="' + BL + '" stroke-width="5"/><circle cx="104" cy="60" r="32" fill="none" stroke="' + BL + '" stroke-width="3"/><circle cx="104" cy="60" r="43" fill="none" stroke="' + BL + '" stroke-width="1.5"/>');
  var figTube = mid(ball(62, 60, 7, RD) + path('M76,44 H148 M76,76 H148', INK, 5) + path('M86,50 V70 M102,50 V70 M118,50 V70 M134,50 V70', BL, 4));
  var figSeal = mid(ear(76, 60) + ball(102, 58, 9, DG) + path('M112,58 H150', INK, 9) + path('M112,58 H150', BL, 4));

  /* learning part 2 */
  var figFlat = mid(rect(66, 58, 76, 12, GY, 2) + path('M66,58 H142', RD, 5) + path('M58,92 H150', SK, 10) + path('M74,36 L80,26 L86,36 L92,26 L98,36 L104,26 L110,36 L116,26 L122,36 L128,26 L134,36', BL, 4));
  var figBell = mid('<path d="M78,82 Q78,50 104,50 Q130,50 130,82 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + path('M58,92 H150', SK, 10) + path('M64,32 Q78,14 92,32 Q106,50 120,32 Q132,16 144,30', BL, 4));
  var figValve = mid(heart(104, 60, 2.1) + path('M88,54 L104,66 L120,54', WH, 5));

  /* learning part 3 */
  var figEngine = mid(rect(56, 50, 48, 38, GY, 3) + rect(64, 38, 12, 12, DG, 1) + rect(84, 38, 12, 12, DG, 1) + path('M80,69 H132', INK, 7) + path('M80,69 H132', OR, 3) + ear(142, 66));
  var figLoud = mid(scope(84, 58, 1) + path('M112,86 L124,80 M114,94 H128 M110,102 L122,106', RD, 4) + path('M130,28 L150,48 M150,28 L130,48', RD, 6));

  /* questions */
  var figC1 = q2(ball(66, 40, 9, SK) + path('M78,42 Q96,30 96,58 Q96,96 116,88 Q130,80 126,56', INK, 9) + path('M78,42 Q96,30 96,58 Q96,96 116,88 Q130,80 126,56', GN, 5) + ear(142, 46));
  var figC2 = q2(rect(62, 26, 44, 72, OR, 6) + path('M66,42 H102 M66,56 H102 M66,70 H102 M66,84 H102', YL, 4) + ball(124, 62, 12, GY) + path('M136,62 H152', INK, 6));
  var figP1 = q2(scope(82, 58, 1) + rect(122, 44, 26, 38, GN, 3) + rect(130, 38, 10, 6, DG, 1));
  var figP2 = q2(path('M58,60 H150', INK, 18) + path('M58,60 H150', SB, 10) + ball(104, 54, 5, INK));
  var figP3 = q2('<circle cx="78" cy="60" r="22" fill="' + DG + '" stroke="' + INK + '" stroke-width="4"/>' + ball(78, 60, 8, WH) + '<circle cx="130" cy="60" r="14" fill="' + SB + '" stroke="' + INK + '" stroke-width="3"/>' + ball(130, 60, 10, WH));
  var figP4 = q2(heart(76, 60, 1.1) + '<circle cx="128" cy="60" r="22" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M128,60 V44 M128,60 H140', INK, 4));
  var figP5 = ABC;
  var figP6 = q2(path('M56,62 Q68,30 80,62 Q92,94 104,62 Q116,30 128,62 Q140,94 152,62', BL, 5));
  var figA1 = q2(ball(98, 58, 34, SK) + ear(134, 58) + path('M54,40 L46,34 M52,58 H44 M54,76 L46,82', OR, 4) + ball(88, 52, 4, INK) + ball(108, 52, 4, INK) + path('M88,76 Q98,68 108,76', INK, 4));
  var figA2 = q2(path('M58,46 L70,88 H88 L100,46', INK, 4) + path('M62,58 H96', BL, 4) + path('M108,50 H152 M108,84 H152', '#a16207', 6) + path('M110,67 H146 M138,59 L147,67 L138,75', BL, 5));
  var figA3 = q2(scope(82, 58, 0.95) + rect(118, 34, 32, 50, WH, 3) + path('M124,46 H144 M124,56 H144 M124,66 H138', INK, 3));
  var figSummary = figTube;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-stethoscope',
    version: 1,
    minutes: 45,
    summary: q('Âm toả ra mọi phía nên yếu dần. Ống nghe giữ sóng âm trong một ống kín, dẫn thẳng tới tai và chắn tiếng ồn. Nó không tạo thêm năng lượng.', 'Sound spreads on all sides and weakens. A stethoscope keeps the waves in a closed tube, leads them to the ear and blocks noise. It adds no energy.'),
    terms: [q('ống nghe', 'stethoscope'), q('màng nghe', 'diaphragm'), q('sóng âm', 'sound wave'), q('van tim', 'heart valve')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'THIEN TUONG STEM - STEM THỰC HÀNH', verified: '2026-12-27', title: q('Cách làm ống nghe bác sĩ', 'How to make a stethoscope (Vietnamese)'), url: 'https://www.youtube.com/watch?v=HmsNzroJ1HU' },
      { kind: 'video', lang: 'en', source: 'Machine Logic', verified: '2026-12-27', title: q('Ống nghe hoạt động thế nào? Hình 3D (tiếng Anh)', 'How a stethoscope actually works (3D animation)'), url: 'https://www.youtube.com/watch?v=c_rS1d5hZUA' }
    ],
    steps: {
      hook: {
        scenario: q('Paris, năm 1816. Bác sĩ Laennec ngại áp tai vào ngực một cô bệnh nhân. Ông cuộn tờ giấy thành ống, một đầu đặt lên ngực cô, đầu kia ghé tai. Ông ngạc nhiên: tiếng tim còn rõ hơn cả khi áp tai trực tiếp!', 'Paris, 1816. Doctor Laennec feels awkward about laying an ear on a young patient’s chest. He rolls a sheet of paper into a tube, puts one end on her chest and listens at the other. To his surprise the heartbeat is clearer than with a bare ear!'),
        prompt: q('Vì sao cuộn giấy làm tiếng tim rõ hơn?', 'Why does a roll of paper make the heart clearer?'),
        figure: { svg: figHook, alt: q('Trái tim, ống giấy và chiếc tai.', 'A heart, a paper tube and an ear.') },
        options: [
          { text: q('Giấy tự kêu theo nhịp tim', 'Paper plays its own sound') },
          { text: q('Giấy làm tim đập mạnh hơn', 'Paper makes it beat harder') },
          { text: q('Ống giữ âm khỏi tản đi', 'The tube keeps sound together') }
        ],
        answer: 2,
        reveal: q('Ống giữ âm khỏi tản đi. Tiếng tim rất nhỏ, ra khỏi ngực là loang mọi phía, tới tai chẳng còn bao nhiêu. Trong ống, sóng âm chỉ có một đường để đi. Phần tới tai nhiều hơn, mà tiếng ồn trong phòng lại bị chắn bớt.', 'The tube keeps sound together. A heartbeat is faint; outside the chest it spreads on all sides and little gets to the ear. In a tube the wave has one way to go. More arrives, and some of the noise in the room is shut out.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-stethoscope/chest-lab',
        tasks: [
          { id: 'p11sh-t1', auto: true, text: q('Mở Nghe rõ hay kém. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Clearer or fainter. Get 4 cases right on the first guess.') },
          { id: 'p11sh-t2', auto: true, text: q('Mở Giữ đôi tai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Looking after ears. Get 4 cases right on the first guess.') },
          { id: 'p11sh-t3', auto: false, text: q('Cuộn tờ giấy thành ống. Xin phép một người nhà rồi nghe tim họ: một lần áp tai, một lần qua ống. Lần nào rõ hơn? Rồi đánh dấu.', 'Roll paper into a tube. Ask someone at home, then listen to their heart with your ear alone and through the tube. Which is clearer? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Giữ âm khỏi tản đi', 'Keeping sound together'), items: [
              { svg: figSpread, alt: q('Chấm đỏ và các vòng xanh mỏng dần.', 'A red dot with blue rings getting thinner.'), text: q('Ngoài trời, sóng âm **toả ra mọi phía**. Càng đi xa, năng lượng **càng loãng**, tiếng càng nhỏ.', 'In the open, sound waves **spread on all sides**. The further they go, the **thinner** the energy and the fainter the sound.') },
              { svg: figTube, alt: q('Các vạch sóng xanh bằng nhau trong ống.', 'Equal blue wave lines inside a tube.'), text: q('Trong **ống kín**, sóng chỉ đi **một đường**. Năng lượng **ít bị loãng** nên tới nơi còn mạnh.', 'In a **closed tube** the wave has **one path**. Its energy is **hardly thinned**, so it arrives strong.') },
              { svg: figSeal, alt: q('Nút tai bịt khít tai, nối với ống.', 'An ear tip fitting snugly, joined to a tube.'), text: q('**Nút tai khít** thì âm không lọt ra và **tiếng ồn** không chui vào.', 'A **snug ear tip** lets no sound out and no **noise** in.') }
          ] },
          { type: 'check', question: mc('p11sh-c1', 'predict',
            q('Ngoài vườn yên tĩnh, Nam nói thầm vào một đầu ống nước rỗng dài 20 m. Lan áp tai vào đầu kia. Lan nghe thế nào?', 'In a quiet garden Nam whispers into one end of an empty 20 m hose. Lan holds the other end to one ear. What does Lan hear?'),
            [
              [q('Không nghe gì hết', 'Nothing at all'), q('Âm trong ống bị loãng ra đâu?', 'Where could the sound thin out in there?')],
              [q('Khá rõ lời Nam nói', 'Nam’s words, fairly clearly'), q('Âm bị giữ trong ống nên đi xa mà ít yếu đi.', 'Held in by the hose, sound travels far and fades little.'), true],
              [q('Tiếng nước chảy ào ào', 'Water gushing past'), q('Ống đang rỗng mà?', 'Is the hose not empty?')],
              [q('Tiếng con giun đang gọi điện thoại cho bà con ở đầu ống, hẹn chiều nay đi ăn đất chung', 'An earthworm on the phone to its relatives, arranging to go out for some soil together this afternoon'), q('Giun có dùng điện thoại không?', 'Do worms make phone calls?')]
            ],
            q('Tàu thuỷ ngày xưa cũng dùng ống dài để thuyền trưởng nói xuống buồng máy.', 'Old ships used long pipes so that the captain could talk to the engine room.'),
            { svg: figC1, alt: q('Người nói vào ống xanh, đầu kia là chiếc tai.', 'Someone at a green hose and an ear at its other end.') }) },
          { type: 'chain', title: q('Hai mặt của ống nghe', 'Two sides of the chest piece'), items: [
              { svg: figFlat, alt: q('Màng phẳng đỏ trên da, sóng xanh dày.', 'A flat red membrane over skin, with quick blue waves.'), text: q('Mặt **màng phẳng** nhận tốt âm **cao**, như tiếng **thở** và tiếng tim thường.', 'The flat **diaphragm** is good at **higher** sounds, such as **breathing** and normal heartbeats.') },
              { svg: figBell, alt: q('Mặt chuông trên da, sóng xanh thưa.', 'A bell over skin, with slow blue waves.'), text: q('Mặt **chuông** đặt **nhẹ** lên da thì nhận tốt âm **trầm**.', 'The **bell**, resting **lightly** on the skin, is good at **low** sounds.') },
              { svg: figValve, alt: q('Trái tim đỏ có van trắng.', 'A red heart with a white valve.'), text: q('Tiếng **“bụp, bụp”** chủ yếu do các **van tim đóng lại**. Van hở hay hẹp thì có **tiếng lạ**.', 'The **“lub-dub”** comes mainly from **valves shutting**. A leaky or narrow valve makes **odd sounds**.') }
          ] },
          { type: 'check', question: mc('p11sh-c2', 'explain',
            q('Bác sĩ hay nhờ kéo áo len lên rồi mới đặt ống nghe. Vì sao?', 'Doctors often ask you to lift your jumper before they use the stethoscope. Why?'),
            [
              [q('Áo len làm tim đập chậm', 'Wool slows the heart'), q('Tim có biết con mặc gì không?', 'Does your heart know what you wear?')],
              [q('Để xem áo trong có đẹp', 'To see a nice vest'), q('Bác sĩ đang tìm gì, hình hay tiếng?', 'Is the doctor after looks or sounds?')],
              [q('Vải cọ sột soạt, nuốt bớt tiếng', 'Cloth rustles and soaks up sound'), q('Vải tạo khe hở và tiếng ồn riêng.', 'Cloth leaves gaps and adds noise of its own.'), true],
              [q('Ống nghe bị nhột, chạm vào len là cười hoài không ngừng nên bác sĩ chẳng nghe được gì', 'The stethoscope is ticklish and giggles so much at the touch of wool that the doctor hears nothing'), q('Ống nghe có biết nhột không?', 'Can a stethoscope be tickled?')]
            ],
            q('Con có quyền hỏi bác sĩ đang làm gì, và muốn có người nhà bên cạnh.', 'You may ask what the doctor is doing, and have family stay with you.'),
            { svg: figC2, alt: q('Áo len sọc và mặt ống nghe.', 'A striped jumper and a chest piece.') }) },
          { type: 'chain', title: q('Ở nơi khác', 'Elsewhere'), items: [
              { svg: figEngine, alt: q('Khối động cơ nối ống cam tới tai.', 'An engine block joined by an orange tube to an ear.'), text: q('Thợ máy dùng **ống nghe riêng** để dò tiếng gõ trong **động cơ**. Thợ nước **nghe ống** để tìm chỗ rò.', 'Mechanics use **special stethoscopes** to find a knock in an **engine**. Plumbers **listen to pipes** to find leaks.') },
              { svg: figLoud, alt: q('Ống nghe, vạch đỏ và dấu gạch chéo.', 'A stethoscope, red marks and a cross.'), text: q('Ống dẫn cả **tiếng to**. Ai đang đeo thì **đừng hét, đừng gõ** vào mặt nghe: có thể **hại tai**.', 'It carries **loud sounds** too. When someone wears it, **do not shout or tap** at the chest piece: it can **harm hearing**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi thành ống không hấp thụ âm. Thật ra ống càng dài thì âm càng yếu đi một chút.', 'We treat the tube wall as absorbing nothing. In truth the longer the tube, the more the sound fades.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: âm đang toả ra đâu, và có gì giữ nó lại?', 'Ask: where is the sound spreading, and is anything keeping it in?') },
        keyPoints: [
          { svg: figSpread, alt: q('Âm toả ra mọi phía nên yếu dần.', 'Sound spreads out and so grows faint.'), text: q('Càng xa nguồn càng nhỏ.', 'Further from the source, fainter.') },
          { svg: figTube, alt: q('Ống dẫn âm mà ít bị loãng.', 'A tube leads sound with little thinning.'), text: q('Không tạo thêm năng lượng.', 'It adds no energy.') },
          { svg: figLoud, alt: q('Đừng hét vào ống nghe đang đeo.', 'Never shout into a stethoscope in use.'), text: q('Tai hỏng khó chữa lại.', 'Hearing is hard to repair.') }
        ],
        links: [
          { lesson: 'p11-waves', note: q('Con đã biết sóng truyền năng lượng mà vật chất chỉ dao động tại chỗ. Ống nghe dẫn đúng phần năng lượng đó tới tai.', 'You know a wave carries energy while matter just trembles in place. A stethoscope leads that energy to the ear.') }
        ]
      },
      practice: {
        questions: [
          mc('p11sh-p1', 'find-error',
            q('Bạn nói: “Tiếng tim nghe to hơn, vậy là ống nghe tạo thêm năng lượng.” Nhầm ở đâu?', 'A friend says, “The heart sounds louder, so the stethoscope must add energy.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Năng lượng thêm lấy ở đâu ra?', 'Where would extra energy come from?')],
              [q('Tiếng tim nhỏ đi', 'It gets quieter'), q('Vậy bác sĩ đeo nó làm chi?', 'Then why would doctors wear one?')],
              [q('Bác sĩ thính tai hơn', 'Doctors hear better'), q('Đưa cho con nghe thử thì có rõ không?', 'Would you not hear it too?')],
              [q('Loại thường không có pin; nó giữ cho phần âm sẵn có khỏi tản đi và chắn bớt tiếng ồn, nên tai nhận được nhiều hơn', 'The ordinary kind has no battery; it keeps the sound already there from scattering and shuts out noise, so more reaches the ear'), q('Nhận nhiều hơn khác với tạo ra nhiều hơn.', 'Receiving more is not the same as making more.'), true]
            ],
            q('Cũng có ống nghe điện tử. Loại đó có pin và mạch khuếch đại thật.', 'Electronic stethoscopes exist too. Those do have a battery and a real amplifier.'),
            { svg: figP1, alt: q('Ống nghe và viên pin xanh.', 'A stethoscope and a green battery.') }),
          mc('p11sh-p2', 'what-if',
            q('Ống cao su bị thủng một lỗ nhỏ ở giữa. Bác sĩ sẽ nghe ra sao?', 'The rubber tube gets a small hole halfway along. What will the doctor notice?'),
            [
              [q('Không khác gì', 'No difference'), q('Lỗ thủng cho cái gì lọt qua?', 'What can pass through a hole?')],
              [q('Tim đập nhanh hơn', 'A faster heartbeat'), q('Ống hỏng thì tim có biết không?', 'Does the heart know about the tube?')],
              [q('Tiếng yếu đi, lẫn tạp âm', 'A weaker, noisier sound'), q('Âm lọt ra ngoài, tiếng ồn chui vào.', 'Sound leaks out and noise gets in.'), true],
              [q('Từ cái lỗ phát ra bản tin thời tiết, báo chiều nay trong lồng ngực có mưa rải rác', 'The hole starts to broadcast the weather and forecasts scattered showers in the chest this afternoon'), q('Lỗ thủng có biết dự báo không?', 'Can a hole make forecasts?')]
            ],
            q('Nên y tá hay kiểm ống có nứt không trước khi dùng.', 'That is why nurses check the tube for cracks before use.'),
            { svg: figP2, alt: q('Ống cao su có một lỗ đen.', 'A rubber tube with a black hole.') }),
          mc('p11sh-p3', 'explain',
            q('Ống nghe tốt có thành ống dày và nặng, không làm bằng ống nhựa mỏng cho nhẹ. Vì sao?', 'Good stethoscopes have thick, heavy tube walls instead of thin, light plastic. Why?'),
            [
              [q('Để bác sĩ tập tay', 'To train the arms'), q('Bác sĩ cần khoẻ tay để nghe à?', 'Do strong arms help listening?')],
              [q('Thành dày khó rung theo, nên âm bên trong ít lọt ra ngoài và tiếng ồn bên ngoài cũng khó chui vào', 'A thick wall is hard to set shaking, so little sound escapes from inside and little noise gets in from outside'), q('Cũng như tường dày cách âm tốt hơn vách mỏng.', 'Just as a thick wall blocks sound better than a thin one.'), true],
              [q('Ống dày giữ ấm hơn', 'Thick tubes stay warm'), q('Âm có cần giữ ấm không?', 'Does sound need warmth?')],
              [q('Cho giống ống xưa', 'To look old-fashioned'), q('Ống đầu tiên làm bằng gì?', 'What was the first one made of?')]
            ],
            q('Cọ ống vào áo cũng tạo tiếng ồn, nên bác sĩ giữ ống yên khi nghe.', 'Rubbing the tube on clothes makes noise too, so doctors keep it still.'),
            { svg: figP3, alt: q('Mặt cắt ống dày và ống mỏng.', 'Cross-sections of a thick and a thin tube.') }),
          {
            id: 'p11sh-p4', type: 'numeric', kind: 'compute',
            prompt: q('Y tá đếm được 19 nhịp tim trong 15 giây. Vậy tim đập bao nhiêu nhịp mỗi phút?', 'A nurse counts 19 heartbeats in 15 seconds. How many beats a minute is that?'),
            figure: { svg: figP4, alt: q('Trái tim và đồng hồ.', 'A heart and a clock.') },
            answer: 76, tolerance: 0, unit: q('nhịp/phút', 'beats/min'),
            commonErrors: [
              { value: 285, feedback: q('Con nhân với số giây. Một phút có mấy lần đếm như vậy?', 'You multiplied by the seconds. How many such counts fit in a minute?') },
              { value: 38, feedback: q('Mới được nửa phút.', 'That is half a minute.') }
            ],
            wrongFeedback: q('Một phút gồm mấy khoảng như thế?', 'How many such spells make one minute?'),
            hint: q('Lấy 60 chia cho 15, rồi nhân.', 'Divide 60 by 15, then multiply.'),
            explain: q('Người lớn lúc nghỉ thường khoảng 60 tới 100. Trẻ nhỏ đập nhanh hơn.', 'Resting adults are usually at 60 to 100. Small children beat faster.')
          },
          {
            id: 'p11sh-p5', type: 'order', kind: 'predict',
            prompt: q('Đường đi của tiếng tim: xếp thứ tự.', 'The journey of a heart sound: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Van tim đóng lại', 'A heart valve shuts') },
              { text: q('Da ngực rung rất nhẹ', 'The skin of the chest trembles') },
              { text: q('Không khí trong ống rung', 'Air in the tube vibrates') },
              { text: q('Màng nhĩ rung theo', 'The eardrum follows') }
            ],
            wrongFeedback: q('Nguồn âm nằm ở đâu?', 'Where is the source of the sound?'),
            hint: q('Van, da, không khí, màng nhĩ.', 'Valve, skin, air, eardrum.'),
            explain: q('Không khí chỉ rung tại chỗ. Chẳng có luồng gió nào thổi từ tim tới tai.', 'The air just trembles in place. No wind blows from heart to ear.')
          },
          mc('p11sh-p6', 'compute',
            q('Một âm thở có tần số 170 Hz. Sóng âm đi 340 m mỗi giây trong ống. Bước sóng bằng bao nhiêu?', 'A breath sound has a frequency of 170 Hz. Sound covers 340 m each second in the tube. What is its wavelength?'),
            [
              [q('2 m', '2 m'), q('Tốc độ chia tần số.', 'Speed divided by frequency.'), true],
              [q('0,5 m', '0.5 m'), q('Con chia ngược rồi.', 'You divided the wrong way round.')],
              [q('510 m', '510 m'), q('Con cộng hai số khác đơn vị.', 'You added numbers with different units.')],
              [q('170 m', '170 m'), q('Con lấy hiệu của hai số.', 'You took the difference.')]
            ],
            q('Bước sóng dài hơn cả chiếc ống, nên không khí trong ống gần như rung cùng một lúc.', 'The wave is longer than the tube itself, so all the air in it trembles almost together.'),
            { svg: figP6, alt: q('Đường sóng màu xanh.', 'A blue wave line.') })
        ]
      },
      apply: {
        intro: q('Cái tai ù, con mương nhỏ, và ống nghe của ông ngoại.', 'A ringing ear, a small ditch and Grandpa’s stethoscope.'),
        questions: [
          mc('p11sh-a1', 'real-world',
            q('Bạn nghịch, hét thật to vào mặt ống nghe lúc Lan đang đeo. Từ hôm qua tới giờ tai Lan vẫn ù, nghe như bịt bông. Lan nên làm gì?', 'For fun, a friend yelled into the stethoscope while Lan had it on. Since yesterday Lan’s ear has been ringing and feels stuffed with cotton. What should Lan do?'),
            [
              [q('Kể ba mẹ và đi khám tai sớm, khỏi chờ', 'Tell your parents and have the ear seen soon, without waiting'), q('Ù và nghe kém sau tiếng quá to là dấu hiệu tai bị tổn thương. Khám sớm tốt hơn.', 'Ringing and dull hearing after a loud noise mean harm. Early care is better.'), true],
              [q('Mở nhạc to cho át tiếng ù', 'Drown the ringing with loud music'), q('Tai đang mệt mà cho nghe to thêm thì sao?', 'What does more noise do to a hurt ear?')],
              [q('Lấy tăm bông ngoáy cho thông', 'Clean it out with a cotton bud'), q('Có gì đang bịt trong đó không?', 'Is anything really blocking it?')],
              [q('Đeo luôn cái biển “Đang bảo trì” lên tai rồi trả lời mọi câu hỏi bằng cách gật đầu thật duyên', 'Hang an “Under repair” sign on the ear and answer all questions with a charming nod'), q('Gật đầu có làm hết ù không?', 'Does nodding stop the ringing?')]
            ],
            q('Chảy máu tai, chóng mặt hoặc không nghe được gì thì đi cấp cứu.', 'Bleeding from the ear, dizziness or no hearing at all: go to emergency care.'),
            { svg: figA1, alt: q('Gương mặt buồn, vạch cam quanh tai.', 'A sad face with orange lines round one ear.') }),
          mc('p11sh-a2', 'connect',
            q('Đổ xô nước ra sân, nước loang mỏng rồi khô. Cũng xô nước đó đổ vào con mương hẹp thì chảy tới tận cuối vườn. Giống điều gì trong bài?', 'Tip a bucket of water on the yard and it spreads thin and dries. Tip the same bucket into a narrow ditch and it runs to the end of the garden. What in the lesson is this like?'),
            [
              [q('Van tim đóng kêu “bụp”', 'A valve shutting with a thump'), q('Xô nước có đóng lại không?', 'Does the bucket shut?')],
              [q('Áo len gây tiếng sột soạt', 'A jumper that rustles'), q('Nước có gây nhiễu cho nước không?', 'Is water disturbing itself?')],
              [q('Mặt chuông bắt âm trầm', 'The bell catching low notes'), q('Con mương có chọn loại nước không?', 'Does a ditch choose its water?')],
              [q('Thứ vốn toả ra mọi phía, khi được dẫn trong một lối hẹp, thì tới đích vẫn còn gần đủ', 'What would spread out on all sides arrives almost whole when it is led along a narrow way'), q('Tổng lượng không tăng, chỉ là không bị loãng.', 'The total does not grow; it just is not thinned.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: nước chạy đi thật, còn không khí trong ống chỉ rung và truyền năng lượng.', 'The picture breaks at one point: water really travels, while air in the tube just trembles and passes energy on.'),
            { svg: figA2, alt: q('Xô nước và con mương có mũi tên.', 'A bucket and a ditch with an arrow.') }),
          {
            id: 'p11sh-a3', type: 'open', kind: 'explain',
            prompt: q('Ông ngoại mua ống nghe trên mạng, tự nghe rồi nói: “Tim ông đập đều, khỏi tái khám.” Mai là ngày hẹn bác sĩ. Con nói gì với ông?', 'Grandpa bought a stethoscope online, listened to himself and says, “My heart is regular, so no check-up.” The appointment is tomorrow. What do you say?'),
            figure: { svg: figA3, alt: q('Ống nghe và tờ giấy hẹn.', 'A stethoscope and an appointment slip.') },
            points: [
              q('Nghe được khác với hiểu; bác sĩ học nhiều năm.', 'Hearing is not understanding; doctors train for years.'),
              q('Nhiều bệnh tim không gây tiếng lạ, phải đo thêm.', 'Many heart problems make no odd sound and need tests.'),
              q('Rủ ông vẫn đi, mang ống nghe theo hỏi bác sĩ.', 'Ask Grandpa to go, and bring it along to show the doctor.')
            ],
            model: q('Con nói: “Ông nghe được tim luôn hả, hay ghê! Mà có bệnh tim không kêu gì hết đó ông, bác sĩ phải đo điện tim mới biết. Mai con đi với ông nha. Ông đem ống nghe theo, nhờ bác sĩ chỉ mình nghe cho đúng.”', 'I say, “You heard your own heart? That is so cool! But some heart trouble makes no sound, Grandpa, and it takes an ECG to see it. I will come along tomorrow. Bring the stethoscope and let the doctor show us how to listen.”'),
            explain: q('Nếu ông đau ngực, khó thở, vã mồ hôi thì gọi 115 ngay, đừng chờ ngày hẹn.', 'With chest pain, short breath or a cold sweat, call 115 at once; do not wait for the appointment.')
          }
        ],
        mission: q('Áp tai xuống mặt bàn gỗ, nhờ bạn gõ thật nhẹ ở đầu kia. So với lúc ngẩng đầu lên, lần nào rõ hơn? Vì sao?', 'Lay an ear on a wooden table while a friend taps very gently at the far end. Compare with your head raised. Which is clearer, and why?')
      },
      review: {
        cards: [
          { id: 'p11sh-r1', front: q('Vì sao âm càng xa càng nhỏ?', 'Why is sound fainter further away?'), back: q('Năng lượng toả ra mọi phía, loãng dần.', 'Its energy spreads out and thins.') },
          { id: 'p11sh-r2', front: q('Ống nghe làm gì với âm?', 'What does a stethoscope do to sound?'), back: q('Giữ trong ống, dẫn tới tai, chắn ồn.', 'Keeps it in, leads it to the ear, blocks noise.') },
          { id: 'p11sh-r3', front: q('Nó có tạo thêm năng lượng không?', 'Does it add energy?'), back: q('Không, loại thường không có pin.', 'No, the ordinary kind has no battery.') },
          { id: 'p11sh-r4', front: q('Tiếng “bụp, bụp” của tim do đâu?', 'What makes the “lub-dub”?'), back: q('Chủ yếu do van tim đóng lại.', 'Mainly heart valves shutting.') },
          { id: 'p11sh-r5', front: q('Tai ù sau tiếng quá to thì sao?', 'Ringing after a very loud noise?'), back: q('Kể người lớn, đi khám tai sớm.', 'Tell an adult and get it seen soon.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
