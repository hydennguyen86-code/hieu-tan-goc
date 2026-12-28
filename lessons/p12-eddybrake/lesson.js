/* Lesson: p12-eddybrake — Phanh từ tàu lượn: dòng điện xoáy, định luật Lenz, lực hãm theo tốc độ (Vật lí 12, cảm ứng điện từ, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 12; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p12-eddybrake/brake-lab'].model, D = M.draw;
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
  function pair(x) { return rect(x, 22, 40, 24, '#f87171', 3) + rect(x, 82, 40, 24, '#60a5fa', 3); }
  var fin = rect(54, 58, 100, 12, GY, 2);
  var figHook = q2(pair(64) + pair(112) + fin);

  /* learning part 1 */
  var figPass = mid(pair(84) + fin + path('M54,100 H72 M63,92 L54,100 L63,108', DG, 4));
  var figSwirl = mid(rect(54, 26, 100, 78, GY, 6) + path('M104,44 Q132,46 130,66 Q126,88 102,86 Q78,84 80,64 Q82,50 94,46 M84,42 L96,45 L91,57', RD, 5));
  var figLenz = mid(rect(82, 46, 44, 36, GY, 4) + path('M78,64 H54 M63,55 L54,64 L63,73', DG, 5) + path('M130,64 H156 M147,55 L156,64 L147,73', RD, 7));

  /* learning part 2 */
  var figFast = mid(rect(56, 34, 26, 16, GY, 3) + path('M90,42 H154 M144,33 L154,42 L144,51', RD, 7) + rect(56, 80, 26, 16, GY, 3) + path('M90,88 H108 M101,81 L108,88 L101,95', RD, 5));
  var figWarm = mid(rect(56, 62, 96, 38, '#fdba74', 4) + path('M78,50 Q72,40 78,30 M104,50 Q98,40 104,30 M130,50 Q124,40 130,30', RD, 4));
  var figStill = mid(pair(84) + fin + big(66, 104, '0', INK, 26));

  /* learning part 3 */
  var figSafe = mid(rect(86, 46, 40, 34, '#f87171', 4) + path('M62,30 V54 M54,54 H70 M58,54 V64 M66,64 V54', DG, 5) + path('M52,72 L74,26', RD, 5) + path('M134,62 L142,72 L156,50', GN, 6));
  var figUse = mid(ball(82, 66, 28, GY) + ball(82, 66, 6, WH) + rect(118, 54, 34, 24, '#f87171', 3));

  /* questions */
  var figC1 = q2(rect(66, 78, 76, 12, GY, 2) + rect(88, 44, 32, 24, '#f87171', 3));
  var figC2 = q2(rect(58, 58, 92, 12, GY, 2) + rect(92, 24, 24, 26, DG, 3) + rect(92, 78, 24, 26, DG, 3));
  var figP1 = q2(rect(66, 44, 76, 34, SB, 8) + ball(84, 90, 8, BK) + ball(124, 90, 8, BK));
  var figP2 = q2('<path d="M58,36 H150 V96 H140 V52 H128 V96 H118 V52 H106 V96 H96 V52 H84 V96 H74 V52 H68 V96 H58 Z" fill="' + GY + '" stroke="' + INK + '" stroke-width="3"/>');
  var figP3 = q2(pair(84) + fin + path('M58,20 L54,32 M72,20 L68,32 M140,20 L136,32 M154,20 L150,32', BL, 4));
  var figP4 = q2(rect(66, 36, 76, 34, SB, 8) + ball(84, 82, 8, BK) + ball(124, 82, 8, BK) + path('M60,104 H148', DG, 4));
  var figP5 = ABC;
  var figP6 = q2(path('M62,24 V100 H150', INK, 4) + path('M62,100 L140,36', RD, 5));
  var figA1 = q2(rect(60, 66, 90, 34, SB, 8) + ball(104, 34, 12, SK) + path('M80,58 H128', RD, 6));
  var figA2 = q2(rect(72, 56, 64, 46, '#fbbf24', 6) + path('M104,90 L128,20', DG, 6));
  var figA3 = q2(path('M54,100 Q80,100 90,60 Q104,16 120,60 Q130,100 154,100', BL, 6));
  var figSummary = figLenz;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p12-eddybrake',
    version: 1,
    minutes: 45,
    summary: q('Lá kim loại lao qua nam châm thì sinh dòng điện xoáy, tạo lực cản lại chuyển động. Xe càng nhanh càng bị ghì, xe đứng yên thì hết lực.', 'A metal fin rushing past magnets gets swirling currents that resist the motion. The faster it goes, the harder the pull; at rest there is none.'),
    terms: [q('dòng điện xoáy', 'eddy current'), q('cảm ứng điện từ', 'electromagnetic induction'), q('định luật Lenz', 'Lenz’s law'), q('động năng', 'kinetic energy')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Longg Híp', verified: '2026-12-27', title: q('Dòng điện Foucault: không chạm mà vẫn phanh', 'Eddy currents: braking without touch (Vietnamese)'), url: 'https://www.youtube.com/watch?v=INTRTjDbGMs' },
      { kind: 'video', lang: 'en', source: 'RideWorks', verified: '2026-12-27', title: q('Phanh tàu lượn hoạt động thế nào (tiếng Anh)', 'How roller coaster brakes work'), url: 'https://www.youtube.com/watch?v=uDKI0BokawE' }
    ],
    steps: {
      hook: {
        scenario: q('Tàu lượn của Nam lao xuống dốc cuối, gió quất rát mặt. Tới gần bến, xe chậm lại êm ru, không tiếng rít, không mùi khét. Nam cúi nhìn: dưới gầm xe có một lá nhôm, trượt qua khe giữa hai hàng nam châm. Lá nhôm không chạm vào đâu hết.', 'Nam’s coaster dives down the last drop, wind stinging. Near the station it slows as smooth as silk: no screech, no burning smell. Nam looks down. Under the car is an aluminium fin, sliding through a gap between two rows of magnets. It touches nothing.'),
        prompt: q('Cái gì đã ghì xe lại?', 'What held the train back?'),
        figure: { svg: figHook, alt: q('Lá nhôm trong khe giữa hai hàng nam châm.', 'A fin in the gap between rows of magnets.') },
        options: [
          { text: q('Gió thổi ngược trong khe', 'Wind blowing back through the gap') },
          { text: q('Nam châm hút dính lá nhôm', 'The magnets grab the aluminium') },
          { text: q('Dòng điện tự sinh ra trong lá nhôm', 'Currents that arise in the fin itself') }
        ],
        answer: 2,
        reveal: q('Dòng điện tự sinh ra trong lá nhôm. Nhôm không bị nam châm hút. Nhưng khi lá nhôm lao qua từ trường, trong lá có dòng điện chạy vòng vòng. Dòng này làm lá nhôm thành một nam châm tạm, kéo ngược hướng xe chạy.', 'Currents that arise in the fin itself. Magnets do not attract aluminium. But as the fin rushes through the field, currents swirl inside it. They turn the fin into a brief magnet that pulls against the motion.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p12-eddybrake/brake-lab',
        tasks: [
          { id: 'p12eb-t1', auto: true, text: q('Mở Phanh mạnh hay yếu. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Stronger or weaker. Get 4 cases right on the first guess.') },
          { id: 'p12eb-t2', auto: true, text: q('Mở Chơi an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Riding safely. Get 4 cases right on the first guess.') },
          { id: 'p12eb-t3', auto: false, text: q('Lấy nam châm tủ lạnh thử hút lon nhôm, muỗng inox và cái kẹp giấy. Cái nào dính? Ghi lại rồi đánh dấu.', 'Try a fridge magnet on a drink can, a steel spoon and a paper clip. Which ones stick? Note it down and tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Lực không chạm', 'A force without touch'), items: [
              { svg: figPass, alt: q('Lá nhôm đi qua khe giữa hai nam châm.', 'A fin passing between two magnets.'), text: q('Lá nhôm lao vào khe. **Từ trường** xuyên qua mỗi chỗ trên lá **thay đổi** rất nhanh.', 'The fin rushes into the gap. The **magnetic field** through each part of it **changes** very fast.') },
              { svg: figSwirl, alt: q('Dòng điện chạy vòng trong tấm kim loại.', 'A current circling in a metal plate.'), text: q('Từ trường đổi thì sinh **dòng điện cảm ứng**. Trong tấm kim loại, nó chạy thành vòng, gọi là **dòng điện xoáy**.', 'A changing field creates an **induced current**. In a metal plate it runs in loops, called **eddy currents**.') },
              { svg: figLenz, alt: q('Xe sang trái, lực kéo sang phải.', 'Motion to the left, force to the right.'), text: q('Theo **định luật Lenz**, dòng này **chống lại** nguyên nhân sinh ra nó: lực từ **kéo ngược** hướng chạy.', 'By **Lenz’s law** this current **opposes** its cause: the magnetic force **pulls against** the motion.') }
          ] },
          { type: 'check', question: mc('p12eb-c1', 'predict',
            q('Con đặt một nam châm mạnh nằm yên, sát ngay trên tấm nhôm, rồi ngồi canh cả buổi chiều. Tấm nhôm sẽ thế nào?', 'You rest a strong magnet right above a sheet of aluminium and watch all afternoon. What does the sheet do?'),
            [
              [q('Bị hút dính', 'It is pulled tight'), q('Thử nam châm với lon nước ngọt bằng nhôm chưa?', 'Have you tried a magnet on a soft-drink can?')],
              [q('Không sao hết', 'Nothing at all'), q('Từ trường qua tấm không đổi, nên không có dòng điện nào.', 'The field through the sheet is steady, so there is no current.'), true],
              [q('Nóng đỏ lên', 'It glows red'), q('Nóng lên thì lấy năng lượng ở đâu ra?', 'Where would the energy come from?')],
              [q('Nó ngồi canh ngược lại con, tới chiều tối thì hai bên bắt tay làm hoà rồi đi ăn chè', 'It watches you right back, and at dusk you shake hands and go off for a sweet soup together'), q('Tấm nhôm có tay để bắt không?', 'Has the sheet got a hand to shake?')]
            ],
            q('Phải có chuyển động thì mới có chuyện xảy ra.', 'Something has to move before anything happens.'),
            { svg: figC1, alt: q('Nam châm ở ngay trên tấm nhôm.', 'A magnet just above an aluminium sheet.') }) },
          { type: 'chain', title: q('Nhanh thì ghì, chậm thì buông', 'Grips when fast, lets go when slow'), items: [
              { svg: figFast, alt: q('Mũi tên dài và mũi tên ngắn.', 'A long arrow and a short one.'), text: q('Ở tốc độ vừa phải, xe **càng nhanh**, dòng điện càng lớn, **lực hãm càng mạnh**.', 'At moderate speeds, the **faster** the train, the larger the current and the **stronger the braking**.') },
              { svg: figWarm, alt: q('Lá kim loại ấm lên.', 'A fin warming up.'), text: q('Dòng điện làm lá kim loại **ấm lên**. **Động năng** của xe đi vào đó.', 'The current **warms** the fin. That is where the train’s **kinetic energy** goes.') },
              { svg: figStill, alt: q('Lá nhôm giữa nam châm, số 0.', 'A fin between magnets and a zero.'), text: q('Tốc độ bằng 0 thì từ trường **thôi thay đổi**: không dòng điện, **không lực**.', 'At zero speed the field **stops changing**: no current and **no force**.') }
          ] },
          { type: 'check', question: mc('p12eb-c2', 'explain',
            q('Ở bến, sau đoạn nam châm dài, thợ vẫn lắp thêm một bộ phanh kẹp thường. Vì sao?', 'At the station, after the long run of magnets, engineers still fit an ordinary clamp brake. Why?'),
            [
              [q('Cho đẹp mắt', 'To look nice'), q('Khách có nhìn thấy gầm xe không?', 'Do riders see under the train?')],
              [q('Nam châm hết pin', 'The magnets go flat'), q('Nam châm vĩnh cửu có pin không?', 'Does a permanent magnet have a battery?')],
              [q('Xe gần dừng thì lực hãm mất dần', 'Near a standstill the pull fades away'), q('Phải có thứ khác giữ xe đứng hẳn lại.', 'Something else must hold the train still.'), true],
              [q('Bộ phanh kẹp là cháu của ông chủ khu vui chơi nên được nhận vào làm dù chẳng có việc gì', 'The clamp brake is the park owner’s nephew, so it was given a job although there is nothing to do'), q('Phanh có đi xin việc không?', 'Do brakes apply for jobs?')]
            ],
            q('Hai loại phanh chia việc: một loại làm chậm, một loại giữ yên.', 'The two brakes share the job: one slows, the other holds.'),
            { svg: figC2, alt: q('Lá kim loại nằm giữa hai má kẹp.', 'A metal fin between two clamp pads.') }) },
          { type: 'chain', title: q('Vì sao người ta thích nó?', 'Why do people like it?'), items: [
              { svg: figSafe, alt: q('Phích cắm gạch chéo, nam châm, dấu đúng.', 'A crossed-out plug, a magnet and a tick.'), text: q('Nam châm vĩnh cửu **không cần điện**. Không có má phanh nên **không mòn**.', 'Permanent magnets **need no power**. With no pads there is **no wear**.') },
              { svg: figUse, alt: q('Đĩa kim loại quay cạnh nam châm.', 'A metal disc spinning by a magnet.'), text: q('**Xe đạp tập** cũng dùng cách này: kéo nam châm **lại gần** đĩa quay thì đạp nặng hơn.', '**Exercise bikes** use it too: move the magnet **closer** to the disc and pedalling gets harder.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Lực tỉ lệ với tốc độ chỉ đúng khi xe chạy chậm. Chạy rất nhanh thì lực đạt đỉnh rồi giảm.', 'Force is proportional to speed at low speeds. At very high speed it peaks, then falls.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: cái gì đang chuyển động, từ trường qua kim loại có đổi không, dòng điện chạy ở đâu?', 'Ask: what is moving, is the field through the metal changing, and where does the current run?') },
        keyPoints: [
          { svg: figPass, alt: q('Kim loại chạy qua từ trường.', 'Metal moves through a field.'), text: q('Từ trường qua nó thay đổi.', 'The field through it changes.') },
          { svg: figSwirl, alt: q('Trong lá có dòng điện xoáy.', 'Eddy currents swirl in the fin.'), text: q('Chúng làm lá ấm lên.', 'They warm the fin.') },
          { svg: figLenz, alt: q('Lực từ luôn chống lại chuyển động.', 'The force always resists the motion.'), text: q('Hết chuyển động là hết lực.', 'No motion, no force.') }
        ],
        links: [
          { lesson: 'p12-induction', note: q('Con đã biết từ thông biến thiên thì sinh dòng điện cảm ứng. Ở đây mạch điện chính là tấm kim loại.', 'You know that a changing flux induces a current. Here the circuit is the metal plate itself.') }
        ]
      },
      practice: {
        questions: [
          mc('p12eb-p1', 'find-error',
            q('Bạn nói: “Phanh từ làm năng lượng của xe biến mất.” Nhầm ở đâu?', 'A friend says, “The magnetic brake makes the train’s energy vanish.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Năng lượng có tự mất được không?', 'Can energy just vanish?')],
              [q('Phải nói là năng lượng chui vào nam châm', 'It should say the magnet stores it'), q('Nam châm có mạnh lên sau mỗi chuyến không?', 'Does the magnet grow stronger each ride?')],
              [q('Phải nói là xe nặng thêm', 'It should say the train gets heavier'), q('Cân xe trước và sau thì sao?', 'What would a scale say before and after?')],
              [q('Năng lượng còn nguyên, chỉ đổi dạng: lá kim loại ấm lên rồi toả ra không khí', 'The energy is all still there in another form: the fin warms and passes it to the air'), q('Động năng đi qua dòng điện rồi thành nhiệt.', 'Motion turns into current, then into heat.'), true]
            ],
            q('Vì vậy lá kim loại phải đủ dày và thoáng để kịp nguội giữa hai chuyến.', 'So the fin must be thick and airy enough to cool between rides.'),
            { svg: figP1, alt: q('Toa tàu lượn.', 'A coaster car.') }),
          mc('p12eb-p2', 'what-if',
            q('Giả sử thợ cắt lá nhôm thành nhiều rãnh sâu như cái lược. Phanh sẽ ra sao?', 'Suppose a worker cuts deep slots in the aluminium fin, like a comb. What happens to the brake?'),
            [
              [q('Mạnh hơn hẳn', 'Much stronger'), q('Rãnh hở có dẫn điện không?', 'Does an open slot conduct?')],
              [q('Xe chạy lùi', 'The train runs backwards'), q('Lực này đẩy xe đi hay chỉ cản lại?', 'Does this force drive or just resist?')],
              [q('Yếu đi nhiều', 'Much weaker'), q('Rãnh cắt đứt lối đi, dòng điện khó chạy thành vòng lớn.', 'The slots cut the path, so large loops cannot form.'), true],
              [q('Khu vui chơi phải mua thêm một cái đầu tóc khổng lồ để cho cái lược đó có việc mà làm', 'The park must buy a gigantic head of hair just so that the comb has something useful to do all day'), q('Lược này có dùng chải đầu không?', 'Is this comb for hair?')]
            ],
            q('Lõi máy biến áp ghép từ nhiều lá mỏng cũng để cắt bớt dòng xoáy.', 'Transformer cores are built of thin sheets to cut such currents too.'),
            { svg: figP2, alt: q('Lá nhôm có nhiều rãnh.', 'A fin with many slots.') }),
          mc('p12eb-p3', 'explain',
            q('Trời mưa, phanh kẹp bằng má cao su dễ trượt, còn phanh từ hầu như không đổi. Vì sao?', 'In the rain, rubber clamp brakes slip more, while the magnetic brake hardly changes. Why?'),
            [
              [q('Nam châm không thấm nước', 'Magnets are waterproof'), q('Cái gì làm má cao su trượt?', 'What makes the rubber slip?')],
              [q('Nó không dựa vào ma sát, vì hai bên không chạm nhau', 'It does not rely on friction, as the two sides never touch'), q('Nước chen vào khe hở cũng không cản được từ trường.', 'Water in the gap does not block the field.'), true],
              [q('Nước mưa mang điện', 'Rain carries a charge'), q('Phanh có cần nước mưa để chạy không?', 'Does the brake need rain to work?')],
              [q('Trời mưa xe nhẹ hơn', 'Trains are lighter in rain'), q('Mưa có làm xe nhẹ đi không?', 'Does rain take weight off?')]
            ],
            q('Không chạm cũng có nghĩa là không mòn, không rít.', 'No contact also means no wear and no screech.'),
            { svg: figP3, alt: q('Lá kim loại giữa nam châm, trời mưa.', 'A fin between magnets in the rain.') }),
          {
            id: 'p12eb-p4', type: 'numeric', kind: 'compute',
            prompt: q('Đoàn tàu 4 000 kg chạy 20 m/s, qua phanh từ thì còn 5 m/s. Bao nhiêu kilôjun động năng đã thành nhiệt?', 'A 4 000 kg train at 20 m/s slows to 5 m/s in the magnetic brake. How many kilojoules of kinetic energy became heat?'),
            figure: { svg: figP4, alt: q('Toa tàu trên đường ray.', 'A car on the rails.') },
            answer: 750, tolerance: 0, unit: q('kJ', 'kJ'),
            commonErrors: [
              { value: 800, feedback: q('Xe đã dừng hẳn chưa?', 'Has the train stopped completely?') },
              { value: 450, feedback: q('Con lấy hiệu hai tốc độ rồi mới bình phương. Thử tính từng động năng.', 'You squared the difference. Work out each kinetic energy first.') }
            ],
            wrongFeedback: q('Tính động năng lúc vào và lúc ra.', 'Find the kinetic energy going in and coming out.'),
            hint: q('Động năng bằng nửa khối lượng nhân bình phương tốc độ. Lấy lúc vào trừ lúc ra, rồi đổi sang kilôjun.', 'Kinetic energy is half the mass times speed squared. Subtract out from in, then change to kilojoules.'),
            explain: q('Phần lớn năng lượng mất đi ở lúc xe còn nhanh.', 'Most of the energy goes while the train is still fast.')
          },
          {
            id: 'p12eb-p5', type: 'order', kind: 'predict',
            prompt: q('Từ lúc xe lao tới đến lúc bị hãm, chuyện gì xảy ra? Xếp thứ tự.', 'From the train rushing in to the braking, what happens? Put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Lá nhôm lao vào khe nam châm', 'The fin rushes into the magnet gap') },
              { text: q('Từ trường qua lá thay đổi', 'The field through the fin changes') },
              { text: q('Dòng điện xoáy chạy trong lá', 'Swirling currents run in the fin') },
              { text: q('Lực từ kéo ngược hướng chạy', 'A magnetic force pulls backwards') }
            ],
            wrongFeedback: q('Muốn có dòng điện thì cái gì phải đổi trước?', 'What must change before a current appears?'),
            hint: q('Chuyển động, từ trường đổi, dòng điện, rồi lực.', 'Motion, changing field, current, then force.'),
            explain: q('Mọi việc xảy ra gần như cùng lúc, nhưng cái trước là nguyên nhân của cái sau.', 'It all happens almost at once, but each step causes the next.')
          },
          mc('p12eb-p6', 'compute',
            q('Khi xe chạy chậm, lực hãm gần như tỉ lệ với tốc độ. Ở 8 m/s lực là 2 400 N. Ở 3 m/s lực khoảng bao nhiêu?', 'At low speed the braking force is roughly proportional to speed. At 8 m/s it is 2 400 N. About how much is it at 3 m/s?'),
            [
              [q('900 N', '900 N'), q('Chậm lại bao nhiêu lần thì lực nhỏ đi bấy nhiêu lần.', 'The force shrinks by the same factor as the speed.'), true],
              [q('800 N', '800 N'), q('Con mới chia cho một tốc độ thôi.', 'You divided by one of the speeds alone.')],
              [q('300 N', '300 N'), q('Đó là lực ứng với mỗi 1 m/s.', 'That is the force for each 1 m/s.')],
              [q('6 400 N', '6 400 N'), q('Xe chậm hơn thì lực lớn lên hay nhỏ đi?', 'Does a slower train feel more or less?')]
            ],
            q('Vì vậy xe chậm lại rất êm, không bị giật ở cuối.', 'That is why the slowing is smooth, with no jerk at the end.'),
            { svg: figP6, alt: q('Đường thẳng đi lên từ gốc.', 'A line rising from the origin.') })
        ]
      },
      apply: {
        intro: q('Phút cuối trên tàu lượn, hũ mật ong, và người bạn sợ phanh không chạm.', 'The last minute of a ride, a jar of honey and a friend who fears a touchless brake.'),
        questions: [
          mc('p12eb-a1', 'real-world',
            q('Xe đã vào bến, đang trôi rất chậm. Em Nam thấy chậm quá nên muốn đẩy thanh chắn, nhảy xuống trước. Nam làm gì?', 'The train is creeping into the station. Nam’s little brother is bored and wants to push up the bar and jump off early. What should Nam do?'),
            [
              [q('Giữ em ngồi yên tới khi xe dừng hẳn và nhân viên báo xuống', 'Keep him seated until it has stopped and the staff say so'), q('Bộ phanh cuối có thể kẹp giật nhẹ, chân dễ kẹt vào khe.', 'The last brake may jolt, and feet can catch in the gap.'), true],
              [q('Cho em nhảy, vì xe chậm rồi', 'Let him jump, since it is slow'), q('Xe nặng mấy tấn, chậm thì có hết nguy hiểm không?', 'It weighs tonnes. Is slow the same as safe?')],
              [q('Cùng em nhảy cho vui', 'Jump off together for fun'), q('Hai người ngã thì có đỡ đau hơn không?', 'Does it hurt less if two fall?')],
              [q('Nhờ em xuống trước, trải thảm đỏ, bắc loa giới thiệu từng người rồi mời cả đoàn tàu ra chụp hình lưu niệm', 'Send him ahead to roll out a red carpet, announce each rider on a loudspeaker and invite the train to pose for photos'), q('Ai sẽ đỡ em nếu em trượt chân?', 'Who will catch him if he slips?')]
            ],
            q('Ai làm rơi đồ thì báo nhân viên, đừng với tay ra ngoài.', 'If you drop something, tell the staff; do not reach out.'),
            { svg: figA1, alt: q('Người ngồi trong xe có thanh chắn.', 'A rider behind a bar.') }),
          mc('p12eb-a2', 'connect',
            q('Con khuấy muỗng trong hũ mật ong. Khuấy nhanh thì nặng tay, khuấy chậm thì nhẹ, dừng tay thì không thấy cản nữa. Giống điều gì trong bài?', 'You stir a jar of honey. Stir fast and it is heavy going, stir slowly and it is easy, stop and there is no resistance. What in the lesson is this like?'),
            [
              [q('Nam châm hút sắt', 'A magnet pulling iron'), q('Mật ong có hút cái muỗng không?', 'Does honey attract the spoon?')],
              [q('Lá nhôm ấm lên', 'The fin warming up'), q('Câu này hỏi về nhiệt hay về lực?', 'Is this about heat or force?')],
              [q('Mất điện mà vẫn chạy', 'Working in a power cut'), q('Hũ mật có cắm điện không?', 'Is the jar plugged in?')],
              [q('Sức cản sinh ra từ chuyển động, nhanh thì nhiều, đứng yên là hết', 'Resistance born of motion: plenty when fast, none at rest'), q('Cả hai đều không giữ được vật đứng yên trên dốc.', 'Neither can hold a thing still on a slope.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: mật ong phải chạm vào muỗng, còn nam châm thì không chạm vào lá nhôm.', 'The picture breaks at one point: honey must touch the spoon, while the magnet never touches the fin.'),
            { svg: figA2, alt: q('Hũ mật ong và cái muỗng.', 'A honey jar and a spoon.') }),
          {
            id: 'p12eb-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con nói: “Phanh gì mà không chạm vào xe? Tao không đi tàu lượn đâu, nó tuột là chết.” Con nói gì?', 'Your friend says, “A brake that does not touch the train? I am not riding that. If it slips, we are done for.” What do you say?'),
            figure: { svg: figA3, alt: q('Đường ray tàu lượn.', 'A coaster track.') },
            points: [
              q('Không chạm mà vẫn có lực: xe chạy qua là lá nhôm sinh dòng điện cản lại.', 'There is a force without touch: a moving fin makes currents that resist.'),
              q('Nó không cần điện lưới hay người bấm nút, nên khó quên hay hỏng.', 'It needs no mains power or button, so little can fail or be forgotten.'),
              q('Sợ thì không đi cũng được, không ai nên ép.', 'If you are scared, you may skip it; nobody should push you.')
            ],
            model: q('Con nói: “Tao hồi đầu cũng tưởng vậy. Mà cái phanh này hay ở chỗ xe càng lao nhanh thì nó càng ghì mạnh, cúp điện vẫn ghì. Cuối bến còn thêm phanh kẹp nữa. Nhưng mà sợ thì khỏi đi, có sao đâu. Ra đứng coi cái khe nam châm với tao, rồi mình ăn kem.”', 'I say, “I thought so too at first. The clever bit is that the faster the train comes, the harder this brake holds, even in a power cut. There is a clamp brake at the station as well. But if you are scared, skip it, no big deal. Come and look at the magnet gap with me, then we get ice cream.”'),
            explain: q('Khu vui chơi còn phải kiểm tra xe trước khi mở cửa mỗi ngày.', 'Parks should also check their rides before opening each day.')
          }
        ],
        mission: q('Dựng đứng nguyên một cuộn giấy bạc mới. Thả một nam châm nhỏ mà mạnh, rồi một viên bi cùng cỡ, qua lõi cuộn. Cái nào ra trước? Cất nam châm xa tầm tay em nhỏ.', 'Stand a full, new roll of kitchen foil upright. Drop a small but strong magnet, then a bead of the same size, through its core. Which comes out sooner? Keep magnets away from small children.')
      },
      review: {
        cards: [
          { id: 'p12eb-r1', front: q('Nam châm có hút nhôm không?', 'Do magnets attract aluminium?'), back: q('Hầu như không.', 'Hardly at all.') },
          { id: 'p12eb-r2', front: q('Dòng điện xoáy sinh ra khi nào?', 'When do eddy currents arise?'), back: q('Khi từ trường qua kim loại thay đổi.', 'When the field through the metal changes.') },
          { id: 'p12eb-r3', front: q('Lực hãm hướng về đâu?', 'Which way does the braking force point?'), back: q('Ngược hướng chuyển động.', 'Against the motion.') },
          { id: 'p12eb-r4', front: q('Động năng của xe thành gì?', 'What becomes of the kinetic energy?'), back: q('Thành nhiệt trong lá kim loại.', 'Heat in the metal fin.') },
          { id: 'p12eb-r5', front: q('Vì sao phanh từ không giữ được xe đứng yên?', 'Why can it not hold a train still?'), back: q('Đứng yên thì không có dòng điện.', 'At rest there is no current.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
