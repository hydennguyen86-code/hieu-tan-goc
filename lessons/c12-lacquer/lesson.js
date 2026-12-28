/* Lesson: c12-lacquer — Sơn mài: laccase, oxi hoá phenol, mạng không gian, đóng rắn trong buồng ẩm (Hoá học 12, polymer, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-lacquer/dry-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e', LQ = '#7f1d1d', CR = '#fef3c7';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function drip(x, y, c) { return '<path d="M' + x + ',' + (y - 10) + ' Q' + (x + 11) + ',' + (y + 5) + ' ' + x + ',' + (y + 8) + ' Q' + (x - 11) + ',' + (y + 5) + ' ' + x + ',' + (y - 10) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function hex(x, y, c) { return '<path d="M' + x + ',' + (y - 14) + ' L' + (x + 12) + ',' + (y - 7) + ' V' + (y + 7) + ' L' + x + ',' + (y + 14) + ' L' + (x - 12) + ',' + (y + 7) + ' V' + (y - 7) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function urn(x, y) { return path('M' + (x + 12) + ',' + y + ' L' + (x + 22) + ',' + (y + 6) + ' L' + (x + 32) + ',' + (y - 2) + ' L' + (x + 42) + ',' + (y + 6), BR, 4) + hex(x, y, '#fca5a5') + ball(x - 18, y - 6, 5, RD) + ball(x - 18, y + 8, 5, RD); }
  function box(x, y, c) { return rect(x - 34, y - 6, 68, 34, c, 4) + rect(x - 38, y - 22, 76, 16, c, 4); }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(rect(56, 16, 96, 94, '#f1f5f9', 3) + box(104, 78, LQ) + rect(62, 22, 22, 26, '#a8a29e', 2) + rect(124, 22, 22, 26, '#a8a29e', 2) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figTap = mid(rect(74, 14, 34, 96, '#a16207', 4) + path('M80,44 L92,54 L104,44', CR, 5) + path('M92,56 V68', CR, 4) + rect(114, 76, 32, 24, '#e7e5e4', 4) + path('M94,70 L118,78', CR, 4));
  var figMol = mid(urn(86, 62) + path('M128,68 L138,60 L148,68', BR, 4));
  var figHelper = mid('<path d="M66,62 Q66,28 104,28 Q142,28 142,62 Q142,96 104,96 Q84,96 76,86 L98,70 L74,54 Q66,58 66,62 Z" fill="#a7f3d0" stroke="' + INK + '" stroke-width="3"/>' + drip(150, 36, '#38bdf8') + ball(148, 92, 7, RD) + ball(136, 100, 7, RD));

  /* learning part 2 */
  var figGrab = mid(hex(104, 62, '#fca5a5') + path('M84,54 L72,48 M84,70 L72,76', DG, 3) + ball(64, 42, 5, WH) + ball(64, 82, 5, WH) + path('M122,62 H146 M137,53 L147,62 L137,71', GN, 5));
  var figNet = mid(path('M70,34 H104 M104,34 H138 M70,34 L87,62 M104,34 L87,62 M104,34 L121,62 M138,34 L121,62 M87,62 H121 M87,62 L70,92 M87,62 L104,92 M121,62 L104,92 M121,62 L138,92 M70,92 H138', DG, 4) + [[70, 34], [104, 34], [138, 34], [87, 62], [121, 62], [70, 92], [104, 92], [138, 92]].map(function (p) { return ball(p[0], p[1], 8, '#fca5a5'); }).join(''));
  var figCoats = mid(rect(58, 88, 92, 20, '#d6a76a', 2) + rect(58, 74, 92, 11, LQ, 1) + rect(58, 60, 92, 11, LQ, 1) + rect(58, 46, 92, 11, LQ, 1) + path('M72,30 H136 M126,22 L137,30 L126,38 M82,22 L71,30 L82,38', BL, 4));

  /* learning part 3 */
  var figRash = mid('<path d="M66,110 V58 Q66,50 74,50 H78 V26 Q84,18 90,26 V48 H94 V20 Q100,12 106,20 V48 H110 V26 Q116,18 122,26 V52 H126 V36 Q132,30 138,36 V76 Q138,96 126,110 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="3"/>' + [[86, 70], [102, 78], [118, 68], [94, 92], [112, 94]].map(function (p) { return ball(p[0], p[1], 5, RD); }).join(''));
  var figSun = mid(ball(72, 32, 13, YL) + path('M90,44 L104,56 M84,52 L94,66', OR, 4) + box(116, 82, '#c08457') + path('M100,82 L108,90 L104,98 M124,80 L130,90', INK, 3));

  /* questions */
  var figC1 = card(rect(78, 34, 52, 48, LQ, 5) + path('M88,96 Q80,104 88,112 M104,96 Q96,104 104,112 M120,96 Q112,104 120,112', OR, 5) + path('M86,24 Q80,18 86,12 M104,24 Q98,18 104,12 M122,24 Q116,18 122,12', GY, 4) + sep(172) + ques(286, 84), 126);
  var figC2 = card(box(82, 68, LQ) + rect(130, 54, 24, 46, '#bae6fd', 4) + rect(136, 42, 12, 10, DG, 1) + sep(172) + ques(286, 84), 126);
  var figP1 = card(rect(66, 58, 76, 46, LQ, 4) + path('M84,48 V22 M77,30 L84,21 L91,30 M124,48 V22 M117,30 L124,21 L131,30', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(56, 20, 96, 88, '#e0e7ff', 3) + box(104, 78, LQ) + S.t(104, 48, 'N₂', 'N₂', { size: 24, weight: 800, fill: BLUE }) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(58, 84, 92, 22, '#d6a76a', 2) + rect(58, 42, 92, 39, LQ, 1) + path('M60,38 Q68,28 76,38 Q84,28 92,38 Q100,28 108,38 Q116,28 124,38 Q132,28 140,38', INK, 4) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(58, 92, 74, 16, '#d6a76a', 2) + [82, 72, 62, 52, 42, 32].map(function (y) { return rect(58, y, 74, 7, LQ, 1, INK, 2); }).join('') + path('M146,32 V90 M140,32 H152 M140,90 H152', BL, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(hex(74, 44, '#fca5a5') + hex(74, 84, '#fca5a5') + ball(130, 62, 13, RD) + ball(148, 62, 13, RD) + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(62, 50, 86, 34, '#fcd9b6', 15) + ball(86, 62, 5, '#fca5a5') + ball(100, 72, 5, '#fca5a5') + ball(116, 62, 5, '#fca5a5') + ball(130, 72, 5, '#fca5a5') + path('M112,20 L98,46', DG, 4) + sep(172) + ques(286, 84), 126);
  var figA2 = card([[74, 34], [104, 34], [134, 34], [74, 84], [104, 84], [134, 84]].map(function (p) { return ball(p[0], p[1], 9, '#fcd9b6'); }).join('') + path('M84,34 H94 M114,34 H124 M84,84 H94 M114,84 H124 M74,44 V74 M104,44 V74 M134,44 V74', BL, 5) + sep(172) + ques(286, 84), 126);
  var figA3 = card('<path d="M60,54 H148 Q144,98 104,98 Q64,98 60,54 Z" fill="' + LQ + '" stroke="' + INK + '" stroke-width="4"/>' + path('M84,102 H124', INK, 6) + path('M82,42 Q76,32 82,22 M104,42 Q98,32 104,22 M126,42 Q120,32 126,22', GY, 4) + sep(172) + ques(286, 84), 126);
  var figSummary = figNet;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-lacquer',
    version: 1,
    minutes: 45,
    summary: q('Nhựa cây sơn có sẵn enzyme laccase. Nhờ hơi ẩm và oxygen, nó nối các phân tử nhựa thành một lưới lớn. Vì vậy sơn ta khô nhờ phản ứng, không nhờ nắng.', 'Lacquer tree sap carries its own enzyme, laccase. With damp and oxygen it joins sap molecules into a big net. So lacquer sets by reaction, not by sunshine.'),
    terms: [q('sơn ta', 'natural lacquer'), q('enzyme laccase', 'laccase enzyme'), q('đóng rắn', 'curing'), q('mạng không gian', 'cross-linked network')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Ipretty Group - Cuộc Sống Tươi Đẹp', verified: '2026-12-27', title: q('Một chiếc hộp sơn mài ra đời thế nào?', 'How a lacquer box is made (Vietnamese)'), url: 'https://www.youtube.com/watch?v=KbcrgSZ8VgY' },
      { kind: 'video', lang: 'en', source: 'UrushiLAB', verified: '2026-12-27', title: q('Tủ ủ sơn của Nhật (tiếng Anh)', 'A Japanese lacquer curing cabinet'), url: 'https://www.youtube.com/watch?v=Q4d_tMDwgtY' }
    ],
    steps: {
      hook: {
        scenario: q('Nghệ nhân vừa quét xong một chiếc hộp sơn mài. Trời nắng đẹp, Lan định bưng ra sân phơi. Bác cười, đem hộp cất vào buồng kín, vách treo đầy bao bố nhúng nước: “Phơi nắng là hỏng đó con!”', 'A craftsman has just painted a lacquer box. It is sunny, and Lan is about to carry it out to dry. He smiles and puts it in a closed room hung with wet sacks: “Sunshine would spoil it, my dear!”'),
        prompt: q('Vì sao sơn này cần chỗ ẩm?', 'Why does this lacquer need a damp place?'),
        figure: { svg: figHook, alt: q('Hộp sơn trong buồng treo bao ướt.', 'A lacquer box in a room hung with wet sacks.') },
        options: [
          { text: q('Cho bụi khỏi bay', 'To keep dust down') },
          { text: q('Cho sơn loãng ra', 'To thin the lacquer') },
          { text: q('Sơn khô nhờ phản ứng cần hơi ẩm', 'It sets by a reaction that needs damp') }
        ],
        answer: 2,
        reveal: q('Sơn khô nhờ phản ứng cần hơi ẩm. Trong nhựa cây sơn có sẵn một loại enzyme. Enzyme này chỉ làm việc tốt khi đủ ẩm và có không khí. Nó giúp các phân tử nhựa nối vào nhau, từ chất lỏng thành lớp cứng bóng. Phơi nắng thì nước trong sơn bay hết, enzyme ngừng tay.', 'It sets by a reaction that needs damp. The sap comes with its own enzyme, which works well just when there is enough moisture and air. It helps sap molecules join up, turning a liquid into a hard, glossy film. In the sun the water in the lacquer escapes and the enzyme stops.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-lacquer/dry-lab',
        tasks: [
          { id: 'c12la-t1', auto: true, text: q('Mở Sơn khô nhanh hay chậm. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fast or slow drying. Get 4 cases right on the first guess.') },
          { id: 'c12la-t2', auto: true, text: q('Mở Ở xưởng sơn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open In the workshop. Get 4 cases right on the first guess.') },
          { id: 'c12la-t3', auto: false, text: q('Tìm ở nhà, ở chùa hay trong bảo tàng một món sơn mài. Nghiêng đầu nhìn: có thấy lớp trong, lớp ngoài không? Chỉ nhìn, đừng cạo. Rồi đánh dấu.', 'Find a lacquer piece at home, in a temple or a museum. Tilt your head: can you see layers beneath layers? Look, do not scratch. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Nhựa cây có sẵn thợ', 'Sap with its own worker'), items: [
              { svg: figTap, alt: q('Vỏ cây rạch chữ V, nhựa chảy vào chén.', 'A V-shaped cut with sap running into a cup.'), text: q('Người ta rạch vỏ **cây sơn**, hứng **nhựa trắng đục**. Gặp không khí, nhựa **sẫm lại** thành nâu đen.', 'People cut the bark of the **lacquer tree** and collect **milky sap**. In air it **darkens** to brown-black.') },
              { svg: figMol, alt: q('Vòng có hai nhóm OH và cái đuôi dài.', 'A ring with two OH groups and a long tail.'), text: q('Chất chính là một **phenol có hai nhóm OH** và **đuôi carbon dài**: urushiol, hay laccol ở cây sơn Việt Nam.', 'The main substance is a **phenol with two OH groups** and a **long carbon tail**: urushiol, or laccol in Vietnamese trees.') },
              { svg: figHelper, alt: q('Enzyme đang há miệng, cạnh giọt nước và oxygen.', 'An enzyme with an open mouth, water and oxygen beside it.'), text: q('Nhựa có sẵn **enzyme laccase**. Nó cần **hơi ẩm** và **oxygen** để làm việc.', 'The sap carries an **enzyme, laccase**. It needs **moisture** and **oxygen** to work.') }
          ] },
          { type: 'check', question: mc('c12la-c1', 'predict',
            q('Một thợ học việc đun sôi kĩ nhựa sơn sống cho “sạch”, để nguội, quét lên hộp rồi cất vào buồng ẩm như mọi khi. Sơn sẽ ra sao?', 'An apprentice boils raw sap thoroughly to “clean” it, lets it cool, paints a box and puts it in the damp room as usual. What happens?'),
            [
              [q('Khô nhanh gấp đôi', 'It dries twice as fast'), q('Sơn đã nguội rồi, còn hơi nóng nào giúp nữa không?', 'It has cooled, so is any heat left to help?')],
              [q('Cứ ướt mãi', 'It stays wet'), q('Đun kĩ làm hỏng laccase, không còn ai mở màn phản ứng.', 'Boiling ruins the laccase, so nothing starts the reaction.'), true],
              [q('Khô y như mọi khi', 'It dries as usual'), q('Protein bị luộc chín có còn làm việc không?', 'Does a boiled protein still work?')],
              [q('Sôi lên một cái là sơn hoá thành nồi chè đậu đỏ, cả xưởng xúm lại ăn', 'One boil turns it into sweet red bean soup and the whole workshop digs in'), q('Nhựa cây có ăn được không?', 'Can you eat tree sap?')]
            ],
            q('Thợ cũng khuấy cho bay bớt nước, nhưng giữ ở mức ấm vừa phải để enzyme còn nguyên.', 'Makers do stir off some water, but keep it gently warm so the enzyme survives.'),
            { svg: figC1, alt: q('Hộp sơn đang bị đun.', 'Lacquer being heated.') }) },
          { type: 'chain', title: q('Nối thành lưới', 'Joining into a net'), items: [
              { svg: figGrab, alt: q('Vòng mất hai hạt H.', 'A ring losing two H atoms.'), text: q('Laccase giúp oxygen **lấy bớt electron và H** của nhóm OH. Phân tử thành **hiếu động**, tìm chỗ nối.', 'Laccase helps oxygen **take electrons and H** from the OH groups. The molecule turns **reactive** and looks for partners.') },
              { svg: figNet, alt: q('Nhiều vòng nối nhau chằng chịt.', 'Many rings linked every which way.'), text: q('Vòng nối với vòng, đuôi nối với đuôi, thành **mạng không gian**. Chất lỏng **đóng rắn** lại.', 'Rings join rings and tails join tails into a **cross-linked network**. The liquid **cures** hard.') },
              { svg: figCoats, alt: q('Ba lớp sơn trên gỗ, đang mài.', 'Three coats on wood, being rubbed.'), text: q('Thợ quét **từng lớp mỏng**, chờ cứng, **mài phẳng** rồi quét tiếp. Vì vậy mới gọi là **sơn mài**.', 'Makers brush **thin coats**, wait, **rub them flat** and go again. That is why Vietnamese calls it **paint-and-rub**.') }
          ] },
          { type: 'check', question: mc('c12la-c2', 'explain',
            q('Sơn móng tay khô rồi, chấm acetone là chảy ra. Hộp sơn ta khô kĩ, lau acetone thì vẫn trơ trơ. Vì sao?', 'Dry nail polish runs when touched with acetone. A fully cured lacquer box, wiped with acetone, does not budge. Why?'),
            [
              [q('Vì hộp cứng hơn móng', 'The box is harder than a nail'), q('Sơn móng tay quét lên gỗ thì acetone có lau được không?', 'Would acetone wipe nail polish off wood?')],
              [q('Vì sơn ta có màu đậm', 'Lacquer is darker'), q('Sơn móng tay màu đen có tan không?', 'Does black nail polish dissolve?')],
              [q('Cả lớp sơn đã thành một phân tử khổng lồ, dung môi không tách ra từng mảnh được', 'The whole film is one giant molecule that solvent cannot pull into pieces'), q('Sơn móng tay chỉ là các mạch rời nằm cạnh nhau.', 'Nail polish is just loose chains lying side by side.'), true],
              [q('Vì acetone thấy cái hộp đẹp quá nên đứng ngẩn ra ngắm, quên mất luôn việc mình phải làm', 'The acetone finds the box so pretty that it stands staring and forgets its job'), q('Acetone có mắt không?', 'Has acetone got eyes?')]
            ],
            q('Keo epoxy khô rồi cũng khó gỡ vì lí do này.', 'Cured epoxy glue is hard to remove for the same reason.'),
            { svg: figC2, alt: q('Hộp sơn cạnh chai acetone.', 'A lacquer box beside a bottle of acetone.') }) },
          { type: 'chain', title: q('Đẹp mà phải cẩn thận', 'Lovely, but take care'), items: [
              { svg: figRash, alt: q('Bàn tay nổi nhiều chấm đỏ.', 'A hand with many red spots.'), text: q('**Nhựa sống** gây **dị ứng da** cho nhiều người. Khi đã đóng rắn kĩ, nó ít gây hơn hẳn.', '**Raw sap** gives many people a **skin allergy**. Once fully cured, it does so far less.') },
              { svg: figSun, alt: q('Hộp phai màu, nứt dưới nắng.', 'A faded, cracked box in the sun.'), text: q('Lớp sơn chịu nước rất giỏi nhưng ghét **tia cực tím**: phơi nắng lâu ngày thì **mất bóng, nứt**.', 'The film resists water well but hates **ultraviolet**: long sunshine makes it **dull and cracked**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ mạng lưới đều đặn. Mạng thật lộn xộn, có lẫn đường, protein và giọt nước nhỏ của nhựa cây.', 'We draw a neat net. The real one is messy, mixed with sugars, protein and tiny water drops from the sap.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: khô nhờ bay hơi hay nhờ phản ứng, và phản ứng đó cần gì?', 'Ask: does it dry by evaporating or by reacting, and what does the reaction need?') },
        keyPoints: [
          { svg: figHelper, alt: q('Laccase cần hơi ẩm và oxygen.', 'Laccase needs moisture and oxygen.'), text: q('Phơi nắng gắt thì nó ngừng.', 'Fierce sun stops it.') },
          { svg: figNet, alt: q('Phân tử nối thành mạng, sơn đóng rắn.', 'Molecules link into a net and it cures.'), text: q('Không phải khô do bay hơi.', 'This is not drying by evaporation.') },
          { svg: figRash, alt: q('Nhựa sống gây dị ứng, đừng sờ.', 'Raw sap causes allergy, so do not touch.'), text: q('Khô kĩ thì ít gây hơn hẳn.', 'Fully cured, far less so.') }
        ],
        links: [
          { lesson: 'c12-polymer', note: q('Con đã biết monomer nối thành mạch dài. Ở đây chúng nối ra mọi phía, thành một mạng.', 'You know monomers join into long chains. Here they join in every direction, making a network.') }
        ]
      },
      practice: {
        questions: [
          mc('c12la-p1', 'find-error',
            q('Bạn nói: “Sơn ta khô thì cũng như áo phơi khô: nước bay đi hết là xong.” Nhầm ở đâu?', 'A friend says, “Lacquer dries just like washing on a line: the water leaves and that is that.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Vậy sao phơi nắng thì nó lại lâu khô?', 'Then why is it slow to dry in the sun?')],
              [q('Phải nói là dầu bay đi hết', 'It should say the oil leaves'), q('Đuôi dài của phân tử có dễ bay hơi không?', 'Do long-tailed molecules evaporate easily?')],
              [q('Phải nói là cái áo cũng cần được mài bóng rồi đem đi triển lãm ở bảo tàng', 'It should say the shirt also needs polishing and showing in a gallery'), q('Áo mài bóng thì ai dám mặc?', 'Who would wear a polished shirt?')],
              [q('Ở đây “khô” là các phân tử nối vào nhau; hơi nước còn giúp chuyện đó', 'Here “drying” means molecules joining up; moisture even helps it'), q('Chất lỏng thành chất rắn nhờ phản ứng hoá học.', 'A liquid becomes solid by a chemical reaction.'), true]
            ],
            q('Người làm sơn gọi là đóng rắn, để phân biệt với khô do bay hơi.', 'Paint makers call it curing, to tell it apart from drying by evaporation.'),
            { svg: figP1, alt: q('Một mặt sơn vừa quét.', 'A freshly painted panel.') }),
          mc('c12la-p2', 'what-if',
            q('Giả sử buồng ủ vẫn ẩm, vẫn ấm, nhưng bơm đầy khí nitrogen, đuổi hết không khí ra. Lớp sơn sẽ thế nào?', 'Suppose the room is still damp and warm but is filled with nitrogen, driving out all the air. What happens to the lacquer?'),
            [
              [q('Khô nhanh hơn, vì sạch khí', 'It dries faster in clean gas'), q('Enzyme lấy gì để làm việc tiếp?', 'What does the enzyme need to keep going?')],
              [q('Khô y như cũ, vì có hơi ẩm là đủ', 'It dries as before, damp is enough'), q('Hơi ẩm có thay được khí kia không?', 'Can damp replace that other gas?')],
              [q('Gần như không đóng rắn, vì hết oxygen để nhận electron', 'It hardly cures, with no oxygen to accept the electrons'), q('Có thợ mà thiếu vật liệu thì cũng ngồi chơi.', 'A worker without supplies just sits idle.'), true],
              [q('Biến thành nitrogen luôn, bay lơ lửng khắp buồng như khói bếp', 'It turns into nitrogen itself and floats round the room like kitchen smoke'), q('Sơn có đổi nguyên tố được không?', 'Can lacquer change its elements?')]
            ],
            q('Trong bể hàn hay gói bánh, người ta dùng nitrogen cũng để chặn oxygen.', 'In welding and in snack bags nitrogen is also used to keep oxygen out.'),
            { svg: figP2, alt: q('Hộp sơn trong buồng đầy nitrogen.', 'A lacquer box in a nitrogen-filled room.') }),
          mc('c12la-p3', 'explain',
            q('Thợ mới quét một lớp thật dày cho đỡ tốn công. Hôm sau mặt sơn nhăn như da voi, bên dưới vẫn nhão. Vì sao?', 'A new worker paints one very thick coat to save effort. Next day the surface is wrinkled like elephant skin and mushy below. Why?'),
            [
              [q('Gỗ bị ướt', 'The wood was wet'), q('Vậy sao lớp mỏng trên cùng tấm gỗ đó lại đẹp?', 'Then why is a thin coat on the same wood fine?')],
              [q('Mặt đóng rắn trước, thành màng chặn oxygen xuống dưới', 'The top cured first and formed a skin that kept oxygen out'), q('Màng nở ra trên nền còn mềm nên bị nhăn.', 'The skin swells over a soft base, so it wrinkles.'), true],
              [q('Sơn bị già', 'The lacquer got old'), q('Một ngày có làm sơn già đi không?', 'Does one day make lacquer old?')],
              [q('Chổi quét quá mềm', 'The brush was too soft'), q('Chổi có nằm lại trong lớp sơn không?', 'Does the brush stay in the coat?')]
            ],
            q('Vì vậy làm sơn mài phải kiên nhẫn: mỏng, chờ, mài, rồi lại mỏng.', 'So lacquer work takes patience: thin, wait, rub, then thin again.'),
            { svg: figP3, alt: q('Lớp sơn dày bị nhăn.', 'A thick, wrinkled coat.') }),
          {
            id: 'c12la-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một cái hộp được quét 15 lớp, mỗi lớp khi khô dày 40 µm (1 mm = 1000 µm). Cả lớp phủ dày bao nhiêu milimét?', 'A box gets 15 coats, each 40 µm thick when cured (1 mm = 1000 µm). How many millimetres thick is the whole coating?'),
            figure: { svg: figP4, alt: q('Nhiều lớp sơn chồng lên nhau.', 'Many coats stacked up.') },
            answer: 0.6, tolerance: 0, unit: q('mm', 'mm'),
            commonErrors: [
              { value: 600, feedback: q('Đó là micromét. Đề hỏi đơn vị gì?', 'Those are micrometres. Which unit is asked for?') },
              { value: 55, feedback: q('Con cộng số lớp với bề dày. Hai thứ đó cộng được không?', 'You added coats to thickness. Can those be added?') }
            ],
            wrongFeedback: q('Tính bề dày theo micromét trước.', 'Work it out in micrometres first.'),
            hint: q('Lấy số lớp nhân bề dày một lớp, rồi đổi đơn vị.', 'Multiply coats by the thickness of one, then convert.'),
            explain: q('Mỏng hơn một milimét mà có khi mất cả tháng trời.', 'Less than a millimetre, yet it may take a month.')
          },
          {
            id: 'c12la-p5', type: 'order', kind: 'predict',
            prompt: q('Từ cây sơn tới cái hộp. Xếp thứ tự.', 'From lacquer tree to box. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Rạch vỏ cây, hứng nhựa trắng đục', 'Cut the bark and collect the milky sap') },
              { text: q('Lọc rồi khuấy cho bay bớt nước', 'Filter and stir off some water') },
              { text: q('Quét một lớp mỏng lên gỗ', 'Brush a thin coat on the wood') },
              { text: q('Ủ cho cứng rồi mài phẳng', 'Let it cure, then rub it flat') }
            ],
            wrongFeedback: q('Có mài được lớp sơn còn ướt không?', 'Can you rub down a wet coat?'),
            hint: q('Hứng, khuấy, quét, mài.', 'Collect, stir, brush, rub.'),
            explain: q('Hai bước cuối lặp lại nhiều lần.', 'The last two steps repeat many times.')
          },
          mc('c12la-p6', 'compute',
            q('Coi như ở bước đầu, cứ 2 mol urushiol (320 g/mol) cần 1 mol O₂ (32 g/mol). Với 64 g urushiol thì cần bao nhiêu gam O₂?', 'Suppose that in the first step every 2 mol of urushiol (320 g/mol) need 1 mol of O₂ (32 g/mol). How many grams of O₂ do 64 g of urushiol need?'),
            [
              [q('3,2 g', '3.2 g'), q('Đổi ra mol, chia đôi, rồi đổi lại ra gam.', 'Convert to moles, halve, then back to grams.'), true],
              [q('6,4 g', '6.4 g'), q('Con quên tỉ lệ giữa hai chất rồi.', 'You forgot the ratio of the two substances.')],
              [q('12,8 g', '12.8 g'), q('Chất nào cần số mol nhiều hơn? Coi lại tỉ lệ.', 'Which one needs more moles? Check the ratio.')],
              [q('0,1 g', '0.1 g'), q('Đó là số mol. Đề hỏi gam.', 'That is the number of moles. Grams are asked for.')]
            ],
            q('Đây là mô hình gọn. Phản ứng thật còn nhiều bước, đuôi phân tử cũng ăn thêm oxygen.', 'This is a tidy model. The real reaction has more steps, and the tails take up oxygen too.'),
            { svg: figP6, alt: q('Hai phân tử urushiol và một phân tử oxygen.', 'Two urushiol molecules and one oxygen molecule.') })
        ]
      },
      apply: {
        intro: q('Bàn tay nổi mụn, trò nắm tay, và cái tô mới của má.', 'A blistered hand, a holding game and Mum’s new bowl.'),
        questions: [
          mc('c12la-a1', 'real-world',
            q('Đi chơi làng nghề về, hôm sau tay Nam ngứa, nổi nhiều mụn nước. Nam định lấy kim chọc cho xẹp. Con nói gì?', 'The day after visiting a craft village, Nam’s hand itches and is covered in small blisters. Nam plans to pop them with a needle. What do you say?'),
            [
              [q('Đừng chọc, đừng gãi: rửa xà bông, kể với người lớn và đi khám da', 'Do not pop or scratch: wash with soap, tell an adult and see a skin doctor'), q('Có thể là dị ứng nhựa sơn. Chọc ra dễ nhiễm trùng.', 'It may be a lacquer allergy. Popping invites infection.'), true],
              [q('Hơ kim qua lửa rồi chọc', 'Heat the needle first'), q('Kim sạch rồi, còn da và tay thì sao?', 'A clean needle, but what about skin and hands?')],
              [q('Bôi thêm sơn cho quen', 'Rub on more lacquer to get used to it'), q('Dị ứng thì gặp thêm sẽ nhẹ đi hay nặng lên?', 'Does more contact make an allergy milder or worse?')],
              [q('Vẽ mặt cười lên từng cái mụn cho nó vui rồi nó tự dọn đồ đi về nhà', 'Draw a smiley on each blister so it cheers up and goes home by itself'), q('Mụn nước có nhà để về không?', 'Do blisters have a home to go to?')]
            ],
            q('Nếu sưng mặt, sưng miệng hoặc khó thở thì gọi 115 ngay.', 'If the face or mouth swells or breathing is hard, call 115 at once.'),
            { svg: figA1, alt: q('Cánh tay nổi mụn nước và cây kim.', 'An arm with blisters and a needle.') }),
          mc('c12la-a2', 'connect',
            q('Cả lớp chơi trò nắm tay: ai cũng giữ chặt hai, ba bạn quanh mình. Thầy kéo thử một bạn mà không sao lôi ra khỏi đám được. Giống điều gì trong bài?', 'A class plays a holding game: each child grips two or three neighbours. The teacher tugs one child but cannot pull them out. What in the lesson is this like?'),
            [
              [q('Nhựa sống chảy ra từ vết rạch', 'Raw sap flowing from a cut'), q('Mấy bạn có đang chảy đi đâu không?', 'Are the children flowing anywhere?')],
              [q('Laccase bị đun nên hỏng', 'Laccase ruined by boiling'), q('Trong trò chơi có ai bị hỏng không?', 'Is anyone ruined in the game?')],
              [q('Nắng làm mặt sơn mất bóng và giòn dần', 'Sunlight making lacquer dull and brittle'), q('Đám đông đang chắc lên hay yếu đi?', 'Is the group getting stronger or weaker?')],
              [q('Mỗi phân tử gắn với nhiều phân tử bên cạnh nên lớp sơn rất chắc', 'Each molecule is bonded to several neighbours, so the film is tough'), q('Càng nhiều chỗ nối, càng khó tách.', 'The more links, the harder to separate.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: các bạn buông tay ra lúc nào cũng được, còn liên kết cộng hoá trị thì không tự buông.', 'The picture breaks at one point: children can let go whenever they like, but covalent bonds do not.'),
            { svg: figA2, alt: q('Các bạn nắm tay nhau thành lưới.', 'Children holding hands in a net.') }),
          {
            id: 'c12la-a3', type: 'open', kind: 'explain',
            prompt: q('Má mới mua cái tô sơn mài rất đẹp, tính cho vào máy rửa chén rồi hâm canh trong lò vi sóng. Con góp ý gì?', 'Mum has bought a lovely lacquer bowl and plans to put it in the dishwasher and heat soup in it in the microwave. What do you suggest?'),
            figure: { svg: figA3, alt: q('Tô sơn mài đựng canh nóng.', 'A lacquer bowl of hot soup.') },
            points: [
              q('Nóng và ẩm đột ngột làm lõi gỗ co nở, lớp sơn dễ nứt, bong.', 'Sudden heat and damp make the wood swell and shrink, so the film can crack or peel.'),
              q('Rửa tay bằng khăn mềm, lau khô, tránh nắng gắt.', 'Wash by hand with a soft cloth, dry it, keep it out of strong sun.'),
              q('Hỏi người bán: có dùng đựng đồ ăn được không, hay chỉ để trưng.', 'Ask the seller whether it is safe for food or just for display.')
            ],
            model: q('Con nói: “Má ơi, bên trong là gỗ hoặc tre. Gặp nước nóng nó nở ra, mặt sơn không nở theo kịp nên nứt.” Con rủ má rửa tay bằng khăn mềm. Con cũng nhờ má hỏi tiệm coi tô này đựng đồ ăn được không, vì có loại chỉ để trưng.', 'I say, “Inside there is wood or bamboo. In hot water it swells and the lacquer cannot keep up, so it cracks.” I offer to wash it by hand with a soft cloth. I also ask Mum to check with the shop whether it is meant for food, as some pieces are just for show.'),
            explain: q('Lớp phủ bền chưa chắc cả món đồ bền.', 'A tough coating does not make the whole object tough.')
          }
        ],
        mission: q('Cắt đôi trái táo. Một nửa để ngoài không khí, một nửa bọc kín màng bọc sát mặt cắt. Sau một giờ, nửa nào nâu hơn? Enzyme trong táo cũng cần oxygen để tạo màu nâu, gần giống nhựa sơn sẫm lại.', 'Cut an apple in half. Leave one half in the air and press cling film tight on the other. After an hour, which is browner? Apple enzymes also need oxygen to make the brown, much as lacquer sap darkens.')
      },
      review: {
        cards: [
          { id: 'c12la-r1', front: q('Sơn ta khô nhờ đâu?', 'What makes lacquer set?'), back: q('Phản ứng nối phân tử nhờ laccase.', 'Laccase helps molecules join up.') },
          { id: 'c12la-r2', front: q('Vì sao phải ủ chỗ ẩm?', 'Why keep it somewhere damp?'), back: q('Laccase cần hơi ẩm mới làm việc.', 'Laccase needs moisture to work.') },
          { id: 'c12la-r3', front: q('Vì sao phải quét lớp mỏng?', 'Why brush thin coats?'), back: q('Để oxygen thấm tới đáy lớp sơn.', 'So oxygen reaches the bottom.') },
          { id: 'c12la-r4', front: q('Vì sao dung môi không hoà tan được lớp sơn cứng?', 'Why can solvents not dissolve the cured film?'), back: q('Nó đã thành một mạng nối khắp nơi.', 'It is one network, linked throughout.') },
          { id: 'c12la-r5', front: q('Vì sao không nên sờ nhựa sống?', 'Why not touch raw sap?'), back: q('Dễ bị dị ứng, nổi mụn nước.', 'It can cause allergy and blisters.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
