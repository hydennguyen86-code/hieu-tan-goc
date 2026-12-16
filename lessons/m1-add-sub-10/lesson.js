/* [Opus] m1-add-sub-10 · Cộng, trừ trong phạm vi 10 (grade 1, Toán). docs/LOP1-LOP2.md §3.3.
 * Based on the Toán 1 programme (GDPT 2018), topic "Phép cộng, phép trừ trong phạm vi 10". CHỜ ĐỐI CHIẾU SGK: lesson
 * name, lesson number and wording ("đếm tiếp", "thử lại", "tia số", the "gia đình phép tính" idea) have not been checked
 * against the Kết nối tri thức book yet (no Toán 1 PDF in Book Source on 06/12/2026). Checking a subtraction with an
 * addition is labelled "Thử lại:" as Vietnamese textbooks do.
 * Written for a 6-year-old who cannot read yet: every screen is read aloud, every answer is one of two pictures.
 * Answer pictures are neutral (same colours for right and wrong): the picture never gives the answer away.
 * Counting rule used by the tests: every counted thing in a figure carries class "obj-<kind>" (obj-duck, obj-balloon...).
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#2563eb', GREY = '#475569', GREEN = '#15803d';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  /** numbers and sums read the same in both languages: one line only */
  function say(x, y, s, size, fill) { return T(x, y, String(s), String(s), { size: size || 34, weight: 800, fill: fill || INK }); }
  function row(n, x0, dx, y, draw) { var s = ''; for (var i = 0; i < n; i++) s += draw(x0 + i * dx, y, i); return s; }

  /* ---------- drawing kit (strings) ---------- */
  function duck(x, y, cls) {
    return '<g class="obj-duck' + (cls ? ' obj-' + cls : '') + '"><ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="11" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>' +
      '<circle cx="' + (x + 13) + '" cy="' + (y - 12) + '" r="8" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>' +
      '<path d="M' + (x + 20) + ',' + (y - 13) + ' l9,2 l-9,3 z" fill="#f97316"/><circle cx="' + (x + 15) + '" cy="' + (y - 14) + '" r="1.8" fill="#0f172a"/></g>';
  }
  function pond(cx, cy, rx, ry) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>'; }
  function balloon(x, y, color, cls) {
    return '<g class="obj-balloon' + (cls ? ' obj-' + cls : '') + '"><path d="M' + x + ',' + (y + 20) + ' q-6,14 2,30" stroke="#64748b" stroke-width="2" fill="none"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="15" ry="19" fill="' + color + '" stroke="#0f172a" stroke-width="2"/>' +
      '<path d="M' + (x - 3) + ',' + (y + 19) + ' h6 l-3,5 z" fill="' + color + '"/></g>';
  }
  var BCOL = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#ec4899', '#14b8a6'];
  function cake(x, y) { return '<g class="obj-cake"><rect x="' + (x - 14) + '" y="' + (y - 18) + '" width="28" height="20" rx="4" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/><rect x="' + (x - 14) + '" y="' + (y - 22) + '" width="28" height="8" rx="3" fill="#fbcfe8"/></g>'; }
  function plate(x, y, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="' + Math.round(w * 0.3) + '" fill="#fff" stroke="#64748b" stroke-width="3"/>'; }
  function fish(x, y) {
    return '<g class="obj-fish"><ellipse cx="' + x + '" cy="' + y + '" rx="15" ry="9" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>' +
      '<path d="M' + (x - 13) + ',' + y + ' l-12,-9 v18 z" fill="#fb923c" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/><circle cx="' + (x + 8) + '" cy="' + (y - 2) + '" r="2" fill="#0f172a"/></g>';
  }
  function candy(x, y) {
    return '<g class="obj-candy"><polygon points="' + (x - 8) + ',' + y + ' ' + (x - 16) + ',' + (y - 7) + ' ' + (x - 16) + ',' + (y + 7) + '" fill="#f9a8d4" stroke="#9d174d" stroke-width="2"/>' +
      '<polygon points="' + (x + 8) + ',' + y + ' ' + (x + 16) + ',' + (y - 7) + ' ' + (x + 16) + ',' + (y + 7) + '" fill="#f9a8d4" stroke="#9d174d" stroke-width="2"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="8" fill="#ec4899" stroke="#9d174d" stroke-width="2.5"/></g>';
  }
  function apple(x, y) {
    return '<g class="obj-apple"><circle cx="' + x + '" cy="' + y + '" r="16" fill="#ef4444" stroke="#991b1b" stroke-width="3"/><path d="M' + x + ',' + (y - 14) + ' q2,-7 6,-9" stroke="#78350f" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
  }
  function person(x, y, color, cls) {
    return '<g class="obj-person' + (cls ? ' obj-' + cls : '') + '"><rect x="' + (x - 10) + '" y="' + (y - 6) + '" width="20" height="26" rx="8" fill="' + color + '" stroke="#92400e" stroke-width="2"/>' +
      '<circle cx="' + x + '" cy="' + (y - 17) + '" r="10" fill="#fcd9b6" stroke="#9a3412" stroke-width="2"/></g>';
  }
  function dots(n, x0, y, color, cls, dx) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<circle class="obj-dot' + (cls ? ' obj-' + cls : '') + '" cx="' + (x0 + i * (dx || 24)) + '" cy="' + y + '" r="9" fill="' + color + '"/>';
    return s;
  }
  function frame(x, y, n, c) {
    var s = '';
    for (var i = 0; i < 10; i++) {
      var cx = x + (i % 5) * c, cy = y + Math.floor(i / 5) * c;
      s += '<rect x="' + cx + '" y="' + cy + '" width="' + c + '" height="' + c + '" fill="#fff" stroke="#475569" stroke-width="2.5"/>';
      if (i < n) s += '<circle class="obj-dot" cx="' + (cx + c / 2) + '" cy="' + (cy + c / 2) + '" r="' + (c * 0.34) + '" fill="' + BLUE + '"/>';
    }
    return s;
  }
  function numPic(n) { return pic(say(36, 78, n, n >= 10 ? 40 : 56) + frame(74, 38, n, 16)); }
  function frog(x, y) {
    return '<g class="obj-frog"><ellipse cx="' + x + '" cy="' + y + '" rx="17" ry="12" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2.5"/>' +
      '<circle cx="' + (x - 7) + '" cy="' + (y - 11) + '" r="6" fill="#fff" stroke="' + GREEN + '" stroke-width="2"/><circle cx="' + (x + 7) + '" cy="' + (y - 11) + '" r="6" fill="#fff" stroke="' + GREEN + '" stroke-width="2"/>' +
      '<circle cx="' + (x - 7) + '" cy="' + (y - 11) + '" r="2.4" fill="#0f172a"/><circle cx="' + (x + 7) + '" cy="' + (y - 11) + '" r="2.4" fill="#0f172a"/></g>';
  }
  /** number line 0..max: x of number i = x0 + i * dx; `marks` are circled; hops: arcs from `from`, `count` steps (sign = direction) */
  function line(x0, dx, y, max, opts) {
    opts = opts || {};
    var s = '<line x1="' + (x0 - 12) + '" y1="' + y + '" x2="' + (x0 + max * dx + 18) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M' + (x0 + max * dx + 10) + ',' + (y - 7) + ' L' + (x0 + max * dx + 22) + ',' + y + ' L' + (x0 + max * dx + 10) + ',' + (y + 7) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
    for (var i = 0; i <= max; i++) {
      var x = x0 + i * dx, on = (opts.marks || []).indexOf(i) >= 0;
      s += '<line x1="' + x + '" y1="' + (y - 8) + '" x2="' + x + '" y2="' + (y + 8) + '" stroke="' + INK + '" stroke-width="3"/>';
      if (on) s += '<circle cx="' + x + '" cy="' + (y + 30) + '" r="18" fill="#fef3c7" stroke="' + RED + '" stroke-width="3"/>';
      s += say(x, y + 39, i, opts.size || 26, on ? RED : INK);
    }
    if (opts.hops) {
      var from = opts.hops[0], k = opts.hops[1], d = k < 0 ? -1 : 1;
      for (var j = 0; j < Math.abs(k); j++) {
        var xa = x0 + (from + j * d) * dx, xb = x0 + (from + (j + 1) * d) * dx, xm = (xa + xb) / 2;
        s += '<path class="hop" d="M' + xa + ',' + (y - 10) + ' Q' + xm + ',' + (y - 46) + ' ' + xb + ',' + (y - 12) + '" fill="none" stroke="' + BLUE + '" stroke-width="3.5"/>' +
          '<path d="M' + (xb - 7 * d) + ',' + (y - 22) + ' L' + xb + ',' + (y - 12) + ' L' + (xb - 10 * d) + ',' + (y - 10) + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>';
      }
    }
    if (opts.frog != null) s += frog(x0 + opts.frog * dx, y - (opts.hops ? 54 : 22));
    return s;
  }
  function slate(text) {
    return '<rect x="70" y="20" width="260" height="96" rx="12" fill="#14532d" stroke="#78350f" stroke-width="8"/>' +
      T(200, 88, text, text, { size: 50, weight: 800, fill: '#f8fafc' });
  }
  /** neutral answer marks beside the sum (a tick or a small cross, both grey): the sum stays readable */
  function markPic(text, tick) {
    return pic(T(60, 72, text, text, { size: 26, weight: 800, fill: INK }) + (tick
      ? '<path d="M126,64 l8,10 l16,-24" fill="none" stroke="' + GREY + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
      : '<path d="M127,50 L149,72 M149,50 L127,72" stroke="' + GREY + '" stroke-width="6" stroke-linecap="round"/>'));
  }
  function bond(cx, y, whole, a, b, r, dy, dx) {
    var Lk = function (x2) { return '<line x1="' + cx + '" y1="' + (y + r) + '" x2="' + x2 + '" y2="' + (y + dy - r) + '" stroke="#64748b" stroke-width="4"/>'; };
    var C = function (x, yy, v, fill) { return '<circle cx="' + x + '" cy="' + yy + '" r="' + r + '" fill="' + fill + '" stroke="' + GREY + '" stroke-width="3"/>' + say(x, yy + Math.round(r * 0.42), v, Math.round(r * 1.2)); };
    return Lk(cx - dx) + Lk(cx + dx) + C(cx, y, whole, '#fde68a') + C(cx - dx, y + dy, a, '#fff') + C(cx + dx, y + dy, b, '#fff');
  }

  /* ---------- figures ---------- */
  var figHook = card(pond(100, 168, 92, 40) + row(3, 54, 40, 172, function (x, y) { return duck(x, y); }) + row(4, 34, 40, 64, function (x, y) { return duck(x, y, 'coming'); }) + arrow(100, 88, 100, 122, GREY, 4) +
    pond(300, 168, 92, 40) + row(4, 234, 40, 172, function (x, y) { return duck(x, y); }) + row(3, 254, 40, 64, function (x, y) { return duck(x, y, 'coming'); }) + arrow(300, 88, 300, 122, GREY, 4), 225);

  var chainDucks = card(pond(150, 150, 130, 50) + row(3, 80, 44, 150, function (x, y) { return duck(x, y); }) +
    duck(316, 74, 'coming') + duck(356, 98, 'coming') + duck(312, 124, 'coming') + duck(360, 150, 'coming') +
    arrow(300, 62, 252, 108, GREY, 4), 220);
  var chainSeven = card(pond(200, 92, 170, 62) + row(4, 92, 64, 70, function (x, y) { return duck(x, y); }) + row(3, 124, 64, 116, function (x, y) { return duck(x, y); }) + say(200, 200, '3 + 4 = 7', 40), 220);
  var chainCountOn = card(line(25, 35, 140, 10, { marks: [5, 6, 7], hops: [4, 3], frog: 4 }), 210);
  var figHop = card(line(25, 35, 140, 10, { hops: [5, 2], frog: 5 }), 210);

  function balloons(n, x0, dx, y, cls, start) { return row(n, x0, dx, y, function (x, yy, i) { return balloon(x, yy, BCOL[(i + (start || 0)) % BCOL.length], cls); }); }
  var chainFly = card(balloons(5, 50, 44, 120) + balloon(296, 70, BCOL[5], 'away') + balloon(350, 52, BCOL[6], 'away') + arrow(320, 120, 334, 96, GREY, 4), 210);
  var chainLeft = card(balloons(5, 36, 38, 88) + say(300, 124, '7 − 2 = 5', 34), 210);
  var chainCheck = card(balloons(5, 40, 36, 70) + say(232, 96, '+', 40) + balloons(2, 276, 40, 70, null, 5) + say(200, 196, '5 + 2 = 7', 40), 210);

  var figCakes = card(plate(170, 140, 120) + row(4, 92, 52, 136, cake) + row(2, 300, 50, 60, function (x, y) { return cake(x, y).replace('obj-cake', 'obj-cake obj-eaten'); }) +
    arrow(270, 116, 296, 82, GREY, 4), 210);

  var chainSwap = card(dots(3, 40, 60, BLUE) + dots(4, 130, 60, RED) + say(310, 72, '3 + 4 = 7', 34) +
    dots(4, 40, 140, RED) + dots(3, 154, 140, BLUE) + say(310, 152, '4 + 3 = 7', 34), 200);
  var chainFamily = card(bond(90, 46, 7, 3, 4, 26, 100, 44) +
    say(280, 56, '3 + 4 = 7', 30) + say(280, 98, '4 + 3 = 7', 30) + say(280, 140, '7 − 3 = 4', 30) + say(280, 182, '7 − 4 = 3', 30), 210);
  var chainEquals = card('<path d="M60,150 L340,150" stroke="' + GREY + '" stroke-width="8" stroke-linecap="round"/><path d="M200,152 l-22,44 h44 z" fill="#94a3b8" stroke="' + GREY + '" stroke-width="3"/>' +
    say(120, 64, '7', 40) + dots(4, 84, 96, BLUE, 'left') + dots(3, 96, 124, BLUE, 'left') +
    say(282, 64, '3 + 4', 40) + dots(3, 238, 96, BLUE, 'right') + dots(4, 238, 124, RED, 'right') + say(200, 120, '=', 48), 210);

  var figSummary = (function () {
    var s = bond(200, 205, 7, 3, 4, 24, 66, 40);
    s += dots(2, 30, 50, BLUE) + say(84, 59, '+', 30) + dots(3, 112, 50, RED) + say(95, 104, '2 + 3', 30) + T(95, 150, 'gộp lại', 'put together', { size: 26, weight: 800 });
    s += balloons(3, 260, 30, 36) + balloon(352, 26, BCOL[4], 'away') + say(305, 112, '4 − 1', 30) + T(305, 150, 'bớt đi', 'take away', { size: 26, weight: 800 });
    s += line(26, 22, 320, 6, { hops: [4, 2], size: 22 }) + T(90, 384, 'đếm tiếp', 'count on', { size: 26, weight: 800 });
    s += say(315, 330, '5 + 0 = 5', 30) + T(315, 384, 'cộng 0', 'add 0', { size: 26, weight: 800 });
    return card(s, 415);
  })();

  /* key point cards */
  var kpAdd = card(row(2, 50, 40, 80, function (x, y) { return duck(x, y); }) + say(150, 92, '+', 40) + row(3, 190, 40, 80, function (x, y) { return duck(x, y); }) + say(200, 160, '2 + 3 = 5', 40), 180);
  var kpSub = card(balloons(4, 50, 40, 70) + balloon(250, 46, BCOL[4], 'away') + arrow(222, 90, 238, 70, GREY, 4) + say(320, 120, '5 − 1 = 4', 30), 180);
  var kpCountOn = card(line(25, 35, 120, 10, { marks: [7, 8], hops: [6, 2], frog: 6 }), 180);
  var kpSwap = card(say(200, 110, '3 + 4 = 4 + 3', 46), 180);
  var kpZero = card(say(200, 80, '5 + 0 = 5', 44) + say(200, 148, '5 − 0 = 5', 44), 180);

  /* practice / apply figures */
  var figSwapSlate = card(slate('3 − 5 = 2') + plate(200, 172, 90) + row(3, 160, 40, 164, apple), 210);
  var figFish = card('<rect x="40" y="40" width="220" height="140" rx="16" fill="#bae6fd" stroke="#0284c7" stroke-width="4"/>' +
    row(3, 90, 60, 80, fish) + row(3, 90, 60, 140, fish) +
    '<path d="M300,60 q40,0 60,30 l-30,40 q-30,-10 -40,-40 z" fill="none" stroke="' + GREY + '" stroke-width="3" stroke-dasharray="5 4"/><line x1="330" y1="130" x2="340" y2="190" stroke="#92400e" stroke-width="5"/>' + say(328, 110, '0', 34, BLUE), 210);
  var figEqSlate = card(slate('7 = 3 + 4') + dots(7, 52, 168, BLUE, 'seven', 22) + dots(3, 242, 168, BLUE, 'three', 22) + dots(4, 316, 168, RED, 'four', 22), 210);
  var figFamily = card(bond(200, 40, 7, 3, 4, 28, 96, 80) + say(200, 214, '7 − 3 = ?', 34, BLUE), 230);
  var figBus = card('<rect x="20" y="40" width="250" height="110" rx="18" fill="#facc15" stroke="#a16207" stroke-width="4"/>' +
    row(5, 52, 44, 74, function (x) { return '<rect x="' + (x - 18) + '" y="54" width="36" height="40" rx="6" fill="#e0f2fe" stroke="#a16207" stroke-width="2"/>' + person(x, 82, '#a78bfa', 'on-bus'); }) +
    '<circle cx="70" cy="156" r="16" fill="#334155"/><circle cx="220" cy="156" r="16" fill="#334155"/>' +
    row(3, 304, 32, 160, function (x, y, i) { return person(x, y, ['#34d399', '#f472b6', '#60a5fa'][i], 'getting-on'); }) + arrow(300, 120, 278, 110, GREY, 4), 210);
  var figSweets = card(row(5, 30, 36, 70, candy) + '<rect x="210" y="40" width="180" height="68" rx="14" fill="none" stroke="' + GREY + '" stroke-width="3" stroke-dasharray="7 5"/>' +
    row(4, 238, 42, 74, function (x, y) { return candy(x, y).replace('obj-candy', 'obj-candy obj-given'); }) + arrow(300, 112, 300, 150, GREY, 4) + person(300, 182, '#fb7185', 'sister'), 220);

  var lesson = {
    id: 'm1-add-sub-10',
    version: 1,
    minutes: 15,
    summary: q('3 + 4 và 4 + 3, cái nào lớn hơn?', '3 + 4 or 4 + 3: which is bigger?'),
    terms: [
      { vi: 'phép cộng', en: 'addition' },
      { vi: 'phép trừ', en: 'subtraction' },
      { vi: 'đếm tiếp', en: 'count on' },
      { vi: 'thử lại', en: 'check' },
      { vi: 'tia số', en: 'number line' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cộng, trừ trong phạm vi 10 qua vật nuôi quanh nhà', en: 'Add and subtract within 10 with family pets' },
        url: 'https://www.youtube.com/watch?v=yGxvMUi8aF8' },
      { kind: 'video', lang: 'vi', source: 'Bi và Bống', verified: '2026-12-16',
        title: { vi: 'Hoạt hình cộng thêm, đổi chỗ và cộng với 0', en: 'Animated addition, swapping order, and adding 0' },
        url: 'https://www.youtube.com/watch?v=Ub8hpM3KfzA' },
      { kind: 'video', lang: 'vi', source: 'Bi và Bống', verified: '2026-12-16',
        title: { vi: 'Hoạt hình bớt đi, trừ bằng ngón tay và trừ 0', en: 'Animated subtraction with fingers and minus 0' },
        url: 'https://www.youtube.com/watch?v=YuZNkn8Mxg0' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Cộng trừ trong phạm vi 10 bằng tiếng Anh', 'Addition and subtraction within 10 for kids'), url: searchUrl('addition and subtraction within 10 for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Ao trái 3 vịt, thêm 4. Ao phải 4 vịt, thêm 3.', 'Left pond: 3 ducks, 4 more come. Right pond: 4 ducks, 3 more come.'),
        figure: { svg: figHook, alt: q('Ao trái: 3 con vịt, 4 con nữa bơi tới. Ao phải: 4 con vịt, 3 con nữa bơi tới.', 'Left pond: 3 ducks, 4 more coming. Right pond: 4 ducks, 3 more coming.') },
        prompt: q('Ao nào có nhiều vịt hơn?', 'Which pond has more ducks?'),
        options: [
          { text: q('Bằng nhau', 'The same'), svg: pic(pond(36, 64, 26, 18) + say(80, 78, '=', 44) + pond(124, 64, 26, 18)), alt: q('Hai cái ao, dấu bằng ở giữa.', 'Two ponds with an equals sign between them.') },
          { text: q('Ao bên phải', 'The right pond'), svg: pic(pond(36, 64, 26, 18) + pond(124, 64, 26, 18) + arrow(124, 14, 124, 40, INK, 5)), alt: q('Hai cái ao, mũi tên chỉ ao bên phải.', 'Two ponds, an arrow points at the right one.') }
        ],
        answer: 0,
        reveal: q('Bằng nhau. 3 + 4 = 7 và 4 + 3 = 7.', 'The same. 3 + 4 = 7 and 4 + 3 = 7.')
      },
      explore: {
        intro: q('Con chọn phép tính rồi bấm Nhảy.', 'Pick a sum, then press Hop.'),
        widget: 'm1-add-sub-10/number-line',
        tasks: [
          { id: 'add', text: q('Làm một phép cộng.', 'Do an addition.'), auto: true },
          { id: 'sub', text: q('Làm một phép trừ.', 'Do a subtraction.'), auto: true },
          { id: 'too-big', text: q('Thử bớt nhiều hơn số đang có.', 'Try to take away more than there is.'), auto: true },
          { id: 'zero', text: q('Cộng hoặc trừ số 0.', 'Add or take away 0.'), auto: true },
          { id: 'frame', text: q('Bấm "Khung mười ô" rồi tính.', 'Press "Ten frame", then do a sum.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Cộng là gộp lại', 'Adding is putting together'), items: [
            { text: q('3 con vịt, thêm 4 con bơi tới.', '3 ducks, and 4 more swim up.'), svg: chainDucks, alt: q('Ba con vịt trong ao, bốn con nữa đang bơi tới.', 'Three ducks in a pond, four more swimming up.') },
            { text: q('Gộp lại: 3 + 4 = 7.', 'Together: 3 + 4 = 7.'), svg: chainSeven, alt: q('Bảy con vịt trong ao. 3 + 4 = 7.', 'Seven ducks in the pond. 3 + 4 = 7.') },
            { text: q('Từ 4, đếm tiếp 5, 6, 7.', 'From 4, count on: 5, 6, 7.'), svg: chainCountOn, alt: q('Ếch đứng ở số 4 trên tia số, nhảy ba bước tới 5, 6, 7.', 'A frog on 4 on the number line hops three times: 5, 6, 7.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Đừng đếm lại số đầu. 5 + 3, đếm tiếp 6, 7, 8.', 'Do not count the first number again. 5 + 3: count on 6, 7, 8.') },
          { type: 'check', question: {
            id: 'w-hop', type: 'mcq', prompt: q('Ếch ở số 5, nhảy thêm 2 bước. Ếch đến số mấy?', 'The frog is on 5 and hops 2 more. Where does it land?'),
            figure: { svg: figHop, alt: q('Tia số. Ếch đứng ở số 5, có hai bước nhảy sang phải.', 'A number line. The frog is on 5, with two hops to the right.') },
            options: [
              { text: q('Số 7', '7'), svg: numPic(7), alt: q('Số 7 và bảy chấm.', 'The number 7 and seven dots.'), correct: true, feedback: q('Đúng. Từ 5 nhảy 2 bước: 6, 7. 5 + 2 = 7.', 'Yes. From 5, two hops: 6, 7. 5 + 2 = 7.') },
              { text: q('Số 6', '6'), svg: numPic(6), alt: q('Số 6 và sáu chấm.', 'The number 6 and six dots.'), feedback: q('Con đếm cả số 5 rồi. Bước đầu đến 6, bước sau đến 7.', 'You counted the 5 too. The first hop lands on 6, the next on 7.') }
            ],
            explain: q('Đếm bước nhảy, không đếm chỗ ếch đứng lúc đầu.', 'Count the hops, not the place where the frog starts.')
          } },
          { type: 'chain', title: q('Trừ là bớt đi', 'Subtracting is taking away'), items: [
            { text: q('7 quả bóng, bay mất 2 quả.', '7 balloons, and 2 fly away.'), svg: chainFly, alt: q('Năm quả bóng ở dưới, hai quả bóng đang bay lên.', 'Five balloons below, two balloons flying up and away.') },
            { text: q('Còn 5 quả: 7 − 2 = 5.', '5 are left: 7 − 2 = 5.'), svg: chainLeft, alt: q('Còn năm quả bóng. 7 − 2 = 5.', 'Five balloons are left. 7 − 2 = 5.') },
            { text: q('Thử lại: 5 + 2 = 7.', 'Check: 5 + 2 = 7.'), svg: chainCheck, alt: q('Năm quả bóng cộng hai quả bóng: 5 + 2 = 7.', 'Five balloons and two balloons: 5 + 2 = 7.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Phép trừ không đổi chỗ được. Có 3 quả thì không bớt được 5 quả.', 'You cannot swap the numbers in a subtraction. With 3 you cannot take away 5.') },
          { type: 'check', question: {
            id: 'w-cakes', type: 'mcq', prompt: q('Có 6 cái bánh, ăn 2 cái. Còn mấy cái?', 'There are 6 cakes. 2 are eaten. How many are left?'),
            figure: { svg: figCakes, alt: q('Đĩa có bốn cái bánh. Hai cái bánh được lấy ra khỏi đĩa.', 'A plate with four cakes. Two cakes have been taken off the plate.') },
            options: [
              { text: q('4 cái', '4 cakes'), svg: numPic(4), alt: q('Số 4 và bốn chấm.', 'The number 4 and four dots.'), correct: true, feedback: q('Đúng. Bớt 2 thì còn 4. 6 − 2 = 4.', 'Yes. Take away 2 and 4 are left. 6 − 2 = 4.') },
              { text: q('8 cái', '8 cakes'), svg: numPic(8), alt: q('Số 8 và tám chấm.', 'The number 8 and eight dots.'), feedback: q('Ăn đi thì bánh ít đi, phải làm phép trừ. 6 − 2 = 4.', 'Eating makes fewer cakes: subtract. 6 − 2 = 4.') }
            ],
            explain: q('Ăn bớt, cho đi, bay mất đều là bớt đi, làm phép trừ.', 'Eaten, given away, flown off: all take away, so subtract.')
          } },
          { type: 'chain', title: q('Ba số, bốn phép tính', 'Three numbers, four sums'), items: [
            { text: q('Đổi chỗ: 4 + 3 cũng bằng 7.', 'Swap them: 4 + 3 is 7 too.'), svg: chainSwap, alt: q('Ba chấm xanh và bốn chấm đỏ: 3 + 4 = 7. Bốn chấm đỏ và ba chấm xanh: 4 + 3 = 7.', 'Three blue dots and four red: 3 + 4 = 7. Four red and three blue: 4 + 3 = 7.') },
            { text: q('Từ 3, 4, 7 có bốn phép tính.', '3, 4 and 7 give four sums.'), svg: chainFamily, alt: q('Sơ đồ 7 gồm 3 và 4. Bốn phép tính: 3 + 4 = 7, 4 + 3 = 7, 7 − 3 = 4, 7 − 4 = 3.', 'A bond: 7 is 3 and 4. Four sums: 3 + 4 = 7, 4 + 3 = 7, 7 − 3 = 4, 7 − 4 = 3.') },
            { text: q('Dấu = nghĩa là hai bên bằng nhau.', 'The = sign means both sides are the same.'), svg: chainEquals, alt: q('Một cái bập bênh thăng bằng: một bên 7 chấm, một bên 3 + 4 chấm.', 'A level seesaw: 7 dots on one side, 3 + 4 dots on the other.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Cộng chưa chắc làm số lớn hơn. 5 + 0 vẫn bằng 5.', 'Adding does not always make a number bigger. 5 + 0 is still 5.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ở giữa: 7 gồm 3 và 4. Xung quanh: 2 + 3 chấm gộp lại, 4 quả bóng bay mất 1, hai bước nhảy đếm tiếp trên tia số, 5 + 0 = 5.', 'In the middle: 7 is 3 and 4. Around it: 2 + 3 dots put together, 4 balloons with 1 flying off, two hops counting on along a number line, 5 + 0 = 5.') },
        keyPoints: [
          { text: q('Cộng là gộp, thêm vào.', 'Adding is putting together.'), svg: kpAdd, alt: q('Hai con vịt và ba con vịt: 2 + 3 = 5.', 'Two ducks and three ducks: 2 + 3 = 5.') },
          { text: q('Trừ là bớt đi.', 'Subtracting is taking away.'), svg: kpSub, alt: q('Năm quả bóng, một quả bay mất: 5 − 1 = 4.', 'Five balloons, one flies off: 5 − 1 = 4.') },
          { text: q('Đếm tiếp từ số lớn.', 'Count on from the bigger number.'), svg: kpCountOn, alt: q('Ếch ở số 6 nhảy hai bước tới 7, 8.', 'A frog on 6 hops twice: 7, 8.') },
          { text: q('Đổi chỗ, vẫn bằng nhau.', 'Swap them: still the same.'), svg: kpSwap, alt: q('3 + 4 = 4 + 3', '3 + 4 = 4 + 3') },
          { text: q('Cộng, trừ 0: giữ nguyên.', 'Add or take away 0: no change.'), svg: kpZero, alt: q('5 + 0 = 5 và 5 − 0 = 5.', '5 + 0 = 5 and 5 − 0 = 5.') }
        ],
        links: [{ lesson: 'm1-part-whole', note: q('Biết 7 gồm 3 và 4 thì làm được cả phép cộng lẫn phép trừ.', 'Knowing 7 is 3 and 4 gives you both the additions and the subtractions.') }]
      },
      practice: {
        questions: [
          { id: 'p-swap-sub', type: 'mcq', kind: 'find-error',
            prompt: q('Bin viết 3 − 5 = 2. Bin đúng không?', 'Bin wrote 3 − 5 = 2. Is Bin right?'),
            figure: { svg: figSwapSlate, alt: q('Bảng con ghi 3 − 5 = 2. Dưới bảng là đĩa có ba quả táo.', 'A slate says 3 − 5 = 2. Below it, a plate with three apples.') },
            options: [
              { text: q('Sai rồi', 'No, it is wrong'), svg: markPic('3 − 5 = 2', false), alt: q('3 − 5 = 2 và dấu gạch chéo bên cạnh.', '3 − 5 = 2 with a cross beside it.'), correct: true, feedback: q('Đúng, Bin sai. Có 3 quả thì không bớt được 5 quả, nên 3 − 5 là sai.', 'Yes, Bin is wrong. With 3 apples you cannot take away 5, so 3 − 5 is wrong.') },
              { text: q('Đúng rồi', 'Yes, it is right'), svg: markPic('3 − 5 = 2', true), alt: q('3 − 5 = 2 và dấu tích bên cạnh.', '3 − 5 = 2 with a tick beside it.'), feedback: q('Có 3 quả thì không bớt được 5 quả, nên 3 − 5 là sai.', 'With 3 apples you cannot take away 5, so 3 − 5 is wrong.') }
            ],
            explain: q('Trong phép trừ, không đổi chỗ hai số được.', 'In a subtraction you cannot swap the two numbers.') },
          { id: 'p-plus-zero', type: 'mcq', kind: 'what-if',
            prompt: q('Bể có 6 con cá, thêm 0 con. Có mấy con?', '6 fish in the tank, add 0 fish. How many now?'),
            figure: { svg: figFish, alt: q('Bể có sáu con cá. Cái vợt bên cạnh trống, ghi số 0.', 'A tank with six fish. The net beside it is empty, marked 0.') },
            options: [
              { text: q('6 con', '6 fish'), svg: numPic(6), alt: q('Số 6 và sáu chấm.', 'The number 6 and six dots.'), correct: true, feedback: q('Đúng. Thêm 0 là không thêm con nào. 6 + 0 = 6.', 'Yes. Adding 0 adds no fish. 6 + 0 = 6.') },
              { text: q('7 con', '7 fish'), svg: numPic(7), alt: q('Số 7 và bảy chấm.', 'The number 7 and seven dots.'), feedback: q('Thêm 0 là không thêm gì. Cộng 0 thì số vẫn giữ nguyên, 6 + 0 = 6.', 'Adding 0 adds nothing. The number stays the same: 6 + 0 = 6.') }
            ],
            explain: q('Cộng với 0 hay trừ đi 0, số vẫn như cũ.', 'Add 0 or take away 0: the number does not change.') },
          { id: 'p-equals', type: 'mcq', kind: 'explain',
            prompt: q('Na viết 7 = 3 + 4. Na viết đúng không?', 'Na wrote 7 = 3 + 4. Is Na right?'),
            figure: { svg: figEqSlate, alt: q('Bảng con ghi 7 = 3 + 4. Dưới bảng: bảy chấm, rồi ba chấm và bốn chấm.', 'A slate says 7 = 3 + 4. Below: seven dots, then three dots and four dots.') },
            options: [
              { text: q('Đúng rồi', 'Yes, it is right'), svg: markPic('7 = 3 + 4', true), alt: q('7 = 3 + 4 và dấu tích bên cạnh.', '7 = 3 + 4 with a tick beside it.'), correct: true, feedback: q('Đúng. Hai bên đều là 7, nên viết 7 = 3 + 4 cũng được.', 'Yes. Both sides are 7, so 7 = 3 + 4 is fine.') },
              { text: q('Sai rồi', 'No, it is wrong'), svg: markPic('7 = 3 + 4', false), alt: q('7 = 3 + 4 và dấu gạch chéo bên cạnh.', '7 = 3 + 4 with a cross beside it.'), feedback: q('Dấu = chỉ nói hai bên bằng nhau. 7 và 3 + 4 bằng nhau, nên Na đúng.', 'The = sign only says both sides are the same. 7 and 3 + 4 are the same, so Na is right.') }
            ],
            explain: q('Dấu = đứng giữa hai thứ bằng nhau, bên nào trước cũng được.', 'The = sign sits between two equal things; either can come first.') },
          { id: 'p-family', type: 'mcq', kind: 'connect',
            prompt: q('7 gồm 3 và 4. Vậy 7 − 3 bằng mấy?', '7 is 3 and 4. So what is 7 − 3?'),
            figure: { svg: figFamily, alt: q('Sơ đồ: 7 ở trên, 3 và 4 ở dưới. Phép tính 7 − 3 = ?', 'A bond: 7 on top, 3 and 4 below. The sum 7 − 3 = ?') },
            options: [
              { text: q('Bằng 4', '4'), svg: numPic(4), alt: q('Số 4 và bốn chấm.', 'The number 4 and four dots.'), correct: true, feedback: q('Đúng. 7 gồm 3 và 4, bớt 3 thì còn 4.', 'Yes. 7 is 3 and 4: take away 3 and 4 are left.') },
              { text: q('Bằng 10', '10'), svg: numPic(10), alt: q('Số 10 và mười chấm.', 'The number 10 and ten dots.'), feedback: q('Bớt đi thì phải ít hơn 7. 7 gồm 3 và 4, nên 7 − 3 = 4.', 'Taking away must give less than 7. 7 is 3 and 4, so 7 − 3 = 4.') }
            ],
            explain: q('Biết 7 gồm 3 và 4 thì làm được cả cộng lẫn trừ.', 'Knowing 7 is 3 and 4 lets you add and subtract.') }
        ]
      },
      apply: {
        intro: q('Cộng, trừ quanh nhà nào.', 'Let us add and subtract around the house.'),
        questions: [
          { id: 'a-bus', type: 'mcq', kind: 'real-world',
            prompt: q('Xe có 5 người, lên thêm 3 người. Có mấy người?', '5 people are on the bus. 3 more get on. How many now?'),
            figure: { svg: figBus, alt: q('Xe buýt có năm người ngồi. Ba người nữa đang lên xe.', 'A bus with five people. Three more are getting on.') },
            options: [
              { text: q('8 người', '8 people'), svg: numPic(8), alt: q('Số 8 và tám chấm.', 'The number 8 and eight dots.'), correct: true, feedback: q('Đúng. Từ 5 đếm tiếp 6, 7, 8. 5 + 3 = 8.', 'Yes. From 5, count on 6, 7, 8. 5 + 3 = 8.') },
              { text: q('7 người', '7 people'), svg: numPic(7), alt: q('Số 7 và bảy chấm.', 'The number 7 and seven dots.'), feedback: q('Con đếm lại cả số 5 rồi. Từ 5 đếm tiếp 6, 7, 8.', 'You counted the 5 again. From 5, count on 6, 7, 8.') }
            ],
            explain: q('Thêm người lên xe thì làm phép cộng.', 'More people getting on: add.') },
          { id: 'a-sweets', type: 'mcq', kind: 'real-world',
            prompt: q('Bin có 9 cái kẹo, cho em 4 cái. Còn mấy cái?', 'Bin has 9 sweets and gives 4 to a little sister. How many are left?'),
            figure: { svg: figSweets, alt: q('Năm cái kẹo ở bên trái. Bốn cái kẹo trong khung được đưa cho em bé.', 'Five sweets on the left. Four sweets in a box go to the little sister.') },
            options: [
              { text: q('5 cái', '5 sweets'), svg: numPic(5), alt: q('Số 5 và năm chấm.', 'The number 5 and five dots.'), correct: true, feedback: q('Đúng. 9 − 4 = 5. Thử lại: 5 + 4 = 9.', 'Yes. 9 − 4 = 5. Check: 5 + 4 = 9.') },
              { text: q('6 cái', '6 sweets'), svg: numPic(6), alt: q('Số 6 và sáu chấm.', 'The number 6 and six dots.'), feedback: q('Cho đi 4 cái thì còn 5. Thử lại: 5 + 4 = 9.', 'Give away 4 and 5 are left. Check: 5 + 4 = 9.') }
            ],
            explain: q('Cho đi là bớt đi. Làm xong thì thử lại bằng phép cộng.', 'Giving away is taking away. Then check with an addition.') }
        ],
        mission: q('Con nghĩ một phép cộng về đồ chơi của mình, rồi kể cho bố mẹ nghe.', 'Make up an addition about your toys and tell it to your parents.')
      },
      review: {
        cards: [
          { id: 'c-add', front: q('Cộng là làm gì?', 'What is adding?'), back: q('Gộp lại hoặc thêm vào.', 'Putting together or adding more.'), figure: { svg: kpAdd, alt: q('2 + 3 = 5', '2 + 3 = 5') } },
          { id: 'c-sub', front: q('Trừ là làm gì?', 'What is subtracting?'), back: q('Bớt đi.', 'Taking away.') },
          { id: 'c-count-on', front: q('5 + 3, đếm tiếp thế nào?', '5 + 3: how do you count on?'), back: q('Từ 5 đếm tiếp 6, 7, 8.', 'From 5: 6, 7, 8.') },
          { id: 'c-swap', front: q('3 + 4 và 4 + 3 có bằng nhau không?', 'Are 3 + 4 and 4 + 3 the same?'), back: q('Bằng nhau, đều bằng 7.', 'Yes, both are 7.') },
          { id: 'c-family', front: q('Từ 3, 4, 7 viết được phép trừ nào?', 'Which subtractions do 3, 4 and 7 give?'), back: q('7 − 3 = 4 và 7 − 4 = 3.', '7 − 3 = 4 and 7 − 4 = 3.'), figure: { svg: chainFamily, alt: q('Bốn phép tính của 3, 4, 7.', 'The four sums of 3, 4 and 7.') } }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
