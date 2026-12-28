/* Lesson: p11-windchime — Chuông gió: ống uốn cong, nút, tần số theo bình phương chiều dài, tắt dần (Vật lí 11, sóng và dao động, mở rộng). */
/* Kiến thức chuẩn của chương trình Vật lí 11; mọi số liệu, tên người, tình huống là giả sử, tự đặt. Không chép câu chữ hay bài tập của sách.
 * Không dùng câu sinh theo tham số (hình phải vẽ theo từng tình huống). Không dùng PhET. Hình vẽ từ số liệu, test đo lại từ SVG.
 * Video: tên và link lấy từ YouTube ngày 2026-12-27, chưa ai xem hết. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, M = KL.widgets['p11-windchime/chime-lab'].model, D = M.draw;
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
  function tube(x, y, h) { return rect(x - 7, y, 14, h, GY, 3); }
  var figHook = q2(path('M58,18 H150', INK, 6) + [74, 104, 134].map(function (x, i) { return path('M' + x + ',18 V32', INK, 3) + tube(x, 32, 72 - i * 16); }).join(''));
  var BEND = 'M56,46 Q104,94 152,46';
  var BENDUP = 'M56,78 Q104,30 152,78';

  /* learning part 1 */
  var figBend = mid(path(BEND, BL, 6) + '<path d="' + BENDUP + '" fill="none" stroke="' + OR + '" stroke-width="6"/>');
  var figFree = mid(path(BEND, BL, 6) + path(BENDUP, OR, 6) + path('M104,88 V104 M97,97 L104,105 L111,97 M104,36 V20 M97,27 L104,19 L111,27', RD, 4));
  var figNode = mid(path('M56,62 H152', GY, 12) + ball(77, 62, 7, RD) + ball(131, 62, 7, RD));

  /* learning part 2 */
  var figAir = mid(tube(76, 24, 78) + path('M94,44 Q104,62 94,80 M110,36 Q124,62 110,88 M126,28 Q144,62 126,96', BL, 4));
  var figLen = mid(tube(74, 18, 88) + tube(104, 18, 60) + tube(134, 18, 38));
  var figSquare = mid(rect(56, 34, 88, 12, GY, 3) + rect(56, 78, 44, 12, OR, 3) + path('M100,28 V52', RD, 4));

  /* learning part 3 */
  var figString = mid(tube(104, 20, 84) + ball(104, 40, 5, RD) + path('M60,18 L100,38 M148,18 L108,38', INK, 3));
  var figBamboo = mid(tube(80, 24, 78) + rect(120, 24, 18, 78, '#ca8a04', 3) + path('M120,50 H138 M120,76 H138', INK, 3));

  /* questions */
  var figC1 = q2(rect(58, 52, 92, 12, GY, 2) + rect(70, 66, 14, 22, YL, 2) + rect(124, 66, 14, 22, YL, 2) + [64, 76, 88, 100, 112, 124, 136, 146].map(function (x) { return ball(x, 44, 2, OR); }).join(''));
  var figC2 = q2(tube(76, 20, 84) + ball(120, 62, 13, '#ca8a04') + path('M120,18 V48', INK, 3));
  var figP1 = q2(rect(58, 40, 88, 12, GY, 3) + rect(58, 78, 44, 12, GY, 3));
  var figP2 = q2(ball(104, 62, 40, SB) + tube(104, 38, 50));
  var figP3 = q2(tube(92, 18, 90) + ball(124, 62, 14, SK) + path('M100,62 H110', SK, 9));
  var figP4 = q2(rect(58, 40, 90, 12, GY, 3) + rect(58, 78, 60, 12, GY, 3));
  var figP5 = ABC;
  var figP6 = q2(rect(72, 18, 14, 90, GY, 3) + path('M108,18 V108 M100,18 H116 M100,108 H116', INK, 4));
  var figA1 = q2('<path d="M62,60 L104,26 L146,60 V104 H62 Z" fill="' + YL + '" stroke="' + INK + '" stroke-width="4"/>' + rect(92, 72, 24, 32, BL, 1) + ball(140, 24, 9, WH));
  var figA2 = q2('<path d="M64,48 H144 Q140,92 104,92 Q68,92 64,48 Z" fill="' + WH + '" stroke="' + INK + '" stroke-width="4"/>' + path('M126,16 L148,38', '#92400e', 6));
  var figA3 = q2(ball(82, 38, 16, YL) + path('M114,18 H152', INK, 5) + tube(124, 26, 56) + tube(144, 26, 40));
  var figSummary = figNode;
  function mc(id, kind, prompt, options, explain, figure) {   // options: [text, feedback, true for the right one]
    var o = { id: id, type: 'mcq', kind: kind, prompt: prompt, options: options.map(function (x) { var r = { text: x[0], feedback: x[1] }; if (x[2]) r.correct = true; return r; }), explain: explain };
    if (figure) o.figure = figure;
    return o;
  }

  KL.registerLesson({
    id: 'p11-windchime',
    version: 1,
    minutes: 45,
    summary: q('Ống chuông gió uốn qua uốn lại. Có hai chỗ gần như đứng yên, gọi là nút. Treo ở nút thì ngân lâu. Ống càng ngắn tiếng càng cao.', 'A chime tube bends to and fro. Two spots, the nodes, hardly move. Hang it there and it rings long. Shorter tubes sound higher.'),
    terms: [q('nút', 'node'), q('tần số', 'frequency'), q('độ cứng', 'stiffness'), q('tắt dần', 'damping')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tuổi Trẻ Media', verified: '2026-12-27', title: q('Khởi nghiệp với chuông gió nhạc thiền', 'Making chimes for a living (Vietnamese)'), url: 'https://www.youtube.com/watch?v=VMbVES5h6Lg' },
      { kind: 'video', lang: 'en', source: 'Dr. Know', verified: '2026-12-27', title: q('Sao mỗi ống một nốt (tiếng Anh)', 'Why do wind chimes make different notes?'), url: 'https://www.youtube.com/watch?v=_5POJk3OMEY' }
    ],
    steps: {
      hook: {
        scenario: q('Nam gỡ chuông gió xuống lau. Lỗ treo không ở đầu ống mà lại thụt xuống một khúc. Nhìn hơi kì, Nam bèn buộc lại dây ngay sát đầu cho đẹp. Treo lên, gió thổi: “Cạch. Cạch.” Tiếng “ngân nga” hôm qua biến đâu mất.', 'Nam takes the wind chime down to clean it. The hanging hole is not at the end of the tube but some way down. It looks odd, so Nam ties the string right at the end to make it neat. Up it goes, and the wind blows. “Clack. Clack.” Yesterday’s lovely long ring has gone.'),
        prompt: q('Sao dời chỗ treo mà mất tiếng ngân?', 'Why did moving the string kill the ring?'),
        figure: { svg: figHook, alt: q('Chuông gió có ba ống dài ngắn.', 'A chime with three tubes of different lengths.') },
        options: [
          { text: q('Treo sát đầu thì ống nặng thêm', 'Hung by the end, it weighs more') },
          { text: q('Dây buộc chặn mất gió', 'The string blocks the wind') },
          { text: q('Trên ống có chỗ rung, chỗ đứng yên', 'Some spots shake and some stay still') }
        ],
        answer: 2,
        reveal: q('Trên ống có chỗ rung, chỗ đứng yên. Đầu ống rung rất mạnh. Buộc dây ở đó thì dây cọ vào ống và lấy hết năng lượng. Cái lỗ cũ nằm đúng chỗ gần như đứng yên, nên dây không cản gì.', 'Some spots shake and some stay still. The end of a tube shakes hard. A string tied there rubs and steals the energy. The old hole sits at a spot that hardly moves, so the string does not get in the way.')
      },
      explore: {
        intro: q('Con đoán trước, kết quả hiện sau. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first, then see the result. Only the first guess of each case counts.'),
        widget: 'p11-windchime/chime-lab',
        tasks: [
          { id: 'p11wc-t1', auto: true, text: q('Mở Tiếng cao hay thấp. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Higher or lower. Get 4 cases right on the first guess.') },
          { id: 'p11wc-t2', auto: true, text: q('Mở Treo cho an toàn. Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hanging it safely. Get 4 cases right on the first guess.') },
          { id: 'p11wc-t3', auto: false, text: q('Gõ nhẹ ba cái muỗng dài ngắn khác nhau, cầm lỏng tay. Cái nào kêu cao nhất? Rồi đánh dấu.', 'Gently tap three spoons of different lengths, held loosely. Which sounds highest? Then tick.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Ống uốn cong', 'A bending tube'), items: [
              { svg: figBend, alt: q('Hai đường cong úp và ngửa cắt nhau.', 'Two curves, one up and one down, crossing.'), text: q('Bị gõ, ống **uốn cong** rồi bật lại, **hàng trăm lần mỗi giây**. Mắt thường không thấy được.', 'When struck, the tube **bends** and springs back **hundreds of times a second**, too fast and small to see.') },
              { svg: figFree, alt: q('Mũi tên đỏ ở giữa hai đường cong.', 'Red arrows at the middle of the curves.'), text: q('**Giữa ống** và **hai đầu** xê dịch nhiều nhất, vì không có gì giữ chúng.', 'The **middle** and **both ends** move most, as nothing holds them.') },
              { svg: figNode, alt: q('Thanh ống có hai chấm đỏ gần hai đầu.', 'A tube with two red dots near its ends.'), text: q('Có hai chỗ **gần như đứng yên**, cách mỗi đầu chừng **22%** chiều dài. Đó là **nút**.', 'Two spots **hardly move**, about **22%** of the length from each end. These are **nodes**.') }
          ] },
          { type: 'check', question: mc('p11wc-c1', 'predict',
            q('Một thanh kim loại nằm trên hai miếng xốp. Con rắc cát mịn đều khắp, rồi gõ nhẹ vào giữa nhiều lần. Cát sẽ thế nào?', 'A metal bar rests on two bits of foam. You sprinkle fine sand all along it, then tap the middle again and again. What does the sand do?'),
            [
              [q('Nằm yên', 'It stays put'), q('Chỗ nào của thanh đang nảy lên nảy xuống?', 'Which parts of the bar jump up and down?')],
              [q('Dồn thành hai vệt', 'It gathers in two lines'), q('Cát bị hất khỏi chỗ rung và dừng ở nơi yên.', 'Sand is thrown off the moving parts and rests where it is calm.'), true],
              [q('Bay hết lên trần', 'It hits the ceiling'), q('Gõ nhẹ thì cát nảy cao cỡ nào?', 'How high can a light tap throw sand?')],
              [q('Tụ lại xây một lâu đài nhỏ, có cả cửa sổ, rồi treo bảng cho kiến thuê theo giờ', 'It piles into a small castle with windows and puts up a sign renting rooms to ants by the hour'), q('Cát có biết xây nhà không?', 'Can sand build houses?')]
            ],
            q('Thợ làm đàn gõ dùng cách này để tìm chỗ khoan lỗ.', 'Makers of xylophones use this to find where to drill.'),
            { svg: figC1, alt: q('Thanh kim loại có cát, nằm trên hai miếng xốp.', 'A sandy metal bar on two bits of foam.') }) },
          { type: 'chain', title: q('Tiếng cao, tiếng thấp', 'High notes, low notes'), items: [
              { svg: figAir, alt: q('Sóng lan ra từ vỏ ống.', 'Waves spreading from a tube wall.'), text: q('**Vỏ ống** rung và **đẩy không khí** xung quanh. Sóng âm lan tới tai mình.', 'The **tube wall** shakes and **pushes the air** around it. Sound waves reach your ear.') },
              { svg: figLen, alt: q('Ba ống dài, vừa, ngắn.', 'Three tubes: long, medium and short.'), text: q('Ống **ngắn** khó uốn nên bật lại nhanh: **tần số cao**. Ống **dài** thì ngược lại.', 'A **short** tube is hard to bend and springs back fast: **high frequency**. A **long** one is the opposite.') },
              { svg: figSquare, alt: q('Thanh dài và thanh bằng nửa.', 'A long bar and one half its length.'), text: q('Tần số tỉ lệ nghịch với **bình phương chiều dài**. Ngắn còn **một nửa** thì tần số **gấp bốn**.', 'Frequency goes as one over the **square of the length**. **Half** as long means **four times** the frequency.') }
          ] },
          { type: 'check', question: mc('p11wc-c2', 'explain',
            q('Quả gõ luôn được treo ngang tầm giữa ống, không ngang chỗ có lỗ treo. Vì sao?', 'The striker always hangs level with the middle of the tubes, not level with the hanging holes. Why?'),
            [
              [q('Cho cân đối, dễ nhìn', 'For looks'), q('Đẹp thì có làm ống kêu to hơn không?', 'Do looks make it louder?')],
              [q('Gió chỉ thổi ở giữa', 'Wind blows just there'), q('Gió có chừa hai đầu ống ra không?', 'Does the wind skip the ends?')],
              [q('Gõ vào nút thì khó kêu', 'Hitting a node barely rings it'), q('Đẩy vào chỗ không muốn động thì ống chẳng rung bao nhiêu.', 'Push where it hardly moves and the tube barely shakes.'), true],
              [q('Vì quả gõ sợ độ cao nên xin được đứng ở giữa, vừa ngắm cảnh vừa đỡ chóng mặt mỗi khi có gió', 'The striker is afraid of heights and asked for the middle, with a nice view and less dizziness on windy days'), q('Quả gõ có biết sợ không?', 'Can a striker be scared?')]
            ],
            q('Giữa ống là nơi rung mạnh nhất, gõ vào đó hiệu quả nhất.', 'The middle moves most, so a hit there works best.'),
            { svg: figC2, alt: q('Ống kim loại và quả gõ bằng gỗ.', 'A metal tube and a wooden striker.') }) },
          { type: 'chain', title: q('Ngân lâu hay tắt mau', 'Ring on or die fast'), items: [
              { svg: figString, alt: q('Dây buộc vào chấm đỏ trên ống.', 'Strings tied at a red dot on a tube.'), text: q('Dây treo **đúng nút** thì gần như không cọ xát. Năng lượng mất chậm, tiếng **ngân lâu**.', 'A string **at a node** hardly rubs. Energy leaks away slowly, so the note **rings long**.') },
              { svg: figBamboo, alt: q('Ống kim loại và ống tre.', 'A metal tube and a bamboo one.'), text: q('**Tre** hao năng lượng bên trong nhiều hơn **kim loại**, nên kêu “lốc cốc” rồi tắt.', '**Bamboo** wastes more energy inside than **metal**, so it goes “tock” and stops.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Ống thật còn rung nhiều kiểu cùng lúc. Hai nút ở 22% là của kiểu rung thấp nhất.', 'A real tube shakes in several ways at once. The nodes at 22% belong to the lowest one.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Hỏi: chỗ nào đang rung mạnh, chỗ nào đứng yên, và mình đang chạm vào đâu?', 'Ask: which spots move a lot, which stay still, and where are we touching?') },
        keyPoints: [
          { svg: figNode, alt: q('Nút là chỗ gần như không rung.', 'A node hardly moves.'), text: q('Mỗi ống có hai nút như vậy.', 'Each tube has two like this.') },
          { svg: figString, alt: q('Treo ở nút thì ngân lâu.', 'Hang at a node for a long ring.'), text: q('Dây không lấy mất năng lượng.', 'The string steals no energy.') },
          { svg: figLen, alt: q('Ống ngắn kêu cao hơn ống dài.', 'Shorter tubes sound higher.'), text: q('Theo bình phương chiều dài.', 'It follows the length squared.') }
        ],
        links: [
          { lesson: 'p11-standing', note: q('Con đã biết sóng dừng trên dây có nút và bụng. Ống cũng có nút, nhưng hai đầu tự do nên đầu ống rung mạnh chứ không đứng yên.', 'You know standing waves on strings have nodes. Tubes have them too, but with free ends the tips move a lot and do not stay still.') }
        ]
      },
      practice: {
        questions: [
          mc('p11wc-p1', 'find-error',
            q('Bạn nói: “Cắt ống còn một nửa thì tần số gấp đôi, y như bấm dây đàn.” Nhầm ở đâu?', 'A friend says, “Cut the tube in half and the frequency doubles, just like pressing a guitar string.” Where is the slip?'),
            [
              [q('Không nhầm', 'There is no slip'), q('Dây đàn bị kéo căng. Còn cái ống thì sao?', 'A string is pulled tight. Is the tube?')],
              [q('Phải nói là không đổi', 'It should say no change'), q('Ống ngắn với ống dài kêu có giống nhau không?', 'Do short and long tubes sound alike?')],
              [q('Phải nói là giảm một nửa', 'It should say it halves'), q('Ống ngắn kêu cao hay thấp hơn?', 'Is a short tube higher or lower?')],
              [q('Ống bật lại nhờ độ cứng của nó chứ không nhờ lực căng, nên tần số tăng nhiều hơn thế', 'A tube springs back through stiffness, not tension, so its frequency rises by much more than that'), q('Ngắn đi một nửa thì phải nhân bốn.', 'At half the length you multiply by four.'), true]
            ],
            q('Cùng là vật rung, nhưng thứ kéo nó về quyết định quy luật.', 'Both vibrate, but what pulls them back sets the rule.'),
            { svg: figP1, alt: q('Một ống dài và một ống bằng nửa.', 'A long tube and one half as long.') }),
          mc('p11wc-p2', 'what-if',
            q('Giả sử treo chuông gió trong phòng kín đã hút hết không khí, rồi lắc cho quả gõ đập vào ống. Con đứng ngoài sẽ thấy gì?', 'Suppose a chime hangs in a sealed room with all the air pumped out. You shake it so the striker hits. What do you notice from outside?'),
            [
              [q('Tiếng to hơn hẳn', 'It is much louder'), q('Tiếng đi từ ống tới tai nhờ cái gì?', 'What carries sound from tube to ear?')],
              [q('Ống không rung được', 'The tube cannot shake'), q('Kim loại có cần không khí mới uốn được không?', 'Does metal need air to bend?')],
              [q('Ống rung, gần như im lặng', 'It shakes, almost silently'), q('Chỉ còn chút tiếng truyền qua dây treo.', 'Just a little sound leaks along the string.'), true],
              [q('Các ống nói chuyện bằng tay với nhau, thỉnh thoảng có ống làm phiên dịch cho con hiểu', 'The tubes chat in sign language, and now and then one of them kindly interprets for you'), q('Ống có tay không?', 'Do tubes have hands?')]
            ],
            q('Chính vỏ ống xô không khí xung quanh mới thành tiếng.', 'It is the tube wall shoving the air around it that makes the sound.'),
            { svg: figP2, alt: q('Ống treo trong bình kín.', 'A tube inside a sealed jar.') }),
          mc('p11wc-p3', 'explain',
            q('Đang ngân mà con nắm vào giữa ống thì tiếng tắt phụt. Nhón hai ngón tay đúng chỗ nút thì nó vẫn ngân. Vì sao?', 'While it rings, grab the middle and the sound dies. Pinch it at a node with two fingers and it rings on. Why?'),
            [
              [q('Tay nóng hơn ống', 'The hand is warmer'), q('Hai lần đều là tay của con mà?', 'Is it not your hand both times?')],
              [q('Giữa ống động mạnh nên tay lấy mất năng lượng; ở nút thì tay gần như không cản gì', 'The middle moves a lot, so the hand drains energy; at a node it hardly gets in the way'), q('Muốn lấy năng lượng thì phải có chuyển động.', 'To take energy, there must be motion.'), true],
              [q('Nút làm bằng thép', 'A node is made of steel'), q('Chỗ nút có khác chất với chỗ khác không?', 'Is a node a different material?')],
              [q('Hai ngón yếu quá', 'Two fingers are weak'), q('Nhón hai ngón vào giữa thì sao?', 'What about two fingers at the middle?')]
            ],
            q('Người chơi mộc cầm đặt thanh gỗ lên dây ở đúng hai chỗ đó.', 'Xylophone bars rest on cords at just those two places.'),
            { svg: figP3, alt: q('Bàn tay chạm vào ống.', 'A hand touching a tube.') }),
          {
            id: 'p11wc-p4', type: 'numeric', kind: 'compute',
            prompt: q('Ống dài 60 cm kêu ở tần số 440 Hz. Cắt một ống cùng loại dài 40 cm. Tần số tỉ lệ nghịch với bình phương chiều dài. Ống mới kêu bao nhiêu héc?', 'A 60 cm tube rings at 440 Hz. You cut another of the same kind, 40 cm long. Frequency is inversely proportional to the square of the length. What is its frequency in hertz?'),
            figure: { svg: figP4, alt: q('Hai ống dài ngắn.', 'A longer and a shorter tube.') },
            answer: 990, tolerance: 0, unit: q('Hz', 'Hz'),
            commonErrors: [
              { value: 660, feedback: q('Đó là khi tỉ lệ nghịch với chiều dài. Còn thiếu chữ nào?', 'That is for plain length. Which word did you miss?') },
              { value: 460, feedback: q('Con cộng phần chênh chiều dài vào tần số. Hai thứ đó cùng loại không?', 'You added the length difference to the frequency. Are they the same kind of thing?') }
            ],
            wrongFeedback: q('Chiều dài cũ gấp mấy lần chiều dài mới?', 'How many times the new length is the old one?'),
            hint: q('Lấy tỉ số hai chiều dài, bình phương lên, rồi nhân với tần số cũ.', 'Take the ratio of the lengths, square it, then multiply by the old frequency.'),
            explain: q('Chỉ ngắn đi một phần ba mà nốt đã cao hơn cả quãng tám.', 'A third shorter, and the note is already more than an octave higher.')
          },
          {
            id: 'p11wc-p5', type: 'order', kind: 'predict',
            prompt: q('Từ cơn gió tới tai con: xếp thứ tự.', 'From the breeze to your ear: put it in order.'),
            figure: { svg: figP5, alt: q('Ba thẻ A, B, C.', 'Three cards A, B, C.') },
            items: [
              { text: q('Gió đẩy miếng hứng gió', 'Wind pushes the sail') },
              { text: q('Quả gõ va vào ống', 'The striker hits a tube') },
              { text: q('Ống uốn qua uốn lại', 'The tube bends to and fro') },
              { text: q('Không khí quanh ống bị xô thành sóng âm', 'Air around the tube is shoved into sound waves') }
            ],
            wrongFeedback: q('Gió chạm vào phần nào trước?', 'Which part does the wind meet first?'),
            hint: q('Gió, va, uốn, sóng.', 'Wind, hit, bend, wave.'),
            explain: q('Gió không trực tiếp làm ống kêu. Nó chỉ lắc quả gõ.', 'The wind does not ring the tube directly. It just swings the striker.')
          },
          mc('p11wc-p6', 'compute',
            q('Muốn khoan lỗ treo cho ống dài 75 cm. Nút nằm cách mỗi đầu 22,4% chiều dài. Lỗ phải cách đầu trên bao nhiêu?', 'You want to drill a hanging hole in a 75 cm tube. The nodes lie 22.4% of the length from each end. How far from the top end should the hole be?'),
            [
              [q('16,8 cm', '16.8 cm'), q('Lấy phần trăm của chiều dài.', 'Take that percentage of the length.'), true],
              [q('37,5 cm', '37.5 cm'), q('Đó là chỗ nào trên ống? Chỗ đó rung mạnh hay yếu?', 'Which spot is that? Does it move a lot or a little?')],
              [q('1,68 cm', '1.68 cm'), q('Kiểm lại dấu phẩy.', 'Check the decimal point.')],
              [q('22,4 cm', '22.4 cm'), q('Phần trăm có phải là xentimét không?', 'Is a percentage the same as centimetres?')]
            ],
            q('Lệch một hai xentimét vẫn kêu được, chỉ ngân ngắn hơn.', 'A centimetre or two off still works; it just rings for less time.'),
            { svg: figP6, alt: q('Ống và thước đo.', 'A tube and a measuring line.') })
        ]
      },
      apply: {
        intro: q('Cô hàng xóm có em bé, cái tô sứ, và tiếng leng keng nửa đêm.', 'A neighbour with a baby, a china bowl and a tinkle at midnight.'),
        questions: [
          mc('p11wc-a1', 'real-world',
            q('Nhà Lan treo chuông gió ngoài ban công. Cô hàng xóm có em bé mới sinh, nói chuông kêu cả đêm bé không ngủ được. Lan nên làm gì?', 'Lan’s family has a chime on the balcony. A neighbour with a newborn says it rings all night and the baby cannot sleep. What should Lan do?'),
            [
              [q('Xin lỗi cô, rồi nhờ ba mẹ tháo xuống ban đêm hoặc buộc quả gõ lại', 'Say sorry, then ask her parents to take it down at night or tie up the striker'), q('Quả gõ không đung đưa thì hết tiếng.', 'If the striker cannot swing, there is no sound.'), true],
              [q('Bảo cô đóng cửa lại', 'Tell her to shut the window'), q('Ai là người gây ra tiếng ồn?', 'Who is making the noise?')],
              [q('Tự trèo ra ban công tháo', 'Climb out and take it down'), q('Ban công có an toàn cho con trèo không?', 'Is a balcony a safe place to climb?')],
              [q('Treo thêm mười cái nữa cho thành dàn nhạc giao hưởng, bán vé tháng và phong em bé làm nhạc trưởng', 'Hang ten more to form an orchestra, sell monthly tickets and appoint the baby as conductor'), q('Như vậy bé có ngủ được không?', 'Would the baby sleep then?')]
            ],
            q('Tiếng mình thấy hay, người khác có khi thấy mệt. Trẻ mới sinh cần ngủ nhiều.', 'A sound you love can wear someone else out. Newborns need lots of sleep.'),
            { svg: figA1, alt: q('Ngôi nhà ban đêm.', 'A house at night.') }),
          mc('p11wc-a2', 'connect',
            q('Gõ vào cái tô sứ đặt trên bàn thì nghe “keng” thật dài. Áp tay vào miệng tô thì chỉ còn “cộc”. Giống điều gì trong bài?', 'Tap a china bowl on a table and you hear a long “ting”. Put a hand on the rim and it is just “tock”. What in the lesson is this like?'),
            [
              [q('Ống dài kêu thấp', 'Long tubes are lower'), q('Cái tô có dài ra không?', 'Did the bowl get longer?')],
              [q('Gió lắc quả gõ', 'Wind swings the striker'), q('Có gió nào ở đây không?', 'Is there any wind here?')],
              [q('Cắt ống cho ngắn', 'Cutting a tube'), q('Cái tô có bị cắt không?', 'Was the bowl cut?')],
              [q('Chạm vào nơi đang dao động mạnh thì tiếng tắt, đỡ ở nơi ít động thì tiếng còn', 'Touch where it vibrates strongly and the sound dies; support it where it hardly moves and it lives on'), q('Miệng tô rung nhiều, đáy tô rung ít.', 'The rim moves a lot, the base very little.'), true]
            ],
            q('Ví dụ này gãy ở một điểm: miệng tô rung thành vòng, còn ống thì uốn cong theo chiều dài.', 'The picture breaks at one point: a bowl’s rim flexes as a ring, while a tube bends along its length.'),
            { svg: figA2, alt: q('Cái tô và chiếc đũa.', 'A bowl and a chopstick.') }),
          {
            id: 'p11wc-a3', type: 'open', kind: 'explain',
            prompt: q('Ngủ lại nhà ngoại, nửa đêm chuông gió kêu leng keng. Bạn con run lên: “Có ma!” Con nói gì?', 'On a sleepover at Gran’s, the chime tinkles at midnight. Your friend shivers, “A ghost!” What do you say?'),
            figure: { svg: figA3, alt: q('Mặt trăng và chuông gió.', 'The moon and a wind chime.') },
            points: [
              q('Chỉ cần gió nhẹ là quả gõ đã đung đưa.', 'A light breeze is enough to swing the striker.'),
              q('Ban đêm yên tĩnh nên nghe rõ hơn ban ngày.', 'Nights are quiet, so you hear it better than by day.'),
              q('Rủ bạn cùng ra cửa sổ nhìn, không chọc bạn.', 'Look out of the window together, and do not tease.')
            ],
            model: q('Con nói: “Gió đó. Có chút xíu gió là cái cục gỗ nó lắc rồi. Ban ngày xe cộ ồn nên mình không để ý thôi. Lại đây, tao với mày ra cửa sổ ngó thử, thấy mấy cái lá nhúc nhích là biết liền.”', 'I say, “That is the wind. The tiniest breeze rocks that lump of wood. By day the traffic hides it, that is all. Come on, we will look out of the window together. If the leaves are moving, there is your answer.”'),
            explain: q('Nếu bạn vẫn sợ thì bật đèn nhỏ, gọi người lớn. Sợ không có gì xấu.', 'If your friend is still scared, switch on a small light and call an adult. Being scared is fine.')
          }
        ],
        mission: q('Buộc sợi chỉ vào cán một cái muỗng inox, để nó treo lơ lửng rồi gõ nhẹ. Dời chỗ buộc ba lần. Chỗ nào ngân lâu nhất?', 'Tie thread to a steel spoon, let it dangle and tap it gently. Move the knot three times. Where does it ring longest?')
      },
      review: {
        cards: [
          { id: 'p11wc-r1', front: q('Nút là gì?', 'What is a node?'), back: q('Chỗ gần như không rung.', 'A spot that hardly moves.') },
          { id: 'p11wc-r2', front: q('Vì sao treo ở nút?', 'Why hang a tube at a node?'), back: q('Dây không cản nên ngân lâu.', 'The string does not get in the way, so it rings long.') },
          { id: 'p11wc-r3', front: q('Ống ngắn đi một nửa thì tần số ra sao?', 'Halve the length: what of the frequency?'), back: q('Gấp bốn lần.', 'It is four times as high.') },
          { id: 'p11wc-r4', front: q('Phần nào của ống tạo ra tiếng?', 'Which part makes the sound?'), back: q('Vỏ ống rung, đẩy không khí.', 'The wall shakes and pushes air.') },
          { id: 'p11wc-r5', front: q('Vì sao ống tre kêu ngắn?', 'Why does bamboo ring briefly?'), back: q('Nó hao năng lượng bên trong nhiều hơn.', 'It wastes more energy inside.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
