/* Lesson: p12-pickup — Guitar điện: cục thu, dây thép nhiễm từ, từ thông đổi, suất điện động cảm ứng (Vật lí 12, cảm ứng điện từ, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-pickup/pickup-lab'].model, D = M.draw;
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
  function coil(x, y) { return rect(x, y, 44, 30, OR, 3) + path('M' + (x + 2) + ',' + (y + 8) + ' H' + (x + 42) + ' M' + (x + 2) + ',' + (y + 15) + ' H' + (x + 42) + ' M' + (x + 2) + ',' + (y + 22) + ' H' + (x + 42), INK, 2) + rect(x + 15, y - 8, 14, 46, GY, 2); }
  function amp(x, y) { return rect(x, y, 40, 48, DG, 4) + ball(x + 20, y + 28, 13, GY) + ball(x + 20, y + 28, 4, INK) + ball(x + 10, y + 8, 3, WH) + ball(x + 22, y + 8, 3, WH); }
  function axe(x, y) { return '<path d="M' + x + ',' + y + ' Q' + x + ',' + (y - 22) + ' ' + (x + 18) + ',' + (y - 17) + ' Q' + (x + 26) + ',' + (y - 13) + ' ' + (x + 34) + ',' + (y - 17) + ' Q' + (x + 48) + ',' + (y - 20) + ' ' + (x + 48) + ',' + y + ' Q' + (x + 48) + ',' + (y + 20) + ' ' + (x + 34) + ',' + (y + 17) + ' Q' + (x + 26) + ',' + (y + 13) + ' ' + (x + 18) + ',' + (y + 17) + ' Q' + x + ',' + (y + 22) + ' ' + x + ',' + y + ' Z" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>' + rect(x + 46, y - 5, 46, 10, '#92400e', 2) + path('M' + (x + 10) + ',' + y + ' H' + (x + 90), WH, 2) + path('M' + (x + 28) + ',' + (y - 9) + ' V' + (y + 9), INK, 5); }
  function wire(y, c) { return path('M56,' + y + ' Q80,' + (y - 14) + ' 104,' + y + ' Q128,' + (y + 14) + ' 152,' + y, c, 4); }
  var figHook = q2(axe(58, 62));

  /* learning part 1 */
  var figInside = mid(coil(82, 46));
  var figSteel = mid(path('M56,34 H152', INK, 5) + rect(90, 28, 28, 12, RD, 3) + rect(94, 62, 20, 36, GY, 2) + path('M98,56 V46 M110,56 V46', BL, 4));
  var figShake = mid(path('M56,34 Q104,14 152,34', RD, 4) + path('M56,34 Q104,54 152,34', RD, 4) + rect(94, 70, 20, 32, GY, 2) + path('M126,62 V84 M120,68 L126,61 L132,68 M120,78 L126,85 L132,78', BL, 4));

  /* learning part 2 */
  var figFlux = mid(coil(60, 58) + path('M66,42 V26 M82,42 V26 M98,42 V26', BL, 4) + path('M132,92 V34 M124,44 L132,33 L140,44 M124,82 L132,93 L140,82', INK, 4));
  var figVolt = mid(path('M58,62 H152', DG, 3) + path('M58,62 Q70,18 82,62 Q94,106 106,62 Q118,18 130,62 Q142,106 152,62', RD, 5));
  var figAmp = mid(path('M56,62 Q61,54 66,62 Q71,70 76,62', RD, 4) + path('M84,62 H98 M92,55 L99,62 L92,69', INK, 4) + amp(110, 38));

  /* learning part 3 */
  var figHum = mid(coil(56, 46) + coil(108, 46) + path('M66,28 H88 M81,21 L88,28 L81,35 M142,28 H120 M127,21 L120,28 L127,35', BL, 4));
  var figTurns = mid(coil(60, 46) + rect(116, 30, 34, 66, OR, 3) + path('M118,40 H148 M118,48 H148 M118,56 H148 M118,64 H148 M118,72 H148 M118,80 H148 M118,88 H148', INK, 2));

  /* questions */
  var figC1 = q2(wire(40, WH) + path('M56,40 Q80,26 104,40 Q128,54 152,40', '#ca8a04', 4) + coil(82, 66));
  var figC2 = q2(ball(70, 56, 14, SK) + path('M80,60 H90 M84,48 L94,42 M84,70 L94,76', INK, 4) + coil(102, 48));
  var figP1 = q2(path('M56,36 H152', INK, 5) + path('M66,24 L60,30 M146,24 L152,30', RD, 4) + amp(84, 54));
  var figP2 = q2(rect(74, 26, 60, 26, GY, 3) + path('M80,92 H128', INK, 5) + path('M92,60 V80 M116,60 V80', DG, 3));
  var figP3 = q2(path('M56,34 Q104,8 152,34', INK, 4) + rect(94, 60, 18, 40, OR, 2) + rect(132, 60, 18, 40, OR, 2));
  var figP4 = q2(coil(82, 46) + path('M62,34 V90 M146,34 V90', BL, 4));
  var figP5 = ABC;
  var figP6 = q2(path('M58,42 H150 M58,82 H126', INK, 5) + path('M58,32 V52 M150,32 V52 M58,72 V92 M126,72 V92', RD, 4));
  var figA1 = q2(amp(58, 38) + path('M106,48 Q114,62 106,78 M116,40 Q128,62 116,86', RD, 4) + ball(142, 62, 12, SK));
  var figA2 = q2(ball(84, 66, 27, WH) + path('M84,39 V93 M57,66 H111', GY, 3) + rect(114, 34, 14, 26, OR, 3) + '<path d="M130,40 L150,30 V64 L130,54 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>');
  var figA3 = q2(axe(58, 46) + ball(84, 90, 9, SK) + ball(122, 90, 9, SK));
  var figSummary = figInside;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-pickup',
    version: 1,
    minutes: 45,
    summary: q('Dưới dây guitar điện có nam châm quấn dây đồng. Dây thép nhiễm từ, rung lên làm từ thông qua cuộn đổi. Cuộn dây sinh ra điện áp, ampli làm lớn.', 'Under electric guitar strings sits a magnet wound with copper wire. The magnetised steel shakes, the flux changes, and a voltage appears for the amp to boost.'),
    terms: [q('từ thông', 'magnetic flux'), q('cảm ứng điện từ', 'electromagnetic induction'), q('cuộn dây', 'coil'), q('suất điện động', 'electromotive force')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VẬT LÍ MC', verified: '2026-12-27', title: q('Guitar điện: cấu tạo và nguyên tắc hoạt động', 'Electric guitar: structure and how it works (Vietnamese)'), url: 'https://www.youtube.com/watch?v=vStWldMW31E' },
      { kind: 'video', lang: 'en', source: 'TheMicrotomeLab', verified: '2026-12-27', title: q('Bên trong cục thu của guitar điện (tiếng Anh)', 'Inside an electric guitar pickup'), url: 'https://www.youtube.com/watch?v=99IhkNPyp-E' }
    ],
    steps: {
      hook: {
        scenario: q('Nam gảy cây guitar điện chưa cắm dây. Tiếng bé tí, như muỗi kêu. Thân đàn đặc ruột, đâu có thùng rỗng. Nam cắm dây vào loa, gảy lại đúng nốt đó. Cả nhà giật mình, con mèo phóng lên nóc tủ. Mà Nam tìm hoài không thấy cái micro nào.', 'Nam plucks an unplugged electric guitar. It is as faint as a mosquito. The body is solid, with no hollow box. Nam plugs it into the amp and plays the same note. The whole house jumps and the cat shoots up onto the wardrobe. Yet Nam cannot find a microphone anywhere.'),
        prompt: q('Không có micro, sao loa biết dây đang rung?', 'With no microphone, how does the amp know?'),
        figure: { svg: figHook, alt: q('Cây guitar điện màu đỏ.', 'A red electric guitar.') },
        options: [
          { text: q('Trong thân đàn có giấu loa nhỏ', 'A small speaker hides inside') },
          { text: q('Loa nghe được tiếng muỗi kêu đó', 'The amp hears that faint sound') },
          { text: q('Dây thép rung cạnh nam châm, sinh ra điện', 'Steel shaking by a magnet makes electricity') }
        ],
        answer: 2,
        reveal: q('Dây thép rung cạnh nam châm, sinh ra điện. Dưới dây có mấy nút tròn, đó là đầu nam châm, quanh nó quấn dây đồng rất mảnh. Dây đàn nhúc nhích thì trong cuộn đồng có điện áp nhúc nhích theo. Loa nhận điện, không nhận tiếng.', 'Steel shaking by a magnet makes electricity. The round studs under the strings are magnet tips, wound with very fine copper wire. When the string moves, a voltage in the coil moves with it. The amp receives electricity, not sound.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-pickup/pickup-lab',
        tasks: [
          { id: 'p12gt-t1', auto: true, text: q('Mở To hay nhỏ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Loud or quiet. Get 4 cases right on the first guess.') },
          { id: 'p12gt-t2', auto: true, text: q('Mở Ampli và đôi tai. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Amps and ears. Get 4 cases right on the first guess.') },
          { id: 'p12gt-t3', auto: false, text: q('Căng một sợi thun trên miệng hộp rồi gảy. Nhìn kĩ: chỗ nào lắc rộng nhất? Rồi đánh dấu.', 'Stretch a rubber band over an open box and pluck it. Look closely: where does it swing widest? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bên dưới dây đàn', 'Under the strings'), items: [
              { svg: figInside, alt: q('Nam châm có dây đồng quấn quanh.', 'A magnet with copper wire around it.'), text: q('**Cục thu** là **nam châm** quấn **hàng nghìn vòng** dây đồng, sợi mảnh hơn sợi tóc.', 'The **pickup** is a **magnet** wound with **thousands of turns** of copper wire, finer than a hair.') },
              { svg: figSteel, alt: q('Đoạn dây phía trên nam châm có màu đỏ.', 'The piece of string above the magnet is red.'), text: q('Dây đàn bằng **thép**. Đoạn nằm trên nam châm bị **nhiễm từ**, thành một nam châm bé xíu.', 'The string is **steel**. The part above the magnet is **magnetised** and becomes a tiny magnet itself.') },
              { svg: figShake, alt: q('Dây rung lên xuống trên nam châm.', 'The string shaking above the magnet.'), text: q('Gảy một cái, nam châm bé xíu đó **lắc qua lắc lại** hàng trăm lần mỗi giây.', 'Pluck it, and that tiny magnet **swings to and fro** hundreds of times a second.') }
          ] },
          { type: 'check', question: mc('p12gt-c1', 'predict',
            q('Lan tháo hết dây thép trên cây guitar điện, căng dây nilông vào rồi cắm loa. Lan gảy thật mạnh. Loa ra sao?', 'Lan takes the steel strings off an electric guitar, puts nylon ones on and plugs in the amp. Lan plucks hard. What does the amp do?'),
            [
              [q('Kêu to hơn', 'Gets louder'), q('Nilông có giữ được từ tính không?', 'Can nylon be magnetised?')],
              [q('Gần như im re', 'Next to nothing'), q('Nilông không nhiễm từ, nên từ thông không đổi.', 'Nylon is not magnetised, so the flux stays put.'), true],
              [q('Kêu tiếng trống', 'Drum sounds'), q('Đổi dây có biến đàn thành trống không?', 'Do new strings make a drum?')],
              [q('Loa phát ra tiếng cười khúc khích vì dây nilông trơn quá, quẹt vào làm nó nhột không chịu nổi', 'It giggles non-stop because the nylon strings are so slippery that they tickle it beyond all bearing'), q('Cái loa có biết nhột không?', 'Can an amp be ticklish?')]
            ],
            q('Guitar cổ điển dây nilông muốn ra loa phải dùng micro hoặc cảm biến ép.', 'Classical guitars with nylon strings use a microphone or a pressure sensor instead.'),
            { svg: figC1, alt: q('Dây màu vàng trên cuộn dây.', 'A yellow string above a coil.') }) },
          { type: 'chain', title: q('Rung biến thành điện', 'From shaking to electricity'), items: [
              { svg: figFlux, alt: q('Cuộn dây có mũi tên từ trường xanh.', 'A coil with blue field lines.'), text: q('Dây tới gần rồi ra xa, nên **từ thông** qua cuộn đồng lúc **tăng** lúc **giảm**.', 'The string comes near and moves off, so the **flux** through the coil **rises** and **falls**.') },
              { svg: figVolt, alt: q('Đường sóng màu đỏ.', 'A red wave.'), text: q('Từ thông đổi thì trong cuộn có **suất điện động cảm ứng**. Nó đổi chiều **đúng nhịp** của dây.', 'Changing flux gives an **induced e.m.f.** in the coil. It switches direction **in time** with the string.') },
              { svg: figAmp, alt: q('Sóng nhỏ đi vào cái loa.', 'A small wave going into an amp.'), text: q('Điện áp đó chỉ chừng **vài phần mười vôn**. **Ampli** làm lớn lên rồi mới đủ sức đẩy loa.', 'That voltage is just **a few tenths of a volt**. The **amplifier** boosts it enough to drive a speaker.') }
          ] },
          { type: 'check', question: mc('p12gt-c2', 'explain',
            q('Nam kề miệng vào cây guitar điện đang cắm loa rồi hét. Loa gần như không phát giọng Nam. Vì sao?', 'Nam shouts right into a plugged-in electric guitar. The amp hardly passes on Nam’s voice at all. Why?'),
            [
              [q('Nam hét nhỏ quá', 'Nam is too quiet'), q('Hét to hơn nữa thì có khác không?', 'Would a louder shout change it?')],
              [q('Đàn ghét giọng Nam', 'It dislikes the voice'), q('Cây đàn có biết yêu ghét không?', 'Can a guitar dislike anyone?')],
              [q('Không khí không có từ tính', 'Air is not magnetic'), q('Cục thu chỉ để ý kim loại có từ tính nhúc nhích.', 'A pickup just notices magnetic metal moving.'), true],
              [q('Cây đàn đang tập trung chơi nhạc nên lịch sự giơ tay ra hiệu cho Nam chờ tới giờ giải lao', 'The guitar is concentrating on its music and politely raises a hand to ask Nam to wait for the break'), q('Cây đàn có tay để giơ không?', 'Has a guitar a hand to raise?')]
            ],
            q('Micro thì khác: nó có một màng mỏng rung theo không khí.', 'A microphone differs: it has a thin skin that shakes with the air.'),
            { svg: figC2, alt: q('Một người hét vào cuộn dây.', 'A person shouting at a coil.') }) },
          { type: 'chain', title: q('Chỉnh giọng đàn', 'Shaping the voice'), items: [
              { svg: figHum, alt: q('Hai cuộn dây có mũi tên ngược nhau.', 'Two coils with opposite arrows.'), text: q('Dây điện trong nhà cũng làm cuộn đồng **ù**. Ghép **hai cuộn ngược nhau** thì tiếng ù **triệt tiêu**.', 'House wiring makes the coil **hum** as well. Pair **two opposite coils** and the hum **cancels out**.') },
              { svg: figTurns, alt: q('Một cuộn ít vòng, một cuộn nhiều vòng.', 'One coil with few turns, one with many.'), text: q('**Nhiều vòng** hơn thì tín hiệu **mạnh hơn**, nhưng tiếng thường **tối hơn**, bớt lanh lảnh.', '**More turns** give a **stronger** signal, but the sound is usually **darker** and less bright.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta coi mỗi vòng dây nhận từ thông như nhau. Cuộn thật có vòng gần, vòng xa.', 'We assume each turn gets the same flux. In a real coil some turns are nearer than others.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cái gì đang chuyển động, và từ thông qua cuộn dây có đổi không?', 'Ask: what is moving, and is the flux through the coil changing?') },
        keyPoints: [
          { svg: figSteel, alt: q('Dây thép bị nam châm làm nhiễm từ.', 'The magnet magnetises the steel string.'), text: q('Vì vậy phải là thép.', 'That is why it must be steel.') },
          { svg: figFlux, alt: q('Dây rung làm từ thông thay đổi.', 'The shaking string changes the flux.'), text: q('Đứng yên thì không có gì.', 'At rest there is nothing.') },
          { svg: figVolt, alt: q('Từ thông đổi sinh ra điện áp.', 'Changing flux makes a voltage.'), text: q('Cùng nhịp với dây đàn.', 'In step with the string.') }
        ],
        links: [
          { lesson: 'p12-induction', note: q('Con đã biết từ thông qua vòng dây đổi thì có dòng điện cảm ứng. Cục thu là đúng chuyện đó, chỉ nhỏ và rất nhanh.', 'You know a changing flux through a loop induces a current. A pickup is exactly that, just small and very fast.') }
        ]
      },
      practice: {
        questions: [
          mc('p12gt-p1', 'find-error',
            q('Bạn nói: “Điện chạy dọc theo dây đàn rồi đi ra loa, nên dây mới phải bằng thép.” Nhầm ở đâu?', 'A friend says, “Electricity runs along the strings and out to the amp. That is why they are steel.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Sợi dây đàn có nối vào mạch tín hiệu không?', 'Is the string part of the signal circuit?')],
              [q('Dây phải bằng đồng', 'Strings must be copper'), q('Đồng có bị nam châm hút không?', 'Does a magnet pull copper?')],
              [q('Điện đi từ loa vào dây', 'Current goes from amp to string'), q('Tín hiệu sinh ra ở đâu trước?', 'Where does the signal begin?')],
              [q('Tín hiệu sinh ra trong cuộn đồng bên dưới; thép chỉ cần nhúc nhích gần đó, không phải làm đường dẫn', 'The signal is born in the copper coil below; steel just has to move nearby and is not the path'), q('Dây và cuộn không hề chạm nhau.', 'String and coil never touch.'), true]
            ],
            q('Vì vậy chạm tay vào dây đàn không làm tắt tín hiệu, chỉ làm dây ngừng rung.', 'So touching a string does not cut the signal, it just stops the shaking.'),
            { svg: figP1, alt: q('Dây đàn phía trên cái loa.', 'A string above an amp.') }),
          mc('p12gt-p2', 'what-if',
            q('Giả sử một đêm nọ, nam châm trong cục thu mất sạch từ tính. Sáng ra Lan cắm đàn, gảy dây thép như mọi khi. Chuyện gì xảy ra?', 'Suppose one night the magnet in the pickup lost all its magnetism. In the morning Lan plugs in and plucks the steel strings as usual. What happens?'),
            [
              [q('Tiếng trong hơn', 'A clearer sound'), q('Không có từ trường thì cuộn dây nhận gì?', 'With no field, what reaches the coil?')],
              [q('Dây tự đứt', 'The strings snap'), q('Dây có được nam châm giữ không?', 'Was the magnet holding the strings?')],
              [q('Loa hầu như câm', 'The amp is almost mute'), q('Không còn từ thông để mà thay đổi.', 'There is no flux left to change.'), true],
              [q('Cây đàn đi tìm nam châm tủ lạnh, năn nỉ mượn đỡ một hôm rồi hứa hôm sau mang trả', 'The guitar visits the fridge magnets, begs to borrow one for the day and promises to return it tomorrow'), q('Cây đàn có đi lại được không?', 'Can a guitar walk about?')]
            ],
            q('Nam châm vĩnh cửu yếu đi rất chậm, nên đàn mấy chục tuổi vẫn kêu tốt.', 'Permanent magnets fade very slowly, so guitars decades old still sound fine.'),
            { svg: figP2, alt: q('Nam châm xám và dây thép.', 'A grey magnet and a steel string.') }),
          mc('p12gt-p3', 'explain',
            q('Nhiều cây đàn có hai cục thu. Cục ở gần giữa dây cho tiếng trầm ấm, cục ở sát đầu dây cho tiếng gắt. Cùng một sợi dây, sao lại khác?', 'Many guitars have two pickups. The one nearer the middle of the string sounds warm, the one by its end sounds sharp. It is the same string, so why?'),
            [
              [q('Hai cục khác màu sơn', 'They are painted differently'), q('Sơn có làm đổi từ thông không?', 'Does paint change flux?')],
              [q('Giữa dây lắc rộng theo nhịp chậm; sát đầu dây lắc hẹp, phần rung nhanh chiếm tỉ lệ lớn hơn', 'The middle swings wide and slow; near the end it swings little, and fast wiggles make up more of it'), q('Mỗi cục thu chỉ nghe đoạn dây ngay trên nó.', 'Each one hears just the piece of string above it.'), true],
              [q('Một cục bị hỏng', 'One of them is broken'), q('Mua đàn mới thì có hết khác không?', 'Would a new guitar fix that?')],
              [q('Đầu dây dài hơn', 'The end is longer'), q('Một sợi dây có hai chiều dài không?', 'Does a string have two lengths?')]
            ],
            q('Người chơi gạt công tắc để chọn cục thu, đổi giọng đàn giữa bài.', 'Players flip a switch to choose a pickup and change the voice mid-song.'),
            { svg: figP3, alt: q('Hai cục thu dưới một sợi dây đang rung.', 'Two pickups under a shaking string.') }),
          {
            id: 'p12gt-p4', type: 'numeric', kind: 'compute',
            prompt: q('Cuộn dây có 5 000 vòng. Từ thông qua mỗi vòng đổi 6 nWb trong 0,25 ms. Suất điện động trung bình là bao nhiêu milivôn? (1 nWb = 10⁻⁹ Wb)', 'A coil has 5 000 turns. The flux through each turn changes by 6 nWb in 0.25 ms. What is the average induced e.m.f. in millivolts? (1 nWb = 10⁻⁹ Wb)'),
            figure: { svg: figP4, alt: q('Cuộn dây nhiều vòng.', 'A coil with many turns.') },
            answer: 120, tolerance: 0, unit: q('mV', 'mV'),
            commonErrors: [
              { value: 7.5, feedback: q('Con đã nhân với thời gian. Đổi càng nhanh thì điện áp càng lớn hay càng nhỏ?', 'You multiplied by the time. Does a faster change give more voltage or less?') },
              { value: 0.12, feedback: q('Con đang tính ra vôn. Đề hỏi milivôn.', 'That is in volts. The question asks for millivolts.') }
            ],
            wrongFeedback: q('Công thức có N, ΔΦ và Δt. Cái nào nằm dưới?', 'The formula has N, ΔΦ and Δt. Which goes below?'),
            hint: q('e = N·ΔΦ/Δt. Đổi hết ra Wb và giây, xong đổi ra mV.', 'e = N·ΔΦ/Δt. Use Wb and seconds, then turn it into mV.'),
            explain: q('Nhỏ hơn viên pin 1,5 V chừng mười lần, nên phải nhờ ampli.', 'That is over ten times less than a 1.5 V cell, so it needs an amplifier.')
          },
          {
            id: 'p12gt-p5', type: 'order', kind: 'predict',
            prompt: q('Từ ngón tay tới tiếng nhạc: xếp thứ tự.', 'From finger to music: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Sợi thép đã nhiễm từ rung lên', 'The magnetised steel string shakes') },
              { text: q('Từ thông qua cuộn dây thay đổi', 'The flux through the coil changes') },
              { text: q('Hai đầu cuộn dây có điện áp', 'A voltage appears across the coil') },
              { text: q('Ampli làm lớn, màng loa rung', 'The amp boosts it and the speaker shakes') }
            ],
            wrongFeedback: q('Cái gì nhúc nhích trước tiên?', 'What moves first?'),
            hint: q('Rung, từ thông, điện áp, loa.', 'Shake, flux, voltage, speaker.'),
            explain: q('Chuyện này nhanh tới mức tai không thấy trễ chút nào.', 'It is so quick that your ears notice no delay.')
          },
          mc('p12gt-p6', 'compute',
            q('Dây đàn dài 64 cm kêu 330 Hz. Bấm phím cho đoạn rung còn 48 cm, lực căng giữ nguyên. Tần số tỉ lệ nghịch với chiều dài. Dây kêu bao nhiêu?', 'A 64 cm string sounds at 330 Hz. Press a fret so that just 48 cm shakes, at the same tension. Frequency is inversely proportional to length. What does it sound at now?'),
            [
              [q('440 Hz', '440 Hz'), q('Ngắn đi thì tần số tăng theo đúng tỉ lệ đó.', 'Shorter means higher, in that same ratio.'), true],
              [q('248 Hz', '248 Hz'), q('Bấm phím thì tiếng cao lên hay thấp xuống?', 'Does pressing a fret raise or lower the note?')],
              [q('346 Hz', '346 Hz'), q('Con cộng số xăngtimét vào số hec rồi.', 'You added centimetres to hertz.')],
              [q('660 Hz', '660 Hz'), q('Muốn gấp đôi thì dây phải còn một nửa.', 'To double it the string must be halved.')]
            ],
            q('Tín hiệu điện rung đúng tần số của dây, nên loa hát đúng nốt.', 'The electrical signal shakes at the string’s own frequency, so the amp sings the right note.'),
            { svg: figP6, alt: q('Hai sợi dây dài ngắn khác nhau.', 'Two strings of different lengths.') })
        ]
      },
      apply: {
        intro: q('Tai kêu u u, đèn xe đạp của ông, và lời chê cây đàn.', 'Ringing ears, Grandad’s bicycle lamp and a sneer at a guitar.'),
        questions: [
          mc('p12gt-a1', 'real-world',
            q('Ban nhạc trường tập trong phòng nhỏ. Nam ngồi ngay trước ampli mở hết cỡ, một lúc sau tai kêu “u u”. Nam nên làm gì?', 'The school band rehearses in a small room. Nam sits right in front of an amp at full blast, and soon there is a ringing in Nam’s ears. What should Nam do?'),
            [
              [q('Rời chỗ đó, cho tai nghỉ nơi yên tĩnh, nhờ vặn nhỏ lại', 'Move away, rest the ears somewhere quiet and ask for less volume'), q('Tiếng ù báo là tai đã phải chịu quá sức.', 'The ringing says your ears have had too much.'), true],
              [q('Ngồi yên cho quen', 'Stay and get used to it'), q('Tế bào nghe hỏng rồi có mọc lại không?', 'Do damaged hearing cells grow back?')],
              [q('Đeo tai nghe mở to hơn', 'Play headphones louder'), q('Thêm tiếng ồn thì tai có được nghỉ không?', 'Is more noise a rest?')],
              [q('Ù theo đúng nốt nhạc rồi xin gia nhập ban nhạc với vai trò kèn, có lương và có cả áo diễn', 'Hum along on the same note and ask to join the band as a trumpet, with pay and a stage costume'), q('Tai có phải là cây kèn không?', 'Is an ear a trumpet?')]
            ],
            q('Nếu hôm sau vẫn ù hoặc nghe kém đi, hãy nói cha mẹ đưa đi khám. Đi xem nhạc lớn nên mang nút tai.', 'If it still rings next day or sounds are dull, ask your parents to take you to a doctor. Wear earplugs at loud shows.'),
            { svg: figA1, alt: q('Ampli mở to trước một người.', 'A loud amp in front of a person.') }),
          mc('p12gt-a2', 'connect',
            q('Xe đạp của ông có cục phát điện nhỏ tì vào bánh. Bánh quay làm nam châm bên trong xoay cạnh cuộn dây, đèn sáng. Đứng lại là đèn tắt. Giống điều gì trong bài?', 'Grandad’s bicycle has a small generator against the tyre. The wheel spins a magnet beside a coil and the lamp glows. Stop, and it goes out. What in the lesson is this like?'),
            [
              [q('Hai cuộn ngược chiều', 'Two opposite coils'), q('Xe của ông có mấy cuộn?', 'How many coils has the bicycle?')],
              [q('Ampli làm lớn tín hiệu', 'The amp boosting'), q('Đèn xe có cắm ampli không?', 'Is the lamp plugged into an amp?')],
              [q('Nốt cao khi bấm phím', 'Higher notes on frets'), q('Ở đây có nốt nhạc nào không?', 'Are there any notes here?')],
              [q('Có chuyển động cạnh vòng đồng thì mới có điện, còn đứng yên thì chẳng được gì', 'Motion next to loops of copper makes electricity, while standing still yields nothing'), q('Quan trọng là sự thay đổi, chứ có nam châm thôi thì chưa đủ.', 'Change is what matters; having a magnet is not enough.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: ở xe đạp nam châm quay, còn ở đàn nam châm nằm yên, sợi thép nhúc nhích.', 'The picture breaks at one point: on the bicycle the magnet turns, while in the guitar the magnet stays put and the steel moves.'),
            { svg: figA2, alt: q('Bánh xe, cục phát điện và đèn.', 'A wheel, a generator and a lamp.') }),
          {
            id: 'p12gt-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con tập guitar điện. Có người chê: “Đồ đó máy chơi giùm, có gì giỏi!” Con nói gì?', 'Your friend is learning electric guitar. Someone scoffs, “The machine plays it for you. Where is the skill?” What do you say?'),
            figure: { svg: figA3, alt: q('Cây đàn và hai người.', 'A guitar and two people.') },
            points: [
              q('Dây rung do ngón tay, máy chỉ làm lớn lên.', 'Fingers shake the strings. The amp just makes it louder.'),
              q('Gảy sai thì loa phát sai, còn to hơn nữa.', 'Play it wrong and the amp plays it wrong, only bigger.'),
              q('Khen công tập của bạn, đừng chê đồ của nhau.', 'Praise the practice and do not mock their gear.')
            ],
            model: q('Con nói: “Máy có gảy giùm đâu. Tay bạn làm dây rung, cuộn dây bắt được rồi loa mới kêu. Bấm trật một nốt là cả xóm nghe luôn đó. Bạn tập chai cả ngón tay rồi. Bữa nào rảnh qua nghe thử một bài đi.”', 'I say, “The amp does not play. Fingers shake the strings, the coil picks it up and then the amp speaks. Miss a note and the whole street hears it. My friend has blisters from practising. Come over and listen to a song some time.”'),
            explain: q('Đàn thường cũng có “ampli” của nó: cái thùng gỗ.', 'An acoustic guitar has its own “amp”: the wooden box.')
          }
        ],
        mission: q('Gảy dây thun trên miệng hộp giấy, rồi gảy nó khi căng giữa hai ngón tay. Lần nào to hơn? Cái hộp đang làm việc của ai?', 'Pluck a rubber band stretched over a paper box, then between two fingers. Which is louder? Whose job is the box doing?')
      },
      review: {
        cards: [
          { id: 'p12gt-r1', front: q('Cục thu gồm những gì?', 'What is in a pickup?'), back: q('Nam châm và cuộn dây đồng.', 'A magnet and a copper coil.') },
          { id: 'p12gt-r2', front: q('Vì sao dây phải bằng thép?', 'Why must the strings be steel?'), back: q('Vì thép nhiễm từ được.', 'Because steel can be magnetised.') },
          { id: 'p12gt-r3', front: q('Điện áp sinh ra ở đâu?', 'Where does the voltage arise?'), back: q('Trong cuộn đồng, không phải trong dây đàn.', 'In the copper coil, not in the string.') },
          { id: 'p12gt-r4', front: q('Hai cuộn ngược nhau để làm gì?', 'What are two opposite coils for?'), back: q('Để triệt tiếng ù của điện nhà.', 'To cancel the hum of house wiring.') },
          { id: 'p12gt-r5', front: q('Tai kêu u u sau khi nghe to thì sao?', 'Ears ringing after loud sound?'), back: q('Rời chỗ ồn, cho tai nghỉ.', 'Leave the noise and rest your ears.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
