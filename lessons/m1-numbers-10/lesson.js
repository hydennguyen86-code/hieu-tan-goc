/* [Opus] m1-numbers-10 · Đếm đến 10 (grade 1, Toán). Sample lesson for grades 1–2 (docs/LOP1-LOP2.md).
 * Based on the Toán 1 programme (GDPT 2018), topic "Các số từ 0 đến 10". CHỜ ĐỐI CHIẾU SGK: lesson name, lesson
 * number and wording ("Các số 0, 1, 2…", "khung mười ô"?) have not been checked against the Kết nối tri thức book yet.
 * Written for a 6-year-old who cannot read yet: every screen is read aloud, every answer is one of two pictures.
 * Counting rule used by the tests: every counted thing in a figure carries class "obj-<kind>" (obj-apple, obj-dot...).
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, onCircle = KL.svg.onCircle;
  var INK = '#1e293b', RED = '#dc2626', GREEN = '#15803d', BLUE = '#2563eb';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }

  /* ---------- drawing kit (strings) ---------- */
  function apple(x, y, r) {
    r = r || 20;
    return '<g class="obj-apple"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>' +
      '<path d="M' + x + ',' + (y - r + 2) + ' q2,-8 7,-11" stroke="#78350f" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="' + (x + 9) + '" cy="' + (y - r - 3) + '" rx="7" ry="4" fill="#22c55e"/></g>';
  }
  function num(x, y, n, size, fill) { return T(x, y, String(n), String(n), { size: size || 30, weight: 800, fill: fill || INK }); }
  function star(x, y, r) {
    var pts = [];
    for (var i = 0; i < 10; i++) { var p = onCircle(x, y, i % 2 ? r * 0.45 : r, i * 36); pts.push(p.x + ',' + p.y); }
    return '<polygon class="obj-star" points="' + pts.join(' ') + '" fill="#facc15" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>';
  }
  function smallFlower(x, y) { return '<g transform="translate(' + x + ' ' + y + ') scale(0.5)">' + flower(0, 0) + '</g>'; }
  function flower(x, y) {
    var s = '<g class="obj-flower"><line x1="' + x + '" y1="' + (y + 8) + '" x2="' + x + '" y2="' + (y + 34) + '" stroke="#15803d" stroke-width="4"/>';
    for (var k = 0; k < 5; k++) { var p = onCircle(x, y, 9, k * 72); s += '<circle cx="' + p.x + '" cy="' + p.y + '" r="7" fill="#f472b6"/>'; }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#facc15"/></g>';
  }
  function spoon(x, y, deg) {
    deg = deg == null ? -20 : deg;
    return '<g class="obj-spoon" transform="rotate(' + deg + ' ' + x + ' ' + y + ')"><ellipse cx="' + x + '" cy="' + (y - 22) + '" rx="10" ry="14" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>' +
      '<rect x="' + (x - 3) + '" y="' + (y - 9) + '" width="6" height="34" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/></g>';
  }
  function plate(x, y, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (w || 60) + '" ry="' + Math.round((w || 60) * 0.32) + '" fill="#fff" stroke="#64748b" stroke-width="3"/>'; }
  function nest(x, y, w) {
    w = w || 76;
    return '<g class="obj-nest"><path d="M' + (x - w) + ',' + y + ' Q' + x + ',' + (y + 52) + ' ' + (x + w) + ',' + y + ' Z" fill="#b45309" stroke="#78350f" stroke-width="3"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="18" fill="#fef3c7" stroke="#78350f" stroke-width="3"/>' +
      // twigs: crossed on the bowl and sticking out of the rim, so it reads as a nest and not a dish
      [[-0.95, 4, -0.45, 30], [-0.6, 14, -0.05, 40], [-0.2, 20, 0.35, 34], [0.15, 38, 0.6, 14], [0.45, 30, 0.95, 4], [-0.5, 32, 0.1, 18], [-1.12, -14, -0.7, 14], [1.12, -14, 0.7, 14], [-0.8, -26, -0.55, -8], [0.8, -26, 0.55, -8]]
        .map(function (k) { return '<path d="M' + Math.round(x + k[0] * w) + ',' + (y + k[1]) + ' L' + Math.round(x + k[2] * w) + ',' + (y + k[3]) + '" stroke="#451a03" stroke-width="3" stroke-linecap="round" fill="none"/>'; }).join('') + '</g>';
  }
  function cake(x, y) { return '<g class="obj-cake"><rect x="' + (x - 16) + '" y="' + (y - 22) + '" width="32" height="22" rx="4" fill="#fdba74" stroke="#9a3412" stroke-width="3"/><rect x="' + (x - 16) + '" y="' + (y - 26) + '" width="32" height="8" rx="4" fill="#fbcfe8"/></g>'; }
  function bowl(x, y) { return '<path d="M' + (x - 26) + ',' + y + ' Q' + x + ',' + (y + 34) + ' ' + (x + 26) + ',' + y + ' Z" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="3"/>'; }
  /** ten frame at (x, y), cell size c, n dots (class obj-dot) filled from the top-left */
  function frame(x, y, n, c, color) {
    var s = '';
    for (var i = 0; i < 10; i++) {
      var cx = x + (i % 5) * c, cy = y + Math.floor(i / 5) * c;
      s += '<rect x="' + cx + '" y="' + cy + '" width="' + c + '" height="' + c + '" fill="#fff" stroke="#475569" stroke-width="2.5"/>';
      if (i < n) s += '<circle class="obj-dot" cx="' + (cx + c / 2) + '" cy="' + (cy + c / 2) + '" r="' + (c * 0.34) + '" fill="' + (color || BLUE) + '"/>';
    }
    return s;
  }
  /** a hand, wrist at (x, y): `up` fingers raised (class obj-finger), the others folded */
  function hand(x, y, up) {
    var s = '<rect x="' + (x - 34) + '" y="' + (y - 62) + '" width="68" height="62" rx="18" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/>';
    var tops = [[-25, 12], [-8, 0], [9, 4], [25, 14]];   // index, middle, ring, little: x offset, how much shorter
    tops.forEach(function (f, i) {
      var raised = i < up, len = raised ? 46 - f[1] : 0;
      s += '<rect' + (raised ? ' class="obj-finger"' : '') + ' x="' + (x + f[0] - 7) + '" y="' + (y - 58 - len) + '" width="14" height="' + (len + 8) + '" rx="7" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/>';
    });
    var thumbUp = up >= 5;
    s += '<rect' + (thumbUp ? ' class="obj-finger"' : '') + ' x="' + (x - 62) + '" y="' + (y - 44) + '" width="' + (thumbUp ? 36 : 18) + '" height="14" rx="7" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"' + (thumbUp ? ' transform="rotate(-35 ' + (x - 30) + ' ' + (y - 37) + ')"' : ' transform="translate(' + 26 + ' 0)"') + '/>';
    return s;
  }
  /** answer picture 160 x 120: a big numeral and a small ten frame with the same number of dots */
  function numPic(n, color) {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' +
      num(36, n >= 10 ? 74 : 78, n, n >= 10 ? 40 : 56, color || INK) + frame(74, 38, n, 16, color) + '</svg>';
  }
  function pic(inner) { return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="120" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }
  function row(n, x0, dx, y, draw) { var s = ''; for (var i = 0; i < n; i++) s += draw(x0 + i * dx, y, i); return s; }
  function pile(cx, cy, n, r) {   // apples piled up: rows of 3, 2 and 1 from the bottom
    var s = '', placed = 0, rowsN = n <= 3 ? [2, 1] : [3, 2, 1, 3], level = 0;
    while (placed < n) {
      var k = Math.min(rowsN[level], n - placed);
      for (var i = 0; i < k; i++) s += apple(Math.round(cx + (i - (k - 1) / 2) * r * 2.2), Math.round(cy - level * r * 1.9), r);
      placed += k; level++;
    }
    return s;
  }

  /* ---------- figures ---------- */
  var figHook = card(row(5, 70, 65, 50, function (x, y) { return apple(x, y, 22); }) +
    arrow(200, 88, 200, 128, '#64748b', 5) + pile(200, 196, 5, 22), 230);

  var chainTap = card(row(4, 80, 80, 120, function (x, y) { return apple(x, y, 28); }) +
    num(80, 72, 1, 30, BLUE) + num(160, 72, 2, 30, BLUE) + num(240, 72, 3, 30, BLUE) +
    arrow(240, 200, 240, 158, RED, 6), 220);
  var chainLast = card(row(4, 70, 70, 122, function (x, y) { return apple(x, y, 26); }) +
    num(70, 64, 1, 28, BLUE) + num(140, 64, 2, 28, BLUE) + num(210, 64, 3, 28, BLUE) +
    '<circle cx="280" cy="54" r="22" fill="none" stroke="' + RED + '" stroke-width="4"/>' + num(280, 64, 4, 30, RED) +
    T(200, 192, '4 quả táo', '4 apples', { size: 28, weight: 800, fill: RED }), 230);
  var diamond = [[200, 56], [120, 116], [280, 116], [200, 176]];
  var chainMove = card(diamond.map(function (p) { return apple(p[0], p[1], 26); }).join('') +
    num(150, 66, 1, 26, BLUE) + num(80, 124, 2, 26, BLUE) + num(320, 124, 3, 26, BLUE) + num(240, 190, 4, 26, BLUE) +
    '<circle cx="345" cy="185" r="26" fill="#fff" stroke="' + RED + '" stroke-width="4"/>' + num(345, 196, 4, 32, RED), 220);

  var circleSix = (function () {
    var s = '';
    for (var i = 0; i < 6; i++) { var p = onCircle(200, 110, 70, i * 60); s += apple(p.x, p.y, 24); }
    return card(s, 220);
  })();
  var chainZero = card(nest(140, 120, 78) + num(310, 145, 0, 72, RED), 220);
  var chainTen = card(frame(40, 50, 10, 44) + num(340, 125, 10, 56, RED), 220);
  var figEight = card(frame(90, 60, 8, 44), 220);

  var figSummary = (function () {
    var L = function (x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>'; };
    var s = L(170, 160, 135, 130) + L(230, 160, 270, 140) + L(170, 200, 150, 215) + L(230, 200, 265, 220);
    s += '<circle cx="200" cy="180" r="40" fill="#fde68a" stroke="#a16207" stroke-width="4"/>' + num(200, 202, 5, 60, INK);
    s += row(5, 40, 32, 40, function (x, y) { return '<circle class="obj-dot" cx="' + x + '" cy="' + y + '" r="12" fill="' + BLUE + '"/>'; }) + T(104, 86, 'xếp hàng', 'in a row', { size: 26, weight: 800, fill: INK });
    s += frame(250, 24, 5, 26) + T(300, 110, 'khung mười ô', 'ten frame', { size: 26, weight: 800, fill: INK });
    s += hand(100, 300, 5) + T(100, 332, 'bàn tay', 'a hand', { size: 26, weight: 800, fill: INK });
    s += pile(310, 284, 5, 18) + T(310, 332, 'dồn lại', 'piled up', { size: 26, weight: 800, fill: INK });
    return card(s, 378);
  })();

  /* key point cards */
  var kpOnce = card(row(3, 100, 100, 110, function (x, y) { return apple(x, y, 30); }) + num(100, 60, 1, 30, BLUE) + num(200, 60, 2, 30, BLUE) + num(300, 60, 3, 30, BLUE), 180);
  var kpLast = card(row(3, 80, 80, 116, function (x, y) { return apple(x, y, 28); }) + num(80, 58, 1, 30, BLUE) + num(160, 58, 2, 30, BLUE) + '<circle cx="240" cy="48" r="22" fill="none" stroke="' + RED + '" stroke-width="4"/>' + num(240, 58, 3, 30, RED) + num(340, 130, 3, 60, RED), 180);
  var kpMove = card(row(3, 60, 50, 90, function (x, y) { return apple(x, y, 20); }) + arrow(180, 90, 230, 90, '#64748b', 5) + pile(310, 110, 3, 22), 180);
  var kpZero = card(nest(150, 96, 72) + num(320, 120, 0, 64, RED), 180);
  var kpTen = card(frame(40, 40, 10, 40) + num(345, 112, 10, 48, RED), 180);

  /* practice / apply figures */
  var starsTwice = card(row(5, 50, 75, 130, function (x, y) { return star(x, y, 28); }) +
    num(50, 78, 1, 26, BLUE) + num(125, 78, 2, 26, BLUE) + num(184, 78, 3, 26, BLUE) + num(216, 78, 4, 26, BLUE) + num(275, 78, 5, 26, BLUE) + num(350, 78, 6, 26, BLUE), 200);
  var nineApples = card((function () { var s = ''; for (var i = 0; i < 9; i++) s += apple(60 + (i % 5) * 70, 70 + Math.floor(i / 5) * 80, 26); return s; })() +
    apple(340, 150, 26).replace('obj-apple', 'obj-apple-new') + arrow(340, 206, 340, 184, GREEN, 5) + '<circle cx="340" cy="150" r="32" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-dasharray="6 5"/>', 225);
  var emptyPlate = card(plate(200, 120, 110), 200);
  var twoRows = card(row(6, 40, 64, 40, flower) + '<line x1="20" y1="104" x2="380" y2="104" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' + row(7, 80, 40, 136, flower), 200);
  var spoonsTable = card('<rect x="20" y="112" width="360" height="14" rx="6" fill="#d6a77a"/>' + row(4, 70, 87, 96, bowl) +
    spoon(68, 178, -42) + spoon(154, 186, 38) + spoon(246, 174, 72) + spoon(334, 184, -18), 230);
  var twoHands = card(hand(120, 200, 5) + '<g transform="translate(580 0) scale(-1 1)">' + hand(290, 200, 3) + '</g>', 220);   // right hand mirrored: thumbs face each other

  var lesson = {
    id: 'm1-numbers-10',
    version: 3,
    minutes: 15,
    summary: q('Dồn táo lại thì số táo có ít đi không? Con đếm thử nhé.', 'If you pile the apples up, are there fewer? Count and see.'),
    terms: [
      { vi: 'đếm', en: 'count' },
      { vi: 'số', en: 'number' },
      { vi: 'số 0', en: 'zero' },
      { vi: 'khung mười ô', en: 'ten frame' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VTV7 KIDS', verified: '2026-12-16',
        title: { vi: 'Đếm đồ vật quanh bé đến 10 cùng Kiến Tím', en: 'Count everyday objects to 10 with Purple Ant' },
        url: 'https://www.youtube.com/watch?v=FvigNo3aD3Y' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đếm, đọc và viết các số từ 0 đến 5', en: 'Count, read, and write numbers 0 to 5' },
        url: 'https://www.youtube.com/watch?v=THQBntZoHaI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Đếm, đọc và viết các số từ 6 đến 10', en: 'Count, read, and write numbers 6 to 10' },
        url: 'https://www.youtube.com/watch?v=zzAdZZ-kgyk' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Đếm đến 10 bằng tiếng Anh', 'Counting to 10 for kids'), url: searchUrl('counting to 10 for kids') }
    ],
    steps: {
      hook: {
        scenario: q('Bin xếp 5 quả táo thành hàng. Rồi Bin dồn táo lại.', 'Bin puts 5 apples in a row. Then Bin piles them up.'),
        figure: { svg: figHook, alt: q('Năm quả táo xếp hàng, mũi tên, rồi năm quả táo dồn thành đống.', 'Five apples in a row, an arrow, then the same five apples in a pile.') },
        prompt: q('Dồn lại rồi, có mấy quả táo?', 'Now that they are piled up, how many apples are there?'),
        options: [
          { text: q('Vẫn 5 quả', 'Still 5'), svg: pic(pile(80, 96, 5, 16) + num(136, 50, 5, 36, INK)), alt: q('Đống táo có 5 quả, số 5.', 'A pile of 5 apples, the number 5.') },
          { text: q('Ít hơn 5 quả', 'Fewer than 5'), svg: pic(pile(80, 96, 4, 16) + num(136, 50, 4, 36, INK)), alt: q('Đống táo có 4 quả, số 4.', 'A pile of 4 apples, the number 4.') }
        ],
        answer: 0,
        reveal: q('Vẫn 5 quả. Dồn lại hay xếp hàng, đếm vẫn ra 5.', 'Still 5. In a pile or in a row, you still count 5.')
      },
      explore: {
        intro: q('Con chạm vào từng quả táo để đếm.', 'Tap each apple to count it.'),
        widget: 'm1-numbers-10/tap-count',
        tasks: [
          { id: 'count', text: q('Chạm để đếm hết số táo.', 'Tap and count all the apples.'), auto: true },
          { id: 'shuffle', text: q('Bấm "Xếp lại", rồi đếm lại.', 'Press "Mix up", then count again.'), auto: true },
          { id: 'ten', text: q('Thêm chấm cho đầy khung mười ô.', 'Fill the ten frame.'), auto: true },
          { id: 'zero', text: q('Bớt hết chấm để được số 0.', 'Take all the dots away to get 0.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: q('Đếm thế nào cho đúng?', 'How do we count right?'), items: [
            { text: q('Chạm mỗi quả đúng một lần.', 'Touch each apple only once.'), svg: chainTap, alt: q('Bốn quả táo, ba quả đã có số 1, 2, 3, mũi tên chỉ quả thứ ba.', 'Four apples, three numbered 1, 2, 3, an arrow points at the third.') },
            { text: q('Số cuối cùng là số quả.', 'The last number tells how many.'), svg: chainLast, alt: q('Bốn quả táo có số 1 đến 4, số 4 được khoanh tròn: 4 quả táo.', 'Four apples numbered 1 to 4, the 4 is circled: 4 apples.') },
            { text: q('Đổi chỗ, đếm lại vẫn là 4.', 'Move them, count again: still 4.'), svg: chainMove, alt: q('Bốn quả táo xếp hình thoi, đếm 1, 2, 3, 4, vẫn là 4.', 'Four apples in a diamond, counted 1, 2, 3, 4: still 4.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('Dồn táo lại trông ít hơn. Đếm lại vẫn đủ 5 quả.', 'Piled apples look like fewer. Count again: still 5.') },
          { type: 'check', question: {
            id: 'w-six', type: 'mcq', prompt: q('Có mấy quả táo?', 'How many apples are there?'),
            figure: { svg: circleSix, alt: q('Sáu quả táo xếp thành vòng tròn.', 'Six apples in a circle.') },
            options: [
              { text: q('6 quả', '6 apples'), svg: numPic(6), alt: q('Số 6 và sáu chấm.', 'The number 6 and six dots.'), correct: true, feedback: q('Đúng rồi. Đếm vòng quanh, mỗi quả một lần, ra 6.', 'Yes. Go round once, each apple once: 6.') },
              { text: q('5 quả', '5 apples'), svg: numPic(5), alt: q('Số 5 và năm chấm.', 'The number 5 and five dots.'), feedback: q('Con đánh dấu quả đầu tiên rồi đếm vòng quanh lại nhé.', 'Mark the first apple, then count all the way round again.') }
            ],
            explain: q('Đếm vòng tròn thì nhớ quả bắt đầu, đừng đếm sót.', 'When things are in a circle, remember where you started.')
          } },
          { type: 'chain', title: q('Số 0 và số 10', 'Zero and ten'), items: [
            { text: q('Tổ trống, không có trứng: số 0.', 'An empty nest, no eggs: 0.'), svg: chainZero, alt: q('Một tổ chim trống không có trứng và số 0.', 'An empty bird nest with no eggs and the number 0.') },
            { text: q('Khung mười ô đầy chấm là số 10.', 'A full ten frame: 10.'), svg: chainTen, alt: q('Khung mười ô có đủ mười chấm và số 10.', 'A ten frame with all ten dots and the number 10.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('Số 6 có vòng ở dưới. Số 9 có vòng ở trên.', 'A 6 has its loop at the bottom. A 9 has its loop at the top.') },
          { type: 'check', question: {
            id: 'w-eight', type: 'mcq', prompt: q('Khung có mấy chấm?', 'How many dots are in the frame?'),
            figure: { svg: figEight, alt: q('Khung mười ô có tám chấm, còn hai ô trống.', 'A ten frame with eight dots and two empty cells.') },
            options: [
              { text: q('8 chấm', '8 dots'), svg: numPic(8), alt: q('Số 8 và tám chấm.', 'The number 8 and eight dots.'), correct: true, feedback: q('Đúng rồi. Hàng trên 5 chấm, đếm tiếp ra 8.', 'Yes. Five on top, then count on to 8.') },
              { text: q('7 chấm', '7 dots'), svg: numPic(7), alt: q('Số 7 và bảy chấm.', 'The number 7 and seven dots.'), feedback: q('Con chạm từng chấm từ hàng trên xuống hàng dưới, đếm lại nhé.', 'Touch each dot from the top row down and count again.') }
            ],
            explain: q('Khung mười ô có hàng trên đủ 5 chấm, rồi đếm tiếp hàng dưới.', 'In a ten frame, a full top row is 5; then count on below.')
          } }
        ]
      },
      summary: {
        links: [{ lesson: 'm1-compare', note: { vi: 'Đếm xong, sang bài So sánh để xem nhóm nào nhiều hơn.', en: 'After counting, go to Comparing to see which group has more.' } }],
        figure: { svg: figSummary, alt: q('Số 5 ở giữa. Xung quanh: 5 chấm xếp hàng, khung mười ô có 5 chấm, bàn tay giơ 5 ngón, đống 5 quả táo.', 'The number 5 in the middle. Around it: 5 dots in a row, a ten frame with 5 dots, a hand with 5 fingers up, a pile of 5 apples.') },
        keyPoints: [
          { text: q('Mỗi vật đếm một lần.', 'Count each thing once.'), svg: kpOnce, alt: q('Ba quả táo có số 1, 2, 3.', 'Three apples numbered 1, 2, 3.') },
          { text: q('Số cuối là số vật.', 'The last number is how many.'), svg: kpLast, alt: q('Ba quả táo, số 3 được khoanh tròn.', 'Three apples, the 3 is circled.') },
          { text: q('Đổi chỗ, số không đổi.', 'Moving them does not change it.'), svg: kpMove, alt: q('Ba quả táo xếp hàng và ba quả táo dồn lại.', 'Three apples in a row and the same three in a pile.') },
          { text: q('Không có gì là 0.', 'Nothing at all is 0.'), svg: kpZero, alt: q('Tổ chim trống và số 0.', 'An empty bird nest and the number 0.') },
          { text: q('Đầy khung là 10.', 'A full frame is 10.'), svg: kpTen, alt: q('Khung mười ô đầy và số 10.', 'A full ten frame and the number 10.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-stars', type: 'mcq', kind: 'find-error',
            prompt: q('Bin đếm được 6 ngôi sao. Bin đúng không?', 'Bin counted 6 stars. Is Bin right?'),
            figure: { svg: starsTwice, alt: q('Các ngôi sao xếp hàng, phía trên ghi các số từ 1 đến 6.', 'Stars in a row with numbers 1 to 6 written above them.') },
            options: [
              { text: q('Sai, có 5 sao', 'No, 5 stars'), svg: pic(row(5, 24, 28, 44, function (x, y) { return star(x, y, 12); }) + num(80, 104, 5, 36, INK)), alt: q('Năm ngôi sao và số 5.', 'Five stars and the number 5.'), correct: true, feedback: q('Đúng rồi. Ngôi sao giữa bị đếm hai lần, chỉ có 5 sao.', 'Yes. The middle star got two numbers, so there are 5.') },
              { text: q('Đúng, có 6 sao', 'Yes, 6 stars'), svg: pic(row(6, 20, 24, 44, function (x, y) { return star(x, y, 10); }) + num(80, 104, 6, 36, INK)), alt: q('Sáu ngôi sao và số 6.', 'Six stars and the number 6.'), feedback: q('Con chạm từng ngôi sao từ trái sang, đếm lại nhé.', 'Touch each star from the left and count again.') }
            ],
            explain: q('Mỗi vật chỉ được một số. Đếm hai lần là ra số sai.', 'Each thing gets one number. Counting one twice gives a wrong answer.') },
          { id: 'p-plus-one', type: 'mcq', kind: 'what-if',
            prompt: q('Có 9 quả, thêm 1 quả nữa. Giờ có mấy quả?', 'There are 9 apples. Add 1 more. How many now?'),
            figure: { svg: nineApples, alt: q('Hàng trên 5 quả táo, hàng dưới 4 quả và 1 quả mới thêm vào hàng.', 'Five apples on top, four below, and one more apple joining the row.') },
            options: [
              { text: q('10 quả', '10 apples'), svg: numPic(10), alt: q('Số 10 và khung đầy mười chấm.', 'The number 10 and a full frame.'), correct: true, feedback: q('Đúng rồi. Thêm một quả sau 9 là 10.', 'Yes. One more after 9 is 10.') },
              { text: q('9 quả', '9 apples'), svg: numPic(9), alt: q('Số 9 và chín chấm.', 'The number 9 and nine dots.'), feedback: q('Con chạm từng quả táo, nhớ đếm cả quả mới thêm nhé.', 'Touch every apple, including the new one, and count again.') }
            ],
            explain: q('Thêm 1 thì đếm tiếp một số: 9 rồi 10.', 'Adding 1 means counting on one more: 9, then 10.') },
          { id: 'p-zero', type: 'mcq', kind: 'explain',
            prompt: q('Đĩa này có mấy cái bánh?', 'How many cakes are on this plate?'),
            figure: { svg: emptyPlate, alt: q('Một cái đĩa trống.', 'An empty plate.') },
            options: [
              { text: q('0 cái', '0 cakes'), svg: pic(plate(60, 76, 42) + num(128, 86, 0, 48, INK)), alt: q('Đĩa trống và số 0.', 'An empty plate and the number 0.'), correct: true, feedback: q('Đúng rồi. Không có cái bánh nào, con nói 0 cái.', 'Yes. No cakes at all: we say 0 cakes.') },
              { text: q('1 cái', '1 cake'), svg: pic(plate(60, 80, 42) + cake(60, 76) + num(128, 86, 1, 48, INK)), alt: q('Đĩa có một cái bánh và số 1.', 'A plate with one cake and the number 1.'), feedback: q('Con nhìn kĩ mặt đĩa xem có cái bánh nào không nhé.', 'Look closely at the plate to see if any cake is there.') }
            ],
            explain: q('Số 0 cho biết không có vật nào.', 'Zero means there is nothing there.') },
          { id: 'p-long-row', type: 'mcq', kind: 'explain',
            prompt: q('Hàng nào có 7 bông hoa?', 'Which row has 7 flowers?'),
            figure: { svg: twoRows, alt: q('Hàng trên: 6 bông hoa cách xa nhau. Hàng dưới: 7 bông hoa đứng sát nhau.', 'Top row: 6 flowers far apart. Bottom row: 7 flowers close together.') },
            options: [
              { text: q('Hàng ngắn', 'The short row'), svg: pic(row(7, 26, 18, 60, smallFlower)), alt: q('Hàng ngắn: các bông hoa đứng sát nhau.', 'The short row: flowers standing close together.'), correct: true, feedback: q('Đúng rồi. Hàng ngắn có 7 bông, chỉ đứng sát nhau.', 'Yes. The short row has 7; they just stand close.') },
              { text: q('Hàng dài', 'The long row'), svg: pic(row(6, 12, 27, 60, smallFlower)), alt: q('Hàng dài: các bông hoa cách xa nhau.', 'The long row: flowers far apart.'), feedback: q('Con chạm từng bông hoa ở mỗi hàng rồi đếm lại nhé.', 'Touch each flower in both rows and count again.') }
            ],
            explain: q('Muốn biết bao nhiêu thì đếm, đừng nhìn hàng dài hay ngắn.', 'To know how many, count. Do not judge by how long a row is.') }
        ]
      },
      apply: {
        intro: q('Đếm đồ vật trong nhà nào.', 'Let us count things at home.'),
        questions: [
          { id: 'a-spoons', type: 'mcq', kind: 'connect',
            prompt: q('Nhà có 4 người ăn. Có đủ 4 cái thìa không?', 'Four people are eating. Are there 4 spoons?'),
            figure: { svg: spoonsTable, alt: q('Bàn ăn có 4 cái bát và các cái thìa nằm lộn xộn.', 'A table with 4 bowls and spoons lying here and there.') },
            options: [
              { text: q('Đủ 4 cái', 'Yes, 4 spoons'), svg: pic(row(4, 20, 28, 58, spoon) + num(138, 74, 4, 34, INK)), alt: q('Bốn cái thìa và số 4.', 'Four spoons and the number 4.'), correct: true, feedback: q('Đúng rồi. Thìa để lộn xộn nhưng đếm vẫn đủ 4.', 'Yes. The spoons are messy, but there are still 4.') },
              { text: q('Thiếu 1 cái', 'One is missing'), svg: pic(row(3, 26, 32, 58, spoon) + num(138, 74, 3, 34, INK)), alt: q('Ba cái thìa và số 3.', 'Three spoons and the number 3.'), feedback: q('Con chạm từng cái thìa trên bàn, đếm lại một lượt nhé.', 'Touch each spoon on the table and count them once more.') }
            ],
            explain: q('Đồ vật để lộn xộn vẫn đếm được, mỗi cái một lần.', 'Messy things can still be counted: each one once.') },
          { id: 'a-fingers', type: 'mcq', kind: 'real-world',
            prompt: q('Hai bàn tay giơ mấy ngón?', 'How many fingers are up on both hands?'),
            figure: { svg: twoHands, alt: q('Bàn tay trái giơ 5 ngón, bàn tay phải giơ 3 ngón.', 'The left hand shows 5 fingers, the right hand shows 3.') },
            options: [
              { text: q('8 ngón', '8 fingers'), svg: numPic(8), alt: q('Số 8 và tám chấm.', 'The number 8 and eight dots.'), correct: true, feedback: q('Đúng rồi. Một tay 5 ngón, đếm tiếp ra 8.', 'Yes. One hand is 5, then count on to 8.') },
              { text: q('7 ngón', '7 fingers'), svg: numPic(7), alt: q('Số 7 và bảy chấm.', 'The number 7 and seven dots.'), feedback: q('Con xòe hai tay giống hình rồi chạm từng ngón đếm lại nhé.', 'Hold up your hands like the picture and count each finger again.') }
            ],
            explain: q('Biết một tay là 5, con đếm tiếp cho nhanh.', 'A full hand is 5, so you can count on from there.') }
        ],
        mission: q('Con hãy đếm xem ở cửa nhà mình có mấy đôi dép.', 'Count the pairs of shoes at your front door.')
      },
      review: {
        cards: [
          { id: 'c-once', front: q('Đếm mỗi vật mấy lần?', 'How many times do you count each thing?'), back: q('Một lần thôi.', 'Only once.'), figure: { svg: kpOnce, alt: q('Ba quả táo có số 1, 2, 3.', 'Three apples numbered 1, 2, 3.') } },
          { id: 'c-last', front: q('Số cuối con đọc cho biết gì?', 'What does the last number you say tell you?'), back: q('Có tất cả bao nhiêu vật.', 'How many there are in all.') },
          { id: 'c-pile', front: q('Dồn táo lại thì có ít đi không?', 'If you pile the apples up, are there fewer?'), back: q('Không. Số táo vẫn vậy.', 'No. The number stays the same.'), figure: { svg: kpMove, alt: q('Ba quả táo xếp hàng và ba quả táo dồn lại.', 'Three apples in a row and the same three in a pile.') } },
          { id: 'c-zero', front: q('Tổ chim trống có mấy quả trứng?', 'How many eggs in an empty nest?'), back: q('0 quả. Đó là số 0.', '0 eggs. That is zero.') },
          { id: 'c-ten', front: q('Khung mười ô đầy là số mấy?', 'What number is a full ten frame?'), back: q('Số 10.', 'Ten.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
