/* Lesson: b11-muscle — Co cơ, ATP và chuột rút (Sinh học 11, cảm ứng, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-muscle/arm-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', OR = '#ea580c', GY = '#94a3b8', PK = '#fb7185';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function leg(x) { return '<path d="M' + x + ',36 H' + (x + 22) + ' Q' + (x + 34) + ',56 ' + (x + 20) + ',80 L' + (x + 20) + ',84 H' + (x - 14) + ' V92 H' + (x + 26) + '" fill="#fed7aa" stroke="' + INK + '" stroke-width="3"/>'; }
  function arm(x, f, b) { return path('M' + x + ',72 H' + (x + 42) + ' L' + (x + 64) + ',42', '#cbd5e1', 9) + path('M' + (x + 4) + ',60 Q' + (x + 22) + ',44 ' + (x + 44) + ',58', f ? RD : '#fecaca', f ? 9 : 4) + path('M' + (x + 4) + ',84 Q' + (x + 22) + ',94 ' + (x + 40) + ',84', b ? RD : '#fecaca', b ? 9 : 4); }

  /* Hình trong phần Vì sao: dời dx sang phải cho nội dung nằm giữa khung. */
  function centred(inner, dx) { return card('<g transform="translate(' + dx + ' 0)">' + inner + '</g>', 126); }

  var figHook = card(leg(76) + path('M116,46 L126,40 M118,58 H130 M116,70 L126,76', RD, 4) + sep(148) + big(274, 84, '?', RED, 54), 126);

  /* learning part 1 */
  var figSlide = centred(path('M58,48 H92 M126,48 H160 M58,80 H92 M126,80 H160', BL, 5) + path('M80,64 H138', RD, 8) + path('M88,64 L82,54 M100,64 L94,54 M118,64 L124,54 M130,64 L136,54 M88,64 L82,74 M100,64 L94,74 M118,64 L124,74 M130,64 L136,74', RD, 3), 91);
  var figSignal = centred(path('M56,48 H92 L104,60', '#eab308', 5) + rect(108, 50, 48, 32, PK, 8) + '<circle cx="122" cy="60" r="4" fill="#fff"/><circle cx="136" cy="70" r="4" fill="#fff"/><circle cx="144" cy="58" r="4" fill="#fff"/>', 95);
  var figPull = centred(rect(76, 52, 54, 28, PK, 12) + path('M58,66 H72 M66,60 L73,66 L66,72 M148,66 H134 M140,60 L133,66 L140,72', INK, 4), 97);

  /* learning part 2 */
  var figAtp = centred(rect(60, 48, 46, 34, '#fff', 5) + rect(106, 58, 6, 14, INK, 1) + rect(66, 54, 24, 22, GN, 2, GN, 1), 114);
  var figLet = centred(path('M58,48 H126', BL, 5) + path('M66,86 H118', RD, 8) + path('M92,82 L84,64', RD, 5) + path('M108,72 V58', GN, 4), 108);
  var figFuels = centred(rect(60, 78, 14, 14, GN) + rect(84, 62, 14, 30, OR) + rect(108, 36, 14, 56, BL), 109);

  /* learning part 3 */
  var figCramp = centred(leg(76) + path('M116,46 L126,40 M118,58 H130 M116,70 L126,76', RD, 4), 104);
  var figGrow = centred(rect(58, 58, 30, 14, PK, 6) + path('M98,65 H114 M107,58 L115,65 L107,72', INK, 4) + rect(126, 48, 34, 34, PK, 14), 91);

  /* questions */
  var figC1 = card(rect(104, 34, 32, 58, '#d6b98c', 1) + '<circle cx="112" cy="64" r="4" fill="' + INK + '"/>' + path('M58,78 L78,84 L98,66', '#fdba74', 8) + sep(156) + big(278, 84, '?', RED, 54), 126);
  var figC2 = card('<path d="M58,66 Q82,42 116,62 L134,48 V84 L116,70 Q82,90 58,66 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/><circle cx="74" cy="62" r="3" fill="' + INK + '"/>' + sep(154) + big(277, 84, '?', RED, 54), 126);
  var figP1 = card(leg(76) + rect(114, 44, 32, 32, '#fff', 4) + path('M114,54 H146', RD, 4) + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figP2 = card('<path d="M88,88 Q52,62 62,46 Q76,32 88,48 Q100,32 114,46 Q124,62 88,88 Z" fill="' + PK + '" stroke="' + INK + '" stroke-width="3"/>' + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP3 = card(path('M58,84 H112 L118,54', '#fdba74', 9) + path('M108,42 H88 M95,35 L87,42 L95,49', BL, 4) + sep(142) + big(271, 84, '?', RED, 54), 126);
  var figP4 = card(path('M60,80 H146', '#cbd5e1', 9) + ball(60, 80, 7, '#fff') + path('M76,72 V42', RD, 6) + rect(130, 46, 24, 22, '#fde68a', 2) + sep(174) + big(287, 84, '?', RED, 54), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card('<path d="M86,38 L108,51 V77 L86,90 L64,77 V51 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="3"/>' + sep(130) + big(265, 84, '?', RED, 54), 126);
  var figA1 = card(ball(92, 58, 10, '#fed7aa') + path('M56,82 Q68,72 80,82 Q92,92 104,82 Q116,72 128,82', BL, 5) + path('M108,54 L120,36', '#fdba74', 6) + sep(148) + big(274, 84, '?', RED, 54), 126);
  var figA2 = card(path('M56,66 H146', '#b45309', 6) + ball(76, 50, 7, '#fed7aa') + ball(100, 50, 7, '#fed7aa') + ball(124, 50, 7, '#fed7aa') + sep(166) + big(283, 84, '?', RED, 54), 126);
  var figA3 = card(rect(64, 46, 40, 46, '#fff', 4) + rect(68, 34, 32, 10, INK, 2) + path('M64,62 H104 M64,78 H104', RD, 4) + sep(126) + big(263, 84, '?', RED, 54), 126);
  var figSummary = centred(path('M58,48 H92 M126,48 H160 M58,80 H92 M126,80 H160', BL, 5) + path('M80,64 H138', RD, 8) + path('M88,64 L82,54 M100,64 L94,54 M118,64 L124,54 M130,64 L136,54 M88,64 L82,74 M100,64 L94,74 M118,64 L124,74 M130,64 L136,74', RD, 3), 91);
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-muscle',
    version: 1,
    minutes: 45,
    summary: q('Myosin kéo actin trượt vào nhau nên cơ ngắn lại. Cơ chỉ kéo, không đẩy. Kéo và nhả đều cần ATP, calcium là tín hiệu mở.', 'Myosin pulls actin past it, so muscle shortens. Muscle pulls, never pushes. Pulling and letting go need ATP; calcium is the go signal.'),
    terms: [q('sợi actin và myosin', 'actin and myosin'), q('co cơ', 'muscle contraction'), q('cặp cơ đối kháng', 'antagonistic pair'), q('chuột rút', 'cramp')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ủa Tại Sao', verified: '2026-12-27', title: q('Tại sao hay bị chuột rút?', 'Why do we get cramps? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=AhIGoS1R7wA' },
      { kind: 'video', lang: 'en', source: 'TED-Ed', verified: '2026-12-27', title: q('Lí do bất ngờ khiến cơ bắp mỏi (tiếng Anh)', 'The surprising reason our muscles get tired'), url: 'https://www.youtube.com/watch?v=rLsimrBoYXc' }
    ],
    steps: {
      hook: {
        scenario: q('Nửa đêm con giật mình tỉnh dậy: bắp chân cứng như đá, đau điếng. Con đâu có định co chân.', 'At midnight you wake with a start: your calf is hard as a rock and terribly sore. You never meant to tense it.'),
        prompt: q('Chuyện gì đang xảy ra trong bắp chân?', 'What is going on in the calf?'),
        figure: { svg: figHook, alt: q('Bắp chân đau.', 'A painful calf.') },
        options: [
          { text: q('Xương bị lệch khỏi khớp', 'A bone has slipped') },
          { text: q('Máu trong bắp chân đông lại', 'The blood in it has clotted') },
          { text: q('Cơ co mà không chịu thả', 'The muscle tightened and will not let go') }
        ],
        answer: 2,
        reveal: q('Dây thần kinh cứ gửi lệnh co dồn dập nên các sợi cơ kéo mãi không nhả. Vì sao có lệnh ấy thì khoa học vẫn chưa thống nhất: cơ mỏi là nghi phạm chính, mất nước và muối đôi khi góp phần. Kéo giãn bắp chân thường làm nó thả ra sau một hai phút.', 'A nerve keeps firing off orders, so the fibres pull and never let go. Why it does so is not settled: tired muscle is the main suspect, and loss of water and salt sometimes plays a part. Stretching the calf usually frees it in a minute or two.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-muscle/arm-lab',
        tasks: [
          { id: 'b11mu-t1', auto: true, text: q('Mở Lấy sức ở đâu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Where the power comes from. Get 4 cases right on the first guess.') },
          { id: 'b11mu-t2', auto: true, text: q('Mở Cơ nào kéo. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Which muscle pulls. Get 4 cases right on the first guess.') },
          { id: 'b11mu-t3', auto: false, text: q('Đặt tay kia lên cánh tay. Gập khuỷu rồi duỗi khuỷu đẩy vào tường. Mỗi lần, bên nào cứng lên? Kể rồi đánh dấu.', 'Put one hand on your other upper arm. Bend the elbow, then straighten it against a wall. Which side hardens each time? Tell someone, then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bên trong một sợi cơ', 'Inside a muscle fibre'), items: [
              { svg: figSlide, alt: q('Sợi đỏ nằm giữa các sợi xanh.', 'A red strand among blue ones.'), text: q('Trong sợi cơ có hai loại sợi: **actin** mảnh, **myosin** dày. Đầu myosin **kéo actin trượt vào**: cơ **ngắn lại**.', 'A fibre has two kinds of strand: thin **actin** and thick **myosin**. Myosin heads **slide actin inward**: the muscle **shortens**.') },
              { svg: figSignal, alt: q('Dây thần kinh tới sợi cơ.', 'A nerve reaching a fibre.'), text: q('Dây thần kinh gửi tín hiệu tới, **calcium** tràn ra trong sợi cơ. Có calcium, myosin mới **nắm được** actin.', 'A nerve signal arrives and **calcium** floods the fibre. With calcium, myosin can **grip** actin.') },
              { svg: figPull, alt: q('Hai mũi tên hướng vào giữa.', 'Two arrows pointing inward.'), text: q('Cơ chỉ biết **co lại để kéo**. Tự nó **không đẩy** được gì.', 'A muscle can just **shorten and pull**. On its own it **cannot push** anything.') }
          ] },
          { type: 'check', question: mc('b11mu-c1', 'predict',
            q('Cơ chỉ biết kéo. Vậy nhờ đâu tay con đẩy được cánh cửa ra xa?', 'Muscles can just pull. So how can your arm push a door away?'),
            [
              [q('Nhờ xương: xương tự dài thêm ra một chút mỗi khi con muốn đẩy vật gì đó đi xa', 'Thanks to the bone, which grows a little longer each time you want to push something'), q('Xương con có dài ra rồi ngắn lại trong một giây không?', 'Can a bone grow and shrink within a second?')],
              [q('Cơ mặt sau kéo khuỷu tay duỗi thẳng', 'A muscle at the back pulls the elbow straight'), q('Kéo từ phía sau thì cẳng tay bật ra trước.', 'Pull from behind and the forearm swings out.'), true],
              [q('Cơ mặt trước nở ra', 'The front muscle swells'), q('Cơ nở ra có sức đẩy không, hay nó mềm đi?', 'Does a loosened muscle push, or go soft?')],
              [q('Nhờ máu dồn vào cánh tay làm nó căng cứng như ống nước, thế là nó bật thẳng ra', 'Blood rushes into the arm and stiffens it like a hosepipe, so it springs out straight'), q('Lúc duỗi tay con có thấy tay phồng lên không?', 'Does your arm puff up when you straighten it?')]
            ],
            q('Vì vậy cơ luôn đi thành cặp: bên này co thì bên kia thả. Bắp chân và ống quyển cũng thế.', 'So muscles come in pairs: as one contracts the other lets go. Calf and shin work the same way.'),
            { svg: figC1, alt: q('Cánh tay đẩy cửa.', 'An arm pushing a door.') }) },
          { type: 'chain', title: q('ATP: để kéo và để nhả', 'ATP: to pull and to let go'), items: [
              { svg: figLet, alt: q('Đầu đỏ rời sợi xanh.', 'A red head leaving the blue strand.'), text: q('Kéo xong, một phân tử **ATP** gắn vào thì đầu myosin mới **nhả ra** để nắm chỗ mới.', 'After each pull, a molecule of **ATP** must dock before the myosin head **lets go** to grip afresh.') },
              { svg: figAtp, alt: q('Cục pin còn một nửa.', 'A half-full battery.'), text: q('ATP để sẵn trong cơ chỉ đủ chừng **vài giây** gắng hết sức. Sau đó cơ phải **làm thêm liên tục**.', 'The ATP in store lasts just **a few seconds** of all-out effort. After that muscle must **keep making more**.') },
              { svg: figFuels, alt: q('Ba cột thấp, vừa, cao.', 'Low, middle and tall bars.'), text: q('**Lên men** cho ATP **nhanh** nhưng ít, chân **nóng rát**. **Hô hấp có oxygen** chậm hơn mà **bền**.', '**Fermentation** gives ATP **fast** but little, and legs **burn**. **Respiration with oxygen** is slower but **lasts**.') }
          ] },
          { type: 'check', question: mc('b11mu-c2', 'explain',
            q('Con cá mới chết thì mềm. Vài giờ sau nó cứng đơ. Vì sao?', 'A fish that has just died is soft. A few hours later it is stiff as a board. Why?'),
            [
              [q('Vì nước trong cá đông lại', 'Because its water froze'), q('Để ở chỗ ấm cá có cứng không?', 'Does it stiffen in a warm place too?')],
              [q('Vì xương cá nở ra', 'Because its bones swelled'), q('Lọc xương ra thì thịt có còn cứng không?', 'Is the flesh stiff without the bones?')],
              [q('Vì hết ATP nên đầu myosin không nhả ra được', 'With no ATP, the myosin heads cannot let go'), q('Cơ kẹt ở tư thế đang nắm.', 'The muscle is stuck in its grip.'), true],
              [q('Vì cá vẫn còn sống bên trong nên đang gồng hết các cơ lại để chống trả người bắt nó', 'Because it is still alive inside and is tensing each muscle to fight off its catcher'), q('Tim đã ngừng thì ai ra lệnh gồng?', 'With the heart stopped, who gives the order?')]
            ],
            q('Sau một hai ngày, enzyme cắt dần các sợi nên thịt mềm lại. Người ta ủ thịt bò cho mềm cũng nhờ vậy.', 'After a day or two enzymes cut the fibres and the flesh softens. That is how beef is aged to make it tender.'),
            { svg: figC2, alt: q('Một con cá.', 'A fish.') }) },
          { type: 'chain', title: q('Khi cơ kêu đau và khi cơ lớn', 'When muscle hurts, when it grows'), items: [
              { svg: figCramp, alt: q('Bắp chân bị chuột rút.', 'A cramped calf.'), text: q('**Chuột rút**: cơ co mạnh **ngoài ý muốn**. Hay gặp khi cơ **mỏi**, hoặc ban đêm. **Kéo giãn** từ từ là cách chữa tốt.', 'A **cramp**: a strong contraction you **did not ask for**, common when **tired** or at night. A slow **stretch** treats it well.') },
              { svg: figGrow, alt: q('Sợi cơ dày lên.', 'A fibre growing thicker.'), text: q('Tập vừa sức làm cơ **xước rất nhỏ**. Lúc **nghỉ và ngủ**, cơ thể vá lại **dày hơn**.', 'Sensible training makes **tiny tears**. During **rest and sleep** the body mends them **thicker**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ngoài actin và myosin, trong sợi cơ còn những sợi khác giữ cho chúng thẳng hàng và đàn hồi. Bài này bỏ qua.', 'Besides actin and myosin, other strands keep them lined up and springy. This lesson leaves them out.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cơ nào đang kéo, và nó lấy ATP từ đâu?', 'Ask: which muscle is pulling, and where does its ATP come from?') },
        keyPoints: [
          { svg: figSlide, alt: q('Hai loại sợi.', 'Two kinds of strand.'), text: q('Myosin kéo actin trượt vào, cơ ngắn lại.', 'Myosin slides actin inward and muscle shortens.') },
          { svg: figPull, alt: q('Cơ kéo.', 'A muscle pulling.'), text: q('Cơ chỉ kéo, nên phải đi thành cặp.', 'Muscles just pull, so they work in pairs.') },
          { svg: figLet, alt: q('Đầu myosin nhả ra.', 'A myosin head letting go.'), text: q('Phải có ATP thì cơ mới thả ra.', 'It takes ATP for a muscle to let go.') }
        ],
        links: [
          { lesson: 'b11-nerve', note: q('Con đã biết xung điện chạy theo dây thần kinh. Bài này đi tiếp tới đích: sợi cơ.', 'You know impulses run along nerves. This lesson follows them to their target: the muscle fibre.') },
          { lesson: 'b11-synapse', note: q('Con đã biết chất hoá học chuyển tín hiệu qua khe synapse. Ở chỗ thần kinh gặp cơ cũng có một synapse như vậy.', 'You know chemicals carry signals across a synapse. Where nerve meets muscle there is one of those too.') }
        ]
      },
      practice: {
        questions: [
          mc('b11mu-p1', 'find-error',
            q('Hôm nay con leo núi, mai con đau chân. Bạn nói: “Tại acid lactic còn đọng trong cơ đó!” Nhầm ở đâu?', 'You climb a hill today and ache tomorrow. A friend says, “That is lactic acid still stuck in your muscles!” Where is the slip?'),
            [
              [q('Leo núi thì cơ không tạo ra acid lactic, chất ấy chỉ sinh ra trong hũ dưa muối mà thôi', 'Climbing makes no lactic acid in muscles; that stuff forms in jars of pickles and nowhere else'), q('Lúc chạy hết sức chân con nóng rát vì đâu?', 'What makes legs burn in a flat-out run?')],
              [q('Không nhầm, phải đợi nó tan', 'No slip: wait for it to clear'), q('Sao lúc vừa leo xong lại chưa đau?', 'Then why was there no ache right after the climb?')],
              [q('Đau là do xương mỏi', 'It is tired bones'), q('Con ấn vào đâu thì đau?', 'Where does it hurt when you press?')],
              [q('Chất ấy tan sau chừng một giờ; đau hôm sau là do cơ bị xước nhỏ', 'It clears in about an hour; next-day ache is from tiny tears'), q('Cơ thể đang sửa những chỗ xước ấy.', 'The body is mending those tears.'), true]
            ],
            q('Đau kiểu này tự hết sau vài ngày. Đi lại nhẹ nhàng dễ chịu hơn nằm yên. Tập tăng dần thì lần sau ít đau.', 'This ache fades in a few days. Gentle walking feels better than lying still. Build up slowly and next time hurts less.'),
            { svg: figP1, alt: q('Bắp chân và tờ lịch.', 'A calf and a calendar.') }),
          mc('b11mu-p2', 'what-if',
            q('Nếu cơ tim cũng mau mỏi như cơ cánh tay thì sao?', 'What if heart muscle tired as quickly as the arm?'),
            [
              [q('Con sẽ khoẻ hơn', 'You would be fitter'), q('Mỏi rồi thì tim đập tiếp bằng cách nào?', 'How would a tired heart go on?')],
              [q('Tim sẽ to ra', 'The heart would grow'), q('Vừa đập vừa mỏi thì nó còn đủ sức to ra không?', 'Has a tired heart strength to grow?')],
              [q('Tim phải nghỉ giữa chừng, máu ngừng chảy', 'It would need breaks, and blood would stop'), q('Chỉ vài phút không có máu là não đã hỏng.', 'A few minutes without blood ruins the brain.'), true],
              [q('Không sao, vì lúc tim nghỉ thì hai lá phổi sẽ thay phiên bơm máu đi khắp cơ thể', 'No matter, since the lungs would take turns pumping blood all round the body'), q('Phổi có buồng bơm nào không?', 'Do lungs have any pumping chamber?')]
            ],
            q('Cơ tim đầy ti thể và được nuôi bằng oxygen suốt ngày đêm. Mỗi nhịp nó chỉ nghỉ chưa tới một giây.', 'Heart muscle is packed with mitochondria and fed oxygen day and night. It rests under a second each beat.'),
            { svg: figP2, alt: q('Trái tim.', 'A heart.') }),
          mc('b11mu-p3', 'explain',
            q('Bị chuột rút bắp chân, con duỗi thẳng gối rồi kéo mũi chân về phía mình. Cơn đau dịu dần. Vì sao?', 'Your calf cramps. You straighten the knee and pull your toes towards you. The pain eases. Why?'),
            [
              [q('Vì kéo như vậy thì đẩy được hết khí ở trong bắp chân ra ngoài, giống như xả hơi ruột xe', 'Because pulling squeezes all the air out of the calf, like letting down a bicycle tube'), q('Trong bắp chân có khí không?', 'Is there air in a calf?')],
              [q('Vì cơ bị kéo căng thì tuỷ sống bớt ra lệnh co', 'Because stretching makes the spinal cord ease its orders'), q('Cảm biến ở gân báo về: đang căng quá.', 'Sensors in the tendon report back: too tight.'), true],
              [q('Vì con hết sợ', 'Because you stop being scared'), q('Đang ngủ bị chuột rút thì sao?', 'What of cramps in your sleep?')],
              [q('Vì máu đổi màu', 'Because blood changes colour'), q('Màu máu có làm cơ thả ra không?', 'Does blood colour loosen a muscle?')]
            ],
            q('Khoa học đang nghiêng về cách giải thích này, chưa chốt hẳn. Kéo từ từ, giữ chừng nửa phút, đừng giật, rồi đi lại vài bước.', 'Science leans towards this explanation but has not settled it. Pull slowly, hold for about half a minute without jerking, then walk a few steps.'),
            { svg: figP3, alt: q('Bàn chân được kéo về phía mình.', 'A foot pulled back.') }),
          {
            id: 'b11mu-p4', type: 'numeric', kind: 'compute',
            prompt: q('Tay cầm vật nặng 20 N, cách khuỷu 35 cm. Cơ mặt trước bám cách khuỷu chỉ 5 cm. Để giữ yên, cơ phải kéo mấy niutơn? (Bỏ qua sức nặng cẳng tay.)', 'Your hand holds a 20 N weight, 35 cm from the elbow. The front muscle is attached just 5 cm from it. To hold still, how many newtons must it pull? (Ignore the forearm’s weight.)'),
            figure: { svg: figP4, alt: q('Cẳng tay, cơ và vật nặng.', 'A forearm, a muscle and a weight.') },
            answer: 140, tolerance: 0, unit: q('niutơn', 'newtons'),
            commonErrors: [
              { value: 700, feedback: q('Đó là mômen của vật. Chia cho khoảng cách của cơ nữa.', 'That is the turning effect. Now divide by the muscle’s distance.') },
              { value: 4, feedback: q('Con chia ngược. Cơ ở gần khuỷu thì phải kéo mạnh hơn hay nhẹ hơn?', 'Wrong way round. So close to the elbow, must it pull harder or softer?') }
            ],
            wrongFeedback: q('Hai bên khuỷu phải cân bằng mômen.', 'The turning effects must balance.'),
            hint: q('20 × 35 = lực cơ × 5.', '20 × 35 = muscle force × 5.'),
            explain: q('700 : 5 = 140 N, gấp bảy lần vật cầm. Đổi lại, cơ co một chút là bàn tay đi được một quãng dài.', '700 ÷ 5 = 140 N, seven times the weight. In return, a small shortening moves the hand a long way.')
          },
          {
            id: 'b11mu-p5', type: 'order', kind: 'predict',
            prompt: q('Từ ý nghĩ tới cú đá bóng, chuyện gì xảy ra? Xếp thứ tự.', 'From thought to kick, what happens? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Não quyết định đá', 'The brain decides to kick') },
              { text: q('Tín hiệu điện chạy theo dây thần kinh', 'An electrical signal runs down the nerve') },
              { text: q('Calcium tràn ra trong sợi cơ', 'Calcium floods the muscle fibre') },
              { text: q('Myosin kéo actin, cơ ngắn lại', 'Myosin pulls actin and the muscle shortens') }
            ],
            wrongFeedback: q('Calcium là người mở khoá trong sợi cơ.', 'Calcium is what unlocks the fibre.'),
            hint: q('Nghĩ, chạy, tràn, kéo.', 'Think, run, flood, pull.'),
            explain: q('Tất cả chưa tới một phần mười giây. Muốn thả cơ ra, sợi cơ phải bơm calcium trở về kho, và việc bơm cũng tốn ATP.', 'All in under a tenth of a second. To relax, the fibre must pump calcium back into store, and that costs ATP too.')
          },
          mc('b11mu-p6', 'compute',
            q('Một phân tử glucose lên men cho 2 ATP, còn hô hấp có oxygen cho chừng 30 ATP. Để có 600 ATP, lên men phải tốn thêm bao nhiêu phân tử glucose?', 'One glucose gives 2 ATP by fermentation but about 30 ATP with oxygen. To get 600 ATP, how many more glucose molecules does fermentation use?'),
            [
              [q('280 phân tử', '280 molecules'), q('300 trừ 20.', '300 minus 20.'), true],
              [q('300 phân tử', '300 molecules'), q('Đó là số lên men dùng. Hỏi nhiều hơn bao nhiêu.', 'That is what fermentation uses. How many more is it?')],
              [q('28 phân tử', '28 molecules'), q('Con trừ số ATP. Đề hỏi số glucose.', 'You subtracted ATP. The question is about glucose.')],
              [q('20 phân tử', '20 molecules'), q('Đó là số khi có đủ oxygen.', 'That is with plenty of oxygen.')]
            ],
            q('Vì vậy chạy hết sức thì đường trong cơ cạn rất nhanh. Chạy chậm, thở đều thì đi được xa.', 'So a flat-out run drains the muscle’s sugar fast. Run slowly with steady breath and you go far.'),
            { svg: figP6, alt: q('Một phân tử đường.', 'A sugar molecule.') })
        ]
      },
      apply: {
        intro: q('Chuột rút giữa biển, đội kéo co, và hũ thuốc của bạn.', 'A cramp at sea, a tug-of-war team, and a friend’s jar.'),
        questions: [
          mc('b11mu-a1', 'real-world',
            q('Đang tắm biển, chân con bị chuột rút, nước ngập đầu. Bờ còn cách khá xa. Con làm gì trước tiên?', 'You are swimming in the sea, out of your depth, when your leg cramps. The shore is some way off. What do you do first?'),
            [
              [q('Nằm ngửa thả nổi, vẫy tay gọi người tới giúp', 'Float on your back and wave for help'), q('Nổi được là thở được, có thời gian để xử lí.', 'If you float you can breathe, and you have time.'), true],
              [q('Bơi thật nhanh vào bờ bằng chân còn lại trước khi cơn đau lan ra khắp cả người con', 'Swim to shore as fast as you can with the other leg before the pain spreads all over'), q('Bơi gấp thì cơ mỏi thêm hay bớt?', 'Does swimming hard tire muscles more or less?')],
              [q('Lặn xuống nắn chân', 'Dive to rub the leg'), q('Lặn thì lấy gì để thở?', 'What would you breathe down there?')],
              [q('Im lặng chờ hết đau', 'Wait quietly'), q('Trên bờ có ai biết con đang gặp nguy không?', 'Would anyone ashore know you are in trouble?')]
            ],
            q('Chỉ tắm ở chỗ có cứu hộ, đừng bơi một mình. Người trên bờ thì ném phao và gọi lớn, đừng nhảy xuống cứu khi chưa được tập.', 'Swim just where there are lifeguards, never alone. People ashore should throw a float and shout, not jump in untrained.'),
            { svg: figA1, alt: q('Người vẫy tay trên mặt nước.', 'Someone waving in the water.') }),
          mc('b11mu-a2', 'connect',
            q('Kéo co: mỗi người nắm dây, kéo, nhả một tay, với tới nắm chỗ mới rồi kéo tiếp. Dây cứ thế trôi về một phía. Giống điều gì trong bài?', 'Tug of war: each person grips, pulls, lets go with a hand, reaches ahead and pulls again. The rope slides steadily one way. What in the lesson is this like?'),
            [
              [q('Cơ đi thành từng cặp', 'Muscles coming in pairs'), q('Đây là một đội hay hai đội đối nhau?', 'Is this one team, or two opposed?')],
              [q('Cơ to ra sau khi tập', 'Muscles growing with training'), q('Sợi dây có dày lên không?', 'Does the rope get thicker?')],
              [q('Chuột rút ban đêm', 'A cramp at night'), q('Có ai kéo mà không chịu nhả không?', 'Is anyone refusing to let go?')],
              [q('Đầu myosin nắm sợi actin, kéo, nhả rồi nắm chỗ kế', 'Myosin heads grip actin, pull, let go and grip further on'), q('Nhiều cú kéo nhỏ cộng thành một chuyển động.', 'Many small pulls add up to one movement.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: cả đội kéo dây về một phía. Trong cơ, myosin kéo actin từ cả hai phía vào giữa.', 'The picture breaks at one point: a rope is pulled one way. In muscle, myosin draws actin in from both sides to the middle.'),
            { svg: figA2, alt: q('Đội kéo co.', 'A tug-of-war team.') }),
          {
            id: 'b11mu-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn thân khoe một hũ thuốc mua trên mạng: “Uống hai tuần là bắp tay to đùng!” Con nói gì với bạn?', 'Your best friend shows you a jar bought online: “Two weeks of this and my arms will be huge!” What do you say?'),
            figure: { svg: figA3, alt: q('Hũ thuốc.', 'A jar of pills.') },
            points: [
              q('Hiểu bạn muốn khoẻ và đẹp.', 'See that they want to be strong and look good.'),
              q('Nói: thuốc lạ có thể chứa hormone, hại gan và tim.', 'Say unknown pills may hold hormones that harm liver and heart.'),
              q('Rủ tập cùng, ăn ngủ đủ.', 'Offer to train together, eat and sleep well.')
            ],
            model: q('Ai mà không muốn có bắp tay đẹp, mình cũng vậy. Nhưng hũ này không ghi rõ trong đó có gì, mình nghe nhiều loại lén trộn hormone, hại gan hại tim, tuổi mình uống vô còn ngưng cao. Đưa mẹ bạn coi thử nha. Chiều nay hai đứa ra xà đơn, mình cũng mới đu được có ba cái à.', 'Who would not like good arms? Me too. But this jar does not say what is inside. Many secretly hold hormones that harm the liver and heart, and at our age they can stop you growing. Show it to your mum. This afternoon let us go to the bar; I can manage just three pull-ups myself.'),
            explain: q('Cơ to lên chậm, tính bằng tháng. Tập vừa sức, nghỉ giữa các buổi. Đau nhói, sưng, hay nước tiểu màu nâu sẫm sau khi tập thì đi khám ngay.', 'Muscles grow slowly, over months. Train within your limits and rest between sessions. Sharp pain, swelling or dark brown urine after exercise needs a doctor at once.')
          }
        ],
        mission: q('Trong một tuần, mỗi tối đứng tấn dựa tường tới khi mỏi, ghi lại số giây. Vẽ biểu đồ bảy cột. Hôm nào ngủ ít thì cột có thấp hơn không?', 'For a week, hold a wall sit each evening until tired and note the seconds. Draw seven bars. Are they lower after short nights?')
      },
      review: {
        cards: [
          { id: 'b11mu-r1', front: q('Cơ ngắn lại nhờ đâu?', 'What makes a muscle shorten?'), back: q('Myosin kéo actin trượt vào nhau.', 'Myosin sliding actin inward.') },
          { id: 'b11mu-r2', front: q('Chất nào báo cho myosin nắm actin?', 'What lets myosin grip actin?'), back: q('Calcium.', 'Calcium.') },
          { id: 'b11mu-r3', front: q('Vì sao cơ phải đi thành cặp?', 'Why do muscles come in pairs?'), back: q('Cơ chỉ kéo được, không đẩy được.', 'They can pull but not push.') },
          { id: 'b11mu-r4', front: q('ATP giúp gì khi cơ thả ra?', 'What does ATP do when muscle relaxes?'), back: q('Làm đầu myosin nhả actin.', 'It makes myosin let go of actin.') },
          { id: 'b11mu-r5', front: q('Bị chuột rút bắp chân thì làm gì?', 'What helps a calf cramp?'), back: q('Duỗi gối, từ từ kéo mũi chân về phía mình.', 'Straighten the knee and slowly pull the toes back.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
