/* Lesson: p12-aurora — Cực quang: gió Mặt Trời, từ trường Trái Đất, mức năng lượng, màu của oxygen và nitrogen (Vật lí 12, quang phổ vạch, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-aurora/skyglow-lab'].model, D = M.draw;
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
  function night(s) { return rect(56, 20, 96, 84, '#1e1b4b', 5) + s; }
  function veil(y, c, w) { return path('M64,' + y + ' Q78,' + (y - 20) + ' 94,' + y + ' Q110,' + (y + 20) + ' 124,' + y + ' Q134,' + (y - 14) + ' 144,' + (y - 4), c, w); }
  function earth(x, y, r) { return ball(x, y, r, BL) + path('M' + (x - r * 0.6) + ',' + y + ' Q' + x + ',' + (y - r * 0.6) + ' ' + (x + r * 0.5) + ',' + (y - 2), GN, 5); }
  var figHook = q2(night(veil(54, '#4ade80', 12) + '<path d="M60,100 L82,82 L104,100 L126,78 L148,100 Z" fill="#ffffff"/>'));

  /* learning part 1 */
  var figWind = mid(ball(72, 62, 17, YL) + path('M98,40 H146 M139,33 L147,40 L139,47 M98,62 H146 M139,55 L147,62 L139,69 M98,84 H146 M139,77 L147,84 L139,91', OR, 4));
  var figShield = mid(earth(122, 62, 15) + path('M122,46 C96,18 84,40 84,62 C84,84 96,106 122,78', BL, 4) + path('M54,40 H74 L88,22 M54,84 H74 L88,102', OR, 4));
  var figPole = mid(earth(104, 72, 24) + path('M78,20 Q92,28 94,44 M88,38 L94,46 L101,39 M130,20 Q116,28 114,44 M107,39 L114,46 L120,38', OR, 4) + path('M88,54 Q104,44 120,54', '#4ade80', 6));

  /* learning part 2 */
  var figHit = mid(ball(124, 62, 19, RD) + ball(64, 62, 6, YL) + path('M76,62 H98 M91,55 L99,62 L91,69', INK, 4));
  var figDrop = mid(path('M62,34 H106 M62,92 H106', INK, 4) + ball(84, 34, 6, RD) + path('M84,44 V80 M77,73 L84,81 L91,73', INK, 4) + path('M114,64 Q120,54 126,64 Q132,74 138,64 Q144,54 150,64', '#16a34a', 5));
  var figColour = mid(night(path('M66,36 H142', '#dc2626', 11) + path('M66,60 H142', '#4ade80', 15) + path('M66,84 H142', '#8b5cf6', 9)));

  /* learning part 3 */
  var figStorm = mid(ball(76, 66, 18, YL) + path('M92,52 Q118,22 130,48 Q136,64 112,68', OR, 7) + path('M132,84 L146,70 M130,94 H150', OR, 4));
  var figNeon = mid(rect(56, 46, 96, 28, WH, 14) + rect(68, 54, 72, 12, RD, 6, RD, 1) + path('M56,60 H48 M152,60 H160', INK, 4));

  /* questions */
  var figC1 = q2(earth(104, 58, 32) + ball(104, 92, 6, RD) + path('M92,100 H116', WH, 3));
  var figC2 = q2(night(path('M66,36 H142', '#dc2626', 11) + path('M66,72 H142', '#4ade80', 20)));
  var figP1 = q2(ball(74, 34, 13, YL) + '<path d="M60,98 L84,62 L104,98 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="4"/>' + '<path d="M100,98 L124,70 L148,98 Z" fill="' + SB + '" stroke="' + INK + '" stroke-width="4"/>');
  var figP2 = q2(earth(104, 62, 25) + path('M62,32 L78,46 M146,32 L130,46 M62,92 L78,78 M146,92 L130,78', OR, 4));
  var figP3 = q2(rect(58, 44, 46, 34, DG, 5) + ball(81, 61, 11, SB) + '<path d="M112,62 Q131,40 150,62 Q131,84 112,62 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + ball(131, 62, 7, INK));
  var figP4 = q2(path('M64,32 H144 M64,92 H144', INK, 5) + ball(104, 32, 6, RD) + path('M104,44 V80 M97,73 L104,81 L111,73', INK, 4));
  var figP5 = ABC;
  var figP6 = q2(ball(68, 62, 14, YL) + path('M88,62 H132 M125,55 L133,62 L125,69', OR, 5) + rect(138, 54, 12, 16, GY, 2) + path('M144,50 V40 M144,74 V84', INK, 3));
  var figA1 = q2(rect(78, 20, 52, 84, INK, 7) + rect(84, 30, 40, 60, WH, 2) + path('M104,40 V64 M104,74 V78', RD, 7));
  var figA2 = q2(path('M66,96 H142', INK, 6) + '<path d="M104,26 Q134,62 104,90 Q74,62 104,26 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="4"/>' + '<path d="M104,54 Q118,72 104,86 Q90,72 104,54 Z" fill="' + YL + '"/>');
  var figA3 = q2(night('<path d="M74,88 L84,68 L108,72 L122,62 L128,74 L118,90 Z" fill="#f97316"/>' + path('M76,80 Q58,62 72,44', '#f97316', 9) + veil(38, '#4ade80', 5)));
  var figSummary = figPole;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-aurora',
    version: 1,
    minutes: 45,
    summary: q('Mặt Trời thổi ra hạt mang điện. Từ trường Trái Đất dẫn electron về gần hai cực. Chúng va vào oxygen, nitrogen trên cao, và khí phát ra màu của mình.', 'The Sun blows out charged particles. The Earth’s field leads electrons towards the poles. They strike oxygen and nitrogen high up, and each gas glows in its colour.'),
    terms: [q('cực quang', 'aurora'), q('từ trường', 'magnetic field'), q('mức năng lượng', 'energy level'), q('quang phổ vạch', 'line spectrum')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ủa Tại Sao', verified: '2026-12-27', title: q('Cực quang được tạo ra như thế nào?', 'How are auroras made? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=xcp8E-BegS8' },
      { kind: 'video', lang: 'en', source: 'NASA Space Place', verified: '2026-12-27', title: q('Cực quang là gì? (tiếng Anh)', 'What is an aurora?'), url: 'https://www.youtube.com/watch?v=PgIKsuZ3RZU' }
    ],
    steps: {
      hook: {
        scenario: q('Cô Út của Nam đi học ở miền bắc Na Uy, nửa đêm gọi video về. Cô chĩa máy lên trời: một tấm rèm xanh lá dài cả chân trời, uốn lượn, rồi tan. Xung quanh chỉ có tuyết, không một bóng đèn, cũng chẳng có trăng.', 'Nam’s aunt is studying in the north of Norway and video-calls at midnight. She points the phone at the sky: a green curtain as long as the horizon ripples, then melts away. Around her is just snow, not a single lamp, and no Moon.'),
        prompt: q('Ánh sáng xanh đó từ đâu ra?', 'Where does that green light come from?'),
        figure: { svg: figHook, alt: q('Rèm sáng xanh trên núi tuyết.', 'A green curtain over snowy peaks.') },
        options: [
          { text: q('Tuyết phản chiếu ánh nắng còn sót', 'Snow reflects leftover sunshine') },
          { text: q('Mây chứa hơi nước màu xanh', 'Clouds hold green vapour') },
          { text: q('Khí trên cao bị hạt lao vào', 'High-up gas is hit by flying particles') }
        ],
        answer: 2,
        reveal: q('Khí trên cao bị hạt lao vào. Hạt đó là electron, bay nhanh khủng khiếp, theo từ trường đổ xuống gần cực. Oxygen ở độ cao hơn trăm kilômét bị va thì nhận năng lượng, rồi nhả ra thành ánh sáng xanh lá.', 'High-up gas is hit by flying particles. They are electrons, terribly fast, pouring down along the magnetic field near the poles. Oxygen over a hundred kilometres up is struck, takes in energy, then lets it go as green light.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-aurora/skyglow-lab',
        tasks: [
          { id: 'p12au-t1', auto: true, text: q('Mở Dễ hay khó thấy. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Easy or hard to see. Get 4 cases right on the first guess.') },
          { id: 'p12au-t2', auto: true, text: q('Mở Đêm lạnh và tối. Đoán đúng ngay lần đầu ở 4 câu.', 'Open A cold dark night. Get 4 cases right on the first guess.') },
          { id: 'p12au-t3', auto: false, text: q('Tìm một đèn neon hoặc biển hiệu phát sáng ở tiệm. Nó màu gì? Đoán xem khí bên trong có giống khí con thở không. Rồi đánh dấu.', 'Find a neon light or a glowing shop sign. What colour is it? Guess whether the gas inside is like the air you breathe. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Hạt bay tới Trái Đất', 'Particles reach the Earth'), items: [
              { svg: figWind, alt: q('Mặt Trời thổi ra ba mũi tên cam.', 'The Sun sending out three orange arrows.'), text: q('Mặt Trời luôn thổi ra **hạt mang điện**: electron, proton. Đó là **gió Mặt Trời**, nhanh hàng trăm km mỗi giây.', 'The Sun always blows out **charged particles**: electrons and protons. This **solar wind** does hundreds of km a second.') },
              { svg: figShield, alt: q('Dòng hạt rẽ hai bên từ trường Trái Đất.', 'Particles parting around the Earth’s field.'), text: q('**Từ trường Trái Đất** như tấm khiên. Hạt mang điện bị **lực từ** lái đi, phần lớn vòng qua.', 'The **Earth’s magnetic field** is like a shield. The **magnetic force** turns charged particles aside and most go round.') },
              { svg: figPole, alt: q('Hai mũi tên cong đổ xuống phía trên Trái Đất.', 'Two curved arrows pouring onto the top of the Earth.'), text: q('Trong vùng từ trường, một số **electron** được **tăng tốc**, rồi theo **đường sức** lao xuống gần cực.', 'Within the field some **electrons** are **sped up**, then rush down **field lines** near a pole.') }
          ] },
          { type: 'check', question: mc('p12au-c1', 'predict',
            q('Ở Nam Cực đang là đêm mùa đông, trời quang. Người ở trạm nghiên cứu ngước lên. Có thể thấy cực quang không?', 'It is a clear winter night in Antarctica. People at a research station look up. Could they see an aurora?'),
            [
              [q('Không, trừ khi bay lên miền bắc', 'No, not unless they fly north'), q('Trái Đất có mấy cực từ?', 'How many magnetic poles has the Earth?')],
              [q('Có, y như gần Bắc Cực', 'Yes, as near the North Pole'), q('Đường sức từ cắm vào Trái Đất ở cả hai đầu.', 'Field lines enter the Earth at both ends.'), true],
              [q('Có, nhưng lộn ngược', 'Yes, upside down'), q('Trên trời có trên dưới cho ánh sáng không?', 'Is there an up and down for light in the sky?')],
              [q('Không, vì chim cánh cụt đã mua hết vé xem và ngồi kín chỗ từ hồi đầu mùa rồi', 'No, because the penguins bought up all the tickets and have filled the seats since the start of the season'), q('Bầu trời có bán vé không?', 'Does the sky sell tickets?')]
            ],
            q('Nhiều khi hai đầu Trái Đất cùng sáng một lúc.', 'Often both ends of the Earth glow at the same time.'),
            { svg: figC1, alt: q('Trái Đất, chấm đỏ ở phía nam.', 'The Earth with a red dot in the south.') }) },
          { type: 'chain', title: q('Khí bật sáng', 'The gas lights up'), items: [
              { svg: figHit, alt: q('Hạt vàng nhỏ lao vào quả cầu đỏ.', 'A small yellow dot flying at a red ball.'), text: q('Electron **va vào** nguyên tử khí. Nguyên tử **nhận năng lượng**, nhảy lên **mức cao hơn**.', 'An electron **strikes** a gas atom. The atom **takes in energy** and jumps to a **higher level**.') },
              { svg: figDrop, alt: q('Chấm đỏ rơi xuống mức thấp, sóng xanh bay ra.', 'A red dot falls to a lower level and a green wave leaves.'), text: q('Nó không ở đó mãi. Rơi về **mức thấp**, nó nhả một **photon**, tức là một hạt ánh sáng.', 'It does not stay there. Falling to a **lower level**, it lets go a **photon**, a particle of light.') },
              { svg: figColour, alt: q('Ba dải: đỏ, xanh lá, tím.', 'Three bands: red, green, violet.'), text: q('**Oxygen** cho **xanh lá** (557,7 nm) và **đỏ**. **Nitrogen** cho **xanh dương** và **tím**.', '**Oxygen** gives **green** (557.7 nm) and **red**. **Nitrogen** gives **blue** and **violet**.') }
          ] },
          { type: 'check', question: mc('p12au-c2', 'explain',
            q('Oxygen phát ánh đỏ phải chờ gần hai phút sau khi nhận năng lượng. Ánh đỏ chỉ thấy ở tít trên cao. Vì sao?', 'Oxygen needs almost two minutes after gaining energy before it gives off its red light. The red shows just at the very top. Why?'),
            [
              [q('Màu đỏ nhẹ hơn', 'Red weighs less'), q('Ánh sáng có nặng nhẹ theo màu không?', 'Do colours have weight?')],
              [q('Trên đó gần Mặt Trời', 'It is nearer the Sun'), q('Hơn vài trăm kilômét so với 150 triệu thì đáng kể không?', 'What are a few hundred kilometres out of 150 million?')],
              [q('Dưới thấp hay bị va', 'Lower down it gets bumped'), q('Khí dày, va nhau mất năng lượng trước khi kịp phát.', 'In thicker gas it loses the energy in a bump first.'), true],
              [q('Màu đỏ thích ngồi hàng ghế cao nhất để nhìn xuống và khoe chiếc áo choàng mới của mình', 'Red likes the highest row of seats, where it can look down and show off its brand-new cloak'), q('Màu có biết chọn ghế không?', 'Can a colour pick a seat?')]
            ],
            q('Ánh xanh lá chỉ chờ chưa tới một giây, nên phát kịp ở chỗ thấp hơn.', 'Green waits less than a second, so it can shine lower down.'),
            { svg: figC2, alt: q('Dải đỏ nằm trên dải xanh lá.', 'A red band above a green one.') }) },
          { type: 'chain', title: q('Khi Mặt Trời nổi giận', 'When the Sun flares up'), items: [
              { svg: figStorm, alt: q('Mặt Trời phóng ra một vòng lửa.', 'The Sun throwing out a loop of fire.'), text: q('Khi có **bão Mặt Trời**, cực quang **lan xa hơn** khỏi cực. Lúc đó **GPS và lưới điện** có thể bị nhiễu.', 'In a **solar storm** auroras **spread further** from the poles. **GPS and power grids** may be upset.') },
              { svg: figNeon, alt: q('Ống đèn dài phát sáng đỏ.', 'A long tube glowing red.'), text: q('**Đèn neon** cũng vậy: electron chạy trong ống, va vào khí, khí phát sáng.', 'A **neon light** does the same: electrons run through a tube, strike the gas, and it glows.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ hạt bay thẳng tới cực. Thật ra đường đi của electron phức tạp hơn nhiều.', 'We draw particles going straight to the poles. The real path of the electrons is far more tangled.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cái gì đưa năng lượng vào chất khí, và khí nào đang phát sáng?', 'Ask: what feeds energy into the gas, and which gas is glowing?') },
        keyPoints: [
          { svg: figPole, alt: q('Từ trường dẫn electron về gần cực.', 'The field leads electrons to the poles.'), text: q('Nên hay thấy ở đó.', 'So that is where we see it.') },
          { svg: figDrop, alt: q('Rơi mức năng lượng thì phát sáng.', 'Dropping a level gives light.'), text: q('Mỗi lần rơi, một photon.', 'Each drop, a photon.') },
          { svg: figColour, alt: q('Màu cho biết khí nào phát sáng.', 'The colour names the gas.'), text: q('Xanh lá là oxygen.', 'Green means oxygen.') }
        ],
        links: [
          { lesson: 'p12-spectra', note: q('Con đã biết mỗi nguyên tố có quang phổ vạch riêng. Cực quang là một ống đèn khổng lồ cho mình xem đúng điều đó.', 'You know each element has its own line spectrum. An aurora is a giant lamp that shows exactly that.') }
        ]
      },
      practice: {
        questions: [
          mc('p12au-p1', 'find-error',
            q('Bạn nói: “Cực quang là nắng dội từ băng tuyết lên trời thôi.” Nhầm ở đâu?', 'A friend says, “An aurora is just sunshine bouncing off the ice into the sky.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Đêm mùa đông ở cực có nắng không?', 'Is there sunshine on a polar winter night?')],
              [q('Phải là trăng dội', 'It is moonlight'), q('Đêm không trăng thì sao?', 'What about nights with no Moon?')],
              [q('Phải là đèn thành phố', 'It is city lights'), q('Đèn thành phố có múa thành rèm không?', 'Do city lights dance like curtains?')],
              [q('Tách ra qua lăng kính chỉ thấy vài vạch của oxygen và nitrogen; nắng thì có đủ mọi màu liền nhau', 'Split by a prism it shows just a few lines of oxygen and nitrogen, while sunshine holds all colours in a row'), q('Vạch màu là “dấu vân tay” của chất khí.', 'Lines are the fingerprint of a gas.'), true]
            ],
            q('Nhờ quang phổ mà người ta biết trên đó có khí gì, khỏi phải bay lên.', 'Spectra tell us which gases are up there without flying up.'),
            { svg: figP1, alt: q('Mặt Trời và núi băng.', 'The Sun and icy peaks.') }),
          mc('p12au-p2', 'what-if',
            q('Giả sử Trái Đất mất hẳn từ trường, còn Mặt Trời vẫn thổi hạt như cũ. Ánh sáng trên trời sẽ thế nào?', 'Suppose the Earth lost its magnetic field while the Sun kept blowing out particles. What would the glow in the sky be like?'),
            [
              [q('Tắt hẳn vĩnh viễn', 'Gone for ever'), q('Hạt còn va vào khí được không?', 'Could particles still hit the gas?')],
              [q('Sáng gấp trăm lần', 'A hundred times brighter'), q('Có gì thêm năng lượng cho chúng không?', 'What would add the energy?')],
              [q('Hết gom quanh hai cực', 'No longer around the poles'), q('Không còn đường dẫn thì hạt rơi rải rác.', 'With no guide lines, particles fall all over.'), true],
              [q('Trời sáng theo giờ hành chính, cuối tuần nghỉ, muốn xem thêm phải nộp đơn trước ba ngày', 'It glows in office hours, rests at weekends and needs three days’ written notice for extra shows'), q('Bầu trời có giờ hành chính không?', 'Does the sky keep office hours?')]
            ],
            q('Sao Hoả không còn từ trường chung, nên ánh sáng kiểu này ở đó lan mờ khắp nơi.', 'Mars has no global field left, and such glows there can spread faintly all over.'),
            { svg: figP2, alt: q('Trái Đất và các tia hạt từ bốn phía.', 'The Earth with particles from all sides.') }),
          mc('p12au-p3', 'explain',
            q('Cực quang yếu: mắt nhìn chỉ thấy một dải xám nhờ, mà máy ảnh lại chụp ra xanh lá rực rỡ. Vì sao?', 'A faint aurora looks like a dull grey band to the eye, yet a camera records bright green. Why?'),
            [
              [q('Máy ảnh tự tô màu', 'The camera paints it'), q('Chụp bức tường trắng thì nó có ra xanh không?', 'Would a white wall come out green?')],
              [q('Lúc quá tối mắt dùng tế bào que, không phân biệt màu; máy thì gom ánh sáng suốt nhiều giây', 'In deep dark the eye uses rod cells, which cannot tell colours; the camera gathers light for many seconds'), q('Khi cực quang mạnh, mắt cũng thấy màu.', 'When an aurora is strong, eyes see colour too.'), true],
              [q('Mắt bị lạnh', 'The eyes are cold'), q('Đeo kính ấm vào thì có thấy màu không?', 'Would warm goggles show colour?')],
              [q('Kính máy ảnh màu xanh', 'The lens is green'), q('Vậy sao tuyết trong hình vẫn trắng?', 'Then why is the snow still white?')]
            ],
            q('Vì vậy hình trên mạng thường rực rỡ hơn ngoài đời.', 'That is why pictures online are often brighter than the real thing.'),
            { svg: figP3, alt: q('Máy ảnh và con mắt.', 'A camera and an eye.') }),
          {
            id: 'p12au-p4', type: 'numeric', kind: 'compute',
            prompt: q('Electron trong một nguyên tử khí rơi từ mức 5 eV xuống mức 3 eV và phát ra một photon. Lấy hc = 1 240 eV·nm. Bước sóng là bao nhiêu nanômét?', 'An electron in a gas atom drops from the 5 eV level to the 3 eV level and gives off a photon. Take hc = 1 240 eV·nm. What is the wavelength in nanometres?'),
            figure: { svg: figP4, alt: q('Hai mức năng lượng.', 'Two energy levels.') },
            answer: 620, tolerance: 0, unit: q('nm', 'nm'),
            commonErrors: [
              { value: 248, feedback: q('Photon chỉ mang phần năng lượng bị mất, không phải cả mức trên.', 'A photon carries just the energy lost, not the whole upper level.') },
              { value: 155, feedback: q('Con cộng hai mức. Rơi từ mức này xuống mức kia thì mất bao nhiêu?', 'You added the levels. How much is lost in dropping from one to the other?') }
            ],
            wrongFeedback: q('Electron mất bao nhiêu eV?', 'How many eV does the electron lose?'),
            hint: q('Tìm ΔE, rồi λ = hc/ΔE.', 'Find ΔE, then λ = hc/ΔE.'),
            explain: q('Bước sóng đó là ánh sáng đỏ cam.', 'That wavelength is orange-red light.')
          },
          {
            id: 'p12au-p5', type: 'order', kind: 'predict',
            prompt: q('Từ Mặt Trời tới tấm rèm sáng: xếp thứ tự.', 'From the Sun to a curtain of light: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Mặt Trời thổi ra dòng hạt', 'The Sun blows out a stream of particles') },
              { text: q('Electron bị dẫn về gần cực', 'Electrons are led towards a pole') },
              { text: q('Chúng va vào khí trên cao', 'They strike gas high up') },
              { text: q('Khí nhả năng lượng thành màu', 'The gas sheds energy as colour') }
            ],
            wrongFeedback: q('Khí có tự sáng khi chưa bị va không?', 'Does the gas glow before it is struck?'),
            hint: q('Thổi, dẫn, va, sáng.', 'Blow, lead, strike, glow.'),
            explain: q('Rèm lượn múa vì dòng electron đổ xuống luôn thay đổi chỗ.', 'The curtain dances because the falling electrons keep shifting.')
          },
          mc('p12au-p6', 'compute',
            q('Một tàu thăm dò cách Mặt Trời 144 triệu km. Đám mây hạt bay thẳng tới với tốc độ 800 km/s. Bao lâu thì tới tàu?', 'A probe is 144 million km from the Sun. A cloud of particles heads straight for it at 800 km/s. How long until it arrives?'),
            [
              [q('50 giờ', '50 hours'), q('Chia ra giây trước, rồi đổi sang giờ.', 'Divide to get seconds, then turn them into hours.'), true],
              [q('5 giờ', '5 hours'), q('Đếm lại số không của 144 triệu.', 'Count the zeros in 144 million again.')],
              [q('180 giờ', '180 hours'), q('Một giờ có bao nhiêu giây?', 'How many seconds in an hour?')],
              [q('500 giờ', '500 hours'), q('Dư một số không ở đâu đó rồi.', 'There is a zero too many somewhere.')]
            ],
            q('Ánh sáng tới trước, chỉ mất khoảng tám phút. Nhờ vậy người ta báo trước bão Mặt Trời được một hai ngày.', 'Light arrives first, in about eight minutes. So solar storms can be forecast a day or two ahead.'),
            { svg: figP6, alt: q('Mặt Trời, mũi tên và tàu thăm dò.', 'The Sun, an arrow and a probe.') })
        ]
      },
      apply: {
        intro: q('Tin đồn trong nhóm chat, ngọn lửa loé vàng, và con cáo quẫy đuôi.', 'A rumour in a chat, a flame that flashes yellow and a fox with a sweeping tail.'),
        questions: [
          mc('p12au-a1', 'real-world',
            q('Nhóm chat của xóm chuyền tin: “Tối nay bão Mặt Trời, tắt hết điện thoại kẻo hỏng não! Gửi cho 10 người!” Lan nên làm gì?', 'The neighbours’ chat passes on: “Solar storm tonight! Switch off all phones or your brain is ruined! Send to 10 people!” What should Lan do?'),
            [
              [q('Đừng chuyển tiếp; cùng người lớn tìm tin của cơ quan khí tượng hoặc báo uy tín', 'Do not pass it on; with an adult, look up the weather service or a trusted paper'), q('Dưới mặt đất, khí quyển và từ trường che cho mình.', 'On the ground, the air and the magnetic field shield us.'), true],
              [q('Gửi cho mười người', 'Send it to ten people'), q('Tin sai mà chuyền đi thì ai lo sợ?', 'If it is false, who ends up scared?')],
              [q('Trùm chăn cả đêm', 'Hide under a quilt all night'), q('Có bằng chứng nào nói mình bị hại không?', 'Is there any evidence of harm?')],
              [q('Đội nồi inox lên đầu, phát cho mỗi nhà một cái nắp vung rồi lập đội canh trời tới sáng', 'Wear a steel pot, hand each house a saucepan lid and lead a patrol to watch the sky until dawn'), q('Nồi inox có đọc được tin thật giả không?', 'Can a pot check the news?')]
            ],
            q('Bão mạnh có thể làm nhiễu GPS, sóng vô tuyến và lưới điện. Kĩ sư lo việc đó.', 'Strong storms can upset GPS, radio and power grids. Engineers deal with that.'),
            { svg: figA1, alt: q('Điện thoại có dấu chấm than.', 'A phone with an exclamation mark.') }),
          mc('p12au-a2', 'connect',
            q('Mẹ nấu canh, nước muối bắn vào bếp gas. Ngọn lửa xanh loé vàng một cái. Giống điều gì trong bài?', 'Mum is cooking soup and salty water splashes on the gas ring. The blue flame flashes yellow. What in the lesson is this like?'),
            [
              [q('Hạt bay từ Mặt Trời', 'Particles from the Sun'), q('Muối có bay từ Mặt Trời tới không?', 'Did the salt come from the Sun?')],
              [q('Từ trường làm khiên', 'The magnetic shield'), q('Ngọn lửa có từ trường che không?', 'Is a field shielding the flame?')],
              [q('Bão làm nhiễu GPS', 'Storms upsetting GPS'), q('Cái bếp có dùng GPS không?', 'Does a cooker use GPS?')],
              [q('Mỗi loại nguyên tử được tiếp năng lượng xong đều trả lại bằng màu của riêng nó', 'Each kind of atom, once fed with energy, hands it back in a colour of its own'), q('Màu vàng là của natri trong muối.', 'Yellow belongs to the sodium in salt.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: trong bếp, năng lượng đến từ lửa nóng, còn trên trời là do electron va vào. Đừng tự rắc muối vào bếp.', 'The picture breaks at one point: on the cooker the energy comes from a hot flame, in the sky from electron hits. Do not sprinkle salt on a burner yourself.'),
            { svg: figA2, alt: q('Ngọn lửa xanh có lõi vàng.', 'A blue flame with a yellow heart.') }),
          {
            id: 'p12au-a3', type: 'open', kind: 'explain',
            prompt: q('Ông kể: người Phần Lan xưa tin cực quang là do con cáo quẫy đuôi vào tuyết. Bạn con cười: “Ngu dữ!” Con nói gì?', 'Grandad says people in Finland once believed a fox made the aurora by sweeping snow with its tail. Your friend laughs, “How stupid!” What do you say?'),
            figure: { svg: figA3, alt: q('Con cáo dưới dải sáng xanh.', 'A fox under a green glow.') },
            points: [
              q('Hồi đó chưa ai biết electron, họ giải thích bằng thứ quen thuộc.', 'Nobody knew of electrons, so they used what they knew.'),
              q('Truyện hay và giữ được điều người xưa quan sát.', 'The tale is lovely and keeps what they noticed.'),
              q('Giờ mình kiểm được bằng quang phổ. Hai chuyện khác nhau.', 'Now spectra let us test. Those are two different things.')
            ],
            model: q('Con nói: “Đừng nói vậy. Hồi đó có ai biết electron là gì đâu, thấy trời sáng thì họ kể chuyện cáo. Mình thích truyện đó lắm. Còn muốn biết thật thì mình xem quang phổ. Biết đâu trăm năm sau người ta cũng cười chuyện mình đang tin.”', 'I say, “Do not say that. Nobody back then knew about electrons, so when the sky lit up they told of a fox. I love that story. If we want to know for real, we look at the spectrum. In a hundred years people may laugh at what we believe.”'),
            explain: q('Trong tiếng Phần Lan, tên của cực quang vẫn có chữ “cáo”.', 'In Finnish the name for the aurora still has the word “fox” in it.')
          }
        ],
        mission: q('Lên bản đồ, tìm ba nơi hay thấy cực quang. Chúng gần cực nào? Việt Nam cách những nơi đó xa cỡ nào?', 'On a map, find three places known for auroras. Which pole are they near? How far is Vietnam from them?')
      },
      review: {
        cards: [
          { id: 'p12au-r1', front: q('Hạt nào gây ra cực quang?', 'Which particles cause auroras?'), back: q('Electron lao xuống theo từ trường.', 'Electrons rushing down the field.') },
          { id: 'p12au-r2', front: q('Vì sao hay thấy gần cực?', 'Why near the poles?'), back: q('Đường sức từ dẫn electron tới đó.', 'Field lines lead electrons there.') },
          { id: 'p12au-r3', front: q('Khí nào cho màu xanh lá?', 'Which gas gives green?'), back: q('Oxygen.', 'Oxygen.') },
          { id: 'p12au-r4', front: q('Vì sao cực quang có màu riêng?', 'Why does it have certain colours?'), back: q('Mỗi khí có mức năng lượng riêng.', 'Each gas has its own energy levels.') },
          { id: 'p12au-r5', front: q('Thấy tin đồn đáng sợ trên mạng thì sao?', 'What about a scary rumour online?'), back: q('Kiểm nguồn trước, đừng chuyển tiếp.', 'Check the source first; do not pass it on.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
