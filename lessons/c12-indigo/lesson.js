/* Lesson: c12-indigo — Nhuộm chàm và vì sao có màu (Hoá học 12, amine và oxi hoá khử, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-indigo/vat-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', DY = '#1d4ed8', LK = '#d9f99d', OR = '#ea580c';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function arrow(x, y, w, c) { return path('M' + x + ',' + y + ' H' + (x + w) + ' M' + (x + w - 7) + ',' + (y - 7) + ' L' + (x + w) + ',' + y + ' L' + (x + w - 7) + ',' + (y + 7), c || INK, 3); }
  function vat(x, c) { return rect(x, 50, 52, 42, c, 5); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(rect(58, 40, 40, 50, LK, 2) + arrow(108, 64, 22, INK) + rect(142, 40, 40, 50, DY, 2) + sep(204) + big(302, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSolid = centred(rect(58, 40, 52, 52, '#e0f2fe', 5) + '<circle cx="70" cy="84" r="4" fill="' + DY + '"/><circle cx="82" cy="84" r="4" fill="' + DY + '"/><circle cx="94" cy="84" r="4" fill="' + DY + '"/><circle cx="76" cy="75" r="4" fill="' + DY + '"/><circle cx="88" cy="75" r="4" fill="' + DY + '"/>', 116);
  var figVat = centred(vat(58, LK) + path('M54,46 H114', INK, 5), 116);
  var figAir = centred(rect(58, 40, 36, 52, DY, 2) + ball(120, 58, 9, '#fca5a5') + ball(136, 58, 9, '#fca5a5'), 99);

  /* learning part 2 */
  var figChain = centred(path('M58,76 L74,54 L90,76 L106,54 L122,76', DY, 5) + path('M64,82 L75,67 M96,82 L107,67', DY, 3), 110);
  var figCut = centred(path('M58,76 L74,54 L84,68', '#a3a323', 5) + path('M100,68 L110,54 L126,76', '#a3a323', 5) + path('M88,48 L96,84', RD, 3), 108);
  var figAzo = centred(big(68, 74, 'N', INK, 30) + path('M88,58 H108 M88,68 H108', RD, 4) + big(128, 74, 'N', INK, 30), 102);

  /* learning part 3 */
  var figYarn = centred(ball(86, 65, 26, DY) + '<circle cx="86" cy="65" r="15" fill="#fff"/>', 114);
  var figWaste = centred(path('M56,56 Q68,48 80,56 Q92,64 104,56 Q114,50 122,56', DY, 5) + path('M60,80 Q74,68 90,80 Q74,92 60,80 M90,80 L102,72 V88 Z', INK, 3), 111);

  /* questions */
  var figC1 = card(vat(58, LK) + path('M84,44 V30 M77,37 L84,45 L91,37', INK, 3) + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figC2 = card(path('M58,46 L72,38 Q84,48 96,38 L110,46 L104,58 L98,55 V92 H70 V55 L64,58 Z', DY, 4) + '<circle cx="84" cy="74" r="8" fill="#e5e7eb"/>' + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP1 = card('<path d="M58,88 Q84,48 110,88 Z" fill="' + DY + '" stroke="' + INK + '" stroke-width="3"/>' + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP2 = card(vat(58, '#fff') + ball(72, 40, 5, '#fff') + ball(86, 36, 6, '#fff') + ball(99, 41, 5, '#fff') + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figP3 = card(rect(58, 40, 52, 52, '#fff', 2) + path('M84,48 L98,66 L84,84 L70,66 Z', '#d97706', 5) + sep(132) + big(266, 84, '?', RED, 54), 126);
  var figP4 = card(rect(66, 34, 36, 58, '#fff', 4) + path('M74,50 H94 M74,62 H94 M74,74 H88', INK, 3) + sep(122) + big(261, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(58, 44, 56, 44, '#fff', 2) + path('M58,58 H114 M58,73 H114', '#94a3b8', 2) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figA1 = card('<path d="M66,34 H106 L112,94 H92 L86,56 L80,94 H60 Z" fill="' + DY + '" stroke="' + INK + '" stroke-width="3"/>' + sep(134) + big(267, 84, '?', RED, 54), 126);
  var figA2 = card(rect(58, 56, 56, 34, '#fbcfe8', 5) + path('M58,50 V56 M114,50 V56', INK, 3) + sep(136) + big(268, 84, '?', RED, 54), 126);
  var figA3 = card(ball(74, 48, 10, '#fed7aa') + rect(63, 62, 22, 32, DY, 7) + path('M100,92 Q108,86 116,92 Q124,98 132,92', '#38bdf8', 4) + rect(100, 56, 26, 22, LK, 3) + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figSummary = centred(vat(58, LK) + arrow(120, 70, 22, INK) + rect(154, 40, 36, 52, DY, 2), 76);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-indigo',
    version: 1,
    minutes: 45,
    summary: q('Chàm xanh không tan. Chất khử đưa nó về dạng tan, vàng nhạt, để ngấm vào sợi. Gặp oxygen, nó xanh trở lại và kẹt trong vải.', 'Blue indigo will not dissolve. A reducing agent makes a pale, soluble form that soaks into fibre. Oxygen turns it blue again, trapped in the cloth.'),
    terms: [q('chàm', 'indigo'), q('chất khử', 'reducing agent'), q('chất mang màu', 'chromophore'), q('thuốc nhuộm azo', 'azo dye')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Đông Phong', verified: '2026-12-27', title: q('Quy trình nhuộm chàm thủ công tại Sa Pa', 'Dyeing with indigo by hand in Sa Pa (Vietnamese)'), url: 'https://www.youtube.com/watch?v=qKlH9HdAbLk' },
      { kind: 'video', lang: 'en', source: 'Maiwa', verified: '2026-12-27', title: q('Phim tài liệu: chàm, thế giới màu xanh (tiếng Anh)', 'Indigo: A World of Blue, a documentary'), url: 'https://www.youtube.com/watch?v=7mVyv92ycYg' }
    ],
    steps: {
      hook: {
        scenario: q('Ở Sa Pa, con xem một người thợ nhúng vải trắng vào thùng chàm. Vải nhấc lên màu vàng xanh như lá non. Treo ngoài gió vài phút, nó hoá xanh lam trước mắt con.', 'In Sa Pa you watch a dyer dip white cloth into an indigo vat. It comes up yellow-green like a young leaf. Hung in the breeze, within minutes it turns blue before your eyes.'),
        prompt: q('Điều gì làm nó đổi màu?', 'What changed its colour?'),
        figure: { svg: figHook, alt: q('Tấm vải trước và sau.', 'The cloth before and after.') },
        options: [
          { text: q('Vải khô đi nên màu đậm lên', 'It dried, so the colour deepened') },
          { text: q('Ánh nắng làm chín màu', 'Sunlight ripened the colour') },
          { text: q('Nó gặp oxygen trong gió', 'It met oxygen in the breeze') }
        ],
        answer: 2,
        reveal: q('Vải còn ướt sũng mà đã xanh rồi, nên không phải do khô. Treo trong bóng râm nó cũng xanh, nên không phải do nắng. Chỉ cần oxygen của không khí chạm vào, chất màu đang tan trong sợi vải lập tức đổi thành chất khác: những hạt xanh lam không tan nữa.', 'It turns blue while still dripping wet, so drying is not the reason. It turns blue in the shade, so the Sun is not either. Once oxygen in the air touches it, the dye dissolved in the fibres becomes another substance: blue specks that no longer dissolve.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-indigo/vat-lab',
        tasks: [
          { id: 'c12ix-t1', auto: true, text: q('Mở Chàm đang ở dạng nào. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which form is it in. Get 4 cases right on the first guess.') },
          { id: 'c12ix-t2', auto: true, text: q('Mở Đổi màu vì sao. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Why the colour changes. Get 4 cases right on the first guess.') },
          { id: 'c12ix-t3', auto: false, text: q('Nhỏ vài giọt nước lên quần jean cũ, lấy khăn giấy trắng chà mạnh. Khăn có màu không? Thử với áo thun màu. Kể rồi đánh dấu.', 'Drip water on old jeans and rub hard with white tissue. Any colour on it? Try a coloured T-shirt. Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Tan để vào, rắn để ở lại', 'Dissolve to get in, solid to stay'), items: [
              { svg: figSolid, alt: q('Hạt xanh lắng dưới đáy.', 'Blue specks at the bottom.'), text: q('**Chàm xanh** không tan trong nước: các phân tử **nắm chặt nhau** bằng **liên kết hydrogen**.', '**Blue indigo** does not dissolve: its molecules **hold each other tightly** by **hydrogen bonds**.') },
              { svg: figVat, alt: q('Thùng ủ có nắp.', 'A covered vat.'), text: q('Trong thùng ủ, **chất khử** cho nó thêm hydrogen. Nhờ **nước tro có tính kiềm**, nó **tan ra**, màu vàng nhạt.', 'In the vat a **reducing agent** adds hydrogen to it. In **alkaline ash water** it **dissolves**, pale yellow.') },
              { svg: figAir, alt: q('Vải xanh và oxygen.', 'Blue cloth and oxygen.'), text: q('Vải nhấc lên, **oxygen** lấy lại hydrogen. Chàm **xanh trở lại, không tan**, nằm **kẹt trong sợi**.', 'Lifted out, **oxygen** takes the hydrogen back. The dye is **blue and insoluble again**, **trapped in the fibre**.') }
          ] },
          { type: 'check', question: mc('c12ix-c1', 'predict',
            q('Vải nhúng một lần chỉ xanh nhạt. Muốn xanh gần như đen, người thợ nên làm gì?', 'One dip gives just pale blue. To get a blue that is almost black, what should the dyer do?'),
            [
              [q('Ngâm vải một lần thật lâu, suốt cả tuần trong thùng đậy kín, không nhấc lên lần nào', 'Leave the cloth in the covered vat for one whole week without ever lifting it out'), q('Ngâm mãi thì chàm có hoá hạt để ở lại không?', 'Without air, does any dye turn solid and stay?')],
              [q('Nhúng, phơi gió, nhúng lại, nhiều lần', 'Dip, air, dip again, many times'), q('Mỗi lượt thêm một lớp hạt nằm lại.', 'Each round leaves another layer behind.'), true],
              [q('Đun sôi thùng chàm', 'Boil the vat'), q('Đun sôi thì vi khuẩn trong thùng ra sao?', 'What becomes of the bacteria in the vat?')],
              [q('Phơi vải giữa trưa nắng thật gắt liền mấy ngày để cho màu tự nó đậm lên dần', 'Leave the cloth in fierce midday sun for days, so that the colour deepens by itself'), q('Nắng gắt làm màu đậm lên hay bạc đi?', 'Does strong sun deepen colours, or fade them?')]
            ],
            q('Vải chàm đẹp có khi phải nhúng mấy chục lượt, kéo dài hàng tuần. Vì vậy một tấm vải làm tay rất quý.', 'Fine indigo cloth may take dozens of dips over weeks. That is why handmade cloth is so prized.'),
            { svg: figC1, alt: q('Thùng nhuộm.', 'A dye vat.') }) },
          { type: 'chain', title: q('Vì sao có màu', 'Why it has colour'), items: [
              { svg: figChain, alt: q('Mạch gấp khúc xen kẽ.', 'A zigzag of alternating bonds.'), text: q('Phân tử chàm có mạch **liên kết đôi, đơn xen kẽ**. Mạch ấy hút **ánh sáng cam, đỏ**, nên mắt thấy **xanh lam**.', 'Indigo has a run of **alternating double and single bonds**. It absorbs **orange and red light**, so we see **blue**.') },
              { svg: figCut, alt: q('Mạch bị ngắt ở giữa.', 'The run broken in the middle.'), text: q('Ở dạng tan, mạch xen kẽ **bị ngắt ngắn**. Nó không hút ánh sáng đỏ nữa nên **nhạt màu**.', 'In the dissolved form the run is **cut short**. It no longer absorbs red light, so it looks **pale**.') },
              { svg: figAzo, alt: q('Hai chữ N nối đôi.', 'Two Ns joined by a double bond.'), text: q('Nhiều thuốc nhuộm ngày nay là **azo**, mang nhóm **–N=N–**, làm từ **aniline**. Đỏ, cam, vàng đều có.', 'Many modern dyes are **azo** dyes with an **–N=N–** group, made from **aniline**: reds, oranges and yellows.') }
          ] },
          { type: 'check', question: mc('c12ix-c2', 'explain',
            q('Một giọt nước tẩy văng vào áo màu, chỗ đó thành đốm trắng, giặt cách nào cũng không xanh lại. Vì sao?', 'A drop of bleach lands on a coloured shirt. The spot goes white and no wash brings the blue back. Why?'),
            [
              [q('Nước tẩy sơn màu trắng lên', 'Bleach paints it white'), q('Nước tẩy trong chai có màu trắng không?', 'Is the bleach in the bottle white?')],
              [q('Màu trốn vào trong sợi', 'The colour hides inside'), q('Cắt sợi vải ra thì có thấy màu xanh không?', 'Would you find blue if you cut the thread?')],
              [q('Nó phá hỏng phần phân tử tạo ra màu', 'It wrecks the part of the molecule that makes colour'), q('Phân tử gãy rồi thì gió cũng không nối lại được.', 'Once broken, air cannot mend it.'), true],
              [q('Nó đẩy hết chất màu sang những chỗ vải khác ở chung quanh đốm trắng đó', 'It pushes all of the dye out into the other parts of the cloth around the white spot'), q('Quanh đốm trắng có đậm màu hơn không?', 'Is the cloth round the spot darker?')]
            ],
            q('Nước tẩy còn làm bỏng da và hại mắt. Đừng bao giờ trộn nó với giấm hay nước rửa bồn cầu: sinh ra khí chlorine độc.', 'Bleach also burns skin and harms eyes. Never mix it with vinegar or toilet cleaner: that gives off poisonous chlorine.'),
            { svg: figC2, alt: q('Chiếc áo có đốm trắng.', 'A shirt with a white spot.') }) },
          { type: 'chain', title: q('Quần jean và dòng sông', 'Jeans and rivers'), items: [
              { svg: figYarn, alt: q('Sợi có vỏ xanh, lõi trắng.', 'A yarn, blue outside and white inside.'), text: q('Sợi jean chỉ xanh **lớp ngoài**, lõi vẫn **trắng**. Mặc lâu, lớp ngoài mòn đi, quần **bạc màu** rất riêng.', 'Denim yarn is blue on its **outer layer** with a **white** core. As that wears off, jeans **fade** in their own way.') },
              { svg: figWaste, alt: q('Dòng nước màu và con cá.', 'Coloured water and a fish.'), text: q('Nước thải nhuộm **che ánh sáng** và lấy mất **oxygen** của sông. Nhà máy **phải xử lý** trước khi xả.', 'Dye waste **blocks light** and robs a river of **oxygen**. Factories **must treat it** before release.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Lá chàm tươi chưa có màu xanh: nó chứa một chất khác, ngâm nước rồi mới biến thành chàm.', 'Fresh leaves are not yet blue: they hold another substance that becomes indigo after soaking.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: lúc này chàm đang tan hay đang là hạt?', 'Ask: is the dye dissolved now, or is it solid specks?') },
        keyPoints: [
          { svg: figVat, alt: q('Thùng ủ.', 'A vat.'), text: q('Chất khử làm chàm tan ra, vàng nhạt.', 'A reducing agent makes indigo dissolve, pale yellow.') },
          { svg: figAir, alt: q('Vải gặp oxygen.', 'Cloth meeting oxygen.'), text: q('Gặp oxygen, chàm xanh lại và kẹt trong sợi.', 'Oxygen turns it blue and traps it in the fibre.') },
          { svg: figChain, alt: q('Mạch xen kẽ.', 'An alternating run.'), text: q('Mạch nối đôi, đơn xen kẽ dài tạo ra màu.', 'A long run of alternating bonds gives colour.') }
        ],
        links: [
          { lesson: 'c12-amine', note: q('Con đã biết aniline làm ra muối diazonium. Bài này xem từ đó ra thuốc nhuộm azo, và so với chàm từ lá cây.', 'You know aniline gives diazonium salts. This lesson sees azo dyes come from them, beside indigo from leaves.') }
        ]
      },
      practice: {
        questions: [
          mc('c12ix-p1', 'find-error',
            q('Bạn con định làm nhanh: “Mua bột chàm xanh, khuấy vào thau nước, nhúng áo vào là xong!” Nhầm ở đâu?', 'Your friend has a shortcut: “Buy blue indigo powder, stir it into water, dip the shirt, done!” Where is the slip?'),
            [
              [q('Phải dùng nước đá thật lạnh thì bột chàm mới chịu bám chặt vào từng sợi vải', 'It takes ice-cold water before the powder will grip every thread of the cloth tightly'), q('Lạnh thì đa số chất dễ tan hơn hay khó hơn?', 'Do most solids dissolve better in the cold?')],
              [q('Không nhầm, khuấy lâu là được', 'No slip, just stir for longer'), q('Khuấy cát lâu thì cát có tan không?', 'Does sand dissolve if stirred long enough?')],
              [q('Bột chàm chỉ nhuộm được giấy', 'Indigo powder dyes just paper'), q('Quần jean làm bằng giấy sao?', 'Are jeans made of paper?')],
              [q('Bột ấy không tan nên chỉ dính hờ, giặt là trôi', 'The powder does not dissolve, so it sits loosely and washes off'), q('Muốn vào được sợi thì phải tan trước đã.', 'To enter the fibre it must dissolve first.'), true]
            ],
            q('Người thợ mất nhiều ngày ủ thùng chính là để làm bước này. Thùng khoẻ có mùi nồng và nước ngả vàng xanh.', 'Dyers spend days feeding a vat for this very step. A healthy vat smells strong and looks yellow-green.'),
            { svg: figP1, alt: q('Đống bột chàm.', 'A heap of indigo powder.') }),
          mc('c12ix-p2', 'what-if',
            q('Nếu ai đó nghịch, sục không khí vào thùng chàm suốt một buổi thì sao?', 'What if someone fooled about and bubbled air through the vat for a whole morning?'),
            [
              [q('Vải nhuộm ra đẹp hơn', 'The cloth comes out better'), q('Chàm hoá hạt sớm quá thì có vào sợi được không?', 'If it turns solid early, can it enter the fibre?')],
              [q('Thùng chàm bốc cháy', 'The vat catches fire'), q('Có gì ở đây nóng lên tới mức cháy không?', 'Is anything here hot enough to burn?')],
              [q('Chàm hoá hạt, lắng xuống đáy, vải không ăn màu', 'The dye turns to specks and sinks; cloth takes no colour'), q('Oxygen làm xong việc trước khi vải kịp nhúng.', 'Oxygen did its job before the cloth went in.'), true],
              [q('Không có gì xảy ra vì không khí với nước trong thùng chẳng bao giờ gặp được nhau cả', 'Nothing happens, as air and the water in a vat can never really meet each other at all'), q('Cá trong bể thở bằng gì?', 'What do fish in a tank breathe?')]
            ],
            q('Vì vậy thợ nhúng vải thật nhẹ tay, không quậy bọt, xong thì đậy nắp. Lỡ hỏng thì ủ lại vài ngày, thùng có thể hồi.', 'That is why dyers lower cloth gently, avoid froth, and cover the vat. If spoiled, a few days of feeding may bring it back.'),
            { svg: figP2, alt: q('Thùng sủi bọt.', 'A frothing vat.') }),
          mc('c12ix-p3', 'explain',
            q('Trước khi nhuộm, người Mông vẽ hoa văn lên vải trắng bằng sáp ong nóng chảy. Nhuộm xong, luộc vải, hoa văn hiện ra màu trắng. Vì sao?', 'Before dyeing, Hmong artists draw patterns on white cloth with melted beeswax. After dyeing they boil it, and the pattern shows white. Why?'),
            [
              [q('Vì sáp ong vốn màu trắng, nó nhuộm luôn màu trắng vào vải ở những nét vẽ', 'Because beeswax itself is white and dyes its own white colour into the cloth along the lines'), q('Vải trước khi vẽ màu gì?', 'What colour was the cloth before?')],
              [q('Vì nước nhuộm không thấm qua sáp', 'Because the dye bath cannot soak through wax'), q('Luộc thì sáp chảy ra, để lộ vải chưa nhuộm.', 'Boiling melts the wax and bares undyed cloth.'), true],
              [q('Vì ong ăn mất màu chàm', 'Because bees eat the indigo'), q('Có con ong nào trong thùng không?', 'Are there bees in the vat?')],
              [q('Vì luộc làm phai hết chàm', 'Because boiling strips indigo'), q('Nền vải chung quanh có phai không?', 'Did the background fade?')]
            ],
            q('Sáp giống nến: không ưa nước. Kĩ thuật này gọi là batik, nhiều dân tộc trên thế giới cùng nghĩ ra.', 'Wax is like a candle: it shuns water. The method is called batik, and many peoples came up with it.'),
            { svg: figP3, alt: q('Hoa văn vẽ sáp trên vải.', 'A wax pattern on cloth.') }),
          {
            id: 'c12ix-p4', type: 'numeric', kind: 'compute',
            prompt: q('Phơi vải: 2 mol chàm dạng tan phản ứng với 1 mol O₂, tạo ra 2 mol chàm xanh (M = 262 g/mol). Để có 5,24 g chàm xanh, cần bao nhiêu gam O₂?', 'Airing the cloth: 2 mol of dissolved indigo react with 1 mol of O₂ to give 2 mol of blue indigo (262 g/mol). For 5.24 g of blue indigo, how many grams of O₂ are needed?'),
            figure: { svg: figP4, alt: q('Phiếu tính.', 'A worksheet.') },
            answer: 0.32, tolerance: 0, unit: q('gam', 'grams'),
            commonErrors: [
              { value: 0.64, feedback: q('Con lấy tỉ lệ một – một. Đọc lại hệ số của O₂.', 'You used one to one. Read the number before O₂ again.') },
              { value: 1.28, feedback: q('Con đảo tỉ lệ. Chất nào có ít mol hơn?', 'You flipped the ratio. Which has fewer moles?') }
            ],
            wrongFeedback: q('Tìm số mol chàm xanh trước.', 'Find the moles of blue indigo first.'),
            hint: q('5,24 : 262 = 0,02 mol, vậy O₂ là 0,01 mol.', '5.24 ÷ 262 = 0.02 mol, so O₂ is 0.01 mol.'),
            explain: q('0,01 × 32 = 0,32 gam. Ít xíu, nên phơi gió là đủ, chẳng cần máy móc gì.', '0.01 × 32 = 0.32 grams. So little that a breeze is enough; no machine needed.')
          },
          {
            id: 'c12ix-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lá chàm tới tấm vải xanh, người thợ làm gì trước, gì sau? Xếp thứ tự.', 'From indigo leaves to blue cloth, what comes first and what comes next? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ngâm lá trong nước để chất màu thôi ra', 'Soak the leaves so the colouring seeps out') },
              { text: q('Ủ kín với nước tro cho chàm chuyển sang dạng tan', 'Ferment, covered, with ash water until the dye dissolves') },
              { text: q('Nhúng vải cho nước nhuộm ngấm vào sợi', 'Dip the cloth so the liquid soaks into the fibres') },
              { text: q('Nhấc vải lên, phơi gió cho hoá xanh', 'Lift the cloth and air it until it turns blue') }
            ],
            wrongFeedback: q('Chưa tan thì chưa ngấm được.', 'What has not dissolved cannot soak in.'),
            hint: q('Ngâm, ủ, nhúng, phơi.', 'Soak, ferment, dip, air.'),
            explain: q('Người xưa chưa biết oxygen là gì. Họ thử đi thử lại qua nhiều đời mà ra đúng quy trình này.', 'People long ago had never heard of oxygen. They reached this very method by trial over many generations.')
          },
          mc('c12ix-p6', 'compute',
            q('Tấm vải nặng 400 g. Muốn xanh thẫm thì chàm bám vào phải bằng 6% khối lượng vải. Mỗi lần nhúng bám thêm 3 g. Phải nhúng mấy lần?', 'A cloth weighs 400 g. For deep blue, the dye on it must be 6% of the cloth’s mass. Each dip adds 3 g. How many dips are needed?'),
            [
              [q('8 lần', '8 dips'), q('6% của 400 là 24, chia cho 3.', '6% of 400 is 24; divide by 3.'), true],
              [q('24 lần', '24 dips'), q('Đó là số gam chàm. Mỗi lần được mấy gam?', 'That is grams of dye. How many come per dip?')],
              [q('18 lần', '18 dips'), q('Con nhân hai số trong đề. Còn 400 g thì sao?', 'You multiplied two numbers. What about the 400 g?')],
              [q('2 lần', '2 dips'), q('Con chia 6 cho 3. Số 6 ấy là phần trăm của cái gì?', 'You divided 6 by 3. That 6 is a percentage of what?')]
            ],
            q('Thật ra những lần sau bám ít hơn lần đầu, nên thợ phải nhúng nhiều hơn con số này.', 'In truth later dips add less than the first, so dyers need more than this.'),
            { svg: figP6, alt: q('Tấm vải gấp.', 'A folded cloth.') })
        ]
      },
      apply: {
        intro: q('Chiếc quần jean mới, khuôn rau câu, và thùng chàm bên suối.', 'New jeans, a jelly mould, and a vat by the stream.'),
        questions: [
          mc('c12ix-a1', 'real-world',
            q('Con có quần jean mới, xanh thẫm. Mẹ sắp giặt chung một mẻ với áo đi học trắng. Con nói gì?', 'You have new, deep blue jeans. Mum is about to wash them with your white school shirts. What do you say?'),
            [
              [q('Giặt riêng mấy lần đầu, lộn trái, nước lạnh', 'Wash them apart the first few times, inside out, cold'), q('Chàm dư bám hờ sẽ ra nước trong mấy lần này.', 'Loose extra dye comes out in these washes.'), true],
              [q('Cứ giặt chung vì chàm không tan trong nước nên chẳng thể nào dính sang áo được', 'Wash them together, since indigo does not dissolve and so could never reach the shirts'), q('Hạt li ti trôi trong nước rồi bám đi đâu?', 'Where do tiny floating specks end up?')],
              [q('Đổ thêm nước tẩy cho sạch', 'Add some bleach to clean them'), q('Nước tẩy làm gì với màu của quần?', 'What would bleach do to the jeans?')],
              [q('Giặt nước thật nóng cho khỏi phai', 'Use very hot water to stop fading'), q('Nước nóng giữ màu hay làm màu ra nhanh?', 'Does hot water hold dye, or loosen it?')]
            ],
            q('Giặt ít lần hơn thì quần bền màu, lại đỡ tốn nước. Dính bẩn một chỗ thì chùi chỗ đó thôi.', 'Washing less often keeps the colour and saves water. For one dirty mark, clean just that mark.'),
            { svg: figA1, alt: q('Quần jean mới.', 'New jeans.') }),
          mc('c12ix-a2', 'connect',
            q('Đổ rau câu nóng còn lỏng vào khuôn, nó chảy đầy mọi ngóc ngách. Nguội đi, nó đông lại, úp khuôn cũng không chảy ra. Giống điều gì trong bài?', 'Hot liquid jelly poured into a mould fills every corner. Cooled, it sets, and does not run out even upside down. What in the lesson is this like?'),
            [
              [q('Nước tẩy làm trắng áo', 'Bleach whitening a shirt'), q('Rau câu đông lại thì có mất màu không?', 'Does jelly lose its colour when it sets?')],
              [q('Đầu gối quần bị bạc', 'Jeans fading at the knees'), q('Ở đây có gì bị cọ mòn không?', 'Is anything being rubbed away?')],
              [q('Vẽ sáp ong lên vải', 'Drawing on cloth with beeswax'), q('Khuôn có ngăn rau câu chảy vào không?', 'Does the mould keep the jelly out?')],
              [q('Chàm chui vào sợi lúc còn tan, rồi hoá hạt và kẹt lại trong đó', 'Indigo slips into the fibre while dissolved, then turns solid and is trapped'), q('Vào lúc lỏng, ở lại lúc rắn.', 'In while liquid, held once solid.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: rau câu đông vì nguội. Chàm hoá hạt vì gặp oxygen, trời nóng hay lạnh cũng vậy.', 'The picture breaks at one point: jelly sets by cooling. Indigo turns solid by meeting oxygen, in warm weather or cold.'),
            { svg: figA2, alt: q('Khuôn rau câu.', 'A jelly mould.') }),
          {
            id: 'c12ix-a3', type: 'open', kind: 'explain',
            prompt: q('Đi chơi vùng cao, con thấy một người thợ sắp đổ cả thùng chàm cũ xuống suối: “Cây cỏ cả mà, có sao đâu!” Con nói gì?', 'On a trip to the hills you see a dyer about to tip an old vat into a stream: “It is just plants, no harm!” What do you say?'),
            figure: { svg: figA3, alt: q('Người thợ bên bờ suối.', 'A dyer by a stream.') },
            points: [
              q('Khen nghề, nói lễ phép.', 'Praise the craft and speak politely.'),
              q('Nói: nước ấy hút hết oxygen, lại có vôi, cá ngạt.', 'Say it takes up oxygen and holds lime, so fish choke.'),
              q('Gợi ý: để lắng, dùng lại, hỏi cách xử lý.', 'Suggest settling it, reusing it, asking how to treat it.')
            ],
            model: q('Vải cô nhuộm đẹp quá, con thích lắm. Cô ơi, con mới học là nước trong thùng còn hút oxygen, lại có vôi nữa. Đổ xuống suối một lúc nhiều vậy thì cá dễ ngạt. Cô để cho nó lắng, phần cặn cô nhuộm tiếp được không ạ? Còn nước thì mình hỏi cán bộ xã xem đổ ở đâu.', 'Your cloth is beautiful; I love it. I have just learned that vat water still soaks up oxygen, and has lime in it too. That much at once could suffocate the fish. Could you let it settle and use the sludge again? And we could ask the local office where the water should go.'),
            explain: q('“Tự nhiên” không có nghĩa là vô hại. Đổ nhiều một chỗ thì nước vo gạo cũng làm cá chết ngạt.', '“Natural” does not mean harmless. Enough of it in one place, and even rice-washing water can suffocate fish.')
          }
        ],
        mission: q('Cùng người lớn nhuộm vải bằng vỏ hành tím, lá bàng hay củ nghệ. Nhuộm hai mảnh, giặt một mảnh năm lần rồi so. Màu nào bền, màu nào phai? Đoán xem chất nào chui được vào sợi.', 'With an adult, dye cloth with onion skins, tropical almond leaves or turmeric. Dye two pieces, wash one five times and compare. Which colours last? Guess which got inside the fibre.')
      },
      review: {
        cards: [
          { id: 'c12ix-r1', front: q('Vì sao phải ủ thùng chàm?', 'Why ferment the vat?'), back: q('Để chàm chuyển sang dạng tan được.', 'To turn indigo into a form that dissolves.') },
          { id: 'c12ix-r2', front: q('Vải hoá xanh nhờ gì?', 'What turns the cloth blue?'), back: q('Nhờ oxygen trong không khí.', 'Oxygen in the air.') },
          { id: 'c12ix-r3', front: q('Vì sao phân tử chàm có màu?', 'Why does indigo have colour?'), back: q('Mạch nối đôi, đơn xen kẽ hút ánh sáng cam, đỏ.', 'Alternating bonds absorb orange and red light.') },
          { id: 'c12ix-r4', front: q('Nhóm nào có trong thuốc nhuộm azo?', 'Which group do azo dyes carry?'), back: q('Nhóm –N=N–.', 'The –N=N– group.') },
          { id: 'c12ix-r5', front: q('Vì sao quần jean bạc màu?', 'Why do jeans fade?'), back: q('Chỉ lớp ngoài của sợi có màu, cọ thì mòn.', 'Just the outer layer is dyed, and it rubs off.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
