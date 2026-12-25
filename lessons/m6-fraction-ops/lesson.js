/* Lesson: m6-fraction-ops — Phép tính với phân số và hai bài toán về phân số (Toán 6 KNTT · Chương VI Bài 25–27). */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, esc = KL.svg.esc;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', BROWN = '#92400e', SOFTB = '#93c5fd', SOFTG = '#86efac', PAPER = '#ffffff', LINE = '#64748b';

  /* ---------- drawing kit: every bar, slice and egg is counted or measured again in the test ---------- */
  function tx(x, y, s, fill, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 24) + '" font-weight="700" fill="' + (fill || INK) + '">' + esc(s) + '</text>';
  }
  function fw(f, size) { return Math.max(f[0].length, f[1].length) * size * 0.62 + 8; }
  /** A fraction written on two lines, centred at cx, its bar at y. */
  function fr(cx, y, n, d, fill, size) {
    size = size || 24;
    var w = fw([n, d], size) / 2;
    return tx(cx, y - Math.round(size * 0.27), n, fill, size) + '<line x1="' + +(cx - w).toFixed(1) + '" y1="' + y + '" x2="' + +(cx + w).toFixed(1) + '" y2="' + y + '" stroke="' + (fill || INK) + '" stroke-width="2.5"/>' + tx(cx, y + size, d, fill, size);
  }
  /** One line of a calculation centred at cx: ['1','2'] is a fraction, a string is anything else. */
  function eq(cx, y, parts, fill, size) {
    size = size || 24;
    var ws = parts.map(function (p) { return typeof p === 'string' ? p.length * size * 0.62 + 15 : fw(p, size) + 4; });
    var x = cx - ws.reduce(function (a, b) { return a + b; }, 0) / 2;
    return parts.map(function (p, i) {
      var c = +(x + ws[i] / 2).toFixed(1); x += ws[i];
      return typeof p === 'string' ? tx(c, y + Math.round(size * 0.36), p, fill, size) : fr(c, y, p[0], p[1], fill, size);
    }).join('');
  }
  function cell(x, y, w, h, fill, cls) { return '<rect class="' + cls + '" x="' + +x.toFixed(2) + '" y="' + y + '" width="' + +w.toFixed(2) + '" height="' + h + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"/>'; }
  /** n equal cells from x to x + w; fills[i] = [colour, class] */
  function bar(x, y, w, h, fills) { return fills.map(function (f, i) { return cell(x + i * w / fills.length, y, w / fills.length, h, f[0], f[1]); }).join(''); }
  function rep(k, v) { var a = []; while (k-- > 0) a.push(v); return a; }
  var A = [SOFTB, 'a'], G = [SOFTG, 'b'], O = [PAPER, 'o'];
  /** A bracket |———| above or below a length. */
  function span(x1, x2, y, fill) { return '<path class="span" d="M' + x1 + ',' + (y - 6) + ' V' + (y + 6) + ' M' + x1 + ',' + y + ' H' + x2 + ' M' + x2 + ',' + (y - 6) + ' V' + (y + 6) + '" fill="none" stroke="' + (fill || LINE) + '" stroke-width="2.5"/>'; }

  /* ---------- opening: the same round cake drawn twice, cut in 3 and cut in 2 ---------- */
  function cake(cx, cy, r, n) {
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fde68a" stroke="' + BROWN + '" stroke-width="3"/>';
    for (var i = 0; i < n; i++) {
      var p = KL.svg.onCircle(cx, cy, r, i * 360 / n), q = KL.svg.onCircle(cx, cy, r, (i + 1) * 360 / n);
      if (!i) s += '<path class="eaten" d="M' + cx + ',' + cy + ' L' + p.x + ',' + p.y + ' A' + r + ',' + r + ' 0 0 1 ' + q.x + ',' + q.y + ' Z" fill="#fb923c" stroke="' + BROWN + '" stroke-width="3"/>';
      s += '<line class="cut" x1="' + cx + '" y1="' + cy + '" x2="' + p.x + '" y2="' + p.y + '" stroke="' + BROWN + '" stroke-width="3"/>';
    }
    return s;
  }
  var picHook = card(cake(110, 82, 64, 3) + cake(290, 82, 64, 2) +
    T(86, 186, 'Sáng', 'Morning', { size: 23, weight: 700, fill: INK }) + fr(152, 186, '1', '3', '#c2410c') +
    T(262, 186, 'Chiều', 'Afternoon', { size: 23, weight: 700, fill: INK }) + fr(338, 186, '1', '2', '#c2410c') +
    T(200, 248, 'Một chiếc bánh, vẽ hai lần', 'One cake, drawn twice', { size: 23, weight: 700, fill: LINE }), 284);

  /* ---------- the chain ---------- */
  var picAdd = card(
    fr(28, 40, '1', '2', BLUE) + bar(60, 20, 320, 40, [A, O]) +
    fr(28, 104, '1', '4', GREEN) + bar(60, 84, 320, 40, [G, O, O, O]) +
    arrow(220, 134, 220, 162, LINE, 4) + bar(60, 172, 320, 40, [A, A, G, O]) +
    eq(200, 252, [['1', '2'], '+', ['1', '4'], '=', ['2', '4'], '+', ['1', '4'], '=', ['3', '4']]), 292);

  var ticks = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(function (k) { return '<line class="tick" x1="' + (200 + 38 * k) + '" y1="92" x2="' + (200 + 38 * k) + '" y2="108" stroke="' + INK + '" stroke-width="2"/>'; }).join('');
  var picOpposite = card('<line x1="24" y1="100" x2="376" y2="100" stroke="' + INK + '" stroke-width="2.5"/>' + ticks +
    '<circle class="pt" cx="86" cy="100" r="7" fill="' + BLUE + '"/><circle class="pt" cx="314" cy="100" r="7" fill="' + GREEN + '"/>' +
    eq(86, 48, ['−', ['3', '8']], BLUE) + tx(200, 80, '0') + fr(314, 48, '3', '8', GREEN) +
    eq(200, 160, [['3', '8'], '+ (−', ['3', '8'], ') = 0']) + eq(200, 234, [['5', '8'], '−', ['3', '8'], '=', ['5', '8'], '+ (−', ['3', '8'], ')']), 274);

  var gridCells = '';
  for (var r = 0; r < 3; r++) for (var c = 0; c < 7; c++) gridCells += cell(108 + c * 39, 80 + r * 36, 39, 36, c < 4 ? (r < 2 ? SOFTG : '#dbeafe') : PAPER, c < 4 ? (r < 2 ? 'both' : 'a') : 'o');
  var picTimes = card(fr(186, 36, '4', '7', BLUE) + span(108, 264, 70, BLUE) + gridCells +
    fr(50, 116, '2', '3', GREEN) + '<path class="span" d="M88,80 H100 M94,80 V152 M88,152 H100" fill="none" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    eq(200, 228, [['2', '3'], '·', ['4', '7'], '=', ['2 · 4', '3 · 7'], '=', ['8', '21']]), 268);

  function tile(x, n, d, fill) { return '<rect x="' + x + '" y="20" width="84" height="84" rx="12" fill="#fff" stroke="' + fill + '" stroke-width="3"/>' + fr(x + 42, 62, n, d, fill); }
  var picReciprocal = card(tile(70, '2', '7', BLUE) + tile(246, '7', '2', GREEN) + arrow(168, 46, 232, 78, LINE, 3) + arrow(168, 78, 232, 46, LINE, 3) +
    eq(200, 156, [['2', '7'], '·', ['7', '2'], '=', ['14', '14'], '= 1']), 196);

  function strip(x) { return bar(x, 56, 162, 66, [['#fde68a', 'third'], ['#fde68a', 'third'], ['#fde68a', 'third']]) + [0, 1, 2].map(function (i) { return fr(x + 27 + 54 * i, 88, '1', '3', BROWN, 23); }).join(''); }
  var picDivide = card(T(103, 26, '1 băng giấy', '1 strip', { size: 23, weight: 700, fill: INK }) + T(297, 26, '1 băng giấy', '1 strip', { size: 23, weight: 700, fill: INK }) +
    strip(22) + strip(216) + eq(200, 168, ['2 :', ['1', '3'], '= 2 · 3 = 6']), 208);

  var picGroup = card(eq(200, 44, [['3', '10'], '+', ['1', '4'], '+', ['7', '10']]) + arrow(200, 86, 200, 114, LINE, 4) +
    bar(40, 128, 320, 40, rep(3, A).concat(rep(7, G))) +
    eq(200, 210, [['3', '10'], '+', ['7', '10'], '+', ['1', '4'], '= 1 +', ['1', '4']]), 250);

  function egg(x, y, on, cls) { return '<ellipse class="' + cls + '" cx="' + +x.toFixed(1) + '" cy="' + y + '" rx="8" ry="10" fill="' + (on ? '#fdba74' : '#fff') + '" stroke="' + (on ? '#9a3412' : LINE) + '" stroke-width="2"' + (cls === 'gone' ? ' stroke-dasharray="4 3"' : '') + '/>'; }
  var boxes = '', i, k;
  for (i = 0; i < 5; i++) {
    boxes += '<rect class="' + (i < 2 ? 'hot' : 'box') + '" x="' + (20 + 74 * i) + '" y="70" width="64" height="94" rx="8" fill="' + (i < 2 ? '#dbeafe' : '#f1f5f9') + '" stroke="' + (i < 2 ? BLUE : LINE) + '" stroke-width="2.5"/>';
    for (k = 0; k < 6; k++) boxes += egg(40 + 74 * i + 24 * (k % 2), 90 + 27 * Math.floor(k / 2), i < 2, 'egg');
  }
  var picPart = card(T(200, 26, '30 quả trứng', '30 eggs', { size: 23, weight: 700, fill: INK }) + span(20, 380, 60) + boxes + span(20, 158, 178, BLUE) +
    eq(200, 224, ['30 ·', ['2', '5'], '= 12'], BLUE), 264);
  var trays = '';
  for (i = 0; i < 3; i++) {
    trays += '<rect class="' + (i < 2 ? 'hot' : 'box') + '" x="' + (17 + 124 * i) + '" y="66" width="118" height="48" rx="8" fill="' + (i < 2 ? '#dbeafe' : '#fff') + '" stroke="' + (i < 2 ? BLUE : LINE) + '" stroke-width="2.5"/>';
    for (k = 0; k < 5; k++) trays += egg(32 + 124 * i + 22 * k, 90, i < 2, i < 2 ? 'egg' : 'gone');
  }
  var picWhole = card(T(138, 26, '10 quả trứng', '10 eggs', { size: 23, weight: 700, fill: BLUE }) + span(17, 259, 56, BLUE) + trays + tx(200, 158, '?', '#9a3412', 28) + span(17, 383, 128) +
    eq(200, 204, ['10 :', ['2', '3'], '= 10 ·', ['3', '2'], '= 15'], '#9a3412'), 244);

  /* ---------- question p6: 200 tickets, 100% cut in four equal parts ---------- */
  var picTickets = card(tx(200, 34, '200', INK, 26) + span(24, 376, 50) + bar(24, 64, 352, 60, rep(3, ['#dbeafe', 'sold']).concat([[PAPER, 'left']])) +
    [0, 1, 2, 3].map(function (i) { return tx(68 + 88 * i, 102, '25%', INK, 24); }).join('') +
    T(156, 164, 'đã bán 75%', 'sold: 75%', { size: 23, weight: 700, fill: BLUE }) + span(24, 288, 138, BLUE), 198);

  /* ---------- summary: which end of the bar is known ---------- */
  var picSummary = card(
    tx(200, 32, '✓', GREEN, 26) + span(40, 360, 46, GREEN) + bar(40, 56, 320, 36, [A, A, O, O, O]) + span(40, 168, 106, '#c2410c') + tx(104, 138, '?', '#c2410c', 26) +
    T(200, 172, 'Biết cả, tìm phần: nhân', 'Whole known, find a part: multiply', { size: 23, weight: 700, fill: INK }) +
    tx(200, 238, '?', '#c2410c', 26) + span(40, 360, 252, '#c2410c') + bar(40, 262, 320, 36, [A, A, O, O, O]) + span(40, 168, 312, GREEN) + tx(104, 344, '✓', GREEN, 26) +
    T(200, 380, 'Biết phần, tìm cả: chia', 'Part known, find the whole: divide', { size: 23, weight: 700, fill: INK }), 416);

  root.KL.registerLesson({
    id: 'm6-fraction-ops',
    version: 2,
    minutes: 35,
    summary: {
      vi: 'Cộng hai phần bánh to nhỏ khác nhau thế nào cho đúng? Khi nào bài toán phân số dùng phép nhân, khi nào dùng phép chia?',
      en: 'How do you add two slices of different sizes? When does a fraction problem need multiplication, and when division?'
    },
    terms: [
      { vi: 'số đối của phân số', en: 'opposite of a fraction' },
      { vi: 'phân số nghịch đảo', en: 'reciprocal fraction' },
      { vi: 'quy đồng mẫu số', en: 'common denominator' },
      { vi: 'giá trị phân số của một số', en: 'fractional part of a number' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Hai bài toán về phân số', en: 'Two kinds of fraction problems' }, url: 'https://www.youtube.com/watch?v=MrRmD_iAf9M' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Cộng, trừ phân số', en: 'Adding and subtracting fractions' }, url: 'https://www.youtube.com/watch?v=aCQll-ofz1o' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Nhân, chia phân số', en: 'Multiplying and dividing fractions' }, url: 'https://www.youtube.com/watch?v=3VBcRJoYekk' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Adding and dividing fractions visual model', en: 'Adding and dividing fractions visual model' },
        url: 'https://www.youtube.com/results?search_query=adding+and+dividing+fractions+visual+bar+model'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Fraction of a number and finding the whole', en: 'Fraction of a number and finding the whole' },
        url: 'https://www.youtube.com/results?search_query=finding+whole+from+fraction+bar+model+math'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Bình ăn 1/3 chiếc bánh vào buổi sáng, rồi ăn 1/2 chiếc bánh đó vào buổi chiều. Bạn Nam cộng tử với tử, mẫu với mẫu và bảo: "Tất cả là 2/5 chiếc bánh."',
          en: 'Binh ate 1/3 of a cake in the morning and 1/2 of that cake in the afternoon. Nam added the numerators and the denominators and said, "That is 2/5 of the cake."'
        },
        prompt: { vi: 'Theo con, Bình đã ăn tất cả bao nhiêu phần chiếc bánh?', en: 'What do you think: how much of the cake did Binh eat in all?' },
        figure: { svg: picHook, alt: { vi: 'Một chiếc bánh tròn vẽ hai lần: lần đầu cắt 3 phần, tô 1 phần; lần sau cắt 2 phần, tô 1 phần', en: 'One round cake drawn twice: first cut in 3 with 1 part coloured, then cut in 2 with 1 part coloured' } },
        options: [
          { text: { vi: '2/5 chiếc bánh', en: '2/5 of the cake' } },
          { text: { vi: '5/6 chiếc bánh', en: '5/6 of the cake' } },
          { text: { vi: '1/5 chiếc bánh', en: '1/5 of the cake' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Bình đã ăn 5/6 chiếc bánh. Riêng buổi chiều đã là một nửa, nhiều hơn 2/5 rồi. Cắt bánh thành 6 phần bằng nhau thì buổi sáng là 2 phần, buổi chiều là 3 phần.',
          en: 'Binh ate 5/6 of the cake. The afternoon alone was one half, already more than 2/5. Cut the cake into 6 equal parts: the morning is 2 parts and the afternoon is 3 parts.'
        }
      },

      explore: {
        intro: { vi: 'Con đoán trước, hình hiện kết quả sau. Đoán sai thì con làm đúng một bài khác rồi mới quay lại bài đó.', en: 'Guess first; the picture shows the result afterwards. After a wrong guess, get another one right before coming back.' },
        widget: 'm6-fraction-ops/fraction-bar',
        tasks: [
          { id: 'same-denom', text: { vi: 'Thẻ 1: đoán đúng ngay lần đầu tổng của 2 cặp phân số cùng mẫu.', en: 'Tab 1: guess the sum of 2 pairs with the same denominator, right the first time.' }, auto: true },
          { id: 'diff-denom', text: { vi: 'Thẻ 2: đoán đúng ngay lần đầu tổng của 2 cặp phân số khác mẫu.', en: 'Tab 2: guess the sum of 2 pairs with different denominators, right the first time.' }, auto: true },
          { id: 'two-probs', text: { vi: 'Thẻ 3: chọn đúng hình ngay lần đầu cho 1 bài tìm một phần và 1 bài tìm cả số.', en: 'Tab 3: choose the right drawing the first time for 1 "find a part" problem and 1 "find the whole" problem.' }, auto: true }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: { vi: 'Phần to nhỏ khác nhau thì chưa cộng được. Con quy đồng mẫu, tức là cắt thành các phần bằng nhau, rồi cộng tử.', en: 'Parts of different sizes cannot be added yet. Cut them into equal parts, which means use a common denominator, then add the numerators.' }, svg: picAdd,
                alt: { vi: 'Thanh 1/2 được cắt lại thành 2/4 rồi ghép với 1/4 được 3/4', en: 'The 1/2 bar is cut again into 2/4 and joined to 1/4 to make 3/4' } },
              { text: { vi: 'Hai số đối nhau chỉ khác dấu và có tổng bằng 0. Trừ một phân số là cộng với số đối của nó.', en: 'Two opposite numbers differ only in sign, and their sum is 0. To subtract a fraction, add its opposite.' }, svg: picOpposite,
                alt: { vi: 'Trên trục số, −3/8 và 3/8 cách đều số 0; 5/8 − 3/8 viết thành 5/8 + (−3/8)', en: 'On a number line, −3/8 and 3/8 are equally far from 0; 5/8 − 3/8 is rewritten as 5/8 + (−3/8)' } },
              { text: { vi: 'Nhân hai phân số: tử nhân tử, mẫu nhân mẫu. Trong hình, 2/3 của 4/7 tấm bìa là 8 ô trong 21 ô.', en: 'To multiply fractions, multiply the numerators and multiply the denominators. In the picture, 2/3 of 4/7 of the card is 8 of 21 squares.' }, svg: picTimes,
                alt: { vi: 'Tấm bìa 3 hàng 7 cột, 2 hàng của 4 cột được tô đậm: 8 ô trong 21 ô', en: 'A card with 3 rows and 7 columns; 2 rows of 4 columns are shaded: 8 of 21 squares' } }
            ]
          },
          {
            type: 'chain',
            items: [
              { text: { vi: 'Hai phân số có tích bằng 1 thì gọi là nghịch đảo của nhau. Đổi chỗ tử và mẫu của 2/7 thì được 7/2.', en: 'Two fractions whose product is 1 are reciprocals of each other. Swap the numerator and denominator of 2/7 to get 7/2.' }, svg: picReciprocal,
                alt: { vi: 'Hai thẻ 2/7 và 7/2 có tử và mẫu đổi chỗ cho nhau; tích của chúng là 14/14 = 1', en: 'Cards 2/7 and 7/2 with numerator and denominator swapped; their product is 14/14 = 1' } },
              { text: { vi: 'Hai băng giấy có 6 đoạn dài 1/3 băng, tức là 2 · 3. Chia cho một phân số là nhân với nghịch đảo.', en: 'Two strips hold 6 pieces of 1/3, so 2 : 1/3 = 2 · 3. Dividing by a fraction means multiplying by its reciprocal.' }, svg: picDivide,
                alt: { vi: 'Hai băng giấy, mỗi băng cắt thành 3 đoạn 1/3, có tất cả 6 đoạn', en: 'Two paper strips, each cut into 3 pieces of 1/3, make 6 pieces' } },
              { text: { vi: 'Phân số cũng đổi chỗ, ghép nhóm, đặt thừa số chung được như số nguyên. Nhờ thế con tính nhanh hơn.', en: 'Fractions can be reordered, grouped and have a common factor taken out, just like integers. That makes the work faster.' }, svg: picGroup,
                alt: { vi: 'Đổi chỗ để ghép 3/10 với 7/10 thành cả thanh, còn lại 1/4', en: 'Reordering puts 3/10 with 7/10 to fill the whole bar, leaving 1/4' } }
            ]
          },
          {
            type: 'chain',
            items: [
              { text: { vi: 'Biết cả số, muốn tìm một phần của nó thì nhân. Có 30 quả trứng, 2/5 số trứng là 12 quả.', en: 'When you know the whole and want a part of it, multiply. Of 30 eggs, 2/5 is 12 eggs.' }, svg: picPart,
                alt: { vi: 'Năm hộp, mỗi hộp 6 quả trứng; 2 hộp được tô là 12 quả', en: 'Five boxes of 6 eggs; the 2 coloured boxes hold 12 eggs' } },
              { text: { vi: 'Ngược lại, biết một phần, muốn tìm cả số thì chia. 10 quả là 2/3 số trứng, vậy có tất cả 15 quả.', en: 'The other way round: when you know a part and want the whole, divide. If 10 eggs are 2/3 of the eggs, there are 15.' }, svg: picWhole,
                alt: { vi: 'Ba khay, hai khay đầu có 10 quả trứng, khay thứ ba vẽ nét đứt', en: 'Three trays; the first two hold 10 eggs and the third is drawn with dashed lines' } }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: { vi: 'Dấu của tích và thương giống như với số nguyên: hai số cùng dấu cho kết quả dương, hai số khác dấu cho kết quả âm.', en: 'Signs of products and quotients work as with integers: the same signs give a positive result, different signs give a negative result.' }
          },
          {
            type: 'check',
            question: {
              id: 'm6fo-c1', type: 'mcq', kind: 'explain',
              prompt: { vi: 'Phân số nghịch đảo của −3/5 là phân số nào?', en: 'What is the reciprocal of −3/5?' },
              explain: { vi: 'Tích phải bằng 1, là số dương, nên hai phân số nghịch đảo luôn cùng dấu: (−3/5) · (−5/3) = 15/15 = 1.', en: 'The product must be 1, a positive number, so reciprocals always have the same sign: (−3/5) · (−5/3) = 15/15 = 1.' },
              options: [
                { text: { vi: '3/5', en: '3/5' }, feedback: { vi: 'Đây là số đối: cộng lại mới bằng 0. Con thử nhân hai số xem có ra 1 không.', en: 'This is the opposite: the sum is 0. Multiply the two numbers and see whether you get 1.' } },
                { text: { vi: '−5/3', en: '−5/3' }, correct: true, feedback: { vi: 'Đúng rồi! Nhân lại với −3/5 thì được 1.', en: 'Right! Multiplied by −3/5 it gives 1.' } },
                { text: { vi: '5/3', en: '5/3' }, feedback: { vi: 'Con nhân thử với −3/5: tích ra số âm hay số dương?', en: 'Multiply it by −3/5: is the product negative or positive?' } }
              ]
            }
          }
        ]
      },

      summary: {
        figure: { svg: picSummary, alt: { vi: 'Hai thanh 5 phần: thanh trên biết cả, hỏi phần; thanh dưới biết phần, hỏi cả', en: 'Two bars of 5 parts: above, the whole is known and a part is asked; below, a part is known and the whole is asked' } },
        keyPoints: [
          { text: { vi: 'Khác mẫu thì quy đồng trước, rồi mới cộng hoặc trừ các tử.', en: 'With different denominators, find a common one first, then add or subtract numerators.' }, svg: picAdd, alt: { vi: 'Quy đồng 1/2 thành 2/4 rồi cộng với 1/4', en: '1/2 becomes 2/4 and is then added to 1/4' } },
          { text: { vi: 'Số đối: tổng bằng 0. Phân số nghịch đảo: tích bằng 1.', en: 'Opposites have sum 0. Reciprocals have product 1.' }, svg: picReciprocal, alt: { vi: 'Hai phân số nghịch đảo 2/7 và 7/2', en: 'The reciprocals 2/7 and 7/2' } },
          { text: { vi: 'Chia cho một phân số là nhân với phân số nghịch đảo của nó.', en: 'Dividing by a fraction means multiplying by its reciprocal.' }, svg: picDivide, alt: { vi: 'Hai băng giấy cắt thành 6 đoạn 1/3', en: 'Two strips cut into 6 pieces of 1/3' } },
          { text: { vi: 'Biết cả số, tìm phần: nhân. Biết phần, tìm cả số: chia.', en: 'Whole known, find a part: multiply. Part known, find the whole: divide.' }, svg: picWhole, alt: { vi: 'Biết 2 khay có 10 quả, tìm số trứng của cả 3 khay', en: '2 trays hold 10 eggs; find the eggs in all 3 trays' } }
        ],
        links: [
          { lesson: 'm6-fractions', note: { vi: 'Rút gọn và quy đồng mẫu ở bài Phân số là bước đầu của mọi phép cộng, trừ hôm nay.', en: 'Simplifying and common denominators from the Fractions lesson are the first step of every sum today.' } },
          { lesson: 'm6-percent', note: { vi: 'Phần trăm là phân số có mẫu 100, nên hai bài toán hôm nay sẽ gặp lại ở đó.', en: 'A percentage is a fraction with denominator 100, so today\'s two problems come back there.' } }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6fo-p1', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Tính (−5/6) + 7/9 rồi viết kết quả dưới dạng phân số tối giản.', en: 'Compute (−5/6) + 7/9 and write the result in simplest form.' },
            explain: { vi: 'Mẫu chung là 18: (−15/18) + 14/18 = (−15 + 14)/18 = −1/18.', en: 'The common denominator is 18: (−15/18) + 14/18 = (−15 + 14)/18 = −1/18.' },
            options: [
              { text: { vi: '−1/18', en: '−1/18' }, correct: true, feedback: { vi: 'Đúng rồi! Phần âm nhiều hơn phần dương đúng một phần mười tám.', en: 'Right! The negative part is larger by exactly one eighteenth.' } },
              { text: { vi: '2/15', en: '2/15' }, feedback: { vi: 'Con đã cộng tử với tử, mẫu với mẫu. Phần sáu và phần chín to nhỏ khác nhau, con quy đồng trước nhé.', en: 'You added numerators and denominators. Sixths and ninths have different sizes, so find a common denominator first.' } },
              { text: { vi: '1/18', en: '1/18' }, feedback: { vi: 'Con quy đồng đúng rồi. Giờ con so xem phần âm hay phần dương nhiều hơn.', en: 'Your common denominator is right. Now compare: is the negative or the positive part larger?' } }
            ]
          },
          {
            id: 'm6fo-p2', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam viết: (−4/5) : (2/3) = (−4 · 2)/(5 · 3) = −8/15. Con sửa lại cho Nam. Kết quả đúng là số nào?', en: 'Nam wrote: (−4/5) : (2/3) = (−4 · 2)/(5 · 3) = −8/15. Correct his work. What is the right result?' },
            explain: { vi: 'Nam đã nhân với 2/3 thay vì chia. Đúng là (−4/5) · (3/2) = −12/10 = −6/5. Thử lại: (−6/5) · (2/3) = −12/15 = −4/5.', en: 'Nam multiplied by 2/3 instead of dividing. It should be (−4/5) · (3/2) = −12/10 = −6/5. Check: (−6/5) · (2/3) = −12/15 = −4/5.' },
            options: [
              { text: { vi: '8/15', en: '8/15' }, feedback: { vi: 'Con mới sửa dấu. Số âm chia số dương vẫn ra số âm; lỗi nằm ở phép tính.', en: 'You only changed the sign. Negative divided by positive is still negative; the mistake is in the operation.' } },
              { text: { vi: '−6/5', en: '−6/5' }, correct: true, feedback: { vi: 'Đúng rồi! Con nhân lại với 2/3 sẽ ra −4/5.', en: 'Right! Multiply it by 2/3 and you get −4/5 back.' } },
              { text: { vi: '−5/6', en: '−5/6' }, feedback: { vi: 'Con đã đảo phân số thứ nhất. Con xem lại: số nào là số chia?', en: 'You flipped the first fraction. Look again: which number is the divisor?' } }
            ]
          },
          {
            id: 'm6fo-p3', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Chị Mai đã tưới 24 chậu hoa, bằng 3/5 số chậu trong vườn. Vườn có bao nhiêu chậu hoa?', en: 'Mai has watered 24 flower pots, which is 3/5 of the pots in the garden. How many pots are there?' },
            explain: { vi: '24 chậu là 3 phần bằng nhau, nên 1 phần là 8 chậu, 5 phần là 40 chậu. Viết gọn: 24 : (3/5) = 24 · (5/3) = 40.', en: '24 pots make 3 equal parts, so 1 part is 8 pots and 5 parts are 40. In short: 24 : (3/5) = 24 · (5/3) = 40.' },
            options: [
              { text: { vi: '120 chậu hoa', en: '120 pots' }, feedback: { vi: 'Con đã coi 24 chậu là một phần. Con đọc lại xem 24 chậu ứng với mấy phần.', en: 'You took 24 pots as one part. Read again: how many parts are the 24 pots?' } },
              { text: { vi: '40 chậu hoa', en: '40 pots' }, correct: true, feedback: { vi: 'Đúng rồi! 3/5 của số này đúng bằng 24.', en: 'Right! 3/5 of this number is exactly 24.' } },
              { text: { vi: '72 chậu hoa', en: '72 pots' }, feedback: { vi: 'Con đã nhân 24 với 3. Số chậu đã tưới vốn là 3 phần rồi.', en: 'You multiplied 24 by 3. The watered pots already make 3 parts.' } }
            ]
          },
          {
            id: 'm6fo-p4', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Hà đang chia một số dương cho 1. Nếu Hà đổi số chia thành 1/4 thì thương thay đổi thế nào?', en: 'Ha is dividing a positive number by 1. If she changes the divisor to 1/4, what happens to the quotient?' },
            explain: { vi: 'Mỗi đơn vị có 4 phần tư, nên số phần đếm được gấp 4 lần. Ví dụ 5 : 1 = 5, còn 5 : (1/4) = 5 · 4 = 20.', en: 'Each whole has 4 quarters, so there are 4 times as many parts. For example 5 : 1 = 5, but 5 : (1/4) = 5 · 4 = 20.' },
            options: [
              { text: { vi: 'Thương gấp lên 4 lần', en: 'It is multiplied by 4' }, correct: true, feedback: { vi: 'Đúng rồi! Số chia nhỏ đi thì đếm được nhiều phần hơn.', en: 'Right! With a smaller divisor you count more parts.' } },
              { text: { vi: 'Thương giảm đi 4 lần', en: 'It is divided by 4' }, feedback: { vi: 'Con thử với 1 băng giấy: cắt thành các đoạn 1/4 thì được mấy đoạn?', en: 'Try 1 paper strip: how many pieces of 1/4 can you cut?' } },
              { text: { vi: 'Thương tăng thêm 4 đơn vị', en: 'It goes up by 4' }, feedback: { vi: 'Con thử với 1 băng giấy rồi với 2 băng giấy, xem phần tăng thêm có luôn như nhau không.', en: 'Try 1 paper strip, then 2 strips, and see whether the increase is always the same.' } }
            ]
          },
          {
            id: 'm6fo-p5', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Tính hợp lí (3/7) · (5/11) + (3/7) · (6/11) rồi chọn kết quả là phân số tối giản.', en: 'Compute (3/7) · (5/11) + (3/7) · (6/11) in a smart way and choose the result in simplest form.' },
            explain: { vi: 'Đặt thừa số chung 3/7 ra ngoài: (3/7) · (5/11 + 6/11) = (3/7) · (11/11) = (3/7) · 1 = 3/7.', en: 'Take out the common factor 3/7: (3/7) · (5/11 + 6/11) = (3/7) · (11/11) = (3/7) · 1 = 3/7.' },
            options: [
              { text: { vi: '3/7', en: '3/7' }, correct: true, feedback: { vi: 'Đúng rồi! Trong ngoặc cộng lại tròn 1.', en: 'Right! The sum inside the brackets is exactly 1.' } },
              { text: { vi: '6/7', en: '6/7' }, feedback: { vi: 'Con đã cộng thừa số chung hai lần. Khi đặt ra ngoài ngoặc, nó chỉ viết một lần.', en: 'You added the common factor twice. Outside the brackets it is written only once.' } },
              { text: { vi: '33/77', en: '33/77' }, feedback: { vi: 'Đúng giá trị, nhưng chưa tối giản: cả tử và mẫu còn chia hết cho 11.', en: 'The value is right, but it is not in simplest form: 11 still divides both the numerator and the denominator.' } }
            ]
          },
          {
            id: 'm6fo-p6', type: 'mcq', kind: 'connect',
            figure: { svg: picTickets, alt: { vi: 'Thanh 200 vé chia 4 phần bằng nhau, mỗi phần 25%; 3 phần được tô', en: 'A bar of 200 tickets in 4 equal parts of 25%; 3 parts are coloured' } },
            prompt: { vi: 'Kí hiệu 75% nghĩa là 75/100. Hội chợ của trường in 200 vé, đã bán 75% số vé. Đã bán bao nhiêu vé?', en: 'The sign 75% means 75/100. A school fair printed 200 tickets and sold 75% of them. How many tickets were sold?' },
            explain: { vi: 'Rút gọn 75/100 = 3/4. Biết cả số vé, tìm một phần thì nhân: 200 · (3/4) = 150 vé.', en: 'Simplify 75/100 = 3/4. The whole is known and we want a part, so multiply: 200 · (3/4) = 150 tickets.' },
            options: [
              { text: { vi: '150 vé', en: '150 tickets' }, correct: true, feedback: { vi: 'Đúng rồi! Mỗi ô 25% là 50 vé, đã bán 3 ô.', en: 'Right! Each 25% part is 50 tickets, and 3 parts were sold.' } },
              { text: { vi: '125 vé', en: '125 tickets' }, feedback: { vi: 'Con đã lấy 200 trừ 75. Ở đây 75% là 75 phần trong 100 phần, không phải 75 vé.', en: 'You took 75 away from 200. Here 75% means 75 parts out of 100, not 75 tickets.' } },
              { text: { vi: '50 vé', en: '50 tickets' }, feedback: { vi: 'Đó mới là một ô trong hình. Con đếm xem đã bán mấy ô.', en: 'That is only one part of the picture. Count how many parts were sold.' } }
            ]
          }
        ]
      },

      apply: {
        intro: { vi: 'Đọc truyện, tiết kiệm tiền, làm bánh: con tự xem số đã biết là cả hay chỉ là một phần.', en: 'Reading, saving, baking: decide for yourself whether the number you know is the whole or only a part.' },
        questions: [
          {
            id: 'm6fo-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Cuốn truyện dày 135 trang. Ngày đầu Minh đọc 2/9 cả cuốn, ngày sau đọc 1/3 cả cuốn. Còn bao nhiêu trang chưa đọc?', en: 'A storybook has 135 pages. Minh read 2/9 of the whole book on the first day and 1/3 of the whole book on the next. How many pages are left?' },
            explain: { vi: 'Đã đọc 2/9 + 1/3 = 2/9 + 3/9 = 5/9 cuốn. Còn lại 1 − 5/9 = 4/9 cuốn, tức là 135 · (4/9) = 60 trang.', en: 'He read 2/9 + 1/3 = 2/9 + 3/9 = 5/9 of the book. What is left is 1 − 5/9 = 4/9 of it, so 135 · (4/9) = 60 pages.' },
            options: [
              { text: { vi: '60 trang', en: '60 pages' }, correct: true, feedback: { vi: 'Đúng rồi! Hai ngày Minh đọc 30 và 45 trang.', en: 'Right! Minh read 30 and 45 pages on the two days.' } },
              { text: { vi: '75 trang', en: '75 pages' }, feedback: { vi: 'Đó là số trang đã đọc. Con đọc lại câu hỏi nhé.', en: 'Those are the pages already read. Read the question again.' } },
              { text: { vi: '70 trang', en: '70 pages' }, feedback: { vi: 'Con đã lấy 1/3 của phần còn lại. Đề nói ngày sau đọc 1/3 của cả cuốn.', en: 'You took 1/3 of what was left. On the next day he read 1/3 of the whole book.' } }
            ]
          },
          {
            id: 'm6fo-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Lan mua ba lô hết 3/4 số tiền tiết kiệm thì còn lại 80 000 đồng (giả sử). Trước khi mua, Lan có bao nhiêu tiền?', en: 'Lan spent 3/4 of her savings on a backpack and had 80 000 VND left (assumed). How much did she have before buying it?' },
            explain: { vi: '80 000 đồng là phần còn lại: 1 − 3/4 = 1/4 số tiền. Cả số tiền là 80 000 : (1/4) = 80 000 · 4 = 320 000 đồng.', en: '80 000 VND is what was left: 1 − 3/4 = 1/4 of the money. All the money was 80 000 : (1/4) = 80 000 · 4 = 320 000 VND.' },
            options: [
              { text: { vi: '240 000 đồng', en: '240 000 VND' }, feedback: { vi: 'Đó là giá chiếc ba lô. Lan còn giữ lại 80 000 đồng nữa.', en: 'That is the price of the backpack. Lan also kept 80 000 VND.' } },
              { text: { vi: '320 000 đồng', en: '320 000 VND' }, correct: true, feedback: { vi: 'Đúng rồi! Tiền còn lại chỉ là 1/4 số tiền ban đầu.', en: 'Right! What was left is only 1/4 of the money.' } },
              { text: { vi: '140 000 đồng', en: '140 000 VND' }, feedback: { vi: 'Con đã lấy 3/4 của 80 000 rồi cộng thêm. Phân số 3/4 là của số tiền ban đầu, không phải của tiền còn lại.', en: 'You took 3/4 of 80 000 and added it. The 3/4 belongs to the money at the start, not to what was left.' } }
            ]
          },
          {
            id: 'm6fo-a3', type: 'open', kind: 'real-world',
            prompt: { vi: 'Công thức làm 8 chiếc bánh cần 2/3 cốc đường. Con chỉ làm 6 chiếc thì cần bao nhiêu cốc đường? Con viết các bước và giải thích.', en: 'A recipe for 8 cakes needs 2/3 of a cup of sugar. How much sugar do you need for only 6 cakes? Write your steps and explain them.' },
            explain: { vi: 'Một chiếc bánh cần (2/3) : 8 = 1/12 cốc đường. Sáu chiếc cần (1/12) · 6 = 6/12 = 1/2 cốc.', en: 'One cake needs (2/3) : 8 = 1/12 of a cup. Six cakes need (1/12) · 6 = 6/12 = 1/2 of a cup.' },
            model: { vi: 'Đường cho 1 chiếc bánh: (2/3) : 8 = (2/3) · (1/8) = 1/12 (cốc). Đường cho 6 chiếc: (1/12) · 6 = 6/12 = 1/2 (cốc). Con làm ít bánh hơn nên 1/2 cốc bé hơn 2/3 cốc là hợp lí.', en: 'Sugar for 1 cake: (2/3) : 8 = (2/3) · (1/8) = 1/12 (cup). Sugar for 6 cakes: (1/12) · 6 = 6/12 = 1/2 (cup). With fewer cakes, it makes sense that 1/2 of a cup is less than 2/3 of a cup.' },
            points: [
              { vi: 'Tìm được lượng đường cho 1 chiếc bánh, hoặc 6 chiếc bằng mấy phần của 8 chiếc.', en: 'Finds the sugar for 1 cake, or what part of 8 cakes 6 cakes are.' },
              { vi: 'Nhân để có lượng đường cho 6 chiếc và rút gọn kết quả.', en: 'Multiplies to get the sugar for 6 cakes and simplifies the result.' },
              { vi: 'Nói được vì sao kết quả phải bé hơn 2/3 cốc.', en: 'Says why the result must be less than 2/3 of a cup.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          { id: 'm6fo-r1', front: { vi: 'Cộng hai phân số khác mẫu thế nào?', en: 'How do you add two fractions with different denominators?' }, back: { vi: 'Quy đồng về cùng một mẫu dương, rồi cộng các tử và giữ nguyên mẫu chung.', en: 'Rewrite them with one common positive denominator, then add the numerators and keep that denominator.' } },
          { id: 'm6fo-r2', front: { vi: 'Số đối của phân số a/b là gì? Dùng nó khi nào?', en: 'What is the opposite of a/b? When is it used?' }, back: { vi: 'Là −a/b, vì a/b + (−a/b) = 0. Trừ một phân số là cộng với số đối của nó.', en: 'It is −a/b, because a/b + (−a/b) = 0. To subtract a fraction, add its opposite.' } },
          { id: 'm6fo-r3', front: { vi: 'Phân số nghịch đảo của c/d là gì (c và d khác 0)?', en: 'What is the reciprocal of c/d (c and d not 0)?' }, back: { vi: 'Là d/c, vì (c/d) · (d/c) = 1. Hai phân số nghịch đảo luôn cùng dấu.', en: 'It is d/c, because (c/d) · (d/c) = 1. Reciprocals always have the same sign.' } },
          { id: 'm6fo-r4', front: { vi: 'Chia hai phân số thế nào?', en: 'How do you divide two fractions?' }, back: { vi: 'Nhân số bị chia với phân số nghịch đảo của số chia: (a/b) : (c/d) = (a/b) · (d/c), với c/d khác 0.', en: 'Multiply the dividend by the reciprocal of the divisor: (a/b) : (c/d) = (a/b) · (d/c), with c/d not 0.' } },
          { id: 'm6fo-r5', front: { vi: 'Biết cả số là a. Tìm m/n của a thế nào?', en: 'The whole is a. How do you find m/n of a?' }, back: { vi: 'Nhân: a · (m/n).', en: 'Multiply: a · (m/n).' } },
          { id: 'm6fo-r6', front: { vi: 'Biết m/n của một số là b. Tìm số đó thế nào?', en: 'm/n of a number is b. How do you find the number?' }, back: { vi: 'Chia: b : (m/n) = b · (n/m), với m/n khác 0.', en: 'Divide: b : (m/n) = b · (n/m), with m/n not 0.' } }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
