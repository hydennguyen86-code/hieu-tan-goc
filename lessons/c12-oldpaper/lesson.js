/* Lesson: c12-oldpaper — Giấy cũ ngả vàng và giòn: lignin bị oxi hoá, cellulose bị thuỷ phân, bảo quản (Hoá học 12, cellulose, mở rộng). */
/* Kiến thức chuẩn của chương trình Hoá học 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['c12-oldpaper/paper-lab'].model, D = M.draw;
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
  var GN = '#16a34a', RD = '#dc2626', BL = '#2563eb', GY = '#cbd5e1', DG = '#475569', WH = '#ffffff', YL = '#fde047', OR = '#fb923c', BR = '#b45309', TN = '#d9a441', CR = '#fdf6d8';
  function rect(x, y, w, h, c, r, b, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 2) + '" fill="' + c + '" stroke="' + (b || INK) + '" stroke-width="' + (k || 3) + '"/>'; }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function news(x, y, c) { return rect(x, y, 54, 72, c, 2) + path('M' + (x + 8) + ',' + (y + 13) + ' H' + (x + 46), INK, 6) + path('M' + (x + 8) + ',' + (y + 28) + ' H' + (x + 46) + ' M' + (x + 8) + ',' + (y + 40) + ' H' + (x + 46) + ' M' + (x + 8) + ',' + (y + 52) + ' H' + (x + 32), DG, 3); }
  function sun(x, y) { return ball(x, y, 12, YL) + path('M' + x + ',' + (y - 22) + ' V' + (y - 17) + ' M' + (x + 17) + ',' + y + ' H' + (x + 22) + ' M' + (x - 17) + ',' + y + ' H' + (x - 22) + ' M' + (x + 12) + ',' + (y + 12) + ' L' + (x + 16) + ',' + (y + 16), OR, 4); }
  function book(x, y, c) { return '<path d="M' + (x - 44) + ',' + (y - 26) + ' L' + x + ',' + (y - 18) + ' V' + (y + 34) + ' L' + (x - 44) + ',' + (y + 26) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + (x + 44) + ',' + (y - 26) + ' L' + x + ',' + (y - 18) + ' V' + (y + 34) + ' L' + (x + 44) + ',' + (y + 26) + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function mid(inner) { return card('<g transform="translate(96 0)">' + inner + '</g>', 126); }
  function ques(x, y) { return big(x, y, '?', RED, 54); }

  var figHook = card(news(50, 26, TN) + news(110, 26, WH) + sep(172) + ques(286, 84), 126);

  /* learning part 1 */
  var figFibre = mid(path('M54,34 Q80,18 104,34 Q130,50 154,34 M54,62 Q80,46 104,62 Q130,78 154,62 M54,90 Q80,74 104,90 Q130,106 154,90', '#94a3b8', 7));
  var figLignin = mid(rect(56, 20, 96, 84, '#e7b98a', 6) + [[72, 38], [104, 38], [136, 38], [72, 66], [104, 66], [136, 66], [72, 92], [104, 92], [136, 92]].map(function (p) { return ball(p[0], p[1], 9, WH); }).join(''));
  var figPulp = mid(rect(58, 48, 42, 52, GY, 4) + path('M68,40 Q62,30 68,20 M88,40 Q82,30 88,20', DG, 4) + path('M108,74 H122 M115,67 L123,74 L115,81', DG, 4) + rect(130, 50, 26, 46, WH, 2));

  /* learning part 2 */
  var figLight = mid(sun(74, 34) + path('M90,48 L112,68 M111,56 L113,69 L100,68', OR, 4) + rect(108, 76, 46, 28, CR, 2));
  var figColour = mid(rect(120, 20, 32, 86, TN, 2) + path('M58,42 H110', BL, 5) + path('M58,84 H110 M69,75 L59,84 L69,93', '#eab308', 5) + path('M102,34 L118,50 M118,34 L102,50', RD, 4));
  var figAcid = mid([62, 82, 126, 146].map(function (x) { return ball(x, 62, 9, WH); }).join('') + path('M71,62 H73 M135,62 H137', INK, 4) + path('M98,36 L110,88', RD, 4) + path('M91,62 H97 M111,62 H117', INK, 4));

  /* learning part 3 */
  var figNoBack = mid(rect(56, 34, 34, 56, WH, 2) + rect(120, 34, 34, 56, TN, 2) + path('M98,50 H112 M106,43 L113,50 L106,57', GN, 4) + path('M98,76 H112', GY, 4) + path('M99,69 L111,83 M111,69 L99,83', RD, 4));
  var figStore = mid(rect(60, 44, 88, 58, '#94a3b8', 4) + rect(54, 30, 100, 16, '#64748b', 4) + rect(88, 60, 32, 18, WH, 2));

  /* questions */
  var figC1 = card([[90, 50], [118, 50], [104, 38], [104, 62]].map(function (p) { return ball(p[0], p[1], 15, WH); }).join('') + path('M104,78 V106', '#15803d', 6) + sep(172) + ques(286, 84), 126);
  var figC2 = card(rect(56, 26, 76, 80, TN, 2) + rect(72, 20, 76, 80, CR, 2) + path('M84,36 H136 M84,52 H136 M84,68 H118', DG, 3) + sep(172) + ques(286, 84), 126);
  var figP1 = card(news(76, 26, TN) + sep(172) + ques(286, 84), 126);
  var figP2 = card(rect(60, 32, 88, 62, WH, 2) + sep(172) + ques(286, 84), 126);
  var figP3 = card(rect(58, 26, 40, 74, WH, 2) + ball(120, 82, 8, GY) + ball(138, 82, 8, GY) + ball(129, 67, 8, GY) + sep(172) + ques(286, 84), 126);
  var figP4 = card([[58, RD], [74, BL], [90, GN], [106, OR], [122, '#7c3aed'], [138, YL]].map(function (p) { return rect(p[0], 34, 14, 62, p[1], 1); }).join('') + path('M52,100 H158', INK, 6) + sep(172) + ques(286, 84), 126);
  var figP5 = card(big(66, 80, 'A', INK, 46) + sep(130) + big(196, 80, 'B', INK, 46) + sep(262) + big(328, 80, 'C', INK, 46), 126);
  var figP6 = card(rect(64, 20, 18, 66, WH, 8) + ball(73, 92, 13, RD) + path('M73,84 V52', RD, 6) + rect(104, 30, 48, 66, CR, 2) + path('M114,46 H142 M114,62 H142 M114,78 H132', DG, 3) + sep(172) + ques(286, 84), 126);
  var figA1 = card(book(104, 60, TN) + sep(172) + ques(286, 84), 126);
  var figA2 = card([62, 80, 98].map(function (x) { return ball(x, 46, 8, YL); }).join('') + [126, 144].map(function (x) { return ball(x, 84, 8, YL); }).join('') + path('M70,46 H72 M88,46 H90 M134,84 H136', INK, 4) + sep(172) + ques(286, 84), 126);
  var figA3 = card(rect(58, 30, 92, 70, TN, 2) + path('M70,84 Q84,50 104,66 Q122,82 136,46', INK, 4) + path('M128,38 L144,54 M144,38 L128,54', RD, 5) + sep(172) + ques(286, 84), 126);
  var figSummary = figLight;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'c12-oldpaper',
    version: 1,
    minutes: 45,
    summary: q('Giấy báo còn nhiều lignin. Ánh sáng và oxygen biến lignin thành chất màu vàng nâu. Acid cắt mạch cellulose làm giấy giòn. Hai chuyện xảy ra cùng lúc.', 'Newsprint keeps much lignin. Light and oxygen turn it into yellow-brown substances. Acid cuts cellulose chains and makes paper brittle.'),
    terms: [q('lignin', 'lignin'), q('cellulose', 'cellulose'), q('sự oxi hoá', 'oxidation'), q('sự thuỷ phân', 'hydrolysis')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bác Học Vỉa Hè', verified: '2026-12-27', title: q('Vì sao giấy cũ ngả vàng?', 'Why old paper turns yellow (Vietnamese)'), url: 'https://www.youtube.com/watch?v=xvyqPjznubM' },
      { kind: 'video', lang: 'en', source: 'Zaim Cosmos', verified: '2026-12-27', title: q('Lignin gặp ánh sáng thì sao? (tiếng Anh)', 'Why does old paper turn yellow?'), url: 'https://www.youtube.com/watch?v=d6hnhUumBuA' }
    ],
    steps: {
      hook: {
        scenario: q('Dọn nhà, mẹ lôi ra cái thùng cũ. Trong đó có tờ báo in đúng năm mẹ sinh: nâu sậm, cầm mạnh là vụn. Nằm ngay cạnh là cuốn sách cùng tuổi, giấy còn trắng, lật vẫn êm. Nam hỏi: “Ủa, hai đứa ở chung thùng mà?”', 'Clearing the house, Mum pulls out an old box. In it is a newspaper from the year she was born: dark brown, crumbling at a touch. Right beside it is a book of the same age, still white, its pages turning softly. “But they shared the same box!” says Nam.'),
        prompt: q('Sao tờ báo già nhanh hơn cuốn sách?', 'Why did the newspaper age faster than the book?'),
        figure: { svg: figHook, alt: q('Tờ báo nâu cạnh tờ giấy trắng.', 'A brown newspaper beside a white one.') },
        options: [
          { text: q('Mực báo loang ra giấy', 'Its ink spread into the paper') },
          { text: q('Tờ báo từng bị ướt', 'It once got wet') },
          { text: q('Giấy báo còn nhiều chất gỗ dễ đổi màu', 'Newsprint keeps wood stuff that changes colour') }
        ],
        answer: 2,
        reveal: q('Giấy báo còn nhiều chất gỗ dễ đổi màu. Chất đó là lignin, thứ keo giữ cho cây đứng vững. Báo đọc một ngày rồi bỏ, nên nhà máy giữ lignin lại cho rẻ. Giấy in sách thì đã nấu bỏ gần hết.', 'Newsprint keeps wood stuff that changes colour. It is lignin, the glue that helps trees stand tall. A newspaper is read for a day and dropped, so mills leave it in to save money. For books, nearly all of it has been cooked out.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'c12-oldpaper/paper-lab',
        tasks: [
          { id: 'c12op-t1', auto: true, text: q('Mở Mau ố hay lâu ố. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Fast or slow to yellow. Get 4 cases right on the first guess.') },
          { id: 'c12op-t2', auto: true, text: q('Mở Bác sĩ sách. Đoán đúng ngay lần đầu ở 4 câu.', 'Open The book doctor. Get 4 cases right on the first guess.') },
          { id: 'c12op-t3', auto: false, text: q('Lấy một miếng giấy báo, che nửa bằng bìa dày, để cạnh cửa sổ nhiều nắng một tuần. So hai nửa. Rồi đánh dấu.', 'Cover half a piece of newspaper with thick card and leave it by a sunny window for a week. Compare the halves. Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Giấy làm từ gì?', 'What is paper made of?'), items: [
              { svg: figFibre, alt: q('Ba sợi dài lượn sóng.', 'Three long wavy fibres.'), text: q('Giấy là vô số **sợi cellulose** đan vào nhau. Cellulose là **mạch glucose rất dài**, bản thân nó **không màu**.', 'Paper is countless **cellulose fibres** matted together. Cellulose is a **very long glucose chain** and is itself **colourless**.') },
              { svg: figLignin, alt: q('Mảng gỗ nâu với các ống sợi trắng.', 'Brown wood with white fibre tubes.'), text: q('Trong gỗ, các sợi được dán bằng **lignin**, chất có nhiều **vòng benzene**. Gỗ chứa khoảng **một phần tư** lignin.', 'In wood the fibres are glued by **lignin**, rich in **benzene rings**. Wood is about **one quarter** lignin.') },
              { svg: figPulp, alt: q('Nồi nấu bột giấy và tờ giấy trắng.', 'A pulp cooker and a white sheet.'), text: q('Giấy báo chỉ **nghiền gỗ** ra. Giấy sách thì **nấu với hoá chất** để hoà tan lignin, rồi **tẩy trắng**.', 'For newsprint, wood is simply **ground up**. For books it is **cooked with chemicals** to dissolve lignin, then **bleached**.') }
          ] },
          { type: 'check', question: mc('c12op-c1', 'predict',
            q('Bông vải gần như toàn cellulose. Có loại giấy làm hẳn từ bông. Để nó trong tủ mấy chục năm thì sao?', 'Cotton is almost pure cellulose. Some paper is made entirely from it. How does it look after decades in a cupboard?'),
            [
              [q('Nâu đen như bánh mì cháy', 'Dark brown like burnt toast'), q('Trong bông có thứ hay đổi màu của gỗ không?', 'Has cotton got the part of wood that changes colour?')],
              [q('Đổi màu rất ít', 'Hardly changed'), q('Bông gần như không có lignin nên khó ngả vàng.', 'Cotton has almost no lignin, so it barely yellows.'), true],
              [q('Hoá lại thành cục bông', 'Back to a ball of cotton'), q('Sợi đã ép thành tờ có tự xù ra được không?', 'Can pressed fibres fluff up by themselves?')],
              [q('Nó nhớ ruộng bông quá nên mọc rễ ngay trong tủ rồi trổ hoa trắng xoá', 'It misses the cotton field so much that it takes root in the cupboard and bursts into bloom'), q('Tờ giấy còn sống không?', 'Is a sheet of paper alive?')]
            ],
            q('Nhiều nước in tiền trên giấy bông vì nó vừa bền vừa dai.', 'Many countries print money on cotton paper because it is tough and lasting.'),
            { svg: figC1, alt: q('Một bông vải trắng.', 'A white cotton boll.') }) },
          { type: 'chain', title: q('Vàng đi và giòn đi', 'Going yellow, going brittle'), items: [
              { svg: figLight, alt: q('Mặt trời chiếu vào tờ giấy.', 'The sun shining on a sheet.'), text: q('**Tia cực tím** trong nắng tiếp năng lượng cho lignin. Nó phản ứng với **oxygen** trong không khí: **bị oxi hoá**.', '**Ultraviolet** in sunlight feeds energy to lignin. It reacts with **oxygen** in the air: it is **oxidised**.') },
              { svg: figColour, alt: q('Tia xanh bị chặn, tia vàng phản xạ.', 'A blue ray stopped, a yellow ray reflected.'), text: q('Chất mới sinh ra **nuốt ánh sáng xanh**, còn vàng và đỏ dội lại. Mắt thấy giấy **vàng nâu**.', 'The new substances **swallow blue light**, while yellow and red bounce back. We see **yellow-brown** paper.') },
              { svg: figAcid, alt: q('Mạch bị cắt ở giữa bằng vạch đỏ.', 'A chain cut in the middle by a red line.'), text: q('Cùng lúc, **acid** trong giấy giúp nước **cắt mạch cellulose**: phản ứng **thuỷ phân**. Mạch ngắn dần, giấy **giòn**.', 'Meanwhile **acid** in the paper helps water **cut cellulose chains**: **hydrolysis**. Chains shorten and paper turns **brittle**.') }
          ] },
          { type: 'check', question: mc('c12op-c2', 'explain',
            q('Tờ báo cũ gấp lại nằm trên kệ. Mặt ngoài nâu, mở ra bên trong còn khá sáng. Vì sao?', 'An old folded newspaper lies on a shelf. The outside is brown, yet inside it is still quite pale. Why?'),
            [
              [q('Bên trong in sau', 'The inside was printed later'), q('Một tờ báo có in làm hai năm khác nhau không?', 'Is one paper printed in two different years?')],
              [q('Bên trong làm bằng giấy khác', 'The inside is a different paper'), q('Cùng một tờ gấp đôi thì giấy có khác không?', 'Is one folded sheet two kinds of paper?')],
              [q('Ánh sáng và không khí tới mặt ngoài nhiều hơn', 'Light and air reach the outside more'), q('Thiếu hai thứ đó, lignin bên trong đổi chậm.', 'Short of those two, the lignin inside changes slowly.'), true],
              [q('Mặt ngoài đi chơi nắng suốt ngày, còn mặt trong siêng học nên ở nhà', 'The outside is off sunbathing all day while the studious inside stays home'), q('Trang giấy có tự đi chơi được không?', 'Can a page go out by itself?')]
            ],
            q('Mép sách ố trước giữa trang cũng vì vậy.', 'The edges of a book go brown before the middle for the same reason.'),
            { svg: figC2, alt: q('Tờ báo gấp, lớp ngoài sậm hơn.', 'A folded newspaper, darker outside.') }) },
          { type: 'chain', title: q('Giữ sách được lâu', 'Making books last'), items: [
              { svg: figNoBack, alt: q('Mũi tên đi tới, mũi tên về bị gạch.', 'An arrow forward and a crossed-out way back.'), text: q('Đây là **phản ứng hoá học**, giấy không tự trắng lại. Đem **tẩy** thì trắng hơn, nhưng sợi **yếu thêm**.', 'This is a **chemical reaction**; paper will not whiten by itself. **Bleaching** lightens it but **weakens** the fibres.') },
              { svg: figStore, alt: q('Cái hộp đậy kín có nhãn.', 'A closed box with a label.'), text: q('Thư viện làm nó **chậm lại**: phòng mát, khô, ít sáng, hộp giấy **không acid**.', 'Libraries **slow it down**: cool, dry, dim rooms and **acid-free** boxes.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bài tách riêng chuyện vàng và chuyện giòn. Thật ra hai phản ứng giúp nhau chạy nhanh hơn.', 'We treat yellowing and brittleness apart. In truth the two reactions speed each other up.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chất nào trong giấy đang đổi, và cái gì thúc nó đổi?', 'Ask: which part of the paper is changing, and what is pushing it?') },
        keyPoints: [
          { svg: figLignin, alt: q('Lignin là chất dễ ngả vàng trong gỗ.', 'Lignin is the part of wood that yellows.'), text: q('Giấy báo còn nhiều, giấy sách còn ít.', 'Lots in newsprint, little in books.') },
          { svg: figLight, alt: q('Ánh sáng và oxygen làm nó đổi màu.', 'Light and oxygen change its colour.'), text: q('Đó là sự oxi hoá.', 'That is oxidation.') },
          { svg: figAcid, alt: q('Acid cắt cellulose, giấy giòn.', 'Acid cuts cellulose; paper turns brittle.'), text: q('Đó là sự thuỷ phân.', 'That is hydrolysis.') }
        ],
        links: [
          { lesson: 'c12-starch', note: q('Con đã biết cellulose là mạch glucose dài và bị thuỷ phân khi có acid. Tờ giấy già đi cũng vì phản ứng đó, chỉ là rất chậm.', 'You know cellulose is a long glucose chain that acid can hydrolyse. Paper ages by that same reaction, just very slowly.') }
        ]
      },
      practice: {
        questions: [
          mc('c12op-p1', 'find-error',
            q('Bạn nói: “Giấy vàng là do bụi bám, lấy khăn lau kĩ là trắng lại.” Nhầm ở đâu?', 'A friend says, “Yellow paper is just dusty. Wipe it well and it will be white again.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Lau tờ báo cũ thử, khăn có vàng không?', 'Wipe an old newspaper: does the cloth go yellow?')],
              [q('Phải nói là do nước trà', 'It should say it is tea'), q('Cả thùng báo đều bị đổ trà sao?', 'Did tea spill on the whole boxful?')],
              [q('Phải nói là do mực phai', 'It should say the ink has run'), q('Lề báo không có mực, sao cũng vàng?', 'Margins have no ink. Why are they yellow too?')],
              [q('Màu nằm ngay trong giấy: một phần chất giấy đã hoá thành chất khác', 'The colour is inside the paper: part of it has turned into a different substance'), q('Đây là biến đổi hoá học, lau không ra.', 'This is a chemical change; it will not wipe off.'), true]
            ],
            q('Sách cũ có mùi thơm nhẹ cũng vì giấy phân huỷ, nhả ra chất bay hơi.', 'That gentle old-book smell also comes from paper breaking down and giving off vapours.'),
            { svg: figP1, alt: q('Tờ báo đã ngả vàng.', 'A yellowed newspaper.') }),
          mc('c12op-p2', 'what-if',
            q('Giả sử nhà máy bỏ sạch lignin, nhưng để sót rất nhiều acid trong giấy. Trăm năm sau, sách sẽ thế nào?', 'Suppose a mill removes all the lignin but leaves plenty of acid in the paper. What is the book like a century later?'),
            [
              [q('Vàng khè nhưng dẻo dai', 'Bright yellow but tough'), q('Hết lignin thì cái gì làm vàng nhiều?', 'With no lignin, what would make it so yellow?')],
              [q('Y như mới', 'Good as new'), q('Acid làm gì với mạch cellulose?', 'What does acid do to cellulose chains?')],
              [q('Còn khá trắng mà gấp nhẹ là gãy', 'Still fairly white, yet it snaps when folded'), q('Màu và độ bền là hai chuyện, do hai phản ứng khác nhau.', 'Colour and strength are two matters with two reactions.'), true],
              [q('Sách chua tới mức đem kho cá được, khỏi cần bỏ thêm khế hay me', 'The book is so sour that you could stew fish with it and skip the starfruit and tamarind'), q('Sách có phải là gia vị không?', 'Is a book a seasoning?')]
            ],
            q('Nhiều sách in hồi thế kỉ 19 bị đúng bệnh này.', 'Many nineteenth-century books suffer from just this.'),
            { svg: figP2, alt: q('Một trang giấy trắng.', 'A white page.') }),
          mc('c12op-p3', 'explain',
            q('Giấy tốt ngày nay hay được trộn bột đá vôi CaCO₃. Ngoài làm giấy trắng và mịn, bột này còn giúp gì?', 'Good modern paper often has powdered chalk, CaCO₃, mixed in. Besides making it white and smooth, how does it help?'),
            [
              [q('Làm giấy thơm', 'It makes paper smell nice'), q('Đá vôi có mùi gì không?', 'Has chalk any scent?')],
              [q('Trung hoà acid sinh ra dần, giữ mạch cellulose khỏi bị cắt', 'It neutralises acid that slowly forms, so cellulose chains are not cut'), q('Bột đá vôi nằm sẵn đó, chờ acid tới là phản ứng.', 'The chalk waits there, ready to react with any acid.'), true],
              [q('Làm giấy nặng cho khó bay', 'It weighs paper down against the wind'), q('Người làm sách có lo gió không?', 'Do book makers worry about wind?')],
              [q('Giết mối mọt', 'It kills termites'), q('Tường quét vôi có mối không?', 'Do limewashed walls never have termites?')]
            ],
            q('Người ta gọi đó là phần kiềm dự trữ trong giấy.', 'This is called the alkaline reserve of the paper.'),
            { svg: figP3, alt: q('Tờ giấy và mấy hạt bột trắng.', 'A sheet and some white grains.') }),
          {
            id: 'c12op-p4', type: 'numeric', kind: 'compute',
            prompt: q('Thư viện có 12 000 cuốn sách cũ, 40% đã giòn vì acid. Mỗi ngày thợ khử acid được 24 cuốn. Cần bao nhiêu ngày cho hết sách giòn?', 'A library has 12,000 old books and 40% are brittle from acid. Staff can treat 24 a day. How many days will the brittle ones take?'),
            figure: { svg: figP4, alt: q('Một kệ sách nhiều màu.', 'A shelf of colourful books.') },
            answer: 200, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 4800, feedback: q('Đó là số cuốn bị giòn. Mỗi ngày làm được mấy cuốn?', 'That is how many are brittle. How many are done each day?') },
              { value: 500, feedback: q('Con tính cho cả thư viện. Có phải cuốn nào cũng giòn không?', 'You counted the whole library. Is every book brittle?') }
            ],
            wrongFeedback: q('Tìm số cuốn bị giòn trước.', 'Find how many books are brittle first.'),
            hint: q('Lấy phần trăm của tổng số sách, rồi chia cho số cuốn mỗi ngày.', 'Take the per cent of the total, then divide by the daily number.'),
            explain: q('Khử acid giúp sách thôi giòn thêm, không làm trang đã giòn dẻo lại.', 'Treatment stops further damage; it cannot make a brittle page supple again.')
          },
          {
            id: 'c12op-p5', type: 'order', kind: 'predict',
            prompt: q('Tờ báo ngả vàng ra sao? Xếp thứ tự.', 'How does a newspaper turn yellow? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Nắng chiếu vào giấy', 'Sunlight falls on the paper') },
              { text: q('Lignin nhận năng lượng, phản ứng với oxygen', 'Lignin takes the energy and reacts with oxygen') },
              { text: q('Sinh ra chất hấp thụ ánh sáng xanh', 'Substances that absorb blue light are formed') },
              { text: q('Mắt mình thấy tờ giấy màu vàng', 'Our eyes see yellow paper') }
            ],
            wrongFeedback: q('Chất có màu đã có sẵn trước khi phản ứng chưa?', 'Were the coloured substances there before the reaction?'),
            hint: q('Nắng, phản ứng, chất mới, mắt thấy.', 'Sun, reaction, new substance, seen.'),
            explain: q('Trắng mất phần xanh thì còn lại vàng.', 'White minus blue leaves yellow.')
          },
          mc('c12op-p6', 'compute',
            q('Cứ nóng thêm 10 °C thì giấy hư nhanh gấp đôi. Ở kho 18 °C, cuốn sách bền 120 năm. Nếu để chỗ 38 °C thì bền được bao lâu?', 'Every extra 10 °C makes paper decay twice as fast. In a store at 18 °C a book lasts 120 years. How long would it last at 38 °C?'),
            [
              [q('30 năm', '30 years'), q('Đếm số bậc nhiệt độ tăng thêm, mỗi bậc chia đôi một lần.', 'Count the temperature steps and halve once for each.'), true],
              [q('60 năm', '60 years'), q('Con mới tính một bậc. Từ lạnh tới nóng là mấy bậc?', 'That is one step. How many are there?')],
              [q('480 năm', '480 years'), q('Nóng hơn thì sách bền hơn hay mau hư hơn?', 'Does heat make it last longer or shorter?')],
              [q('15 năm', '15 years'), q('Con chia dư một lần.', 'You halved once too often.')]
            ],
            q('Đây là quy tắc gần đúng, nhưng đủ để thấy vì sao kho sách luôn mát.', 'It is a rough rule, yet it shows why book stores are kept cool.'),
            { svg: figP6, alt: q('Nhiệt kế cạnh tờ giấy.', 'A thermometer by a sheet of paper.') })
        ]
      },
      apply: {
        intro: q('Cuốn gia phả giòn, sợi dây chuyền đứt, và tấm bản đồ “cổ”.', 'A brittle family book, a broken necklace and an “ancient” map.'),
        questions: [
          mc('c12op-a1', 'real-world',
            q('Cuốn gia phả viết tay của nhà con đã giòn, rách mép. Anh họ tính đem đi ép plastic nóng cho “bền trăm năm”. Con khuyên sao?', 'Your handwritten family book is brittle and torn at the edges. A cousin wants it heat-laminated “to last a century”. What do you advise?'),
            [
              [q('Đừng ép: nóng và keo làm hư, không gỡ ra được; chụp lại rồi cất hộp giấy không acid', 'Do not: heat and glue ruin it for good; photograph it and store it in an acid-free box'), q('Cách tốt với đồ cổ là cách còn làm lại được.', 'With old things, choose what can be undone.'), true],
              [q('Ép luôn, vì plastic không thấm nước', 'Do it, plastic keeps water out'), q('Acid trong giấy bị nhốt lại thì đi đâu?', 'Where does trapped acid go?')],
              [q('Tẩy trắng bằng thuốc tẩy trước đã', 'Bleach it white first'), q('Thuốc tẩy có tha cho nét mực và sợi giấy không?', 'Would bleach spare the ink and fibres?')],
              [q('Chép lại bằng bút bi cho đẹp, rồi đem cuốn cũ ra nhóm bếp nướng khoai đãi cả họ một bữa', 'Copy it neatly in biro, then use the old one to light the stove and bake sweet potatoes for everyone'), q('Nét chữ ông bà có chép lại được không?', 'Can you copy your ancestors’ own hand?')]
            ],
            q('Đồ quý thì hỏi người làm bảo quản ở thư viện hay bảo tàng.', 'For precious things, ask a conservator at a library or museum.'),
            { svg: figA1, alt: q('Cuốn sách cũ mở ra.', 'An old open book.') }),
          mc('c12op-a2', 'connect',
            q('Sợi dây chuyền hàng trăm mắt. Chỉ cần đứt một mắt là cả sợi rơi xuống đất, dù những mắt khác còn tốt. Giống điều gì trong bài?', 'A necklace has hundreds of links. Break one and the whole thing drops, though every other link is fine. What in the lesson is this like?'),
            [
              [q('Lignin đổi thành chất có màu', 'Lignin turning into coloured substances'), q('Ở đây có cái gì đổi màu không?', 'Does anything change colour here?')],
              [q('Giấy bông lâu ngả vàng', 'Cotton paper being slow to yellow'), q('Dây chuyền có đang già đi từ từ không?', 'Is the necklace slowly ageing?')],
              [q('Mặt ngoài tờ báo sậm hơn', 'A newspaper’s outside being darker'), q('Ví dụ này có trong và ngoài không?', 'Is there an inside and outside?')],
              [q('Mạch dài bị acid cắt ở vài chỗ là sợi yếu hẳn', 'A long chain cut by acid in a few places leaves a much weaker fibre'), q('Càng dài càng chắc, nhưng đứt đâu là yếu đó.', 'Length gives strength, yet every cut costs it.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: sợi giấy có vô số mạch nằm cạnh nhau, nên nó yếu dần chứ không đứt ngay.', 'The picture breaks at one point: a paper fibre has countless chains side by side, so it weakens bit by bit.'),
            { svg: figA2, alt: q('Sợi dây chuyền đứt làm hai.', 'A necklace broken in two.') }),
          {
            id: 'c12op-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nhuộm giấy bằng nước trà, tính hơ lửa cho xém mép rồi đem bán: “Bản đồ cổ trăm năm!” Con nói gì?', 'A friend dyes paper with tea and plans to singe the edges and sell it as “a hundred-year-old map!” What do you say?'),
            figure: { svg: figA3, alt: q('Tấm bản đồ giả màu vàng.', 'A fake yellow map.') },
            points: [
              q('Không hơ lửa: giấy bén rất nhanh, dễ phỏng, dễ cháy nhà.', 'No flames: paper catches in a flash and can burn you or the house.'),
              q('Bán đồ giả mà nói là cổ thật là lừa người ta.', 'Selling a fake as a real antique is cheating.'),
              q('Vẫn chơi được: nhuộm trà, xé mép, ghi rõ là đồ làm vui.', 'You can still have fun: dye it, tear the edges and label it as home-made.')
            ],
            model: q('Con nói: “Nhuộm trà thì đẹp đó, mà đừng hơ lửa, giấy khô cháy cái phừng à! Xé mép bằng tay cũng giống cổ lắm. Với lại đừng nói là đồ thật, người ta mua lầm thì tội. Mình ghi ‘bản đồ kho báu tự làm’, bán ở hội chợ trường, chắc chắn có đứa mê.”', 'I say, “The tea looks great, but no flames; dry paper goes up in a whoosh! Tearing the edges by hand looks just as old. And do not call it real; that is unfair to whoever buys it. Let us write ‘home-made treasure map’ and sell it at the school fair. Someone will love it.”'),
            explain: q('Chuyên gia nhận ra đồ giả nhờ chính hoá học của giấy và mực.', 'Experts spot fakes through the very chemistry of paper and ink.')
          }
        ],
        mission: q('Xé giấy báo theo chiều dọc rồi chiều ngang. Chiều nào rách thẳng? Soi mép rách dưới kính lúp, con có thấy sợi tua ra không? Làm lại với giấy vở và so.', 'Tear newspaper lengthwise, then crosswise. Which way tears straight? Look at the torn edge through a magnifier: do you see fibres? Repeat with notebook paper and compare.')
      },
      review: {
        cards: [
          { id: 'c12op-r1', front: q('Chất nào trong giấy dễ ngả vàng?', 'Which part of paper yellows easily?'), back: q('Lignin của gỗ.', 'Lignin from wood.') },
          { id: 'c12op-r2', front: q('Cần những gì để lignin đổi màu?', 'What does lignin need to change colour?'), back: q('Ánh sáng và oxygen.', 'Light and oxygen.') },
          { id: 'c12op-r3', front: q('Vì sao giấy cũ giòn?', 'Why is old paper brittle?'), back: q('Acid giúp cắt ngắn mạch cellulose.', 'Acid helps cut cellulose chains short.') },
          { id: 'c12op-r4', front: q('Bột CaCO₃ trong giấy giúp gì?', 'What does CaCO₃ in paper do?'), back: q('Trung hoà acid.', 'It neutralises acid.') },
          { id: 'c12op-r5', front: q('Cất giấy quý ở đâu?', 'Where should precious paper be kept?'), back: q('Chỗ mát, khô, tối, hộp không acid.', 'Somewhere cool, dry and dark, in an acid-free box.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
