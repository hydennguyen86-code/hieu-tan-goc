/* [Opus] m1-compare · Nhiều hơn, ít hơn, bằng nhau (grade 1, Toán). docs/LOP1-LOP2.md §3.3.
 * Based on the Toán 1 programme (GDPT 2018), topic "Các số từ 0 đến 10": more / fewer / the same, comparing numbers,
 * the signs >, <, =. CHỜ ĐỐI CHIẾU SGK: lesson name, lesson number and wording ("bé hơn" or "nhỏ hơn", "tia số")
 * have not been checked against the Kết nối tri thức book yet (no Toán 1 PDF in Book Source on 06/12/2026).
 * Written for a 6-year-old who cannot read yet: every screen is read aloud, every answer is one of two pictures.
 * Answer pictures are neutral (same colours, no tick or cross in green/red): the picture never gives the answer away.
 * Counting rule used by the tests: every counted thing in a figure carries class "obj-<kind>" (obj-cup, obj-spoon...).
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#2563eb', GREY = '#475569', LINK = '#64748b';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  /** draw `inner` scaled by k around (cx, cy) (used for the big single thing on an answer picture) */
  function zoom(inner, cx, cy, k) { return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + k + ') translate(' + (-cx) + ' ' + (-cy) + ')">' + inner + '</g>'; }
  function num(x, y, n, size, fill) { return T(x, y, String(n), String(n), { size: size || 34, weight: 800, fill: fill || INK }); }
  function sign(x, y, s, size, fill) { return T(x, y, s, s, { size: size || 60, weight: 800, fill: fill || INK }); }
  function xs(n, x0, dx) { var a = []; for (var i = 0; i < n; i++) a.push(x0 + i * dx); return a; }
  /** n x-positions centred on cx, dx apart */
  function centred(n, cx, dx) { return xs(n, cx - (n - 1) * dx / 2, dx); }

  /* ---------- drawing kit (strings) ---------- */
  function cup(x, y) {
    return '<g class="obj-cup"><path d="M' + (x - 14) + ',' + (y - 16) + ' h28 l-4,32 h-20 z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + (x + 13) + ',' + (y - 9) + ' q13,2 9,14 q-2,6 -12,6" fill="none" stroke="#1d4ed8" stroke-width="3"/></g>';
  }
  function spoon(x, y) {
    return '<g class="obj-spoon"><ellipse cx="' + x + '" cy="' + (y - 14) + '" rx="9" ry="12" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>' +
      '<rect x="' + (x - 3) + '" y="' + (y - 3) + '" width="6" height="26" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/></g>';
  }
  function candy(x, y) {
    return '<g class="obj-candy"><polygon points="' + (x - 9) + ',' + y + ' ' + (x - 18) + ',' + (y - 8) + ' ' + (x - 18) + ',' + (y + 8) + '" fill="#f9a8d4" stroke="#9d174d" stroke-width="2"/>' +
      '<polygon points="' + (x + 9) + ',' + y + ' ' + (x + 18) + ',' + (y - 8) + ' ' + (x + 18) + ',' + (y + 8) + '" fill="#f9a8d4" stroke="#9d174d" stroke-width="2"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="11" ry="9" fill="#ec4899" stroke="#9d174d" stroke-width="2.5"/></g>';
  }
  function ball(x, y, r, color, kind) {
    return '<circle class="obj-ball' + (kind ? ' obj-' + kind : '') + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '" stroke="#0f172a" stroke-width="2.5"/>';
  }
  function orange(x, y) {
    return '<g class="obj-orange"><circle cx="' + x + '" cy="' + y + '" r="15" fill="#fb923c" stroke="#9a3412" stroke-width="3"/>' +
      '<ellipse cx="' + (x + 6) + '" cy="' + (y - 16) + '" rx="6" ry="3.5" fill="#22c55e"/></g>';
  }
  function elephant(x, y) {
    var s = '<g class="obj-elephant">';
    [-22, -8, 12, 24].forEach(function (d) { s += '<rect x="' + (x + d - 6) + '" y="' + (y + 10) + '" width="12" height="24" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>'; });
    s += '<ellipse cx="' + x + '" cy="' + y + '" rx="36" ry="25" fill="#94a3b8" stroke="#334155" stroke-width="3"/>';
    s += '<path d="M' + (x + 44) + ',' + (y - 6) + ' q12,18 2,36" fill="none" stroke="#334155" stroke-width="9" stroke-linecap="round"/>';
    s += '<path d="M' + (x + 44) + ',' + (y - 6) + ' q12,18 2,36" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>';
    s += '<circle cx="' + (x + 34) + '" cy="' + (y - 14) + '" r="19" fill="#94a3b8" stroke="#334155" stroke-width="3"/>';
    s += '<ellipse cx="' + (x + 24) + '" cy="' + (y - 12) + '" rx="10" ry="14" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>';
    s += '<circle cx="' + (x + 40) + '" cy="' + (y - 20) + '" r="2.8" fill="#0f172a"/>';
    return s + '</g>';
  }
  function ant(x, y) {
    var s = '<g class="obj-ant">';
    [-6, 0, 6].forEach(function (d) { s += '<path d="M' + (x + d) + ',' + y + ' l' + (d - 4) + ',9 M' + (x + d) + ',' + y + ' l' + (d - 4) + ',-9" stroke="#0f172a" stroke-width="1.8" fill="none" stroke-linecap="round"/>'; });
    s += '<circle cx="' + (x - 10) + '" cy="' + y + '" r="5" fill="#0f172a"/><circle cx="' + x + '" cy="' + y + '" r="4" fill="#0f172a"/><ellipse cx="' + (x + 11) + '" cy="' + y + '" rx="7.5" ry="6" fill="#0f172a"/>';
    s += '<path d="M' + (x - 13) + ',' + (y - 3) + ' q-4,-6 -8,-6 M' + (x - 12) + ',' + (y + 2) + ' q-5,2 -9,7" stroke="#0f172a" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
    return s + '</g>';
  }
  function kid(x, y, color) {
    return '<g class="obj-kid"><rect x="' + (x - 13) + '" y="' + (y - 10) + '" width="26" height="34" rx="11" fill="' + (color || '#fbbf24') + '" stroke="#92400e" stroke-width="2.5"/>' +
      '<circle cx="' + x + '" cy="' + (y - 24) + '" r="13" fill="#fcd9b6" stroke="#9a3412" stroke-width="2.5"/>' +
      '<path d="M' + (x - 13) + ',' + (y - 27) + ' q13,-16 26,0" fill="#1e293b"/></g>';
  }
  function chair(x, y) {
    return '<g class="obj-chair"><rect x="' + (x + 8) + '" y="' + (y - 30) + '" width="7" height="40" rx="2" fill="#b45309"/>' +
      '<rect x="' + (x - 16) + '" y="' + (y + 4) + '" width="32" height="7" rx="2" fill="#d97706" stroke="#92400e" stroke-width="2"/>' +
      '<path d="M' + (x - 13) + ',' + (y + 11) + ' v18 M' + (x + 13) + ',' + (y + 11) + ' v18" stroke="#92400e" stroke-width="4"/></g>';
  }
  /** a child sitting on a chair whose seat is at (x, y + 4) */
  function seated(x, y, color) {
    return '<g class="obj-kid"><path d="M' + (x - 10) + ',' + (y + 8) + ' h-12 v22" fill="none" stroke="#1e3a8a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="' + (x - 12) + '" y="' + (y - 22) + '" width="22" height="30" rx="9" fill="' + color + '" stroke="#92400e" stroke-width="2.5"/>' +
      '<circle cx="' + (x - 1) + '" cy="' + (y - 34) + '" r="11" fill="#fcd9b6" stroke="#9a3412" stroke-width="2.5"/><path d="M' + (x - 12) + ',' + (y - 37) + ' q11,-13 22,0" fill="#1e293b"/></g>';
  }
  function bag(x, y, w, h, n) {
    return '<g class="obj-bag"><path d="M' + (x - w / 2) + ',' + (y + h / 2) + ' L' + (x - w * 0.4) + ',' + (y - h / 2) + ' L' + (x + w * 0.4) + ',' + (y - h / 2) + ' L' + (x + w / 2) + ',' + (y + h / 2) + ' Z" fill="#fde68a" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M' + (x - w * 0.18) + ',' + (y - h / 2) + ' q' + (w * 0.18) + ',' + (-h * 0.3) + ' ' + (w * 0.36) + ',0" fill="none" stroke="#a16207" stroke-width="3"/></g>' +
      num(x, y + 14, n, 40);
  }
  /** pair line between a thing at (x1, y1) and one at (x2, y2) */
  function link(x1, y1, x2, y2) { return '<line class="pair-line" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + LINK + '" stroke-width="3" stroke-dasharray="6 5"/>'; }
  function ring(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + RED + '" stroke-width="4"/>'; }
  function each(list, draw) { return list.map(function (x, i) { return draw(x, i); }).join(''); }
  /** two rows paired one to one: top things at xa (y = ya), bottom things at xb (y = yb) */
  function pairs(xa, ya, xb, yb, k) { var s = ''; for (var i = 0; i < k; i++) s += link(xa[i], ya, xb[i], yb); return s; }
  /** number line 0..max from x0 with step dx at height y; marks: numbers to circle */
  function line(x0, dx, y, max, marks, size) {
    var s = '<line x1="' + (x0 - 12) + '" y1="' + y + '" x2="' + (x0 + max * dx + 18) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>';
    s += '<path d="M' + (x0 + max * dx + 10) + ',' + (y - 7) + ' L' + (x0 + max * dx + 22) + ',' + y + ' L' + (x0 + max * dx + 10) + ',' + (y + 7) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    for (var i = 0; i <= max; i++) {
      var x = x0 + i * dx, on = (marks || []).indexOf(i) >= 0;
      s += '<line x1="' + x + '" y1="' + (y - 8) + '" x2="' + x + '" y2="' + (y + 8) + '" stroke="' + INK + '" stroke-width="3"/>';
      if (on) s += '<circle cx="' + x + '" cy="' + (y + 30) + '" r="19" fill="#fef3c7" stroke="' + RED + '" stroke-width="3"/>';
      s += num(x, y + 39, i, size || 26, on ? RED : INK);
    }
    return s;
  }
  /** neutral answer picture: two rows of grey dots, an arrow points at the top (dir -1) or the bottom (dir 1) row */
  /** neutral answer picture: two empty rows (no things in them, so no count to read), an arrow points at the top
   *  (dir -1) or the bottom (dir 1) row */
  function rowPick(dir) {
    var s = '<rect x="16" y="26" width="96" height="28" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>' +
      '<rect x="16" y="68" width="96" height="28" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>';
    var y = dir < 0 ? 40 : 82;
    return pic(s + arrow(150, y, 120, y, INK, 6));
  }
  /** neutral answer marks next to a sum: a tick or a small cross, both grey, the sum stays readable */
  function markPic(text, tick) {
    return pic(T(62, 74, text, text, { size: 30, weight: 800, fill: INK }) + (tick
      ? '<path d="M126,64 l8,10 l16,-24" fill="none" stroke="' + GREY + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
      : '<path d="M126,48 L150,72 M150,48 L126,72" stroke="' + GREY + '" stroke-width="6" stroke-linecap="round"/>'));
  }

  /* ---------- figures ---------- */
  var hookCups = xs(5, 110, 45), hookSpoons = xs(4, 50, 100);
  var figHook = card(each(hookCups, function (x) { return cup(x, 70); }) + each(hookSpoons, function (x) { return spoon(x, 168); }), 230);

  var rowA = xs(5, 80, 60);
  var chainPair = card(each(rowA, function (x) { return cup(x, 64); }) + each(rowA.slice(0, 4), function (x) { return spoon(x, 168); }) +
    pairs(rowA, 86, rowA, 140, 4), 220);
  var chainExtra = card(each(rowA, function (x) { return cup(x, 64); }) + each(rowA.slice(0, 4), function (x) { return spoon(x, 168); }) +
    pairs(rowA, 86, rowA, 140, 4) + ring(320, 64, 30) + T(320, 160, 'thừa 1', '1 extra', { size: 26, weight: 800, fill: RED }), 220);
  var wide6 = xs(6, 40, 64), tight6 = centred(6, 200, 44);
  var chainSame = card(each(wide6, function (x) { return candy(x, 60); }) + each(tight6, function (x) { return candy(x, 160); }) +
    pairs(wide6, 72, tight6, 148, 6), 220);

  var wide5 = xs(5, 40, 80), tight7 = centred(7, 200, 36);
  var figBalls = card(each(wide5, function (x) { return ball(x, 70, 15, '#f59e0b'); }) + each(tight7, function (x) { return ball(x, 160, 15, '#f59e0b'); }), 220);

  function dotsCol(cx, cy, n, color) {   // n dots in two columns, from the top
    var s = '';
    for (var i = 0; i < n; i++) s += '<circle class="obj-dot" cx="' + (cx - 14 + (i % 2) * 28) + '" cy="' + (cy + Math.floor(i / 2) * 28) + '" r="11" fill="' + (color || BLUE) + '"/>';
    return s;
  }
  var chainMouth = card(dotsCol(90, 40, 5) + num(90, 200, 5, 40) + dotsCol(310, 54, 3) + num(310, 200, 3, 40) +
    '<path d="M170,62 L236,104 L170,146" fill="none" stroke="' + RED + '" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>' +
    arrow(178, 104, 128, 104, GREY, 4), 220);
  function dotsGroup(cx, y, n) {
    var list = centred(n, cx, 24);
    return list.map(function (x) { return '<circle class="obj-dot" cx="' + x + '" cy="' + y + '" r="9" fill="' + BLUE + '"/>'; }).join('');
  }
  var chainGt = card(sign(200, 108, '5 > 3', 70) + dotsGroup(112, 164, 5) + dotsGroup(292, 164, 3), 205);
  var chainLt = card(sign(200, 108, '3 < 5', 70) + dotsGroup(112, 164, 3) + dotsGroup(292, 164, 5), 205);
  var four = centred(4, 200, 56);
  var chainEq = card(each(four, function (x) { return ball(x, 50, 15, BLUE); }) + each(four, function (x) { return ball(x, 120, 15, BLUE); }) +
    pairs(four, 65, four, 105, 4) + sign(200, 198, '4 = 4', 52), 220);

  function oranges(cx, cy, n) { var s = ''; for (var i = 0; i < n; i++) s += orange(cx - 18 + (i % 2) * 36, cy + Math.floor(i / 2) * 36); return s; }
  var figSign = card(oranges(90, 36, 4) + oranges(300, 36, 7) +
    num(90, 206, 4, 44) + '<rect x="172" y="164" width="56" height="52" rx="8" fill="#fff" stroke="' + GREY + '" stroke-width="3" stroke-dasharray="7 5"/>' + num(300, 206, 7, 44), 225);

  var chainLine = card(line(30, 34, 130, 10, []) + T(200, 38, 'lớn dần', 'getting bigger', { size: 26, weight: 800, fill: BLUE }) + arrow(120, 88, 290, 88, BLUE, 5), 200);
  var chainSix = card(line(30, 34, 120, 10, [3, 6]) + sign(200, 70, '6 > 3', 52), 200);

  var figSummary = (function () {
    var s = '<circle cx="200" cy="218" r="44" fill="#fde68a" stroke="#a16207" stroke-width="4"/>' + sign(200, 234, '> <', 42);
    var a = centred(3, 95, 44);
    s += each(a, function (x) { return cup(x, 40); }) + each(a.slice(0, 2), function (x) { return spoon(x, 112); }) + pairs(a, 60, a, 84, 2) + T(95, 170, 'nối cặp', 'pair up', { size: 26, weight: 800 });
    s += sign(305, 100, '5 > 3', 48) + T(305, 170, 'lớn hơn', 'greater', { size: 26, weight: 800 });
    s += sign(95, 296, '4 = 4', 48) + T(95, 346, 'bằng nhau', 'the same', { size: 26, weight: 800 });
    s += line(244, 26, 266, 4, [], 26) + T(305, 346, 'tia số', 'number line', { size: 26, weight: 800 });
    return card(s, 392);
  })();

  /* key point cards */
  var r4 = centred(4, 200, 70);
  var kpExtra = card(each(r4, function (x) { return cup(x, 50); }) + each(r4.slice(0, 3), function (x) { return spoon(x, 140); }) + pairs(r4, 72, r4, 112, 3) + ring(r4[3], 50, 30), 180);
  var w4 = xs(4, 50, 100), t4 = centred(4, 200, 44);
  var kpLong = card(each(w4, function (x) { return candy(x, 50); }) + each(t4, function (x) { return candy(x, 130); }) + pairs(w4, 62, t4, 118, 4), 180);
  var kpMouth = card(sign(200, 88, '7 > 2', 64) + dotsGroup(106, 128, 4) + dotsGroup(106, 154, 3) + dotsGroup(292, 142, 2), 180);
  var three = centred(3, 200, 60);
  var kpSame = card(each(three, function (x) { return ball(x, 46, 16, BLUE); }) + each(three, function (x) { return ball(x, 134, 16, BLUE); }) + pairs(three, 62, three, 118, 3), 180);
  var kpLine = card(line(30, 34, 90, 10, []) + arrow(140, 40, 280, 40, BLUE, 5), 180);

  /* practice / apply figures */
  var figAnimals = card(each(xs(3, 70, 130), function (x) { return elephant(x - 14, 72); }) + each(centred(5, 200, 70), function (x) { return zoom(ant(x + 6, 176), x, 176, 1.4); }), 220);
  var figSlate = card('<rect x="90" y="30" width="220" height="110" rx="12" fill="#14532d" stroke="#78350f" stroke-width="8"/>' +
    T(200, 108, '6 > 8', '6 > 8', { size: 56, weight: 800, fill: '#f8fafc' }) +
    dotsRow(6, 60, 186) + dotsRow(8, 230, 186), 220);
  function dotsRow(n, x0, y) { var s = ''; for (var i = 0; i < n; i++) s += '<circle class="obj-dot" cx="' + (x0 + i * 19) + '" cy="' + y + '" r="8" fill="' + BLUE + '"/>'; return s; }
  var four2 = centred(4, 180, 56);
  var figPlusOne = card(each(four2, function (x) { return candy(x, 60); }) + each(four2, function (x) { return candy(x, 160); }) + pairs(four2, 72, four2, 148, 4) +
    '<g class="obj-new">' + candy(350, 60) + '</g>' + '<circle cx="350" cy="60" r="28" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="6 5"/>' + T(350, 120, '+1', '+1', { size: 34, weight: 800, fill: BLUE }), 220);
  // 7 red and 5 blue balls, mixed up (fixed places, none touching)
  var MIX = [[50, 50, 'r'], [120, 70, 'b'], [190, 44, 'r'], [262, 66, 'r'], [336, 46, 'b'], [70, 128, 'b'], [146, 140, 'r'], [222, 120, 'b'], [300, 136, 'r'], [360, 112, 'r'], [104, 192, 'r'], [250, 190, 'b']];
  var figMixed = card(MIX.map(function (b) { return b[2] === 'r' ? ball(b[0], b[1], 18, '#ef4444', 'red') : ball(b[0], b[1], 18, '#3b82f6', 'blue'); }).join(''), 220);
  var KID_POS = [[68, 66, '#fbbf24'], [220, 62, '#a78bfa'], [344, 72, '#34d399'], [130, 174, '#f472b6'], [288, 178, '#60a5fa']];
  var CHAIR_POS = [[146, 68], [284, 70], [60, 172], [214, 176]];
  var figChairs = card(KID_POS.map(function (p) { return kid(p[0], p[1], p[2]); }).join('') +
    CHAIR_POS.map(function (p) { return chair(p[0], p[1]); }).join(''), 230);
  var figBags = card(bag(110, 120, 90, 90, 8) + bag(290, 116, 160, 150, 6), 220);

  var lesson = {
    id: 'm1-compare',
    version: 2,
    minutes: 15,
    summary: q('Hàng dài hơn có chắc là nhiều hơn không?', 'Is a longer row always more?'),
    terms: [
      { vi: 'nhiều hơn', en: 'more' },
      { vi: 'ít hơn', en: 'fewer' },
      { vi: 'bằng nhau', en: 'the same' },
      { vi: 'lớn hơn', en: 'greater than' },
      { vi: 'bé hơn', en: 'less than' },
      { vi: 'tia số', en: 'number line' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Ghép cặp so sánh hai nhóm đồ vật quanh con', en: 'Pair everyday objects to compare group sizes' },
        url: 'https://www.youtube.com/watch?v=eFt1jHGAFYE' },
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Hoạt hình nhận biết nhiều hơn, ít hơn, bằng nhau', en: 'Animated guide to more, fewer, and equal' },
        url: 'https://www.youtube.com/watch?v=Z8P-pmHMxDU' },
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Cách dùng dấu lớn hơn, bé hơn và bằng nhau', en: 'How to use greater, less, and equal signs' },
        url: 'https://www.youtube.com/watch?v=nz5PWLtaokw' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('So sánh số bằng tiếng Anh', 'Greater than, less than for kids'), url: searchUrl('greater than less than for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Mẹ bày cốc và thìa lên bàn. Hàng thìa trông dài hơn.', 'Mum puts cups and spoons on the table. The row of spoons looks longer.'),
        figure: { svg: figHook, alt: q('Hàng trên: cốc đứng sát nhau. Hàng dưới: thìa nằm cách xa nhau.', 'Top row: cups close together. Bottom row: spoons far apart.') },
        prompt: q('Cốc và thìa, bên nào nhiều hơn?', 'Cups or spoons: which are there more of?'),
        options: [
          { text: q('Cốc nhiều hơn', 'More cups'), svg: pic(zoom(cup(80, 60), 80, 60, 2.2)), alt: q('Một cái cốc.', 'A cup.') },
          { text: q('Thìa nhiều hơn', 'More spoons'), svg: pic(zoom(spoon(80, 66), 80, 60, 2)), alt: q('Một cái thìa.', 'A spoon.') }
        ],
        answer: 0,
        reveal: q('Cốc nhiều hơn. Nối mỗi cốc với một thìa, còn thừa 1 cốc.', 'More cups. Pair each cup with a spoon: one cup is left over.')
      },
      explore: {
        intro: q('Con nối từng cặp cốc và thìa.', 'Pair up the cups and the spoons.'),
        widget: 'm1-compare/match',
        tasks: [
          { id: 'pair', text: q('Bấm "Nối" cho đến khi hết cặp.', 'Press "Pair" until no pairs are left.'), auto: true },
          { id: 'spread', text: q('Nối xong, bấm "Dàn ra" xem có đổi không.', 'Then press "Spread out": does anything change?'), auto: true },
          { id: 'sign', text: q('Chọn đúng dấu: lớn hơn, bé hơn hay bằng.', 'Pick the right sign: greater, less or equal.'), auto: true },
          { id: 'equal', text: q('Bấm "Đổi số", tìm hai hàng bằng nhau.', 'Press "New rows" and find two rows that are the same.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Bên nào nhiều hơn?', 'Which has more?'), items: [
            { text: q('Nối mỗi cốc với một cái thìa.', 'Join each cup to one spoon.'), svg: chainPair, alt: q('Năm cái cốc ở trên, bốn cái thìa ở dưới, có dây nối từng cặp.', 'Five cups on top, four spoons below, joined in pairs by lines.') },
            { text: q('Còn thừa 1 cốc, vậy cốc nhiều hơn.', 'One cup is left over, so there are more cups.'), svg: chainExtra, alt: q('Cái cốc cuối cùng không có thìa, được khoanh đỏ: thừa 1.', 'The last cup has no spoon and is circled in red: 1 extra.') },
            { text: q('Nối vừa đủ cặp là bằng nhau.', 'If every one has a partner, they are the same.'), svg: chainSame, alt: q('Sáu cái kẹo dàn rộng ở trên, sáu cái kẹo đứng sát ở dưới, nối vừa đủ sáu cặp.', 'Six sweets spread out on top, six close together below, joined in exactly six pairs.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Hàng dàn dài trông như nhiều hơn. Muốn biết thì nối từng cặp.', 'A spread-out row looks like more. To know, pair them up.') },
          { type: 'check', question: {
            id: 'w-balls', type: 'mcq', prompt: q('Hàng nào có nhiều bóng hơn?', 'Which row has more balls?'),
            figure: { svg: figBalls, alt: q('Hàng trên: bóng nằm cách xa nhau. Hàng dưới: bóng nằm sát nhau.', 'Top row: balls far apart. Bottom row: balls close together.') },
            options: [
              { text: q('Hàng dưới', 'The bottom row'), svg: rowPick(1), alt: q('Mũi tên chỉ vào hàng dưới.', 'An arrow points at the bottom row.'), correct: true, feedback: q('Đúng rồi. Hàng dưới có 7 quả, hàng trên có 5 quả.', 'Yes. The bottom row has 7 balls, the top row has 5.') },
              { text: q('Hàng trên', 'The top row'), svg: rowPick(-1), alt: q('Mũi tên chỉ vào hàng trên.', 'An arrow points at the top row.'), feedback: q('Con chạm từng quả bóng ở hàng trên rồi hàng dưới, đếm lại nhé.', 'Touch each ball in the top row, then the bottom row, and count again.') }
            ],
            explain: q('Đừng nhìn hàng dài hay ngắn. Nối cặp hoặc đếm mới biết.', 'Do not judge by how long a row is. Pair them up or count.')
          } },
          { type: 'chain', title: q('Dấu lớn hơn, dấu bé hơn', 'Greater-than and less-than signs'), items: [
            { text: q('Dấu mở miệng về phía số lớn.', 'The sign opens its mouth to the bigger number.'), svg: chainMouth, alt: q('Năm chấm và số 5, ba chấm và số 3. Dấu lớn hơn ở giữa, miệng mở về phía số 5.', 'Five dots and 5, three dots and 3. The greater-than sign in the middle opens towards the 5.') },
            { text: q('Năm lớn hơn ba.', 'Five is greater than three.'), svg: chainGt, alt: q('5 > 3 kèm năm chấm bên trái và ba chấm bên phải.', '5 > 3 with five dots on the left and three dots on the right.') },
            { text: q('Ba bé hơn năm.', 'Three is less than five.'), svg: chainLt, alt: q('3 < 5 kèm ba chấm bên trái và năm chấm bên phải.', '3 < 5 with three dots on the left and five dots on the right.') },
            { text: q('Hai bên bằng nhau thì dùng dấu =.', 'When both sides are the same, use =.'), svg: chainEq, alt: q('Bốn quả bóng trên, bốn quả bóng dưới, nối vừa đủ: 4 = 4.', 'Four balls on top, four below, all paired: 4 = 4.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('3 > 5 là viết ngược dấu. Ba bé hơn năm nên viết 3 < 5.', '3 > 5 has the sign the wrong way. Three is less than five, so write 3 < 5.') },
          { type: 'check', question: {
            id: 'w-sign', type: 'mcq', prompt: q('Ô trống điền dấu nào?', 'Which sign goes in the box?'),
            figure: { svg: figSign, alt: q('Bốn quả cam và số 4, một ô trống, bảy quả cam và số 7.', 'Four oranges and 4, an empty box, seven oranges and 7.') },
            options: [
              { text: q('4 < 7', '4 < 7'), svg: pic(sign(80, 78, '4 < 7', 44)), alt: q('4 < 7', '4 < 7'), correct: true, feedback: q('Đúng rồi. 4 quả cam ít hơn 7 quả cam.', 'Yes. 4 oranges are fewer than 7 oranges.') },
              { text: q('4 > 7', '4 > 7'), svg: pic(sign(80, 78, '4 > 7', 44)), alt: q('4 > 7', '4 > 7'), feedback: q('Con đếm cam bên trái rồi bên phải, xem bên nào nhiều hơn nhé.', 'Count the oranges on each side to see which has more.') }
            ],
            explain: q('Đếm hai bên rồi chọn dấu lớn hơn hay bé hơn cho khớp.', 'Count both sides, then pick the matching greater or less sign.')
          } },
          { type: 'chain', title: q('Trên tia số', 'On the number line'), items: [
            { text: q('Trên tia số, số bên phải lớn hơn.', 'On the number line, numbers to the right are bigger.'), svg: chainLine, alt: q('Tia số từ 0 đến 10, mũi tên chỉ sang phải: lớn dần.', 'A number line from 0 to 10, an arrow to the right: getting bigger.') },
            { text: q('6 ở bên phải nên 6 > 3.', '6 is to the right, so 6 > 3.'), svg: chainSix, alt: q('Tia số, số 3 và số 6 được khoanh. 6 > 3.', 'A number line with 3 and 6 circled. 6 > 3.') }
          ] }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ở giữa là dấu lớn hơn và bé hơn. Xung quanh: cốc và thìa nối cặp, 5 > 3, 4 = 4, tia số.', 'In the middle, the greater-than and less-than signs. Around: cups and spoons in pairs, 5 > 3, 4 = 4, a number line.') },
        keyPoints: [
          { text: q('Bên còn thừa nhiều hơn.', 'The side with some left over has more.'), svg: kpExtra, alt: q('Bốn cốc, ba thìa, nối cặp, thừa một cốc được khoanh.', 'Four cups, three spoons, paired; the extra cup is circled.') },
          { text: q('Hàng dài chưa chắc nhiều.', 'A longer row is not always more.'), svg: kpLong, alt: q('Bốn kẹo dàn rộng và bốn kẹo đứng sát, nối vừa đủ.', 'Four sweets spread out and four close together, all paired.') },
          { text: q('Dấu mở về số lớn.', 'The sign opens to the bigger number.'), svg: kpMouth, alt: q('7 > 2 kèm bảy chấm và hai chấm.', '7 > 2 with seven dots and two dots.') },
          { text: q('Đủ cặp là bằng nhau.', 'All paired means the same.'), svg: kpSame, alt: q('Ba quả bóng trên, ba quả dưới, nối vừa đủ.', 'Three balls on top, three below, all paired.') },
          { text: q('Số bên phải lớn hơn.', 'Numbers to the right are bigger.'), svg: kpLine, alt: q('Tia số từ 0 đến 10, mũi tên chỉ sang phải.', 'A number line from 0 to 10 with an arrow to the right.') }
        ],
        links: [{ lesson: 'm1-numbers-10', note: q('Đếm đúng, mỗi vật một lần, thì mới so sánh đúng.', 'Count right, each thing once, and you can compare right.') }]
      },
      practice: {
        questions: [
          { id: 'p-animals', type: 'mcq', kind: 'explain',
            prompt: q('Voi hay kiến có nhiều con hơn?', 'Are there more elephants or more ants?'),
            figure: { svg: figAnimals, alt: q('Hàng trên: ba con voi to. Hàng dưới: năm con kiến bé.', 'Top: three big elephants. Bottom: five little ants.') },
            options: [
              { text: q('Kiến nhiều hơn', 'More ants'), svg: pic(zoom(ant(80, 64), 80, 60, 3.2)), alt: q('Một con kiến.', 'An ant.'), correct: true, feedback: q('Đúng rồi. Có 5 con kiến, nhiều hơn 3 con voi.', 'Yes. There are 5 ants, more than 3 elephants.') },
              { text: q('Voi nhiều hơn', 'More elephants'), svg: pic(zoom(elephant(66, 60), 80, 62, 1.4)), alt: q('Một con voi.', 'An elephant.'), feedback: q('Con đếm số con voi rồi đếm số con kiến, đừng nhìn con nào to nhé.', 'Count the elephants and count the ants; do not go by size.') }
            ],
            explain: q('Nhiều hay ít là đếm số con, không phải xem con nào to.', 'More or fewer is about how many, not about which is bigger.') },
          { id: 'p-reverse', type: 'mcq', kind: 'find-error',
            prompt: q('Bin viết 6 > 8. Bin viết đúng không?', 'Bin wrote 6 > 8. Is Bin right?'),
            figure: { svg: figSlate, alt: q('Bảng con ghi 6 > 8. Dưới bảng: sáu chấm và tám chấm.', 'A slate says 6 > 8. Below: six dots and eight dots.') },
            options: [
              { text: q('Sai rồi', 'That is wrong'), svg: markPic('6 > 8', false), alt: q('6 > 8 và dấu gạch chéo bên cạnh.', '6 > 8 with a cross beside it.'), correct: true, feedback: q('Đúng rồi. 6 bé hơn 8 nên phải viết 6 < 8.', 'Yes. 6 is less than 8, so write 6 < 8.') },
              { text: q('Đúng rồi', 'That is right'), svg: markPic('6 > 8', true), alt: q('6 > 8 và dấu tích bên cạnh.', '6 > 8 with a tick beside it.'), feedback: q('Con đếm chấm bên trái rồi bên phải, xem lại chiều dấu nhé.', 'Count the dots on the left and right, then check the sign.') }
            ],
            explain: q('6 bé hơn 8 nên dấu mở về phía số 8: 6 < 8.', '6 is less than 8, so the sign opens towards the 8: 6 < 8.') },
          { id: 'p-plus-one', type: 'mcq', kind: 'what-if',
            prompt: q('Thêm 1 kẹo vào hàng trên thì sao?', 'What if we add 1 sweet to the top row?'),
            figure: { svg: figPlusOne, alt: q('Bốn kẹo trên, bốn kẹo dưới, nối vừa đủ. Một cái kẹo nữa sắp thêm vào hàng trên.', 'Four sweets on top, four below, all paired. One more sweet is about to join the top row.') },
            options: [
              { text: q('Hàng trên nhiều hơn', 'The top row has more'), svg: rowPick(-1), alt: q('Mũi tên chỉ vào hàng trên.', 'An arrow points at the top row.'), correct: true, feedback: q('Đúng rồi. Thêm 1 cái, hàng trên thừa ra 1 kẹo.', 'Yes. Add 1 and the top row has 1 left over.') },
              { text: q('Vẫn bằng nhau', 'Still the same'), svg: pic(sign(80, 82, '=', 72, INK)), alt: q('Dấu bằng.', 'An equals sign.'), feedback: q('Con nhìn dây nối cặp rồi xem cái kẹo mới có cặp không nhé.', 'Look at the pair lines and see if the new sweet has a partner.') }
            ],
            explain: q('Đang bằng nhau mà thêm 1 bên thì bên đó nhiều hơn.', 'Two equal rows: add one to a side and that side has more.') },
          { id: 'p-mixed', type: 'mcq', kind: 'connect',
            prompt: q('Đếm xem, bóng đỏ hay bóng xanh nhiều hơn?', 'Count: are there more red balls or blue balls?'),
            figure: { svg: figMixed, alt: q('Bóng đỏ và bóng xanh nằm lộn xộn.', 'Red and blue balls all mixed up.') },
            options: [
              { text: q('Bóng đỏ', 'Red balls'), svg: pic(ball(80, 60, 32, '#ef4444')), alt: q('Một quả bóng đỏ.', 'A red ball.'), correct: true, feedback: q('Đúng rồi. Có 7 quả đỏ và 5 quả xanh, 7 > 5.', 'Yes. There are 7 red and 5 blue balls, 7 > 5.') },
              { text: q('Bóng xanh', 'Blue balls'), svg: pic(ball(80, 60, 32, '#3b82f6')), alt: q('Một quả bóng xanh.', 'A blue ball.'), feedback: q('Con chạm từng quả bóng đỏ đếm trước, rồi đếm từng quả bóng xanh nhé.', 'Touch and count each red ball first, then count each blue ball.') }
            ],
            explain: q('Vật để lộn xộn thì đếm từng màu, rồi so sánh hai số.', 'When things are mixed up, count each colour, then compare the numbers.') }
        ]
      },
      apply: {
        intro: q('So sánh đồ vật quanh con nào.', 'Let us compare things around you.'),
        questions: [
          { id: 'a-chairs', type: 'mcq', kind: 'real-world',
            prompt: q('Mỗi bạn một ghế. Có đủ ghế không?', 'One chair for each child. Are there enough chairs?'),
            figure: { svg: figChairs, alt: q('Các bạn nhỏ và những cái ghế đứng xen kẽ trong phòng.', 'Children and chairs scattered around the room.') },
            options: [
              { text: q('Thiếu ghế', 'Not enough chairs'), svg: pic(zoom(chair(42, 74) + seated(40, 74, '#fbbf24'), 42, 74, 0.72) + zoom(chair(88, 74) + seated(86, 74, '#34d399'), 88, 74, 0.72) + zoom(kid(134, 72, '#a78bfa'), 134, 72, 0.72)), alt: q('Hai bạn ngồi trên ghế và một bạn đứng không có ghế.', 'Two children sitting on chairs and one child standing with no chair.'), correct: true, feedback: q('Đúng rồi. Nối mỗi bạn với một ghế, còn 1 bạn chưa có ghế.', 'Yes. Pair each child with a chair: 1 child has no chair.') },
              { text: q('Đủ ghế', 'Enough chairs'), svg: pic(zoom(chair(36, 74) + seated(34, 74, '#fbbf24'), 36, 74, 0.72) + zoom(chair(82, 74) + seated(80, 74, '#34d399'), 82, 74, 0.72) + zoom(chair(128, 74) + seated(126, 74, '#a78bfa'), 128, 74, 0.72)), alt: q('Cả ba bạn đều ngồi trên ghế.', 'All three children are sitting on chairs.'), feedback: q('Con nối từng bạn với một cái ghế xem còn bạn nào chưa có ghế không nhé.', 'Match each child to a chair and see if any child has none.') }
            ],
            explain: q('Nối mỗi bạn với một ghế. Bạn nào thừa ra là chưa có ghế.', 'Pair each child with a chair. A child left over has no chair.') },
          { id: 'a-bags', type: 'mcq', kind: 'real-world',
            prompt: q('Bin muốn nhiều kẹo. Bin nên chọn túi nào?', 'Bin wants more sweets. Which bag should Bin pick?'),
            figure: { svg: figBags, alt: q('Túi bé ghi số 8, túi to ghi số 6.', 'A small bag marked 8, a big bag marked 6.') },
            options: [
              { text: q('Túi số 8', 'The bag with 8'), svg: pic(bag(80, 60, 70, 70, 8)), alt: q('Túi ghi số 8.', 'A bag marked 8.'), correct: true, feedback: q('Đúng rồi. Túi bé nhưng có 8 cái kẹo, 8 > 6.', 'Yes. The small bag holds 8 sweets, and 8 > 6.') },
              { text: q('Túi số 6', 'The bag with 6'), svg: pic(bag(80, 60, 70, 70, 6)), alt: q('Túi ghi số 6.', 'A bag marked 6.'), feedback: q('Con đọc số ghi trên từng túi rồi so hai số đó nhé.', 'Read the number on each bag and compare the two numbers.') }
            ],
            explain: q('Xem số kẹo ghi trên túi, đừng nhìn túi to hay bé.', 'Look at the number on the bag, not at how big the bag is.') }
        ],
        mission: q('Lúc dọn cơm, con đặt mỗi bát một đôi đũa. Bát hay đũa còn thừa?', 'When you set the table, put one pair of chopsticks by each bowl. Are any bowls or chopsticks left over?')
      },
      review: {
        cards: [
          { id: 'c-pair', front: q('Làm sao biết bên nào nhiều hơn?', 'How can you tell which side has more?'), back: q('Nối từng cặp. Bên còn thừa là nhiều hơn.', 'Pair them up. The side with some left over has more.'), figure: { svg: kpExtra, alt: q('Bốn cốc, ba thìa, thừa một cốc.', 'Four cups, three spoons, one cup left over.') } },
          { id: 'c-long', front: q('Hàng dài hơn có chắc nhiều hơn không?', 'Is a longer row always more?'), back: q('Chưa chắc. Phải nối cặp hoặc đếm.', 'Not always. Pair them up or count.') },
          { id: 'c-read', front: q('5 > 3 đọc thế nào?', 'How do you read 5 > 3?'), back: q('Năm lớn hơn ba.', 'Five is greater than three.') },
          { id: 'c-mouth', front: q('Nhìn dấu lớn hơn, bên nào là số lớn?', 'Looking at a greater-than sign, which side is bigger?'), back: q('Số nằm phía đầu rộng của dấu lớn hơn.', 'The number at the wide end of the sign is bigger.'), figure: { svg: kpMouth, alt: q('7 > 2 kèm bảy chấm và hai chấm.', '7 > 2 with seven dots and two dots.') } },
          { id: 'c-line', front: q('Trên tia số, số nào lớn hơn?', 'On the number line, which number is bigger?'), back: q('Số ở bên phải.', 'The one further to the right.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
