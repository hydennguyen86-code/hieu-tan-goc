/* Lesson: b12-pangolin — Tê tê: vảy keratin, cuộn tròn chống thú dữ nhưng dễ bị người bắt, sinh sản chậm, đồng quy tính trạng, tin đồn về vảy (Sinh học 12, bảo tồn, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b12-pangolin/armour-lab'].model, D = M.draw;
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
  var BN = '#a16207', CR = '#fde68a';
  function curl(x, y, r) { var i, j, s = ball(x, y, r, BN), k = r / 30, d = ''; for (j = -1; j <= 1; j += 1) { for (i = -1; i <= 1; i += 1) { d += (d ? ' ' : '') + 'M' + (x + (i * 16 - 8) * k) + ',' + (y + (j * 15 - 4) * k) + ' Q' + (x + i * 16 * k) + ',' + (y + (j * 15 + 9) * k) + ' ' + (x + (i * 16 + 8) * k) + ',' + (y + (j * 15 - 4) * k); } } return s + path(d, CR, 3 * k + 0.6); }
  function pang(x, y, k) { function p(a, b) { return (x + a * k) + ',' + (y + b * k); }
    return '<path d="M' + p(-44, 12) + ' Q' + p(-34, 2) + ' ' + p(-22, 2) + ' Q' + p(-8, -20) + ' ' + p(14, -8) + ' Q' + p(34, 2) + ' ' + p(46, 20) + ' Q' + p(26, 18) + ' ' + p(14, 18) + ' H' + (x - 20 * k) + ' Q' + p(-32, 18) + ' ' + p(-44, 12) + ' Z" fill="' + BN + '" stroke="' + INK + '" stroke-width="4"/>' + path('M' + p(-14, 0) + ' Q' + p(-8, 10) + ' ' + p(-2, 0) + ' M' + p(2, 0) + ' Q' + p(8, 10) + ' ' + p(14, 0) + ' M' + p(-6, 10) + ' Q' + p(0, 18) + ' ' + p(6, 10), CR, 3) + ball(x - 33 * k, y + 8 * k, 2, INK) + path('M' + p(-12, 18) + ' V' + (y + 28 * k) + ' M' + p(10, 18) + ' V' + (y + 28 * k), INK, 5); }
  function hand(x, y) { return '<path d="M' + (x - 24) + ',' + (y + 4) + ' Q' + (x - 20) + ',' + (y + 28) + ' ' + x + ',' + (y + 28) + ' Q' + (x + 20) + ',' + (y + 28) + ' ' + (x + 24) + ',' + (y + 4) + ' L' + (x + 16) + ',' + (y + 2) + ' Q' + x + ',' + (y + 20) + ' ' + (x - 16) + ',' + (y + 2) + ' Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>'; }
  var figHook = q2(curl(82, 62, 24) + ball(136, 52, 17, '#f59e0b') + ball(130, 48, 2, INK) + ball(142, 48, 2, INK) + path('M128,60 L132,65 L136,60 L140,65 L144,60', INK, 3));

  /* learning part 1 */
  var figScale = mid('<path d="M66,34 Q80,68 94,34 M86,34 Q100,68 114,34 M106,34 Q120,68 134,34 M76,58 Q90,92 104,58 M96,58 Q110,92 124,58" fill="' + BN + '" stroke="' + INK + '" stroke-width="4"/>');
  var figRoll = mid(pang(84, 46, 0.62) + path('M104,72 L114,80 M106,82 L115,81 L114,71', DG, 4) + curl(134, 82, 17));
  var figTongue = mid(pang(112, 60, 0.85) + path('M75,69 Q64,72 58,84', '#f472b6', 5) + ball(56, 96, 3, INK) + ball(68, 98, 3, INK) + ball(80, 97, 3, INK));

  /* learning part 2 */
  var figHand = mid(curl(104, 48, 22) + hand(104, 68));
  var figSlow = mid(pang(98, 52, 0.9) + pang(130, 90, 0.4));
  var figTrade = mid(rect(60, 40, 40, 50, CR, 4) + path('M60,52 H100 M80,40 V90', INK, 3) + path('M118,40 L146,80 M146,40 L118,80', RD, 7));

  /* learning part 3 */
  var figAlike = mid(pang(84, 40, 0.6) + '<path d="M96,94 Q98,72 122,72 Q146,72 150,94 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + path('M112,74 V93 M122,73 V93 M132,74 V93', INK, 3));
  var figNail = mid('<path d="M66,96 V54 Q66,34 80,34 Q94,34 94,54 V96 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + '<path d="M72,56 Q72,40 80,40 Q88,40 88,56 Z" fill="#fce7f3" stroke="' + INK + '" stroke-width="3"/>' + path('M102,60 H114 M102,70 H114', INK, 4) + '<path d="M122,42 H150 Q150,76 136,88 Q122,76 122,42 Z" fill="' + BN + '" stroke="' + INK + '" stroke-width="4"/>');

  /* questions */
  var figC1 = q2(pang(98, 48, 0.85) + pang(130, 88, 0.4) + path('M60,84 L70,94 M70,84 L60,94', RD, 4));
  var figC2 = q2('<ellipse cx="78" cy="70" rx="17" ry="11" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>' + ball(62, 64, 6, GY) + path('M95,72 Q104,76 102,86', INK, 3) + pang(130, 58, 0.5));
  var figP1 = q2('<path d="M62,36 H98 Q98,78 80,92 Q62,78 62,36 Z" fill="' + BN + '" stroke="' + INK + '" stroke-width="4"/>' + rect(112, 48, 38, 24, GN, 3) + ball(131, 60, 6, WH));
  var figP2 = q2('<path d="M56,98 L78,44 L100,98 Z" fill="#b45309" stroke="' + INK + '" stroke-width="4"/>' + ball(114, 92, 4, INK) + ball(126, 84, 4, INK) + ball(138, 92, 4, INK) + ball(126, 98, 4, INK) + ball(148, 84, 4, INK));
  var figP3 = q2(rect(64, 34, 82, 60, WH, 3) + pang(105, 66, 0.68) + path('M80,34 V94 M96,34 V94 M112,34 V94 M128,34 V94', DG, 3));
  var figP4 = q2(pang(84, 46, 0.55) + pang(122, 78, 0.55) + '<path d="M62,98 L74,74 L86,98 Z" fill="' + GN + '" stroke="' + INK + '" stroke-width="3"/>');
  var figP5 = ABC;
  var figP6 = q2(path('M58,42 H150', BN, 14) + path('M58,76 H132', '#f472b6', 9));
  var figA1 = q2(rect(66, 30, 78, 64, WH, 3) + curl(105, 66, 20) + path('M78,30 V94 M92,30 V94 M118,30 V94 M132,30 V94', DG, 4));
  var figA2 = q2(rect(66, 34, 50, 50, DG, 4) + ball(91, 59, 11, GY) + path('M91,59 L98,52', INK, 3) + path('M124,60 H146 M138,52 L147,60 L138,68', RD, 5) + path('M66,92 H116', BN, 6));
  var figA3 = q2(rect(62, 36, 34, 54, WH, 4) + path('M70,50 H88 M70,60 H88 M70,70 H82', INK, 3) + '<path d="M112,40 H142 Q142,76 127,88 Q112,76 112,40 Z" fill="' + BN + '" stroke="' + INK + '" stroke-width="4"/>');
  var figSummary = figHand;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b12-pangolin',
    version: 1,
    minutes: 45,
    summary: q('Tê tê cuộn tròn trong lớp vảy keratin, thú dữ khó cắn. Con người thì chỉ việc nhặt lên. Chúng đẻ ít nên bị săn là cạn dần. Vảy không phải thuốc.', 'A pangolin rolls up in keratin scales that foil big cats. Humans simply pick it up. It has few young, so hunting empties forests. Scales are no medicine.'),
    terms: [q('tê tê', 'pangolin'), q('keratin', 'keratin'), q('đồng quy tính trạng', 'convergent evolution'), q('bảo tồn', 'conservation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Báo Thanh Niên', verified: '2026-12-27', title: q('Sự thật về “thần dược” vảy tê tê', 'The truth about pangolin-scale cures (Vietnamese)'), url: 'https://www.youtube.com/watch?v=VupI3FpqQ6E' },
      { kind: 'video', lang: 'en', source: 'The Raw World', verified: '2026-12-27', title: q('Vì sao tê tê bị buôn bán nhiều nhất? (tiếng Anh)', 'Why is the pangolin the most trafficked animal?'), url: 'https://www.youtube.com/watch?v=ErTqdR21svQ' }
    ],
    steps: {
      hook: {
        scenario: q('Trong phim tài liệu, một con sư tử vần quả bóng vảy bằng cả hai chân trước. Cắn, cào, lật qua lật lại, chịu thua rồi bỏ đi. Quả bóng mở ra: đó là con tê tê. Áo giáp tốt vậy mà người dẫn chuyện nói loài này đang cạn dần khắp nơi.', 'In a documentary a lion paws at a scaly ball. It bites, scratches, rolls it about, gives up and leaves. The ball opens: it is a pangolin. Such fine armour, and yet the narrator says the animal is running out everywhere.'),
        prompt: q('Giáp tốt vậy, sao tê tê vẫn cạn dần?', 'With such armour, why are pangolins running out?'),
        figure: { svg: figHook, alt: q('Tê tê cuộn tròn và con sư tử.', 'A curled pangolin and a lion.') },
        options: [
          { text: q('Vảy ngày càng mỏng đi', 'Its scales grow thinner') },
          { text: q('Sư tử đã học được mẹo', 'Lions learnt the trick') },
          { text: q('Người chỉ việc nhặt lên', 'People just pick it up') }
        ],
        answer: 2,
        reveal: q('Người chỉ việc nhặt lên. Cuộn tròn nằm im là cách tuyệt vời để chống răng và vuốt. Nhưng con người có tay, có bao, có bẫy. Con vật nằm im càng dễ mang đi. Nó lại đẻ rất ít, nên không bù kịp số bị bắt.', 'People just pick it up. Rolling up and lying still is a superb answer to teeth and claws. But humans have hands, sacks and snares. An animal that lies still is all the easier to carry off. And it has very few young, so it cannot make up the loss.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b12-pangolin/armour-lab',
        tasks: [
          { id: 'b12pn-t1', auto: true, text: q('Mở Sống sót trong rừng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Alive in the forest. Get 4 cases right on the first guess.') },
          { id: 'b12pn-t2', auto: true, text: q('Mở Giúp cho đúng. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Helping the right way. Get 4 cases right on the first guess.') },
          { id: 'b12pn-t3', auto: false, text: q('Nằm trên nệm, cuộn tròn như tê tê. Phần nào được che, phần nào còn hở? Sờ móng tay: vảy tê tê cùng chất đó. Rồi đánh dấu.', 'Lie on a mattress and curl up like a pangolin. What is covered, what is not? Feel your nails: the scales are the same stuff. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bộ giáp của tê tê', 'A pangolin’s armour'), items: [
              { svg: figScale, alt: q('Các vảy nâu xếp chồng như ngói.', 'Brown scales overlapping like roof tiles.'), text: q('Tê tê là **thú duy nhất có vảy** thật. Vảy làm từ **keratin**, chồng lên nhau như **mái ngói**.', 'Pangolins are the **one mammal with true scales**. They are made of **keratin** and overlap like **roof tiles**.') },
              { svg: figRoll, alt: q('Tê tê đang đi, rồi cuộn tròn.', 'A walking pangolin, then a rolled one.'), text: q('Bị đe doạ, nó **cuộn tròn**: bụng mềm giấu trong, **vảy cứng** ở ngoài.', 'Under threat it **rolls up**: soft belly inside, **hard scales** outside.') },
              { svg: figTongue, alt: q('Tê tê thè lưỡi hồng tới đàn kiến.', 'A pangolin with its pink tongue out towards ants.'), text: q('Nó **không có răng**. Chiếc **lưỡi dài, dính** liếm kiến và mối.', 'It has **no teeth**. A **long, sticky tongue** licks up ants and termites.') }
          ] },
          { type: 'check', question: mc('b12pn-c1', 'predict',
            q('Tê tê con mới sinh, vảy còn mềm, đang bám đuôi mẹ thì có báo tới. Tê tê mẹ thường làm gì?', 'A newborn pangolin with soft scales rides on its mother’s tail when a leopard appears. What does the mother usually do?'),
            [
              [q('Bỏ con lại, chạy trước', 'Leave it and run'), q('Mỗi lần sinh được mấy con mà bỏ?', 'How many young does she have to spare?')],
              [q('Cuộn tròn, bọc con bên trong', 'Roll up with it inside'), q('Lớp vảy cứng của mẹ che luôn cho con.', 'Her hard scales cover the little one too.'), true],
              [q('Dựng vảy lên bay đi', 'Raise its scales and fly'), q('Vảy có nâng được cơ thể không?', 'Can scales lift a body?')],
              [q('Chìa thẻ thành viên câu lạc bộ thú có vảy ra rồi mời báo ngồi xuống uống trà nói chuyện', 'Show a scaly-club membership card and invite the leopard to sit down for tea and a chat'), q('Báo có uống trà không?', 'Do leopards take tea?')]
            ],
            q('Con non bám trên đuôi mẹ trong nhiều tuần đầu đời.', 'The young ride on the mother’s tail for their first weeks.'),
            { svg: figC1, alt: q('Tê tê mẹ và tê tê con.', 'A mother pangolin and her young.') }) },
          { type: 'chain', title: q('Mối nguy kiểu mới', 'A new kind of danger'), items: [
              { svg: figHand, alt: q('Bàn tay nâng con tê tê cuộn tròn.', 'A hand lifting a curled pangolin.'), text: q('Con người **không cần cắn**. Con vật **nằm im** thì cứ thế mà **nhặt**.', 'Humans **need not bite**. An animal that **lies still** can simply be **picked up**.') },
              { svg: figSlow, alt: q('Một tê tê mẹ và một con non.', 'One mother pangolin and one young.'), text: q('Mỗi lần thường chỉ sinh **một con**. Mất nhiều hơn sinh thì **đàn nhỏ dần**.', 'It usually has **one young** at a time. When losses pass births, the **population shrinks**.') },
              { svg: figTrade, alt: q('Thùng hàng và dấu gạch chéo đỏ.', 'A crate and a red cross.'), text: q('Tê tê được coi là **thú bị buôn lậu nhiều nhất** thế giới, vì **vảy và thịt**.', 'Pangolins are thought to be the world’s **most trafficked mammal**, for **scales and meat**.') }
          ] },
          { type: 'check', question: mc('b12pn-c2', 'explain',
            q('Mỗi năm người ta bẫy chuột đồng nhiều gấp bội tê tê, mà chuột chẳng hết. Vì sao?', 'Every year far more field rats are trapped than pangolins, yet the rats never run out. Why?'),
            [
              [q('Chuột có vảy cứng hơn', 'Rats have harder scales'), q('Con có thấy vảy trên chuột không?', 'Have you seen scales on a rat?')],
              [q('Bẫy chuột toàn đồ hỏng', 'Rat traps are all broken'), q('Vậy số chuột bị bẫy từ đâu ra?', 'Then how were so many caught?')],
              [q('Chuột sinh sản nhanh hơn nhiều', 'Rats breed much faster'), q('Mất đi bao nhiêu, vài tháng sau đã bù lại.', 'What is lost is made up in a few months.'), true],
              [q('Chuột họp cả làng, bầu ra trưởng thôn giỏi lập kế hoạch và phát lịch trốn bẫy cho từng nhà', 'The rats hold a village meeting, elect a clever planner as mayor and hand every home a timetable for dodging traps'), q('Chuột có biết bầu cử không?', 'Do rats hold elections?')]
            ],
            q('Loài lớn chậm, đẻ ít như voi, tê giác, rùa biển cũng dễ cạn kiệt như vậy.', 'Slow growers with few young, such as elephants, rhinos and sea turtles, run out just as easily.'),
            { svg: figC2, alt: q('Con chuột và con tê tê.', 'A rat and a pangolin.') }) },
          { type: 'chain', title: q('Nhìn rộng ra', 'A wider look'), items: [
              { svg: figAlike, alt: q('Tê tê ở trên, tatu ở dưới.', 'A pangolin above and an armadillo below.'), text: q('**Tatu** châu Mỹ cũng có giáp, cũng ăn côn trùng, mà **họ hàng rất xa**. Cùng lối sống nên **giống nhau dần**.', 'American **armadillos** wear armour and eat insects too, yet are **distant kin**. A like way of life made them **grow alike**.') },
              { svg: figNail, alt: q('Móng tay bằng với chiếc vảy.', 'A fingernail equals a scale.'), text: q('Vảy tê tê **cùng chất với móng tay**. **Chưa có bằng chứng** nào cho thấy nó chữa được bệnh.', 'Scales are the **same stuff as nails**. There is **no evidence** that they cure anything.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta kể như có một loài. Thật ra có tám loài tê tê ở châu Á và châu Phi, mỗi loài gặp khó khăn hơi khác nhau.', 'We speak of one species. In truth there are eight in Asia and Africa, each facing slightly different trouble.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cách tự vệ này sinh ra để chống lại ai, và bây giờ kẻ thù là ai?', 'Ask: whom did this defence evolve against, and who is the enemy now?') },
        keyPoints: [
          { svg: figRoll, alt: q('Cuộn tròn chống được thú dữ.', 'Rolling up foils big cats.'), text: q('Vảy keratin cứng ở ngoài.', 'Hard keratin scales outside.') },
          { svg: figHand, alt: q('Trước con người, nó lại dễ bị bắt.', 'Against humans it is easily caught.'), text: q('Nằm im thì dễ nhặt.', 'Lying still, it is easy to lift.') },
          { svg: figNail, alt: q('Vảy là keratin, không phải thuốc.', 'Scales are keratin, not medicine.'), text: q('Đừng mua, thấy bán thì báo.', 'Do not buy; report sales.') }
        ],
        links: [
          { lesson: 'b12-conservation', note: q('Con đã biết vì sao phải giữ đa dạng sinh học và các cách bảo tồn. Tê tê là một ca cụ thể, có cả ở rừng Việt Nam.', 'You know why biodiversity matters and how it is protected. The pangolin is a real case, found in the forests of Viet Nam too.') }
        ]
      },
      practice: {
        questions: [
          mc('b12pn-p1', 'find-error',
            q('Bạn nói: “Vảy tê tê bán đắt vậy thì chắc chắn là thuốc hay.” Nhầm ở đâu?', 'A friend says, “Pangolin scales cost so much that they must be good medicine.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Kim cương đắt, có chữa bệnh không?', 'Diamonds are dear; do they heal?')],
              [q('Vảy tê tê rất rẻ', 'Scales are very cheap'), q('Sao người ta liều đi bắt?', 'Then why do people risk it?')],
              [q('Phải mua hàng thật mới hay', 'Real ones do work'), q('Hàng thật làm từ chất gì?', 'What are real ones made of?')],
              [q('Giá cao là do hiếm và do lời đồn; muốn biết có chữa bệnh không thì phải thử nghiệm so sánh trên người bệnh', 'A high price comes from rarity and rumour; to know whether it heals, you need trials that compare groups of patients'), q('Tới nay chưa có bằng chứng như vậy cho vảy tê tê.', 'So far there is no such evidence for pangolin scales.'), true]
            ],
            q('Mua nó còn phạm luật, và người bệnh thì chậm được chữa đúng cách.', 'Buying it is also illegal, and the sick person loses time for real treatment.'),
            { svg: figP1, alt: q('Chiếc vảy và tờ tiền.', 'A scale and a banknote.') }),
          mc('b12pn-p2', 'what-if',
            q('Giả sử tê tê biến mất khỏi một khu rừng. Chuyện gì dễ xảy ra với các ổ mối, ổ kiến ở đó?', 'Suppose pangolins vanish from a forest. What is likely to happen to its termite and ant nests?'),
            [
              [q('Mối, kiến chết theo', 'They die out too'), q('Bớt kẻ ăn thịt thì ai được lợi?', 'Who gains when a hunter is gone?')],
              [q('Chẳng có gì thay đổi', 'Nothing changes'), q('Mỗi con tê tê ăn bao nhiêu kiến một ngày?', 'How many ants does one eat in a day?')],
              [q('Chúng có thể tăng nhiều', 'They may grow in number'), q('Mất một loài ăn chúng, ít nhất là trong một thời gian.', 'One of their hunters is gone, at least for a time.'), true],
              [q('Mối xây lâu đài mười tầng có thang máy, mở khách sạn đón du khách từ khu rừng bên cạnh', 'The termites build a ten-floor castle with a lift and open it as a hotel for guests from the next forest'), q('Mối có lắp thang máy không?', 'Do termites fit lifts?')]
            ],
            q('Tê tê đào hang tìm mồi còn làm tơi đất, và loài khác vào ở nhờ hang cũ.', 'Their digging also loosens soil, and other animals move into old burrows.'),
            { svg: figP2, alt: q('Gò mối và đàn kiến.', 'A termite mound and ants.') }),
          mc('b12pn-p3', 'explain',
            q('Có người đề nghị mở trại nuôi tê tê để khỏi săn trong rừng. Nhiều nhà bảo tồn không đồng ý. Vì sao?', 'Some suggest farming pangolins so that no one hunts them. Many conservationists disagree. Why?'),
            [
              [q('Tê tê quá dễ nuôi', 'They are too easy to keep'), q('Dễ thì đã có trại từ lâu chưa?', 'Would farms not exist already?')],
              [q('Chúng kén ăn, dễ hoảng, đẻ ít nên nuôi hay chết; trại lại dễ thành chỗ trà trộn những con bắt từ rừng', 'They are fussy eaters, panic easily, breed slowly and often die; and farms make it easy to slip in ones caught in the wild'), q('Phải nhìn cả sinh học lẫn cách người ta buôn bán.', 'You have to look at both biology and trade.'), true],
              [q('Trại làm xấu cảnh rừng', 'Farms spoil the view'), q('Cảnh đẹp có phải lí do chính không?', 'Is scenery the main reason?')],
              [q('Tê tê thích ở thành phố', 'They like city life'), q('Trong phố có mối đủ ăn không?', 'Are there enough termites in town?')]
            ],
            q('Trung tâm cứu hộ nuôi tạm để chữa trị, rồi thả về rừng. Việc đó khác với nuôi để bán.', 'Rescue centres keep them for treatment and then release them. That differs from farming for sale.'),
            { svg: figP3, alt: q('Tê tê sau song sắt.', 'A pangolin behind bars.') }),
          {
            id: 'b12pn-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một khu rừng có 800 con tê tê. Trong năm có thêm 10% con non và 120 con bị bắt trộm. Bỏ qua các nguyên nhân khác, cuối năm còn bao nhiêu con?', 'A forest has 800 pangolins. In a year 10% more are born and 120 are poached. Ignoring other causes, how many are left at the end of the year?'),
            figure: { svg: figP4, alt: q('Hai con tê tê trong rừng.', 'Two pangolins in a forest.') },
            answer: 760, tolerance: 0, unit: q('con', 'animals'),
            commonErrors: [
              { value: 680, feedback: q('Con quên số mới sinh.', 'You left out the births.') },
              { value: 1000, feedback: q('Bị bắt thì cộng hay trừ?', 'Are poached ones added or taken away?') }
            ],
            wrongFeedback: q('Trước hết có bao nhiêu con non?', 'First, how many young are born?'),
            hint: q('Cộng số sinh, trừ số mất.', 'Add births, take away losses.'),
            explain: q('Mỗi năm hụt vài chục con thì vài chục năm là hết. Bớt bắt trộm là đàn tăng lại.', 'Lose a few dozen a year and in some decades none remain. Stop the poaching and it grows again.')
          },
          {
            id: 'b12pn-p5', type: 'order', kind: 'predict',
            prompt: q('Tê tê tự vệ trước báo: xếp thứ tự.', 'A pangolin defends itself from a leopard: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đánh hơi thấy báo tới gần', 'It smells a leopard nearby') },
              { text: q('Giấu đầu vào bụng', 'It tucks its head to its belly') },
              { text: q('Quấn đuôi có vảy ra ngoài', 'It wraps its scaly tail outside') },
              { text: q('Yên ắng rồi mới mở ra', 'All quiet, it unrolls') }
            ],
            wrongFeedback: q('Phần nào mềm nhất nên phải giấu trước?', 'Which soft part must be hidden first?'),
            hint: q('Ngửi, giấu đầu, quấn đuôi, mở.', 'Smell, tuck, wrap, unroll.'),
            explain: q('Mắt tê tê kém, chúng dựa nhiều vào mũi.', 'Its eyesight is poor, so it relies on its nose.')
          },
          mc('b12pn-p6', 'compute',
            q('Một con tê tê có thân dài 50 cm, chiếc lưỡi dài 40 cm. Lưỡi bằng bao nhiêu phần trăm chiều dài thân?', 'A pangolin has a body 50 cm long and a tongue 40 cm long. What percentage of the body length is the tongue?'),
            [
              [q('80%', '80%'), q('Lưỡi chia cho thân.', 'Tongue divided by body.'), true],
              [q('125%', '125%'), q('Con lấy thân chia cho lưỡi.', 'You divided body by tongue.')],
              [q('20%', '20%'), q('Đó là phần ngắn hơn bao nhiêu.', 'That is how much shorter it is.')],
              [q('90%', '90%'), q('Con cộng hai chiều dài.', 'You added the two lengths.')]
            ],
            q('Lưỡi dài, dính, thò sâu vào ổ mối. Tê tê không có răng.', 'Long and sticky, it reaches deep into nests. Pangolins have no teeth.'),
            { svg: figP6, alt: q('Thanh nâu dài và thanh hồng ngắn hơn.', 'A long brown bar and a shorter pink one.') })
        ]
      },
      apply: {
        intro: q('Cái lồng bên đường, chiếc két sắt, và lời mách của hàng xóm.', 'A roadside cage, a steel safe and a neighbour’s tip.'),
        questions: [
          mc('b12pn-a1', 'real-world',
            q('Trên đường về quê, con thấy quán bên đường nhốt một con tê tê còn sống, đang rao bán. Nên làm gì?', 'On the way to the countryside you see a roadside place with a live pangolin in a cage, for sale. What should you do?'),
            [
              [q('Nhớ địa điểm, nói ngay với người lớn để gọi kiểm lâm hoặc công an', 'Note the place and tell an adult at once so they can call rangers or the police'), q('Người có trách nhiệm tới tịch thu và đưa nó đi cứu hộ.', 'The authorities can seize it and take it to a rescue centre.'), true],
              [q('Mua nó rồi thả vào rừng', 'Buy it and set it free'), q('Bán được rồi thì họ có bắt tiếp không?', 'Once it sells, will they catch more?')],
              [q('Lén mở lồng lúc vắng', 'Sneak the cage open'), q('Chủ quán bắt gặp thì con có an toàn không?', 'Would you be safe if caught?')],
              [q('Xin ông chủ cho tê tê đi học võ để lần sau nó tự đánh lại, rồi quay phim làm phim hành động', 'Ask the owner to send it to martial-arts class so that it can fight back next time, and film it as an action movie'), q('Tê tê có tập võ được không?', 'Can a pangolin learn karate?')]
            ],
            q('Đừng tự cãi nhau với người bán. An toàn của con là trước hết.', 'Do not argue with the seller yourself. Your safety comes first.'),
            { svg: figA1, alt: q('Tê tê cuộn tròn trong lồng.', 'A curled pangolin in a cage.') }),
          mc('b12pn-a2', 'connect',
            q('Cái két sắt không ai cạy nổi. Kẻ trộm bèn khiêng luôn cả két đi. Giống điều gì trong bài?', 'A steel safe that no one can force. So the thieves carry the whole safe away. What in the lesson is this like?'),
            [
              [q('Tê tê với tatu giống nhau', 'Pangolins resembling armadillos'), q('Có hai cái két trông giống nhau không?', 'Are there two safes that look alike?')],
              [q('Lưỡi dài thò vào ổ mối', 'A long tongue in a nest'), q('Kẻ trộm có thò tay vào trong không?', 'Did the thieves reach inside?')],
              [q('Rừng thiếu tê tê thì nhiều mối', 'More termites without pangolins'), q('Có con số nào tăng lên không?', 'Did any number go up?')],
              [q('Cách tự vệ hợp với mối nguy cũ lại vô dụng, thậm chí tiện cho một mối nguy kiểu khác hẳn', 'A defence that fits old dangers is useless, even handy, for a danger of quite another kind'), q('Càng gọn càng dễ khiêng.', 'The neater the package, the easier to carry.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: người ta bắt vít cái két xuống sàn ngay được, còn một loài phải mất rất nhiều thế hệ mới đổi khác.', 'The picture breaks at one point: a safe can be bolted down today, while a species takes very many generations to change.'),
            { svg: figA2, alt: q('Két sắt và mũi tên đỏ.', 'A steel safe and a red arrow.') }),
          {
            id: 'b12pn-a3', type: 'open', kind: 'explain',
            prompt: q('Bác hàng xóm có con mới sinh, bác gái ít sữa. Bác định vay tiền mua vảy tê tê theo lời mách. Con nghe được. Con nói gì?', 'The neighbours have a new baby and the mother has little milk. The father plans to borrow money for pangolin scales, as someone advised. You overhear. What do you say?'),
            figure: { svg: figA3, alt: q('Tờ giấy ghi chép và chiếc vảy.', 'A written note and a scale.') },
            points: [
              q('Vảy cùng chất với móng tay, chưa có bằng chứng gọi sữa.', 'Scales are like nails; no evidence they bring milk.'),
              q('Mua bán tê tê là phạm luật.', 'Buying or selling pangolins is against the law.'),
              q('Nên hỏi bác sĩ, nữ hộ sinh sớm vì em bé cần bú đủ.', 'Ask a doctor or midwife soon; the baby must feed well.')
            ],
            model: q('Con thưa: “Bác ơi, con mới học, vảy tê tê giống móng tay mình thôi. Mua là phạm luật nữa. Mẹ con nói ở trạm y tế có cô hộ sinh chỉ cách cho bú, bác chở bác gái ra hỏi thử nha. Em bé bú ít thì phải khám sớm đó bác.”', 'I say, “I have just learnt that pangolin scales are the same stuff as our nails. Buying them is illegal too. Mum says the midwife at the health station can help with feeding. Could you both go and ask? A baby who feeds little should be seen soon.”'),
            explain: q('Em bé bú kém, ngủ li bì, ít tã ướt thì đi khám ngay trong ngày.', 'A baby who feeds poorly, is very sleepy or has few wet nappies needs a doctor the same day.')
          }
        ],
        mission: q('Kể cho một người trong nhà nghe: vảy tê tê cùng chất với móng tay. Hỏi xem trước đó họ nghĩ gì.', 'Tell one person at home that pangolin scales are the same stuff as fingernails. Ask what they had thought before.')
      },
      review: {
        cards: [
          { id: 'b12pn-r1', front: q('Vảy tê tê làm từ gì?', 'What are pangolin scales made of?'), back: q('Keratin, như móng tay.', 'Keratin, like nails.') },
          { id: 'b12pn-r2', front: q('Vì sao cuộn tròn không cứu được nó khỏi người?', 'Why does rolling up not save it from people?'), back: q('Nằm im thì dễ bị nhặt đi.', 'Lying still, it is easily picked up.') },
          { id: 'b12pn-r3', front: q('Vì sao đàn tê tê khó phục hồi?', 'Why do pangolins recover slowly?'), back: q('Mỗi lần thường chỉ sinh một con.', 'They usually have one young at a time.') },
          { id: 'b12pn-r4', front: q('Tatu và tê tê có phải họ hàng gần?', 'Are armadillos close kin of pangolins?'), back: q('Không, giống nhau do cùng lối sống.', 'No, a like way of life made them alike.') },
          { id: 'b12pn-r5', front: q('Thấy bán thú rừng thì làm gì?', 'What if you see wildlife for sale?'), back: q('Báo người lớn để gọi kiểm lâm, công an.', 'Tell an adult to call rangers or police.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
