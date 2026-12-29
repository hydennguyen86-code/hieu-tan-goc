/* Lesson: b11-owl — Cú săn đêm: đĩa mặt, tai lệch, não so sánh, lông cánh êm, cổ xoay, và chuyện cú báo điềm (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-owl/night-lab'].model, D = M.draw;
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
  var BR = '#a16207';
  function owl(x, y, k) { return '<path d="M' + (x - 24 * k) + ',' + (y - 22 * k) + ' L' + (x - 18 * k) + ',' + (y - 38 * k) + ' L' + (x - 8 * k) + ',' + (y - 28 * k) + ' H' + (x + 8 * k) + ' L' + (x + 18 * k) + ',' + (y - 38 * k) + ' L' + (x + 24 * k) + ',' + (y - 22 * k) + ' Q' + (x + 32 * k) + ',' + (y + 14 * k) + ' ' + (x + 16 * k) + ',' + (y + 34 * k) + ' H' + (x - 16 * k) + ' Q' + (x - 32 * k) + ',' + (y + 14 * k) + ' ' + (x - 24 * k) + ',' + (y - 22 * k) + ' Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="4"/>' + ball(x - 11 * k, y - 12 * k, 8 * k, YL) + ball(x + 11 * k, y - 12 * k, 8 * k, YL) + ball(x - 11 * k, y - 12 * k, 2.5 * k, INK) + ball(x + 11 * k, y - 12 * k, 2.5 * k, INK) + '<path d="M' + (x - 4 * k) + ',' + (y - 2 * k) + ' H' + (x + 4 * k) + ' L' + x + ',' + (y + 7 * k) + ' Z" fill="' + OR + '"/>'; }
  function mouse(x, y) { return '<path d="M' + (x - 14) + ',' + y + ' Q' + (x - 4) + ',' + (y - 16) + ' ' + (x + 10) + ',' + (y - 6) + ' L' + (x + 16) + ',' + y + ' Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>' + path('M' + (x - 14) + ',' + y + ' Q' + (x - 22) + ',' + (y + 2) + ' ' + (x - 24) + ',' + (y - 6), INK, 3) + ball(x + 3, y - 12, 4, PK); }
  var figHook = q2(ball(72, 34, 12, YL) + owl(114, 64, 0.95));

  /* learning part 1 */
  var figDisc = mid('<circle cx="92" cy="62" r="32" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + ball(82, 56, 5, INK) + ball(102, 56, 5, INK) + '<path d="M88,66 H96 L92,76 Z" fill="' + OR + '"/>' + path('M134,44 Q126,62 134,80 M146,38 Q136,62 146,86', BL, 4));
  var figEars = mid('<circle cx="104" cy="62" r="34" fill="' + BR + '" stroke="' + INK + '" stroke-width="4"/>' + ball(80, 48, 7, RD) + ball(128, 76, 7, RD) + path('M56,48 H70 M138,76 H152', RD, 3));
  var figBrain = mid(mouse(78, 96) + path('M76,74 L88,40 M86,76 L122,48', BL, 4) + '<circle cx="118" cy="38" r="18" fill="' + PK + '" stroke="' + INK + '" stroke-width="4"/>' + path('M118,22 V54 M106,32 Q112,38 106,44 M130,32 Q124,38 130,44', INK, 3));

  /* learning part 2 */
  var figComb = mid('<path d="M58,86 Q80,40 152,34 Q140,76 58,86 Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="4"/>' + path('M66,66 L58,58 M76,54 L69,45 M88,46 L82,36 M102,40 L98,29 M118,36 L115,25 M134,34 L132,23', RD, 4));
  var figFringe = mid('<path d="M58,70 Q80,28 152,24 Q140,62 58,70 Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="4"/>' + path('M74,72 V88 M86,70 V88 M98,66 V86 M110,62 V82 M122,56 V76 M134,48 V68', GN, 4));
  var figSlow = mid('<path d="M104,72 Q80,30 56,40 Q66,64 104,82 Q142,64 152,40 Q128,30 104,72 Z" fill="' + BR + '" stroke="' + INK + '" stroke-width="4"/>' + ball(104, 72, 10, BR) + ball(100, 70, 2, YL) + ball(108, 70, 2, YL));

  /* learning part 3 */
  var figNeck = mid(owl(104, 68, 0.8) + path('M70,28 Q104,6 138,28 M126,28 L139,29 L138,16', RD, 4));
  var figFriend = mid(owl(76, 60, 0.75) + mouse(128, 74) + path('M112,96 H150', GN, 6));

  /* questions */
  var figC1 = q2(rect(56, 18, 94, 84, '#1e1b4b', 3) + ball(82, 46, 4, YL) + ball(94, 46, 4, YL) + path('M102,92 H142 M110,92 L116,84 M124,92 L130,84', OR, 4));
  var figC2 = q2('<path d="M60,72 Q82,50 112,72 Q82,94 60,72 Z M112,72 L128,60 V84 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="4"/>' + ball(76, 70, 3, INK) + path('M54,36 Q66,28 78,36 Q90,44 102,36 Q114,28 126,36 Q138,44 150,36', BL, 4));
  var figP1 = q2(owl(104, 66, 0.9));
  var figP2 = q2(owl(98, 66, 0.9) + rect(124, 38, 20, 16, WH, 3) + path('M129,46 H139', RD, 3));
  var figP3 = q2(rect(58, 52, 50, 48, OR, 1) + path('M54,52 L83,28 L112,52', INK, 5) + rect(74, 64, 18, 18, YL, 1) + owl(136, 50, 0.42) + path('M118,68 H152', '#78350f', 5));
  var figP4 = q2(ball(78, 48, 7, RD) + ball(130, 76, 7, RD) + path('M86,48 H122 M122,42 V54 M86,42 V54', DG, 3));
  var figP5 = ABC;
  var figP6 = q2(owl(80, 62, 0.75) + mouse(132, 54) + mouse(132, 86));
  var figA1 = q2(path('M66,18 V102', '#78350f', 14) + owl(114, 82, 0.5) + path('M80,102 H150', GN, 5));
  var figA2 = q2(rect(58, 22, 92, 80, '#dcfce7', 2) + ball(68, 92, 6, BL) + ball(140, 92, 6, BL) + path('M72,86 L104,44 M136,86 L104,44', RD, 3) + ball(104, 42, 6, OR));
  var figA3 = q2(owl(82, 58, 0.72) + path('M126,46 L138,64 L150,46 M138,64 V98', '#78350f', 6) + path('M126,46 Q138,58 150,46', RD, 3));
  var figSummary = figEars;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-owl',
    version: 1,
    minutes: 45,
    summary: q('Cú săn đêm nhờ tai: đĩa mặt gom âm, hai tai lệch cao thấp giúp não định vị. Lông cánh có răng lược và tua mềm nên bay êm. Mắt cố định nên cổ xoay xa.', 'Owls hunt by ear: the face gathers sound and uneven ears let the brain place it. Combed, fringed feathers keep flight quiet. Fixed eyes need a neck that turns far.'),
    terms: [q('cú mèo', 'owl'), q('kích thích', 'stimulus'), q('định vị âm thanh', 'sound localisation'), q('đĩa mặt', 'facial disc')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ồ, Hóa Ra Là Thế!', verified: '2026-12-27', title: q('Vì sao cú bay không gây tiếng động?', 'Why do owls fly without a sound? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=G6wzD5WkPWw' },
      { kind: 'video', lang: 'en', source: 'BBC Earth', verified: '2026-12-27', title: q('Tai cú hoạt động thế nào? (tiếng Anh)', 'How does an owl’s hearing work?'), url: 'https://www.youtube.com/watch?v=8SI73-Ka51E' }
    ],
    steps: {
      hook: {
        scenario: q('Trăng sáng, Nam ngồi hóng mát ở sân nhà bà. Một bóng nâu to bằng con gà lướt ngang, sát ngay trên đầu. Nam thấy rõ nó vỗ cánh. Bồ câu bay thì phành phạch, vậy mà con này đi qua im ru như một cái bóng.', 'In bright moonlight Nam sits in Grandma’s yard. A brown shape the size of a hen sweeps past just overhead. Nam clearly sees it beat its wings. A pigeon flaps loudly, yet this one goes by as silent as a shadow.'),
        prompt: q('Vì sao Nam không nghe tiếng cánh?', 'Why did Nam hear no wings?'),
        figure: { svg: figHook, alt: q('Con cú nâu dưới trăng.', 'A brown owl under the moon.') },
        options: [
          { text: q('Nó nín thở trong lúc bay', 'It holds its breath in flight') },
          { text: q('Nó nhẹ như một tờ giấy', 'It is as light as paper') },
          { text: q('Lông cánh nó có kiểu rất lạ', 'Its wing feathers are very unusual') }
        ],
        answer: 2,
        reveal: q('Lông cánh nó có kiểu rất lạ. Mép trước có hàng tua nhỏ như răng lược, mặt lông mềm như nhung, mép sau tưa ra. Không khí đi qua êm, ít xoáy, nên ít tiếng. Con chuột cũng không nghe gì. Còn con cú thì nghe con chuột rất rõ.', 'Its wing feathers are very unusual. The front edge has tiny teeth like a comb, the surface is like velvet and the back edge is frayed. Air slips by with little swirl and so little noise. The mouse hears nothing. The owl hears the mouse very well.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-owl/night-lab',
        tasks: [
          { id: 'b11ow-t1', auto: true, text: q('Mở Dễ hay khó. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Easier or harder. Get 4 cases right on the first guess.') },
          { id: 'b11ow-t2', auto: true, text: q('Mở Sống cạnh cú. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Living beside owls. Get 4 cases right on the first guess.') },
          { id: 'b11ow-t3', auto: false, text: q('Nhắm mắt lại, nhờ người nhà vỗ tay ở năm chỗ khác nhau trong phòng. Con chỉ tay về phía tiếng vỗ. Đúng mấy lần? Rồi đánh dấu.', 'Shut your eyes while someone claps from five spots in the room. Point at each clap. How many did you get? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Săn bằng tai', 'Hunting by ear'), items: [
              { svg: figDisc, alt: q('Khuôn mặt tròn trắng, sóng âm xanh đi tới.', 'A round white face with blue sound waves coming in.'), text: q('Mặt cú tròn như cái chảo gọi là **đĩa mặt**. Nó **gom âm thanh** rồi dồn về **hai tai** giấu dưới lông.', 'An owl’s dish-like face is called a **facial disc**. It **gathers sound** and sends it to **ears** hidden under feathers.') },
              { svg: figEars, alt: q('Đầu cú, chấm đỏ trái cao, chấm đỏ phải thấp.', 'An owl’s head, red dot high on one side, low on the other.'), text: q('Ở nhiều loài cú, **hai lỗ tai lệch cao thấp**. Tiếng từ trên hay từ dưới nghe **khác nhau** ở mỗi bên.', 'In many owls the **ears sit at different heights**. Sound from above or below is **not the same** on each side.') },
              { svg: figBrain, alt: q('Tiếng từ chuột đi tới não theo hai đường.', 'Sound from a mouse reaching the brain by two paths.'), text: q('**Não** so **thời điểm** và **độ to** ở hai tai. Từ đó nó biết con mồi ở **hướng nào, cao hay thấp**.', 'The **brain** compares **timing** and **loudness** at the two ears. That tells **which way** and **how high** the prey is.') }
          ] },
          { type: 'check', question: mc('b11ow-c1', 'predict',
            q('Người ta nhốt một con cú lợn trong phòng tối đen như mực. Một con chuột chạy qua đám lá khô trên sàn. Con cú làm được gì?', 'A barn owl sits in a pitch-dark room. A mouse runs across dry leaves on the floor. What can the owl do?'),
            [
              [q('Ngồi chờ trời sáng', 'Wait for daylight'), q('Mắt không dùng được thì nó còn gì?', 'If eyes are no use, what else has it got?')],
              [q('Vồ trúng con chuột', 'Strike the mouse'), q('Tiếng lá là đủ. Nhiều thí nghiệm đã thử như vậy.', 'The crackle is enough. Experiments have tested this.'), true],
              [q('Bay loạn đụng tường', 'Crash into walls'), q('Nó có đang bay đâu mà đụng?', 'Is it even flying yet?')],
              [q('Lấy đèn pin giắt trong cánh ra soi, xin lỗi con chuột vì làm phiền rồi hỏi đường về nhà', 'Take a torch from under its wing, beg the mouse’s pardon for the trouble and ask the way home'), q('Cú có đèn pin không?', 'Do owls carry torches?')]
            ],
            q('Khi có chút ánh sáng, cú dùng cả mắt lẫn tai.', 'When there is a little light, an owl uses eyes and ears together.'),
            { svg: figC1, alt: q('Phòng tối, hai mắt vàng và lá khô.', 'A dark room, two yellow eyes and dry leaves.') }) },
          { type: 'chain', title: q('Bay không tiếng', 'Flying without a sound'), items: [
              { svg: figComb, alt: q('Cánh nâu, mép trước có răng đỏ.', 'A brown wing with red teeth along the front.'), text: q('Mép trước cánh có **răng lược**. Nó **chia nhỏ luồng khí**, bớt **xoáy**, bớt tiếng phành phạch.', 'The front edge has a **comb**. It **splits the airflow** into small streams, with less **swirl** and less flapping noise.') },
              { svg: figFringe, alt: q('Cánh nâu, mép sau có tua xanh lá.', 'A brown wing with a green fringe at the back.'), text: q('Mặt lông **mềm như nhung** nên cọ nhau không sột soạt. Mép sau có **tua** làm êm luồng khí rời cánh.', 'The surface is **velvety**, so feathers do not rustle. A **fringe** at the back calms the air leaving the wing.') },
              { svg: figSlow, alt: q('Con cú dang đôi cánh rộng.', 'An owl with broad wings spread.'), text: q('Cánh **rộng** mà thân **nhẹ**, nên cú bay **chậm** vẫn không rơi. Chậm thì ít ồn, và **nghe mồi rõ hơn**.', '**Broad** wings on a **light** body let it fly **slowly** without falling. Slow means quiet, and it **hears its prey better**.') }
          ] },
          { type: 'check', question: mc('b11ow-c2', 'explain',
            q('Mấy loài cú chuyên bắt cá gần như không có hàng răng lược trên cánh, bay nghe rõ tiếng. Vì sao chúng không cần?', 'Owls that live on fish have almost no comb on their wings, and you can hear them fly. Why can they do without it?'),
            [
              [q('Cá bơi quá chậm', 'Fish swim too slowly'), q('Cá chậm thì tiếng cánh có nhỏ đi không?', 'Do slow fish make wings quieter?')],
              [q('Nước làm gãy lông', 'Water snaps feathers'), q('Lông các loài chim lặn có gãy hết không?', 'Do diving birds lose all theirs?')],
              [q('Cá khó nghe nó tới', 'Fish hardly hear it'), q('Âm từ không khí vào nước bị dội lại gần hết.', 'Sound in air mostly bounces off the water.'), true],
              [q('Cú ăn cá thích ồn ào nên vừa bay vừa hát, lâu dần thành ca sĩ nổi tiếng khắp vùng sông nước', 'Fishing owls like noise, so they sing as they fly and in time become famous stars up and down the river'), q('Cú có đi hát không?', 'Do owls go on tour?')]
            ],
            q('Tiến hoá không giữ lại thứ tốn kém mà chẳng giúp gì.', 'Evolution does not keep costly things that bring no gain.'),
            { svg: figC2, alt: q('Con cá xanh dưới mặt nước gợn sóng.', 'A blue fish beneath rippling water.') }) },
          { type: 'chain', title: q('Cái cổ và ruộng lúa', 'The neck and the rice field'), items: [
              { svg: figNeck, alt: q('Con cú có mũi tên đỏ vòng qua đầu.', 'An owl with a red arrow curving over its head.'), text: q('Mắt cú **gần như không liếc được**. Bù lại, **cổ xoay tới khoảng 270 độ**, nhiều đốt hơn cổ người.', 'An owl’s eyes **can hardly move**. To make up, its **neck turns about 270 degrees**, with more bones than ours.') },
              { svg: figFriend, alt: q('Con cú và con chuột bên bờ ruộng.', 'An owl and a mouse by a field edge.'), text: q('Cú ăn rất nhiều **chuột**, là **bạn của nhà nông**. Tiếng cú kêu là để **gọi nhau, giữ chỗ**, không báo điềm gì.', 'Owls eat many **mice** and are **farmers’ friends**. They call to **find each other and hold ground**, not to bring omens.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta vẽ mọi con cú như nhau. Thật ra có hơn hai trăm loài, tai và lông mỗi loài mỗi khác.', 'We draw all owls alike. In truth there are over two hundred kinds, with differing ears and feathers.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: con vật nhận kích thích nào, bằng bộ phận gì, và não so sánh điều gì?', 'Ask: which signal does it receive, with what organ, and what does the brain compare?') },
        keyPoints: [
          { svg: figEars, alt: q('Hai tai lệch giúp biết cao hay thấp.', 'Uneven ears tell high from low.'), text: q('Não so hai bên.', 'The brain compares sides.') },
          { svg: figComb, alt: q('Lông răng lược và tua làm bay êm.', 'Comb and fringe make flight quiet.'), text: q('Bớt luồng khí xoáy.', 'Less swirling air.') },
          { svg: figNeck, alt: q('Mắt đứng yên nên cổ phải xoay xa.', 'Fixed eyes need a far-turning neck.'), text: q('Khoảng 270 độ.', 'About 270 degrees.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết tín hiệu đi theo dây thần kinh về trung ương. Ở cú, hai tín hiệu từ hai tai được đem so với nhau.', 'You know signals run along nerves to the centre. In an owl, signals from two ears are compared.') }
        ]
      },
      practice: {
        questions: [
          mc('b11ow-p1', 'find-error',
            q('Bạn nói: “Cú xoay đầu tròn vo hết vòng này tới vòng khác, như cái chong chóng.” Nhầm ở đâu?', 'A friend says, “An owl can spin its head round and round like a pinwheel.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Mạch máu và khí quản trong cổ sẽ ra sao?', 'What would happen to the pipes in its neck?')],
              [q('Cú không xoay được đầu', 'Owls cannot turn heads'), q('Con đã thấy cú ngó ra sau lưng chưa?', 'Have you seen one look behind?')],
              [q('Chỉ mắt nó xoay', 'Just its eyes turn'), q('Mắt cú có liếc được không?', 'Can an owl glance sideways?')],
              [q('Cổ xoay rất xa nhưng có điểm dừng; tới đó nó quay phắt về phía bên kia, nhanh tới nỗi ta tưởng nó đi trọn vòng', 'The neck turns very far but has a stop; there it whips back the other way, so fast that it looks like a full circle'), q('Có giới hạn thì mới giữ được mạch máu không đứt.', 'A limit is what keeps the blood vessels whole.'), true]
            ],
            q('Ai hứa “xoay mãi được” thì con cứ hỏi: dây nối bên trong đi đường nào?', 'If someone claims “it spins forever”, ask where the pipes inside would go.'),
            { svg: figP1, alt: q('Con cú nâu mắt vàng.', 'A brown owl with yellow eyes.') }),
          mc('b11ow-p2', 'what-if',
            q('Nhà khoa học nhét nhẹ một cục bông vào một bên tai cú, rồi tháo ra sau buổi thử. Trong lúc đó, nó vồ mồi trong bóng tối ra sao?', 'Scientists gently plug one of an owl’s ears with cotton and take it out after the test. Meanwhile, how does it strike in the dark?'),
            [
              [q('Trúng như cũ', 'As well as before'), q('Một tai có so được với tai nào nữa không?', 'What can one ear compare with?')],
              [q('Không nghe gì hết', 'Hears nothing at all'), q('Tai còn lại đâu có bị bịt?', 'Is the other ear plugged?')],
              [q('Vồ lệch chỗ', 'Misses to one side'), q('Não vẫn so hai bên, mà một bên giờ báo sai.', 'The brain still compares both, but one now reports wrongly.'), true],
              [q('Tưởng mình đang đeo tai nghe nên lắc lư theo nhạc, quên mất cả chuyện đói bụng', 'It thinks it is wearing headphones, sways to the music and clean forgets that it was ever hungry'), q('Cục bông có phát nhạc không?', 'Does cotton play music?')]
            ],
            q('Con bịt một tai rồi nhắm mắt chỉ chỗ mẹ vỗ tay, cũng sẽ lệch.', 'Cover one ear, shut your eyes and point to where Mum claps: you will be off too.'),
            { svg: figP2, alt: q('Con cú có miếng bông trắng bên tai.', 'An owl with white cotton at one ear.') }),
          mc('b11ow-p3', 'explain',
            q('Nhiều nơi tin cú kêu gần nhà có người bệnh là báo tang. Cách giải thích nào hợp lí nhất?', 'Many believe an owl calling near a sick person’s home foretells a death. Which explanation is the most reasonable?'),
            [
              [q('Cú ngửi được cái chết', 'Owls smell death'), q('Có thí nghiệm nào cho thấy vậy chưa?', 'Has any experiment shown that?')],
              [q('Nhà thức khuya, đèn sáng kéo côn trùng và chuột tới, cú theo mồi; người ta lại hay nhớ những lần trùng hợp', 'A house up late with lights on draws insects and mice, and owls follow food; people then recall the times it matched'), q('Những lần cú kêu mà không sao thì chẳng ai kể.', 'Nobody tells of the nights when it called and all was well.'), true],
              [q('Cú kêu làm người ta bệnh', 'The call makes people ill'), q('Người bệnh trước hay cú kêu trước?', 'Which came first, illness or call?')],
              [q('Cú ghét người', 'Owls hate people'), q('Cú có biết ai đang bệnh không?', 'Does an owl know who is ill?')]
            ],
            q('Muốn biết chắc thì phải đếm cả những đêm cú kêu mà không có chuyện gì.', 'To be sure you would have to count the nights when nothing followed.'),
            { svg: figP3, alt: q('Ngôi nhà sáng đèn và con cú trên cành.', 'A lit house and an owl on a branch.') }),
          {
            id: 'b11ow-p4', type: 'numeric', kind: 'compute',
            prompt: q('Tiếng động đến từ bên hông nên phải đi thêm 5,1 cm mới tới tai kia. Âm đi 340 m/s. Hai tai nghe lệch nhau bao nhiêu micrô giây?', 'A sound from the side has to travel 5.1 cm further to reach the other ear. Sound goes at 340 m/s. By how many microseconds do the ears differ?'),
            figure: { svg: figP4, alt: q('Hai tai đỏ và khoảng cách giữa chúng.', 'Two red ears and the gap between them.') },
            answer: 150, tolerance: 0, unit: q('µs', 'µs'),
            commonErrors: [
              { value: 15000, feedback: q('Con quên đổi xentimét sang mét.', 'You did not turn centimetres into metres.') },
              { value: 1734, feedback: q('Con nhân rồi. Thời gian là quãng đường chia tốc độ.', 'You multiplied. Time is distance over speed.') }
            ],
            wrongFeedback: q('Đổi quãng đường sang mét.', 'Turn the distance into metres.'),
            hint: q('t = s : v, rồi nhân một triệu.', 't = s ÷ v, then multiply by a million.'),
            explain: q('Ngắn hơn một cái chớp mắt cả ngàn lần. Não cú vẫn phân biệt được.', 'A blink lasts a thousand times longer. An owl’s brain can still tell.')
          },
          {
            id: 'b11ow-p5', type: 'order', kind: 'predict',
            prompt: q('Từ tiếng lá tới cú vồ: xếp thứ tự.', 'From crackle to strike: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Chuột giẫm lên lá khô', 'A mouse steps on dry leaves') },
              { text: q('Vành lông mặt gom âm lại', 'The face feathers gather sound') },
              { text: q('Dây thần kinh đưa tín hiệu về não', 'Nerves carry signals to the brain') },
              { text: q('Cú lao xuống đúng chỗ', 'The owl drops on the spot') }
            ],
            wrongFeedback: q('Kích thích có trước hay đáp ứng có trước?', 'Does the stimulus or the response come first?'),
            hint: q('Giẫm, gom, đưa về, lao xuống.', 'Step, gather, carry, drop.'),
            explain: q('Kích thích, tiếp nhận, dẫn truyền, xử lí rồi trả lời: cung nào cũng vậy.', 'Stimulus, reception, conduction, processing, response: every such path runs so.')
          },
          mc('b11ow-p6', 'compute',
            q('Một con cú nặng 500 g. Mỗi đêm nó bắt 4 con chuột, mỗi con 25 g. Khối lượng thức ăn bằng bao nhiêu phần trăm cơ thể nó?', 'An owl weighs 500 g. Each night it catches 4 mice of 25 g each. What percentage of its own mass does it eat?'),
            [
              [q('20%', '20%'), q('Tính tổng mồi rồi chia cho khối lượng cú.', 'Add up the prey, then divide by the owl’s mass.'), true],
              [q('5%', '5%'), q('Đó mới là một con chuột.', 'That is one mouse.')],
              [q('80%', '80%'), q('Con lấy một trăm trừ đi rồi.', 'You subtracted from a hundred.')],
              [q('2%', '2%'), q('Thiếu mất một số không.', 'A zero is missing.')]
            ],
            q('Con thử tính xem một năm nó giúp ruộng lúa bớt bao nhiêu chuột.', 'Try working out how many mice that spares a rice field in a year.'),
            { svg: figP6, alt: q('Con cú và hai con chuột.', 'An owl and two mice.') })
        ]
      },
      apply: {
        intro: q('Cú con dưới gốc cây, sân trường tối, và nỗi lo của bà ngoại.', 'An owlet under a tree, a dark yard and Grandma’s worry.'),
        questions: [
          mc('b11ow-a1', 'real-world',
            q('Sáng sớm, Nam thấy một con cú con đầy lông tơ ngồi dưới gốc cây, không chảy máu, mắt mở. Nam nên làm gì?', 'Early one morning Nam finds a fluffy owlet sitting under a tree. It is not bleeding and its eyes are open. What should Nam do?'),
            [
              [q('Lùi ra xa, giữ chó mèo lại, hỏi người lớn gọi nơi cứu hộ động vật hoang dã', 'Step well back, keep cats and dogs away and ask an adult to call a wildlife rescue'), q('Cú con hay rời tổ tập leo, cha mẹ thường ở gần.', 'Owlets often leave the nest to climb, and parents tend to be near.'), true],
              [q('Bế về cho ăn cơm', 'Take it home for some rice'), q('Cú ăn gì, con có sẵn không?', 'What do owls eat, and have you any?')],
              [q('Tung nó lên cho tập bay', 'Toss it up to practise'), q('Lông tơ có nâng được nó không?', 'Can down hold it up?')],
              [q('Đội nón, đeo kính cho nó rồi mời vô lớp dạy thay thầy vì trông nó rất giống giáo sư', 'Give it a hat and glasses and invite it to teach the class, since it looks so much like a professor'), q('Cú con có bằng sư phạm không?', 'Has an owlet a teaching degree?')]
            ],
            q('Nếu nó bị thương thì càng đừng tự chữa: móng sắc, mà con vật thì đang sợ.', 'If it is hurt, all the more reason not to treat it: sharp claws and a frightened animal.'),
            { svg: figA1, alt: q('Cú con ngồi dưới gốc cây.', 'An owlet sitting under a tree.') }),
          mc('b11ow-a2', 'connect',
            q('Sân trường tối om, có tiếng mèo con kêu. Lan và Nam đứng ở hai góc, nhắm mắt, cùng chỉ tay về phía tiếng kêu. Chỗ hai đường chỉ gặp nhau là con mèo. Giống điều gì trong bài?', 'The school yard is dark and a kitten is crying. Lan and Nam stand in two corners, eyes shut, and both point at the sound. Where the lines meet is the kitten. What in the lesson is this like?'),
            [
              [q('Lông cánh mềm như nhung', 'Velvety wing feathers'), q('Có ai đang bay không?', 'Is anyone flying?')],
              [q('Cổ xoay rất xa', 'A neck that turns far'), q('Hai bạn có quay đầu ra sau không?', 'Did they look behind them?')],
              [q('Cú giúp nhà nông', 'Owls helping farmers'), q('Con mèo có bắt chuột ở đây không?', 'Is the kitten hunting here?')],
              [q('Ghép thông tin thu được ở hai vị trí khác nhau để suy ra nguồn phát nằm ở đâu', 'Combine what is picked up at two different positions to work out where the source must be'), q('Một người chỉ cho biết hướng, hai người mới cho biết chỗ.', 'One person gives a direction; two give the place.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hai bạn chỉ hướng, còn cú so thời gian và độ to giữa hai tai.', 'The picture breaks at one point: they point out directions, while an owl compares time and loudness between ears.'),
            { svg: figA2, alt: q('Hai chấm xanh, hai đường đỏ gặp nhau.', 'Two blue dots with red lines that meet.') }),
          {
            id: 'b11ow-a3', type: 'open', kind: 'explain',
            prompt: q('Đêm nào cũng có con cú đậu trên cây xoài kêu. Bà ngoại lo là điềm xui, bảo cậu lấy ná bắn. Con nói gì với bà?', 'Every night an owl calls from the mango tree. Grandma fears bad luck and tells your uncle to shoot it with a slingshot. What do you say to her?'),
            figure: { svg: figA3, alt: q('Con cú và chiếc ná.', 'An owl and a slingshot.') },
            points: [
              q('Nghe bà lo điều gì trước, đừng cười bà.', 'Hear what worries her first; do not laugh.'),
              q('Cú tới vì vườn có chuột; nó đang giúp nhà mình.', 'It comes for the mice in our garden; it is helping us.'),
              q('Nghĩ cách khác: tắt bớt đèn vườn, dọn đồ ăn rơi vãi.', 'Find another way: fewer garden lights, no food scraps.')
            ],
            model: q('Con ngồi xuống cạnh bà: “Bà nghe nó kêu rồi khó ngủ hả bà? Con nghĩ nó tới bắt chuột trong kho lúa mình đó. Để con dọn gạo rơi, tối tắt bóng đèn ngoài vườn, chắc nó đi chỗ khác. Còn bà thấy trong người sao, con gọi mẹ đưa bà đi khám cho yên tâm nha.”', 'I sit down by her: “Does it keep you awake, Grandma? I think it comes for the mice in our rice store. I will sweep up the spilt grain and turn off the garden light, and it may move on. And how are you feeling? Shall Mum take you for a check-up, to set your mind at rest?”'),
            explain: q('Đằng sau nỗi sợ điềm xui nhiều khi là nỗi lo cho người thân.', 'Behind a fear of omens there is often worry about someone dear.')
          }
        ],
        mission: q('Hỏi ông bà: hồi xưa người ta kể gì về tiếng cú? Ghi lại một câu chuyện, rồi viết bên cạnh một cách giải thích khác.', 'Ask your grandparents what people used to say about owl calls. Write one story down, and next to it another explanation.')
      },
      review: {
        cards: [
          { id: 'b11ow-r1', front: q('Đĩa mặt của cú để làm gì?', 'What is an owl’s facial disc for?'), back: q('Gom âm thanh về hai tai.', 'To gather sound to the ears.') },
          { id: 'b11ow-r2', front: q('Vì sao hai tai cú lệch cao thấp?', 'Why are the ears at different heights?'), back: q('Để biết tiếng từ trên hay từ dưới.', 'To tell sound from above or below.') },
          { id: 'b11ow-r3', front: q('Vì sao cú bay êm?', 'Why is its flight quiet?'), back: q('Lông có răng lược, mặt nhung và tua.', 'Comb, velvet and fringe on its feathers.') },
          { id: 'b11ow-r4', front: q('Vì sao cổ cú xoay xa?', 'Why does the neck turn so far?'), back: q('Vì mắt gần như không liếc được.', 'Since its eyes can hardly move.') },
          { id: 'b11ow-r5', front: q('Vì sao đừng dùng thuốc chuột bừa bãi?', 'Why be careful with rat poison?'), back: q('Cú ăn chuột trúng độc cũng bị hại.', 'Owls that eat poisoned mice are harmed too.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
