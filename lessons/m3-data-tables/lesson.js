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

  var fruitTitle = b('Quả trong giỏ', 'Fruit in each basket');
  var fruitTimes = [b('Sáng', 'Morning'), b('Chiều', 'Afternoon')];
  var fruitAlt = b('Sáng rồi chiều. Táo: 4, 2. Chuối: 2, 5. Cam: 3, 3.',
    'Morning then afternoon. Apples: 4, 2. Bananas: 2, 5. Oranges: 3, 3.');
  var fruitFigure = { svg: tableFigure(sample, fruitTitle, fruitTimes, false), alt: fruitAlt };
  var gardenFigure = { svg: tableFigure(reading, b('Sách đã mượn', 'Books borrowed'), [b('Thứ Hai', 'Monday'), b('Thứ Ba', 'Tuesday')], false),
    alt: b('Thứ Hai rồi thứ Ba. Truyện chữ: 2, 5. Sách ảnh: 4, 1. Truyện tranh: 3, 3.',
      'Monday then Tuesday. Storybooks: 2, 5. Picture books: 4, 1. Comics: 3, 3.') };

  KL.registerLesson({
    id: 'm3-data-tables',
    version: 1,
    minutes: 18,
    summary: b('Chọn một ô, tìm đúng số và so hai giỏ quả.', 'Pick a cell, read the number and compare two fruit baskets.'),
    terms: [b('bảng số liệu', 'data table'), b('hàng', 'row'), b('cột', 'column'), b('ô', 'cell'), b('tổng', 'total')],
    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube', title: b('Đọc bảng số liệu Toán 3', 'Read data tables in Vietnamese'),
        url: 'https://www.youtube.com/results?search_query=toan+lop+3+doc+bang+so+lieu' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: b('Đọc bảng bằng tiếng Anh', 'Read simple data tables in English'),
        url: 'https://www.youtube.com/results?search_query=grade+3+reading+simple+data+tables+rows+columns' }
    ],
    steps: {
      hook: {
        scenario: b('Linh ghi số quả trong hai giỏ. Một giỏ cho buổi sáng, một giỏ cho buổi chiều.',
          'Linh counts the fruit in two baskets. One basket is for morning and one is for afternoon.'),
        figure: fruitFigure,
        prompt: b('Giỏ nào có nhiều chuối hơn?', 'Which basket has more bananas?'),
        options: [{ text: b('Giỏ sáng', 'Morning basket') }, { text: b('Giỏ chiều', 'Afternoon basket') },
          { text: b('Hai giỏ bằng nhau', 'The baskets have the same number') }],
        answer: 1,
        reveal: b('Cùng ở hàng Chuối: sáng có 2, chiều có 5. Số 5 lớn hơn.', 'Read the Bananas row: 2 in the morning and 5 in the afternoon. Five is larger.')
      },
      explore: {
        widget: 'm3-data-tables/fruit-table',
        intro: b('Bấm vào một số. Xem hàng và cột nào sáng lên.', 'Tap a number. See which row and column light up.'),
        tasks: [
          { id: 'read-cell', auto: true, text: b('Chạm ô Táo, cột Sáng. Đếm số chấm.', 'Tap Apples in the Morning column. Count the dots.') },
          { id: 'compare-row', auto: true, text: b('Chạm cả hai ô ở hàng Chuối. Ô nào nhiều chấm hơn?', 'Tap both cells in the Bananas row. Which shows more dots?') },
          { id: 'total-column', auto: true, text: b('Đoán tổng số quả trong giỏ chiều. Bấm Tổng chiều để xem.', 'Guess the total in the afternoon basket. Tap Afternoon total to check.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: b('Tìm đúng ô', 'Find the right cell'), items: [
            b('Con muốn biết số táo buổi sáng. Tìm hàng Táo.', 'To find the morning apples, start at the Apples row.'),
            b('Tìm cột Sáng. Đi xuống theo cột đó.', 'Find the Morning column. Move straight down.'),
            b('Hàng và cột gặp nhau ở ô số 4.', 'The row and column meet at the cell with 4.')
          ] },
          { type: 'callout', kind: 'tip', text: b('Đọc tên hàng và tên cột trước khi so hai số.', 'Read the row and column headings before comparing two numbers.') },
          { type: 'check', question: q('c-address', 'explain', 'Muốn biết số cam buổi chiều, con tìm ô nào?',
            'Which cell shows the number of oranges in the afternoon?', [
              o('Cam · Sáng', 'Oranges · Morning', 'Con nhìn đúng loại quả rồi. Hãy kiểm tra buổi.', 'You found the right fruit. Check the time.'),
              o('Chuối · Chiều', 'Bananas · Afternoon', 'Buổi đúng rồi. Hãy nhìn tên loại quả.', 'The time is right. Check the fruit name.'),
              o('Cam · Chiều', 'Oranges · Afternoon', 'Cả loại quả và buổi đều khớp.', 'Both the fruit and the time match.', true)
            ], 'Ô cần tìm ở nơi hàng Cam gặp cột Chiều.', 'Look where the Oranges row meets the Afternoon column.') }
        ]
      },
      summary: {
        figure: { svg: tableFigure(sample, b('Hàng gặp cột', 'Where row meets column'), fruitTimes, true),
          alt: b('Hàng Táo và cột Sáng sáng lên. Hai đường gặp nhau ở ô 4.',
            'The Apples row and Morning column are highlighted. They meet at 4.') },
        keyPoints: [
          b('Mỗi ô có một tên hàng và một tên cột.', 'Each cell has a row heading and a column heading.'),
          b('So cùng loại quả ở hai buổi: đọc cùng một hàng.', 'To compare one fruit at two times, stay in one row.'),
          b('Tính tổng của một buổi: cộng các số trong cột đó.', 'For the total at one time, add the numbers in that column.')
        ]
      },
      practice: {
        questions: [
          Object.assign(q('p-apple', 'explain', 'Giỏ sáng có mấy quả táo?', 'How many apples are in the morning basket?', [
            o('2 quả', '2 apples', 'Có một số 2 ở hàng Táo. Con hãy kiểm tra cột.', 'There is a 2 in the Apples row. Check its heading.'),
            o('4 quả', '4 apples', 'Con đã tìm đúng chỗ hai nhãn gặp nhau.', 'You found where the two headings meet.', true),
            o('3 quả', '3 apples', 'Con có thể đã nhìn sang hàng bên dưới.', 'You may have read a lower row.')
          ], 'Ở hàng Táo, cột Sáng ghi 4.', 'The Apples row has 4 in the Morning column.'), { figure: fruitFigure }),
          Object.assign(q('p-swap', 'find-error', 'Bình đọc ô Chuối · Chiều khi hỏi chuối buổi sáng. Sai ở đâu?',
            'Binh reads Bananas · Afternoon for morning bananas. What did he mix up?', [
              o('Chọn sai cột', 'He chose the wrong column', 'Con đã xem nhãn buổi ở đầu cột.', 'You checked the time at the top.', true),
              o('Chọn sai hàng', 'He chose the wrong row', 'Bình vẫn đang đọc đúng loại quả.', 'Binh is still reading the requested fruit.'),
              o('Ghi sai tên quả trong bảng', 'The table has the wrong fruit name', 'Tên trong bảng giống tên quả trong câu hỏi.', 'The fruit in the table matches the fruit in the question.')
            ], 'Chuối đúng hàng. Buổi sáng cần cột Sáng.', 'Bananas is the right row. Morning is the column he needs.'), { figure: fruitFigure }),
          q('p-move', 'what-if', 'Từ Táo · Sáng sang Táo · Chiều, con giữ nguyên gì?',
            'Move from Apples · Morning to Apples · Afternoon. What stays the same?', [
              o('Cột', 'The column', 'Con đã chuyển sang một buổi khác.', 'You moved to a different time.'),
              o('Số trong ô', 'The number in the cell', 'Hai ô táo ghi hai số khác nhau.', 'The two apple cells have different numbers.'),
              o('Hàng', 'The row', 'Cả hai ô nói về táo.', 'Both cells are about apples.', true)
            ], 'Cùng loại quả nên cùng hàng. Hai buổi nằm ở hai cột.', 'Same fruit, same row. The two times are in different columns.'),
          Object.assign(q('p-compare', 'predict', 'Loại quả nào có số bằng nhau ở hai buổi?',
            'Which fruit has the same number in both baskets?', [
              o('Táo', 'Apples', 'Hãy so cả hai số trong hàng Táo.', 'Compare both numbers in the Apples row.'),
              o('Cam', 'Oranges', 'Cả hai ô Cam đều ghi 3.', 'Both orange cells show 3.', true),
              o('Chuối', 'Bananas', 'Có ô Chuối ghi 5. Hãy xem ô Chuối còn lại.', 'One banana cell shows 5. Check the other one.')
            ], 'Hai số trong hàng Cam cùng bằng 3.', 'Both numbers in the Oranges row are 3.'), { figure: fruitFigure }),
          Object.assign(q('p-total', 'explain', 'Muốn biết tổng số quả buổi chiều, con cộng gì?',
            'What would you add to find the total for the afternoon basket?', [
              o('Mọi số cột Chiều', 'All numbers in the Afternoon column', 'Các ô này cùng thuộc giỏ chiều.', 'These cells all belong to the afternoon basket.', true),
              o('Mọi số hàng Táo', 'All numbers in the Apples row', 'Hàng đó chỉ nói về táo và có cả hai buổi.', 'That row only shows apples, and it includes both times.'),
              o('Hai số lớn nhất', 'The two largest numbers', 'Một số nhỏ vẫn có thể là số quả của buổi chiều.', 'A small number can still count fruit in the afternoon.')
            ], 'Cộng táo, chuối và cam trong cùng cột Chiều.', 'Add the apples, bananas and oranges in the Afternoon column.'), { figure: fruitFigure }),
          q('p-add', 'what-if', 'Linh thêm một quả táo vào giỏ sáng. Chỉ ô nào đổi?',
            'Linh adds one apple to the morning basket. Which cell changes?', [
              o('Táo · Chiều', 'Apples · Afternoon', 'Hãy đọc buổi mà Linh thêm quả.', 'Check which basket Linh added fruit to.'),
              o('Táo · Sáng', 'Apples · Morning', 'Ô này ghi số táo của đúng giỏ đó.', 'This cell records apples in that basket.', true),
              o('Chuối · Sáng', 'Bananas · Morning', 'Giỏ đúng rồi. Con hãy xem quả nào được thêm.', 'The basket is right. Check which fruit was added.')
            ], 'Chỉ số táo trong giỏ sáng tăng một.', 'Only the number of morning apples goes up by one.'),
          Object.assign(q('p-equal-two', 'find-error', 'Hai ô cùng ghi 2. Chúng có chắc đếm cùng loại quả không?',
            'Two cells both show 2. Must they count the same fruit?', [
              o('Có, vì số bằng nhau.', 'Yes, because the numbers match.', 'Số cho biết bao nhiêu. Tên hàng cho biết loại quả.', 'The number tells how many. The row heading tells the kind.'),
              o('Có, nếu đều ở cột Sáng.', 'Yes, if both are in the Morning column.', 'Cột cho biết buổi. Một buổi có nhiều loại quả.', 'The column tells the time. One time can include several fruits.'),
              o('Chưa chắc. Cần xem tên hàng.', 'Not necessarily. Check the row headings.', 'Hai hàng có thể ghi hai loại quả khác nhau.', 'Two rows can count two different kinds of fruit.', true)
            ], 'Táo · Chiều và Chuối · Sáng đều ghi 2 nhưng đếm khác loại.', 'Apples · Afternoon and Bananas · Morning both show 2, but count different fruits.'), { figure: fruitFigure })
        ]
      },
      apply: {
        intro: b('Đây là số sách lớp con đã mượn trong hai ngày.', 'Here are the books your class borrowed over two days.'),
        figure: gardenFigure,
        questions: [
          q('a-pick', 'real-world', 'Thứ Ba, lớp mượn loại sách nào nhiều nhất?',
            'Which kind of book did the class borrow most on Tuesday?', [
              o('Truyện chữ', 'Storybooks', 'Con đã so đủ ba ô trong cột Thứ Ba.', 'You compared all three cells in the Tuesday column.', true),
              o('Sách ảnh', 'Picture books', 'Hai ngày có số sách ảnh khác nhau. Hãy nhìn đúng cột.', 'The picture-book counts differ by day. Check the column.'),
              o('Truyện tranh', 'Comics', 'Hãy so số đó với mọi số còn lại trong cùng cột.', 'Compare that number with all the others in the same column.')
            ], 'Thứ Ba có 5 cuốn truyện chữ, 1 sách ảnh và 3 truyện tranh.', 'On Tuesday there were 5 storybooks, 1 picture book and 3 comics.'),
          q('a-same', 'real-world', 'Loại sách nào lớp mượn bằng nhau trong hai ngày?',
            'Which kind of book did the class borrow equally often on both days?', [
              o('Truyện chữ', 'Storybooks', 'Hai ô của hàng này có số khác nhau.', 'The two cells in this row have different numbers.'),
              o('Truyện tranh', 'Comics', 'Con đã tìm một hàng có hai số bằng nhau.', 'You found a row with two equal numbers.', true),
              o('Sách ảnh', 'Picture books', 'Hãy đọc cả hai ngày trong hàng này.', 'Read both days in this row.')
            ], 'Mỗi ngày lớp mượn 3 truyện tranh.', 'The class borrowed 3 comics each day.'),
          q('a-combine', 'real-world', 'Muốn đếm truyện chữ của cả hai ngày, con cộng những ô nào?',
            'Which cells would you add to count storybooks from both days?', [
              o('Cả ba ô cột Thứ Hai', 'All three cells in the Monday column', 'Cột này chỉ ghi một ngày và có nhiều loại sách.', 'This column is just one day, with several kinds of books.'),
              o('Ô lớn nhất của từng ngày', 'The largest cell on each day', 'Số lớn nhất có thể thuộc hàng sách khác.', 'The largest number might be in a different book row.'),
              o('Hai ô trong hàng Truyện chữ', 'Both cells in the Storybooks row', 'Cả hai ô đếm truyện chữ, mỗi ô cho một ngày.', 'Both cells count storybooks, one for each day.', true)
            ], 'Giữ hàng Truyện chữ và cộng hai ngày. Tổng là 2 + 5 = 7.', 'Stay in the Storybooks row and add the two days. The total is 2 + 5 = 7.')
        ],
        mission: b('Vẽ bảng đồ chơi của hai người. Mỗi hàng một loại đồ chơi. Mỗi cột một người.',
          'Draw a table of two people’s toys. Use one row per kind and one column per person.')
      },
      review: {
        cards: [
          card('r-cell', 'Hàng và cột gặp nhau ở đâu?', 'Where do a row and a column meet?', 'Chúng gặp nhau ở một ô.', 'They meet at a cell.'),
          card('r-labels', 'Trước khi đọc số, con xem hai nhãn nào?', 'Which two headings should you check before reading a number?', 'Tên hàng và tên cột.', 'The row heading and the column heading.'),
          card('r-across', 'Muốn so táo sáng với táo chiều, con đọc theo đâu?', 'Where do you look to compare morning and afternoon apples?', 'Giữ hàng Táo. Đọc hai cột Sáng và Chiều.', 'Stay in the Apples row. Read the Morning and Afternoon columns.'),
          card('r-down', 'Muốn tìm loại quả nhiều nhất sáng nay, con so gì?', 'How do you find the most common fruit in the morning?', 'So các số trong cột Sáng.', 'Compare the numbers in the Morning column.'),
          card('r-total', 'Muốn tính tổng số quả chiều, con làm gì?', 'How do you find the total fruit in the afternoon?', 'Cộng các số trong cột Chiều.', 'Add the numbers in the Afternoon column.'),
          card('r-zero', 'Nếu ô Chuối · Sáng ghi 0 thì số 0 nói gì?', 'Suppose the Bananas · Morning cell shows 0. What does that mean?', 'Giỏ sáng không có quả chuối.', 'There are no bananas in the morning basket.'),
          card('r-equal', 'Hai ô cùng ghi 5. Chúng có chắc đếm cùng loại quả?', 'Two cells both show 5. Must they count the same fruit?', 'Chưa chắc. Xem tên hàng của hai ô.', 'Not necessarily. Check the row headings.'),
          card('r-change', 'Thêm một quả cam vào giỏ sáng. Ô nào đổi?', 'You add one orange to the morning basket. Which cell changes?', 'Ô Cam · Sáng tăng một.', 'The Oranges · Morning cell goes up by one.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
