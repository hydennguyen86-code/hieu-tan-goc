/* Lesson: b11-seacucumber — Hải sâm phun ruột và mọc lại: tái sinh, phân chia và biệt hoá tế bào, thở, ăn cát, bảo tồn (Sinh học 11, sinh trưởng và phát triển, mở rộng). */
/* Kiến thức chuẩn của chương trình Sinh học 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['b11-seacucumber/sea-lab'].model, D = M.draw;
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
  var CU = '#b45309', SA = '#fde68a', GU = '#fb7185';
  function cuke(x, y, k, c) { return '<path d="M' + (x - 34 * k) + ',' + y + ' Q' + (x - 32 * k) + ',' + (y - 18 * k) + ' ' + x + ',' + (y - 18 * k) + ' Q' + (x + 32 * k) + ',' + (y - 18 * k) + ' ' + (x + 34 * k) + ',' + y + ' Q' + (x + 32 * k) + ',' + (y + 16 * k) + ' ' + x + ',' + (y + 16 * k) + ' Q' + (x - 32 * k) + ',' + (y + 16 * k) + ' ' + (x - 34 * k) + ',' + y + ' Z" fill="' + (c || CU) + '" stroke="' + INK + '" stroke-width="4"/>' + path('M' + (x - 16 * k) + ',' + (y - 18 * k) + ' V' + (y - 25 * k) + ' M' + x + ',' + (y - 19 * k) + ' V' + (y - 27 * k) + ' M' + (x + 16 * k) + ',' + (y - 18 * k) + ' V' + (y - 25 * k), INK, 4); }
  function guts(x, y) { return path('M' + x + ',' + y + ' Q' + (x + 10) + ',' + (y - 16) + ' ' + (x + 16) + ',' + y + ' Q' + (x + 22) + ',' + (y + 16) + ' ' + (x + 30) + ',' + (y + 2), GU, 6); }
  function crab(x, y) { return path('M' + (x - 14) + ',' + (y + 8) + ' L' + (x - 22) + ',' + (y + 16) + ' M' + (x + 14) + ',' + (y + 8) + ' L' + (x + 22) + ',' + (y + 16) + ' M' + (x - 12) + ',' + (y - 6) + ' L' + (x - 20) + ',' + (y - 16) + ' M' + (x + 12) + ',' + (y - 6) + ' L' + (x + 20) + ',' + (y - 16), INK, 4) + '<ellipse cx="' + x + '" cy="' + y + '" rx="16" ry="11" fill="' + RD + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function star(x, y, r) { var p = 'M', i, a, q; for (i = 0; i < 10; i++) { a = Math.PI * (i / 5 - 0.5); q = i % 2 ? r * 0.45 : r; p += (i ? ' L' : '') + Math.round((x + q * Math.cos(a)) * 10) / 10 + ',' + Math.round((y + q * Math.sin(a)) * 10) / 10; } return '<path d="' + p + ' Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function sand(y) { return path('M54,' + y + ' H158', '#eab308', 6); }
  var figHook = q2(cuke(88, 62, 0.9) + guts(122, 64) + sand(92));

  /* learning part 1 */
  var figRel = mid(cuke(82, 62, 0.72) + star(134, 62, 21));
  var figEject = mid(cuke(78, 70, 0.65) + guts(103, 72) + crab(132, 34));
  var figBud = mid(path('M60,34 H150', INK, 5) + '<path d="M66,36 H144 L136,62 H74 Z" fill="#fecdd3" stroke="' + INK + '" stroke-width="3"/>' + path('M74,68 H136', GU, 12) + ball(88, 68, 3, WH) + ball(105, 68, 3, WH) + ball(122, 68, 3, WH));

  /* learning part 2 */
  var figBreath = mid(cuke(90, 62, 1) + path('M124,60 H92 M108,60 L100,52 M102,60 L92,68', SB, 4) + path('M156,60 H136 M143,53 L136,60 L143,67', BL, 4));
  var figSand = mid(cuke(106, 56, 0.85) + ball(62, 76, 4, SA) + ball(70, 84, 4, SA) + ball(58, 88, 4, SA) + ball(146, 76, 4, WH) + ball(152, 86, 4, WH) + ball(142, 88, 4, WH));
  var figTime = mid(cuke(84, 62, 0.75) + ball(136, 62, 19, WH) + path('M136,62 V49 M136,62 L146,66', INK, 4));

  /* learning part 3 */
  var figHuman = mid('<path d="M66,40 Q66,28 78,28 H128 Q142,28 142,40 V84 Q142,96 130,96 H78 Q66,96 66,84 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + path('M80,44 H128 Q134,54 128,60 H82 Q74,68 82,76 H128', GU, 8));
  var figFish = mid(cuke(104, 72, 0.7) + path('M62,28 H146 M66,28 Q72,84 104,96 Q136,84 142,28 M104,28 V40 M62,48 H78 M130,48 H146', DG, 3));

  /* questions */
  var figC1 = q2(cuke(104, 58, 1) + sand(90));
  var figC2 = q2(rect(58, 66, 92, 30, SA, 2) + path('M58,66 H150', INK, 4) + path('M64,44 Q74,36 84,44 Q94,52 104,44 Q114,36 124,44 Q134,52 144,44', BL, 4));
  var figP1 = q2(cuke(82, 62, 0.75) + path('M152,36 L116,58', '#a16207', 7));
  var figP2 = q2(ball(82, 60, 16, PK) + ball(82, 60, 5, INK) + ball(128, 48, 10, PK) + ball(128, 74, 10, PK));
  var figP3 = q2(cuke(82, 60, 0.75) + '<path d="M118,92 L124,34 L136,28 V92 Z M144,92 V40 L156,46 V92 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="4"/>');
  var figP4 = q2(cuke(84, 58, 0.8) + '<path d="M116,92 Q134,58 152,92 Z" fill="' + SA + '" stroke="' + INK + '" stroke-width="4"/>');
  var figP5 = ABC;
  var figP6 = q2(path('M58,46 H150', GU, 10) + path('M58,78 H150 M58,72 V84 M150,72 V84', INK, 3));
  var figA1 = q2(ball(78, 40, 13, SK) + '<path d="M62,92 Q62,60 78,60 Q94,60 94,92 Z" fill="' + BL + '" stroke="' + INK + '" stroke-width="4"/>' + cuke(130, 62, 0.55) + path('M124,74 Q118,86 126,94 M134,74 Q142,84 134,94', GY, 3));
  var figA2 = q2(path('M58,34 H150', INK, 5) + path('M70,34 V48 M104,34 V48 M138,34 V48', DG, 5) + rect(58, 80, 92, 12, SB, 4));
  var figA3 = q2(rect(62, 30, 34, 62, WH, 3) + rect(62, 48, 34, 24, OR, 1) + rect(66, 22, 26, 10, GN, 2) + rect(118, 42, 32, 42, WH, 4) + path('M134,52 V74 M123,63 H145', RD, 6));
  var figSummary = figBud;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'b11-seacucumber',
    version: 1,
    minutes: 45,
    summary: q('Khi nguy cấp, nhiều loài hải sâm phun ruột ra ngoài rồi mọc lại nhờ tế bào phân chia và biệt hoá. Chúng còn xới và làm sạch cát đáy biển.', 'In danger many sea cucumbers throw out their gut, then regrow it as cells divide and specialise. They also turn over and clean the sea bed.'),
    terms: [q('hải sâm', 'sea cucumber'), q('tái sinh', 'regeneration'), q('phân chia tế bào', 'cell division'), q('biệt hoá', 'differentiation')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Diego Viadero', verified: '2026-12-27', title: q('Vì sao hải sâm tự phun hết ruột ra ngoài?', 'Why does a sea cucumber throw out its gut? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=WC_1lnKkfqM' },
      { kind: 'video', lang: 'en', source: 'Zeeshology TV', verified: '2026-12-27', title: q('Hải sâm phun ruột rồi mọc lại (tiếng Anh)', 'Sea cucumbers eject their guts and grow them back'), url: 'https://www.youtube.com/watch?v=WA5W3bLkjts' }
    ],
    steps: {
      hook: {
        scenario: q('Dưới đáy biển có con vật nhìn y hệt trái dưa leo sần sùi. Một con cua kẹp nó. Phụt! Nó tống nguyên bộ ruột ra ngoài. Cua mải ăn, còn nó lẳng lặng bò đi. Mấy tuần sau, thợ lặn gặp lại, nó vẫn sống khoẻ.', 'On the sea bed lives an animal that looks just like a bumpy cucumber. A crab pinches it. Whoosh! It throws out its whole gut. While the crab is busy eating, it quietly crawls away. Weeks later a diver meets it again, alive and well.'),
        prompt: q('Mất cả bộ ruột, sao hải sâm không chết?', 'It lost its whole gut, so why did it not die?'),
        figure: { svg: figHook, alt: q('Hải sâm phun ruột trên cát.', 'A sea cucumber throwing out its gut.') },
        options: [
          { text: q('Nó vốn không cần ruột', 'It never needed a gut') },
          { text: q('Nó nhặt ruột cũ lắp lại', 'It put the old gut back') },
          { text: q('Nó mọc ra bộ ruột mới', 'It grew a new gut') }
        ],
        answer: 2,
        reveal: q('Nó mọc ra bộ ruột mới. Ruột cũ là thứ bỏ lại để thoát thân. Bên trong, tế bào ở chỗ từng treo ruột phân chia rồi biệt hoá, dựng lại một bộ ruột hoàn chỉnh. Tuỳ loài, việc này mất chừng một tuần tới hơn một tháng.', 'It grew a new gut. The old one was left behind so that it could escape. Inside, cells where the gut used to hang divide and specialise until a complete gut is rebuilt. Depending on the species this takes from about a week to over a month.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'b11-seacucumber/sea-lab',
        tasks: [
          { id: 'b11sq-t1', auto: true, text: q('Mở Mọc lại nhanh hay chậm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Growing back fast or slowly. Get 4 cases right on the first guess.') },
          { id: 'b11sq-t2', auto: true, text: q('Mở Ở bãi biển. Đoán đúng ngay lần đầu ở 4 câu.', 'Open On the shore. Get 4 cases right on the first guess.') },
          { id: 'b11sq-t3', auto: false, text: q('Cắt một cọng hành lá, để lại khúc gốc có rễ. Cắm vào ít nước. Mỗi ngày đo xem nó mọc lại bao nhiêu. Rồi đánh dấu.', 'Cut a spring onion and keep the base with its roots. Stand it in a little water. Measure each day how much grows back. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bỏ của chạy lấy người', 'Leave it and run'), items: [
              { svg: figRel, alt: q('Hải sâm và sao biển.', 'A sea cucumber and a starfish.'), text: q('Hải sâm là họ hàng của **sao biển** và **cầu gai**. Nó **không có não**, chỉ có vòng dây thần kinh.', 'Sea cucumbers are relatives of **starfish** and **urchins**. They have **no brain**, just a ring of nerve.') },
              { svg: figEject, alt: q('Hải sâm phun ruột, con cua ở trên.', 'A sea cucumber throwing out its gut, a crab above.'), text: q('Bị **tấn công**, nóng hay ngộp, nhiều loài **siết cơ**, tống ruột ra làm **mồi nhử**.', 'When **attacked**, too hot or short of air, many species **squeeze** their muscles and throw out the gut as **bait**.') },
              { svg: figBud, alt: q('Ống hồng mọc dưới tấm màng.', 'A pink tube growing under a membrane.'), text: q('Ruột vốn **treo** vào một tấm màng. **Mép màng** dày lên, tế bào **phân chia** rồi **biệt hoá** thành ruột mới.', 'The gut hangs from a **membrane**. Its **edge** thickens, and cells **divide** and **specialise** into a new gut.') }
          ] },
          { type: 'check', question: mc('b11sq-c1', 'predict',
            q('Vừa phun ruột xong, hải sâm chưa có ruột mới. Những ngày đó nó lấy năng lượng từ đâu?', 'A sea cucumber has just lost its gut and has no new one yet. Where does it get energy in those days?'),
            [
              [q('Từ ánh nắng, như cây', 'From sunlight, like a plant'), q('Nó có lục lạp không?', 'Does it have chloroplasts?')],
              [q('Từ chất dự trữ trong thân', 'From stores in its body'), q('Nó nằm yên, dùng dè sẻn phần đã để dành.', 'It lies still and spends its savings slowly.'), true],
              [q('Từ đống ruột vừa phun', 'From the gut it threw out'), q('Không có ruột thì tiêu hoá kiểu gì?', 'How would it digest without a gut?')],
              [q('Từ quán cơm tấm dưới đáy biển, mỗi sáng có tôm tít chạy xe giao hàng tận nơi', 'From a rice shop on the sea bed, delivered every morning by a shrimp on a scooter'), q('Tôm có biết chạy xe không?', 'Can a shrimp ride a scooter?')]
            ],
            q('Bởi vậy con nào ốm yếu sẵn thì khó qua khỏi hơn.', 'So an animal that was already weak is less likely to pull through.'),
            { svg: figC1, alt: q('Hải sâm nằm trên cát.', 'A sea cucumber on the sand.') }) },
          { type: 'chain', title: q('Một cơ thể lạ đời', 'A very odd body'), items: [
              { svg: figBreath, alt: q('Mũi tên nước đi vào phía đuôi.', 'A water arrow entering the tail end.'), text: q('Nhiều loài **thở bằng hậu môn**: hút nước vào, **ống phân nhánh** bên trong lấy oxygen.', 'Many **breathe through the anus**: water is drawn in and **branching tubes** inside take the oxygen.') },
              { svg: figSand, alt: q('Hạt cát vàng đi vào, hạt trắng đi ra.', 'Yellow grains in, white grains out.'), text: q('Nó **nuốt cát**, tiêu hoá **vụn hữu cơ** bám trên đó, rồi thải cát ra.', 'It **swallows sand**, digests the **organic scraps** on it and passes the sand out.') },
              { svg: figTime, alt: q('Hải sâm và đồng hồ.', 'A sea cucumber and a clock.'), text: q('Có loài mọc lại ruột trong **chừng một tuần**, có loài mất **hơn một tháng**.', 'Some species regrow the gut in **about a week**, others take **over a month**.') }
          ] },
          { type: 'check', question: mc('b11sq-c2', 'predict',
            q('Người ta vớt sạch hải sâm khỏi một bãi cát dưới biển. Vài tháng sau, lớp cát ở đó thế nào?', 'People remove every sea cucumber from a patch of sea bed. A few months later, what is the sand there like?'),
            [
              [q('Sạch bóng như vừa lau', 'Sparkling clean'), q('Ai còn ở đó để ăn vụn bẩn?', 'Who is left to eat the scraps?')],
              [q('Không khác gì lúc trước', 'No different at all'), q('Mất đi hàng trăm cái máy xúc tí hon thì sao?', 'What if hundreds of tiny diggers vanish?')],
              [q('Bí hơn, oxygen khó thấm xuống', 'Stuffy, with less oxygen getting in'), q('Không ai xới cát lên nữa.', 'No one turns the sand over any more.'), true],
              [q('Cát buồn quá nên rủ nhau dọn nhà lên bờ, mở lớp dạy xây lâu đài cho trẻ em', 'The sand is so lonely that it moves ashore and opens a castle-building school for children'), q('Cát có tự đi được không?', 'Can sand walk?')]
            ],
            q('Một thí nghiệm ở Fiji cho thấy đúng như vậy. Con vật chậm chạp này lại là người làm vườn của đáy biển.', 'An experiment in Fiji found just that. This slow animal is the gardener of the sea bed.'),
            { svg: figC2, alt: q('Lớp cát dưới mặt nước.', 'A layer of sand under water.') }) },
          { type: 'chain', title: q('Còn người thì sao?', 'And what about people?'), items: [
              { svg: figHuman, alt: q('Bụng người với ống ruột.', 'A human belly with its gut.'), text: q('Ruột người **không** mọc lại cả bộ. Nhưng **lớp lót** trong ruột vẫn thay mới sau **vài ngày**.', 'A human gut does **not** regrow whole. Yet its **lining** is renewed every **few days**.') },
              { svg: figFish, alt: q('Hải sâm trong lưới.', 'A sea cucumber in a net.'), text: q('Hải sâm bị **đánh bắt quá mức**, nhiều loài đang **nguy cấp**. Gặp thì ngắm thôi.', 'Sea cucumbers are **overfished** and a number of species are **endangered**. If you meet one, just look.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta kể chung cho “hải sâm”. Thật ra có hơn một nghìn loài, không phải loài nào cũng phun ruột.', 'We speak of “sea cucumbers” in general. There are over a thousand species, and not all throw out their gut.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: tế bào nào phân chia? Chúng nhận nghề gì sau đó?', 'Ask: which cells divide? What jobs do they take up?') },
        keyPoints: [
          { svg: figEject, alt: q('Phun ruột là cách thoát thân.', 'Throwing out the gut is an escape.'), text: q('Cái giá rất đắt.', 'The price is high.') },
          { svg: figBud, alt: q('Tái sinh: phân chia rồi biệt hoá.', 'Regrowth: divide, then specialise.'), text: q('Thiếu một bước là hỏng.', 'Miss one step and it fails.') },
          { svg: figSand, alt: q('Hải sâm xới và lọc cát đáy biển.', 'They turn and clean sea-bed sand.'), text: q('Mất chúng, đáy biển bí khí.', 'Without them the bed grows stuffy.') }
        ],
        links: [
          { lesson: 'b11-animal-growth', note: q('Con đã biết cơ thể lớn lên nhờ tế bào phân chia và biệt hoá. Hải sâm trưởng thành dùng lại đúng hai việc đó để dựng bộ ruột mới.', 'You know that bodies grow as cells divide and specialise. An adult sea cucumber uses the same two steps again to rebuild its gut.') }
        ]
      },
      practice: {
        questions: [
          mc('b11sq-p1', 'find-error',
            q('Bạn nói: “Phun ruột có mất gì đâu, mọc lại được mà. Lấy que chọc cho nó phun coi chơi!” Nhầm ở đâu?', 'A friend says, “Losing its gut costs nothing, it grows back. Poke it with a stick and watch the show!” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Làm ra một bộ ruột mới có cần nguyên liệu không?', 'Does a new gut need raw material?')],
              [q('Nó không phun khi bị chọc', 'Poking never triggers it'), q('Bị tấn công thì nó làm gì?', 'What does it do under attack?')],
              [q('Que gỗ không chạm tới nó', 'A stick cannot reach it'), q('Vấn đề là cây que hay là con vật?', 'Is the stick the issue, or the animal?')],
              [q('Mọc lại được nhưng phải trả giá: nó nhịn đói lâu, hao sức, yếu đi và dễ bị ăn thịt hơn', 'It can regrow, but at a price: a long fast, much energy spent, a weaker body and more risk of being eaten'), q('Đó là nước cờ cuối cùng, không phải trò biểu diễn.', 'It is a last resort, not a performance.'), true]
            ],
            q('Con vật làm được điều kì diệu không có nghĩa là nó không khổ.', 'An animal can do something amazing and still suffer for it.'),
            { svg: figP1, alt: q('Cây que chĩa vào hải sâm.', 'A stick pointed at a sea cucumber.') }),
          mc('b11sq-p2', 'what-if',
            q('Giả sử ở chỗ mọc ruột, tế bào cứ phân chia mà không biệt hoá. Cái mọc ra sẽ thế nào?', 'Suppose that where the gut regrows, cells keep dividing but never specialise. What grows there?'),
            [
              [q('Bộ ruột dài gấp đôi', 'A gut twice as long'), q('Tế bào có thành tế bào ruột chưa?', 'Have they become gut cells yet?')],
              [q('Một con hải sâm con', 'A baby sea cucumber'), q('Muốn có cả con vật thì cần bao nhiêu loại tế bào?', 'How many cell types does a whole animal need?')],
              [q('Một khối tế bào không tiêu hoá được gì', 'A lump of cells that digests nothing'), q('Không có tế bào tiết enzyme, không có tế bào cơ.', 'No enzyme-making cells and no muscle cells.'), true],
              [q('Một dàn nhạc tế bào chuyên chơi đám cưới cho cá hề và bạch tuộc ở rạn san hô', 'A cell orchestra that plays at weddings for clownfish and octopuses on the reef'), q('Tế bào có biết chơi đàn không?', 'Can cells play music?')]
            ],
            q('Đông tế bào thôi chưa đủ. Mỗi tế bào còn phải nhận một nghề.', 'Having many cells is not enough. Each one must also take up a job.'),
            { svg: figP2, alt: q('Một tế bào và hai tế bào con.', 'One cell and two daughter cells.') }),
          mc('b11sq-p3', 'explain',
            q('Hải sâm lúc mềm nhũn chui lọt khe đá, lúc lại cứng ngắc kéo không ra. Nó không có bộ xương. Làm sao được vậy?', 'A sea cucumber can be soft enough to pour into a crack, then so stiff you cannot pull it out. It has no skeleton of bones. How?'),
            [
              [q('Nó uống nước đá cho cứng', 'It drinks iced water'), q('Nước biển trong khe có đông không?', 'Does sea water freeze in the crack?')],
              [q('Da nó có mô liên kết đổi được độ cứng: thần kinh ra lệnh thì các sợi khoá vào nhau hoặc buông nhau ra', 'Its skin has connective tissue of changeable stiffness: on a nerve signal the fibres lock together or let go'), q('Cứng mà ít tốn sức, vì không phải gồng cơ suốt.', 'It stays stiff cheaply, with no need to keep muscles tensed.'), true],
              [q('Nó mọc xương tạm thời', 'It grows bones for a while'), q('Xương có mọc rồi tan trong một phút không?', 'Can bone come and go in a minute?')],
              [q('Khe đá tự siết lại', 'The crack squeezes shut'), q('Đá có cử động được không?', 'Can rock move?')]
            ],
            q('Các kĩ sư đang bắt chước ý này để làm vật liệu lúc cứng lúc mềm.', 'Engineers are copying the idea for materials that switch between stiff and soft.'),
            { svg: figP3, alt: q('Hải sâm cạnh khe đá.', 'A sea cucumber beside a crack.') }),
          {
            id: 'b11sq-p4', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi con hải sâm ở một bãi biển nuốt rồi thải ra 45 g cát mỗi ngày. Bãi có 200 con. Sau 30 ngày, chúng xử lí bao nhiêu kg cát?', 'On one beach each sea cucumber swallows and passes 45 g of sand a day. There are 200 of them. How many kg of sand do they process in 30 days?'),
            figure: { svg: figP4, alt: q('Hải sâm và đống cát.', 'A sea cucumber and a sand pile.') },
            answer: 270, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 9, feedback: q('Đó mới là một ngày.', 'That is for one day.') },
              { value: 270000, feedback: q('Con chưa đổi gam ra kilôgam.', 'You have not changed grams to kilograms.') }
            ],
            wrongFeedback: q('Tính cho một ngày trước.', 'Work out one day first.'),
            hint: q('Mỗi ngày 9 kg, rồi nhân số ngày.', '9 kg a day, then times the days.'),
            explain: q('Đó là số ví dụ. Loài to ăn nhiều hơn, loài nhỏ ăn ít hơn.', 'These are example figures. Large species eat more and small ones less.')
          },
          {
            id: 'b11sq-p5', type: 'order', kind: 'predict',
            prompt: q('Hải sâm làm lại bộ ruột: xếp thứ tự.', 'A sea cucumber rebuilds its gut: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Ruột cũ đứt rời, bị tống ra', 'The old gut breaks loose and is thrown out') },
              { text: q('Vết đứt khép lại', 'The torn ends close up') },
              { text: q('Mầm ruột dày lên dọc theo màng', 'A gut bud thickens along the membrane') },
              { text: q('Ruột mới có lòng rỗng, bắt đầu tiêu hoá', 'The new gut is hollow and starts to digest') }
            ],
            wrongFeedback: q('Muốn xây nhà mới thì phải dọn và vá chỗ hỏng trước.', 'Before building, clear out and patch the damage.'),
            hint: q('Đứt, khép, dày, rỗng.', 'Break, close, thicken, hollow.'),
            explain: q('Người ta đếm được bước này nhờ mổ xem ở nhiều ngày khác nhau.', 'Scientists worked this out by looking at animals on different days.')
          },
          mc('b11sq-p6', 'compute',
            q('Ruột của một con hải sâm vốn dài 60 cm. Sau khi phun hết, nó mọc lại được 21 cm. Đã mọc lại bao nhiêu phần trăm?', 'A sea cucumber’s gut was 60 cm long. After losing all of it, 21 cm has grown back. What percentage has regrown?'),
            [
              [q('35%', '35%'), q('Lấy 21 chia 60.', 'Take 21 over 60.'), true],
              [q('65%', '65%'), q('Đó là phần còn thiếu.', 'That is what is still missing.')],
              [q('26%', '26%'), q('Con cộng hai số lại làm mẫu.', 'You added both numbers in the bottom.')],
              [q('21%', '21%'), q('Đó là số xăng-ti-mét.', 'That is the length in centimetres.')]
            ],
            q('Dài chưa phải là xong: ruột còn phải có đủ các lớp thì mới làm việc được.', 'Length is not everything: the gut also needs all its layers before it works.'),
            { svg: figP6, alt: q('Đoạn ruột và thước đo.', 'A length of gut and a ruler.') })
        ]
      },
      apply: {
        intro: q('Sợi trắng dính tay, hàng móc treo ống, và viên thuốc “trị mọi bệnh”.', 'White threads on a hand, a row of pipe hooks and pills that “cure everything”.'),
        questions: [
          mc('b11sq-a1', 'real-world',
            q('Trên bãi đá, em con nhặt con hải sâm lên. Nó phun sợi trắng dính đầy tay, em hoảng, vung tay lia lịa. Con làm gì?', 'On a rocky shore your little sibling picks up a sea cucumber. It squirts sticky white threads all over the hand, and the child panics and flails. What do you do?'),
            [
              [q('Giữ tay em, thả con vật xuống nước, gỡ sợi rồi rửa tay', 'Hold the hand, lower the animal into water, peel off the threads and wash'), q('Em hết sợ, con vật cũng về được nhà.', 'The child calms down and the animal gets home.'), true],
              [q('Dùng răng cắn cho sợi đứt', 'Bite the threads off'), q('Sợi có chất độc, đưa vào miệng có nên không?', 'The threads hold a toxin; should they go in a mouth?')],
              [q('Ném con vật lên bờ cát nóng', 'Throw it on the hot sand'), q('Con vật đang tấn công hay đang sợ?', 'Is it attacking or frightened?')],
              [q('Khen em có đôi găng tay ren mới rất đẹp rồi rủ em đi dự tiệc cưới', 'Admire the lovely new lace gloves and invite the child to a wedding party'), q('Em đang hoảng, có muốn đi tiệc không?', 'Does a panicking child want a party?')]
            ],
            q('Đừng dụi mắt. Lỡ dính vào mắt: rửa nước sạch thật lâu rồi đi khám ngay. Da rát, nổi đỏ nhiều cũng đi khám.', 'Do not rub your eyes. If it gets in an eye, rinse long with clean water and see a doctor at once. See one for a bad rash too.'),
            { svg: figA1, alt: q('Em nhỏ và con hải sâm phun sợi.', 'A child and a sea cucumber squirting threads.') }),
          mc('b11sq-a2', 'connect',
            q('Thợ gỡ hết ống nước cũ trên tường nhưng để lại hàng móc treo. Ống mới gắn đúng theo hàng móc đó. Giống điều gì trong bài?', 'A plumber takes all the old pipe off a wall but leaves the row of hooks. The new pipe follows the same hooks. What in the lesson is this like?'),
            [
              [q('Hải sâm hút nước để thở', 'Drawing in water to breathe'), q('Câu này hỏi về nước hay về chỗ gắn?', 'Is this about water or about where things hang?')],
              [q('Cát được ăn rồi thải ra', 'Sand eaten and passed out'), q('Có thứ gì được làm sạch không?', 'Is anything being cleaned?')],
              [q('Kẻ địch mải ăn mồi nhử', 'An enemy busy with the bait'), q('Ai là kẻ địch trong chuyện này?', 'Who is the enemy here?')],
              [q('Phần treo ruột vẫn còn nguyên trong bụng, nên ruột mới nằm lại đúng vị trí của bộ ruột trước', 'What held the gut is still there inside the body, so the new gut ends up just where the last one was'), q('Nhờ có dấu chỗ sẵn, thân không phải đoán ruột nằm đâu.', 'With the place already marked, the body need not guess.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: thợ mang ống từ tiệm tới, còn hải sâm tự làm ruột từ tế bào của chính nó.', 'The picture breaks at one point: the plumber brings pipe from a shop, while the sea cucumber makes its gut from its own cells.'),
            { svg: figA2, alt: q('Hàng móc trên tường và ống mới.', 'A row of hooks and a new pipe.') }),
          {
            id: 'b11sq-a3', type: 'open', kind: 'explain',
            prompt: q('Bà bị tiểu đường. Bà nghe quảng cáo “viên hải sâm trị dứt mọi bệnh”, định bỏ thuốc bác sĩ kê để dành tiền mua. Con nói gì với bà?', 'Grandma has diabetes. She heard an advert for “sea cucumber pills that cure everything” and plans to stop her prescribed medicine to pay for them. What do you say to her?'),
            figure: { svg: figA3, alt: q('Hũ thuốc quảng cáo và dấu chữ thập.', 'A jar of advertised pills and a cross.') },
            points: [
              q('Nhẹ nhàng hỏi bà nghe ở đâu, đừng chê bà.', 'Ask gently where she heard it; do not mock.'),
              q('Xin bà đừng bỏ thuốc, gọi hỏi bác sĩ đã.', 'Beg her to keep her medicine and ask the doctor.'),
              q('“Trị dứt mọi bệnh” là dấu hiệu lừa bán hàng.', '“Cures everything” is a sign of a scam.')
            ],
            model: q('Con ngồi xuống cạnh bà: “Bà nghe ở đâu vậy bà? Con sợ quá. Hải sâm mọc lại ruột được là nhờ tế bào của nó, bà uống vô đâu có vậy. Thứ gì trị hết mọi bệnh là con nghi lắm. Bà uống thuốc như cũ nha, mai con với mẹ đưa bà đi hỏi bác sĩ.”', 'I sit by her: “Where did you hear that, Grandma? It scares me. It regrows its gut with its own cells; swallowing it will not do that for you. Anything that cures all makes me suspicious. Please keep taking your medicine. Tomorrow Mum and I will take you to ask the doctor.”'),
            explain: q('Bỏ thuốc tiểu đường có thể rất nguy hiểm. Người bệnh lơ mơ, thở nhanh, ói nhiều: gọi 115 ngay.', 'Stopping diabetes medicine can be very dangerous. If the person is confused, breathing fast or vomiting a lot, call 115 at once.')
          }
        ],
        mission: q('Hỏi cả nhà: vết trầy da của ai lành nhanh nhất? Da mình cũng mọc lại nhờ tế bào phân chia đó.', 'Ask your family: whose graze healed fastest? Skin also grows back through dividing cells.')
      },
      review: {
        cards: [
          { id: 'b11sq-r1', front: q('Vì sao hải sâm phun ruột?', 'Why throw out the gut?'), back: q('Để làm mồi nhử rồi thoát thân.', 'As bait, so it can escape.') },
          { id: 'b11sq-r2', front: q('Ruột mới mọc ra nhờ hai việc gì?', 'Which two steps rebuild the gut?'), back: q('Tế bào phân chia, rồi biệt hoá.', 'Cells divide, then specialise.') },
          { id: 'b11sq-r3', front: q('Hải sâm giúp gì cho đáy biển?', 'How do they help the sea bed?'), back: q('Xới cát, ăn vụn hữu cơ.', 'They turn sand and eat scraps.') },
          { id: 'b11sq-r4', front: q('Ruột người có mọc lại cả bộ không?', 'Can a human gut regrow whole?'), back: q('Không, chỉ lớp lót được thay mới.', 'No, just its lining is renewed.') },
          { id: 'b11sq-r5', front: q('Dính sợi của hải sâm thì tránh làm gì?', 'Sticky threads on you: what to avoid?'), back: q('Đừng dụi mắt, đừng đưa vào miệng.', 'Do not rub your eyes or put it in your mouth.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
