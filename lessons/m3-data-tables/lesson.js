(function (root) {
  'use strict';

  var KL = root.KL, T = KL.svg.t;

  function b(vi, en) { return { vi: vi, en: en }; }
  function o(vi, en, feedbackVi, feedbackEn, correct) {
    var choice = { text: b(vi, en), feedback: b(feedbackVi, feedbackEn) };
    if (correct) choice.correct = true;
    return choice;
  }
  function q(id, kind, vi, en, options, whyVi, whyEn) {
    return { id: id, type: 'mcq', kind: kind, prompt: b(vi, en), options: options, explain: b(whyVi, whyEn) };
  }
  function card(id, vi, en, backVi, backEn) {
    return { id: id, front: b(vi, en), back: b(backVi, backEn) };
  }

  var sample = [
    [b('Táo', 'Apples'), 4, 2], [b('Chuối', 'Bananas'), 2, 5], [b('Cam', 'Oranges'), 3, 3]
  ];
  var reading = [
    [b('Truyện chữ', 'Storybooks'), 2, 5], [b('Sách ảnh', 'Picture books'), 4, 1], [b('Truyện tranh', 'Comics'), 3, 3]
  ];

  function tableFigure(rows, title, columns, highlight) {
    var options = { size: 20, fill: '#172554', weight: 700 };
    var boxes = '<rect x="38" y="60" width="524" height="228" rx="15" fill="#fff" stroke="#64748b" stroke-width="2"/>';
    if (highlight) {
      boxes += '<rect x="39" y="117" width="522" height="56" fill="#eff6ff"/>' +
        '<rect x="247" y="61" width="156" height="226" fill="#dbeafe" opacity=".7"/>' +
        '<rect x="249" y="120" width="152" height="50" rx="8" fill="#bfdbfe" stroke="#1e40af" stroke-width="3"/>';
    }
    var grid = '<path d="M246 61V287 M404 61V287 M39 117H561 M39 174H561 M39 231H561" stroke="#64748b" stroke-width="1.5" fill="none"/>';
    return '<svg viewBox="0 0 600 312" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="600" height="312" fill="#f8fafc"/>' + boxes + grid +
      T(300, 27, title.vi, title.en, options) +
      T(325, 83, columns[0].vi, columns[0].en, options) + T(483, 83, columns[1].vi, columns[1].en, options) +
      rows.map(function (row, index) {
        var y = 142 + 57 * index;
        return T(142, y, row[0].vi, row[0].en, options) +
          T(325, y + 8, String(row[1]), String(row[1]), options) +
          T(483, y + 8, String(row[2]), String(row[2]), options);
      }).join('') + '</svg>';
  }

  /* tally marks drawn as SVG: groups of five (4 bars + a diagonal) then single bars */
  function marks(x, y, n) {
    var out = '', g, i, m = { fives: Math.floor(n / 5), ones: n % 5 }, ink = '#172554';
    function bar(px) { return '<line x1="' + px + '" y1="' + y + '" x2="' + px + '" y2="' + (y + 30) + '" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/>'; }
    for (g = 0; g < m.fives; g++) {
      for (i = 0; i < 4; i++) out += bar(x + i * 11);
      out += '<line x1="' + (x - 7) + '" y1="' + (y + 25) + '" x2="' + (x + 40) + '" y2="' + (y + 6) + '" stroke="#b91c1c" stroke-width="4" stroke-linecap="round"/>';
      x += 62;
    }
    for (i = 0; i < m.ones; i++) out += bar(x + i * 11);
    return out;
  }
  function tallyFigure(title, rows) {
    var options = { size: 19, fill: '#172554', weight: 700 };
    var h = 70 + rows.length * 50;
    return '<svg viewBox="0 0 600 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="600" height="' + h + '" fill="#f8fafc"/>' +
      '<rect x="30" y="46" width="540" height="' + (rows.length * 50 + 8) + '" rx="14" fill="#fff" stroke="#64748b" stroke-width="2"/>' +
      T(300, 27, title.vi, title.en, options) +
      rows.map(function (row, i) {
        var y = 56 + i * 50;
        return T(110, y + 22, row[0].vi, row[0].en, options) + marks(220, y + 4, row[1]) +
          (row[2] ? T(520, y + 24, String(row[1]), String(row[1]), { size: 22, fill: '#1e40af', weight: 800 }) : '');
      }).join('') + '</svg>';
  }

  var fruitTitle = b('Quả bán ở sạp cô Ba', 'Fruit sold at Co Ba\'s stall');
  var fruitTimes = [b('Sáng', 'Morning'), b('Chiều', 'Afternoon')];
  var fruitAlt = b('Sáng rồi chiều. Táo: 4, 2. Chuối: 2, 5. Cam: 3, 3.',
    'Morning then afternoon. Apples: 4, 2. Bananas: 2, 5. Oranges: 3, 3.');
  var fruitFigure = { svg: tableFigure(sample, fruitTitle, fruitTimes, false), alt: fruitAlt };
  var gardenFigure = { svg: tableFigure(reading, b('Sách đã mượn', 'Books borrowed'), [b('Thứ Hai', 'Monday'), b('Thứ Ba', 'Tuesday')], false),
    alt: b('Thứ Hai rồi thứ Ba. Truyện chữ: 2, 5. Sách ảnh: 4, 1. Truyện tranh: 3, 3.',
      'Monday then Tuesday. Storybooks: 2, 5. Picture books: 4, 1. Comics: 3, 3.') };
  var tallyIntro = { svg: tallyFigure(b('Khay quả buổi sáng', 'Morning fruit tray'), [[b('Táo', 'Apples'), 4, true], [b('Chuối', 'Bananas'), 2, true], [b('Cam', 'Oranges'), 3, true]]),
    alt: b('Bảng vạch: Táo bốn vạch, Chuối hai vạch, Cam ba vạch.', 'Tally chart: Apples four marks, Bananas two marks, Oranges three marks.') };
  var tallySeven = { svg: tallyFigure(b('Cô Ba kẻ vạch', 'Co Ba\'s tally marks'), [[b('Cam', 'Oranges'), 7, false]]),
    alt: b('Một nhóm năm vạch có gạch chéo và thêm hai vạch.', 'One group of five marks with a diagonal, plus two more marks.') };
  var dishFigure = { svg: tallyFigure(b('Lớp bình chọn món ăn trưa', 'Class vote: favourite lunch'), [[b('Phở', 'Pho'), 7, true], [b('Cơm tấm', 'Broken rice'), 5, true], [b('Bún riêu', 'Crab noodle soup'), 3, true], [b('Hủ tiếu', 'Hu tieu noodles'), 5, true]]),
    alt: b('Phở 7 phiếu, Cơm tấm 5 phiếu, Bún riêu 3 phiếu, Hủ tiếu 5 phiếu.', 'Pho 7 votes, Broken rice 5 votes, Crab noodle soup 3 votes, Hu tieu 5 votes.') };

  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm3-data-tables',
    version: 2,
    minutes: 22,
    summary: b('Sạp trái cây của cô Ba: buổi nào bán nhiều quả hơn? Kiểm đếm bằng vạch rồi đọc bảng.', 'Co Ba sells fruit at the market: which half of the day sells more? Count with tally marks, then read the table.'),
    terms: [b('bảng số liệu', 'data table'), b('hàng', 'row'), b('cột', 'column'), b('ô', 'cell'), b('tổng', 'total'), b('kiểm đếm', 'tally'), b('vạch', 'tally mark')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Đọc bảng số liệu', en: 'Reading data tables' },
        url: 'https://www.youtube.com/watch?v=Ny-DhUw1wnA' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Thu thập và ghi chép số liệu', en: 'Collecting and recording data' },
        url: 'https://www.youtube.com/watch?v=1D06fudLNhQ' },
      { kind: 'video', lang: 'en', source: 'IXL', verified: '2026-11-30',
        title: { vi: 'Đếm và so sánh bằng vạch', en: 'Counting and comparing with tally marks' },
        url: 'https://www.youtube.com/watch?v=Va_slzMjcgg' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: b('Đọc bảng bằng tiếng Anh', 'Read simple data tables in English'),
        url: search('grade 3 reading simple data tables rows columns') }
    ],
    steps: {
      hook: {
        scenario: b('Cô Ba bán trái cây ở chợ. Cô ghi số quả đã bán vào bảng. Mai nói: “Sáng bán nhiều hơn, vì sáng bán được 4 quả táo.”',
          'Co Ba sells fruit at the market. She writes the fruit she sold in a table. Mai says: “Morning sold more, because 4 apples were sold in the morning.”'),
        figure: fruitFigure,
        prompt: b('Cả buổi nào cô Ba bán được nhiều quả hơn?', 'Which half of the day did Co Ba sell more fruit?'),
        options: [{ text: b('Buổi sáng', 'The morning') }, { text: b('Buổi chiều', 'The afternoon') },
          { text: b('Hai buổi bằng nhau', 'Both are the same') }],
        answer: 1,
        reveal: b('Con phải cộng cả cột. Sáng: 4 + 2 + 3 = 9 quả. Chiều: 2 + 5 + 3 = 10 quả.\nMột ô to chưa đủ để kết luận. Bảng giúp con cộng đúng chỗ.',
          'You must add the whole column. Morning: 4 + 2 + 3 = 9. Afternoon: 2 + 5 + 3 = 10.\nOne big cell is not enough. The table helps you add in the right place.')
      },
      explore: {
        widget: 'm3-data-tables/fruit-table',
        intro: b('Có hai chế độ. Với **Đọc bảng**, con bấm một số và xem hàng, cột sáng lên. Với **Kiểm đếm**, con bấm từng quả để kẻ một vạch.',
          'There are two modes. **Read the table**: tap a number and see its row and column light up. **Count with tally marks**: tap each fruit to add one mark.'),
        tasks: [
          { id: 'read-cell', auto: true, text: b('Chạm ô Táo, cột Sáng. Đếm số chấm.', 'Tap Apples in the Morning column. Count the dots.') },
          { id: 'compare-row', auto: true, text: b('Chạm cả hai ô ở hàng Chuối. Ô nào nhiều chấm hơn?', 'Tap both cells in the Bananas row. Which shows more dots?') },
          { id: 'total-column', auto: true, text: b('Đoán tổng số quả buổi chiều. Bấm Tổng chiều để xem.', 'Guess the total fruit in the afternoon. Tap Afternoon total to check.') },
          { id: 'tally-morning', auto: true, text: b('Chọn Kiểm đếm, khay sáng. Bấm hết các quả. Số vạch có khớp cột Sáng không?', 'Choose Count with tally marks, morning tray. Tap every fruit. Do the marks match the Morning column?') },
          { id: 'tally-afternoon', auto: true, text: b('Đổi sang khay chiều và bấm hết các quả. Vạch thứ năm trông thế nào?', 'Switch to the afternoon tray and tap every fruit. What does the fifth mark look like?') }
        ]
      },
      why: {
        blocks: [
          { type: 'text', text: b('Cô Ba đếm quả bằng **vạch**: mỗi quả một vạch.\nBốn vạch đứng, vạch thứ năm gạch chéo. Cứ năm quả là một nhóm, đếm cho nhanh.',
            'Co Ba counts fruit with **tally marks**: one mark for each fruit.\nFour bars stand up and the fifth crosses them. Every five fruits make one group, so counting is fast.') },
          { type: 'figure', svg: tallyIntro.svg, alt: tallyIntro.alt, caption: b('Kiểm đếm khay sáng: 4, 2 và 3 vạch.', 'Tally of the morning tray: 4, 2 and 3 marks.') },
          { type: 'chain', title: b('Vì sao dùng bảng?', 'Why use a table?'), items: [
            b('Cô Ba bán nhiều loại quả, nhiều buổi. Kể bằng lời thì rối.', 'Co Ba sells many fruits at many times. Telling it in words gets messy.'),
            b('Bảng xếp mỗi loại quả vào một hàng, mỗi buổi vào một cột.', 'A table puts each fruit in a row and each time in a column.'),
            b('Muốn tìm một số, con tìm hàng, tìm cột, rồi đến ô nơi hai đường gặp nhau.', 'To find a number: find the row, find the column, then go to the cell where they meet.'),
            b('Muốn so cả buổi, con cộng cả cột. Muốn so một loại quả, con đọc cả hàng.', 'To compare whole times: add a whole column. To compare one fruit: read a whole row.')
          ] },
          { type: 'chain', title: b('Tìm đúng ô', 'Find the right cell'), items: [
            b('Con muốn biết số táo buổi sáng. Tìm hàng Táo.', 'To find the morning apples, start at the Apples row.'),
            b('Tìm cột Sáng. Đi xuống theo cột đó.', 'Find the Morning column. Move straight down.'),
            b('Hàng và cột gặp nhau ở ô số 4.', 'The row and column meet at the cell with 4.')
          ] },
          { type: 'check', question: q('c-address', 'explain', 'Muốn biết số cam buổi chiều, con tìm ô nào?',
            'Which cell shows the number of oranges in the afternoon?', [
              o('Cam · Sáng', 'Oranges · Morning', 'Con nhìn đúng loại quả rồi. Hãy kiểm tra buổi.', 'You found the right fruit. Check the time.'),
              o('Chuối · Chiều', 'Bananas · Afternoon', 'Buổi đúng rồi. Hãy nhìn tên loại quả.', 'The time is right. Check the fruit name.'),
              o('Cam · Chiều', 'Oranges · Afternoon', 'Cả loại quả và buổi đều khớp.', 'Both the fruit and the time match.', true)
            ], 'Ô cần tìm nằm ở chỗ hàng Cam gặp cột Chiều.', 'Look where the Oranges row meets the Afternoon column.') },
          { type: 'callout', kind: 'myth', text: b('**“Có một ô số to thì cả buổi nhiều hơn.”** Không đúng. Táo buổi sáng là 4, nhiều hơn táo buổi chiều là 2. Nhưng cả buổi chiều lại nhiều hơn, 10 quả so với 9 quả.\nMuốn so cả buổi, phải cộng cả cột.',
            '**“One big cell means the whole time has more.”** Not true. Morning apples are 4, more than afternoon apples at 2. But the whole afternoon has more: 10 against 9.\nTo compare whole times, add the whole column.') },
          { type: 'callout', kind: 'myth', text: b('**“Hai ô cùng một số thì cùng loại quả.”** Không. Chuối sáng và Táo chiều đều là 2, nhưng đếm hai loại quả khác nhau.\nSố cho biết có bao nhiêu. Tên hàng cho biết đó là quả gì.',
            '**“Two cells with the same number count the same fruit.”** No. Bananas in the morning and Apples in the afternoon are both 2, but they count different fruits.\nThe number says how many. The row heading says what.') },
          { type: 'check', question: { id: 'c-tally', type: 'numeric', kind: 'compute',
            figure: tallySeven,
            prompt: b('Cô Ba kẻ vạch đếm cam: một nhóm năm vạch gạch chéo và thêm 2 vạch. Có bao nhiêu quả cam?', 'Co Ba tallies oranges: one group of five marks crossed, plus 2 more marks. How many oranges?'),
            answer: 7, tolerance: 0, unit: b('quả', 'oranges'),
            commonErrors: [
              { value: 3, feedback: b('Con mới đếm các vạch lẻ. Nhóm gạch chéo là 5 quả, đừng quên nó.', 'You counted only the single marks. The crossed group is 5 fruits, so do not forget it.') },
              { value: 6, feedback: b('Con đếm nhóm gạch chéo là 4. Bốn vạch đứng cộng một vạch chéo là 5 quả.', 'You counted the crossed group as 4. Four bars plus the crossing mark make 5.') }
            ],
            wrongFeedback: b('Nhóm gạch chéo là 5 quả. Cộng thêm 2 vạch lẻ.', 'The crossed group is 5 fruits. Add the 2 single marks.'),
            explain: b('5 + 2 = 7 quả cam.', '5 + 2 = 7 oranges.') } },
          { type: 'callout', kind: 'tip', text: b('Đọc tên hàng và tên cột trước khi so hai số.', 'Read the row and column headings before comparing two numbers.') },
          { type: 'callout', kind: 'model', text: b('Bảng chỉ cho biết số quả đã bán. Nó không cho biết quả nào to hơn hay ngon hơn.', 'The table only tells how many fruits were sold. It does not tell which fruit is bigger or tastier.') }
        ]
      },
      summary: {
        figure: { svg: tableFigure(sample, b('Hàng gặp cột', 'Where row meets column'), fruitTimes, true),
          alt: b('Hàng Táo và cột Sáng sáng lên. Hai đường gặp nhau ở ô 4.',
            'The Apples row and Morning column are highlighted. They meet at 4.') },
        keyPoints: [
          b('Mỗi ô có một tên hàng và một tên cột.', 'Each cell has a row heading and a column heading.'),
          b('Muốn so một loại quả ở hai buổi, con đọc cùng một hàng.', 'To compare one fruit at two times, stay in one row.'),
          b('Muốn có tổng của một buổi, con cộng các số trong cột đó. Đừng chỉ nhìn một ô.', 'For the total at one time, add the numbers in that column. Do not look at just one cell.'),
          b('Khi kiểm đếm, mỗi quả một vạch, vạch thứ năm gạch chéo.', 'Tally: one mark for each fruit, and the fifth mark crosses the four.')
        ],
        links: [
          { lesson: 'm3-mul-div', note: b('Đếm theo nhóm năm là phép nhân. 3 nhóm gạch chéo là 3 × 5 = 15 quả.', 'Counting in fives is multiplication. 3 crossed groups are 3 × 5 = 15 fruits.') }
        ]
      },
      practice: {
        questions: [
          Object.assign(q('p-apple', 'explain', 'Buổi sáng cô Ba bán mấy quả táo?', 'How many apples did Co Ba sell in the morning?', [
            o('2 quả', '2 apples', 'Có một số 2 ở hàng Táo. Con hãy kiểm tra cột.', 'There is a 2 in the Apples row. Check its heading.'),
            o('4 quả', '4 apples', 'Con đã tìm đúng chỗ hai nhãn gặp nhau.', 'You found where the two headings meet.', true),
            o('3 quả', '3 apples', 'Con có thể đã nhìn sang hàng bên dưới.', 'You may have read a lower row.')
          ], 'Ở hàng Táo, cột Sáng ghi 4.', 'The Apples row has 4 in the Morning column.'), { figure: fruitFigure }),
          Object.assign(q('p-swap', 'find-error', 'Bình đọc ô Chuối · Chiều khi cần số chuối buổi sáng. Bình nhầm gì?',
            'Binh reads Bananas · Afternoon when he needs morning bananas. What did he mix up?', [
              o('Bình lấy nhầm cột (buổi chiều, không phải sáng)', 'He took the wrong column (afternoon, not morning)', 'Con đã xem nhãn buổi ở đầu cột.', 'You checked the time at the top.', true),
              o('Bình lấy nhầm hàng (đọc loại quả khác, không phải chuối)', 'He took the wrong row (a fruit other than bananas)', 'Bình vẫn đang đọc đúng loại quả.', 'Binh is still reading the requested fruit.'),
              o('Bình phải cộng cả cột Chiều thì mới đúng được', 'He had to add the whole Afternoon column to be right', 'Câu hỏi chỉ cần một ô, không cần tổng. Chỉ cộng cột khi hỏi cả buổi.', 'The question needs one cell, not a total. We add a column only when asked about a whole time.')
            ], 'Chuối đúng hàng. Buổi sáng cần cột Sáng.', 'Bananas is the right row. Morning is the column he needs.'), { figure: fruitFigure }),
          q('p-move', 'what-if', 'Từ Táo · Sáng sang Táo · Chiều, con giữ nguyên gì?',
            'Move from Apples · Morning to Apples · Afternoon. What stays the same?', [
              o('Cột', 'The column', 'Con đã chuyển sang một buổi khác.', 'You moved to a different time.'),
              o('Số trong ô', 'The number in the cell', 'Hai ô táo ghi hai số khác nhau.', 'The two apple cells have different numbers.'),
              o('Hàng', 'The row', 'Cả hai ô nói về táo.', 'Both cells are about apples.', true)
            ], 'Cùng loại quả nên cùng hàng. Hai buổi nằm ở hai cột.', 'Same fruit, same row. The two times are in different columns.'),
          { id: 'p-total', type: 'numeric', kind: 'compute', figure: fruitFigure,
            prompt: b('Cộng cả cột Chiều. Buổi chiều cô Ba bán được tất cả bao nhiêu quả?', 'Add the whole Afternoon column. How many fruits did Co Ba sell in the afternoon in all?'),
            answer: 10, tolerance: 0, unit: b('quả', 'fruits'),
            commonErrors: [
              { value: 9, feedback: b('9 là tổng của cột Sáng (4 + 2 + 3). Con cộng đúng cột Chiều: 2, 5 và 3.', '9 is the total of the Morning column (4 + 2 + 3). Add the Afternoon column: 2, 5 and 3.') },
              { value: 7, feedback: b('Con cộng 2 + 5 và bỏ quên cam. Cột Chiều có ba ô.', 'You added 2 + 5 and forgot the oranges. The Afternoon column has three cells.') }
            ],
            wrongFeedback: b('Cộng ba số trong cột Chiều: táo, chuối, cam.', 'Add the three numbers in the Afternoon column: apples, bananas, oranges.'),
            explain: b('2 + 5 + 3 = 10 quả.', '2 + 5 + 3 = 10 fruits.') },
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: b('Muốn trả lời câu hỏi này, con đọc một hàng hay một cột?', 'To answer this question, do you read one row or one column?'),
            buckets: [{ id: 'row', label: b('Đọc một hàng', 'Read one row') }, { id: 'col', label: b('Đọc một cột', 'Read one column') }],
            items: [
              { text: b('Táo bán buổi nào nhiều hơn?', 'In which time were more apples sold?'), bucket: 'row', feedback: b('Cùng một loại quả ở hai buổi, nên đọc hàng Táo.', 'One fruit at two times: read the Apples row.') },
              { text: b('Buổi chiều bán tất cả bao nhiêu quả?', 'How many fruits were sold in the afternoon in all?'), bucket: 'col', feedback: b('Hỏi cả một buổi, nên cộng cột Chiều.', 'A whole time: add the Afternoon column.') },
              { text: b('Cả hai buổi bán được bao nhiêu quả cam?', 'How many oranges were sold in both times together?'), bucket: 'row', feedback: b('Một loại quả ở cả hai buổi, nên cộng hàng Cam.', 'One fruit over two times: add the Oranges row.') },
              { text: b('Buổi sáng, loại quả nào bán nhiều nhất?', 'In the morning, which fruit sold the most?'), bucket: 'col', feedback: b('So các loại quả trong một buổi, nên đọc cột Sáng.', 'One time, comparing fruits: read the Morning column.') }
            ],
            explain: b('Một loại quả thì đọc hàng. Một buổi thì đọc cột.', 'One fruit: read a row. One time: read a column.') },
          Object.assign(q('p-equal-two', 'explain', 'Hai ô cùng ghi 2. Chúng có chắc đếm cùng loại quả không?',
            'Two cells both show 2. Must they count the same fruit?', [
              o('Chắc chắn, vì hai số bằng nhau thì cùng loại', 'Sure, because equal numbers mean the same kind', 'Số cho biết bao nhiêu. Tên hàng mới cho biết loại quả.', 'The number tells how many. The row heading tells the kind.'),
              o('Chắc chắn, nếu hai ô cùng nằm trong cột Sáng', 'Sure, if both cells are in the Morning column', 'Cột cho biết buổi. Một buổi có nhiều loại quả.', 'The column tells the time. One time can include several fruits.'),
              o('Chưa chắc, phải xem tên hàng của hai ô', 'Not sure, we must check both row headings', 'Hai hàng có thể ghi hai loại quả khác nhau.', 'Two rows can count two different kinds of fruit.', true)
            ], 'Táo · Chiều và Chuối · Sáng đều ghi 2, nhưng đếm hai loại quả khác nhau.', 'Apples · Afternoon and Bananas · Morning both show 2, but count different fruits.'), { figure: fruitFigure }),
          { id: 'p-fives', type: 'numeric', kind: 'connect',
            prompt: b('Cô Ba kẻ 3 nhóm vạch gạch chéo, mỗi nhóm 5 quả, và thêm 2 vạch lẻ. Tất cả bao nhiêu quả?', 'Co Ba draws 3 crossed groups of 5 and 2 single marks. How many fruits in all?'),
            answer: 17, tolerance: 0, unit: b('quả', 'fruits'),
            commonErrors: [
              { value: 5, feedback: b('Con cộng 3 + 2. Nhưng mỗi nhóm gạch chéo là 5 quả, không phải 1 quả.', 'You added 3 + 2. But each crossed group is 5 fruits, not 1.') },
              { value: 15, feedback: b('3 nhóm năm là 15, nhưng còn 2 vạch lẻ nữa.', '3 groups of five make 15, but there are 2 single marks too.') }
            ],
            wrongFeedback: b('Tính 3 × 5 trước, rồi cộng thêm 2.', 'Work out 3 × 5 first, then add 2.'),
            explain: b('3 × 5 = 15, rồi 15 + 2 = 17 quả. Đếm nhóm năm chính là phép nhân.', '3 × 5 = 15, then 15 + 2 = 17 fruits. Counting in fives is multiplication.') },
          q('p-add', 'what-if', 'Cô Ba bán thêm một quả táo vào buổi sáng. Chỉ ô nào đổi?',
            'Co Ba sells one more apple in the morning. Which cell changes?', [
              o('Táo · Chiều', 'Apples · Afternoon', 'Hãy đọc buổi mà cô Ba bán thêm quả.', 'Check which time Co Ba sold the extra fruit.'),
              o('Táo · Sáng', 'Apples · Morning', 'Ô này ghi số táo của đúng buổi đó.', 'This cell records apples at that time.', true),
              o('Chuối · Sáng', 'Bananas · Morning', 'Buổi đúng rồi. Con hãy xem quả nào được bán thêm.', 'The time is right. Check which fruit was sold.')
            ], 'Chỉ số táo buổi sáng tăng một. Tổng cột Sáng cũng tăng một.', 'Only the morning apples go up by one. The Morning total goes up by one too.')
        ]
      },
      apply: {
        intro: b('Cô giáo cho lớp bình chọn món ăn trưa. Mỗi bạn chọn một món. Cô kẻ vạch lên bảng.', 'The teacher lets the class vote for a lunch. Each child picks one dish. She draws tally marks on the board.'),
        figure: dishFigure,
        questions: [
          q('a-pick', 'real-world', 'Món nào được nhiều bạn chọn nhất?',
            'Which dish did the most children choose?', [
              o('Phở', 'Pho', 'Phở có nhóm gạch chéo và 2 vạch lẻ: 7 phiếu, nhiều nhất.', 'Pho has a crossed group and 2 marks: 7 votes, the most.', true),
              o('Cơm tấm', 'Broken rice', 'Cơm tấm có 5 phiếu. Phở có nhiều hơn.', 'Broken rice has 5 votes. Pho has more.'),
              o('Hủ tiếu', 'Hu tieu noodles', 'Hủ tiếu cũng chỉ có 5 phiếu. Hãy so lại với Phở.', 'Hu tieu has only 5 votes too. Compare again with Pho.')
            ], 'Phở có 7 phiếu, nhiều hơn mọi món khác.', 'Pho has 7 votes, more than any other dish.'),
          { id: 'a-diff', type: 'numeric', kind: 'real-world',
            prompt: b('Phở nhiều hơn Bún riêu mấy phiếu?', 'How many more votes does Pho have than Crab noodle soup?'),
            answer: 4, tolerance: 0, unit: b('phiếu', 'votes'),
            commonErrors: [
              { value: 10, feedback: b('10 là 7 + 3. “Nhiều hơn mấy” thì con lấy số lớn trừ số bé.', '10 is 7 + 3. For “how many more”, subtract the smaller number from the bigger.') },
              { value: 7, feedback: b('7 là số phiếu của Phở. Câu hỏi hỏi hai món hơn kém nhau bao nhiêu.', '7 is the votes for Pho. The question asks how far apart the two dishes are.') }
            ],
            wrongFeedback: b('Lấy số phiếu của Phở trừ số phiếu của Bún riêu.', 'Take the votes for Pho minus the votes for Crab noodle soup.'),
            explain: b('7 − 3 = 4 phiếu.', '7 − 3 = 4 votes.') },
          q('a-total', 'real-world', 'Muốn biết cả lớp có bao nhiêu bạn đã bình chọn, con làm gì?',
            'How do you find how many children voted in all?', [
              o('Cộng số phiếu của cả bốn món trong bảng', 'Add the votes of all four dishes in the table', 'Mỗi bạn chọn đúng một món, nên cộng hết các phiếu là ra số bạn.', 'Each child chose exactly one dish, so adding all votes gives the number of children.', true),
              o('Lấy số phiếu của món được chọn nhiều nhất bảng'.replace(' bảng',''), 'Take the votes of the most popular dish', 'Số đó chỉ là các bạn chọn một món. Còn các món khác nữa.', 'That counts only one dish. Other dishes got votes too.'),
              o('Đếm xem bảng có bao nhiêu hàng và bao nhiêu cột', 'Count how many rows and columns the table has', 'Số hàng cho biết có mấy món, không cho biết có mấy bạn.', 'The number of rows tells how many dishes, not how many children.')
            ], '7 + 5 + 3 + 5 = 20 bạn.', '7 + 5 + 3 + 5 = 20 children.'),
          q('a-limit', 'explain', 'Bảng bình chọn này không cho biết điều gì?',
            'What does this vote table NOT tell us?', [
              o('Vì sao các bạn thích món đó', 'Why the children like that dish', 'Đúng. Bảng chỉ có số phiếu, không có lí do. Muốn biết thì phải hỏi các bạn.', 'Right. The table has only vote counts, not reasons. To know, we must ask the children.', true),
              o('Món nào ít bạn chọn nhất', 'Which dish had the fewest votes', 'Bảng cho biết điều này: Bún riêu chỉ có 3 phiếu.', 'The table shows this: Crab noodle soup has only 3 votes.'),
              o('Có bao nhiêu bạn chọn món phở', 'How many children chose pho', 'Bảng cho biết điều này: 7 bạn.', 'The table shows this: 7 children.')
            ], 'Bảng cho biết có bao nhiêu, không cho biết vì sao.', 'A table tells how many, not why.')
        ],
        mission: b('Con hỏi 10 người trong nhà hoặc ở lớp xem ai thích táo, chuối hay cam nhất. Mỗi người, con kẻ một vạch. Rồi vẽ bảng ba hàng và điền số. Cộng lại có đủ 10 không?',
          'Ask 10 people at home or in class: do they like apples, bananas or oranges most? Draw one mark per person. Draw a table with three rows and fill in the numbers. Do they add up to 10?')
      },
      review: {
        cards: [
          card('r-cell', 'Hàng và cột gặp nhau ở đâu?', 'Where do a row and a column meet?', 'Chúng gặp nhau ở một ô.', 'They meet at a cell.'),
          card('r-labels', 'Trước khi đọc số, con xem hai nhãn nào?', 'Which two headings should you check before reading a number?', 'Tên hàng và tên cột.', 'The row heading and the column heading.'),
          card('r-across', 'Muốn so táo sáng với táo chiều, con đọc theo đâu?', 'Where do you look to compare morning and afternoon apples?', 'Giữ hàng Táo. Đọc hai cột Sáng và Chiều.', 'Stay in the Apples row. Read the Morning and Afternoon columns.'),
          card('r-total', 'Muốn tính tổng số quả buổi chiều, con làm gì?', 'How do you find the total fruit in the afternoon?', 'Cộng các số trong cột Chiều.', 'Add the numbers in the Afternoon column.'),
          card('r-big', 'Một ô có số to thì cả buổi có nhiều hơn không?', 'If one cell has a big number, does the whole time have more?', 'Chưa chắc. Phải cộng cả cột mới biết.', 'Not necessarily. Add the whole column to know.'),
          card('r-zero', 'Nếu ô Chuối · Sáng ghi 0 thì số 0 nói gì?', 'Suppose the Bananas · Morning cell shows 0. What does that mean?', 'Buổi sáng không bán quả chuối nào.', 'No bananas were sold in the morning.'),
          card('r-equal', 'Hai ô cùng ghi 5. Chúng có chắc đếm cùng loại quả?', 'Two cells both show 5. Must they count the same fruit?', 'Chưa chắc. Xem tên hàng của hai ô.', 'Not necessarily. Check the row headings.'),
          card('r-tally', 'Khi kiểm đếm, vạch thứ năm vẽ thế nào?', 'In a tally, how do you draw the fifth mark?', 'Gạch chéo qua bốn vạch. Mỗi nhóm như vậy là 5.', 'Draw it across the four bars. Each such group is 5.'),
          card('r-limit', 'Bảng số liệu cho biết điều gì, không cho biết điều gì?', 'What does a data table tell us, and what does it not tell us?', 'Cho biết có bao nhiêu. Không cho biết vì sao.', 'It tells how many. It does not tell why.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
