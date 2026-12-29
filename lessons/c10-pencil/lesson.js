/* Lesson: c10-pencil — Ruột bút chì: than chì và đất sét, liên kết cộng hoá trị trong tấm, lực yếu giữa các tấm, H và B, dẫn điện (Hoá 10, liên kết, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 10; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c10-pencil/lead-lab'].model, D = M.draw;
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
  function pen(x, y, k, c) { return '<path d="M' + (x + 26 * k) + ',' + (y - 38 * k) + ' L' + (x + 40 * k) + ',' + (y - 28 * k) + ' L' + (x + 2 * k) + ',' + (y + 22 * k) + ' L' + (x - 12 * k) + ',' + (y + 12 * k) + ' Z" fill="' + (c || YL) + '" stroke="' + INK + '" stroke-width="4"/><path d="M' + (x - 12 * k) + ',' + (y + 12 * k) + ' L' + (x + 2 * k) + ',' + (y + 22 * k) + ' L' + (x - 18 * k) + ',' + (y + 34 * k) + ' Z" fill="' + BK + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function hex(x, y, r) { var h = r * 0.866; return 'M' + x + ',' + (y - r) + ' L' + (x + h) + ',' + (y - r / 2) + ' V' + (y + r / 2) + ' L' + x + ',' + (y + r) + ' L' + (x - h) + ',' + (y + r / 2) + ' V' + (y - r / 2) + ' Z '; }
  function slab(x, y, c) { return '<path d="M' + (x + 14) + ',' + y + ' H' + (x + 78) + ' L' + (x + 64) + ',' + (y + 14) + ' H' + x + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function page(x, y) { return rect(x, y, 48, 60, WH, 2); }
  var figHook = q2(page(62, 34) + path('M70,56 Q78,46 86,56 Q94,66 102,56', DG, 5) + pen(122, 60, 0.9));

  /* learning part 1 */
  var figMix = mid(rect(60, 56, 92, 14, BK, 6) + ball(80, 36, 10, BK) + ball(130, 36, 10, '#d6b48a'));
  var figHex = mid(path(hex(86, 50, 18) + hex(117.2, 50, 18) + hex(101.6, 77, 18), INK, 4));
  var figLayers = mid(slab(62, 72, GY) + slab(62, 52, GY) + slab(76, 32, GY) + path('M112,24 H134 M127,17 L134,24 L127,31', RD, 4));

  /* learning part 2 */
  var figRough = mid(path('M56,88 L66,74 L76,88 L86,74 L96,88 L106,74 L116,88 L126,74 L136,88 L146,74 L156,88', DG, 4) + pen(108, 36, 0.8) + ball(76, 76, 3, BK) + ball(96, 76, 3, BK) + ball(86, 66, 3, BK));
  var figKiln = mid('<path d="M66,96 V60 Q66,28 104,28 Q142,28 142,60 V96 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="4"/>' + rect(84, 58, 40, 8, BK, 3) + '<path d="M92,96 Q88,82 104,74 Q120,82 116,96 Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>');
  var figHB = mid(path('M60,38 H150', GY, 4) + path('M60,62 H150', DG, 7) + path('M60,88 H150', INK, 13));

  /* learning part 3 */
  var figOne = mid(slab(64, 52, GY) + '<path d="M70,32 H138 Q148,32 146,46" fill="none" stroke="' + YL + '" stroke-width="9"/>');
  var figLock = mid(rect(60, 52, 40, 38, YL, 4) + path('M68,52 V40 Q80,24 92,40 V52', INK, 5) + ball(80, 70, 4, INK) + rect(122, 42, 26, 48, GN, 4) + rect(130, 34, 10, 8, GY, 1));

  /* questions */
  var figC1 = q2('<path d="M58,48 L70,32 H94 L106,48 L82,82 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="4"/>' + path('M58,48 H106', INK, 3) + rect(118, 46, 34, 30, BK, 5));
  var figC2 = q2(path('M64,84 V40 H84 M116,40 H142 V84 H64', INK, 4) + rect(84, 34, 32, 12, BK, 4) + ball(142, 64, 10, YL) + rect(54, 58, 20, 14, GY, 2));
  var figP1 = q2(rect(60, 34, 86, 14, YL, 3) + rect(60, 66, 86, 14, BL, 3) + '<path d="M146,34 L158,41 L146,48 Z M146,66 L158,73 L146,80 Z" fill="' + BK + '" stroke="' + INK + '" stroke-width="3"/>');
  var figP2 = q2(slab(64, 70, GY) + slab(64, 56, GY) + slab(64, 42, GY));
  var figP3 = q2(rect(60, 44, 40, 26, PK, 5) + pen(124, 58, 0.8));
  var figP4 = q2(path('M58,42 H150', GY, 5) + slab(64, 58, GY) + slab(64, 74, GY));
  var figP5 = ABC;
  var figP6 = q2(rect(62, 56, 84, 12, BK, 5) + path('M56,86 H150', INK, 4));
  var figA1 = q2('<path d="M62,94 V58 Q62,50 68,50 V34 Q72,28 76,34 V28 Q80,22 84,28 V26 Q88,20 92,28 V34 Q96,30 100,36 V94 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="4"/>' + ball(82, 70, 4, BK) + pen(130, 56, 0.7));
  var figA2 = q2(slab(58, 72, SB) + slab(64, 58, PK) + slab(70, 44, YL) + slab(76, 30, SB));
  var figA3 = q2(page(60, 32) + path('M70,62 L78,48 L88,64 L96,50', GY, 3) + rect(118, 50, 32, 22, PK, 5));
  var figSummary = figLayers;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c10-pencil',
    version: 1,
    minutes: 45,
    summary: q('Ruột bút chì là than chì trộn đất sét. Trong mỗi tấm, carbon nối rất chặt; giữa các tấm chỉ hút nhau yếu nên dễ trượt ra, bám lên giấy.', 'A pencil core is graphite and clay. Carbon atoms bond tightly within sheets, but sheets attract weakly, so they slide off onto paper.'),
    terms: [q('than chì', 'graphite'), q('liên kết cộng hoá trị', 'covalent bond'), q('lực van der Waals', 'van der Waals force'), q('dạng thù hình', 'allotrope')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ủa Sao Ta?', verified: '2026-12-27', title: q('Ruột bút chì có thật sự là chì?', 'Is pencil lead really lead? (Vietnamese)'), url: 'https://www.youtube.com/watch?v=vCa3Rv9qgIc' },
      { kind: 'video', lang: 'en', source: 'Engineering Uncovered', verified: '2026-12-27', title: q('Bút chì được làm thế nào? (tiếng Anh)', 'How pencils are made'), url: 'https://www.youtube.com/watch?v=uHvfW697FnU' }
    ],
    steps: {
      hook: {
        scenario: q('Cả lớp đang vẽ. Lan ấn nhẹ, một vệt xám hiện ra. Ấn mạnh, vệt đen sì. Cây bút này không có bình mực, không có pin, để cả năm cũng không khô. Lan gọt bút ra xem: bên trong chỉ có một que đen bóng.', 'The class is drawing. Lan presses lightly and a grey line appears. Lan presses hard and it turns black. This pen has no ink tank and no battery, and it never dries out. Lan sharpens it to look: inside there is just a shiny black stick.'),
        prompt: q('Que đen đó để lại nét trên giấy bằng cách nào?', 'How does that black stick leave a line on paper?'),
        figure: { svg: figHook, alt: q('Tờ giấy có nét vẽ và cây bút chì.', 'A sheet with a line and a pencil.') },
        options: [
          { text: q('Nó rỉ ra mực đen', 'It leaks black ink') },
          { text: q('Nó đốt cháy mặt giấy', 'It scorches the paper') },
          { text: q('Từng lớp mỏng bong ra, bám lại', 'Thin layers peel off and stay') }
        ],
        answer: 2,
        reveal: q('Từng lớp mỏng bong ra rồi bám vào giấy. Que đen là than chì, gồm vô số tấm carbon xếp chồng. Các tấm hút nhau rất yếu, nên quẹt nhẹ là trượt ra. Mặt giấy có sợi nhỏ li ti giữ chúng lại. Ấn mạnh thì nhiều tấm rơi ra hơn, nét đậm hơn.', 'Thin layers peel off and cling to the paper. The black stick is graphite, countless carbon sheets in a stack. They attract each other so weakly that a light stroke slides them off. Tiny paper fibres hold them. Press harder and more sheets come off, so the line is darker.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c10-pencil/lead-lab',
        tasks: [
          { id: 'c10pc-t1', auto: true, text: q('Mở Nét đậm hay nhạt. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Dark or faint line. Get 4 cases right on the first guess.') },
          { id: 'c10pc-t2', auto: true, text: q('Mở Dùng bút an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Safe with pencils. Get 4 cases right on the first guess.') },
          { id: 'c10pc-t3', auto: false, text: q('Tô đen kín một ô giấy bằng bút chì. Xoa ngón tay lên: có trơn không? Nghiêng giấy ra ánh sáng: có bóng như kim loại không? Rửa tay. Rồi đánh dấu.', 'Shade a patch of paper solid black. Rub it with a finger: is it slippery? Tilt it to the light: does it shine like metal? Wash your hands. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Những tấm lưới xếp chồng', 'Nets in a stack'), items: [
              { svg: figMix, alt: q('Que đen làm từ hai thứ bột.', 'A black stick made from two powders.'), text: q('Ruột bút là **than chì** trộn **đất sét**. Tên “chì” còn lại từ thời người xưa **nhận nhầm**.', 'The core is **graphite** mixed with **clay**. The name “lead” remains from an old **mix-up**.') },
              { svg: figHex, alt: q('Ba hình sáu cạnh nối nhau.', 'Three joined hexagons.'), text: q('Than chì toàn **carbon**. Mỗi nguyên tử nối chặt với **ba** nguyên tử bên cạnh, thành **tấm lưới** phẳng.', 'Graphite is all **carbon**. Each atom bonds tightly to **three** neighbours, making a flat **net**.') },
              { svg: figLayers, alt: q('Ba tấm xếp chồng, tấm trên trượt đi.', 'Three stacked sheets, the top one sliding.'), text: q('Các tấm xếp **chồng** lên nhau, chỉ có **lực hút yếu** ở giữa. Đẩy nhẹ là **trượt**.', 'The sheets lie in a **stack** with just a **weak attraction** between. A light push makes them **slide**.') }
          ] },
          { type: 'check', question: mc('c10pc-c1', 'explain',
            q('Kim cương cũng toàn carbon như than chì. Vì sao kim cương cứng nhất nhì thế giới, còn than chì mềm tới mức quẹt ra giấy?', 'Diamond is all carbon too, just like graphite. Why is diamond among the hardest things on Earth while graphite rubs off on paper?'),
            [
              [q('Kim cương có pha kim loại', 'Diamond has metal in it'), q('Đề bài nói kim cương gồm những gì?', 'What is diamond made of, says the question?')],
              [q('Các nguyên tử nối nhau kiểu khác', 'The atoms are joined differently'), q('Kim cương nối bốn phía thành khối, không có tấm nào để trượt.', 'In diamond each atom joins four ways into a solid block, with no sheets to slide.'), true],
              [q('Than chì bị ngấm nước', 'Graphite is soggy'), q('Sấy thật khô thì nó có cứng lên không?', 'Would drying make it hard?')],
              [q('Kim cương tập thể dục mỗi sáng, còn than chì thì nằm ngủ nướng tới trưa mới dậy', 'Diamond does push-ups every morning, while graphite lies in bed until noon'), q('Cục đá có tập thể dục được không?', 'Can a stone do push-ups?')]
            ],
            q('Cùng một nguyên tố, xếp khác nhau thì tính chất khác hẳn. Người ta gọi đó là các dạng thù hình.', 'Same element, different arrangement, very different behaviour. These forms are called allotropes.'),
            { svg: figC1, alt: q('Viên kim cương và cục than chì.', 'A diamond and a lump of graphite.') }) },
          { type: 'chain', title: q('Từ ruột bút tới trang giấy', 'From core to page'), items: [
              { svg: figRough, alt: q('Mặt giấy lởm chởm giữ lại hạt đen.', 'A jagged paper surface holding black grains.'), text: q('Mặt giấy đầy **sợi nhỏ**, giống cái giũa. Nó **cào** than chì ra và giữ lại trong khe.', 'Paper is full of **tiny fibres**, like a file. It **scrapes** graphite off and keeps it in the gaps.') },
              { svg: figKiln, alt: q('Que đen trong lò nung.', 'A black stick in a kiln.'), text: q('Năm **1795**, Conté trộn than chì với **đất sét** rồi **nung**. Càng nhiều đất sét, ruột càng **cứng**.', 'In **1795** a Frenchman, Conte, mixed graphite with **clay** and **baked** it. More clay makes a **harder** core.') },
              { svg: figHB, alt: q('Ba nét từ nhạt tới đậm.', 'Three lines from pale to dark.'), text: q('**H** là cứng, nét nhạt. **B** là đen, nét đậm. **HB** nằm ở giữa.', '**H** means hard, with a pale line. **B** means black, with a dark line. **HB** sits between.') }
          ] },
          { type: 'check', question: mc('c10pc-c2', 'explain',
            q('Nối que than chì vào mạch pin, đèn sáng. Thay bằng que gỗ, đèn tắt. Trong than chì có gì mà gỗ không có?', 'A graphite rod in a battery circuit lights the lamp. Swap in a wooden stick and it goes out. What does graphite have that wood lacks?'),
            [
              [q('Có một viên pin nhỏ xíu', 'A tiny battery'), q('Tháo pin ngoài ra, đèn còn sáng không?', 'Take away the real battery: does it still glow?')],
              [q('Có màu đen dẫn điện', 'A black colour that conducts'), q('Sơn đen que gỗ thì đèn có sáng không?', 'Would black paint make wood conduct?')],
              [q('Có electron chạy tự do trong tấm', 'Electrons free to roam its sheets'), q('Mỗi carbon góp ra một electron không bị buộc chặt.', 'Each carbon gives one electron that is not tied down.'), true],
              [q('Có một đường hầm bí mật cho đom đóm chạy qua mang ánh sáng tới tặng cái đèn', 'A secret tunnel where fireflies run through carrying light as a present for the lamp'), q('Đom đóm có chui vừa que đó không?', 'Would fireflies fit in that rod?')]
            ],
            q('Carbon có bốn electron hoá trị, mới dùng ba để nối. Chỉ thử với pin nhỏ, tuyệt đối không dùng ổ điện.', 'Carbon has four outer electrons and uses three for bonds. Test with a small battery and never with a wall socket.'),
            { svg: figC2, alt: q('Mạch điện có que đen và bóng đèn.', 'A circuit with a black rod and a lamp.') }) },
          { type: 'chain', title: q('Họ hàng của bút chì', 'Relatives of the pencil'), items: [
              { svg: figOne, alt: q('Miếng băng keo bóc một tấm mỏng.', 'Sticky tape peeling a thin sheet.'), text: q('Một tấm lưới riêng lẻ gọi là **graphene**. Hai nhà khoa học bóc nó bằng **băng keo**, sau đoạt giải **Nobel**.', 'A single net is called **graphene**. Two scientists peeled it with **sticky tape** and later won a **Nobel** prize.') },
              { svg: figLock, alt: q('Ổ khoá và cục pin.', 'A padlock and a battery.'), text: q('Bột than chì **trơn**, dùng tra **ổ khoá**. Nó còn nằm trong **pin** điện thoại.', 'Graphite powder is **slippery** and eases stiff **locks**. It also sits inside phone **batteries**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ta nói các tấm tự trượt lên nhau. Thật ra hơi nước và không khí chen giữa các tấm cũng giúp chúng trượt dễ hơn.', 'We say the sheets just slide. In truth, water vapour and air between them also help them slip.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: bên trong mỗi tấm nối chặt cỡ nào? Giữa các tấm thì sao?', 'Ask: how strong is the grip within a sheet? And between sheets?') },
        keyPoints: [
          { svg: figHex, alt: q('Trong tấm: mỗi C nối ba C khác.', 'In a sheet each C bonds to three.'), text: q('Liên kết cộng hoá trị, rất chắc.', 'Covalent bonds, very strong.') },
          { svg: figLayers, alt: q('Giữa các tấm: lực hút yếu.', 'Between sheets: weak attraction.'), text: q('Vì vậy dễ trượt ra thành nét.', 'So they slide off as a line.') },
          { svg: figHB, alt: q('Nhiều đất sét thì cứng, nét nhạt.', 'More clay: harder, paler.'), text: q('Nhiều than chì thì mềm, nét đậm.', 'More graphite: softer, darker.') }
        ],
        links: [
          { lesson: 'c10-bonding', note: q('Con đã biết liên kết cộng hoá trị là dùng chung electron. Trong tấm than chì, mỗi carbon nối kiểu đó với ba carbon khác.', 'You know that a covalent bond is a shared pair of electrons. In a graphite sheet each carbon joins three others that way.') }
        ]
      },
      practice: {
        questions: [
          mc('c10pc-p1', 'find-error',
            q('Bạn nói: “Bút 8B đen hơn bút HB vì trong ruột có nhiều chì hơn.” Nhầm ở đâu?', 'A friend says, “An 8B pencil is blacker than an HB because its core has more lead metal.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Ruột bút làm từ chất gì?', 'What is the core made of?')],
              [q('Bút 8B nhạt hơn bút HB', '8B is the paler one'), q('Chữ B là viết tắt của từ gì?', 'What does the B stand for?')],
              [q('Hai bút chỉ khác màu vỏ', 'They differ just in paint'), q('Quẹt thử hai cây có giống nhau không?', 'Do the two make equal lines?')],
              [q('Không cây nào có chì cả; 8B nhiều than chì, ít đất sét nên mềm hơn và nhả ra nhiều bột hơn', 'Neither has any lead; 8B holds more graphite and less clay, so it is softer and sheds more powder'), q('Đổi tỉ lệ hai thứ trộn là đổi được độ đen.', 'Changing the mix changes the blackness.'), true]
            ],
            q('Hoạ sĩ thường có cả bộ, từ cứng tới mềm, để vẽ chỗ sáng chỗ tối.', 'Artists often keep a whole set, hard to soft, for light and dark areas.'),
            { svg: figP1, alt: q('Hai cây bút chì khác màu.', 'Two pencils of different colours.') }),
          mc('c10pc-p2', 'what-if',
            q('Giả sử các tấm carbon dính vào nhau cũng chặt như các nguyên tử trong cùng một tấm. Lấy que đó viết lên giấy thì sao?', 'Suppose the carbon sheets clung to each other as tightly as the atoms inside one sheet. What if you wrote on paper with such a rod?'),
            [
              [q('Nét đen hơn bình thường', 'A blacker line than usual'), q('Bột có dễ bong ra nữa không?', 'Would powder still come off?')],
              [q('Que tan ra thành nước', 'The rod melts to liquid'), q('Liên kết chặt hơn thì dễ chảy hay khó chảy?', 'Do stronger bonds make melting easier?')],
              [q('Nó cào rách giấy, hầu như không ra nét', 'It scratches the paper with hardly a line'), q('Không có tấm nào chịu rời ra để nằm lại trên giấy.', 'No sheet would let go and stay on the paper.'), true],
              [q('Que nổi giận vì bị ép viết bài, đứng dậy đi mách cô giáo rồi về nhà đóng cửa phòng', 'The rod is angry at doing homework, stands up, tells the teacher and shuts itself in its room'), q('Que than chì có biết giận không?', 'Can a rod be angry?')]
            ],
            q('Dính vừa đủ lỏng mới viết được. Yếu cũng có lúc là một món quà.', 'It writes because the grip is loose enough. Sometimes weakness is a gift.'),
            { svg: figP2, alt: q('Ba tấm mỏng xếp chồng.', 'Three thin sheets in a stack.') }),
          mc('c10pc-p3', 'explain',
            q('Cục tẩy xoá nét bút chì dễ ợt, mà gặp mực bút bi thì gần như chịu thua. Vì sao?', 'A rubber wipes out pencil with ease but nearly gives up on ballpoint ink. Why?'),
            [
              [q('Vì mực bi đắt tiền hơn', 'Ink costs more'), q('Giá tiền có làm mực dính hơn không?', 'Does price make ink stick?')],
              [q('Vụn than chì chỉ mắc hờ trên các sợi giấy nên cao su kéo đi được, còn mực thì thấm hẳn vào trong sợi', 'Graphite crumbs just rest among the paper fibres, so rubber can lift them, while ink soaks right into the fibres'), q('Nhìn vụn tẩy sau khi xoá: nó đen đi, vì đã mang than chì theo.', 'Look at the rubber crumbs: they turn dark because they carry the graphite off.'), true],
              [q('Vì bút chì viết nhẹ hơn', 'Pencils weigh less'), q('Ấn bút chì thật mạnh có xoá được không?', 'Can you erase a firm pencil line?')],
              [q('Vì cục tẩy sợ màu xanh', 'Rubbers fear blue'), q('Mực bi màu đen thì tẩy được không?', 'Does it erase black ink?')]
            ],
            q('Vì vậy giấy tờ quan trọng phải viết bằng mực.', 'That is why important papers are signed in ink.'),
            { svg: figP3, alt: q('Cục tẩy và cây bút chì.', 'A rubber and a pencil.') }),
          {
            id: 'c10pc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một vệt chì rất mờ dày 67 nm. Các tấm carbon trong đó cách nhau 335 pm (1 nm = 1 000 pm). Vệt chì có khoảng bao nhiêu tấm chồng lên nhau?', 'A very faint pencil mark is 67 nm thick. Its carbon sheets are 335 pm apart (1 nm = 1 000 pm). About how many sheets are stacked in the mark?'),
            figure: { svg: figP4, alt: q('Vệt chì và các tấm mỏng.', 'A pencil mark and thin sheets.') },
            answer: 200, tolerance: 0, unit: q('tấm', 'sheets'),
            commonErrors: [
              { value: 0.2, feedback: q('Con chưa đổi về cùng đơn vị.', 'You have not used the same unit.') },
              { value: 22445, feedback: q('Con nhân thay vì chia.', 'You multiplied instead of dividing.') }
            ],
            wrongFeedback: q('Đổi nm ra pm trước.', 'Change nm to pm first.'),
            hint: q('67 000 chia cho 335.', '67 000 divided by 335.'),
            explain: q('Vệt mờ tới mức gần như không thấy mà vẫn là cả một chồng tấm.', 'Even a mark you can hardly see is a whole stack of sheets.')
          },
          {
            id: 'c10pc-p5', type: 'order', kind: 'predict',
            prompt: q('Làm một cây bút chì: xếp thứ tự.', 'Making a pencil: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Trộn than chì, đất sét và nước', 'Mix graphite, clay and water') },
              { text: q('Ép qua lỗ thành sợi dài', 'Press through a hole into long strands') },
              { text: q('Nung sợi cho cứng', 'Bake the strands hard') },
              { text: q('Kẹp ruột vào hai thanh gỗ', 'Glue the core between two wooden slats') }
            ],
            wrongFeedback: q('Gỗ gặp lò nung thì sao? Vậy gỗ phải vào sau.', 'What would a kiln do to wood? So wood comes later.'),
            hint: q('Trộn, ép, nung, kẹp.', 'Mix, press, bake, glue.'),
            explain: q('Nhìn kĩ đầu bút chưa gọt, có khi thấy đường ghép giữa hai nửa gỗ.', 'Look closely at an unsharpened end and you may see the seam between the halves.')
          },
          mc('c10pc-p6', 'compute',
            q('Một ruột bút chì nặng 1,8 g, trong đó than chì chiếm 60%, còn lại là đất sét. Có bao nhiêu mol carbon? (C = 12)', 'A pencil core weighs 1.8 g; 60% of it is graphite and the rest is clay. How many moles of carbon is that? (C = 12)'),
            [
              [q('0,09 mol', '0.09 mol'), q('Có 1,08 g carbon, chia cho 12.', 'There is 1.08 g of carbon; divide by 12.'), true],
              [q('0,15 mol', '0.15 mol'), q('Con tính luôn cả đất sét.', 'You counted the clay too.')],
              [q('0,06 mol', '0.06 mol'), q('Con tính nhầm sang phần đất sét.', 'You used the clay part instead.')],
              [q('1,08 mol', '1.08 mol'), q('Đó mới là số gam.', 'That is still in grams.')]
            ],
            q('Chừng đó mol là hơn năm chục nghìn tỉ tỉ nguyên tử, nằm gọn trong một cây bút.', 'That many moles means over fifty thousand billion billion atoms, all inside one pencil.'),
            { svg: figP6, alt: q('Một ruột bút đen.', 'A black pencil core.') })
        ]
      },
      apply: {
        intro: q('Mẩu bút chì kẹt trong tay, chồng thẻ nhựa, và bức vẽ bị tẩy sạch.', 'A pencil tip in a palm, a pile of cards and a drawing rubbed out.'),
        questions: [
          mc('c10pc-a1', 'real-world',
            q('Lan trượt tay, đầu bút chì đâm vào lòng bàn tay, còn kẹt một mẩu nhỏ. Lan khóc: “Mình bị nhiễm độc chì rồi!” Con làm gì?', 'Lan slips and a pencil tip stabs into a palm, leaving a small bit stuck inside. Lan cries, “I have lead poisoning!” What do you do?'),
            [
              [q('Trấn an Lan, rửa bằng xà phòng rồi nhờ người lớn xem mẩu kẹt', 'Calm Lan, wash with soap and have an adult look at the stuck bit'), q('Than chì không độc như chì. Điều cần lo là vết thương bẩn.', 'Graphite is not toxic like lead. The worry is a dirty wound.'), true],
              [q('Lấy mũi compa khều ra', 'Dig it out with a compass point'), q('Mũi compa có sạch không?', 'Is a compass point clean?')],
              [q('Dán băng lên rồi khỏi kể ai', 'Cover it and tell no one'), q('Mẩu kẹt bên trong thì sao?', 'And the piece still inside?')],
              [q('Chúc mừng Lan đã thành cây bút biết đi, từ nay làm bài khỏi mang hộp bút tới lớp', 'Congratulate Lan on becoming a walking pencil who never needs a pencil case again'), q('Lan đang đau, câu đùa này có giúp không?', 'Lan is hurting; does the joke help?')]
            ],
            q('Đi khám nếu mẩu gãy không ra, đâm sâu, gần mắt, hoặc sưng đỏ, có mủ, sốt. Hỏi bác sĩ về mũi uốn ván.', 'See a doctor if the bit stays in, the stab is deep or near an eye, or there is redness, pus or fever. Ask about a tetanus shot.'),
            { svg: figA1, alt: q('Bàn tay có chấm đen và cây bút.', 'A hand with a black dot and a pencil.') }),
          mc('c10pc-a2', 'connect',
            q('Chồng thẻ nhựa trơn trên bàn: đẩy nhẹ là cả chồng xoè ra, mà bẻ gãy một tấm thẻ thì rất khó. Giống điều gì trong bài?', 'A pile of smooth plastic cards: a light push fans it out, yet snapping one card is very hard. What in the lesson is this like?'),
            [
              [q('Cục tẩy kéo vụn đen đi', 'A rubber lifting crumbs'), q('Có thứ gì bị lau sạch không?', 'Is anything wiped away?')],
              [q('Đất sét làm ruột bút cứng', 'Clay hardening the core'), q('Có trộn thêm chất gì vào thẻ không?', 'Is anything mixed in?')],
              [q('Que đen làm đèn sáng lên', 'A black rod lighting a lamp'), q('Ở đây có mạch điện không?', 'Is there a circuit here?')],
              [q('Trong một tấm carbon thì bám nhau rất chắc, còn giữa tấm này với tấm kia lại lỏng lẻo', 'Inside one carbon sheet the grip is very strong, while between one sheet and the next it is loose'), q('Nhờ hai kiểu lực mạnh yếu khác nhau mà nó vừa bền vừa trơn.', 'Two very different forces make it both tough and slippery.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: tấm thẻ dày hàng triệu nguyên tử, còn một tấm carbon chỉ dày đúng một nguyên tử.', 'The picture breaks at one point: a card is millions of atoms thick, while a carbon sheet is just one atom thick.'),
            { svg: figA2, alt: q('Chồng thẻ màu xoè ra.', 'A fanned pile of coloured cards.') }),
          {
            id: 'c10pc-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con vẽ con mèo bằng bút chì suốt hai giờ ra chơi. Một bạn khác giật lấy, tẩy sạch “cho vui”. Bạn con ngồi im, mắt đỏ hoe. Con làm gì, nói gì?', 'Your friend spent two breaks drawing a cat in pencil. Another classmate grabs it and rubs it all out “for fun”. Your friend sits silent with red eyes. What do you do and say?'),
            figure: { svg: figA3, alt: q('Tờ giấy còn vết mờ và cục tẩy.', 'A sheet with faint marks and a rubber.') },
            points: [
              q('Ngồi xuống cạnh bạn, hỏi han trước.', 'Sit down with your friend first.'),
              q('Nói thẳng với người xoá: không vui, xin lỗi đi.', 'Tell the other one: not funny, say sorry.'),
              q('Vết hằn còn đó: tô nghiêng bút để tìm nét cũ.', 'The dents remain: shade lightly to find them.')
            ],
            model: q('Con ngồi xuống cạnh bạn: “Mình thấy hết rồi. Buồn ghê ha.” Quay sang người kia: “Không vui đâu. Xin lỗi bạn đi.” Rồi con tô nghiêng bút chì thật nhẹ, vết hằn hiện ra lờ mờ. “Nè, con mèo còn núp ở đây. Mình vẽ lại nha?”', 'I sit down: “I saw it all. That is so sad.” I turn to the other one: “Not funny. Say sorry.” Then I shade the paper very lightly and the dents show up. “Look, the cat is still hiding here. Shall we draw it again?”'),
            explain: q('Nếu người kia cứ phá hoài, kể cho cô giáo hoặc ba mẹ. Kể để giúp bạn thì không phải là mách lẻo.', 'If it keeps happening, tell a teacher or parent. Telling to help a friend is not tattling.')
          }
        ],
        mission: q('Đặt một đồng xu dưới tờ giấy rồi tô nghiêng bút chì lên trên. Hình gì hiện ra? Vì sao?', 'Put a coin under a sheet and shade over it with a tilted pencil. What picture appears? Why?')
      },
      review: {
        cards: [
          { id: 'c10pc-r1', front: q('Ruột bút chì làm từ gì?', 'What is a pencil core made of?'), back: q('Than chì và đất sét, không có chì.', 'Graphite and clay, no lead.') },
          { id: 'c10pc-r2', front: q('Vì sao than chì viết được lên giấy?', 'Why can graphite write?'), back: q('Các tấm hút nhau yếu nên trượt ra.', 'Its sheets attract weakly and slide off.') },
          { id: 'c10pc-r3', front: q('Than chì và kim cương giống gì, khác gì?', 'Graphite and diamond: same and different?'), back: q('Cùng carbon, khác cách nối.', 'Same carbon, different bonding.') },
          { id: 'c10pc-r4', front: q('Vì sao than chì dẫn điện?', 'Why does graphite conduct?'), back: q('Mỗi carbon góp một electron tự do.', 'Each carbon gives a free electron.') },
          { id: 'c10pc-r5', front: q('H và B trên bút chì nghĩa là gì?', 'What do H and B mean?'), back: q('H là cứng, B là đen.', 'H is hard, B is black.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
