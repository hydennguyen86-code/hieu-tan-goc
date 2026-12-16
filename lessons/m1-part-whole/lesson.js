/* [Opus] m1-part-whole · Mấy và mấy: tách và gộp (grade 1, Toán). docs/LOP1-LOP2.md §3.3.
 * Based on the Toán 1 programme (GDPT 2018), topic "Các số từ 0 đến 10", "Mấy và mấy". CHỜ ĐỐI CHIẾU SGK: lesson
 * name, lesson number and wording ("7 gồm 5 và 2", "tách", "gộp", the split diagram) have not been checked against
 * the Kết nối tri thức book yet (no Toán 1 PDF in Book Source on 06/12/2026).
 * Written for a 6-year-old who cannot read yet: every screen is read aloud, every answer is one of two pictures.
 * Answer pictures are neutral (same colours for right and wrong): the picture never gives the answer away.
 * Counting rule used by the tests: every counted thing in a figure carries class "obj-<kind>" (obj-flower, obj-bead...).
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, onCircle = KL.svg.onCircle;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#2563eb', GREY = '#475569', PINK = '#f472b6', YELLOW = '#facc15';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function num(x, y, n, size, fill) { return T(x, y, String(n), String(n), { size: size || 34, weight: 800, fill: fill || INK }); }
  function row(n, x0, dx, y, draw) { var s = ''; for (var i = 0; i < n; i++) s += draw(x0 + i * dx, y, i); return s; }

  /* ---------- drawing kit (strings) ---------- */
  function flower(x, y, color, kind) {
    var s = '<g class="obj-flower obj-' + kind + '"><line x1="' + x + '" y1="' + (y + 8) + '" x2="' + x + '" y2="' + (y + 34) + '" stroke="#15803d" stroke-width="4"/>';
    for (var k = 0; k < 5; k++) { var p = onCircle(x, y, 9, k * 72); s += '<circle cx="' + p.x + '" cy="' + p.y + '" r="7" fill="' + color + '" stroke="#9d174d" stroke-width="1"/>'; }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#fb923c"/></g>';
  }
  function pink(x, y) { return flower(x, y, PINK, 'pink'); }
  function yellow(x, y) { return flower(x, y, YELLOW, 'yellow'); }
  /** split diagram: the whole on top, the two parts below (values may be '?') */
  function bond(cx, y, whole, a, b, r, dy, dx) {
    r = r || 28; dy = dy || 84; dx = dx || 60;
    var L = function (x2) { return '<line x1="' + cx + '" y1="' + (y + r) + '" x2="' + x2 + '" y2="' + (y + dy - r) + '" stroke="#64748b" stroke-width="4"/>'; };
    var C = function (x, yy, v, fill) { var sz = Math.max(22, Math.round(r * 1.2)); return '<circle cx="' + x + '" cy="' + yy + '" r="' + r + '" fill="' + fill + '" stroke="' + GREY + '" stroke-width="3"/>' + num(x, yy + Math.round(sz * 0.35), v, sz); };
    return '<g class="bond">' + L(cx - dx) + L(cx + dx) + C(cx, y, whole, '#fde68a') + C(cx - dx, y + dy, a, '#fff') + C(cx + dx, y + dy, b, '#fff') + '</g>';
  }
  /** a bead string: `left` red beads, a gap, `right` blue beads, starting at x0 */
  function beads(x0, y, left, right, r, gap) {
    r = r || 14; gap = gap == null ? r * 3 : gap;
    var end = x0 + (left + right) * 2 * r + gap;
    var s = '<line x1="' + (x0 - 12) + '" y1="' + y + '" x2="' + (end + 12) + '" y2="' + y + '" stroke="#64748b" stroke-width="3"/>';
    for (var i = 0; i < left; i++) s += '<circle class="obj-bead obj-left" cx="' + (x0 + r + i * 2 * r) + '" cy="' + y + '" r="' + (r - 1) + '" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>';
    for (var j = 0; j < right; j++) s += '<circle class="obj-bead obj-right" cx="' + (x0 + left * 2 * r + gap + r + j * 2 * r) + '" cy="' + y + '" r="' + (r - 1) + '" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/>';
    return s;
  }
  /** where the middle of each bead group is, for the numbers under a bead string */
  function beadMid(x0, left, right, r, gap) { r = r || 14; gap = gap == null ? r * 3 : gap; return { a: x0 + left * r, b: x0 + left * 2 * r + gap + right * r }; }
  function frame(x, y, n, c, color) {
    var s = '';
    for (var i = 0; i < 10; i++) {
      var cx = x + (i % 5) * c, cy = y + Math.floor(i / 5) * c;
      s += '<rect x="' + cx + '" y="' + cy + '" width="' + c + '" height="' + c + '" fill="#fff" stroke="#475569" stroke-width="2.5"/>';
      if (i < n) s += '<circle class="obj-dot" cx="' + (cx + c / 2) + '" cy="' + (cy + c / 2) + '" r="' + (c * 0.34) + '" fill="' + (color || BLUE) + '"/>';
    }
    return s;
  }
  /** answer picture: a big numeral and a small ten frame with the same number of dots */
  function numPic(n) { return pic(num(36, 78, n, 56) + frame(74, 38, n, 16)); }
  /** a hand, wrist at (x, y): `up` fingers raised (class obj-finger), the others folded (class obj-folded) */
  function hand(x, y, up) {
    var s = '<rect x="' + (x - 34) + '" y="' + (y - 62) + '" width="68" height="62" rx="18" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/>';
    var tops = [[-25, 12], [-8, 0], [9, 4], [25, 14]];
    tops.forEach(function (f, i) {
      var raised = i < up, len = raised ? 46 - f[1] : 0;
      s += '<rect class="' + (raised ? 'obj-finger' : 'obj-folded') + '" x="' + (x + f[0] - 7) + '" y="' + (y - 58 - len) + '" width="14" height="' + (len + 8) + '" rx="7" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/>';
    });
    var thumbUp = up >= 5;
    s += '<rect class="' + (thumbUp ? 'obj-finger' : 'obj-folded') + '" x="' + (x - 62) + '" y="' + (y - 44) + '" width="' + (thumbUp ? 36 : 18) + '" height="14" rx="7" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"' + (thumbUp ? ' transform="rotate(-35 ' + (x - 30) + ' ' + (y - 37) + ')"' : ' transform="translate(26 0)"') + '/>';
    return s;
  }
  function apple(x, y, r) {
    r = r || 16;
    return '<g class="obj-apple"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>' +
      '<path d="M' + x + ',' + (y - r + 2) + ' q2,-7 6,-9" stroke="#78350f" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
  }
  function plate(x, y, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="' + Math.round(w * 0.32) + '" fill="#fff" stroke="#64748b" stroke-width="3"/>'; }
  function candy(x, y) {
    return '<g class="obj-candy"><polygon points="' + (x - 8) + ',' + y + ' ' + (x - 16) + ',' + (y - 7) + ' ' + (x - 16) + ',' + (y + 7) + '" fill="#f9a8d4" stroke="#9d174d" stroke-width="2"/>' +
      '<polygon points="' + (x + 8) + ',' + y + ' ' + (x + 16) + ',' + (y - 7) + ' ' + (x + 16) + ',' + (y + 7) + '" fill="#f9a8d4" stroke="#9d174d" stroke-width="2"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="8" fill="#ec4899" stroke="#9d174d" stroke-width="2.5"/></g>';
  }
  function cake(x, y) { return '<g class="obj-cake"><rect x="' + (x - 13) + '" y="' + (y - 16) + '" width="26" height="18" rx="4" fill="#fdba74" stroke="#9a3412" stroke-width="2.5"/><rect x="' + (x - 13) + '" y="' + (y - 20) + '" width="26" height="7" rx="3" fill="#fbcfe8"/></g>'; }
  function box(x, y, w, h) { return '<rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="6" fill="#fef3c7" stroke="#a16207" stroke-width="3"/>'; }
  /** cakes packed in a box centred on (x, y), rows of 3 */
  function boxOf(x, y, n, w, h) {
    var s = box(x, y, w, h), rows = Math.ceil(n / 3);
    for (var i = 0; i < n; i++) { var r = Math.floor(i / 3), inRow = Math.min(3, n - r * 3), c = i % 3; s += cake(x + (c - (inRow - 1) / 2) * 30, y + 8 + (r - (rows - 1) / 2) * 26); }
    return s;
  }
  function chair(x, y, kidColor) {
    var s = '<g class="obj-chair"><rect x="' + (x + 8) + '" y="' + (y - 30) + '" width="7" height="40" rx="2" fill="#b45309"/>' +
      '<rect x="' + (x - 16) + '" y="' + (y + 4) + '" width="32" height="7" rx="2" fill="#d97706" stroke="#92400e" stroke-width="2"/>' +
      '<path d="M' + (x - 13) + ',' + (y + 11) + ' v18 M' + (x + 13) + ',' + (y + 11) + ' v18" stroke="#92400e" stroke-width="4"/></g>';
    if (kidColor) s += '<g class="obj-kid"><rect x="' + (x - 12) + '" y="' + (y - 18) + '" width="22" height="28" rx="9" fill="' + kidColor + '" stroke="#92400e" stroke-width="2.5"/>' +
      '<circle cx="' + (x - 1) + '" cy="' + (y - 30) + '" r="11" fill="#fcd9b6" stroke="#9a3412" stroke-width="2.5"/><path d="M' + (x - 12) + ',' + (y - 33) + ' q11,-13 22,0" fill="#1e293b"/></g>';
    return s;
  }
  function L(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>'; }

  /* ---------- figures ---------- */
  function vase(x, y) { return '<path d="M' + (x - 34) + ',' + y + ' h68 l-10,60 h-48 z" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/>'; }
  var figHook = card(row(4, 50, 44, 46, pink) + row(3, 226, 44, 46, pink) + vase(110, 140) + vase(290, 140), 220);
  /** mini answer rows: grey dots split into two groups by a bar */
  function splitRow(y, a, b) {
    var s = '', x = 22;
    for (var i = 0; i < a; i++) { s += '<circle cx="' + x + '" cy="' + y + '" r="7" fill="#94a3b8"/>'; x += 17; }
    s += '<line x1="' + (x + 1) + '" y1="' + (y - 11) + '" x2="' + (x + 1) + '" y2="' + (y + 11) + '" stroke="' + INK + '" stroke-width="3"/>'; x += 19;
    for (var j = 0; j < b; j++) { s += '<circle cx="' + x + '" cy="' + y + '" r="7" fill="#94a3b8"/>'; x += 17; }
    return s;
  }

  var chainFive = card(row(5, 40, 46, 70, pink) + row(2, 300, 46, 70, yellow) + num(132, 170, 5, 40) + num(323, 170, 2, 40), 210);
  var chainBond = card(bond(200, 50, 7, 5, 2, 34, 110, 90), 220);
  var chainFour = card(row(4, 40, 46, 70, pink) + row(3, 256, 46, 70, yellow) + num(109, 170, 4, 40) + num(302, 170, 3, 40), 210);

  var figHands = card(hand(120, 200, 5) + '<g transform="translate(580 0) scale(-1 1)">' + hand(290, 200, 2) + '</g>', 220);

  function dotGroup(cx, y, n, color, cls) {   // n dots in rows of 3 centred on cx
    var s = '';
    for (var i = 0; i < n; i++) { var r = Math.floor(i / 3), inRow = Math.min(3, n - r * 3); s += '<circle class="obj-dot' + (cls ? ' obj-' + cls : '') + '" cx="' + (cx + ((i % 3) - (inRow - 1) / 2) * 26) + '" cy="' + (y + r * 26) + '" r="10" fill="' + color + '"/>'; }
    return s;
  }
  var chainJoin = card(dotGroup(90, 150, 5, PINK, 'pink') + dotGroup(310, 150, 2, '#eab308', 'yellow') +
    arrow(120, 138, 168, 96, GREY, 5) + arrow(282, 138, 236, 96, GREY, 5) +
    '<rect x="128" y="20" width="144" height="72" rx="14" fill="#fff" stroke="' + GREY + '" stroke-width="3"/>' +
    '<g class="joined">' + dotGroup(176, 44, 5, PINK).replace(/obj-dot/g, 'obj-dot obj-joined') + '</g>' +
    row(2, 236, 22, 70, function (x, y) { return '<circle class="obj-dot obj-joined" cx="' + x + '" cy="' + y + '" r="10" fill="#eab308"/>'; }), 220);
  var chainSwap = card(bond(100, 46, 7, 5, 2, 28, 100, 52) + bond(300, 46, 7, 2, 5, 28, 100, 52), 210);

  var chainZero = card(beads(60, 90, 7, 0, 18, 64) + num(186, 170, 7, 44) + num(352, 170, 0, 44, RED), 210);
  var tenMid = beadMid(30, 6, 4, 15, 40);
  var chainTen = card(beads(30, 90, 6, 4, 15, 40) + num(tenMid.a, 170, 6, 44) + num(tenMid.b, 170, 4, 44), 210);

  var figTen = card(frame(30, 60, 8, 44) + bond(330, 40, 10, 8, '?', 26, 100, 40), 220);

  var figSummary = (function () {
    var s = bond(200, 196, 7, 5, 2, 26, 74, 44);
    s += beads(30, 40, 6, 1, 10, 22) + beads(30, 80, 4, 3, 10, 22) + T(95, 138, 'nhiều cách', 'many ways', { size: 26, weight: 800 });
    s += dotGroup(268, 40, 2, PINK) + dotGroup(340, 40, 2, '#eab308') + arrow(305, 62, 305, 96, GREY, 4) + T(305, 138, 'gộp lại', 'join', { size: 26, weight: 800 });
    s += beads(28, 318, 5, 0, 11, 20) + T(80, 364, '5 và 0', '5 and 0', { size: 26, weight: 800 });
    s += beads(236, 318, 6, 4, 7, 10) + T(311, 364, '6 và 4 → 10', '6 and 4 → 10', { size: 26, weight: 800 });   // no + or = before the adding lesson
    return card(s, 400);
  })();

  /* key point cards */
  var kpWays = card(beads(60, 60, 5, 2, 16, 40) + beads(60, 126, 4, 3, 16, 40), 180);
  var kpJoin = card(dotGroup(70, 40, 5, PINK) + dotGroup(70, 140, 2, '#eab308') + arrow(118, 64, 206, 84, GREY, 5) + arrow(108, 138, 206, 106, GREY, 5) +   // no + or = before the adding lesson
    '<rect x="222" y="40" width="140" height="100" rx="16" fill="#fff" stroke="' + GREY + '" stroke-width="3"/>' + num(292, 112, 7, 64), 180);
  var kpSwap = card(bond(110, 34, 7, 5, 2, 26, 92, 54) + bond(290, 34, 7, 2, 5, 26, 92, 54), 180);
  var kpZero = card(beads(70, 70, 5, 0, 18, 60) + num(160, 146, 5, 40) + num(320, 146, 0, 40, RED), 180);
  var kpTen = card(beads(30, 70, 6, 4, 15, 40) + num(tenMid.a, 146, 6, 40) + num(tenMid.b, 146, 4, 40), 180);

  /* practice / apply figures */
  var figBin = card(beads(68, 50, 6, 0, 22, 0) + bond(200, 112, 6, 3, 3, 24, 74, 60), 230);
  var figPlates = card(plate(100, 124, 88) + (row(3, 62, 38, 112, candy) + row(2, 81, 38, 136, candy)).replace(/obj-candy/g, 'obj-candy obj-plate1') + plate(290, 124, 72) + row(3, 252, 38, 122, candy).replace(/obj-candy/g, 'obj-candy obj-plate2') +
    arrow(120, 156, 172, 190, GREY, 4) + arrow(270, 156, 212, 190, GREY, 4) + num(190, 212, '?', 34, BLUE), 225);
  var figZero = card(beads(70, 60, 5, 0, 20, 70) + bond(200, 116, 5, 5, '?', 24, 74, 70), 230);
  var figApples = card(plate(100, 130, 98) + row(4, 40, 40, 118, function (x, y) { return apple(x, y); }) + plate(295, 130, 80) + row(3, 255, 40, 118, function (x, y) { return apple(x, y); }), 200);   // apples apart: the child counts each once
  var figCakes = card(row(6, 60, 56, 50, cake) + box(110, 150, 120, 70) + box(290, 150, 120, 70), 210);
  var COLORS = ['#fbbf24', '#a78bfa', '#34d399', '#f472b6', '#60a5fa', '#fb923c'];
  var figChairs = card((function () {
    var s = '';
    for (var i = 0; i < 10; i++) s += chair(60 + (i % 5) * 70, 80 + Math.floor(i / 5) * 100, i < 6 ? COLORS[i] : null);
    return s;
  })(), 230);

  var lesson = {
    id: 'm1-part-whole',
    version: 2,
    minutes: 15,
    summary: q('Cắm 7 bông hoa vào hai lọ, có mấy cách?', 'How many ways can 7 flowers go into two vases?'),
    terms: [
      { vi: 'tách', en: 'split' },
      { vi: 'gộp', en: 'put together' },
      { vi: 'gồm', en: 'is made of' },
      { vi: 'phần', en: 'part' },
      { vi: 'sơ đồ tách – gộp', en: 'number bond' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'HIỂU BÀI – KÍCH HOẠT TƯ DUY', verified: '2026-12-16',
        title: { vi: 'Tách gộp bọ rùa, bóng, ngón tay và hạt đậu ở nhà', en: 'Split and join objects, fingers, and beans at home' },
        url: 'https://www.youtube.com/watch?v=VCu83fgx5k4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Tìm hiểu mấy và mấy trong phạm vi 10', en: 'Explore number bonds within 10' },
        url: 'https://www.youtube.com/watch?v=kHTLlTVEOTo' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Xem tranh nói cách tách và gộp số qua sơ đồ', en: 'Split and join numbers with picture diagrams' },
        url: 'https://www.youtube.com/watch?v=3T0DMkNhs7A' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Tách số bằng tiếng Anh', 'Number bonds for kids'), url: searchUrl('number bonds for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Bin có 7 bông hoa và hai cái lọ.', 'Bin has 7 flowers and two vases.'),
        figure: { svg: figHook, alt: q('Bảy bông hoa hồng ở trên, hai cái lọ trống ở dưới.', 'Seven pink flowers on top, two empty vases below.') },
        prompt: q('Cắm 7 bông vào hai lọ. Có mấy cách cắm?', 'Put 7 flowers in two vases. How many ways are there?'),
        options: [
          { text: q('Nhiều cách', 'Many ways'), svg: pic(splitRow(30, 6, 1) + splitRow(60, 5, 2) + splitRow(90, 4, 3)), alt: q('Ba hàng chấm, mỗi hàng chia hai phần một kiểu khác.', 'Three rows of dots, each split in two a different way.') },
          { text: q('Chỉ một cách', 'Only one way'), svg: pic(splitRow(60, 4, 3)), alt: q('Một hàng chấm chia hai phần.', 'One row of dots split in two.') }
        ],
        answer: 0,
        reveal: q('Có nhiều cách: 6 và 1, 5 và 2, 4 và 3…', 'Many ways: 6 and 1, 5 and 2, 4 and 3…')
      },
      explore: {
        intro: q('Con chạm vào hạt để chuyển sang bên kia.', 'Tap a bead to move it to the other side.'),
        widget: 'm1-part-whole/split',
        tasks: [
          { id: 'split', text: q('Chuyển hạt, nghe máy đọc "7 gồm mấy và mấy".', 'Move a bead and hear "7 is … and …".'), auto: true },
          { id: 'all', text: q('Tìm hết các cách tách một số.', 'Find every way to split one number.'), auto: true },
          { id: 'zero', text: q('Dồn hết hạt về một bên.', 'Move all the beads to one side.'), auto: true },
          { id: 'ten', text: q('Chọn dây 10 hạt rồi tách ra.', 'Pick the string of 10 beads and split it.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Tách số 7', 'Splitting 7'), items: [
            { text: q('7 gồm 5 và 2.', '7 is 5 and 2.'), svg: chainFive, alt: q('Năm bông hoa hồng và hai bông hoa vàng, số 5 và số 2.', 'Five pink flowers and two yellow ones, the numbers 5 and 2.') },
            { text: q('Số 7 ở trên, hai phần ở dưới.', 'The 7 on top, the two parts below.'), svg: chainBond, alt: q('Sơ đồ tách gộp: 7 ở trên, 5 và 2 ở dưới.', 'A number bond: 7 on top, 5 and 2 below.') },
            { text: q('7 cũng gồm 4 và 3.', '7 is also 4 and 3.'), svg: chainFour, alt: q('Bốn bông hoa hồng và ba bông hoa vàng, số 4 và số 3.', 'Four pink flowers and three yellow ones, the numbers 4 and 3.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Không phải chỉ có một cách tách. 7 gồm 6 và 1, 5 và 2, 4 và 3.', 'There is more than one way to split. 7 is 6 and 1, 5 and 2, 4 and 3.') },
          { type: 'check', question: {
            id: 'w-hands', type: 'mcq', prompt: q('Gập 3 ngón tay. Còn mấy ngón giơ lên?', 'Fold 3 fingers down. How many are still up?'),
            figure: { svg: figHands, alt: q('Hai bàn tay. Tay trái giơ cả năm ngón. Tay phải gập ba ngón.', 'Two hands. The left hand shows all five fingers. The right hand has three folded down.') },
            options: [
              { text: q('7 ngón', '7 fingers'), svg: numPic(7), alt: q('Số 7 và bảy chấm.', 'The number 7 and seven dots.'), correct: true, feedback: q('Đúng. 10 ngón gập 3, còn 7. 10 gồm 7 và 3.', 'Yes. 10 fingers, 3 folded, 7 up. 10 is 7 and 3.') },
              { text: q('6 ngón', '6 fingers'), svg: numPic(6), alt: q('Số 6 và sáu chấm.', 'The number 6 and six dots.'), feedback: q('Con đếm lại ngón đang giơ. Tay trái 5 ngón, đếm tiếp 6, 7.', 'Count the raised fingers again. 5 on the left hand, then 6, 7.') }
            ],
            explain: q('Mười ngón tay tách thành ngón giơ lên và ngón gập xuống.', 'Ten fingers split into fingers up and fingers folded.')
          } },
          { type: 'chain', title: q('Gộp lại', 'Putting together'), items: [
            { text: q('Gộp 5 và 2 lại được 7.', 'Put 5 and 2 together: 7.'), svg: chainJoin, alt: q('Năm chấm hồng và hai chấm vàng, mũi tên gộp vào một hộp có bảy chấm.', 'Five pink dots and two yellow dots; arrows put them in one box with seven dots.') },
            { text: q('Đổi chỗ, 2 và 5 vẫn được 7.', 'Swap them: 2 and 5 still make 7.'), svg: chainSwap, alt: q('Hai sơ đồ tách gộp: 7 gồm 5 và 2, 7 gồm 2 và 5.', 'Two number bonds: 7 is 5 and 2, 7 is 2 and 5.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Tách ra không làm mất bông nào. Gộp lại vẫn đủ 7 bông.', 'Splitting does not lose a flower. Put back together, there are still 7.') },
          { type: 'chain', title: q('Số 0 và số 10', 'Zero and ten'), items: [
            { text: q('7 gồm 7 và 0.', '7 is 7 and 0.'), svg: chainZero, alt: q('Dây bảy hạt, cả bảy hạt ở bên trái, bên phải không có hạt nào: 7 và 0.', 'A string of seven beads, all on the left, none on the right: 7 and 0.') },
            { text: q('10 gồm 6 và 4.', '10 is 6 and 4.'), svg: chainTen, alt: q('Dây mười hạt: sáu hạt đỏ và bốn hạt xanh.', 'A string of ten beads: six red and four blue.') }
          ] },
          { type: 'check', question: {
            id: 'w-ten', type: 'mcq', prompt: q('10 gồm 8 và mấy?', '10 is 8 and what?'),
            figure: { svg: figTen, alt: q('Khung mười ô có tám chấm, còn ô trống. Sơ đồ: 10 ở trên, 8 và dấu hỏi ở dưới.', 'A ten frame with eight dots and some empty cells. A bond: 10 on top, 8 and a question mark below.') },
            options: [
              { text: q('8 và 2', '8 and 2'), svg: pic(bond(80, 30, 10, 8, 2, 20, 60, 40)), alt: q('Sơ đồ: 10 gồm 8 và 2.', 'A bond: 10 is 8 and 2.'), correct: true, feedback: q('Đúng. Khung có 8 chấm, còn 2 ô trống. 10 gồm 8 và 2.', 'Yes. 8 dots and 2 empty cells. 10 is 8 and 2.') },
              { text: q('8 và 3', '8 and 3'), svg: pic(bond(80, 30, 10, 8, 3, 20, 60, 40)), alt: q('Sơ đồ: 10 gồm 8 và 3.', 'A bond: 10 is 8 and 3.'), feedback: q('Con đếm số ô trống trong khung. Chỉ còn 2 ô, nên 10 gồm 8 và 2.', 'Count the empty cells. There are only 2, so 10 is 8 and 2.') }
            ],
            explain: q('Khung mười ô: số chấm và số ô trống gộp lại là 10.', 'In a ten frame, the dots and the empty cells make 10.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Ở giữa: 7 gồm 5 và 2. Xung quanh: nhiều cách tách, gộp lại, 5 và 0, 6 và 4 được 10.', 'In the middle: 7 is 5 and 2. Around it: many ways to split, putting together, 5 and 0, 6 and 4 make 10.') },
        keyPoints: [
          { text: q('Một số, nhiều cách tách.', 'One number, many ways to split.'), svg: kpWays, alt: q('Hai dây bảy hạt: 5 và 2, 4 và 3.', 'Two strings of seven beads: 5 and 2, 4 and 3.') },
          { text: q('Gộp lại vẫn đủ số.', 'Put back together, nothing is lost.'), svg: kpJoin, alt: q('Năm chấm và hai chấm gộp lại được 7.', 'Five dots and two dots make 7.') },
          { text: q('Đổi chỗ, vẫn vậy.', 'Swap the parts: the same.'), svg: kpSwap, alt: q('7 gồm 5 và 2, 7 gồm 2 và 5.', '7 is 5 and 2, 7 is 2 and 5.') },
          { text: q('0 cũng là một phần.', '0 can be a part too.'), svg: kpZero, alt: q('Dây năm hạt, tất cả ở bên trái: 5 và 0.', 'Five beads, all on the left: 5 and 0.') },
          { text: q('6 và 4 được 10.', '6 and 4 make 10.'), svg: kpTen, alt: q('Dây mười hạt: sáu hạt đỏ, bốn hạt xanh.', 'Ten beads: six red, four blue.') }
        ],
        links: [{ lesson: 'm1-numbers-10', note: q('Muốn biết mỗi phần có mấy thì con đếm, mỗi vật một lần.', 'To know how many are in each part, count each thing once.') }]
      },
      practice: {
        questions: [
          { id: 'p-one-way', type: 'mcq', kind: 'find-error',
            prompt: q('Bin nói 6 chỉ tách được thành 3 và 3. Đúng không?', 'Bin says 6 can only be split into 3 and 3. Is that right?'),
            figure: { svg: figBin, alt: q('Dây sáu hạt. Sơ đồ của Bin: 6 gồm 3 và 3.', 'A string of six beads. Bin\'s bond: 6 is 3 and 3.') },
            options: [
              { text: q('Sai, còn cách khác', 'No, there are others'), svg: pic(bond(40, 26, 6, 5, 1, 14, 58, 20) + bond(120, 26, 6, 4, 2, 14, 58, 20)), alt: q('Hai sơ đồ: 6 gồm 5 và 1, 6 gồm 4 và 2.', 'Two bonds: 6 is 5 and 1, 6 is 4 and 2.'), correct: true, feedback: q('Đúng. 6 còn gồm 5 và 1, 4 và 2, 6 và 0.', 'Yes. 6 is also 5 and 1, 4 and 2, 6 and 0.') },
              { text: q('Đúng rồi', 'Yes, that is right'), svg: pic(bond(80, 26, 6, 3, 3, 18, 60, 40)), alt: q('Sơ đồ: 6 gồm 3 và 3.', 'A bond: 6 is 3 and 3.'), feedback: q('6 tách được nhiều cách: 5 và 1, 4 và 2, 3 và 3.', '6 splits many ways: 5 and 1, 4 and 2, 3 and 3.') }
            ],
            explain: q('Một số tách được thành hai phần theo nhiều cách.', 'A number can be split into two parts in many ways.') },
          { id: 'p-join-back', type: 'mcq', kind: 'what-if',
            prompt: q('Tách 8 kẹo ra hai đĩa rồi gộp lại. Có mấy kẹo?', 'Split 8 sweets onto two plates, then put them back. How many?'),
            figure: { svg: figPlates, alt: q('Một đĩa có năm cái kẹo, một đĩa có ba cái kẹo. Mũi tên gộp lại, dấu hỏi.', 'One plate with five sweets, one with three. Arrows join them: a question mark.') },
            options: [
              { text: q('8 cái', '8 sweets'), svg: numPic(8), alt: q('Số 8 và tám chấm.', 'The number 8 and eight dots.'), correct: true, feedback: q('Đúng. Tách ra không mất cái nào, gộp lại vẫn đủ 8.', 'Yes. Nothing is lost by splitting: back together it is 8.') },
              { text: q('Ít hơn 8', 'Fewer than 8'), svg: pic(T(80, 80, '< 8', '< 8', { size: 56, weight: 800, fill: INK })), alt: q('Bé hơn 8.', 'Less than 8.'), feedback: q('Không mất cái kẹo nào cả. 5 và 3 gộp lại vẫn là 8.', 'No sweet goes missing. 5 and 3 together are still 8.') }
            ],
            explain: q('Tách ra rồi gộp lại thì được đúng số lúc đầu.', 'Split, then put back: you get the number you started with.') },
          { id: 'p-zero', type: 'mcq', kind: 'explain',
            prompt: q('5 gồm 5 và mấy?', '5 is 5 and what?'),
            figure: { svg: figZero, alt: q('Dây năm hạt, cả năm hạt ở bên trái. Sơ đồ: 5 ở trên, 5 và dấu hỏi ở dưới.', 'Five beads, all on the left. A bond: 5 on top, 5 and a question mark below.') },
            options: [
              { text: q('5 và 0', '5 and 0'), svg: pic(bond(80, 26, 5, 5, 0, 18, 60, 40)), alt: q('Sơ đồ: 5 gồm 5 và 0.', 'A bond: 5 is 5 and 0.'), correct: true, feedback: q('Đúng. Một bên có 5 hạt, bên kia không có hạt nào, là 0.', 'Yes. One side has 5 beads, the other has none: 0.') },
              { text: q('Không tách được', 'It cannot be split'), svg: pic(beads(22, 60, 5, 0, 12, 0)), alt: q('Dây năm hạt.', 'A string of five beads.'), feedback: q('Vẫn tách được. Một phần có thể là 0, vậy 5 gồm 5 và 0.', 'It can. A part can be 0, so 5 is 5 and 0.') }
            ],
            explain: q('Số 0 cũng làm được một phần.', 'Zero can be one of the parts.') },
          { id: 'p-count', type: 'mcq', kind: 'connect',
            prompt: q('Đếm táo ở hai đĩa. Gộp lại có mấy quả?', 'Count the apples on both plates. How many together?'),
            figure: { svg: figApples, alt: q('Một đĩa có bốn quả táo, một đĩa có ba quả táo.', 'One plate with four apples, one with three.') },
            options: [
              { text: q('7 quả', '7 apples'), svg: numPic(7), alt: q('Số 7 và bảy chấm.', 'The number 7 and seven dots.'), correct: true, feedback: q('Đúng. Đếm hết hai đĩa, mỗi quả một lần, được 7 quả.', 'Yes. Count both plates, each apple once: 7.') },
              { text: q('6 quả', '6 apples'), svg: numPic(6), alt: q('Số 6 và sáu chấm.', 'The number 6 and six dots.'), feedback: q('Con đếm lại, mỗi quả một lần. 4 và 3 gộp lại được 7.', 'Count again, each apple once. 4 and 3 together make 7.') }
            ],
            explain: q('Đếm mỗi quả một lần thì biết gộp lại có mấy quả.', 'Count each apple once to know how many there are together.') }
        ]
      },
      apply: {
        intro: q('Tách và gộp đồ vật quanh con nào.', 'Let us split and join things around you.'),
        questions: [
          { id: 'a-cakes', type: 'mcq', kind: 'real-world',
            prompt: q('Có 6 cái bánh, xếp vào hai hộp. Cách nào đúng?', '6 cakes go into two boxes. Which way is right?'),
            figure: { svg: figCakes, alt: q('Sáu cái bánh ở trên, hai cái hộp trống ở dưới.', 'Six cakes on top, two empty boxes below.') },
            options: [
              { text: q('4 và 2', '4 and 2'), svg: pic('<g transform="translate(4 0) scale(0.6)">' + boxOf(70, 100, 4, 110, 80) + boxOf(190, 100, 2, 110, 80) + '</g>'), alt: q('Một hộp 4 cái bánh, một hộp 2 cái bánh.', 'One box with 4 cakes, one with 2.'), correct: true, feedback: q('Đúng. 4 cái và 2 cái gộp lại là 6 cái.', 'Yes. 4 cakes and 2 cakes make 6.') },
              { text: q('4 và 3', '4 and 3'), svg: pic('<g transform="translate(4 0) scale(0.6)">' + boxOf(70, 100, 4, 110, 80) + boxOf(190, 100, 3, 110, 80) + '</g>'), alt: q('Một hộp 4 cái bánh, một hộp 3 cái bánh.', 'One box with 4 cakes, one with 3.'), feedback: q('4 và 3 gộp lại là 7, nhiều hơn 6 cái bánh. Phải là 4 và 2.', '4 and 3 make 7, more than the 6 cakes. It must be 4 and 2.') }
            ],
            explain: q('Hai phần gộp lại phải đúng bằng số bánh.', 'The two parts together must be exactly the number of cakes.') },
          { id: 'a-chairs', type: 'mcq', kind: 'real-world',
            prompt: q('Có 10 cái ghế, 6 bạn đã ngồi. Còn mấy ghế trống?', '10 chairs, 6 children sitting. How many chairs are empty?'),
            figure: { svg: figChairs, alt: q('Mười cái ghế xếp hai hàng. Sáu ghế có bạn ngồi.', 'Ten chairs in two rows. Six have a child on them.') },
            options: [
              { text: q('4 ghế', '4 chairs'), svg: numPic(4), alt: q('Số 4 và bốn chấm.', 'The number 4 and four dots.'), correct: true, feedback: q('Đúng. 10 gồm 6 và 4, nên còn 4 ghế trống.', 'Yes. 10 is 6 and 4, so 4 chairs are empty.') },
              { text: q('5 ghế', '5 chairs'), svg: numPic(5), alt: q('Số 5 và năm chấm.', 'The number 5 and five dots.'), feedback: q('Con đếm lại các ghế không có bạn ngồi. 10 gồm 6 và 4.', 'Count the chairs with nobody on them again. 10 is 6 and 4.') }
            ],
            explain: q('Biết 10 gồm 6 và 4 thì tìm ra ngay số ghế trống.', 'Knowing 10 is 6 and 4 tells you the empty chairs at once.') }
        ],
        mission: q('Con lấy 7 hạt đậu, chia vào hai tay. Con tìm được mấy cách?', 'Take 7 beans and share them between your two hands. How many ways can you find?')
      },
      review: {
        cards: [
          { id: 'c-five-two', front: q('7 gồm 5 và mấy?', '7 is 5 and what?'), back: q('7 gồm 5 và 2.', '7 is 5 and 2.'), figure: { svg: chainBond, alt: q('Sơ đồ: 7 gồm 5 và 2.', 'A bond: 7 is 5 and 2.') } },
          { id: 'c-ways', front: q('Số 7 có mấy cách tách?', 'How many ways can 7 be split?'), back: q('Nhiều cách: 6 và 1, 5 và 2, 4 và 3.', 'Many: 6 and 1, 5 and 2, 4 and 3.') },
          { id: 'c-back', front: q('Tách ra rồi gộp lại thì sao?', 'Split, then put back together: what happens?'), back: q('Vẫn đủ như lúc đầu.', 'You have just as many as at the start.') },
          { id: 'c-zero', front: q('5 gồm 5 và mấy?', '5 is 5 and what?'), back: q('5 gồm 5 và 0.', '5 is 5 and 0.'), figure: { svg: kpZero, alt: q('Dây năm hạt, tất cả ở bên trái.', 'Five beads, all on the left.') } },
          { id: 'c-ten', front: q('10 gồm 6 và mấy?', '10 is 6 and what?'), back: q('10 gồm 6 và 4.', '10 is 6 and 4.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
