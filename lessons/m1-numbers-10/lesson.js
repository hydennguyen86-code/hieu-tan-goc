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

  function B(vi, en) { return { vi: vi, en: en }; }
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
  function spoon(x, y) {
    return '<g class="obj-spoon" transform="rotate(-20 ' + x + ' ' + y + ')"><ellipse cx="' + x + '" cy="' + (y - 22) + '" rx="10" ry="14" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>' +
      '<rect x="' + (x - 3) + '" y="' + (y - 9) + '" width="6" height="34" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/></g>';
  }
  function plate(x, y, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (w || 60) + '" ry="' + Math.round((w || 60) * 0.32) + '" fill="#fff" stroke="#64748b" stroke-width="3"/>'; }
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
  var chainZero = card(plate(140, 130, 90) + num(310, 145, 0, 72, RED), 220);
  var chainTen = card(frame(40, 50, 10, 44) + num(340, 125, 10, 56, RED), 220);
  var figEight = card(frame(90, 60, 8, 44), 220);

  var figSummary = (function () {
    var L = function (x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>'; };
    var s = L(170, 160, 135, 130) + L(230, 160, 270, 140) + L(170, 200, 150, 215) + L(230, 200, 265, 220);
    s += '<circle cx="200" cy="180" r="40" fill="#fde68a" stroke="#a16207" stroke-width="4"/>' + num(200, 202, 5, 60, INK);
    s += row(5, 40, 32, 40, function (x, y) { return '<circle class="obj-dot" cx="' + x + '" cy="' + y + '" r="12" fill="' + BLUE + '"/>'; }) + T(104, 86, 'xếp hàng', 'in a row', { size: 24, weight: 800, fill: INK });
    s += frame(250, 24, 5, 26) + T(315, 110, 'khung mười ô', 'ten frame', { size: 24, weight: 800, fill: INK });
    s += hand(100, 300, 5) + T(100, 332, 'bàn tay', 'a hand', { size: 24, weight: 800, fill: INK });
    s += pile(310, 284, 5, 18) + T(310, 332, 'dồn lại', 'piled up', { size: 24, weight: 800, fill: INK });
    return card(s, 365);
  })();

  /* key point cards */
  var kpOnce = card(row(3, 100, 100, 110, function (x, y) { return apple(x, y, 30); }) + num(100, 60, 1, 30, BLUE) + num(200, 60, 2, 30, BLUE) + num(300, 60, 3, 30, BLUE), 180);
  var kpLast = card(row(3, 80, 80, 116, function (x, y) { return apple(x, y, 28); }) + num(80, 58, 1, 30, BLUE) + num(160, 58, 2, 30, BLUE) + '<circle cx="240" cy="48" r="22" fill="none" stroke="' + RED + '" stroke-width="4"/>' + num(240, 58, 3, 30, RED) + num(340, 130, 3, 60, RED), 180);
  var kpMove = card(row(3, 60, 50, 90, function (x, y) { return apple(x, y, 20); }) + arrow(180, 90, 230, 90, '#64748b', 5) + pile(310, 110, 3, 22), 180);
  var kpZero = card(plate(150, 100, 80) + num(320, 120, 0, 64, RED), 180);
  var kpTen = card(frame(40, 40, 10, 40) + num(345, 112, 10, 48, RED), 180);

  /* practice / apply figures */
  var starsTwice = card(row(5, 50, 75, 130, function (x, y) { return star(x, y, 28); }) +
    num(50, 78, 1, 26, BLUE) + num(125, 78, 2, 26, BLUE) + T(200, 78, '3, 4', '3, 4', { size: 26, weight: 800, fill: RED }) + num(275, 78, 5, 26, BLUE) + num(350, 78, 6, 26, BLUE), 200);
  var nineApples = card((function () { var s = ''; for (var i = 0; i < 9; i++) s += apple(60 + (i % 5) * 70, 70 + Math.floor(i / 5) * 80, 26); return s; })() +
    T(340, 170, '+ 1', '+ 1', { size: 34, weight: 800, fill: GREEN }), 220);
  var emptyPlate = card(plate(200, 120, 110), 200);
  var twoRows = card(row(6, 40, 64, 40, flower) + '<line x1="20" y1="104" x2="380" y2="104" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>' + row(7, 80, 40, 136, flower), 200);
  var spoonsTable = card('<rect x="20" y="120" width="360" height="16" rx="6" fill="#d6a77a"/>' + row(4, 70, 87, 104, bowl) +
    spoon(60, 190) + spoon(150, 176) + spoon(250, 196) + spoon(345, 180), 220);
  var twoHands = card(hand(120, 200, 5) + hand(290, 200, 3), 220);

  var lesson = {
    id: 'm1-numbers-10',
    version: 1,
    minutes: 15,
    summary: B('Dồn táo lại thì số táo có ít đi không? Con đếm thử nhé.', 'If you pile the apples up, are there fewer? Count and see.'),
    terms: [
      { vi: 'đếm', en: 'count' },
      { vi: 'số', en: 'number' },
      { vi: 'số 0', en: 'zero' },
      { vi: 'khung mười ô', en: 'ten frame' }
    ],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: B('Bé học đếm từ 1 đến 10', 'Counting from 1 to 10 (Vietnamese)'), url: searchUrl('dạy bé đếm số từ 1 đến 10') },
      { kind: 'search', lang: 'en', source: 'YouTube', title: B('Đếm đến 10 bằng tiếng Anh', 'Counting to 10 for kids'), url: searchUrl('counting to 10 for kids') }
    ],
    steps: {
      hook: {
        scenario: B('Bin xếp 5 quả táo thành hàng. Rồi Bin dồn táo lại.', 'Bin puts 5 apples in a row. Then Bin piles them up.'),
        figure: { svg: figHook, alt: B('Năm quả táo xếp hàng, mũi tên, rồi năm quả táo dồn thành đống.', 'Five apples in a row, an arrow, then the same five apples in a pile.') },
        prompt: B('Dồn lại rồi, có mấy quả táo?', 'Now that they are piled up, how many apples are there?'),
        options: [
          { text: B('Vẫn 5 quả', 'Still 5'), svg: pic(pile(80, 96, 5, 16) + num(136, 50, 5, 36, INK)), alt: B('Đống táo có 5 quả, số 5.', 'A pile of 5 apples, the number 5.') },
          { text: B('Ít hơn 5 quả', 'Fewer than 5'), svg: pic(pile(80, 96, 4, 16) + num(136, 50, 4, 36, INK)), alt: B('Đống táo có 4 quả, số 4.', 'A pile of 4 apples, the number 4.') }
        ],
        answer: 0,
        reveal: B('Vẫn 5 quả. Dồn lại hay xếp hàng, đếm vẫn ra 5.', 'Still 5. In a pile or in a row, you still count 5.')
      },
      explore: {
        intro: B('Con chạm vào từng quả táo để đếm.', 'Tap each apple to count it.'),
        widget: 'm1-numbers-10/tap-count',
        tasks: [
          { id: 'count', text: B('Chạm đếm hết số táo.', 'Tap and count all the apples.'), auto: true },
          { id: 'shuffle', text: B('Bấm "Xếp lại", rồi đếm lại.', 'Press "Mix up", then count again.'), auto: true },
          { id: 'ten', text: B('Làm đầy khung mười ô.', 'Fill the ten frame.'), auto: true },
          { id: 'zero', text: B('Bớt hết chấm để được số 0.', 'Take all the dots away to get 0.'), auto: true }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: B('Đếm thế nào cho đúng?', 'How do we count right?'), items: [
            { text: B('Chạm mỗi quả đúng một lần.', 'Touch each apple only once.'), svg: chainTap, alt: B('Bốn quả táo, ba quả đã có số 1, 2, 3, mũi tên chỉ quả thứ ba.', 'Four apples, three numbered 1, 2, 3, an arrow points at the third.') },
            { text: B('Số cuối cùng là số quả.', 'The last number tells how many.'), svg: chainLast, alt: B('Bốn quả táo có số 1 đến 4, số 4 được khoanh tròn: 4 quả táo.', 'Four apples numbered 1 to 4, the 4 is circled: 4 apples.') },
            { text: B('Đổi chỗ, đếm lại vẫn là 4.', 'Move them, count again: still 4.'), svg: chainMove, alt: B('Bốn quả táo xếp hình thoi, đếm 1, 2, 3, 4, vẫn là 4.', 'Four apples in a diamond, counted 1, 2, 3, 4: still 4.') }
          ] },
          { type: 'callout', kind: 'myth', text: B('Dồn táo lại trông ít hơn. Đếm lại vẫn đủ 5 quả.', 'Piled apples look like fewer. Count again: still 5.') },
          { type: 'check', question: {
            id: 'w-six', type: 'mcq', prompt: B('Có mấy quả táo?', 'How many apples are there?'),
            figure: { svg: circleSix, alt: B('Sáu quả táo xếp thành vòng tròn.', 'Six apples in a circle.') },
            options: [
              { text: B('6 quả', '6 apples'), svg: numPic(6), alt: B('Số 6 và sáu chấm.', 'The number 6 and six dots.'), correct: true, feedback: B('Đúng. Đếm vòng quanh, mỗi quả một lần, ra 6.', 'Yes. Go round once, each apple once: 6.') },
              { text: B('5 quả', '5 apples'), svg: numPic(5), alt: B('Số 5 và năm chấm.', 'The number 5 and five dots.'), feedback: B('Con bỏ sót một quả. Đánh dấu quả đầu tiên rồi đếm vòng quanh.', 'You missed one. Mark the first apple, then count all the way round.') }
            ],
            explain: B('Đếm vòng tròn thì nhớ quả bắt đầu, đừng đếm sót.', 'When things are in a circle, remember where you started.')
          } },
          { type: 'chain', title: B('Số 0 và số 10', 'Zero and ten'), items: [
            { text: B('Đĩa trống, không có quả nào: số 0.', 'An empty plate, no apples: 0.'), svg: chainZero, alt: B('Một cái đĩa trống và số 0.', 'An empty plate and the number 0.') },
            { text: B('Khung mười ô đầy chấm: số 10.', 'A full ten frame: 10.'), svg: chainTen, alt: B('Khung mười ô có đủ mười chấm và số 10.', 'A ten frame with all ten dots and the number 10.') }
          ] },
          { type: 'callout', kind: 'tip', text: B('Số 6 có vòng ở dưới. Số 9 có vòng ở trên.', 'A 6 has its loop at the bottom. A 9 has its loop at the top.') },
          { type: 'check', question: {
            id: 'w-eight', type: 'mcq', prompt: B('Khung có mấy chấm?', 'How many dots are in the frame?'),
            figure: { svg: figEight, alt: B('Khung mười ô có tám chấm, còn hai ô trống.', 'A ten frame with eight dots and two empty cells.') },
            options: [
              { text: B('8 chấm', '8 dots'), svg: numPic(8), alt: B('Số 8 và tám chấm.', 'The number 8 and eight dots.'), correct: true, feedback: B('Đúng. Hàng trên 5, hàng dưới 3, tất cả là 8.', 'Yes. 5 on top, 3 below: 8 in all.') },
              { text: B('7 chấm', '7 dots'), svg: numPic(7), alt: B('Số 7 và bảy chấm.', 'The number 7 and seven dots.'), feedback: B('Còn 2 ô trống thôi. Khung có 10 ô, nên có 8 chấm.', 'Only 2 cells are empty. The frame has 10 cells, so there are 8 dots.') }
            ],
            explain: B('Khung mười ô: đếm ô trống cũng biết có mấy chấm.', 'In a ten frame, the empty cells also tell you how many dots.')
          } }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: B('Số 5 ở giữa. Xung quanh: 5 chấm xếp hàng, khung mười ô có 5 chấm, bàn tay giơ 5 ngón, đống 5 quả táo.', 'The number 5 in the middle. Around it: 5 dots in a row, a ten frame with 5 dots, a hand with 5 fingers up, a pile of 5 apples.') },
        keyPoints: [
          { text: B('Mỗi vật đếm một lần.', 'Count each thing once.'), svg: kpOnce, alt: B('Ba quả táo có số 1, 2, 3.', 'Three apples numbered 1, 2, 3.') },
          { text: B('Số cuối là số vật.', 'The last number is how many.'), svg: kpLast, alt: B('Ba quả táo, số 3 được khoanh tròn.', 'Three apples, the 3 is circled.') },
          { text: B('Đổi chỗ, số không đổi.', 'Moving them does not change it.'), svg: kpMove, alt: B('Ba quả táo xếp hàng và ba quả táo dồn lại.', 'Three apples in a row and the same three in a pile.') },
          { text: B('Không có gì là 0.', 'Nothing at all is 0.'), svg: kpZero, alt: B('Đĩa trống và số 0.', 'An empty plate and the number 0.') },
          { text: B('Đầy khung là 10.', 'A full frame is 10.'), svg: kpTen, alt: B('Khung mười ô đầy và số 10.', 'A full ten frame and the number 10.') }
        ]
      },
      practice: {
        questions: [
          { id: 'p-stars', type: 'mcq', kind: 'find-error',
            prompt: B('Bin đếm được 6 ngôi sao. Bin đúng không?', 'Bin counted 6 stars. Is Bin right?'),
            figure: { svg: starsTwice, alt: B('Năm ngôi sao. Ngôi sao giữa bị đếm hai lần: 3 và 4.', 'Five stars. The middle star was counted twice: 3 and 4.') },
            options: [
              { text: B('Sai, có 5 sao', 'No, 5 stars'), svg: pic(row(5, 24, 28, 44, function (x, y) { return star(x, y, 12); }) + num(80, 104, 5, 36, INK)), alt: B('Năm ngôi sao và số 5.', 'Five stars and the number 5.'), correct: true, feedback: B('Đúng. Ngôi sao giữa bị đếm hai lần. Thật ra có 5 sao.', 'Yes. The middle star got two numbers. There are really 5.') },
              { text: B('Đúng, có 6 sao', 'Yes, 6 stars'), svg: pic(row(6, 20, 24, 44, function (x, y) { return star(x, y, 10); }) + num(80, 104, 6, 36, INK)), alt: B('Sáu ngôi sao và số 6.', 'Six stars and the number 6.'), feedback: B('Nhìn ngôi sao giữa: nó có hai số, 3 và 4. Mỗi sao chỉ được một số.', 'Look at the middle star: it has two numbers, 3 and 4. Each star gets one number.') }
            ],
            explain: B('Mỗi vật chỉ được một số. Đếm hai lần là ra số sai.', 'Each thing gets one number. Counting one twice gives a wrong answer.') },
          { id: 'p-plus-one', type: 'mcq', kind: 'what-if',
            prompt: B('Có 9 quả, thêm 1 quả nữa. Giờ có mấy quả?', 'There are 9 apples. Add 1 more. How many now?'),
            figure: { svg: nineApples, alt: B('Chín quả táo: hàng trên 5 quả, hàng dưới 4 quả, và chữ cộng 1.', 'Nine apples: 5 on top, 4 below, and plus 1.') },
            options: [
              { text: B('10 quả', '10 apples'), svg: numPic(10), alt: B('Số 10 và khung đầy mười chấm.', 'The number 10 and a full frame.'), correct: true, feedback: B('Đúng. Sau 9 là 10. Khung mười ô đầy.', 'Yes. After 9 comes 10. The ten frame is full.') },
              { text: B('9 quả', '9 apples'), svg: numPic(9), alt: B('Số 9 và chín chấm.', 'The number 9 and nine dots.'), feedback: B('Thêm 1 quả thì nhiều hơn. Đếm tiếp sau 9 là 10.', 'Adding one makes more. Count on: after 9 comes 10.') }
            ],
            explain: B('Thêm 1 thì đếm tiếp một số: 9 rồi 10.', 'Adding 1 means counting on one more: 9, then 10.') },
          { id: 'p-zero', type: 'mcq', kind: 'explain',
            prompt: B('Đĩa này có mấy cái bánh?', 'How many cakes are on this plate?'),
            figure: { svg: emptyPlate, alt: B('Một cái đĩa trống.', 'An empty plate.') },
            options: [
              { text: B('0 cái', '0 cakes'), svg: pic(plate(60, 76, 42) + num(128, 86, 0, 48, INK)), alt: B('Đĩa trống và số 0.', 'An empty plate and the number 0.'), correct: true, feedback: B('Đúng. Không có cái bánh nào, ta nói có 0 cái.', 'Yes. No cakes at all: we say 0 cakes.') },
              { text: B('1 cái', '1 cake'), svg: pic(plate(60, 80, 42) + cake(60, 76) + num(128, 86, 1, 48, INK)), alt: B('Đĩa có một cái bánh và số 1.', 'A plate with one cake and the number 1.'), feedback: B('Nhìn kĩ đĩa: không có bánh nào cả. Không có gì là số 0.', 'Look at the plate: there is no cake. Nothing at all is 0.') }
            ],
            explain: B('Số 0 cho biết không có vật nào.', 'Zero means there is nothing there.') },
          { id: 'p-long-row', type: 'mcq', kind: 'explain',
            prompt: B('Hàng nào có 7 bông hoa?', 'Which row has 7 flowers?'),
            figure: { svg: twoRows, alt: B('Hàng trên: 6 bông hoa cách xa nhau. Hàng dưới: 7 bông hoa đứng sát nhau.', 'Top row: 6 flowers far apart. Bottom row: 7 flowers close together.') },
            options: [
              { text: B('Hàng ngắn', 'The short row'), svg: pic(row(7, 38, 14, 50, smallFlower) + num(80, 108, 7, 30, INK)), alt: B('Bảy bông hoa sát nhau, số 7.', 'Seven flowers close together, the number 7.'), correct: true, feedback: B('Đúng. Hàng ngắn có 7 bông, chỉ là đứng sát nhau.', 'Yes. The short row has 7; they just stand close.') },
              { text: B('Hàng dài', 'The long row'), svg: pic(row(6, 15, 26, 50, smallFlower) + num(80, 108, 6, 30, INK)), alt: B('Sáu bông hoa cách xa nhau, số 6.', 'Six flowers far apart, the number 6.'), feedback: B('Hàng dài chỉ có 6 bông. Dài hơn không có nghĩa là nhiều hơn. Phải đếm.', 'The long row has only 6. Longer does not mean more. Count them.') }
            ],
            explain: B('Muốn biết bao nhiêu thì đếm, đừng nhìn hàng dài hay ngắn.', 'To know how many, count. Do not judge by how long a row is.') }
        ]
      },
      apply: {
        intro: B('Đếm đồ vật trong nhà nào.', 'Let us count things at home.'),
        questions: [
          { id: 'a-spoons', type: 'mcq', kind: 'real-world',
            prompt: B('Nhà có 4 người ăn. Có đủ 4 cái thìa không?', 'Four people are eating. Are there 4 spoons?'),
            figure: { svg: spoonsTable, alt: B('Bàn ăn có 4 cái bát. Bốn cái thìa nằm lộn xộn.', 'A table with 4 bowls. Four spoons lie here and there.') },
            options: [
              { text: B('Đủ 4 cái', 'Yes, 4 spoons'), svg: pic(row(4, 20, 28, 58, spoon) + num(138, 74, 4, 34, INK)), alt: B('Bốn cái thìa và số 4.', 'Four spoons and the number 4.'), correct: true, feedback: B('Đúng. Thìa nằm lộn xộn nhưng đếm vẫn ra 4.', 'Yes. The spoons are messy, but there are still 4.') },
              { text: B('Thiếu 1 cái', 'One is missing'), svg: pic(row(3, 26, 32, 58, spoon) + num(138, 74, 3, 34, INK)), alt: B('Ba cái thìa và số 3.', 'Three spoons and the number 3.'), feedback: B('Đếm lại từng cái thìa, mỗi cái một lần: 1, 2, 3, 4. Đủ rồi.', 'Count each spoon once more: 1, 2, 3, 4. There are enough.') }
            ],
            explain: B('Đồ vật để lộn xộn vẫn đếm được: mỗi cái một lần.', 'Messy things can still be counted: each one once.') },
          { id: 'a-fingers', type: 'mcq', kind: 'real-world',
            prompt: B('Hai bàn tay giơ mấy ngón?', 'How many fingers are up on both hands?'),
            figure: { svg: twoHands, alt: B('Bàn tay trái giơ 5 ngón, bàn tay phải giơ 3 ngón.', 'The left hand shows 5 fingers, the right hand shows 3.') },
            options: [
              { text: B('8 ngón', '8 fingers'), svg: numPic(8), alt: B('Số 8 và tám chấm.', 'The number 8 and eight dots.'), correct: true, feedback: B('Đúng. Một tay 5 ngón, đếm tiếp 6, 7, 8.', 'Yes. One hand is 5, then count on 6, 7, 8.') },
              { text: B('7 ngón', '7 fingers'), svg: numPic(7), alt: B('Số 7 và bảy chấm.', 'The number 7 and seven dots.'), feedback: B('Tay phải giơ 3 ngón. Từ 5 đếm tiếp 6, 7, 8.', 'The right hand shows 3. From 5, count on 6, 7, 8.') }
            ],
            explain: B('Biết một tay là 5, ta đếm tiếp cho nhanh.', 'A full hand is 5, so you can count on from there.') }
        ],
        mission: B('Con đếm số đôi dép ở cửa nhà mình.', 'Count the pairs of shoes at your front door.')
      },
      review: {
        cards: [
          { id: 'c-once', front: B('Đếm mỗi vật mấy lần?', 'How many times do you count each thing?'), back: B('Một lần thôi.', 'Only once.'), figure: { svg: kpOnce, alt: B('Ba quả táo có số 1, 2, 3.', 'Three apples numbered 1, 2, 3.') } },
          { id: 'c-last', front: B('Số cuối con đọc cho biết gì?', 'What does the last number you say tell you?'), back: B('Có tất cả bao nhiêu vật.', 'How many there are in all.') },
          { id: 'c-pile', front: B('Dồn táo lại thì có ít đi không?', 'If you pile the apples up, are there fewer?'), back: B('Không. Số táo vẫn vậy.', 'No. The number stays the same.'), figure: { svg: kpMove, alt: B('Ba quả táo xếp hàng và ba quả táo dồn lại.', 'Three apples in a row and the same three in a pile.') } },
          { id: 'c-zero', front: B('Đĩa trống có mấy quả?', 'How many apples on an empty plate?'), back: B('0 quả. Đó là số 0.', '0 apples. That is zero.') },
          { id: 'c-ten', front: B('Khung mười ô đầy là số mấy?', 'What number is a full ten frame?'), back: B('Số 10.', 'Ten.') }
        ]
      }
    }
  };

  KL.registerLesson(lesson);
})(typeof window !== 'undefined' ? window : globalThis);
