/* Lesson: c12-kevlar — Sợi Kevlar: polyamide thơm, mạch cứng, liên kết hydrogen, kéo sợi, giới hạn (Hoá học 12, polymer, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-kevlar/fibre-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#92400e', KV = '#ca8a04', SK = '#fcd9b6';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function hex(x, y, c) { return '<path d="M' + (x - 13) + ',' + y + ' L' + (x - 7) + ',' + (y - 11) + ' H' + (x + 7) + ' L' + (x + 13) + ',' + y + ' L' + (x + 7) + ',' + (y + 11) + ' H' + (x - 7) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function hand(x, y, c) { return '<path d="M' + (x - 24) + ',' + (y + 44) + ' V' + (y + 2) + ' Q' + (x - 24) + ',' + (y - 6) + ' ' + (x - 17) + ',' + (y - 4) + ' V' + (y - 30) + ' Q' + (x - 12) + ',' + (y - 38) + ' ' + (x - 7) + ',' + (y - 30) + ' V' + (y - 8) + ' H' + (x - 4) + ' V' + (y - 36) + ' Q' + (x + 1) + ',' + (y - 44) + ' ' + (x + 6) + ',' + (y - 36) + ' V' + (y - 8) + ' H' + (x + 9) + ' V' + (y - 28) + ' Q' + (x + 14) + ',' + (y - 36) + ' ' + (x + 19) + ',' + (y - 28) + ' V' + (y + 20) + ' Q' + (x + 19) + ',' + (y + 36) + ' ' + (x + 12) + ',' + (y + 44) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function drop(x, y, c) { return '<path d="M' + x + ',' + (y - 12) + ' Q' + (x + 12) + ',' + (y + 5) + ' ' + x + ',' + (y + 9) + ' Q' + (x - 12) + ',' + (y + 5) + ' ' + x + ',' + (y - 12) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function flame(x, y) { return '<path d="M' + x + ',' + (y - 26) + ' Q' + (x + 18) + ',' + (y - 6) + ' ' + (x + 12) + ',' + (y + 10) + ' Q' + (x + 8) + ',' + (y + 20) + ' ' + x + ',' + (y + 20) + ' Q' + (x - 10) + ',' + (y + 20) + ' ' + (x - 13) + ',' + (y + 8) + ' Q' + (x - 16) + ',' + (y - 6) + ' ' + x + ',' + (y - 26) + ' Z" fill="' + OR + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(hand(86, 62, YL) + '<path d="M118,34 H154 L146,46 H118 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>' + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figChain = mid(path('M52,62 H156', INK, 5) + hex(68, 62, '#fca5a5') + hex(104, 62, '#93c5fd') + hex(140, 62, '#fca5a5'));
  var figRod = mid(rect(56, 34, 98, 10, KV, 4) + path('M58,86 Q70,62 82,86 Q94,108 106,86 Q118,62 130,86 Q142,108 152,86', '#94a3b8', 8));
  function rows(c) { return [30, 62, 94].map(function (y) { return rect(56, y - 5, 96, 10, c, 4); }).join(''); }
  var figHbond = mid(rows(KV) + [70, 104, 138].map(function (x) { return path('M' + x + ',38 V42 M' + x + ',46 V54', BL, 5); }).join('') + [87, 121].map(function (x) { return path('M' + x + ',70 V74 M' + x + ',78 V86', BL, 5); }).join(''));

  /* learning part 2 */
  var figSpin = mid(path('M60,22 L92,56 V104 M148,22 L116,56 V104', INK, 5) + path('M84,20 L92,34 M104,16 V36 M124,20 L116,34 M100,58 V82 M108,64 V96', KV, 5));
  var figPull = mid(rect(70, 54, 68, 14, KV, 4) + path('M64,61 H48 M56,53 L47,61 L56,69 M144,61 H160 M152,53 L161,61 L152,69', GN, 5) + big(104, 100, '×5', INK, 28));
  var figHeat = mid(flame(84, 76) + rect(114, 34, 38, 66, KV, 4));

  /* learning part 3 */
  var figWeak = mid(ball(74, 34, 11, YL) + path('M84,46 L96,58 M74,50 V64', OR, 4) + drop(140, 34, '#bfdbfe') + path('M56,88 H86 M122,88 H152', KV, 11) + path('M97,80 L111,96 M111,80 L97,96', RD, 4));
  var figUse = mid('<path d="M58,66 Q58,28 92,28 Q124,28 124,66 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="3"/>' + path('M50,68 H132', INK, 6) + ball(140, 92, 13, DG) + ball(140, 92, 5, WH) + path('M56,94 H116', KV, 8));

  /* questions */
  var figC1 = card(path('M64,30 L68,98 M78,28 L80,98 M92,30 L90,98', BR, 5) + path('M118,34 Q134,44 118,56 Q104,68 122,80 Q138,90 124,102 M144,34 Q130,48 146,62 Q158,76 142,96', '#94a3b8', 5) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(60, 34, 36, 64, KV, 3) + rect(114, 34, 36, 64, '#f9a8d4', 3) + sep(172) + ques(286, 84), 126);
  var figP1 = card('<path d="M66,108 V66 Q66,48 84,46 L104,56 L124,46 Q142,48 142,66 V108 Z" fill="' + KV + '" stroke="' + INK + '" stroke-width="3"/>' + ball(104, 32, 14, SK) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rows(KV) + sep(172) + ques(286, 84), 126);
  var figP3 = card(ball(104, 64, 34, '#1e293b') + ball(104, 64, 20, KV) + sep(172) + ques(286, 84), 126);
  var figP4 = card(rect(60, 44, 40, 52, '#94a3b8', 4) + path('M60,58 H100 M60,70 H100 M60,82 H100', INK, 3) + rect(122, 72, 24, 24, KV, 4) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(path('M54,62 H158', INK, 4) + [68, 92, 116, 140].map(function (x) { return rect(x - 9, 52, 18, 20, YL, 3); }).join('') + sep(172) + ques(286, 84), 126);
  var figA1 = card(rect(82, 16, 44, 30, '#94a3b8', 4) + path('M104,48 V84 M98,56 L110,60 M98,66 L110,70 M98,76 L110,80', INK, 4) + rect(66, 90, 76, 14, '#d6a76a', 2) + sep(172) + ques(286, 84), 126);
  var figA2 = card([70, 80, 90, 100, 110, 120, 130].map(function (x) { return path('M' + x + ',22 V104', BR, 6); }).join('') + rect(62, 54, 76, 14, RD, 3) + sep(172) + ques(286, 84), 126);
  var figA3 = card('<path d="M70,104 V44 L88,32 H120 L138,44 V104 Z" fill="' + KV + '" stroke="' + INK + '" stroke-width="3"/>' + ball(104, 70, 15, WH) + ball(104, 70, 6, RD) + sep(172) + ques(286, 84), 126);
  var figSummary = figHbond;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-kevlar',
    version: 1,
    minutes: 45,
    summary: q('Kevlar là polyamide có vòng benzene nên mạch cứng, nằm thẳng hàng. Liên kết hydrogen móc các mạch vào nhau. Nhờ vậy sợi nhẹ mà rất chắc.', 'Kevlar is a polyamide with benzene rings, so its chains are stiff and line up. Hydrogen bonds lock them together. The fibre is light but very strong.'),
    terms: [q('sợi aramid', 'aramid fibre'), q('polyamide', 'polyamide'), q('liên kết hydrogen', 'hydrogen bond'), q('mắt xích', 'repeat unit')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'À Ra Thế', verified: '2026-12-27', title: q('Áo chống đạn làm từ thứ gì?', 'What bulletproof vests are made of (Vietnamese)'), url: 'https://www.youtube.com/watch?v=Uh9ZI7c3uSw' },
      { kind: 'video', lang: 'en', source: 'Chemistry Made Simple', verified: '2026-12-27', title: q('Vì sao Kevlar chắc như vậy? (tiếng Anh)', 'The chemistry of why Kevlar is so strong'), url: 'https://www.youtube.com/watch?v=UFTmRCmNdQ0' }
    ],
    steps: {
      hook: {
        scenario: q('Chú Ba cắt tôn, tay mang đôi găng vải vàng, mỏng như găng làm vườn. Mép tôn bén ngót quẹt ngang lòng bàn tay, Nam hết hồn. Chú xoè tay ra: găng trầy một vệt, da không sao. “Vải thôi mà con!”', 'Uncle Ba is cutting roofing sheets in yellow cloth gloves, thin as gardening gloves. A razor-sharp edge slides across his palm and Nam gasps. He opens his hand: a scuff on the glove, not a mark on the skin. “It is just cloth, lad!”'),
        prompt: q('Vì sao vải này khó đứt?', 'Why is this cloth so hard to cut?'),
        figure: { svg: figHook, alt: q('Chiếc găng vàng cạnh mép tôn bén.', 'A yellow glove beside a sharp metal edge.') },
        options: [
          { text: q('Có thép giấu bên trong', 'Steel is hidden inside') },
          { text: q('Vải được tẩm keo', 'The cloth is soaked in glue') },
          { text: q('Phân tử nằm thẳng hàng, móc chặt nhau', 'Its molecules line up and lock together') }
        ],
        answer: 2,
        reveal: q('Phân tử nằm thẳng hàng, móc chặt nhau. Sợi này tên là Kevlar, một loại nhựa kéo thành sợi. Phân tử của nó dài và cứng như đũa. Hàng tỉ chiếc “đũa” nằm sát nhau, chiếc này níu chiếc kia. Muốn cắt đứt thì phải thắng tất cả cùng lúc.', 'Its molecules line up and lock together. The fibre is Kevlar, a plastic drawn into threads. Its molecules are long and stiff, like chopsticks. Billions of them lie side by side, each gripping the next. To cut the thread you must beat them all at once.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-kevlar/fibre-lab',
        tasks: [
          { id: 'c12kv-t1', auto: true, text: q('Mở Sợi mạnh hay yếu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stronger or weaker. Get 4 cases right on the first guess.') },
          { id: 'c12kv-t2', auto: true, text: q('Mở Giữ hai bàn tay. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Looking after your hands. Get 4 cases right on the first guess.') },
          { id: 'c12kv-t3', auto: false, text: q('Xé một tờ báo theo chiều dọc, rồi theo chiều ngang. Chiều nào rách thẳng hơn? Sợi giấy cũng nằm theo hướng đó. Rồi đánh dấu.', 'Tear a newspaper sheet lengthwise, then crosswise. Which way tears straighter? Paper fibres lie in that direction. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Phân tử như chiếc đũa', 'Molecules like chopsticks'), items: [
              { svg: figChain, alt: q('Các vòng sáu cạnh nối thành chuỗi.', 'Six-sided rings joined in a chain.'), text: q('Hai loại monomer nối xen kẽ bằng **liên kết amide** –CO–NH–. Vậy đây là một **polyamide**, họ hàng với nylon và tơ tằm.', 'Two monomers alternate, joined by **amide bonds** –CO–NH–. So this is a **polyamide**, a cousin of nylon and silk.') },
              { svg: figRod, alt: q('Thanh thẳng ở trên, sợi lượn sóng ở dưới.', 'A straight rod above, a wavy thread below.'), text: q('Giữa các nhóm amide là **vòng benzene** phẳng, cứng. Mạch khó gập, nên **thẳng như đũa**.', 'Between the amide groups sit flat, rigid **benzene rings**. The chain can hardly fold, so it stays **straight as a rod**.') },
              { svg: figHbond, alt: q('Ba mạch song song, nét xanh nối giữa chúng.', 'Three parallel chains with blue links between.'), text: q('C=O của mạch này hút N–H của mạch kia: **liên kết hydrogen**. Các mạch ghép thành **tấm**.', 'C=O on one chain attracts N–H on the next: a **hydrogen bond**. The chains lock into **sheets**.') }
          ] },
          { type: 'check', question: mc('c12kv-c1', 'predict',
            q('Đổ một nắm đũa và một nắm bún luộc qua hai cái phễu hẹp giống nhau. Bên nào ra khỏi phễu dễ nằm song song, khít vào nhau hơn?', 'Push a handful of chopsticks and a handful of boiled noodles through two equal narrow funnels. Which comes out more neatly side by side?'),
            [
              [q('Bên mềm, vì dễ luồn', 'The soft ones, as they slip through'), q('Bún luộc ra khỏi phễu thường thẳng hay rối?', 'Do noodles come out straight or tangled?')],
              [q('Bên cứng', 'The stiff ones'), q('Thân cứng thì dòng chảy xoay chúng về cùng một hướng.', 'Stiff rods are turned the same way by the flow.'), true],
              [q('Như nhau', 'Both the same'), q('Cứng với mềm có xếp hàng giống nhau không?', 'Do stiff and floppy things line up alike?')],
              [q('Bên nào được ăn trước thì bên đó phải lo đứng cho ngay ngắn', 'Whichever is going to be eaten first has to stand up nice and straight'), q('Đồ ăn có biết xếp hàng không?', 'Does food know how to queue?')]
            ],
            q('Phân tử cứng cũng vậy. Khi bị ép qua lỗ nhỏ, chúng quay về cùng một hướng.', 'Stiff molecules do the same. Squeezed through a tiny hole, they turn one way.'),
            { svg: figC1, alt: q('Mấy chiếc đũa thẳng và mấy sợi bún cong.', 'Straight chopsticks and curly noodles.') }) },
          { type: 'chain', title: q('Kéo thành sợi', 'Drawn into thread'), items: [
              { svg: figSpin, alt: q('Các que nhỏ qua lỗ hẹp thì nằm dọc.', 'Little rods turning upright in a narrow hole.'), text: q('Dung dịch bị **ép qua lỗ nhỏ**. Các mạch cứng **quay cùng một hướng**, rồi được kéo thành sợi.', 'The solution is **squeezed through tiny holes**. The stiff chains **all turn one way** and are drawn into thread.') },
              { svg: figPull, alt: q('Sợi bị kéo hai đầu, có chữ ×5.', 'A fibre pulled at both ends, marked ×5.'), text: q('Kéo dọc sợi là kéo thẳng vào **liên kết cộng hoá trị**. Cùng khối lượng, sợi chịu kéo gấp **khoảng năm lần thép**.', 'Pulling along the fibre pulls on **covalent bonds**. Weight for weight, it holds **about five times more than steel**.') },
              { svg: figHeat, alt: q('Ngọn lửa cạnh miếng vải còn nguyên.', 'A flame beside an undamaged cloth.'), text: q('Gặp lửa, sợi **không chảy** thành giọt. Nóng trên **400 °C** nó mới bắt đầu **phân huỷ**.', 'Near a flame the fibre does **not melt** into drops. It begins to **break down** just above **400 °C**.') }
          ] },
          { type: 'check', question: mc('c12kv-c2', 'explain',
            q('Nylon cũng là polyamide, cũng có nhóm –CO–NH–. Vậy mà áo nylon dễ rách và chảy khi gần lửa. Khác nhau ở đâu?', 'Nylon is a polyamide too, with the same –CO–NH– groups. Yet a nylon shirt tears easily and melts near a flame. What differs?'),
            [
              [q('Nylon không có liên kết nào', 'Nylon has no bonds at all'), q('Không có liên kết thì sao thành sợi?', 'Without bonds, how could it be a fibre?')],
              [q('Nylon là kim loại', 'Nylon is a metal'), q('Kim loại có nhóm –CO–NH– không?', 'Has a metal got –CO–NH– groups?')],
              [q('Mạch nylon mềm, hay cuộn, nên ít chỗ móc đều vào nhau', 'Nylon chains are floppy and coil, so fewer spots link up neatly'), q('Vòng benzene làm mạch kia cứng như thanh gỗ.', 'Benzene rings make the other chain stiff as a stick.'), true],
              [q('Nylon còn nhỏ tuổi, chưa đi tập thể hình nên bắp tay chưa to bằng anh nó', 'Nylon is still young and has not been to the gym, so its arms are not as big as its brother’s'), q('Sợi vải có bắp tay không?', 'Has a fibre got muscles?')]
            ],
            q('Mềm cũng có cái hay: nylon co giãn được, nên hợp làm vớ, làm dây câu.', 'Floppy has its uses: nylon stretches, which suits socks and fishing line.'),
            { svg: figC2, alt: q('Hai miếng vải khác màu.', 'Two pieces of cloth in different colours.') }) },
          { type: 'chain', title: q('Không phải áo thần', 'Not a magic cloak'), items: [
              { svg: figWeak, alt: q('Mặt trời, giọt nước tẩy và sợi bị đứt.', 'The sun, a drop of bleach and a broken fibre.'), text: q('**Tia cực tím** và **thuốc tẩy** cắt mạch, làm sợi yếu dần. Bị **ép ngang** thì sợi cũng dễ gập.', '**Ultraviolet** and **bleach** cut the chains and weaken the fibre. **Squeezed** sideways, it also buckles easily.') },
              { svg: figUse, alt: q('Nón bảo hộ, sợi dây và bánh xe.', 'A helmet, a cord and a wheel.'), text: q('Người ta dùng nó cho **áo chữa cháy, găng, lốp xe, dây cáp, nón bảo hộ**. Mỗi món có **giới hạn** riêng.', 'It goes into **fire suits, gloves, tyres, cables and helmets**. Each has its own **limits**.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài vẽ các mạch thẳng tắp. Sợi thật vẫn có chỗ lệch, chỗ đứt, và sức bền thay đổi theo từng loại Kevlar.', 'We draw perfectly straight chains. Real fibre has kinks and breaks, and strength varies between types of Kevlar.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: mạch này cứng hay mềm, và các mạch giữ nhau bằng gì?', 'Ask: is this chain stiff or floppy, and what holds the chains to one another?') },
        keyPoints: [
          { svg: figRod, alt: q('Vòng benzene làm mạch cứng và thẳng.', 'Benzene rings make the chain stiff and straight.'), text: q('Nylon thiếu vòng nên mềm.', 'Nylon has none, so it is floppy.') },
          { svg: figHbond, alt: q('Liên kết hydrogen móc các mạch vào nhau.', 'Hydrogen bonds lock the chains together.'), text: q('Từng cái yếu, cả đám thì mạnh.', 'Weak alone, strong together.') },
          { svg: figWeak, alt: q('Sợ tia cực tím, sợ thuốc tẩy.', 'It fears ultraviolet and bleach.'), text: q('Bảo hộ nào cũng có giới hạn.', 'Every protection has limits.') }
        ],
        links: [
          { lesson: 'c12-polymer', note: q('Con đã biết trùng ngưng nối monomer thành mạch và tách ra phân tử nhỏ. Kevlar cũng ra đời theo cách đó.', 'You know condensation joins monomers into chains and releases small molecules. Kevlar is made the same way.') }
        ]
      },
      practice: {
        questions: [
          mc('c12kv-p1', 'find-error',
            q('Bạn nói: “Áo lính cứu hoả may bằng sợi này nên đứng trong lửa bao lâu cũng được.” Nhầm ở đâu?', 'A friend says, “Firefighters wear this fibre, so they can stand in flames as long as they like.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Hơi nóng có đi qua áo từ từ không?', 'Does heat creep through the suit?')],
              [q('Phải nói là áo đó làm bằng nước đá', 'It should say the suit is made of ice'), q('Nước đá gần lửa thì sao?', 'What does ice do near a fire?')],
              [q('Phải nói là lửa sợ màu vàng nên tự né ra', 'It should say that fire is scared of yellow and steps aside'), q('Lửa có thấy màu không?', 'Can fire see colours?')],
              [q('Áo chỉ làm nhiệt vào chậm lại; ở lâu thì người bên trong vẫn bị phỏng', 'The suit just slows the heat; stay too long and the wearer still gets burned'), q('Vì vậy họ vào ra theo giờ, có người canh.', 'So they go in by the clock, with someone keeping watch.'), true]
            ],
            q('Trong đám cháy còn có khói độc. Lính cứu hoả phải đeo bình khí riêng.', 'A fire also has toxic smoke, so firefighters carry their own air.'),
            { svg: figP1, alt: q('Người mặc áo bảo hộ vàng.', 'A person in a yellow protective suit.') }),
          mc('c12kv-p2', 'what-if',
            q('Giả sử thay hết nguyên tử H của nhóm N–H bằng nhóm CH₃. Mạch vẫn dài và cứng. Sợi sẽ thế nào?', 'Suppose every H in the N–H groups is replaced by CH₃. The chains are still long and stiff. What happens to the fibre?'),
            [
              [q('Chắc gấp đôi', 'Twice as strong'), q('Nhóm mới có móc được với C=O bên cạnh không?', 'Can the new group grip the C=O next door?')],
              [q('Không đổi gì', 'No change'), q('N–H trước đây làm việc gì?', 'What job did N–H do before?')],
              [q('Yếu hơn, vì các mạch dễ trượt qua nhau', 'Weaker, since chains slide past each other'), q('Mất H của N–H thì mất chỗ tạo liên kết hydrogen.', 'Lose the H on N and the hydrogen bonds go.'), true],
              [q('Biến thành sợi bún, ngon hơn khi chan nước lèo và thêm chút hành', 'It turns into noodles, tastier with hot broth and a few spring onions'), q('Vải có ăn được không?', 'Can you eat cloth?')]
            ],
            q('Từng liên kết trong mạch vẫn y nguyên. Cái mất đi là chỗ nắm tay giữa các mạch.', 'Each bond along the chain is unchanged. What is lost is the grip between chains.'),
            { svg: figP2, alt: q('Ba mạch nằm song song.', 'Three chains side by side.') }),
          mc('c12kv-p3', 'explain',
            q('Dây cáp làm bằng sợi này khi dùng ngoài trời luôn được bọc một lớp vỏ màu đen. Vỏ đó để làm gì chính?', 'Cables of this fibre used outdoors always wear a black jacket. What is it mainly for?'),
            [
              [q('Cho đẹp', 'To look smart'), q('Dây trên cột cao thì ai ngắm?', 'Who admires a cable up a pole?')],
              [q('Chặn tia cực tím, để nắng không cắt đứt mạch', 'To block ultraviolet, so sunlight cannot cut the chains'), q('Chất đen trong vỏ hứng tia cực tím thay cho sợi.', 'The black pigment takes the ultraviolet instead.'), true],
              [q('Cho dây nặng thêm', 'To add weight'), q('Người ta chọn sợi này vì nặng hay nhẹ?', 'Is this fibre chosen for being heavy or light?')],
              [q('Giữ ấm cho dây, kẻo đêm xuống nó sổ mũi, ho sù sụ làm mất ngủ cả xóm', 'To keep it warm, or it will catch a cold at night and cough until the whole street wakes up'), q('Dây có biết lạnh không?', 'Does a cable feel cold?')]
            ],
            q('Dù che nắng, dây phơi, ghế nhựa để ngoài trời lâu cũng giòn vì lí do này.', 'Parasols, washing lines and plastic chairs also turn brittle outdoors for this reason.'),
            { svg: figP3, alt: q('Mặt cắt sợi cáp có vỏ đen.', 'A cable cut across, with a black jacket.') }),
          {
            id: 'c12kv-p4', type: 'numeric', kind: 'compute',
            prompt: q('Một cuộn cáp thép nặng 45 kg. Cáp bằng sợi aramid chịu lực y như vậy chỉ nặng bằng một phần năm. Dùng cáp aramid thì nhẹ hơn bao nhiêu kilôgam?', 'A coil of steel cable weighs 45 kg. An aramid cable of equal strength weighs just one fifth of that. How many kilograms lighter is the aramid cable?'),
            figure: { svg: figP4, alt: q('Cuộn cáp thép và cuộn aramid.', 'A steel coil and an aramid coil.') },
            answer: 36, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 9, feedback: q('Đó là cân nặng của cuộn aramid. Đề hỏi nhẹ hơn bao nhiêu?', 'That is what the aramid coil weighs. How much lighter is asked for.') },
              { value: 40, feedback: q('Con lấy cân nặng trừ năm. “Một phần năm” có phải là trừ năm không?', 'You took away five. Does “one fifth” mean minus five?') }
            ],
            wrongFeedback: q('Tìm cân nặng của cuộn aramid trước.', 'Find the weight of the aramid coil first.'),
            hint: q('Chia cân nặng cho năm, rồi lấy cuộn thép trừ đi.', 'Divide by five, then subtract from the steel coil.'),
            explain: q('Nhẹ như vậy nên tàu biển, vệ tinh và cầu treo nhỏ hay dùng.', 'That saving is why ships, satellites and light bridges use it.')
          },
          {
            id: 'c12kv-p5', type: 'order', kind: 'predict',
            prompt: q('Từ hoá chất tới tấm vải. Xếp thứ tự.', 'From chemicals to cloth. Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Trộn hai loại monomer', 'Mix the two monomers') },
              { text: q('Chúng nối thành mạch dài, cứng', 'They join into long, stiff chains') },
              { text: q('Ép qua lỗ nhỏ, kéo thành sợi', 'Squeeze through tiny holes and draw into fibre') },
              { text: q('Dệt sợi thành vải nhiều lớp', 'Weave the fibre into layered cloth') }
            ],
            wrongFeedback: q('Có sợi để dệt chưa, khi mạch còn chưa nối?', 'Is there fibre to weave before the chains form?'),
            hint: q('Trộn, nối, kéo sợi, dệt.', 'Mix, join, spin, weave.'),
            explain: q('Bước ép qua lỗ nhỏ quyết định sợi mạnh hay yếu.', 'The squeeze through tiny holes decides the strength.')
          },
          mc('c12kv-p6', 'compute',
            q('Mỗi mắt xích của sợi có khối lượng 238 g/mol. Một mạch dài nặng 47 600 g/mol thì có bao nhiêu mắt xích?', 'Each repeat unit of the fibre weighs 238 g/mol. How many units are in a chain of 47,600 g/mol?'),
            [
              [q('200', '200'), q('Lấy khối lượng cả mạch chia cho một mắt xích.', 'Divide the whole chain by one unit.'), true],
              [q('400', '400'), q('Đó là số monomer, vì mỗi mắt xích gồm hai cái.', 'That counts monomers, as each unit holds two.')],
              [q('100', '100'), q('Con chia hai thêm lần nữa rồi.', 'You halved it once more.')],
              [q('20', '20'), q('Đếm lại số chữ số không khi chia.', 'Count the zeros again when dividing.')]
            ],
            q('Số này gọi là hệ số polymer hoá. Mạch càng dài thì sợi càng chắc, tới một mức nào đó.', 'This is the degree of polymerisation. Longer chains mean stronger fibre, up to a point.'),
            { svg: figP6, alt: q('Mạch gồm nhiều mắt xích.', 'A chain of many units.') })
        ]
      },
      apply: {
        intro: q('Cái máy khoan của chú Ba, bó đũa ngày xưa, và cái áo đồ chơi.', 'Uncle Ba’s drill, an old bundle of chopsticks and a toy vest.'),
        questions: [
          mc('c12kv-a1', 'real-world',
            q('Chú Ba sắp khoan gỗ bằng máy khoan bàn, mũi khoan quay tít. Chú tính mang găng chống cắt để giữ miếng gỗ cho “chắc ăn”. Con nói gì?', 'Uncle Ba is about to drill wood on a bench drill. He plans to hold the piece wearing cut-resistant gloves “to be safe”. What do you say?'),
            [
              [q('Đừng mang găng: mũi quay có thể cuốn găng kéo cả tay vào; kẹp gỗ lại và đeo kính', 'No gloves: the spinning bit can grab them and drag the hand in; clamp the wood and wear goggles'), q('Găng càng dai, càng khó rách để nhả tay ra.', 'The tougher the glove, the less it tears to free the hand.'), true],
              [q('Mang hai lớp găng', 'Wear two pairs'), q('Thêm lớp thì dễ bị cuốn hơn hay khó hơn?', 'Do extra layers catch more easily or less?')],
              [q('Mang găng len cho êm', 'Wear woolly gloves for comfort'), q('Sợi len lòng thòng gần mũi khoan thì sao?', 'What about loose wool near a drill bit?')],
              [q('Nhờ con giữ giùm miếng gỗ, còn chú vừa khoan vừa ngó đi chỗ khác huýt sáo', 'Get me to hold the wood while he drills, looks the other way and whistles a tune'), q('Trẻ em có nên đưa tay gần máy khoan không?', 'Should a child’s hand go near a drill?')]
            ],
            q('Đồ bảo hộ phải đúng việc. Dao đứng yên thì cần găng, máy quay thì găng lại thành bẫy.', 'Protection must fit the job. For a still blade, wear gloves; near spinning machines they become a trap.'),
            { svg: figA1, alt: q('Máy khoan bàn trên miếng gỗ.', 'A bench drill above a piece of wood.') }),
          mc('c12kv-a2', 'connect',
            q('Truyện xưa: người cha đưa từng chiếc đũa, con bẻ gãy hết; đưa cả bó thì chịu thua. Giống điều gì trong bài?', 'An old tale: a father hands his children single chopsticks and they snap every one, but the whole bundle beats them. What in the lesson is this like?'),
            [
              [q('Tia cực tím cắt mạch', 'Ultraviolet cutting the chains'), q('Trong truyện có ánh nắng không?', 'Is there sunlight in the tale?')],
              [q('Sợi không chảy khi nóng', 'The fibre not melting when hot'), q('Người cha có đốt bó đũa không?', 'Does the father burn the bundle?')],
              [q('Hai monomer nối với nhau', 'Two monomers joining'), q('Mấy chiếc đũa có dính thành một chiếc dài không?', 'Do the chopsticks become one long stick?')],
              [q('Một liên kết hydrogen thì yếu, nhưng vô số cái cùng giữ thì rất khó tách', 'One hydrogen bond is weak, but countless ones together are very hard to part'), q('Đông thì mạnh, dù từng cái không mạnh.', 'Many are mighty, though each is not.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: bó đũa được cột bằng dây ở ngoài, còn các mạch tự hút nhau suốt chiều dài.', 'The picture breaks at one point: string ties the bundle, while chains attract each other along their whole length.'),
            { svg: figA2, alt: q('Bó đũa cột dây đỏ.', 'A bundle of chopsticks tied in red.') }),
          {
            id: 'c12kv-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con khoe cái áo “chống đạn” đồ chơi, rủ: “Tao mặc, mày lấy ná bắn thử coi có sao không!” Con nói gì?', 'A friend shows off a toy “bulletproof” vest: “I will wear it and you shoot me with your slingshot to test it!” What do you say?'),
            figure: { svg: figA3, alt: q('Cái áo có vẽ hình bia.', 'A vest with a target on it.') },
            points: [
              q('Không bao giờ thử đồ bảo hộ trên người thật, dù là chơi.', 'Never test protective gear on a real person, not even in play.'),
              q('Áo đồ chơi không phải sợi thật; mắt, mặt, cổ thì không có gì che.', 'A toy vest is not the real fibre, and eyes, face and neck are bare.'),
              q('Áo thật chặn được thì lực vẫn dội vào người, có thể gãy xương.', 'Even a real vest passes the blow on and bones can break.')
            ],
            model: q('Con nói: “Không bắn đâu, trúng mắt là mù đó. Áo này đồ chơi mà. Áo thật có chặn được thì người mặc vẫn bị dội tới bầm, tới gãy xương. Muốn thử thì mình treo tờ giấy với miếng vải lên, kéo coi cái nào rách trước, vui mà không ai đau.”', 'I say, “No shooting; a hit in the eye could blind you. This vest is a toy. Even a real one leaves the wearer bruised or with broken bones. If you want a test, let us hang up paper and cloth and pull to see which tears first. That is fun and nobody gets hurt.”'),
            explain: q('Vật liệu giỏi tới đâu cũng không thay được sự cẩn thận.', 'No material, however good, replaces care.')
          }
        ],
        mission: q('Xoè hai cuốn vở mỏng, xếp từng trang xen vào nhau như xào bài, rồi nắm hai gáy kéo ra. Khó không? Mỗi trang chỉ giữ chút xíu, nhưng cả trăm trang cùng giữ.', 'Fan out two thin notebooks and slip their pages between each other like shuffled cards, then pull the spines apart. Hard? Each page grips just a little, but a hundred grip together.')
      },
      review: {
        cards: [
          { id: 'c12kv-r1', front: q('Kevlar thuộc loại polymer nào?', 'What kind of polymer is Kevlar?'), back: q('Polyamide, có liên kết –CO–NH–.', 'A polyamide, with –CO–NH– bonds.') },
          { id: 'c12kv-r2', front: q('Vì sao mạch Kevlar cứng?', 'Why is a Kevlar chain stiff?'), back: q('Vì có các vòng benzene phẳng.', 'It contains flat benzene rings.') },
          { id: 'c12kv-r3', front: q('Cái gì móc các mạch vào nhau?', 'What locks the chains together?'), back: q('Liên kết hydrogen giữa C=O và N–H.', 'Hydrogen bonds between C=O and N–H.') },
          { id: 'c12kv-r4', front: q('Kevlar sợ gì?', 'What harms Kevlar?'), back: q('Tia cực tím và thuốc tẩy.', 'Ultraviolet light and bleach.') },
          { id: 'c12kv-r5', front: q('Có nên mang găng khi dùng máy khoan bàn?', 'Should you wear gloves at a bench drill?'), back: q('Không, mũi quay có thể cuốn găng.', 'No, the spinning bit can grab them.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
