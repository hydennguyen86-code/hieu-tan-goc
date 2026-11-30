/* [Sonnet-B] m3-fractions - Một phần mấy (lớp 3, chỉ phân số có tử số 1). Original text and figures. */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', MUTED = '#64748b', PURPLE = '#7c3aed', RED = '#dc2626', GREEN = '#15803d', STROKE = '#78350f';
  var PAL = ['#fde68a', '#fbcfe8', '#bfdbfe', '#bbf7d0', '#ddd6fe', '#fed7aa', '#fecaca', '#a5f3fc'];

  /* a horizontal bar cut by the given sizes (fractions of width); the first piece is coloured */
  function bar(x, y, w, h, sizes, shadeFirst) {
    var s = '', acc = 0;
    sizes.forEach(function (z, i) {
      s += '<rect x="' + (x + acc * w).toFixed(1) + '" y="' + y + '" width="' + (z * w).toFixed(1) + '" height="' + h + '" fill="' + (i === 0 && shadeFirst ? '#f59e0b' : '#fef3c7') + '" stroke="' + STROKE + '" stroke-width="4"/>';
      acc += z;
    });
    return s;
  }
  function eq(n) { var a = []; for (var i = 0; i < n; i++) a.push(1 / n); return a; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
  function dot(x, y, fill, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 12) + '" fill="' + fill + '" stroke="#334155" stroke-width="2.5"/>'; }
  function pie(cx, cy, r, n) {
    var s = '', i;
    for (i = 0; i < n; i++) {
      var a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
      s += '<path d="M' + cx + ',' + cy + ' L' + (cx + r * Math.cos(a0)).toFixed(1) + ',' + (cy + r * Math.sin(a0)).toFixed(1) + ' A' + r + ',' + r + ' 0 0 1 ' + (cx + r * Math.cos(a1)).toFixed(1) + ',' + (cy + r * Math.sin(a1)).toFixed(1) + ' Z" fill="' + (i === 0 ? '#f59e0b' : '#fef3c7') + '" stroke="' + STROKE + '" stroke-width="4" stroke-linejoin="round"/>';
    }
    return s;
  }

  /* Figure 1: equal versus not equal */
  var figEqual = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="300" fill="#f8fafc"/>' +
    bar(40, 30, 560, 70, eq(3), true) + T(320, 134, 'Bằng nhau: phần tô là một phần ba (1/3)', 'Equal: the coloured piece is one third (1/3)', { size: 17, weight: 800, fill: GREEN }) +
    bar(40, 180, 560, 70, [0.2, 0.5, 0.3], true) + T(320, 284, 'Không bằng nhau: KHÔNG phải một phần ba', 'Not equal: NOT one third', { size: 17, weight: 800, fill: RED }) +
    '</svg>';

  /* Figure 2: more pieces, smaller pieces */
  var figMore = '<svg viewBox="0 0 640 330" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="330" fill="#f8fafc"/>' +
    [2, 3, 4, 8].map(function (n, i) {
      var y = 14 + i * 80;
      return bar(150, y, 460, 52, eq(n), true) + T(70, y + 28, '1/' + n, '1/' + n, { size: 22, weight: 800, fill: INK });
    }).join('') + '</svg>';

  /* Figure 3: 1/3 of 12 marbles */
  var figGroup = (function () {
    var s = '<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="260" fill="#f8fafc"/>', g, m;
    for (g = 0; g < 3; g++) {
      s += '<rect x="' + (24 + g * 204) + '" y="20" width="188" height="120" rx="18" fill="' + (g === 0 ? '#fef3c7' : '#ffffff') + '" stroke="' + (g === 0 ? '#d97706' : '#94a3b8') + '" stroke-width="' + (g === 0 ? 5 : 3) + '"/>';
      for (m = 0; m < 4; m++) s += dot(66 + g * 204 + (m % 2) * 80 + (m > 1 ? 0 : 0), 58 + Math.floor(m / 2) * 54, g === 0 ? '#f59e0b' : PAL[g + 1], 18);
    }
    s += T(320, 184, '12 viên bi chia thành 3 nhóm bằng nhau', '12 marbles in 3 equal groups', { size: 18, weight: 700, fill: INK });
    s += T(320, 232, '1/3 của 12 = 12 : 3 = 4', '1/3 of 12 = 12 ÷ 3 = 4', { size: 24, weight: 800, fill: PURPLE });
    return s + '</svg>';
  })();

  /* Figure 4: three shapes for the "which is one third" question */
  var figWhich = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="300" fill="#f8fafc"/>' +
    bar(40, 20, 560, 50, eq(3), true) + T(24, 52, 'A', 'A', { size: 22, weight: 800, fill: INK, anchor: 'end' }) +
    bar(40, 110, 560, 50, [0.2, 0.5, 0.3], true) + T(24, 142, 'B', 'B', { size: 22, weight: 800, fill: INK, anchor: 'end' }) +
    bar(40, 200, 560, 50, eq(4), true) + T(24, 232, 'C', 'C', { size: 22, weight: 800, fill: INK, anchor: 'end' }) +
    '</svg>';

  /* Figure 5: whole lesson */
  var figMap = '<svg viewBox="0 0 760 520" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="520" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M380,225 L140,170"/><path d="M380,225 L620,170"/><path d="M380,295 L140,350"/><path d="M380,295 L620,350"/></g>' +
    box(220, 210, 320, 100, '#ede9fe', PURPLE) +
    T(380, 252, 'MỘT PHẦN MẤY', 'UNIT FRACTIONS', { size: 24, weight: 800, fill: '#4c1d95' }) +
    box(20, 20, 240, 150, '#ffffff', MUTED) + T(140, 56, 'Phải BẰNG NHAU', 'Pieces must be EQUAL', { size: 17, weight: 800, fill: INK }) + bar(50, 110, 180, 34, eq(3), true) +
    box(500, 20, 240, 150, '#ffffff', MUTED) + T(620, 56, 'Nhiều phần hơn', 'More pieces', { size: 17, weight: 800, fill: INK }) + T(620, 112, 'mỗi phần bé hơn', 'each piece is smaller', { size: 15, fill: INK }) +
    box(20, 350, 240, 150, '#ffffff', MUTED) + T(140, 384, 'Dùng cho nhóm đồ vật', 'Works for groups', { size: 17, weight: 800, fill: INK }) + T(140, 440, '1/3 của 12 = 12 : 3', '1/3 of 12 = 12 ÷ 3', { size: 15, weight: 700, fill: PURPLE }) +
    box(500, 350, 240, 150, '#ffffff', MUTED) + T(620, 384, 'Đọc là', 'We say', { size: 17, weight: 800, fill: INK }) + T(620, 424, '1/2 một phần hai', '1/2 one half', { size: 15, fill: INK }) + T(620, 468, '1/4 một phần tư', '1/4 one quarter', { size: 15, fill: INK }) +
    '</svg>';

  /* Figure 6: pizza for 4 friends */
  var figPizza = '<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="240" fill="#f8fafc"/>' +
    pie(160, 115, 90, 4) + T(160, 226, '4 phần bằng nhau', '4 equal pieces', { size: 16, weight: 700, fill: INK }) +
    pie(480, 115, 90, 2) + T(480, 226, '2 phần bằng nhau', '2 equal pieces', { size: 16, weight: 700, fill: INK }) +
    '</svg>';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  KL.registerLesson({
    id: 'm3-fractions',
    version: 2,
    minutes: 18,
    summary: q('Hai cái bánh bằng nhau: cắt 2 phần hay 4 phần thì phần nào to hơn? Hiểu “một phần mấy” từ cái bánh.', 'Two equal cakes: is a piece bigger when cut in 2 or in 4? Understand “one of equal parts” from a cake.'),

    terms: [
      { vi: 'phần bằng nhau', en: 'equal parts' },
      { vi: 'một phần hai (một nửa)', en: 'one half', note: q('viết 1/2', 'written 1/2') },
      { vi: 'một phần ba', en: 'one third', note: q('viết 1/3', 'written 1/3') },
      { vi: 'một phần tư', en: 'one quarter', note: q('viết 1/4', 'written 1/4') },
      { vi: 'một phần năm', en: 'one fifth' },
      { vi: 'cả cái bánh', en: 'the whole', note: q('cái nguyên, chưa cắt', 'the whole cake, not cut yet') },
      { vi: 'dấu gạch (1/3)', en: 'fraction bar', note: q('số dưới gạch cho biết chia mấy phần bằng nhau', 'the number below the bar says how many equal parts') }
    ],

    videos: [
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-28',
        title: q('Phân số của một nhóm đồ vật (tiếng Anh, có hình)', 'Understanding fractions as sets of objects (English, with pictures)'),
        url: 'https://www.youtube.com/watch?v=b_QIsX1lyAs' },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Một phần hai, một phần ba, một phần tư lớp 3 (tiếng Việt)', 'One half, one third, one quarter, grade 3 (Vietnamese)'),
        url: search('một phần hai một phần ba một phần tư toán lớp 3') },
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Chia bánh thành các phần bằng nhau (tiếng Việt)', 'Cutting a cake into equal parts (Vietnamese)'),
        url: search('các phần bằng nhau phân số lớp 3 chia hình') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Phân số đơn vị cho trẻ em (tiếng Anh)', 'Unit fractions for kids (English)'),
        url: search('unit fractions for kids equal parts grade 3') }
    ],

    steps: {
      hook: {
        scenario: q('Mai và Nam có hai cái bánh to bằng nhau. Mai cắt bánh thành 2 phần bằng nhau.\nNam cắt bánh thành 4 phần bằng nhau. Mỗi bạn lấy một phần.', 'Mai and Nam have two cakes of the same size. Mai cuts her cake into 2 equal pieces.\nNam cuts his into 4 equal pieces. Each takes one piece.'),
        prompt: q('Phần của ai to hơn?', 'Whose piece is bigger?'),
        options: [
          { text: q('Của Nam, vì 4 lớn hơn 2', 'Nam’s, because 4 is bigger than 2') },
          { text: q('Của Mai', 'Mai’s') },
          { text: q('To bằng nhau', 'The same size') }
        ],
        answer: 1,
        reveal: q('Phần của Mai to hơn. Cắt ít phần thì mỗi phần to.\nCắt nhiều phần thì mỗi phần bé. Hôm nay con sẽ tự thấy.', 'Mai’s piece is bigger. Fewer pieces means each piece is big.\nMore pieces means each piece is small. Today you will see it yourself.')
      },

      explore: {
        intro: q('Con có ba chế độ: **cắt bánh**, **so sánh hai bánh**, và **nhóm viên bi**. Bấm các nút và chạm vào các phần bánh.', 'You have three views: **cut a cake**, **compare two cakes**, and **a group of marbles**. Press the buttons and tap the cake pieces.'),
        widget: 'm3-fractions/slice-lab',
        tasks: [
          { id: 'equal', auto: true, text: q('Cắt bánh “Bằng nhau” thành 3 phần. Chạm vào một phần. Nó tên là gì?', 'Cut the cake “Equal” into 3 pieces. Tap one piece. What is its name?') },
          { id: 'uneven', auto: true, text: q('Đổi sang “Không bằng nhau” rồi chạm vào một phần. Gọi tên được không? Vì sao?', 'Switch to “Not equal” and tap a piece. Can you name it? Why?') },
          { id: 'compare', auto: true, text: q('Chế độ “So sánh hai bánh”: chọn 2 và 8. Phần nào bé hơn?', 'In “Compare two cakes”: choose 2 and 8. Which piece is smaller?') },
          { id: 'group', auto: true, text: q('Chế độ “Nhóm viên bi”: 12 viên chia thành 3 nhóm. Một nhóm có mấy viên?', 'In “Group of marbles”: 12 marbles in 3 groups. How many in one group?') }
        ],
        phet: {
          sim: 'fractions-intro', locale: 'vi',
          title: q('Phân số: phần giới thiệu', 'Fractions: Intro'),
          task: q('Chọn chia 2 phần, tô đúng 1 ô. Rồi chọn chia 4 phần, tô đúng 1 ô. Ô nào bé hơn?', 'Choose 2 parts and colour exactly 1 cell. Then choose 4 parts and colour exactly 1 cell. Which cell is smaller?')
        }
      },

      why: {
        blocks: [
          { type: 'text', text: q('Khi chia một cái bánh thành các phần **bằng nhau**, một phần gọi là “**một phần mấy**” cái bánh. Chia thành 3 phần bằng nhau: một phần là **một phần ba**.', 'When a cake is cut into **equal** pieces, one piece is called “**one of** the equal parts”. Cut into 3 equal pieces: one piece is **one third**.') },
          { type: 'figure', svg: figEqual,
            alt: q('Thanh trên chia 3 phần bằng nhau, phần đầu tô màu: một phần ba. Thanh dưới chia 3 phần to nhỏ khác nhau: không phải một phần ba.', 'Top bar cut in 3 equal pieces, first one coloured: one third. Bottom bar cut in 3 unequal pieces: not one third.'),
            caption: q('Phải bằng nhau mới gọi là một phần ba.', 'Pieces must be equal to be called one third.') },
          { type: 'chain', title: q('Vì sao các phần phải bằng nhau?', 'Why must the pieces be equal?'), items: [
            q('Cắt 3 phần to nhỏ khác nhau thì ai lấy phần to sẽ được nhiều hơn.', 'If we cut 3 pieces of different sizes, whoever takes the big piece gets more.'),
            q('Khi đó tên “một phần ba” không cho con biết phần ấy to bao nhiêu.', 'Then the name “one third” does not tell you how big the piece is.'),
            q('Khi 3 phần bằng nhau, phần nào cũng to như nhau. Chia đều thì ai cũng được bằng nhau.', 'When the 3 pieces are equal, every piece is the same size. Shared equally, everyone gets the same.')
          ] },
          { type: 'check', question: { id: 'c-equal', type: 'mcq',
            prompt: q('Bánh cắt 3 phần: một phần to, hai phần bé. Phần to có là “một phần ba” không?', 'A cake is cut in 3 pieces: one big, two small. Is the big piece “one third”?'),
            options: [
              { text: q('Không, vì các phần không bằng nhau', 'No, because the pieces are not equal'), correct: true, feedback: q('Đúng! Phải bằng nhau mới gọi là một phần ba.', 'Yes! The pieces must be equal to say one third.') },
              { text: q('Có, vì cái bánh được cắt thành 3 phần', 'Yes, because the cake is cut in 3 pieces'), feedback: q('Có 3 phần chưa đủ. Con thử ở máy: cắt “Không bằng nhau” rồi chạm một phần, máy không gọi tên.', 'Having 3 pieces is not enough. In the lab, cut “Not equal” and tap a piece: it has no name.') },
              { text: q('Có, vì nó là phần to nhất', 'Yes, because it is the biggest'), feedback: q('Phần to nhất to hơn một phần ba. Ba phần phải to bằng nhau mới gọi là một phần ba.', 'The biggest piece is bigger than one third. All three pieces must be the same size to say one third.') }
            ],
            explain: q('Một phần mấy chỉ có khi các phần bằng nhau.', 'A unit fraction exists only when the pieces are equal.') } },
          { type: 'callout', kind: 'myth', text: q('**“Số lớn hơn thì phần to hơn.”** Sai! Số 4 lớn hơn số 2, nhưng 1/4 bé hơn 1/2.\nSố dưới gạch cho biết cắt **mấy phần**, không cho biết phần to hay bé.', '**“A bigger number means a bigger piece.”** Wrong! 4 is bigger than 2, but 1/4 is smaller than 1/2.\nThe bottom number tells **how many pieces**, not how big they are.') },
          { type: 'chain', title: q('Vì sao nhiều phần hơn thì mỗi phần bé hơn?', 'Why are pieces smaller when there are more of them?'), items: [
            q('Cái bánh chỉ có một cái.', 'There is only one cake.'),
            q('Cắt càng nhiều phần thì mỗi phần được càng ít bánh.', 'The more pieces we cut, the less cake each piece gets.'),
            q('Vậy mỗi phần bé hơn.', 'So each piece is smaller.'),
            q('Vì vậy 1/2 > 1/3 > 1/4 > 1/8.', 'So 1/2 > 1/3 > 1/4 > 1/8.')
          ] },
          { type: 'figure', svg: figMore,
            alt: q('Bốn thanh bằng nhau chia thành 2, 3, 4 và 8 phần. Phần tô màu càng ngày càng bé.', 'Four equal bars cut into 2, 3, 4 and 8 pieces. The coloured piece gets smaller each time.'),
            caption: q('Cùng một cái bánh: nhiều phần hơn thì mỗi phần bé hơn.', 'Same cake: more pieces, smaller pieces.') },
          { type: 'check', question: { id: 'c-small', type: 'mcq',
            prompt: q('Cùng một cái bánh. Phần nào bé hơn: 1/3 hay 1/5?', 'The same cake. Which piece is smaller: 1/3 or 1/5?'),
            options: [
              { text: q('1/5', '1/5'), correct: true, feedback: q('Đúng! Cắt 5 phần thì mỗi phần bé hơn cắt 3 phần.', 'Yes! With 5 pieces each piece is smaller than with 3.') },
              { text: q('1/3', '1/3'), feedback: q('Cắt 3 phần thì mỗi phần to hơn cắt 5 phần. Hãy nhìn lại thanh 1/2, 1/3, 1/4, 1/8.', 'With 3 pieces each piece is bigger than with 5. Look at the bars for 1/2, 1/3, 1/4, 1/8 again.') },
              { text: q('Hai phần bằng nhau', 'They are equal'), feedback: q('Chia khác số phần thì phần khác cỡ. 1/5 và 1/3 không bằng nhau.', 'Different numbers of pieces give different sizes. 1/5 and 1/3 are not equal.') }
            ],
            explain: q('Nhiều phần hơn, mỗi phần bé hơn.', 'More pieces, smaller pieces.') } },
          { type: 'chain', title: q('Một phần mấy của một nhóm đồ vật', 'One part of a group of things'), items: [
            q('Không chỉ bánh mới chia được. Con có 12 viên bi.', 'Not only cakes can be cut. You have 12 marbles.'),
            q('Chia 12 viên bi thành 3 nhóm bằng nhau. Mỗi nhóm có 4 viên.', 'Split 12 marbles into 3 equal groups. Each group has 4 marbles.'),
            q('Một nhóm là một phần ba của 12 viên bi. Vậy 1/3 của 12 là 4.', 'One group is one third of the 12 marbles. So 1/3 of 12 is 4.'),
            q('Chia nhóm bằng nhau chính là phép chia ở bài trước: 12 : 3 = 4.', 'Splitting into equal groups is the division from the last lesson: 12 ÷ 3 = 4.')
          ] },
          { type: 'figure', svg: figGroup,
            alt: q('12 viên bi chia thành 3 nhóm, mỗi nhóm 4 viên, nhóm đầu được tô màu.', '12 marbles in 3 groups of 4, the first group coloured.'),
            caption: q('1/3 của 12 = 12 : 3 = 4.', '1/3 of 12 = 12 ÷ 3 = 4.') },
          { type: 'callout', kind: 'myth', text: q('**“Phân số chỉ dùng cho hình tròn.”** Không! Bánh hình tròn, thanh chữ nhật, một nhóm bi, một sợi dây đều chia được thành các phần bằng nhau.', '**“Fractions are only for circles.”** No! A round cake, a bar, a group of marbles or a piece of string can all be cut into equal parts.') },
          { type: 'callout', kind: 'model', text: q('Lớp 3 mình chỉ học “một phần mấy”: lấy đúng **một** phần. Số dưới dấu gạch cho biết có mấy phần bằng nhau. Chưa cộng trừ phân số.', 'In grade 3 we only learn “one of equal parts”: taking exactly **one** piece. The bottom number says how many equal parts. We do not add fractions yet.') }
        ]
      },

      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ: Một phần mấy ở giữa. Nhánh: phải bằng nhau; nhiều phần hơn thì mỗi phần bé hơn; dùng cho nhóm đồ vật, 1/3 của 12 bằng 12 chia 3; cách đọc 1/2, 1/4.', 'Diagram: unit fractions in the middle. Branches: pieces must be equal; more pieces, smaller pieces; works for groups, 1/3 of 12 is 12 divided by 3; how to say 1/2 and 1/4.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          q('Chia thành các phần BẰNG NHAU, lấy một phần: đó là “một phần mấy”.', 'Cut into EQUAL parts and take one: that is “one of the parts”.'),
          q('Các phần không bằng nhau thì không gọi được tên “một phần ba”.', 'Unequal pieces cannot be called “one third”.'),
          q('Cùng một cái bánh: nhiều phần hơn thì mỗi phần bé hơn. 1/4 bé hơn 1/2.', 'Same cake: more pieces, smaller pieces. 1/4 is smaller than 1/2.'),
          q('Một phần mấy của một nhóm đồ vật chính là phép chia. 1/3 của 12 = 12 : 3 = 4.', 'One part of a group is a division. 1/3 of 12 = 12 ÷ 3 = 4.')
        ],
        links: [
          { lesson: 'm3-mul-div', note: q('Chia một nhóm đồ vật thành các nhóm bằng nhau là phép chia. 1/3 của 12 chính là 12 : 3.', 'Splitting a group into equal groups is division. 1/3 of 12 is just 12 ÷ 3.') }
        ]
      },

      practice: {
        questions: [
          { id: 'p-which', type: 'mcq', kind: 'explain',
            prompt: q('Ở hình nào, phần tô màu là “một phần ba”?', 'In which picture is the coloured piece “one third”?'),
            figure: { svg: figWhich, alt: q('Ba thanh A, B, C. A chia 3 phần bằng nhau. B chia 3 phần không bằng nhau. C chia 4 phần bằng nhau. Mỗi thanh có phần đầu tô màu.', 'Three bars A, B, C. A has 3 equal pieces. B has 3 unequal pieces. C has 4 equal pieces. Each has its first piece coloured.') },
            options: [
              { text: q('Hình A', 'Picture A'), correct: true, feedback: q('Đúng! 3 phần bằng nhau, lấy một phần.', 'Yes! 3 equal pieces, take one.') },
              { text: q('Hình B', 'Picture B'), feedback: q('B cũng có 3 phần, nhưng các phần không bằng nhau.', 'B also has 3 pieces, but they are not equal.') },
              { text: q('Hình C', 'Picture C'), feedback: q('C có 4 phần bằng nhau, nên phần tô là một phần tư.', 'C has 4 equal pieces, so the coloured piece is one quarter.') }
            ],
            explain: q('Cần đủ hai điều: đúng số phần và các phần bằng nhau.', 'You need two things: the right number of pieces, and equal pieces.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Lan cắt bánh thành 3 phần: một phần to, hai phần bé bằng nhau. Lan lấy phần to nhất và nói: “Tớ lấy một phần ba cái bánh.” Lan sai ở đâu?', 'Lan cuts a cake into 3 pieces: one big and two equal small ones. She takes the biggest piece and says: “I take one third of the cake.” What is wrong?'),
            options: [
              { text: q('Các phần không bằng nhau nên không gọi là một phần ba', 'The pieces are not equal, so it is not one third'), correct: true, feedback: q('Đúng! Phải cắt 3 phần bằng nhau.', 'Yes! The 3 pieces must be equal.') },
              { text: q('Lan phải lấy phần bé nhất mới là một phần ba', 'Lan must take the smallest piece to get one third'), feedback: q('Phần bé nhất cũng không phải một phần ba, vì ba phần không bằng nhau. Chỗ sai là các phần to nhỏ khác nhau.', 'The smallest piece is not one third either, because the three pieces are not equal. What is wrong is that the pieces differ in size.') },
              { text: q('Lan không sai: có 3 phần, lấy một phần là một phần ba', 'Lan is right: 3 pieces, take one, that is one third'), feedback: q('Các phần to nhỏ khác nhau. Con thử so phần to nhất với một phần của cách cắt 3 phần bằng nhau xem.', 'The pieces differ in size. Compare the biggest piece with one piece of an equal 3-way cut.') }
            ],
            explain: q('Phải chia bằng nhau mới gọi được “một phần ba”.', 'The pieces must be equal to say “one third”.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nam cắt bánh thành 4 phần bằng nhau. Nếu cắt thành 8 phần bằng nhau thì mỗi phần thế nào?', 'Nam cuts a cake into 4 equal pieces. If he cuts 8 equal pieces instead, each piece is...'),
            options: [
              { text: q('Bé hơn', 'Smaller'), correct: true, feedback: q('Đúng! Cùng một cái bánh chia cho nhiều phần hơn nên mỗi phần bé đi.', 'Yes! The same cake shared by more pieces makes each piece smaller.') },
              { text: q('To hơn, vì 8 lớn hơn 4', 'Bigger, because 8 is bigger than 4'), feedback: q('Số 8 lớn hơn, nhưng là số phần, không phải cỡ phần. Con xem lại thanh 1/4 và 1/8.', 'The 8 is bigger, but it counts pieces, not size. Look again at the 1/4 and 1/8 bars.') },
              { text: q('Vẫn như cũ', 'The same') , feedback: q('Cái bánh không đổi nhưng chia nhiều phần hơn, nên mỗi phần phải khác.', 'The cake is the same but cut into more pieces, so each piece must change.') }
            ],
            explain: q('Nhiều phần hơn thì mỗi phần bé hơn.', 'More pieces make each piece smaller.') },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: q('Cùng một cái bánh. Xếp các phần từ BÉ nhất đến LỚN nhất:', 'The same cake. Put the pieces from SMALLEST to BIGGEST:'),
            items: [
              { text: q('1/8', '1/8') }, { text: q('1/4', '1/4') }, { text: q('1/3', '1/3') }, { text: q('1/2', '1/2') }
            ],
            wrongFeedback: q('Nhớ: càng chia nhiều phần thì mỗi phần càng bé. Số nào chia nhiều phần nhất?', 'Remember: more pieces means smaller pieces. Which one has the most pieces?'),
            explain: q('1/8 bé nhất vì chia 8 phần. 1/2 lớn nhất vì chỉ chia 2 phần.', '1/8 is smallest because there are 8 pieces. 1/2 is biggest because there are only 2.') },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Cách cắt nào cho ta một “phần mấy” gọi được tên?', 'Which cuts give a piece we can name as “one of the parts”?'),
            buckets: [ { id: 'yes', label: q('Gọi được tên', 'Can be named') }, { id: 'no', label: q('Không gọi được', 'Cannot be named') } ],
            items: [
              { text: q('4 phần bằng nhau', '4 equal pieces'), bucket: 'yes', feedback: q('Bằng nhau, nên một phần là một phần tư.', 'Equal, so one piece is one quarter.') },
              { text: q('5 phần bằng nhau', '5 equal pieces'), bucket: 'yes', feedback: q('Bằng nhau, nên một phần là một phần năm.', 'Equal, so one piece is one fifth.') },
              { text: q('3 phần cắt bừa, to nhỏ khác nhau', '3 pieces cut at random, different sizes'), bucket: 'no', feedback: q('Không bằng nhau, nên không gọi là một phần ba.', 'Not equal, so we cannot call it one third.') },
              { text: q('2 phần: một to, một bé', '2 pieces: one big, one small'), bucket: 'no', feedback: q('Muốn gọi “một nửa” thì hai phần phải bằng nhau.', 'To say “one half” the two pieces must be equal.') },
              { text: q('6 phần bằng nhau', '6 equal pieces'), bucket: 'yes', feedback: q('Bằng nhau, nên một phần là một phần sáu.', 'Equal, so one piece is one sixth.') }
            ],
            explain: q('Bằng nhau thì gọi được tên. Không bằng nhau thì không.', 'Equal pieces can be named. Unequal ones cannot.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            prompt: q('Muốn tìm 1/4 của 8 viên kẹo, ta làm phép tính nào?', 'To find 1/4 of 8 candies, which calculation do we do?'),
            options: [
              { text: q('8 : 4', '8 ÷ 4'), correct: true, feedback: q('Đúng! Chia 8 viên thành 4 nhóm bằng nhau: mỗi nhóm 2 viên.', 'Yes! Split 8 candies into 4 equal groups: 2 in each.') },
              { text: q('4 : 8', '4 ÷ 8'), feedback: q('Đổi chỗ trong phép chia thì không được. Con nghĩ xem: ta chia số kẹo cho số nhóm, hay số nhóm cho số kẹo?', 'We cannot swap in a division. Think: do we divide the candies by the groups, or the groups by the candies?') },
              { text: q('8 × 4', '8 × 4'), feedback: q('Nhân sẽ làm số to lên 32. Mà 1/4 của 8 phải bé hơn 8.', 'Multiplying gives 32. But 1/4 of 8 must be smaller than 8.') }
            ],
            explain: q('Một phần mấy của một nhóm là phép chia.', 'One part of a group is a division.') },

          { id: 'p-number', type: 'numeric', kind: 'compute',
            prompt: q('1/3 của 15 viên bi là bao nhiêu viên?', 'How many marbles is 1/3 of 15?'),
            answer: 5, tolerance: 0, unit: q('viên', 'marbles'),
            commonErrors: [
              { value: 3, feedback: q('3 là số nhóm. Ta hỏi mỗi nhóm có mấy viên.', '3 is the number of groups. We want how many in one group.') },
              { value: 45, feedback: q('45 là 15 × 3. 1/3 của 15 phải bé hơn 15.', '45 is 15 × 3. 1/3 of 15 must be less than 15.') }
            ],
            wrongFeedback: q('Chia 15 viên bi thành 3 nhóm bằng nhau. Mỗi nhóm có mấy viên?', 'Split 15 marbles into 3 equal groups. How many in each?'),
            explain: q('15 : 3 = 5.', '15 ÷ 3 = 5.') }
        ]
      },

      apply: {
        intro: q('Phân số có trong bữa ăn, trong trò chơi, trong việc chia đồ. Cứ hỏi: **các phần có bằng nhau không?**', 'Fractions appear in meals, games and sharing. Always ask: **are the parts equal?**'),
        figure: { svg: figPizza,
          alt: q('Hai cái bánh pizza giống nhau. Một cái cắt 4 phần, một cái cắt 2 phần.', 'Two identical pizzas. One cut in 4 pieces, one cut in 2.'),
          caption: q('Cùng một cái bánh, hai cách cắt.', 'The same pizza, two ways to cut.') },
        questions: [
          { id: 'a-pizza', type: 'mcq', kind: 'real-world',
            prompt: q('4 bạn chia đều một cái bánh pizza. Mỗi bạn nhận một phần như thế nào?', '4 friends share a pizza equally. What part does each friend get?'),
            options: [
              { text: q('Một phần tư', 'One quarter'), correct: true, feedback: q('Đúng! 4 phần bằng nhau, mỗi bạn một phần.', 'Yes! 4 equal pieces, one for each friend.') },
              { text: q('Một phần hai', 'One half'), feedback: q('Một phần hai là chia cho 2 bạn. Ở đây có 4 bạn.', 'One half is for 2 friends. Here there are 4.') },
              { text: q('Một phần ba', 'One third'), feedback: q('Một phần ba là chia cho 3 bạn.', 'One third is for 3 friends.') }
            ],
            explain: q('Chia đều cho mấy bạn thì là một phần mấy.', 'Sharing equally among 4 friends gives each one a quarter; among 3 friends, a third.') },

          { id: 'a-compare', type: 'mcq', kind: 'real-world',
            prompt: q('Hai bạn ăn hai cái bánh giống nhau. Mai ăn 1/2 cái bánh, Nam ăn 1/4 cái bánh. Ai ăn nhiều hơn?', 'Two friends eat two identical cakes. Mai eats 1/2 of a cake, Nam eats 1/4. Who eats more?'),
            options: [
              { text: q('Mai', 'Mai'), correct: true, feedback: q('Đúng! 1/2 to hơn 1/4 vì chia ít phần hơn.', 'Yes! 1/2 is bigger than 1/4 because there are fewer pieces.') },
              { text: q('Nam, vì 4 lớn hơn 2', 'Nam, because 4 is bigger than 2'), feedback: q('4 là số phần, không phải cỡ phần. Nhiều phần hơn thì phần bé hơn.', '4 counts pieces, not size. More pieces means smaller pieces.') },
              { text: q('Hai bạn ăn bằng nhau', 'They eat the same'), feedback: q('1/2 và 1/4 khác nhau. Con xem lại chế độ so sánh hai bánh.', '1/2 and 1/4 are different. Look at the compare view again.') }
            ],
            explain: q('Cùng một cái bánh: ít phần hơn thì mỗi phần to hơn.', 'Same cake: fewer pieces, bigger pieces.') },

          { id: 'a-size', type: 'mcq', kind: 'what-if',
            prompt: q('Mai có một cái bánh TO, Nam có một cái bánh BÉ. Mỗi bạn ăn một nửa cái bánh của mình. Ai ăn nhiều bánh hơn?', 'Mai has a BIG cake and Nam has a SMALL cake. Each eats half of their own cake. Who eats more cake?'),
            options: [
              { text: q('Mai, vì nửa bánh to thì to hơn', 'Mai, because half of a big cake is bigger'), correct: true, feedback: q('Đúng! Bánh to thì một nửa cũng to. Bánh bé thì một nửa cũng bé.', 'Yes! A big cake has a big half. A small cake has a small half.') },
              { text: q('Bằng nhau, vì cùng là một nửa', 'The same, because both are half'), feedback: q('Cùng là 1/2 nhưng hai cái bánh to nhỏ khác nhau. Con thử vẽ hai cái bánh đó rồi tô một nửa mỗi cái xem.', 'Both are 1/2 but the cakes differ in size. Try drawing both cakes and colouring half of each.') },
              { text: q('Nam, vì bánh bé nên dễ ăn hết', 'Nam, because a small cake is easy to finish'), feedback: q('Nam ăn một nửa bánh bé, được ít hơn một nửa bánh to.', 'Nam eats half of a small cake, which is less than half of a big cake.') }
            ],
            explain: q('Bánh to và bánh bé thì nửa bánh cũng khác nhau. Muốn so, hai cái bánh phải to bằng nhau.', 'Half of a big cake is not the same as half of a small cake. To compare, the two cakes must be the same size.') },

          { id: 'a-group', type: 'mcq', kind: 'real-world',
            prompt: q('18 cái kẹo chia đều cho 3 bạn. Mỗi bạn được 1/3 số kẹo. Đó là mấy cái kẹo?', '18 candies are shared equally among 3 friends. Each gets 1/3 of them. How many candies is that?'),
            options: [
              { text: q('6 cái', '6 candies'), correct: true, feedback: q('Đúng! 18 : 3 = 6.', 'Yes! 18 ÷ 3 = 6.') },
              { text: q('3 cái', '3 candies'), feedback: q('3 là số bạn, không phải số kẹo mỗi bạn. Con thử chia số kẹo cho số bạn xem.', '3 is the number of friends, not the candies each gets. Try dividing the candies by the number of friends.') },
              { text: q('15 cái', '15 candies'), feedback: q('15 là 18 trừ 3. Ta không trừ, ta chia.', '15 is 18 minus 3. We do not subtract, we divide.') }
            ],
            explain: q('1/3 của 18 = 18 : 3 = 6.', '1/3 of 18 = 18 ÷ 3 = 6.') }
        ],
        mission: q('Gấp đôi một tờ giấy: hai nửa có trùng khít nhau không? Gấp đôi nữa để được 4 phần. So sánh phần 1/2 và phần 1/4. Rồi lấy 12 hạt đậu chia thành 3 nhóm bằng nhau.', 'Fold a sheet of paper in half: do the two halves match exactly? Fold again to get 4 parts. Compare a 1/2 part with a 1/4 part. Then split 12 beans into 3 equal groups.')
      },

      review: {
        cards: [
          { id: 'what', front: q('“Một phần ba” cái bánh là gì?', 'What is “one third” of a cake?'),
            back: q('Chia bánh thành 3 phần BẰNG NHAU, lấy một phần.', 'Cut the cake into 3 EQUAL pieces and take one.'),
            figure: { svg: figEqual, alt: q('Thanh chia 3 phần bằng nhau và 3 phần không bằng nhau.', 'A bar cut in 3 equal pieces and a bar cut in 3 unequal pieces.') } },
          { id: 'equal', front: q('Vì sao các phần phải bằng nhau?', 'Why must the pieces be equal?'),
            back: q('Nếu không, tên “một phần ba” không cho biết phần to cỡ nào và không công bằng.', 'Otherwise “one third” does not tell the size and is not fair.') },
          { id: 'smaller', front: q('1/2 hay 1/4 bé hơn? Vì sao?', 'Which is smaller, 1/2 or 1/4? Why?'),
            back: q('1/4 bé hơn. Chia nhiều phần hơn thì mỗi phần bé hơn.', '1/4 is smaller. More pieces make each piece smaller.') },
          { id: 'myth-num', front: q('Đúng hay sai: số lớn hơn dưới gạch thì phần to hơn?', 'True or false: a bigger number below the bar means a bigger piece?'),
            back: q('Sai. Số dưới gạch là số phần. Nhiều phần hơn thì phần bé hơn.', 'False. The bottom number counts pieces. More pieces means smaller pieces.') },
          { id: 'group', front: q('1/3 của 12 viên bi là mấy viên?', 'How many marbles is 1/3 of 12?'),
            back: q('4 viên, vì 12 : 3 = 4.', '4 marbles, because 12 ÷ 3 = 4.'),
            figure: { svg: figGroup, alt: q('12 viên bi chia 3 nhóm, mỗi nhóm 4.', '12 marbles in 3 groups of 4.') } },
          { id: 'link-div', front: q('Một phần mấy của một nhóm nối với phép tính nào?', 'Which operation connects to one part of a group?'),
            back: q('Phép chia. 1/4 của 8 = 8 : 4.', 'Division. 1/4 of 8 = 8 ÷ 4.') },
          { id: 'whole', front: q('Nửa cái bánh to và nửa cái bánh bé có bằng nhau không?', 'Are half of a big cake and half of a small cake equal?'),
            back: q('Không. Bánh to và bánh bé thì nửa bánh cũng khác nhau. Muốn so, hai bánh phải to bằng nhau.', 'No. Half of a big cake and half of a small cake are different. To compare, the cakes must be the same size.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
