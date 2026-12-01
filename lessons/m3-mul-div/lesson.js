/* [Sonnet-B] m3-mul-div - Nhân, chia và phép chia có dư (lớp 3). Original text and figures. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', PURPLE = '#7c3aed', PINK = '#f472b6', MUTED = '#64748b', RED = '#dc2626', GREEN = '#15803d';

  function dot(x, y, fill, stroke, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 11) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function candy(x, y, left) { return dot(x, y, left ? '#fecaca' : PINK, left ? RED : '#9d174d', 9); }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 14) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  function array(x0, y0, rows, cols, cell) {
    var s = '';
    for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) s += dot(x0 + j * cell + cell / 2, y0 + i * cell + cell / 2, i % 2 ? '#a78bfa' : PURPLE, '#4c1d95', cell * 0.34);
    return s;
  }

  /* Figure: 3 rows of 4 (written 4 × 3: "4 taken 3 times", the Vietnamese textbook reading) and the turned array (3 × 4) */
  var figArray = '<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="330" fill="#f8fafc"/>' +
    box(40, 40, 188, 148, '#f5f3ff', PURPLE) + array(52, 52, 3, 4, 44) +
    T(134, 236, '3 hàng, mỗi hàng 4', '3 rows, 4 in each', { size: 17, weight: 700, fill: INK }) +
    T(134, 300, '4 × 3 = 12', '4 × 3 = 12', { size: 24, weight: 800, fill: PURPLE }) +
    '<path d="M268,120 Q320,70 372,120" fill="none" stroke="' + MUTED + '" stroke-width="5" stroke-linecap="round"/><path d="M360,100 L374,122 L350,124" fill="none" stroke="' + MUTED + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    T(320, 56, 'xoay', 'turn', { size: 17, weight: 700, fill: MUTED }) +
    box(412, 20, 148, 188, '#f5f3ff', PURPLE) + array(424, 32, 4, 3, 44) +
    T(486, 236, '4 hàng, mỗi hàng 3', '4 rows, 3 in each', { size: 17, weight: 700, fill: INK }) +
    T(486, 300, '3 × 4 = 12', '3 × 4 = 12', { size: 24, weight: 800, fill: PURPLE }) +
    '</svg>';

  /* Figure: 13 candies in bags of 4 -> 3 bags and 1 left */
  var figRemain = (function () {
    var s = '<svg viewBox="0 0 640 296" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="296" fill="#f8fafc"/>', i, j;
    for (i = 0; i < 3; i++) {
      s += box(30 + i * 140, 30, 124, 100, '#fde68a', '#b45309', 18);
      for (j = 0; j < 4; j++) s += candy(62 + i * 140 + (j % 2) * 56, 62 + Math.floor(j / 2) * 40, false);
    }
    s += box(470, 30, 100, 100, '#ffffff', RED, 18).replace('stroke-width="3"', 'stroke-width="3" stroke-dasharray="8 6"') + candy(520, 80, true);
    s += T(520, 160, 'dư 1', 'left over: 1', { size: 20, weight: 800, fill: RED });
    s += T(170, 160, '3 túi, mỗi túi 4 cái', '3 bags, 4 in each', { size: 18, weight: 700, fill: INK });
    s += T(170, 214, '13 : 4 = 3 (dư 1)', '13 ÷ 4 = 3 remainder 1', { size: 24, weight: 800, fill: PURPLE });
    s += T(500, 214, '1 bé hơn 4: hết vòng', '1 is less than 4: no more rounds', { size: 16, weight: 700, fill: RED });
    return s + '</svg>';
  })();

  /* Figure (summary): the whole lesson */
  var figMap = '<svg viewBox="0 0 760 520" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="520" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,225 L140,170"/><path d="M380,225 L620,170"/><path d="M380,295 L140,350"/><path d="M380,295 L620,350"/></g>' +
    box(240, 210, 280, 100, '#ede9fe', PURPLE) +
    T(380, 252, 'NHÂN VÀ CHIA', 'MULTIPLY AND DIVIDE', { size: 24, weight: 800, fill: '#4c1d95' }) +
    box(20, 20, 240, 150, '#ffffff', MUTED) + T(140, 56, 'NHÂN', 'MULTIPLY', { size: 20, weight: 800, fill: INK }) + T(140, 108, 'các nhóm bằng nhau', 'equal groups', { size: 15, fill: INK }) +
    box(500, 20, 240, 150, '#ffffff', MUTED) + T(620, 56, 'Đổi chỗ vẫn bằng', 'Swap: same answer', { size: 18, weight: 800, fill: INK }) + T(620, 120, '3 × 4 = 4 × 3', '3 × 4 = 4 × 3', { size: 22, weight: 800, fill: PURPLE }) +
    box(20, 350, 240, 150, '#ffffff', MUTED) + T(140, 384, 'CHIA', 'DIVIDE', { size: 20, weight: 800, fill: INK }) + T(140, 434, 'chia đều hoặc theo túi', 'equal shares or bags', { size: 14.5, fill: INK }) + T(140, 476, 'ngược của nhân', 'opposite of multiply', { size: 14.5, fill: INK }) +
    box(500, 350, 240, 150, '#fee2e2', RED) + T(620, 384, 'SỐ DƯ', 'REMAINDER', { size: 20, weight: 800, fill: '#7f1d1d' }) + T(620, 434, 'luôn bé hơn số chia', 'always LESS than the divisor', { size: 14.5, fill: INK }) + T(620, 480, '13 : 4 = 3 (dư 1)', '13 ÷ 4 = 3 r 1', { size: 15, weight: 700, fill: INK }) +
    '</svg>';

  /* Figure (apply): 13 children, 4 cars of 4 seats */
  var figCars = (function () {
    var s = '<svg viewBox="0 0 640 256" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="256" fill="#f8fafc"/>', i, j, n = 0;
    for (i = 0; i < 4; i++) {
      s += box(24 + i * 152, 30, 136, 96, '#dbeafe', '#1d4ed8', 16);
      for (j = 0; j < 4; j++) { if (n < 13) { s += dot(52 + i * 152 + j * 28, 78, '#fdba74', '#9a3412', 10); n++; } else s += '<circle cx="' + (52 + i * 152 + j * 28) + '" cy="78" r="10" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4 4"/>'; }
      s += T(92 + i * 152, 160, 'xe ' + (i + 1), 'car ' + (i + 1), { size: 16, weight: 700, fill: INK });
    }
    s += T(320, 212, '13 bạn, mỗi xe 4 chỗ', '13 children, 4 seats per car', { size: 17, weight: 800, fill: INK });
    return s + '</svg>';
  })();

  function q(s, en) { return { vi: s, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm3-mul-div',
    version: 2,
    minutes: 18,
    summary: q('Vì sao 13 bạn đi xe 4 chỗ lại cần 4 xe chứ không phải 3? Cùng tìm hiểu nhân, chia và số dư.', 'Why do 13 children in 4-seat cars need 4 cars, not 3? Let\'s explore multiplying, dividing and remainders.'),

    terms: [
      { vi: 'phép nhân', en: 'multiplication', note: q('gộp các nhóm bằng nhau', 'joining equal groups') },
      { vi: 'số chia', en: 'divisor', note: q('số ta chia cho', 'the number we divide by') },
      { vi: 'mảng (hàng và cột)', en: 'array (rows and columns)' },
      { vi: 'phép chia', en: 'division' },
      { vi: 'chia đều', en: 'sharing equally' },
      { vi: 'số dư', en: 'remainder', note: q('phần còn lại không đủ chia thêm', 'what is left and cannot be shared again') },
      { vi: 'chia hết', en: 'divides exactly', note: q('số dư bằng 0', 'the remainder is 0') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Lập bảng nhân 4', en: 'Building the four times table' },
        url: 'https://www.youtube.com/watch?v=GloMJ_LwzVA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Phép chia hết và phép chia có dư', en: 'Exact division and division with remainders' },
        url: 'https://www.youtube.com/watch?v=BthpSkIUWzM' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-30',
        title: { vi: 'Nhóm bằng nhau trong phép nhân', en: 'Equal groups in multiplication' },
        url: 'https://www.youtube.com/watch?v=RNxwasijbAo' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Chia có dư cho trẻ em (tiếng Anh)', 'Division with remainders for kids (English)'),
        url: search('division with remainders for kids grade 3') }
    ],

    steps: {
      hook: {
        scenario: q('Lớp con đi tham quan. Có 13 bạn. Mỗi xe ngồi được 4 bạn.', 'Your class goes on a trip. There are 13 children. Each car seats 4.'),
        prompt: q('Cần mấy xe để chở hết các bạn?', 'How many cars do you need to take everyone?'),
        options: [
          { text: q('3 xe', '3 cars') },
          { text: q('4 xe', '4 cars') },
          { text: q('3 xe, mỗi xe cho 1 bạn ngồi chen', '3 cars, one child squeezes into each') }
        ],
        answer: 1,
        reveal: q('Cần 4 xe. 3 xe chỉ chở được 12 bạn. Xe 4 chỗ không chở được 5 bạn.\nCòn 1 bạn nữa nên phải thêm một xe. Bạn còn lại ấy gọi là số dư.', 'You need 4 cars. 3 cars carry only 12 children. A 4-seat car cannot carry 5.\nOne child is still waiting, so we need one more car. That child is the remainder.')
      },

      explore: {
        intro: q('Có hai chế độ. Chế độ thứ nhất xếp các chấm thành **hàng và cột**. Chế độ thứ hai là **chia kẹo**. Con bấm các nút to và nhìn kỹ nhé.', 'There are two views. One lines dots up in **rows and columns**. The other **shares candies**. Press the big buttons and look closely.'),
        widget: 'm3-mul-div/share-lab',
        tasks: [
          { id: 'array', auto: true, text: q('Ở chế độ “Hàng và cột”, chọn số hàng khác số chấm mỗi hàng rồi bấm “Xoay mảng”. Số chấm có đổi không?', 'In “Rows and columns”, set the number of rows different from the dots in each row, then press “Turn the array”. Does the number of dots change?') },
          { id: 'share', auto: true, text: q('Ở chế độ “Chia kẹo”, chia đều vào đĩa, ví dụ 12 kẹo cho 3 đĩa. Bấm “Chia một vòng” đến hết. Mỗi đĩa được mấy cái?', 'In “Share candies”, use plates (for example 12 candies, 3 plates). Press “One round” until done. How many on each plate?') },
          { id: 'bags', auto: true, text: q('Đổi sang “Chia theo túi” (ví dụ mỗi túi 3 cái). Được mấy túi?', 'Switch to “Fill bags” (for example 3 in each bag). How many bags can you fill?') },
          { id: 'remainder', auto: true, text: q('Chọn số kẹo chia có dư, ví dụ 13 kẹo và số 4. Chia đến hết. Còn mấy cái? Vì sao không chia thêm được?', 'Change to a number that leaves a remainder (for example 13 candies and the number 4). Share until done. How many are left? Why can we not share more?') }
        ],
        phet: {
          sim: 'arithmetic', locale: 'vi',
          title: q('Số học', 'Arithmetic'),
          task: q('Mở mô phỏng và thử vài bài nhân hoặc chia. Mỗi lần, con hãy nghĩ xem có mấy nhóm và mỗi nhóm có mấy cái.', 'Open the simulation and try a few multiplication or division tasks. Each time, think: how many groups, and how many in each?')
        }
      },

      why: {
        blocks: [
          { type: 'text', text: q('**Phép nhân** là gộp các nhóm **bằng nhau**. 3 × 4 nghĩa là **3 được lấy 4 lần**, tức là 3 + 3 + 3 + 3.\nVậy có 4 nhóm, mỗi nhóm 3.', '**Multiplication** is joining **equal** groups. 3 × 4 means **3 taken 4 times**: 3 + 3 + 3 + 3. That is 4 groups with 3 in each. (This is how your school books read it.)') },
          { type: 'figure', svg: figArray,
            alt: q('Hai mảng chấm. Bên trái 3 hàng, mỗi hàng 4 chấm. Bên phải là mảng xoay lại: 4 hàng, mỗi hàng 3 chấm. Cả hai đều có 12 chấm.', 'Two dot arrays. Left: 3 rows of 4 dots. Right: the turned array, 4 rows of 3 dots. Both have 12 dots.'),
            caption: q('Xoay mảng: vẫn là 12 chấm.', 'Turn the array: still 12 dots.') },
          { type: 'chain', title: q('Vì sao 4 × 3 bằng 3 × 4?', 'Why is 4 × 3 equal to 3 × 4?'), items: [
            q('Có 3 hàng, mỗi hàng 4 chấm. Vậy 4 được lấy 3 lần, viết là 4 × 3. Ta đếm được 12 chấm.', 'There are 3 rows of 4 dots: 4 taken 3 times, written 4 × 3. We can count 12 dots.'),
            q('Con xoay mảng sang một bên. Hàng thành cột, cột thành hàng.', 'Turn the array so it lies the other way. Rows become columns and columns become rows.'),
            q('Giờ có 4 hàng, mỗi hàng 3 chấm. Vậy 3 được lấy 4 lần, viết là 3 × 4. Ta chỉ xoay, không thêm không bớt chấm nào.', 'Now it is 4 rows of 3 dots: 3 taken 4 times, written 3 × 4. We only turned it. No dot was added or taken away.'),
            q('Vậy 4 × 3 = 3 × 4 = 12. Đổi chỗ giúp con nhớ ít phép nhân hơn.', 'So 4 × 3 = 3 × 4 = 12. Swapping helps you remember fewer multiplications.')
          ] },
          { type: 'check', question: { id: 'c-turn', type: 'mcq',
            prompt: q('Có 5 hàng ghế, mỗi hàng 2 ghế. Xoay lại thành 2 hàng, mỗi hàng 5 ghế. Số ghế thế nào?', 'There are 5 rows of 2 chairs. Turn it into 2 rows of 5 chairs. What happens to the number of chairs?'),
            options: [
              { text: q('Vẫn là 10 ghế', 'Still 10 chairs'), correct: true, feedback: q('Đúng! Ta chỉ sắp xếp lại, không thêm ghế nào.', 'Yes! We only rearranged them. No chair was added.') },
              { text: q('Nhiều hơn 10 ghế', 'More than 10 chairs'), feedback: q('Con đã xoay mảng chấm rồi, chấm không tự sinh thêm. Ghế cũng vậy.', 'You turned the dot array: dots do not appear from nowhere. Neither do chairs.') },
              { text: q('Ít hơn 10 ghế', 'Fewer than 10 chairs'), feedback: q('Không ghế nào biến mất. Ta chỉ đổi cách xếp.', 'No chair disappeared. We only changed how they are arranged.') }
            ],
            explain: q('Đổi chỗ hai số trong phép nhân thì kết quả không đổi.', 'Swapping the two numbers in a multiplication does not change the answer.') } },
          { type: 'callout', kind: 'myth', text: q('**“Nhân luôn làm số to lên.”** Gần đúng, nhưng có hai trường hợp đặc biệt. 5 × 1 vẫn là 5, và 5 × 0 là 0.\nNhân là gộp nhóm bằng nhau, không phải lúc nào cũng “to lên”.', '**“Multiplying always makes a number bigger.”** Nearly, but there are two special cases: 5 × 1 is still 5, and 5 × 0 is 0.\nMultiplying is joining equal groups, not always “getting bigger”.') },
          { type: 'chain', title: q('Chia có hai nghĩa', 'Division has two meanings'), items: [
            q('Với **chia đều**, 12 kẹo chia cho 3 bạn thì mỗi bạn được mấy cái? Ta chia từng vòng, mỗi bạn một cái.', '**Sharing equally**: 12 candies shared among 3 friends. How many each? We share round by round, one candy per friend.'),
            q('Với **chia theo nhóm**, 12 kẹo xếp vào các túi, mỗi túi 3 cái thì được mấy túi? Ta xếp đầy từng túi.', '**Making groups**: 12 candies, 3 in each bag. How many bags? We fill one bag after another.'),
            q('Cả hai đều ra 4, và đều là 12 : 3 = 4.', 'Both give 4, and both are 12 ÷ 3 = 4.'),
            q('Chia là **ngược** của nhân. Vì 3 × 4 = 12, nên 12 : 3 = 4 và 12 : 4 = 3.', 'Division is the **opposite** of multiplication. Since 3 × 4 = 12, we get 12 ÷ 3 = 4 and 12 ÷ 4 = 3.')
          ] },
          { type: 'callout', kind: 'myth', text: q('**“12 : 3 và 3 : 12 như nhau.”** Không! 12 kẹo chia cho 3 bạn thì mỗi bạn được 4 cái. Còn 3 kẹo chia cho 12 bạn thì không đủ cho mỗi người một cái. Thứ tự rất quan trọng.', '**“12 ÷ 3 and 3 ÷ 12 are the same.”** No! 12 candies for 3 friends gives 4 each. But 3 candies for 12 friends is less than one each. The order matters.') },
          { type: 'figure', svg: figRemain,
            alt: q('13 viên kẹo xếp vào túi, mỗi túi 4 viên. Được 3 túi đầy, còn 1 viên nằm ngoài, đó là số dư.', '13 candies put in bags of 4. That fills 3 bags, and 1 candy is left outside: the remainder.'),
            caption: q('13 : 4 = 3, dư 1.', '13 ÷ 4 = 3, remainder 1.') },
          { type: 'chain', title: q('Vì sao số dư luôn bé hơn số chia?', 'Why is the remainder always less than the divisor?'), items: [
            q('Mỗi vòng cần đủ 4 cái (bằng số chia). Chia 13 cho 4, sau vòng 1 còn 9. Sau vòng 2 còn 5. Sau vòng 3 còn 1.', 'Each round needs 4 candies (the number we divide by). Share 13 by 4: after round 1, 9 are left. After round 2, 5. After round 3, 1.'),
            q('Còn 5 cái thì sao? 5 không bé hơn 4, nên còn đủ cho thêm một vòng. Vậy ta chưa được dừng.', 'What about 5 left? 5 is not less than 4, so there are enough for another round. We cannot stop yet.'),
            q('Khi còn 1 cái, bé hơn 4, ta mới không chia thêm được. Lúc đó 1 mới là số dư.', 'Only when 1 is left, which is less than 4, can we not share any more. Only then is it the remainder.'),
            q('Vậy số dư luôn bé hơn số chia. Nếu số dư bằng hoặc lớn hơn số chia thì còn chia tiếp được.', 'So the remainder is always less than the divisor. If it were equal or bigger, we could still share more.')
          ] },
          { type: 'check', question: { id: 'c-rem', type: 'mcq',
            prompt: q('Một bạn nói: “17 : 5 = 2 dư 7”. Có đúng không?', 'A friend says: “17 ÷ 5 = 2 remainder 7”. Is that right?'),
            options: [
              { text: q('Sai, vì 7 lớn hơn 5, còn chia thêm được', 'Wrong, because 7 is bigger than 5 so we can share more'), correct: true, feedback: q('Đúng! Còn 7 thì chia thêm một vòng nữa được. Vậy 17 : 5 = 3 dư 2.', 'Yes! With 7 left we can do one more round: 17 ÷ 5 = 3 remainder 2.') },
              { text: q('Đúng, vì 5 × 2 = 10 và 10 + 7 = 17, tính đúng rồi', 'Right, because 5 × 2 = 10 and 10 + 7 = 17, the sum works'), feedback: q('Phép cộng đúng, nhưng số dư 7 còn đủ cho một vòng nữa. Số dư phải bé hơn 5.', 'The adding is correct, but 7 left is enough for another round. The remainder must be less than 5.') },
              { text: q('Sai, vì khi chia thì số dư phải luôn bằng 0', 'Wrong, because the remainder must always be 0'), feedback: q('Số dư không phải lúc nào cũng 0. Nó chỉ cần bé hơn số chia.', 'A remainder is not always 0. It only needs to be less than the divisor.') }
            ],
            explain: q('Số dư luôn bé hơn số chia.', 'The remainder is always less than the divisor.') } },
          { type: 'callout', kind: 'real', text: q('Trong bài toán thật, con hãy tự hỏi “Số dư có cần không?”\nVí dụ có 13 bạn và xe 4 chỗ, thì bạn dư vẫn cần một xe. Còn 14 kẹo, mỗi túi 5 cái, hỏi được mấy túi đầy, thì ta bỏ số dư đi.', 'In a real problem ask: “Do we need the remainder?”\n13 children and 4-seat cars: the extra child still needs a car. 14 candies, 5 per bag, how many full bags? The remainder is left out.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ có “Nhân và chia” ở giữa. Nhánh nhân nói các nhóm bằng nhau và đổi chỗ vẫn bằng. Nhánh chia nói chia đều hoặc theo túi, và chia là ngược của nhân. Nhánh số dư nói số dư luôn bé hơn số chia.', 'Diagram: multiply and divide in the middle. Multiply branch: equal groups, swapping gives the same answer. Divide branch: equal shares or bags, the opposite of multiply. Remainder branch: always less than the divisor.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        links: [
          { lesson: 'm3-perimeter-area', note: q('Ở bài diện tích, các ô vuông cũng xếp thành hàng và cột như mảng chấm này.', 'In the area lesson, squares are also lined up in rows and columns like this array of dots.') }
        ],
        keyPoints: [
          q('Nhân là gộp các nhóm bằng nhau. 3 × 4 là 3 được lấy 4 lần: 3 + 3 + 3 + 3.', 'Multiplying joins equal groups. 3 × 4 is 3 taken 4 times: 3 + 3 + 3 + 3.'),
          q('Đổi chỗ hai số trong phép nhân thì kết quả không đổi, 3 × 4 = 4 × 3.', 'Swap the two numbers and the answer stays: 3 × 4 = 4 × 3.'),
          q('Chia có hai nghĩa là chia đều và chia theo nhóm. Chia là ngược của nhân.', 'Division has two meanings: sharing equally and making groups. It is the opposite of multiplying.'),
          q('Số dư luôn bé hơn số chia. 13 : 4 = 3 (dư 1).', 'The remainder is always less than the divisor. 13 ÷ 4 = 3 remainder 1.'),
          q('Trong bài toán thật, con hãy nghĩ xem số dư có cần thêm một xe, một hộp không.', 'In real problems, think whether the remainder needs one more car or box.')
        ]
      },

      practice: {
        questions: [
          { id: 'p-array', type: 'mcq', kind: 'explain',
            prompt: q('Một mảng có 4 hàng, mỗi hàng 6 chấm. Phép nhân nào đúng?', 'An array has 4 rows with 6 dots in each. Which multiplication is right?'),
            options: [
              { text: q('6 × 4 = 24', '6 × 4 = 24'), correct: true, feedback: q('Đúng! 6 chấm được lấy 4 lần, vì có 4 hàng.', 'Right: 6 dots taken 4 times (4 rows).') },
              { text: q('4 + 6 = 10', '4 + 6 = 10'), feedback: q('Phép cộng chỉ gộp hai số. Ở đây có 4 nhóm, mỗi nhóm 6, nên là nhân.', 'Adding joins only two numbers. Here there are 4 groups of 6, so we multiply.') },
              { text: q('6 × 6 = 36', '6 × 6 = 36'), feedback: q('Chỉ có 4 hàng, không phải 6 hàng.', 'There are only 4 rows, not 6.') }
            ],
            explain: q('Lấy số chấm mỗi hàng nhân với số hàng, nên là 6 × 4.', 'Dots in each row, taken once for every row: 6 × 4.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Mai nói: “12 : 3 bằng 3 : 12, vì đổi chỗ không sao.” Mai sai ở đâu?', 'Mai says: “12 ÷ 3 equals 3 ÷ 12, because swapping is fine.” What is wrong?'),
            options: [
              { text: q('Nhân đổi chỗ được, còn chia thì không', 'Swapping works for multiplying, but not for dividing'), correct: true, feedback: q('Đúng! 12 kẹo cho 3 bạn được 4 cái. 3 kẹo cho 12 bạn thì chưa được cái nào.', 'Yes! 12 candies for 3 friends gives 4 each. 3 candies for 12 friends gives none each.') },
              { text: q('Không sai, hai phép chia này bằng nhau', 'Nothing is wrong, they are equal'), feedback: q('Thử với kẹo: 12 kẹo chia 3 bạn và 3 kẹo chia 12 bạn có giống nhau không?', 'Try with candies: is 12 candies for 3 friends like 3 candies for 12 friends?') },
              { text: q('Mai tính sai: 12 : 3 bằng 9, vì 12 − 3 = 9', 'Mai miscalculated: 12 ÷ 3 equals 9, because 12 − 3 = 9'), feedback: q('9 là 12 trừ 3. Chia không phải là trừ. Con nghĩ xem: 3 nhân mấy thì được 12?', '9 is 12 minus 3. Dividing is not subtracting. Think: 3 times what makes 12?') }
            ],
            explain: q('Nhân đổi chỗ được. Chia thì không.', 'You can swap in multiplying. You cannot swap in dividing.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('13 kẹo chia cho 4 bạn, mỗi bạn 3 cái, dư 1. Nếu có thêm 3 cái kẹo (tất cả 16) thì sao?', '13 candies shared among 4 friends: 3 each, 1 left. What if there are 3 more candies (16 in all)?'),
            options: [
              { text: q('Mỗi bạn 4 cái, không còn dư', 'Each friend gets 4, nothing left'), correct: true, feedback: q('Đúng! 1 + 3 = 4 cái đủ cho một vòng nữa. 4 × 4 = 16.', 'Yes! 1 + 3 = 4 candies make one more round. 4 × 4 = 16.') },
              { text: q('Vẫn dư 1, vì kẹo mới không đủ chia', 'Still 1 left, because the new candies are not enough'), feedback: q('Có thêm kẹo thì số dư có thể đổi. Con cộng 1 cái dư với 3 cái mới xem có đủ một vòng không nhé.', 'More candies can change the remainder. Add the 1 leftover to the 3 new ones: is that enough for a round?') },
              { text: q('Mỗi bạn được 3 cái, còn dư 4 cái', 'Each gets 3, 4 candies left'), feedback: q('Dư 4 thì còn chia thêm được một vòng. Số dư phải bé hơn 4.', 'With 4 left we can share one more round. The remainder must be less than 4.') }
            ],
            explain: q('Khi số dư cộng với kẹo mới đủ bằng số chia, ta chia thêm được một vòng.', 'When the leftovers plus new ones reach the divisor, we get another round.') },

          { id: 'p-remsize', type: 'classify', kind: 'explain',
            prompt: q('Khi chia cho 4, số nào có thể là số dư?', 'When dividing by 4, which numbers can be the remainder?'),
            buckets: [ { id: 'yes', label: q('Có thể', 'Possible') }, { id: 'no', label: q('Không thể', 'Impossible') } ],
            items: [
              { text: q('1', '1'), bucket: 'yes', feedback: q('1 bé hơn 4 nên có thể.', '1 is less than 4. Possible.') },
              { text: q('2', '2'), bucket: 'yes', feedback: q('2 bé hơn 4 nên có thể.', '2 is less than 4. Possible.') },
              { text: q('3', '3'), bucket: 'yes', feedback: q('3 bé hơn 4, là số dư lớn nhất khi chia cho 4.', '3 is less than 4, the biggest remainder when dividing by 4.') },
              { text: q('4', '4'), bucket: 'no', feedback: q('Còn 4 thì chia thêm một vòng được, nên 4 không phải số dư.', 'With 4 left we can share one more round, so 4 is not a remainder.') },
              { text: q('5', '5'), bucket: 'no', feedback: q('5 lớn hơn 4. Còn chia thêm được.', '5 is bigger than 4. We can still share.') },
              { text: q('6', '6'), bucket: 'no', feedback: q('6 lớn hơn 4. Còn chia thêm được.', '6 is bigger than 4. We can still share.') }
            ],
            explain: q('Số dư khi chia cho 4 chỉ là 1, 2 hoặc 3 (hoặc 0 nếu chia hết).', 'The remainder when dividing by 4 is only 1, 2 or 3 (or 0 if it divides exactly).') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Con hãy xếp các phép chia theo số dư, từ bé đến lớn.', 'Put these divisions in order of the remainder, SMALLEST first:'),
            items: [
              { text: q('12 : 4', '12 ÷ 4') },
              { text: q('13 : 4', '13 ÷ 4') },
              { text: q('14 : 4', '14 ÷ 4') },
              { text: q('15 : 4', '15 ÷ 4') }
            ],
            wrongFeedback: q('Con tìm số dư của từng phép rồi xếp từ bé đến lớn. Phép chia hết có số dư 0.', 'Find the remainder of each one, then order them smallest first. An exact division has remainder 0.'),
            explain: q('Số dư là 0, 1, 2, 3. Thêm 1 kẹo thì số dư tăng thêm 1, cho tới khi đủ 4 thì dư về 0.', 'The remainders are 0, 1, 2, 3. Each extra candy adds 1 to the remainder, until it reaches 4 and goes back to 0.') },

          { id: 'p-twodiv', type: 'classify', kind: 'explain',
            prompt: q('Mỗi bài là kiểu chia nào? Xếp vào đúng ô.', 'Which kind of division is each problem? Put it in the right box.'),
            buckets: [ { id: 'share', label: q('Chia đều (mỗi bạn được mấy)', 'Sharing (how many each)') }, { id: 'group', label: q('Chia theo nhóm (được mấy túi)', 'Making groups (how many bags)') } ],
            items: [
              { text: q('24 cái kẹo chia đều cho 6 bạn. Mỗi bạn được mấy cái?', '24 candies shared equally among 6 friends. How many each?'), bucket: 'share', feedback: q('Biết số bạn và hỏi mỗi bạn được mấy, đó là chia đều. 24 : 6 = 4.', 'We know the number of friends and ask how many each: sharing. 24 ÷ 6 = 4.') },
              { text: q('24 cái kẹo, mỗi túi 6 cái. Được mấy túi?', '24 candies, 6 in each bag. How many bags?'), bucket: 'group', feedback: q('Biết mỗi túi mấy cái và hỏi được mấy túi, đó là chia theo nhóm. Vẫn là 24 : 6 = 4.', 'We know how many per bag and ask how many bags: making groups. Still 24 ÷ 6 = 4.') },
              { text: q('15 quả cam xếp vào các giỏ, mỗi giỏ 5 quả. Cần mấy giỏ?', '15 oranges go into baskets, 5 in each. How many baskets?'), bucket: 'group', feedback: q('Biết mỗi giỏ 5 quả và hỏi mấy giỏ, đó là chia theo nhóm. 15 : 5 = 3.', '5 in each basket, how many baskets: making groups. 15 ÷ 5 = 3.') },
              { text: q('15 quả cam chia đều cho 5 bạn. Mỗi bạn mấy quả?', '15 oranges shared equally among 5 friends. How many each?'), bucket: 'share', feedback: q('Chia cho 5 bạn và hỏi mỗi bạn mấy quả, đó là chia đều. 15 : 5 = 3.', 'Shared among 5 friends, asking how many each: sharing. 15 ÷ 5 = 3.') }
            ],
            explain: q('Hai kiểu đều ra cùng một phép chia. Chỉ khác ở chỗ ta biết gì và hỏi gì.', 'Both kinds give the same division. They differ only in what we know and what we ask.') },

          { id: 'p-quotient', type: 'numeric', kind: 'compute',
            prompt: q('17 : 5 bằng mấy (không tính số dư)?', 'What is 17 ÷ 5 (not counting the remainder)?'),
            answer: 3, tolerance: 0,
            commonErrors: [
              { value: 2, feedback: q('2 là số dư (17 − 15). Câu hỏi này hỏi số nhóm đầy được.', '2 is the remainder (17 − 15). The question asks how many full groups.') },
              { value: 4, feedback: q('4 nhóm cần 20. Chỉ có 17 nên chưa đủ 4 nhóm đầy.', '4 groups need 20. We only have 17, so 4 full groups is too many.') }
            ],
            wrongFeedback: q('Con hãy tự hỏi xem 5 nhân với mấy thì gần 17 nhất mà không vượt quá 17.', 'Ask yourself: 5 times what is closest to 17 without going over?'),
            explain: q('5 × 3 = 15, còn 2 cái. Vậy 17 : 5 = 3 (dư 2).', '5 × 3 = 15, with 2 left. So 17 ÷ 5 = 3 remainder 2.') },

          { id: 'p-inverse', type: 'mcq', kind: 'explain',
            prompt: q('Biết 4 × 5 = 20. Phép chia nào đúng?', 'We know 4 × 5 = 20. Which division is right?'),
            options: [
              { text: q('20 : 5 = 4', '20 ÷ 5 = 4'), correct: true, feedback: q('Đúng! Chia là ngược của nhân: 20 chia thành 5 nhóm thì mỗi nhóm 4.', 'Yes! Dividing is the opposite of multiplying: 20 in 5 groups gives 4 in each.') },
              { text: q('20 : 4 = 16', '20 ÷ 4 = 16'), feedback: q('16 là 20 trừ 4. Chia không phải là trừ. Con dùng phép nhân đã cho để kiểm tra lại nhé.', '16 is 20 minus 4. Dividing is not subtracting. Use the multiplication you were given to check.') },
              { text: q('5 : 20 = 4', '5 ÷ 20 = 4'), feedback: q('Không đổi chỗ như vậy được: 5 kẹo chia cho 20 bạn thì không đủ cái nào.', 'We cannot swap like that: 5 candies for 20 friends is not even one each.') }
            ],
            explain: q('Từ một phép nhân, ta viết được hai phép chia.', 'From one multiplication we can write two divisions.') }
        ]
      },

      apply: {
        intro: q('Phép chia có dư rất hay gặp. Mỗi lần, con hãy tự hỏi **số dư có cần không?**', 'Remainders are everywhere. Each time ask: **do we need the remainder?**'),
        figure: { svg: figCars,
          alt: q('Bốn chiếc xe, mỗi xe 4 chỗ. Ba xe đầy, xe thứ tư chỉ có 1 bạn.', 'Four cars with 4 seats each. Three are full and the fourth has only 1 child.'),
          caption: q('13 bạn cần 4 xe.', '13 children need 4 cars.') },
        questions: [
          { id: 'a-bus', type: 'mcq', kind: 'real-world',
            prompt: q('Có 18 bạn đi xe 5 chỗ. Cần ít nhất mấy xe?', '18 children ride in 5-seat cars. How many cars at least?'),
            options: [
              { text: q('4 xe', '4 cars'), correct: true, feedback: q('18 : 5 = 3 dư 3. 3 xe chở 15 bạn. 3 bạn còn lại cần thêm một xe. Vậy cần 4 xe.', '18 ÷ 5 = 3 remainder 3. 3 cars carry 15. The other 3 children need one more car: 4 cars.') },
              { text: q('3 xe', '3 cars'), feedback: q('3 xe chỉ có 15 chỗ. Còn 3 bạn đứng ngoài.', '3 cars have only 15 seats. 3 children would be left standing.') },
              { text: q('13 xe', '13 cars'), feedback: q('13 là 18 trừ 5. Ta không trừ, mà chia thành các nhóm 5.', '13 is 18 minus 5. We do not subtract. We make groups of 5.') }
            ],
            explain: q('Khi hỏi cần mấy xe để chở hết mà còn số dư, ta cần thêm một xe.', 'If we ask how many cars carry everyone and there is a remainder, we need one more car.') },

          { id: 'a-sort', type: 'classify', kind: 'real-world',
            prompt: q('Với số dư, ta phải làm gì? Xếp mỗi bài vào đúng ô.', 'What do we do with the remainder? Put each problem in the right box.'),
            buckets: [ { id: 'more', label: q('Thêm 1 (cần thêm một xe, hộp)', 'Add 1 (one more car or box)') }, { id: 'drop', label: q('Bỏ số dư', 'Leave the remainder out') } ],
            items: [
              { text: q('20 cái bánh, mỗi hộp 6 cái. Cần mấy hộp để đựng hết?', '20 cakes, 6 per box. How many boxes to hold them all?'), bucket: 'more', feedback: q('20 : 6 = 3 dư 2. 2 cái bánh cuối vẫn cần một hộp, nên cần 4 hộp.', '20 ÷ 6 = 3 remainder 2. The last 2 cakes still need a box: 4 boxes.') },
              { text: q('14 viên kẹo, mỗi túi 5 viên. Được mấy túi đầy?', '14 candies, 5 per bag. How many full bags?'), bucket: 'drop', feedback: q('Chỉ đếm túi đầy: 2 túi. 4 viên còn lại chưa đủ một túi.', 'We count only full bags: 2. The other 4 do not fill a bag.') },
              { text: q('17 bi chia đều cho 5 bạn. Mỗi bạn được mấy viên?', '17 marbles shared equally among 5 friends. How many each?'), bucket: 'drop', feedback: q('Mỗi bạn được 3 viên. 2 viên dư không chia đều được.', 'Each friend gets 3. The 2 left over cannot be shared equally.') },
              { text: q('25 bạn xếp bàn, mỗi bàn 4 bạn. Cần mấy bàn?', '25 children sit at tables of 4. How many tables?'), bucket: 'more', feedback: q('25 : 4 = 6 dư 1. Bạn dư vẫn cần một bàn, nên cần 7 bàn.', '25 ÷ 4 = 6 remainder 1. The extra child still needs a table: 7 tables.') }
            ],
            explain: q('Nếu bài hỏi cần mấy xe, mấy hộp để chở hết, và người hoặc đồ còn lại vẫn cần chỗ, thì thêm 1. Nếu bài hỏi “được mấy túi đầy” hoặc “mỗi người được mấy”, thì bỏ số dư.', 'Ask “is everyone covered?”: if the leftovers still need a place, add 1. If it asks “how many full” or “how many each”, leave the remainder out.') },

          { id: 'a-share', type: 'mcq', kind: 'real-world',
            prompt: q('20 viên bi chia đều cho 6 bạn. Mỗi bạn được mấy viên và còn dư mấy?', '20 marbles shared equally among 6 friends. How many each, and how many left?'),
            options: [
              { text: q('Mỗi bạn 3 viên, dư 2', '3 each, 2 left'), correct: true, feedback: q('Đúng! 3 × 6 = 18. 20 − 18 = 2. Số dư 2 bé hơn 6.', 'Yes! 3 × 6 = 18. 20 − 18 = 2. The remainder 2 is less than 6.') },
              { text: q('Mỗi bạn 4 viên, dư 2', '4 each, 2 left'), feedback: q('4 × 6 = 24, hơn 20. Không đủ bi để mỗi bạn được 4.', '4 × 6 = 24 is more than 20. There are not enough marbles for 4 each.') },
              { text: q('Mỗi bạn 3 viên, dư 8', '3 each, 8 left'), feedback: q('Dư 8 thì còn chia thêm một vòng nữa được, vì 8 lớn hơn 6.', 'With 8 left we could share another round, because 8 is bigger than 6.') }
            ],
            explain: q('Số dư luôn bé hơn số chia.', 'The remainder is always less than the divisor.') }
        ],
        mission: q('Con lấy 13 hạt đậu (hoặc cúc áo) rồi chia vào 4 cái chén. Mỗi chén có mấy hạt? Còn dư mấy hạt? Rồi thử lại với 17 hạt và 5 chén.', 'Take 13 beans (or buttons). Share them into 4 cups. How many in each cup? How many are left? Try again with 17 beans and 5 cups.')
      },

      review: {
        cards: [
          { id: 'mul', front: q('3 × 4 nghĩa là gì?', 'What does 3 × 4 mean?'),
            back: q('3 được lấy 4 lần: 3 + 3 + 3 + 3 = 12. Tức là 4 nhóm, mỗi nhóm 3.', '3 taken 4 times: 3 + 3 + 3 + 3 = 12. That is 4 groups of 3.'),
            figure: { svg: figArray, alt: q('Mảng 3 hàng 4 cột và mảng xoay lại.', 'A 3 by 4 array and the turned array.') } },
          { id: 'swap', front: q('Vì sao 3 × 4 = 4 × 3?', 'Why is 3 × 4 = 4 × 3?'),
            back: q('Xoay mảng thì hàng thành cột. Số chấm vẫn như cũ.', 'Turn the array and rows become columns. The number of dots stays the same.') },
          { id: 'two-div', front: q('Chia có hai nghĩa nào?', 'What are the two meanings of division?'),
            back: q('Chia đều (mỗi bạn được mấy) và chia theo nhóm (được mấy túi).', 'Sharing equally (how many each) and making groups (how many bags).') },
          { id: 'inverse', front: q('Biết 3 × 4 = 12, con hãy viết hai phép chia.', 'Knowing 3 × 4 = 12, write two divisions.'),
            back: q('12 : 3 = 4 và 12 : 4 = 3. Chia là ngược của nhân.', '12 ÷ 3 = 4 and 12 ÷ 4 = 3. Division is the opposite of multiplication.') },
          { id: 'rem-small', front: q('Vì sao số dư luôn bé hơn số chia?', 'Why is the remainder always less than the divisor?'),
            back: q('Nếu còn bằng hoặc hơn số chia thì chia thêm được một vòng nữa.', 'If it were equal or more, we could share one more round.') },
          { id: 'div-order', front: q('Có phải 12 : 3 = 3 : 12 không?', 'True or false: 12 ÷ 3 = 3 ÷ 12?'),
            back: q('Không. Phép nhân đổi chỗ được, phép chia thì không.', 'False. You can swap in multiplying, not in dividing.') },
          { id: 'real-rem', front: q('13 bạn, xe 4 chỗ: cần mấy xe? Vì sao?', '13 children, 4-seat cars: how many cars? Why?'),
            back: q('4 xe. 13 : 4 = 3 dư 1, bạn dư vẫn cần một xe.', '4 cars. 13 ÷ 4 = 3 remainder 1, and the extra child still needs a car.'),
            figure: { svg: figRemain, alt: q('13 viên kẹo vào 3 túi và dư 1.', '13 candies in 3 bags with 1 left.') } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
