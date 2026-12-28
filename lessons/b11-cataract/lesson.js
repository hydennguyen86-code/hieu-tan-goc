/* Lesson: b11-cataract — Đục thuỷ tinh thể: chất đạm vón cục, tán xạ ánh sáng, mổ thay kính (Sinh học 11, thị giác, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-cataract/lens-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', LB = '#bfdbfe', GY = '#cbd5e1', DG = '#475569', SK = '#fed7aa', WH = '#ffffff', YL = '#fde047', BR = '#92400e', CL = '#e0f2fe', FO = '#e7e5c8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function lens(x, y, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="20" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function eye(c) { return ball(112, 63, 40, WH) + path('M74,50 Q62,63 74,76', INK, 3) + (c ? lens(88, 63, c) : '') + path('M148,46 Q153,63 148,80', RD, 4); }
  function lump(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#a8a29e" stroke="' + INK + '" stroke-width="2"/>'; }
  function face(x, y, c) { return ball(x, y, 17, SK) + path('M' + (x - 16) + ',' + (y - 8) + ' Q' + x + ',' + (y - 28) + ' ' + (x + 16) + ',' + (y - 8), GY, 7) + path(c ? 'M' + (x - 7) + ',' + (y + 7) + ' Q' + x + ',' + (y + 13) + ' ' + (x + 7) + ',' + (y + 7) : 'M' + (x - 7) + ',' + (y + 10) + ' Q' + x + ',' + (y + 5) + ' ' + (x + 7) + ',' + (y + 10), INK, 3); }
  function glasses(x, y) { return '<circle cx="' + (x - 20) + '" cy="' + y + '" r="16" fill="' + CL + '" stroke="' + INK + '" stroke-width="4"/><circle cx="' + (x + 20) + '" cy="' + y + '" r="16" fill="' + CL + '" stroke="' + INK + '" stroke-width="4"/>' + path('M' + (x - 4) + ',' + y + ' H' + (x + 4), INK, 4); }
  function cupw(x, c) { return '<path d="M' + (x - 16) + ',34 H' + (x + 16) + ' L' + (x + 12) + ',92 H' + (x - 12) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(glasses(104, 58) + path('M70,96 Q104,84 138,96 M80,108 Q104,100 128,108', GY, 4) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figLens = centred(eye(CL) + path('M56,50 L88,50 L148,63 M56,76 L88,76 L148,63', '#ca8a04', 3), 96);
  var figClear = centred(rect(60, 26, 88, 74, CL, 6) + path('M72,42 H136 M72,56 H136 M72,70 H136 M72,84 H136', BL, 4), 96);
  var figOld = centred(ball(104, 62, 42, CL) + ball(104, 62, 28, CL) + ball(104, 62, 14, FO), 96);

  /* learning part 2 */
  var figLump = centred(rect(60, 26, 88, 74, FO, 6) + lump(80, 46) + lump(88, 52) + lump(82, 57) + lump(122, 70) + lump(130, 76) + lump(120, 80) + lump(116, 42) + lump(124, 46) + path('M72,88 H96', BL, 4), 96);
  var figScatter = centred(lens(104, 62, FO) + path('M56,62 H90', '#ca8a04', 5) + path('M118,56 L146,30 M120,62 H152 M118,68 L146,94 M110,38 L122,16 M110,86 L122,108', '#ca8a04', 4), 96);
  var figGlare = centred(ball(104, 62, 13, YL) + '<circle cx="104" cy="62" r="28" fill="none" stroke="#fbbf24" stroke-width="5"/><circle cx="104" cy="62" r="42" fill="none" stroke="#fde68a" stroke-width="6"/>', 96);

  /* learning part 3 */
  var figNew = centred(lens(76, 62, FO) + path('M94,62 H112 M105,55 L113,62 L105,69', DG, 4) + '<ellipse cx="136" cy="62" rx="7" ry="18" fill="#bae6fd" stroke="' + BL + '" stroke-width="4"/>' + path('M136,42 Q148,32 150,24 M136,82 Q124,92 122,100', BL, 3), 92);
  var figTalk = centred(face(76, 56, true) + ball(132, 52, 16, SK) + rect(112, 74, 40, 34, WH, 4) + path('M132,80 V102 M121,91 H143', RD, 6), 95);

  /* questions */
  var figC1 = card(cupw(76, CL) + cupw(126, '#f5f5f4') + path('M56,106 H150', BR, 5) + sep(172) + ques(286, 84), 126);
  var figC2 = card(glasses(104, 62) + sep(172) + ques(286, 84), 126);
  var figP1 = card('<path d="M58,38 Q82,26 104,40 Q126,26 150,38 V96 Q126,86 104,98 Q82,86 58,96 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M104,40 V98 M68,52 L94,54 M68,66 L94,68 M114,54 L140,52 M114,68 L140,66', INK, 3) + sep(172) + ques(286, 84), 126);
  var figP2 = card(eye('') + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(64, 26, 80, 78, WH, 3) + path('M74,40 H134 M74,54 H134 M74,68 H112 M74,82 H124', DG, 4) + sep(172) + ques(286, 84), 126);
  var figP4 = card(lens(118, 62, FO) + path('M58,40 H92 M58,54 H92 M58,68 H92 M58,82 H92', '#ca8a04', 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M60,44 H148', RD, 7) + path('M95,84 H113', RD, 7) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(80, 50, 34, 54, LB, 5) + '<path d="M88,50 L94,24 H100 L106,50 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="3"/>' + path('M128,58 Q138,72 128,78 Q118,72 128,58', BL, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card(rect(66, 14, 76, 98, CL, 3) + '<circle cx="104" cy="46" r="13" fill="#cbd5e1" stroke="#94a3b8" stroke-width="6"/>' + path('M104,66 V98', '#94a3b8', 22) + ball(130, 64, 4, GY) + sep(172) + ques(286, 84), 126);
  var figA3 = card(path('M56,108 H92 V90 H124 V72 H154', BR, 6) + face(84, 46, false) + sep(172) + ques(286, 84), 126);
  var figSummary = figScatter;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-cataract',
    version: 1,
    minutes: 45,
    summary: q('Thuỷ tinh thể trong nhờ chất đạm xếp đều. Theo năm tháng đạm hỏng, vón cục, làm tán xạ ánh sáng: hình nhoè, đèn chói. Mổ thay kính nhân tạo.', 'The lens is clear because its proteins lie in order. With age they fail, clump and scatter light: blur and glare. Surgery swaps in a new lens.'),
    terms: [q('thuỷ tinh thể', 'lens'), q('đục thuỷ tinh thể', 'cataract'), q('tán xạ', 'scattering'), q('võng mạc', 'retina')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bệnh viện mắt Quốc tế Nhật Bản', verified: '2026-12-27', title: q('Bị đục thuỷ tinh thể thì điều trị ra sao?', 'How is a cataract treated? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=WcnatF-Zr6I' },
      { kind: 'video', lang: 'en', source: 'National Eye Institute, NIH', verified: '2026-12-27', title: q('Đục thuỷ tinh thể, phim hoạt hình (tiếng Anh)', 'Animation: Cataract'), url: 'https://www.youtube.com/watch?v=BXEfJNdXlYM' }
    ],
    steps: {
      hook: {
        scenario: q('Ông ngoại lau kính hoài mà vẫn thấy như có sương. Màu áo trắng ông nói là ngà. Tối ra đường, đèn xe chói loà, quanh đèn có quầng. Đổi kính mới cũng vậy.', 'Grandpa keeps wiping his glasses but still sees mist. He calls a white shirt cream. On the road at night, headlights blaze with rings round them. New glasses change nothing.'),
        prompt: q('Chỗ nào đang bị mờ?', 'Where is the cloudiness?'),
        figure: { svg: figHook, alt: q('Cặp kính và làn sương.', 'Glasses and a haze.') },
        options: [
          { text: q('Mắt kính bị trầy', 'Scratches on his glasses') },
          { text: q('Một lớp màng mọc bên ngoài mắt', 'A film growing on the outside of the eye') },
          { text: q('Thấu kính nằm bên trong mắt', 'The lens inside the eye') }
        ],
        answer: 2,
        reveal: q('Bên trong mắt, ngay sau con ngươi, có một thấu kính sống tên là thuỷ tinh thể. Hồi trẻ nó trong veo. Giờ chất đạm trong đó vón lại nên nó đục, hơi vàng. Bệnh này gọi là đục thuỷ tinh thể, dân gian kêu là cườm. Người lớn tuổi hay gặp, và chữa được.', 'Inside the eye, just behind the pupil, sits a living lens. In youth it is crystal clear. Now its proteins have clumped, so it is cloudy and a bit yellow. This is a cataract. It is common in older people, and it can be treated.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-cataract/lens-lab',
        tasks: [
          { id: 'b11ct-t1', auto: true, text: q('Mở Khám lúc nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open When to be seen. Get 4 cases right on the first guess.') },
          { id: 'b11ct-t2', auto: true, text: q('Mở Hại hay đỡ. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Harm or help. Get 4 cases right on the first guess.') },
          { id: 'b11ct-t3', auto: false, text: q('Hỏi ông bà hoặc một người lớn tuổi: dạo này tối ra đường có bị chói đèn không, lần đo mắt gần nhất là khi nào? Hỏi xong thì đánh dấu.', 'Ask a grandparent or an older person: do headlights bother you at night, and when was your last eye test? Tick once you have asked.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cái thấu kính sống', 'A living lens'), items: [
              { svg: figLens, alt: q('Thuỷ tinh thể gom tia sáng lên võng mạc.', 'The lens focusing rays on the retina.'), text: q('**Thuỷ tinh thể** nằm sau con ngươi, gom ánh sáng cho rơi **đúng võng mạc**.', 'The **lens** sits behind the pupil and focuses light **right on the retina**.') },
              { svg: figClear, alt: q('Chất đạm xếp thành hàng đều.', 'Proteins lying in even rows.'), text: q('Nó trong vì **không có mạch máu**, tế bào bỏ luôn cả nhân, và **chất đạm xếp rất đều**.', 'It is clear because it has **no blood vessels**, its cells drop their nuclei, and its **proteins lie in neat order**.') },
              { svg: figOld, alt: q('Các lớp cũ nằm giữa thấu kính.', 'Old layers in the middle of the lens.'), text: q('Lớp mới bọc ngoài lớp cũ. Chất đạm ở giữa có từ lúc mới sinh và **phải dùng cả đời**.', 'New layers wrap the old. Proteins in the middle date from birth and **must last a lifetime**.') }
          ] },
          { type: 'check', question: mc('b11ct-c1', 'predict',
            q('Rọi đèn pin qua ly nước trong, rồi qua ly nước pha chút sữa. Vệt sáng trên tường sau ly thứ hai trông thế nào?', 'Shine a torch through a glass of clear water, then one with a little milk. What is the patch on the wall behind the second glass like?'),
            [
              [q('Sáng hơn, gọn hơn', 'Brighter and sharper'), q('Sữa có thêm ánh sáng vào không?', 'Does milk add light?')],
              [q('Mờ đi, viền loe ra', 'Dimmer, with spread-out edges'), q('Hạt sữa hất ánh sáng đi nhiều hướng.', 'Milk droplets knock light in many directions.'), true],
              [q('Y như ly đầu', 'Same as the first'), q('Nhìn xuyên qua ly sữa có thấy rõ tay mình không?', 'Can you see your hand clearly through milk?')],
              [q('Hiện ra hình con bò đang vẫy đuôi chào mình', 'A picture of a cow waving its tail at you'), q('Trong sữa có tấm hình nào không?', 'Is there a photo inside milk?')]
            ],
            q('Nước trong cho ánh sáng đi thẳng. Có hạt nhỏ lơ lửng thì ánh sáng bị tán xạ.', 'Clear water lets light go straight. Tiny floating specks scatter it.'),
            { svg: figC1, alt: q('Hai ly: nước trong và nước pha sữa.', 'Two glasses: clear water and milky water.') }) },
          { type: 'chain', title: q('Vì sao nó đục', 'Why it clouds'), items: [
              { svg: figLump, alt: q('Chất đạm vón thành cục.', 'Proteins gathered in clumps.'), text: q('**Tuổi tác**, tia **UV**, **khói thuốc**, tiểu đường làm chất đạm hỏng dần rồi **vón cục**.', '**Age**, **UV**, **smoke** and diabetes slowly damage the proteins, and they **clump**.') },
              { svg: figScatter, alt: q('Tia sáng gặp chỗ đục thì toé ra.', 'Rays bursting apart at the cloudy lens.'), text: q('Cục đủ lớn thì **tán xạ** ánh sáng: tia đang đi thẳng bị hất **ra nhiều phía**.', 'Clumps big enough **scatter** light: straight rays are thrown **many ways**.') },
              { svg: figGlare, alt: q('Đèn có quầng sáng bao quanh.', 'A lamp with rings of light.'), text: q('Vì vậy hình **nhoè**, màu **ngả vàng**, đèn ban đêm **chói** và có quầng.', 'So pictures **blur**, colours **turn yellowish**, and night lights **glare** with rings.') }
          ] },
          { type: 'check', question: mc('b11ct-c2', 'explain',
            q('Ông thay kính tới lần thứ ba, độ nào cũng thử rồi, hình vẫn nhoè. Vì sao kính không cứu được?', 'Grandpa is on his third new pair of glasses. Every strength still gives a blurred picture. Why can glasses not fix it?'),
            [
              [q('Tiệm kính bán đồ dỏm', 'The shop sells fakes'), q('Ba tiệm khác nhau thì sao?', 'And if it were three different shops?')],
              [q('Ông đeo kính chưa quen', 'He is not used to them yet'), q('Đeo lâu thì cục đục có tan không?', 'Would wearing them longer melt the clumps?')],
              [q('Kính bẻ được tia sáng, chứ không gom lại tia đã văng lung tung', 'Glasses bend rays; they cannot regather scattered ones'), q('Chỗ hỏng nằm phía sau mắt kính.', 'The trouble sits behind the glasses.'), true],
              [q('Cặp kính mắc cỡ nên cứ nhắm mắt lại mỗi khi ông nhìn ra ngoài đường', 'The glasses are shy and shut their eyes whenever he looks out'), q('Kính có mí mắt không?', 'Have glasses got eyelids?')]
            ],
            q('Lúc mới đục ít, kính mới và đèn sáng còn giúp được. Đục nhiều thì kính không giúp được nữa.', 'Early on, new glasses and brighter lamps help. Later they no longer do.'),
            { svg: figC2, alt: q('Một cặp mắt kính.', 'A pair of glasses.') }) },
          { type: 'chain', title: q('Trả lại ánh sáng', 'Giving sight back'), items: [
              { svg: figNew, alt: q('Lấy phần đục ra, đặt kính nhân tạo vào.', 'Cloudy lens out, artificial lens in.'), text: q('Bác sĩ **lấy phần đục ra** và đặt một **thấu kính nhân tạo** vô đúng chỗ đó.', 'A surgeon **removes the cloudy lens** and puts an **artificial lens** in the same place.') },
              { svg: figTalk, alt: q('Ông nói chuyện với bác sĩ.', 'Grandpa talking with a doctor.'), text: q('Thường **không cần mổ gấp**. Khi nhìn mờ cản trở sinh hoạt thì **bàn với bác sĩ** để chọn lúc mổ.', 'There is usually **no rush**. When blur gets in the way of daily life, **discuss with a doctor** when to operate.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài nói loại do tuổi tác. Còn có loại bẩm sinh, do chấn thương, và nhiều bệnh mắt khác cũng gây mờ.', 'We cover the age-related kind. Some are present at birth or follow injury, and other eye diseases blur sight too.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: ánh sáng bị bẻ sai, hay bị hất tung ra?', 'Ask: is light being bent wrongly, or scattered?') },
        keyPoints: [
          { svg: figClear, alt: q('Đạm xếp đều thì thuỷ tinh thể trong.', 'Orderly proteins keep the lens clear.'), text: q('Nó phải dùng cả đời.', 'They must last a lifetime.') },
          { svg: figScatter, alt: q('Đạm vón cục hất ánh sáng tứ tung.', 'Clumped proteins scatter light.'), text: q('Nên mờ, vàng và chói.', 'Hence blur, yellowing and glare.') },
          { svg: figNew, alt: q('Mổ: thay bằng thấu kính nhân tạo.', 'Surgery swaps in an artificial lens.'), text: q('Mờ hay đau đột ngột thì đi cấp cứu.', 'Sudden loss or pain: emergency.') }
        ],
        links: [
          { lesson: 'b11-vision', note: q('Con đã biết ánh sáng qua thuỷ tinh thể rồi tới võng mạc. Bài này coi chuyện gì xảy ra khi khúc đó bị đục.', 'You know light passes the lens to reach the retina. This lesson shows what happens when that part clouds.') }
        ]
      },
      practice: {
        questions: [
          mc('b11ct-p1', 'find-error',
            q('Bà hàng xóm nói: “Tại ổng đọc sách hoài nên mắt mới đục. Cất sách đi là khỏi.” Nhầm ở đâu?', 'A neighbour says, “His eyes went cloudy from all that reading. Put the books away and he will recover.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Người không đọc sách có bị không?', 'Do people who never read get it?')],
              [q('Phải nói là đọc báo mới đục', 'It should say newspapers do it'), q('Chữ trên báo khác gì chữ trong sách?', 'How does newsprint differ from a book?')],
              [q('Phải nói là tại sách buồn quá làm mắt khóc tới đục luôn', 'It should say the books were so sad that he cried his eyes cloudy'), q('Nước mắt nằm ngoài hay trong thuỷ tinh thể?', 'Are tears outside or inside the lens?')],
              [q('Đọc không làm đục; tuổi tác, nắng gắt, thuốc lá mới góp phần', 'Reading does not cloud it; age, strong sun and smoking do'), q('Cất sách chỉ làm ông buồn thêm.', 'Hiding his books would just make him sad.'), true]
            ],
            q('Đọc lâu làm mỏi mắt, nghỉ là hết. Mỏi khác với đục.', 'Long reading tires the eyes, and rest cures that. Tired is not cloudy.'),
            { svg: figP1, alt: q('Một cuốn sách mở.', 'An open book.') }),
          mc('b11ct-p2', 'what-if',
            q('Giả sử bác sĩ lấy phần đục ra mà không đặt gì vào chỗ đó. Ông sẽ nhìn ra sao?', 'Suppose the doctor took out the cloudy part and put nothing in its place. How would Grandpa see?'),
            [
              [q('Tối đen', 'Total darkness'), q('Ánh sáng còn đường tới võng mạc không?', 'Can light still reach the retina?')],
              [q('Rõ như hồi trẻ', 'As sharp as in youth'), q('Ai bẻ ánh sáng cho gom lại?', 'What would focus the light?')],
              [q('Sáng hơn mà nhoè, phải đeo kính rất dày', 'Brighter but blurred, needing very thick glasses'), q('Mất một thấu kính thì phải bù bằng thấu kính khác.', 'Lose one lens and another must make up for it.'), true],
              [q('Thấy được cả phía sau lưng, khỏi cần quay đầu lại', 'He could see behind his back without turning round'), q('Mắt có dời chỗ không?', 'Did the eye move?')]
            ],
            q('Ngày trước mổ xong người ta phải đeo kính dày như vậy thật.', 'In the past, people really did wear such thick glasses after surgery.'),
            { svg: figP2, alt: q('Con mắt thiếu thấu kính.', 'An eye without its lens.') }),
          mc('b11ct-p3', 'explain',
            q('Mổ xong, ông nhìn cây xoài ngoài ngõ rõ từng trái. Vậy mà đọc báo vẫn phải đeo kính. Vì sao?', 'After surgery Grandpa can count mangoes on the tree down the lane. Yet he needs glasses for the newspaper. Why?'),
            [
              [q('Mổ bị hỏng', 'The surgery failed'), q('Hỏng thì có thấy rõ trái xoài không?', 'Would he see mangoes if it had?')],
              [q('Kính đặt vào thường có một độ, không tự phồng lên để nhìn gần', 'The implant usually has one strength and cannot bulge for near things'), q('Thuỷ tinh thể thật hồi trẻ thì phồng dẹt được.', 'A real young lens can change shape.'), true],
              [q('Chữ báo in nhỏ hơn hồi xưa', 'Print is smaller than it used to be'), q('Đổi tờ báo khác thì sao?', 'What about another paper?')],
              [q('Ông đeo cho quen', 'Just out of habit'), q('Bỏ kính ra ông có đọc được không?', 'Can he read without them?')]
            ],
            q('Có loại kính nhân tạo nhiều tiêu cự. Chọn loại nào là chuyện bàn với bác sĩ.', 'Some implants have several focal lengths. Which to choose is a talk with the doctor.'),
            { svg: figP3, alt: q('Một trang báo.', 'A newspaper page.') }),
          {
            id: 'b11ct-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử có 1400 tia sáng đi vào một thuỷ tinh thể đục. Cứ 100 tia thì chỉ 35 tia đi thẳng. Bao nhiêu tia bị văng sang hướng khác?', 'Suppose 1400 rays enter a cloudy lens. Out of every 100, just 35 go straight. How many are knocked off course?'),
            figure: { svg: figP4, alt: q('Các tia sáng tới thuỷ tinh thể.', 'Rays arriving at a lens.') },
            answer: 910, tolerance: 0, unit: q('tia', 'rays'),
            commonErrors: [
              { value: 490, feedback: q('Đó là số tia đi thẳng. Câu hỏi hỏi phần nào?', 'Those are the straight ones. Which part does the question ask for?') },
              { value: 1365, feedback: q('Con trừ thẳng con số trong nhóm nhỏ. Có bao nhiêu nhóm như vậy?', 'You took away the number from a single group. How many groups are there?') }
            ],
            wrongFeedback: q('Trong mỗi nhóm, bao nhiêu tia bị văng?', 'In each group, how many are knocked away?'),
            hint: q('Tính số nhóm rồi nhân lên.', 'Find the number of groups, then multiply.'),
            explain: q('Những tia văng đi vẫn tới võng mạc, nhưng tới sai chỗ, nên hình phủ một lớp sương.', 'Those rays still reach the retina, but in the wrong place, so the picture looks misty.')
          },
          {
            id: 'b11ct-p5', type: 'order', kind: 'predict',
            prompt: q('Một ca mổ thay thuỷ tinh thể. Xếp thứ tự.', 'A lens replacement operation. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nhỏ thuốc tê vào mắt', 'Numb the eye with drops') },
              { text: q('Rạch một đường rất nhỏ ở rìa giác mạc', 'Make a tiny cut at the edge of the cornea') },
              { text: q('Tán vụn phần đục rồi hút ra', 'Break up the cloudy part and suck it out') },
              { text: q('Luồn kính mềm gập đôi vào, nó tự mở ra', 'Slip in a soft folded lens, which opens by itself') }
            ],
            wrongFeedback: q('Phải dọn chỗ xong thì cái mới mới vào được.', 'The space must be cleared before the new one goes in.'),
            hint: q('Tê, rạch, hút, đặt.', 'Numb, cut, suck, place.'),
            explain: q('Vì kính gập lại được nên đường rạch chỉ cần rất ngắn.', 'Since the lens folds, a very short cut will do.')
          },
          mc('b11ct-p6', 'compute',
            q('Hồi xưa mổ phải rạch 12 mm. Bây giờ chỉ rạch 2,4 mm. Đường rạch hồi xưa dài gấp mấy lần?', 'Surgery once needed a 12 mm cut. Now 2.4 mm will do. How many times longer was the old cut?'),
            [
              [q('5 lần', '5 times'), q('Hỏi gấp mấy lần thì làm phép chia.', '“How many times” calls for division.'), true],
              [q('9,6 lần', '9.6 times'), q('Đó là dài hơn bao nhiêu mm.', 'That is how many mm longer.')],
              [q('28,8 lần', '28.8 times'), q('Nhân lên thì ra cái gì?', 'What would multiplying mean?')],
              [q('0,2 lần', '0.2 times'), q('Con chia ngược rồi.', 'You divided the wrong way round.')]
            ],
            q('Đường rạch ngắn thì mau lành, nhiều khi không cần khâu.', 'A short cut heals sooner, often without stitches.'),
            { svg: figP6, alt: q('Hai đường dài ngắn khác nhau.', 'Two lines of different lengths.') })
        ]
      },
      apply: {
        intro: q('Lọ thuốc trên mạng, vách kính phòng tắm, và cái bậc thềm.', 'Online eye drops, a misty shower wall and a doorstep.'),
        questions: [
          mc('b11ct-a1', 'real-world',
            q('Trên mạng rao thuốc nhỏ “tan cườm, khỏi cần mổ”. Ông ngoại định đặt mua. Con nói gì?', 'An online advert sells drops that “melt cataracts, no surgery needed”. Grandpa is about to order. What do you say?'),
            [
              [q('Khoan mua ông ơi, chưa có thuốc nhỏ nào làm được vậy; mình đi khám mắt', 'Wait, Grandpa: no eye drops can do that yet; let us see an eye doctor'), q('Tiền đó để dành đi khám thì có lợi hơn.', 'That money does more good at a clinic.'), true],
              [q('Mua một chai xài thử', 'Try one bottle'), q('Thử nhầm thuốc trong mắt thì sao?', 'What if the drops do harm?')],
              [q('Mua loại mắc tiền nhất', 'Buy the dearest one'), q('Mắc tiền có nghĩa là có tác dụng không?', 'Does dear mean effective?')],
              [q('Lấy thuốc đó nhỏ vào cặp mắt kính cho kính sáng lên', 'Put the drops on his glasses to brighten them up'), q('Chỗ đục có nằm trên mắt kính không?', 'Is the cloudy bit on the glasses?')]
            ],
            q('Vài loại có corticoid bán chui: xài lâu dễ tăng áp lực trong mắt và đục thêm.', 'Some shady drops hold steroids: long use can raise eye pressure and cloud the lens more.'),
            { svg: figA1, alt: q('Một chai thuốc nhỏ mắt.', 'A bottle of eye drops.') }),
          mc('b11ct-a2', 'connect',
            q('Tắm nước nóng, vách kính bám đầy hơi nước. Đèn vẫn sáng, mà người đứng sau vách chỉ còn cái bóng nhoè. Giống điều gì trong bài?', 'After a hot shower the glass wall is covered in mist. The lamp still shines through, but a person behind it is a smudge. What in the lesson is this like?'),
            [
              [q('Con ngươi thu nhỏ lại mỗi khi mình bước ra ngoài nắng gắt', 'A pupil shrinking whenever we step out into the strong midday sun'), q('Vách kính có thu nhỏ lại không?', 'Does the glass wall shrink?')],
              [q('Kính mềm mở ra trong mắt', 'A soft lens opening in the eye'), q('Trên vách có gì mở ra không?', 'Is anything opening on the wall?')],
              [q('Võng mạc nhận hình', 'The retina catching a picture'), q('Cái vách nhận hình hay cản hình?', 'Does the wall catch the image or spoil it?')],
              [q('Mấy cục đạm làm hình nhoè dù ánh sáng vẫn vào', 'Protein lumps blurring the picture though light still gets in'), q('Giọt nước li ti cũng hất ánh sáng lung tung.', 'Tiny drops also knock light about.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: hơi nước lấy khăn lau là sạch, còn chỗ đục nằm bên trong mắt, không lau được.', 'The picture breaks at one point: mist wipes off with a towel, but the cloudiness is inside the eye.'),
            { svg: figA2, alt: q('Bóng người sau vách kính mờ.', 'A figure behind misty glass.') }),
          {
            id: 'b11ct-a3', type: 'open', kind: 'explain',
            prompt: q('Hôm qua ông ngoại vấp bậc thềm. Ông dặn: “Đừng nói ai nghe, ông sợ mổ mắt lắm.” Con làm gì?', 'Yesterday Grandpa tripped on the doorstep. He says, “Do not tell anyone. I am afraid of eye surgery.” What do you do?'),
            figure: { svg: figA3, alt: q('Ông đứng gần bậc thềm.', 'Grandpa near the steps.') },
            points: [
              q('Vẫn nói cho ba mẹ biết, vì ông có thể té nặng hơn.', 'Tell my parents anyway: the next fall could be worse.'),
              q('Sợ là bình thường. Rủ ông đi khám trước, chưa quyết gì hết.', 'Fear is normal. Suggest a check first, with nothing decided.'),
              q('Bật đèn sáng, dọn lối đi, dán vạch màu ở bậc thềm.', 'Bright lights, a clear path, coloured tape on the step.')
            ],
            model: q('Con nói: “Ông sợ thì con hiểu. Nhưng chuyện ông té con phải nói với ba mẹ, tại con thương ông.” Con rủ ông đi đo mắt trước, muốn hỏi gì cứ hỏi bác sĩ. Ở nhà, con dán vạch vàng lên bậc thềm, nhờ ba mẹ thay bóng đèn sáng hơn và dẹp dép khỏi lối đi.', 'I say, “I understand you are scared. But I have to tell Mum and Dad about the fall, because I love you.” I suggest just an eye test first, where he can ask the doctor anything. At home I put yellow tape on the step, ask my parents for a brighter bulb and clear shoes from the path.'),
            explain: q('Có chuyện giữ kín được. Chuyện nguy hiểm thì phải nói cho người lớn biết.', 'Some things can stay secret. Danger must be told to an adult.')
          }
        ],
        mission: q('Ngồi yên ở bàn, giơ một miếng nilon mờ trước mắt, cách một gang tay. Thử đọc chữ nhỏ, rồi chữ to, rồi bật đèn sáng thêm. Cái nào giúp nhiều nhất? Đoán trước nha. Đừng đi lại lúc đang nhìn qua nilon, đừng trùm nilon lên mặt.', 'Sit still at a table and hold a piece of cloudy plastic a hand’s width from your eyes. Try small print, then large print, then a brighter lamp. Which helps most? Guess first. Do not walk while looking through it, and never cover your face with plastic.')
      },
      review: {
        cards: [
          { id: 'b11ct-r1', front: q('Thuỷ tinh thể nằm ở đâu?', 'Where is the lens?'), back: q('Sau con ngươi, trong mắt.', 'Behind the pupil, inside the eye.') },
          { id: 'b11ct-r2', front: q('Vì sao nó đục?', 'Why does it cloud?'), back: q('Chất đạm hỏng và vón cục.', 'Its proteins fail and clump.') },
          { id: 'b11ct-r3', front: q('Vì sao đèn có quầng?', 'Why do lamps have rings?'), back: q('Ánh sáng bị tán xạ.', 'The light is scattered.') },
          { id: 'b11ct-r4', front: q('Chữa bằng cách nào?', 'How is it treated?'), back: q('Mổ thay thấu kính nhân tạo.', 'Surgery with an artificial lens.') },
          { id: 'b11ct-r5', front: q('Khi nào phải đi cấp cứu mắt?', 'When is an eye an emergency?'), back: q('Mất thị lực đột ngột, hoặc đau dữ.', 'Sudden sight loss or fierce pain.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
