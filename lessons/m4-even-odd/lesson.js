/* CHỜ ĐỐI CHIẾU SGK
 * m4-even-odd — Số chẵn, số lẻ: chia đôi có vừa không? (Toán 4 · Số chẵn, số lẻ).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function dotPair(x, y, fill) {
    return '<g class="obj-dot"><circle cx="' + x + '" cy="' + y + '" r="8" fill="' + fill + '"/></g>';
  }

  /* ---------- Hook figure: 15 students represented as 15 neat heads/dots (7 pairs + 1) ---------- */
  var figHook = (function () {
    var s = '';
    for (var i = 0; i < 15; i++) {
      var col = i % 8;
      var row = Math.floor(i / 8);
      var cx = 56 + col * 42;
      var cy = 48 + row * 48;
      s += '<g class="obj-child"><circle cx="' + cx + '" cy="' + cy + '" r="13" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/></g>';
    }
    s += T(200, 152, '15 bạn xếp thành từng đôi', '15 children lining up in pairs', { size: 22, weight: 800, fill: INK });
    return card(s, 192);
  })();

  /* ---------- Chain (4 visual cards) ---------- */
  /** n buttons in pairs from (x, y): blue pairs, a red button for the one left. */
  function rowPairs(x, y, n, col) {
    var g = '';
    for (var i = 0; i < Math.floor(n / 2); i++) g += '<rect x="' + (x + i * 34 - 13) + '" y="' + (y - 14) + '" width="26" height="54" rx="12" fill="#ffffff" stroke="' + col + '" stroke-width="2"/>' + dotPair(x + i * 34, y, col) + dotPair(x + i * 34, y + 26, col);
    return n % 2 ? g + dotPair(x + Math.floor(n / 2) * 34, y, RED) : g;
  }
  var picChain1 = (function () {
    var s = rowPairs(62, 34, 6, BLUE) + rowPairs(252, 34, 7, AMBER);
    s += T(96, 106, '6: vừa hết', '6: none left', { size: 22, weight: 800, fill: BLUE }) + T(290, 106, '7: thừa 1', '7: 1 left', { size: 22, weight: 800, fill: RED });
    return card(s, 142);
  })();

  var picChain2 = (function () {
    var s = '';
    [['5', '#ffffff', INK], ['1', '#ffffff', INK], ['8', '#dbeafe', BLUE]].forEach(function (d, i) {
      s += '<rect x="' + (110 + i * 62) + '" y="16" width="54" height="62" rx="8" fill="' + d[1] + '" stroke="' + d[2] + '" stroke-width="2.5"/><text x="' + (137 + i * 62) + '" y="59" text-anchor="middle" font-size="34" font-weight="800" fill="' + d[2] + '">' + d[0] + '</text>';
    });
    s += T(200, 108, 'Tận cùng 0, 2, 4, 6, 8: chẵn', 'Ends in 0, 2, 4, 6, 8: even', { size: 22, weight: 800, fill: INK });
    return card(s, 146);
  })();

  var picChain3 = (function () {
    var s = '';
    [12, 14, 16, 18].forEach(function (n, i) {
      var x = 26 + i * 94;
      s += '<rect x="' + x + '" y="52" width="64" height="44" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/><text x="' + (x + 32) + '" y="83" text-anchor="middle" font-size="24" font-weight="800" fill="' + GREEN + '">' + n + '</text>';
      if (i < 3) s += '<path d="M' + (x + 36) + ',46 Q' + (x + 79) + ',14 ' + (x + 122) + ',46" fill="none" stroke="' + INK + '" stroke-width="2.5"/><text x="' + (x + 79) + '" y="22" text-anchor="middle" font-size="22" font-weight="800" fill="' + INK + '">+2</text>';
    });
    return card(s, 112);
  })();

  var picChain4 = (function () {
    var s = rowPairs(40, 34, 5, BLUE) + '<text x="150" y="56" text-anchor="middle" font-size="28" font-weight="800" fill="' + INK + '">+</text>' + rowPairs(188, 34, 3, AMBER);
    s += KL.svg.arrow(254, 47, 296, 47, INK, 4) + '<rect x="318" y="16" width="34" height="62" rx="14" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' + dotPair(335, 34, RED) + dotPair(335, 60, RED);
    s += T(200, 110, 'Hai cái thừa thành một đôi', 'The two left over make a pair', { size: 22, weight: 800, fill: GREEN });
    return card(s, 146);
  })();

  /* ---------- Question figures ---------- */
  var figC1 = (function () {
    var s = '';
    var tickets = [{ n: '518', x: 24 }, { n: '643', x: 148 }, { n: '829', x: 272 }];
    tickets.forEach(function (t) {
      s += '<g class="obj-ticket"><rect x="' + t.x + '" y="32" width="104" height="62" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
      s += '<text x="' + (t.x + 52) + '" y="72" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">' + t.n + '</text></g>';
    });
    s += T(200, 136, 'Ba số vé xe buýt', 'Three bus ticket numbers', { size: 22, weight: 800, fill: INK });
    return card(s, 178);
  })();

  var figC2 = (function () {
    var s = '';
    var houses = [{ x: 32, lbl: '?' }, { x: 152, lbl: '47' }, { x: 272, lbl: '?' }];
    houses.forEach(function (h) {
      s += '<g class="obj-house"><polygon points="' + (h.x - 4) + ',64 ' + (h.x + 48) + ',26 ' + (h.x + 100) + ',64" fill="#ea580c"/>';
      s += '<rect x="' + h.x + '" y="64" width="96" height="58" rx="4" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
      s += '<text x="' + (h.x + 48) + '" y="102" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">' + h.lbl + '</text></g>';
    });
    s += T(200, 158, 'Dãy nhà số lẻ cùng một bên', 'Odd-numbered houses on one side', { size: 22, weight: 800, fill: INK });
    return card(s, 198);
  })();

  var figP1 = (function () {
    var s = '';
    var cards = [{ n: '3', x: 54 }, { n: '6', x: 162 }, { n: '9', x: 270 }];
    cards.forEach(function (c) {
      s += '<g class="obj-card"><rect x="' + c.x + '" y="30" width="76" height="82" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/>';
      s += '<text x="' + (c.x + 38) + '" y="82" text-anchor="middle" font-size="28" font-weight="800" fill="' + BLUE + '">' + c.n + '</text></g>';
    });
    s += T(200, 150, 'Ghép số chẵn lớn nhất', 'Build the largest even number', { size: 22, weight: 800, fill: INK });
    return card(s, 190);
  })();

  var figP2 = (function () {
    var s = '<rect x="36" y="22" width="328" height="72" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="2.5"/><path d="M36,46 H364 M36,70 H364" stroke="#bfdbfe" stroke-width="1.5"/>';
    s += '<text x="200" y="69" text-anchor="middle" font-size="28" font-weight="800" fill="' + INK + '">247 + 385 = 631</text>';
    return card(s + T(200, 126, 'Vở của Nam', 'Nam’s notebook', { size: 22, weight: 800, fill: INK }), 164);
  })();

  var figP3 = (function () {
    var s = '';
    for (var i = 0; i < 29; i++) s += '<g class="obj-child"><circle cx="' + (26 + (i % 10) * 23) + '" cy="' + (34 + Math.floor(i / 10) * 26) + '" r="9" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="1.5"/></g>';
    s += KL.svg.arrow(296, 60, 260, 60, INK, 4);
    for (var k = 0; k < 2; k++) s += '<g class="obj-child"><circle cx="' + (324 + k * 30) + '" cy="60" r="11" fill="#fbbf24" stroke="' + AMBER + '" stroke-width="2"/></g>';
    s += T(130, 124, '29 bạn', '29 children', { size: 22, weight: 800, fill: BLUE }) + T(338, 124, 'thêm 2', '2 more', { size: 22, weight: 800, fill: AMBER });
    return card(s, 162);
  })();

  var figP4 = (function () {
    var s = '';
    for (var b = 0; b < 3; b++) {
      var x = 20 + b * 88;
      s += '<path d="M' + x + ',34 H' + (x + 70) + ' L' + (x + 64) + ',106 H' + (x + 6) + ' Z" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
      for (var k = 0; k < 4; k++) s += dotPair(x + 24 + (k % 2) * 22, 58 + Math.floor(k / 2) * 26, BLUE);
    }
    s += '<rect x="300" y="38" width="80" height="64" rx="10" fill="#ffffff" stroke="' + RED + '" stroke-width="2.5" stroke-dasharray="7 5"/><text x="340" y="82" text-anchor="middle" font-size="32" font-weight="800" fill="' + RED + '">?</text>';
    s += T(134, 134, 'Mỗi túi 4 cái', '4 in each bag', { size: 22, weight: 800, fill: AMBER }) + T(340, 134, 'Còn thừa', 'Left over', { size: 22, weight: 800, fill: RED });
    return card(s, 170);
  })();

  var figA1 = (function () {
    var s = '<path d="M14,30 H386" stroke="#64748b" stroke-width="3"/>';
    for (var i = 0; i < 19; i++) {
      var x = 22 + (i % 10) * 37, y = 32 + Math.floor(i / 10) * 56;
      if (i === 10) s += '<path d="M14,86 H386" stroke="#64748b" stroke-width="3"/>';
      s += '<path class="obj-sock" d="M' + x + ',' + y + ' h13 v20 l10,8 q3,8 -6,8 h-9 q-8,-3 -8,-12 Z" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>';
    }
    return card(s + T(200, 150, '19 chiếc tất giống nhau', '19 socks, all the same', { size: 22, weight: 800, fill: INK }), 188);
  })();

  var figA2 = (function () {
    var s = '<rect x="14" y="14" width="138" height="116" rx="10" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2"/><rect x="164" y="14" width="72" height="116" rx="6" fill="#94a3b8"/><path d="M200,24 V122" stroke="#ffffff" stroke-width="3" stroke-dasharray="10 8"/><rect x="248" y="14" width="138" height="116" rx="10" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>';
    s += T(83, 42, 'Bên trái', 'Left side', { size: 22, weight: 800, fill: BLUE }) + T(83, 98, 'Ngày chẵn', 'Even dates', { size: 22, weight: 700, fill: INK });
    s += T(317, 42, 'Bên phải', 'Right side', { size: 22, weight: 800, fill: AMBER }) + T(317, 98, 'Ngày lẻ', 'Odd dates', { size: 22, weight: 700, fill: INK });
    return card(s, 144);
  })();

  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var boxes = [
      { x: 10, y: 12, col: BLUE, bg: '#e0f2fe', vi: '1. Xếp đôi', en: '1. Pair up', v2: 'lẻ thì thừa 1', e2: 'odd leaves 1', pic: rowPairs(58, 86, 7, BLUE) },
      { x: 204, y: 12, col: AMBER, bg: '#fef3c7', vi: '2. Hàng đơn vị', en: '2. Ones digit', v2: 'nhìn chữ số cuối', e2: 'look at the last digit', pic: ['5', '1', '8'].map(function (d, k) { return '<rect x="' + (222 + k * 52) + '" y="72" width="46" height="54" rx="6" fill="' + (k === 2 ? '#fcd34d' : '#ffffff') + '" stroke="' + AMBER + '" stroke-width="2.5"/><text x="' + (245 + k * 52) + '" y="110" text-anchor="middle" font-size="28" font-weight="800" fill="' + INK + '">' + d + '</text>'; }).join('') },
      { x: 10, y: 214, col: GREEN, bg: '#dcfce7', vi: '3. Liền sau', en: '3. The next one', v2: 'thêm 2', e2: 'add 2', pic: ['45', '47', '49'].map(function (d, k) { return '<text x="' + (48 + k * 55) + '" y="312" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">' + d + '</text>' + (k < 2 ? '<path d="M' + (52 + k * 55) + ',286 q24,-22 48,0" fill="none" stroke="' + GREEN + '" stroke-width="3"/>' : ''); }).join('') },
      { x: 204, y: 214, col: RED, bg: '#fee2e2', vi: '4. Cộng lại', en: '4. Adding', v2: 'lẻ + lẻ = chẵn', e2: 'odd + odd = even', pic: '<rect x="280" y="272" width="34" height="62" rx="14" fill="#ffffff" stroke="' + RED + '" stroke-width="3"/>' + dotPair(297, 290, RED) + dotPair(297, 316, RED) }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 32, b.vi, b.en, { size: 20, weight: 800, fill: b.col });
      s += T(b.x + 93, b.y + 156, b.v2, b.e2, { size: 20, weight: 700, fill: INK });
      s += b.pic;
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm4-even-odd',
    version: 1,
    minutes: 25,
    summary: q('Nhận biết số chẵn, số lẻ bằng xếp đôi và chữ số hàng đơn vị, tìm số cùng bên phố và đoán tổng là chẵn hay lẻ.',
      'Spot even and odd numbers by pairing and ones digits, find the next house number, and tell if a sum is even or odd.'),

    terms: [
      { vi: 'số chẵn', en: 'even number', note: q('số chia hết cho 2, xếp vừa thành từng đôi, tận cùng là 0, 2, 4, 6 hoặc 8', 'a number that pairs up with none left, ending in 0, 2, 4, 6, or 8') },
      { vi: 'số lẻ', en: 'odd number', note: q('số chia 2 dư 1, xếp đôi luôn thừa 1, tận cùng là 1, 3, 5, 7 hoặc 9', 'a number leaving 1 when paired, ending in 1, 3, 5, 7, or 9') },
      { vi: 'hàng đơn vị', en: 'ones digit', note: q('chữ số ngoài cùng bên phải quyết định cả số là chẵn hay lẻ', 'the last digit on the right; it tells you if the number is even or odd') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Toán 4: Số chẵn, số lẻ', 'Grade 4 Maths: Even and odd numbers (Vietnamese)'),
        url: search('Toán lớp 4 số chẵn số lẻ') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Số chẵn và số lẻ (tiếng Anh)', 'Even and odd numbers (English)'),
        url: search('even and odd numbers primary maths pairing') }
    ],

    steps: {
      hook: {
        scenario: q('Lớp 4A có 15 bạn chuẩn bị đi tham quan và cô giáo cho cả lớp xếp thành từng đôi đi cùng nhau.',
          'Class 4A has 15 children lining up in pairs for a school trip.'),
        figure: { svg: figHook, alt: q('15 hình tròn đại diện cho 15 bạn học sinh chuẩn bị xếp thành từng đôi.', '15 circles showing 15 children ready to line up in pairs.') },
        prompt: q('Khi 15 bạn xếp thành từng đôi thì có bạn nào bị đứng lẻ một mình không?',
          'When 15 children line up in pairs, is anyone left without a partner?'),
        options: [
          { text: q('Không, vì 15 chia đôi vừa đủ', 'No, 15 pairs up evenly') },
          { text: q('Có, thừa đúng 1 bạn đứng lẻ', 'Yes, exactly 1 child is left') },
          { text: q('Có, thừa 5 bạn đứng lẻ', 'Yes, 5 children are left') }
        ],
        answer: 1,
        reveal: q('15 bạn xếp được 7 đôi (14 bạn) và thừa đúng 1 bạn đứng lẻ, nên 15 là số lẻ.',
          '15 children make 7 pairs (14) with 1 child left over, so 15 is an odd number.')
      },

      explore: {
        intro: q('**Hai rổ nút & Hai bên phố:** chỉnh số nút mỗi rổ, bấm **Xếp đôi** rồi **Dồn hai rổ**; sau đó xếp 5 số nhà và thử **Đoán trước**.',
          '**Two baskets & Street sides:** adjust buttons, tap **Pair up** then **Merge baskets**; next sort 5 house numbers and try **Predict**.'),
        widget: 'm4-even-odd/pairs',
        tasks: [
          { id: 't-merge', auto: true, text: q('Chỉnh cả hai rổ đều có nút thừa rồi bấm **Dồn hai rổ** để thấy không còn thừa.', 'Make both baskets have a leftover button, then tap **Merge baskets**.') },
          { id: 't-street', auto: true, text: q('Vào **Hai bên phố**, đặt đúng cả 5 số nhà vào Bên chẵn hoặc Bên lẻ.', 'Open **Street sides** and place all 5 house numbers on the right side.') },
          { id: 't-predict', auto: true, text: q('Vào **Đoán trước**, đoán tổng 3 số lẻ là chẵn hay lẻ rồi xem xếp đôi.', 'Open **Predict**, guess whether 3 odd numbers add to even or odd, then view.') }
        ]
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Bốn điều tạo nên số chẵn và số lẻ', 'Four ideas behind even and odd'), items: [
            { svg: picChain1, alt: q('6 chấm xếp vừa 3 đôi; 7 chấm xếp 3 đôi thừa 1.', '6 dots form 3 pairs; 7 dots form 3 pairs with 1 left.'),
              text: q('Số chẵn xếp vừa từng đôi; số lẻ thừa đúng 1.', 'Even numbers pair up evenly; odd numbers leave 1.') },
            { svg: picChain2, alt: q('Số 518, chữ số 8 ở cuối được tô màu.', 'The number 518 with its last digit, 8, coloured.'),
              text: q('Chỉ nhìn chữ số hàng đơn vị vì mỗi chục đều xếp đôi hết.', 'Only check the ones digit since every ten pairs up.') },
            { svg: picChain3, alt: q('Dãy số chẵn liên tiếp 12, 14, 16, 18 cách nhau 2.', 'Consecutive even numbers 12, 14, 16, 18 step by 2.'),
              text: q('Hai số chẵn liên tiếp hay hai số lẻ liên tiếp cách nhau 2.', 'Consecutive even or consecutive odd numbers differ by 2.') },
            { svg: picChain4, alt: q('5 và 3 chấm, mỗi bên thừa 1; hai chấm thừa ghép thành một đôi.', '5 and 3 dots, each with 1 left; the two left over make a pair.'),
              text: q('Lẻ + lẻ = chẵn vì hai cái thừa ghép thành một đôi.', 'Odd + odd = even as the two leftovers pair up.') }
          ] },

          { type: 'callout', kind: 'myth', text: q('**“Số 0 không chẵn cũng không lẻ.”** Sai! Số 0 chia đôi vừa hết (0 đôi, không thừa) nên 0 là số chẵn.',
            '**“0 is neither even nor odd.”** Wrong! 0 splits evenly into 0 pairs with none left, so 0 is even.') },

          { type: 'check', question: { id: 'm4eo-c1', type: 'mcq',
            prompt: q('Trong ba số vé xe buýt 518, 643 và 829, số nào là số chẵn?',
              'Among the three bus ticket numbers 518, 643, and 829, which one is even?'),
            figure: { svg: figC1, alt: q('Ba tấm vé xe buýt ghi các số 518, 643 và 829.', 'Three bus tickets showing 518, 643, and 829.') },
            options: [
              { text: q('Số 518', '518'), correct: true, feedback: { vi: 'Đúng rồi. Dù bắt đầu bằng 5, chữ số hàng đơn vị là 8 nên 518 là số chẵn.', en: 'Right. Even though it starts with 5, the ones digit is 8 so 518 is even.' } },
              { text: q('Số 643', '643'), feedback: { vi: 'Đừng nhìn chữ số đầu; con xem chữ số ngoài cùng bên phải của 643 là số nào.', en: 'Do not judge by the first digit; check the rightmost digit of 643.' } },
              { text: q('Số 829', '829'), feedback: { vi: 'Chữ số hàng trăm là 8 nhưng 9 chiếc ở hàng đơn vị xếp đôi có vừa không?', en: 'The hundreds digit is 8, but can 9 in the ones place pair up evenly?' } }
            ],
            explain: q('Chỉ chữ số hàng đơn vị quyết định chẵn lẻ: 518 tận cùng là 8 nên là số chẵn.',
              'Only the ones digit matters: 518 ends in 8, so it is even.') } },

          { type: 'check', question: { id: 'm4eo-c2', type: 'mcq',
            prompt: q('Bên dãy nhà số lẻ, ngôi nhà ở giữa mang số 47. Hai nhà sát bên cùng dãy mang hai số nào?',
              'On the odd side of a street, the middle house is 47. What are the two neighbouring house numbers?'),
            figure: { svg: figC2, alt: q('Ba ngôi nhà sát nhau bên dãy lẻ: nhà giữa số 47, hai nhà hai bên ghi dấu hỏi.', 'Three adjacent houses on the odd side: middle is 47, neighbours show question marks.') },
            options: [
              { text: q('46 và 48', '46 and 48'), feedback: { vi: '46 và 48 là hai số chẵn, nằm ở phía bên kia đường rồi nhé.', en: '46 and 48 are even numbers, across on the other side of the street.' } },
              { text: q('44 và 50', '44 and 50'), feedback: { vi: '44 và 50 có phải số lẻ không? Con đếm thử vài số lẻ từ 41.', en: 'Are 44 and 50 odd? Count a few odd numbers from 41.' } },
              { text: q('45 và 49', '45 and 49'), correct: true, feedback: { vi: 'Đúng rồi. Hai số lẻ sát bên 47 là 47 − 2 = 45 và 47 + 2 = 49.', en: 'Right. The odd numbers next to 47 are 47 − 2 = 45 and 47 + 2 = 49.' } }
            ],
            explain: q('Hai số lẻ liên tiếp cách nhau 2 đơn vị nên hai nhà sát bên nhà 47 là 45 và 49.',
              'Consecutive odd numbers differ by 2, so the houses beside 47 are 45 and 49.') } }
        ]
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Chẵn xếp đôi vừa, lẻ thừa 1; 2. Nhìn hàng đơn vị 0, 2, 4, 6, 8; 3. Liên tiếp cách nhau 2; 4. Lẻ + lẻ = chẵn.',
            '4-box summary: 1. Even pairs up, odd leaves 1; 2. Ones digit 0,2,4,6,8; 3. Consecutive step by 2; 4. Odd + odd = even.'),
          caption: q('Bốn điều cần nhớ về số chẵn và số lẻ.', 'Four key ideas for even and odd numbers.') },
        keyPoints: [
          { svg: picChain1, alt: q('Số chẵn xếp vừa đôi, số lẻ thừa 1.', 'Even pairs up, odd leaves 1.'),
            text: q('Chẵn xếp vừa đôi; lẻ luôn thừa 1.', 'Even pairs up; odd leaves 1.') },
          { svg: picChain2, alt: q('Chỉ nhìn chữ số hàng đơn vị.', 'Check only the ones digit.'),
            text: q('Chỉ nhìn chữ số hàng đơn vị.', 'Check only the ones digit.') },
          { svg: picChain3, alt: q('12, 14, 16, 18: mỗi bước thêm 2.', '12, 14, 16, 18: add 2 each time.'),
            text: q('Số chẵn liền sau: thêm 2.', 'The next even number: add 2.') },
          { svg: picChain4, alt: q('Lẻ cộng lẻ thành chẵn.', 'Odd plus odd makes even.'),
            text: q('Hai số lẻ cộng lại được số chẵn.', 'Two odd numbers add to an even one.') }
        ],
        links: [
          { lesson: 'm3-mul-div', note: q('Ở bài Nhân chia, con đã biết phép chia hết và phép chia có dư khi chia một số cho 2.', 'From Multiply & Divide, you already know exact division and division with a remainder when dividing by 2.') }
        ]
      },

      practice: {
        questions: [
          { id: 'm4eo-p1', type: 'mcq', kind: 'compute',
            prompt: q('Từ ba thẻ chữ số 3, 6 và 9, số chẵn lớn nhất có ba chữ số lập được là số nào?', 'With the digit cards 3, 6 and 9, what is the largest even 3-digit number you can make?'),
            figure: { svg: figP1, alt: q('Ba thẻ chữ số 3, 6 và 9.', 'Three digit cards: 3, 6 and 9.') },
            options: [
              { text: q('963', '963'), feedback: q('Số này lớn nhất, nhưng chữ số hàng đơn vị là mấy?', 'This is the largest, but what is its ones digit?') },
              { text: q('936', '936'), correct: true, feedback: q('Đúng rồi. 6 phải đứng cuối để có số chẵn, rồi xếp 9 trước 3.', 'Right. 6 must be last to make an even number, then 9 goes before 3.') },
              { text: q('396', '396'), feedback: q('Số này chẵn rồi. Đổi chỗ hai thẻ nào thì được số lớn hơn mà vẫn chẵn?', 'This is even. Which two cards can you swap to get a larger number that is still even?') }
            ],
            explain: q('Trong ba thẻ chỉ có 6 là chẵn nên 6 đứng cuối. Còn lại 9 và 3: xếp 9 trước được 936.', 'Only 6 is even, so it goes last. Put 9 before 3 to get 936.') },

          { id: 'm4eo-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Nam viết 247 + 385 = 631. Không cần tính lại, vì sao biết ngay Nam sai?', 'Nam writes 247 + 385 = 631. Without adding again, how can you tell it is wrong?'),
            figure: { svg: figP2, alt: q('Trang vở của Nam ghi 247 + 385 = 631.', 'Nam’s notebook page shows 247 + 385 = 631.') },
            options: [
              { text: q('Lẻ cộng lẻ phải ra số chẵn', 'Odd plus odd must be even'), correct: true, feedback: q('Đúng rồi. 247 và 385 đều lẻ, tổng phải chẵn mà 631 lại lẻ.', 'Right. 247 and 385 are both odd, so the sum must be even, but 631 is odd.') },
              { text: q('Cộng hai số nào cũng ra số chẵn', 'Any two numbers add to an even one'), feedback: q('Con thử 2 + 3. Kết quả là chẵn hay lẻ?', 'Try 2 + 3. Is the answer even or odd?') },
              { text: q('Có chữ số 4 và 8 thì tổng phải chẵn', 'With digits 4 and 8, the sum must be even'), feedback: q('4 và 8 đứng ở hàng chục. Muốn biết chẵn hay lẻ thì nhìn hàng nào?', '4 and 8 are in the tens place. Which place tells you even or odd?') }
            ],
            explain: q('Hai số lẻ cộng lại luôn được số chẵn, mà 631 là số lẻ nên chắc chắn sai. Tổng đúng là 632.', 'Two odd numbers always add to an even number. 631 is odd, so it must be wrong. The right sum is 632.') },

          { id: 'm4eo-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Đội múa có 29 bạn. Nếu thêm 2 bạn vào đội thì cả đội có xếp vừa thành từng đôi không?', 'A dance team has 29 children. If 2 more children join, can the whole team stand in pairs?'),
            figure: { svg: figP3, alt: q('29 chấm tròn và mũi tên thêm 2 chấm nữa.', '29 dots and an arrow adding 2 more.') },
            options: [
              { text: q('Có, vì 2 là số chẵn', 'Yes, because 2 is even'), feedback: q('Số thêm vào là chẵn. Còn tổng số bạn lúc này thì sao?', 'The number joining is even. What about the whole team now?') },
              { text: q('Không, vẫn thừa 1 bạn', 'No, 1 child is still left'), correct: true, feedback: q('Đúng rồi. Hai bạn mới thành một đôi, bạn lẻ lúc đầu vẫn lẻ.', 'Right. The 2 new children make a pair, and the first child left over is still alone.') },
              { text: q('Có, bạn lẻ sẽ ghép với bạn mới', 'Yes, the one left joins a new child'), feedback: q('Bạn lẻ ghép với một bạn mới. Thế bạn mới còn lại đứng với ai?', 'The one left pairs with a new child. Who stands with the other new child?') }
            ],
            explain: q('29 là số lẻ. Thêm 2 là thêm đúng một đôi, nên 31 vẫn là số lẻ và vẫn thừa 1 bạn.', '29 is odd. Adding 2 adds just one pair, so 31 is still odd and 1 child is still left.') },

          { id: 'm4eo-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Phép chia có dư: có một số lẻ cái kẹo, xếp mỗi túi 4 cái tới khi không đủ một túi nữa. Có thể thừa mấy cái?', 'Connecting to Remainders: an odd number of sweets goes into bags of 4 until there are not enough for another bag. How many may be left?'),
            figure: { svg: figP4, alt: q('Các túi 4 chiếc kẹo và một ô dấu hỏi ghi số kẹo thừa.', 'Bags of 4 sweets and a box with a question mark for the sweets left.') },
            options: [
              { text: q('2 cái', '2 sweets'), feedback: q('Kẹo trong túi xếp vừa đôi, 2 cái thừa cũng vừa đôi. Vậy cả đống kẹo là số chẵn hay lẻ?', 'Sweets in bags pair up, and so do 2 left over. Is the whole pile even or odd then?') },
              { text: q('4 cái', '4 sweets'), feedback: q('Còn 4 cái thì có xếp thêm được một túi nữa không?', 'If 4 are left, can you fill one more bag?') },
              { text: q('3 cái', '3 sweets'), correct: true, feedback: q('Đúng rồi. Túi nào cũng chẵn, nên phần thừa phải lẻ thì tổng mới lẻ.', 'Right. Every bag is even, so the part left must be odd to make an odd total.') }
            ],
            explain: q('Các túi 4 cái gộp lại luôn là số chẵn. Tổng là số lẻ nên phần thừa phải lẻ và bé hơn 4: thừa 1 hoặc 3 cái.', 'Bags of 4 always add to an even number. The total is odd, so the part left is odd and less than 4: 1 or 3 sweets.') }
        ]
      },

      apply: {
        intro: q('Từ việc xếp đôi tất buổi sáng đến biển đỗ xe theo ngày chẵn lẻ, số chẵn, số lẻ có ở khắp nơi.',
          'From pairing socks to even-odd parking signs, even and odd numbers are everywhere.'),
        questions: [
          { id: 'm4eo-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Nhà Mai phơi 19 chiếc tất giống hệt nhau. Gió thổi bay mất vài chiếc, số còn lại xếp vừa thành từng đôi. Có thể đã bay mất mấy chiếc?', 'Mai’s family hangs up 19 socks, all the same. The wind takes some, and the rest make exact pairs. How many may be gone?'),
            figure: { svg: figA1, alt: q('19 chiếc tất cam phơi trên hai dây.', '19 orange socks on two washing lines.') },
            options: [
              { text: q('3 chiếc', '3 socks'), correct: true, feedback: q('Đúng rồi. Còn 16 chiếc, xếp vừa 8 đôi. Mất một số lẻ thì số còn lại mới chẵn.', 'Right. 16 socks are left, exactly 8 pairs. An odd number must go to leave an even number.') },
              { text: q('2 chiếc', '2 socks'), feedback: q('Con tính số tất còn lại: xếp đôi có thừa không?', 'Work out how many are left. Do they pair up exactly?') },
              { text: q('4 chiếc', '4 socks'), feedback: q('4 là số chẵn, nhưng số tất còn lại có chẵn không?', '4 is even, but is the number left even?') }
            ],
            explain: q('19 là số lẻ. Bớt đi một số chẵn thì vẫn còn số lẻ. Bớt 3 còn 16, là số chẵn nên xếp vừa đôi.', '19 is odd. Take away an even number and an odd number is left. Take away 3 and 16 is left, which is even, so the socks pair up.') },

          { id: 'm4eo-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Con phố quy định đỗ xe bên trái vào ngày chẵn, bên phải vào ngày lẻ. Ngày 24 và 25 thì đỗ bên nào?',
              'A street allows parking on the left on even days and on the right on odd days. Where do cars park on the 24th and the 25th?'),
            figure: { svg: figA2, alt: q('Biển quy định đường: Bên trái ngày chẵn, Bên phải ngày lẻ; hỏi ngày 24 và ngày 25.', 'Street rule: Left side even days, Right side odd days; asking about days 24 and 25.') },
            options: [
              { text: q('Cả hai ngày đều bên trái', 'Both days on the left'), feedback: { vi: 'Con xem chữ số hàng đơn vị của 24 và 25: hai ngày liên tiếp có cùng chẵn không?', en: 'Check the ones digits of 24 and 25: can two consecutive days both be even?' } },
              { text: q('Ngày 24 bên phải, 25 bên trái', '24th right, 25th left'), feedback: { vi: 'Con xem 24 là chẵn hay lẻ, rồi đọc lại bảng bên trái.', en: 'Is 24 even or odd? Then read the left sign again.' } },
              { text: q('Ngày 24 bên trái, 25 bên phải', '24th left, 25th right'), correct: true, feedback: { vi: 'Đúng rồi. 24 là ngày chẵn nên đỗ bên trái; 25 là ngày lẻ nên đỗ bên phải.', en: 'Right. 24 is even so park on the left; 25 is odd so park on the right.' } }
            ],
            explain: q('Ngày 24 tận cùng là 4 (chẵn) → bên trái; ngày 25 tận cùng là 5 (lẻ) → bên phải.',
              '24 ends in 4 (even) → left side; 25 ends in 5 (odd) → right side.') }
        ],
        mission: q('**Thử ở nhà:** đi dạo trước cổng nhà cùng người lớn, nhìn 4 số nhà liền nhau ở cùng một bên đường để kiểm tra xem chúng có cách nhau đúng 2 đơn vị không.',
          '**Try at home:** with an adult, look at 4 house numbers in a row on one side of a street and check if they jump by 2.')
      },

      review: {
        cards: [
          { id: 'r-def', front: q('Số chẵn khác số lẻ thế nào khi xếp thành từng đôi?', 'How do even and odd numbers differ when paired?'),
            back: q('Số chẵn xếp vừa hết không thừa; số lẻ luôn thừa đúng 1.', 'Even numbers pair up with none left; odd numbers always leave 1.') },
          { id: 'r-ones', front: q('Làm sao nhận nhanh một số có bốn chữ số là chẵn hay lẻ?', 'How can you quickly tell if a 4-digit number is even or odd?'),
            back: q('Chỉ nhìn chữ số hàng đơn vị: 0, 2, 4, 6, 8 là chẵn; 1, 3, 5, 7, 9 là lẻ.', 'Check only the ones digit: 0, 2, 4, 6, 8 are even; 1, 3, 5, 7, 9 are odd.') },
          { id: 'r-zero', front: q('Số 0 là số chẵn hay số lẻ?', 'Is 0 an even number or an odd number?'),
            back: q('Số 0 là số chẵn vì chia đôi vừa hết (0 đôi, dư 0).', '0 is even because it splits into 0 pairs with remainder 0.') },
          { id: 'r-step', front: q('Hai số chẵn liên tiếp hơn kém nhau mấy đơn vị?', 'How much do two consecutive even numbers differ by?'),
            back: q('Hơn kém nhau đúng 2 đơn vị (hai số lẻ liên tiếp cũng vậy).', 'They differ by 2 (and consecutive odd numbers differ by 2 too).') },
          { id: 'r-sum', front: q('Cộng hai số lẻ với nhau được số chẵn hay số lẻ?', 'Does adding two odd numbers give an even or odd sum?'),
            back: q('Luôn ra số chẵn vì hai phần thừa 1 ghép lại thành một đôi mới.', 'Always even, because the two leftovers of 1 pair up together.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
