/* Lesson: c10-match — Que diêm an toàn: chất oxi hoá ở đầu que, phosphorus đỏ ở vỏ hộp (Hoá học 10, oxi hoá – khử, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-match/box-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#94a3b8', WD = '#fde68a', DK = '#7c2d12', OR = '#f97316';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function stick(x, y, c) { return rect(x, y - 4, 62, 8, WD, 1) + '<ellipse cx="' + (x + 68) + '" cy="' + y + '" rx="10" ry="7" fill="' + (c || RD) + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function box(x, y) { return rect(x, y, 84, 44, '#93c5fd', 3) + rect(x, y + 28, 84, 16, DK, 1); }
  function flame(x, y) { return '<path d="M' + x + ',' + (y - 24) + ' Q' + (x + 18) + ',' + (y - 2) + ' ' + (x + 10) + ',' + (y + 12) + ' Q' + x + ',' + (y + 20) + ' ' + (x - 10) + ',' + (y + 12) + ' Q' + (x - 18) + ',' + (y - 2) + ' ' + x + ',' + (y - 24) + ' Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(stick(62, 34) + box(62, 62) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figHead = centred(stick(62, 64), 99);
  var figStrip = centred(box(62, 42), 96);
  var figApart = centred(stick(62, 30) + path('M60,58 H150', GN, 5) + rect(66, 78, 78, 18, DK, 1), 95);

  /* learning part 2 */
  var figRub = centred(rect(58, 82, 92, 20, DK, 1) + '<ellipse cx="104" cy="70" rx="11" ry="8" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>' + path('M104,60 L80,26', '#ca8a04', 7) + path('M122,62 H150 M141,54 L151,62 L141,70', BL, 4), 95);
  var figFlash = centred(path('M104,20 V36 M104,92 V108 M60,64 H76 M132,64 H148 M73,33 L84,44 M124,84 L135,95 M135,33 L124,44 M84,84 L73,95', OR, 6) + ball(104, 64, 14, RD), 96);
  var figWood = centred(rect(60, 72, 66, 8, WD, 1) + flame(136, 66), 96);

  /* learning part 3 */
  var figOld = centred('<path d="M88,22 H120 V46 L140,88 Q144,104 128,104 H80 Q64,104 68,88 L88,46 Z" fill="#fef9c3" stroke="' + INK + '" stroke-width="4"/>' + ball(94, 78, 6, INK) + ball(114, 78, 6, INK) + path('M92,94 H116', INK, 4), 96);
  var figBan = centred('<circle cx="104" cy="64" r="38" fill="#ffffff" stroke="' + RD + '" stroke-width="9"/>' + path('M78,90 L130,38', RD, 9), 96);

  /* questions */
  var figC1 = card(stick(62, 34) + rect(60, 62, 90, 40, '#cbd5e1', 1) + path('M60,82 H150 M88,62 V82 M118,82 V102', INK, 2.5) + sep(172) + ques(286, 84), 126);
  var figC2 = card('<path d="M66,46 H142 L134,104 H74 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="4"/>' + path('M104,18 V68', '#ca8a04', 7) + '<ellipse cx="104" cy="76" rx="8" ry="10" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP1 = card(path('M60,88 L84,64 L104,76 L144,36 M126,34 L146,34 L146,54', BL, 7) + sep(172) + ques(286, 84), 126);
  var figP2 = card('<path d="M70,24 H138 V92 Q138,104 126,104 H82 Q70,104 70,92 Z" fill="#e0e7ff" stroke="' + INK + '" stroke-width="4"/>' + rect(84, 14, 40, 14, GY, 3) + big(104, 76, 'N₂', INK, 30) + sep(172) + ques(286, 84), 126);
  var figP3 = card(path('M104,20 V84', '#ca8a04', 8) + '<ellipse cx="104" cy="92" rx="8" ry="11" fill="' + RD + '" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);
  var figP4 = card(stick(62, 38) + stick(62, 64) + stick(62, 90) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(58, 72, 64, 8, WD, 1) + flame(134, 66) + path('M58,96 V106 M122,96 V106 M58,101 H122', INK, 3) + sep(172) + ques(286, 84), 126);
  var figA1 = card(ball(80, 50, 16, '#fed7aa') + path('M56,106 Q58,74 80,74 Q102,74 104,106', INK, 5) + rect(116, 74, 36, 24, '#93c5fd', 2) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(62, 24, 84, 78, GY, 5) + ball(88, 62, 9, '#ffffff') + ball(120, 62, 9, '#ffffff') + path('M88,60 V68 M120,60 V68', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA3 = card(box(62, 56) + stick(62, 34) + sep(172) + ques(286, 84), 126);
  var figSummary = centred(stick(62, 30) + path('M60,58 H150', GN, 5) + rect(66, 78, 78, 18, DK, 1), 95);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-match',
    version: 1,
    minutes: 45,
    summary: q('Diêm an toàn để chất oxi hoá ở đầu que và phosphorus đỏ ở vỏ hộp. Quẹt lên thì hai chất gặp nhau, bùng cháy rồi mồi cho que gỗ.', 'Safety matches keep the oxidiser in the head and red phosphorus on the box. Striking brings them together; the flare lights the wood.'),
    terms: [q('chất oxi hoá', 'oxidiser'), q('chất khử', 'reducer'), q('phosphorus đỏ', 'red phosphorus'), q('năng lượng hoạt hoá', 'activation energy')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thế giới muôn màu', verified: '2026-12-27', title: q('Vì sao que diêm cháy được?', 'Why does a match burn? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=akEECPEXdys' },
      { kind: 'video', lang: 'en', source: 'Reactions', verified: '2026-12-27', title: q('Que diêm hoạt động thế nào? (tiếng Anh)', 'How do matches work?'), url: 'https://www.youtube.com/watch?v=y2ErAPODA6U' }
    ],
    steps: {
      hook: {
        scenario: q('Bà bỏ hộp diêm vào túi, đi chợ cả buổi, các que cọ vào nhau mà không sao. Về nhà, bà quẹt một cái vào cạnh hộp, lửa bùng lên.', 'Grandma carries a matchbox in her bag all morning. The sticks rub together and nothing happens. Back home, one stroke on the side of the box and there is fire.'),
        prompt: q('Vì sao cọ vào nhau thì không, cọ vào hộp thì cháy?', 'Why no fire from each other, but fire from the box?'),
        figure: { svg: figHook, alt: q('Que diêm và hộp diêm.', 'A match and its box.') },
        options: [
          { text: q('Trong túi thiếu không khí', 'There is no air in the bag') },
          { text: q('Bà quẹt mạnh hơn', 'Grandma strikes harder') },
          { text: q('Trên hộp có thêm một chất', 'The box holds another substance') }
        ],
        answer: 2,
        reveal: q('Đầu que có chất oxi hoá, còn phosphorus đỏ thì nằm ở dải nâu trên hộp. Các que cọ nhau thì thiếu phosphorus. Quẹt vào hộp, một chút phosphorus bị cọ nóng và gặp chất oxi hoá. Nó bén lửa, làm cả đầu que bùng cháy.', 'The head holds the oxidiser; red phosphorus sits in the brown strip on the box. Sticks rubbing together have no phosphorus. On the box, a trace of phosphorus gets hot, meets the oxidiser and catches, and the whole head flares.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-match/box-lab',
        tasks: [
          { id: 'c10qd-t1', auto: true, text: q('Mở Chất này nằm ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where is it kept. Get 4 cases right on the first guess.') },
          { id: 'c10qd-t2', auto: true, text: q('Mở Có nên không. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Should you. Get 4 cases right on the first guess.') },
          { id: 'c10qd-t3', auto: false, text: q('Nhờ người lớn đưa con xem vỏ một hộp diêm. Dải để quẹt màu gì, sờ nhám hay trơn? Kể rồi đánh dấu. Đừng tự quẹt.', 'Ask an adult to show you a matchbox. What colour is the striking strip, and is it rough or smooth? Tell someone, then tick. Do not strike one yourself.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hai chất, hai chỗ', 'Two substances, two places'), items: [
              { svg: figHead, alt: q('Que diêm với đầu đỏ.', 'A match with a red head.'), text: q('**Đầu que** có **chất oxi hoá** (muối chlorate) và vài chất cháy được.', 'The **head** holds an **oxidiser** (a chlorate salt) and a few fuels.') },
              { svg: figStrip, alt: q('Hộp diêm có dải nâu.', 'A matchbox with a brown strip.'), text: q('**Phosphorus đỏ** nằm ở **dải nâu** trên vỏ hộp, trộn với **bột nhám**.', '**Red phosphorus** is in the **brown strip** on the box, mixed with **grit**.') },
              { svg: figApart, alt: q('Que diêm và dải nâu tách nhau.', 'A match kept apart from the strip.'), text: q('Hai thứ **để riêng** thì **khó tự cháy**. Vì vậy gọi là **diêm an toàn**.', 'Kept **apart**, they **hardly ever light by accident**. Hence the name **safety match**.') }
          ] },
          { type: 'check', question: mc('c10qd-c1', 'predict',
            q('Người lớn lấy một que diêm an toàn quẹt vào bức tường xi măng nhám, không quẹt vào hộp. Chuyện gì thường xảy ra?', 'An adult strikes a safety match on a rough cement wall, not on the box. What usually happens?'),
            [
              [q('Cháy còn mạnh hơn', 'It burns even harder'), q('Trên tường có phosphorus đỏ không?', 'Is there red phosphorus on the wall?')],
              [q('Không cháy', 'It does not light'), q('Có cọ xát, nhưng thiếu chất nằm trên vỏ hộp.', 'There is rubbing, but the substance on the box is missing.'), true],
              [q('Tường bốc cháy', 'The wall catches fire'), q('Xi măng có cháy được không?', 'Can cement burn?')],
              [q('Que diêm vẽ ra một bức tranh rồng phun lửa, con rồng nhảy xuống thổi tắt hết đèn trong xóm', 'The match draws a fire-breathing dragon that jumps down and blows out every lamp in the street'), q('Tranh trên tường có nhảy xuống được không?', 'Can a wall picture jump down?')]
            ],
            q('Vì vậy nó tên là diêm an toàn. Có loại diêm khác quẹt đâu cũng cháy, dễ gây tai nạn hơn.', 'That is why it is called a safety match. Another kind lights on any rough surface and causes more accidents.'),
            { svg: figC1, alt: q('Que diêm và bức tường gạch.', 'A match and a brick wall.') }) },
          { type: 'chain', title: q('Trong chớp mắt', 'In the blink of an eye'), items: [
              { svg: figRub, alt: q('Đầu que cọ vào dải nâu.', 'The head rubbing the strip.'), text: q('**Cọ xát** sinh nhiệt. Một ít **phosphorus đỏ** biến thành dạng **dễ cháy hơn**.', '**Rubbing** makes heat. A little **red phosphorus** turns into a form that **burns more easily**.') },
              { svg: figFlash, alt: q('Đầu que loé sáng.', 'The head flashing.'), text: q('Nó gặp **chất oxi hoá** ở đầu que và **bén lửa**. Đầu que **bùng cháy**.', 'It meets the **oxidiser** in the head and **catches**. The head **flares**.') },
              { svg: figWood, alt: q('Que gỗ đang cháy.', 'The wood burning.'), text: q('Nhiệt ấy mồi cho **que gỗ**. Từ đây, lửa dùng **oxygen của không khí**.', 'That heat lights the **wood**. From here on the flame uses **oxygen from the air**.') }
          ] },
          { type: 'check', question: mc('c10qd-c2', 'explain',
            q('Que diêm rơi vào nước, vớt lên phơi khô rồi quẹt vẫn khó cháy. Vì sao?', 'A match falls in water. You dry it out, yet it will hardly light. Why?'),
            [
              [q('Gỗ khô không cháy được', 'Dry wood cannot burn'), q('Củi khô hay củi ướt dễ cháy hơn?', 'Which burns better, dry or wet firewood?')],
              [q('Nước còn kẹt mãi trong que', 'Water stays trapped for ever'), q('Phơi khô rồi thì nước đi đâu?', 'Where did the water go when it dried?')],
              [q('Chất oxi hoá ở đầu que đã tan bớt vào nước', 'Some of the oxidiser in the head dissolved away'), q('Muối chlorate tan được trong nước.', 'The chlorate salt dissolves in water.'), true],
              [q('Que diêm học bơi mệt quá nên ngủ quên, phải đợi nó tỉnh dậy, ăn sáng xong rồi mới chịu cháy tiếp', 'It got so tired learning to swim that it fell asleep, and will burn again after waking up and having breakfast'), q('Que diêm có ngủ không?', 'Do matches sleep?')]
            ],
            q('Diêm cần cất chỗ khô ráo. Người đi rừng hay để diêm trong hộp kín nước.', 'Keep matches dry. Hikers carry them in a waterproof case.'),
            { svg: figC2, alt: q('Que diêm trong ly nước.', 'A match in a glass of water.') }) },
          { type: 'chain', title: q('Diêm ngày xưa', 'Matches long ago'), items: [
              { svg: figOld, alt: q('Lọ chất độc.', 'A bottle of poison.'), text: q('Hồi thế kỉ 19, đầu diêm dùng **phosphorus trắng**. Công nhân hít hơi độc, bị **hỏng xương hàm**.', 'In the 19th century match heads used **white phosphorus**. Workers breathed its fumes and their **jawbones decayed**.') },
              { svg: figBan, alt: q('Biển cấm.', 'A ban sign.'), text: q('Đầu thế kỉ 20, **nhiều nước cấm** chất ấy. **Phosphorus đỏ** thay chỗ, an toàn hơn nhiều.', 'In the early 20th century **many countries banned** it. **Red phosphorus** took over and is much safer.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài gom đầu que thành một chất oxi hoá. Đầu que thật còn có keo, sulfur, phẩm màu và chất độn.', 'We treat the head as one oxidiser. A real head also has glue, sulfur, dye and fillers.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất nào cho oxygen, chất nào cháy, và cái gì mồi cho chúng?', 'Ask: what gives the oxygen, what burns, and what starts it off?') },
        keyPoints: [
          { svg: figApart, alt: q('Hai chất để riêng cho an toàn.', 'Two substances apart for safety.'), text: q('Đầu que và dải nâu.', 'The head and the brown strip.') },
          { svg: figRub, alt: q('Cọ xát chỉ mồi cho nóng.', 'Rubbing just gives the starting heat.'), text: q('Phản ứng mới sinh ra lửa.', 'The reaction makes the flame.') },
          { svg: figBan, alt: q('Phosphorus trắng đã bị cấm.', 'White phosphorus was banned.'), text: q('Nó làm hại công nhân.', 'It harmed the workers.') }
        ],
        links: [
          { lesson: 'c10-redox', note: q('Con đã biết chất oxi hoá nhận electron, chất khử nhường. Trong que diêm, chlorate nhận, phosphorus nhường.', 'You know an oxidiser takes electrons and a reducer gives them. In a match, chlorate takes and phosphorus gives.') }
        ]
      },
      practice: {
        questions: [
          mc('c10qd-p1', 'find-error',
            q('Bạn nói: “Quẹt mạnh thì lực tay biến thành ngọn lửa.” Nhầm ở đâu?', 'A friend says, “Strike hard and the force of your hand turns into the flame.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Chà mạnh hai viên gạch, có ngọn lửa không?', 'Rub two bricks hard: is there a flame?')],
              [q('Phải nói là tiếng quẹt biến thành lửa', 'It should say the sound turns into fire'), q('Bịt tai lại thì diêm có tắt không?', 'Would covering your ears put it out?')],
              [q('Phải nói là lửa ngủ sẵn trong hộp, quẹt là gõ cửa phòng, gọi nó thức dậy đi làm ca đêm', 'It should say fire sleeps in the box, and striking is knocking on its door to wake it for the night shift'), q('Mở hộp ra có thấy ngọn lửa nào không?', 'Is there a flame when you open the box?')],
              [q('Cọ xát chỉ mồi cho nóng; ngọn lửa là do phản ứng oxi hoá – khử', 'Rubbing just warms it to start; the flame comes from a redox reaction'), q('Năng lượng của lửa nằm sẵn trong các chất.', 'The energy was stored in the substances.'), true]
            ],
            q('Cái quẹt tay chỉ cho một chút năng lượng ban đầu, nhỏ hơn nhiều so với nhiệt ngọn lửa toả ra.', 'Your hand gives just a little starting energy, far less than the heat the flame gives out.'),
            { svg: figP1, alt: q('Mũi tên đi lên.', 'A rising arrow.') }),
          mc('c10qd-p2', 'what-if',
            q('Giả sử một máy quẹt que diêm trong bình chỉ có khí nitrogen. Sẽ thấy gì?', 'Suppose a machine strikes a match in a jar of pure nitrogen. What would you see?'),
            [
              [q('Hoàn toàn không có gì', 'Nothing at all'), q('Đầu que có mang theo chất oxi hoá không?', 'Does the head carry its own oxidiser?')],
              [q('Cháy lâu hơn ngoài không khí', 'It burns longer than in air'), q('Gỗ lấy oxygen từ đâu?', 'Where would the wood get oxygen?')],
              [q('Đầu que loé lên một chút rồi tắt, que gỗ không cháy', 'The head flashes briefly, then dies; the wood does not burn'), q('Đầu que tự mang oxygen, còn gỗ thì phải nhờ không khí.', 'The head brings its own oxygen; the wood depends on air.'), true],
              [q('Khí nitrogen thấy lạnh nên ôm lấy que diêm, cả hai cùng hát tới khi trời sáng thì bình nở hoa', 'The nitrogen feels cold and hugs the match, and they sing until the jar blossoms at dawn'), q('Khí có thấy lạnh không?', 'Does a gas feel cold?')]
            ],
            q('Tới lúc que gỗ cháy, ngọn lửa dùng oxygen của không khí, giống cây nến.', 'Once the wood burns, the flame uses oxygen from the air, like a candle.'),
            { svg: figP2, alt: q('Bình chứa khí nitrogen.', 'A jar of nitrogen.') }),
          mc('c10qd-p3', 'explain',
            q('Cầm que diêm đang cháy chúc đầu xuống thì lửa chạy lên tay rất nhanh. Vì sao?', 'Hold a burning match head-down and the flame races up to your fingers. Why?'),
            [
              [q('Lửa thích màu da', 'Fire likes skin colour'), q('Cầm bằng kẹp sắt thì lửa có chạy lên không?', 'Would it climb if held in tongs?')],
              [q('Khí nóng bay lên, sấy nóng phần gỗ phía trên', 'Hot gas rises and heats the wood above'), q('Gỗ nóng sẵn thì bắt lửa nhanh.', 'Wood that is already hot catches quickly.'), true],
              [q('Gỗ phía trên khô hơn', 'The wood above is drier'), q('Lật ngược que lại, phần nào khô hơn?', 'Turn it round: which part is drier now?')],
              [q('Trọng lực kéo lửa lên', 'Gravity pulls the flame up'), q('Trọng lực kéo theo hướng nào?', 'Which way does gravity pull?')]
            ],
            q('Vì vậy phải cầm que nằm ngang hoặc hơi hếch đầu lên, và bỏ xuống trước khi thấy nóng tay.', 'So hold it level or tilted slightly up, and let go before your fingers feel hot.'),
            { svg: figP3, alt: q('Que diêm chúc đầu xuống.', 'A match held head-down.') }),
          {
            id: 'c10qd-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đầu các que trong một hộp có 2,45 g KClO₃. Phản ứng: 2KClO₃ → 2KCl + 3O₂. Lấy K = 39, Cl = 35,5, O = 16. Tối đa có bao nhiêu gam oxygen?', 'The heads in one box hold 2.45 g of KClO₃. Reaction: 2KClO₃ → 2KCl + 3O₂. Take K = 39, Cl = 35.5, O = 16. At most how many grams of oxygen?'),
            figure: { svg: figP4, alt: q('Ba que diêm.', 'Three matches.') },
            answer: 0.96, tolerance: 0, unit: q('g', 'g'),
            commonErrors: [
              { value: 0.64, feedback: q('Hai mol muối cho mấy mol oxygen?', 'Two moles of salt give how many moles of oxygen?') },
              { value: 0.48, feedback: q('Phân tử oxygen có hai nguyên tử.', 'An oxygen molecule has two atoms.') }
            ],
            wrongFeedback: q('Tính số mol KClO₃ trước.', 'Find the moles of KClO₃ first.'),
            hint: q('Dùng tỉ lệ trong phương trình, rồi nhân với khối lượng mol của O₂.', 'Use the ratio in the equation, then multiply by the molar mass of O₂.'),
            explain: q('Ít thôi, nhưng nó ở sát chất cháy nên phản ứng rất nhanh.', 'Not much, but it sits right next to the fuel, so the reaction is very fast.')
          },
          {
            id: 'c10qd-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc quẹt tới lúc que gỗ cháy: xếp thứ tự.', 'From the strike to burning wood: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Đầu que cọ vào dải nâu, nóng lên', 'The head rubs the brown strip and warms') },
              { text: q('Chút phosphorus bén lửa', 'A little phosphorus catches') },
              { text: q('Cả đầu que bùng sáng', 'The whole head flares') },
              { text: q('Lửa lan sang que gỗ', 'The flame spreads to the wood') }
            ],
            wrongFeedback: q('Bàn tay làm việc trước.', 'The hand acts first.'),
            hint: q('Cọ, bén, bùng, lan.', 'Rub, catch, flare, spread.'),
            explain: q('Mỗi bước đủ nóng để mồi cho bước sau, vốn khó cháy hơn.', 'Each step gets hot enough to start the next, which is harder to light.')
          },
          mc('c10qd-p6', 'compute',
            q('Que diêm có phần gỗ dài 45 mm. Lửa ăn vào gỗ 1,5 mm mỗi giây. Người lớn muốn thổi tắt khi còn 9 mm. Có bao nhiêu giây?', 'The wooden part of a match is 45 mm long. The flame eats 1.5 mm each second. An adult wants to blow it out with 9 mm left. How many seconds are there?'),
            [
              [q('24 giây', '24 s'), q('Trừ phần chừa lại trước khi chia.', 'Take off the part to be left, then divide.'), true],
              [q('30 giây', '30 s'), q('Lúc ấy lửa đã tới ngón tay chưa?', 'Has the flame reached the fingers by then?')],
              [q('6 giây', '6 s'), q('Đó là thời gian của đoạn chừa lại.', 'That is the time for the part left over.')],
              [q('54 giây', '54 s'), q('Con nhân thay vì chia mất rồi.', 'You multiplied where you should divide.')]
            ],
            q('Số trong bài là số ví dụ. Que thật cháy nhanh chậm tuỳ cách cầm.', 'The figures are examples. A real match burns faster or slower depending on how it is held.'),
            { svg: figP6, alt: q('Que diêm đang cháy.', 'A burning match.') })
        ]
      },
      apply: {
        intro: q('Hộp diêm dưới ghế, két sắt hai chìa, và một lời rủ rê nguy hiểm.', 'A matchbox under a chair, a safe with two keys, and a dangerous dare.'),
        questions: [
          mc('c10qd-a1', 'real-world',
            q('Em bốn tuổi nhặt được hộp diêm dưới ghế, đang mở ra xem. Con làm gì?', 'A four-year-old has found a matchbox under a chair and is opening it. What do you do?'),
            [
              [q('Nhẹ nhàng lấy lại, đưa người lớn cất lên cao', 'Gently take it and give it to an adult to put up high'), q('La hét có khi làm em giật mình hoặc bỏ chạy.', 'Shouting may startle the child or make them run.'), true],
              [q('Dạy em quẹt cho đúng cách', 'Teach them to strike it properly'), q('Em bốn tuổi có xử lí được ngọn lửa không?', 'Can a four-year-old handle a flame?')],
              [q('Đổi cho em cái bật lửa', 'Swap it for a lighter'), q('Cái đó có an toàn hơn không?', 'Is that any safer?')],
              [q('Để em chơi, vì trong hộp toàn là que gỗ, xếp hình ngôi nhà đẹp hơn cả bộ đồ chơi mua ở siêu thị', 'Let them play, as it is all wooden sticks and builds nicer houses than any set from the supermarket'), q('Trong lúc xếp, em lỡ quẹt thì sao?', 'What if one gets struck while building?')]
            ],
            q('Áo bắt lửa thì dừng lại, nằm xuống, lăn. Cháy lớn thì ra ngoài rồi gọi 114.', 'If clothes catch fire: stop, drop, roll. If the fire is big, get out, then call 114.'),
            { svg: figA1, alt: q('Em nhỏ và hộp diêm.', 'A small child and a matchbox.') }),
          mc('c10qd-a2', 'connect',
            q('Két sắt của ngân hàng cần hai chìa khoá, do hai người giữ ở hai nơi. Giống điều gì trong bài?', 'A bank safe needs two keys, held by two people in two places. What in the lesson is this like?'),
            [
              [q('Phosphorus trắng làm hại công nhân', 'White phosphorus harming workers'), q('Hai chiếc chìa có độc không?', 'Are the keys poisonous?')],
              [q('Que gỗ cháy nhờ không khí', 'The wood burning in air'), q('Két sắt có cần không khí không?', 'Does the safe need air?')],
              [q('Khí nóng bay lên trên', 'Hot gas rising'), q('Ở đây có gì bay lên không?', 'Is anything rising here?')],
              [q('Chia hai chất cần cho phản ứng ra hai chỗ', 'Splitting the two reactants between two places'), q('Thiếu một bên thì bên kia không làm được gì.', 'Neither side can start things alone.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: chìa khoá dùng lại được nhiều lần, còn que diêm cháy một lần là hết.', 'The picture breaks at one point: keys can be used again and again; a match burns just once.'),
            { svg: figA2, alt: q('Két sắt có hai ổ khoá.', 'A safe with two locks.') }),
          {
            id: 'c10qd-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn rủ con trốn ra sau nhà, đốt cả hộp diêm một lượt để quay clip. Con nói gì, làm gì?', 'A friend wants to sneak behind the house and burn a whole box of matches at once for a clip. What do you say and do?'),
            figure: { svg: figA3, alt: q('Hộp diêm và một que diêm.', 'A matchbox and a match.') },
            points: [
              q('Từ chối, và rủ bạn làm trò khác.', 'Refuse, and suggest something else.'),
              q('Giải thích: cả hộp cháy cùng lúc bùng lên rất nhanh, gây bỏng.', 'Explain: a whole box flares at once and burns people.'),
              q('Bạn vẫn làm thì đi xa ra và báo người lớn ngay.', 'If they go ahead, move away and tell an adult at once.')
            ],
            model: q('Con nói: “Không đâu, nguy hiểm lắm.” Đầu diêm tự mang chất oxi hoá, cả hộp cháy một lượt sẽ bùng lên mặt và tay trước khi kịp thả. Mình xem video quay chậm có sẵn đi, đẹp hơn nhiều. Nếu bạn vẫn đốt, con lùi ra xa và gọi người lớn liền.', 'I say, “No, that is really dangerous.” Match heads carry their own oxidiser, so a whole box would flare into our faces and hands before we could let go. Let us watch a slow-motion video, which looks better anyway. If they still do it, I back away and fetch an adult at once.'),
            explain: q('Lỡ bị bỏng: xả nước mát chừng hai mươi phút, không bôi kem đánh răng.', 'For a burn: cool running water for about twenty minutes, and no toothpaste.')
          }
        ],
        mission: q('Khi người lớn thắp nến hay nhang, xin đứng xa quay một đoạn phim chậm. Xem lại từng hình: đầu que loé sáng bao lâu trước khi que gỗ cháy? Đoán trước rồi hãy xem. Con không cầm diêm.', 'When an adult lights a candle or incense, film it in slow motion from a distance. Play it back frame by frame: how long does the head flash before the wood burns? Guess first. You do not hold the match.')
      },
      review: {
        cards: [
          { id: 'c10qd-r1', front: q('Chất oxi hoá của diêm nằm ở đâu?', 'Where is a match’s oxidiser?'), back: q('Ở đầu que.', 'In the head.') },
          { id: 'c10qd-r2', front: q('Phosphorus đỏ nằm ở đâu?', 'Where is the red phosphorus?'), back: q('Ở dải nâu trên vỏ hộp.', 'In the brown strip on the box.') },
          { id: 'c10qd-r3', front: q('Cọ xát để làm gì?', 'What is the rubbing for?'), back: q('Cho nhiệt để mồi phản ứng.', 'Heat to start the reaction.') },
          { id: 'c10qd-r4', front: q('Que gỗ cháy nhờ oxygen ở đâu?', 'Where does the wood get oxygen?'), back: q('Từ không khí.', 'From the air.') },
          { id: 'c10qd-r5', front: q('Vì sao bỏ phosphorus trắng?', 'Why was white phosphorus dropped?'), back: q('Nó độc và dễ tự cháy.', 'It is poisonous and catches fire by itself.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
