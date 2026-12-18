/* Phòng thử · Toán 7 · m7-probability · kỹ năng prob-value (Lô PT-4).
 * Bag A fixed (2 red, 1 blue -> P = 2/3). Bag B: red 1..4, blue 1..4 (16 combos).
 * Draws exact marbles in each bag plus equal-part fraction bars below; compares via cross-multiplication.
 * Question ids xp-pb-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 7 Kết nối tri thức (Xác suất của biến cố); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', RED = '#dc2626', BLUE = '#2563eb', BAG_BG = '#fffdf8', BAG_ST = '#94a3b8';

  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
  function fracStr(n, d) {
    var g = gcd(n, d);
    return (n / g) + '/' + (d / g);
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function drawBag(x, y, w, h, red, blue, tag) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + BAG_BG + '" stroke="' + BAG_ST + '" stroke-width="2.2"/>';
    var total = red + blue;
    var cols = 4;
    var stepX = 34, stepY = 34;
    var rows = Math.ceil(total / cols);
    var gridH = (rows - 1) * stepY;
    var startY = y + h / 2 - gridH / 2;
    for (var i = 0; i < total; i++) {
      var r = Math.floor(i / cols);
      var c = i % cols;
      var rowCount = Math.min(cols, total - r * cols);
      var rowW = (rowCount - 1) * stepX;
      var cx = x + w / 2 - rowW / 2 + c * stepX;
      var cy = startY + r * stepY;
      var isRed = i < red;
      s += '<circle data-bag-' + tag + '-' + (isRed ? 'red' : 'blue') + '="1" cx="' + fmt(cx) + '" cy="' + fmt(cy) +
        '" r="12" fill="' + (isRed ? RED : BLUE) + '" stroke="#ffffff" stroke-width="2"/>';
    }
    return s;
  }

  function drawFractionBar(x, y, w, h, red, blue, tag) {
    var total = red + blue;
    var partW = w / total;
    var s = '<g data-bar="' + tag + '">';
    for (var i = 0; i < total; i++) {
      var px = x + i * partW;
      s += '<rect x="' + fmt(px) + '" y="' + y + '" width="' + fmt(partW) + '" height="' + h +
        '" fill="' + (i < red ? RED : BLUE) + '" stroke="#ffffff" stroke-width="2"/>';
    }
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += '</g>';
    return s;
  }

  KL.labs.define({
    lesson: 'm7-probability',
    skill: 'prob-value',
    minutes: [1, 3, 2],
    use: B('So sánh xác suất rút được bi đỏ giữa túi A cố định (2 đỏ, 1 xanh) và túi B thay đổi số bi để thấy phải so sánh tỉ số chứ không chỉ đếm số bi đỏ.',
      'Compare the probability of drawing a red marble from fixed Bag A (2 red, 1 blue) and adjustable Bag B to see why ratios matter more than raw red counts.'),
    hero: {
      tag: B('So sánh hai túi bi', 'Comparing two marble bags'),
      question: B('Túi A có 2 bi đỏ, 1 bi xanh. Túi B có 3 bi đỏ, 3 bi xanh. Rút từ túi nào dễ được bi đỏ hơn?',
        'Bag A has 2 red, 1 blue. Bag B has 3 red, 3 blue. Which bag gives a better chance of drawing red?'),
      lead: B('Đổi số bi đỏ và bi xanh ở túi B rồi so hai thanh phân số ở dưới xem khi nào túi B vượt qua túi A.',
        'Change the red and blue marbles in Bag B and compare the fraction bars below to see when Bag B beats Bag A.')
    },
    base: {
      text: B('Túi A có 2 bi đỏ, 1 bi xanh. Túi B có 3 bi đỏ, 3 bi xanh. Rút ngẫu nhiên một viên bi từ mỗi túi.',
        'Bag A has 2 red and 1 blue marble. Bag B has 3 red and 3 blue marbles. Draw one marble at random from a bag.'),
      draw: function () {
        var s = T(104, 26, 'Túi A: 2 đỏ, 1 xanh', 'Bag A: 2 red, 1 blue', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
        s += T(296, 26, 'Túi B: 3 đỏ, 3 xanh', 'Bag B: 3 red, 3 blue', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
        s += drawBag(20, 56, 168, 110, 2, 1, 'a');
        s += drawBag(212, 56, 168, 110, 3, 3, 'b');
        s += T(200, 196, 'Túi nào dễ rút được bi đỏ hơn?', 'Which bag is more likely to give red?', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
        return svg(400, 232, s);
      },
      alt: B('Hai túi bi: túi A có 2 bi đỏ và 1 bi xanh; túi B có 3 bi đỏ và 3 bi xanh.',
        'Two bags: Bag A has 2 red and 1 blue marble; Bag B has 3 red and 3 blue marbles.')
    },
    predict: {
      question: B('Túi A (2 đỏ, 1 xanh) và túi B (3 đỏ, 3 xanh): rút ngẫu nhiên 1 viên, túi nào dễ được bi đỏ hơn?',
        'Bag A (2 red, 1 blue) vs Bag B (3 red, 3 blue): which bag is more likely to give a red marble?'),
      options: [
        B('Túi A, vì phần bi đỏ chiếm tỉ lệ lớn hơn trong tổng số bi', 'Bag A, because red makes up a larger share of its marbles'),
        B('Túi B, vì túi B có nhiều viên bi đỏ hơn túi A', 'Bag B, because Bag B has more red marbles than Bag A'),
        B('Bằng nhau, vì cả hai túi đều có cả bi đỏ lẫn bi xanh', 'Equal, because both bags have red and blue marbles')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi số bi đỏ và bi xanh ở túi B', 'Change red and blue marbles in Bag B'),
      keep: B('Giữ nguyên túi A (2 bi đỏ, 1 bi xanh, xác suất 2/3) và cách rút ngẫu nhiên 1 viên đồng khả năng.',
        'Keep Bag A fixed (2 red, 1 blue, probability 2/3) with equally likely random draws.'),
      controls: [
        {
          id: 'red', kind: 'range',
          label: B('Bi đỏ ở túi B', 'Red marbles in Bag B'),
          values: [1, 2, 3, 4], start: 3,
          text: function (n) { return B(n + ' đỏ', n + ' red'); },
          spec: {
            change: B('số bi đỏ trong túi B', 'number of red marbles in Bag B'),
            unit: B('viên bi', 'marbles'),
            range: B('1 đến 4 bi đỏ', '1 to 4 red marbles'),
            keep: B('túi A (2 đỏ, 1 xanh) và số bi xanh ở túi B', 'Bag A (2 red, 1 blue) and blue marbles in Bag B'),
            rule: B('tăng bi đỏ khi giữ nguyên bi xanh làm tăng xác suất rút bi đỏ', 'more red marbles with blue fixed raises the probability of red')
          }
        },
        {
          id: 'blue', kind: 'range',
          label: B('Bi xanh ở túi B', 'Blue marbles in Bag B'),
          values: [1, 2, 3, 4], start: 3,
          text: function (n) { return B(n + ' xanh', n + ' blue'); },
          spec: {
            change: B('số bi xanh trong túi B', 'number of blue marbles in Bag B'),
            unit: B('viên bi', 'marbles'),
            range: B('1 đến 4 bi xanh', '1 to 4 blue marbles'),
            keep: B('túi A (2 đỏ, 1 xanh) và số bi đỏ ở túi B', 'Bag A (2 red, 1 blue) and red marbles in Bag B'),
            rule: B('tăng bi xanh làm tổng số bi tăng và giảm xác suất rút bi đỏ', 'more blue marbles increase the total and lower the probability of red')
          }
        }
      ],
      draw: function (v) {
        var totalB = v.red + v.blue;
        var pB = fracStr(v.red, totalB);
        var lhs = 2 * totalB, rhs = 3 * v.red;
        var cmpVi = lhs > rhs ? ('Túi A dễ hơn (2/3 > ' + pB + ')')
          : (lhs < rhs ? ('Túi B dễ hơn (' + pB + ' > 2/3)') : ('Hai túi bằng nhau (2/3 = ' + pB + ')'));
        var cmpEn = lhs > rhs ? ('Bag A higher (2/3 > ' + pB + ')')
          : (lhs < rhs ? ('Bag B higher (' + pB + ' > 2/3)') : ('Both equal (2/3 = ' + pB + ')'));

        var s = T(104, 24, 'Túi A: 2 đỏ, 1 xanh', 'Bag A: 2 red, 1 blue', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
        s += T(296, 24, 'Túi B: ' + v.red + ' đỏ, ' + v.blue + ' xanh', 'Bag B: ' + v.red + ' red, ' + v.blue + ' blue', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
        s += drawBag(20, 56, 168, 108, 2, 1, 'a');
        s += drawBag(212, 56, 168, 108, v.red, v.blue, 'b');
        s += drawFractionBar(20, 178, 168, 24, 2, 1, 'A');
        s += drawFractionBar(212, 178, 168, 24, v.red, v.blue, 'B');
        s += T(104, 224, 'P(A) = 2/3', 'P(A) = 2/3', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
        s += T(296, 224, 'P(B) = ' + pB, 'P(B) = ' + pB, { size: 18, weight: 700, fill: INK, anchor: 'middle' });
        s += T(200, 256, cmpVi, cmpEn, { size: 18, weight: 700, fill: lhs === rhs ? '#0f766e' : (lhs > rhs ? RED : '#0f766e'), anchor: 'middle' });
        return svg(400, 290, s);
      },
      alt: function (v) {
        var totalB = v.red + v.blue;
        return B('Túi A có 2 đỏ, 1 xanh (2/3); túi B có ' + v.red + ' đỏ, ' + v.blue + ' xanh (' + fracStr(v.red, totalB) + '), kèm hai thanh phân số so sánh.',
          'Bag A has 2 red, 1 blue (2/3); Bag B has ' + v.red + ' red, ' + v.blue + ' blue (' + fracStr(v.red, totalB) + '), with fraction bars below.');
      },
      readout: function (v) {
        var totalB = v.red + v.blue;
        var pB = fracStr(v.red, totalB);
        var lhs = 2 * totalB, rhs = 3 * v.red;
        var sym = lhs > rhs ? '>' : (lhs < rhs ? '<' : '=');
        return [
          B('Túi A: P(A) = 2/3. Túi B: P(B) = ' + v.red + '/' + totalB + (pB !== (v.red + '/' + totalB) ? (' = ' + pB) : '') + '.',
            'Bag A: P(A) = 2/3. Bag B: P(B) = ' + v.red + '/' + totalB + (pB !== (v.red + '/' + totalB) ? (' = ' + pB) : '') + '.'),
          B('Nhân chéo: 2 × ' + totalB + ' = ' + lhs + ' ' + sym + ' ' + rhs + ' = 3 × ' + v.red + '.',
            'Cross-multiply: 2 × ' + totalB + ' = ' + lhs + ' ' + sym + ' ' + rhs + ' = 3 × ' + v.red + '.')
        ];
      }
    },
    explain: {
      title: B('Xác suất là tỉ số trên tổng số viên bi', 'Probability is the ratio over the total'),
      lines: [
        B('Không chỉ nhìn số bi đỏ: túi B có 3 bi đỏ nhưng tổng tới 6 viên nên tỉ số chỉ là 3/6 = 1/2.',
          'Do not count only red marbles: Bag B has 3 red out of 6 total, giving only 3/6 = 1/2.'),
        B('Túi A chỉ có 2 bi đỏ nhưng tổng chỉ có 3 viên nên tỉ số là 2/3, lớn hơn 1/2.',
          'Bag A has 2 red out of 3 total, giving 2/3, which is larger than 1/2.'),
        B('Hai túi có cùng xác suất 2/3 khi số bi đỏ ở túi B gấp đôi số bi xanh: (2 đỏ, 1 xanh) hoặc (4 đỏ, 2 xanh).',
          'Both bags tie at 2/3 whenever Bag B has twice as many red as blue marbles: (2, 1) or (4, 2).')
      ],
      limit: B('Công thức tỉ số này dùng khi các viên bi có kích thước giống nhau và rút ngẫu nhiên hoàn toàn đồng khả năng.',
        'This ratio applies when all marbles are identical in size and each is equally likely to be drawn.')
    },
    transfer: [
      {
        id: 'xp-pb-more',
        question: B('Hộp X có 4 phiếu trúng, 1 phiếu trắng. Hộp Y có 6 phiếu trúng, 4 phiếu trắng. Rút ngẫu nhiên 1 phiếu, hộp nào dễ trúng hơn?',
          'Box X has 4 winning and 1 blank ticket. Box Y has 6 winning and 4 blank tickets. Which box gives a better chance to win?'),
        options: [
          { text: B('Hộp X dễ trúng hơn', 'Box X is more likely to win') },
          { text: B('Hộp Y dễ trúng hơn', 'Box Y is more likely to win'),
            hint: B('Hộp Y có 6 phiếu trúng nhưng tổng số phiếu là 10, còn hộp X có 4 phiếu trúng trên 5 phiếu. Hãy so hai tỉ số đó.',
              'Box Y has 6 winning out of 10, while Box X has 4 out of 5. Compare those two ratios.') },
          { text: B('Hai hộp dễ trúng như nhau', 'Both boxes are equally likely to win'),
            hint: B('Hãy tính tỉ số phiếu trúng trên tổng số phiếu của mỗi hộp: 4/5 và 6/10 có bằng nhau không?',
              'Compute winning over total for each box: do 4/5 and 6/10 equal each other?') },
          { text: B('Không so được vì tổng số phiếu khác nhau', 'Cannot compare because total tickets differ'),
            hint: B('Tổng số phiếu nằm ở mẫu số; mẫu số lớn hơn không làm xác suất lớn hơn nếu tử số không tăng tương ứng.',
              'Total tickets sit in the denominator; a larger denominator does not raise probability on its own.') }
        ],
        correct: 0,
        proof: B('P(X) = 4/(4 + 1) = 4/5; P(Y) = 6/(6 + 4) = 6/10 = 3/5. Vì 4/5 > 3/5 nên hộp X dễ trúng hơn.',
          'P(X) = 4/5; P(Y) = 6/10 = 3/5. Since 4/5 > 3/5, Box X gives a higher chance.')
      },
      {
        id: 'xp-pb-equal',
        question: B('Túi C có 3 bi đỏ và 2 bi xanh. Muốn túi D có cùng xác suất rút được bi đỏ như túi C, nếu túi D có 6 bi đỏ thì cần mấy bi xanh?',
          'Bag C has 3 red and 2 blue marbles. To match Bag C’s probability of drawing red, if Bag D has 6 red marbles, how many blue marbles does it need?'),
        options: [
          { text: B('4 bi xanh', '4 blue marbles') },
          { text: B('10 bi xanh', '10 blue marbles'),
            hint: B('Tổng số bi của túi D là 10 viên (vì 3/5 = 6/10), trong đó đã có 6 bi đỏ. Số bi xanh còn lại là bao nhiêu?',
              'Bag D needs 10 marbles in total (since 3/5 = 6/10), and 6 are already red. How many are blue?') },
          { text: B('2 bi xanh', '2 blue marbles'),
            hint: B('Nếu có 6 đỏ và 2 xanh thì xác suất là 6/8 = 3/4, lớn hơn 3/5 của túi C.',
              'With 6 red and 2 blue, the probability is 6/8 = 3/4, which is higher than 3/5.') },
          { text: B('5 bi xanh', '5 blue marbles'),
            hint: B('Cộng cùng một số vào cả hai màu làm thay đổi tỉ số: 6/11 khác 3/5. Cần nhân cùng một số.',
              'Adding the same number to both colors changes the ratio: 6/11 != 3/5. Scale both by the same factor.') }
        ],
        correct: 0,
        proof: B('P(C) = 3/(3 + 2) = 3/5 = 6/10, nên túi D cần tổng 10 viên bi; số bi xanh là 10 − 6 = 4 viên.',
          'P(C) = 3/5 = 6/10, so Bag D needs 10 marbles in total; blue marbles = 10 - 6 = 4.')
      },
      {
        id: 'xp-pb-read',
        question: B('Nhìn hai túi bi trên hình. Rút ngẫu nhiên 1 viên, túi nào có xác suất được bi đỏ lớn hơn?',
          'Look at the two bags. Drawing 1 marble at random, which bag has a higher probability of red?'),
        draw: function () {
          var s = T(104, 26, 'Túi M: 2 đỏ, 3 xanh', 'Bag M: 2 red, 3 blue', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
          s += T(296, 26, 'Túi N: 4 đỏ, 4 xanh', 'Bag N: 4 red, 4 blue', { size: 18, weight: 700, fill: INK, anchor: 'middle' });
          s += drawBag(20, 56, 168, 110, 2, 3, 'm');
          s += drawBag(212, 56, 168, 110, 4, 4, 'n');
          s += T(200, 196, 'So sánh P(đỏ) của túi M và túi N', 'Compare P(red) for Bag M and Bag N', { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
          return svg(400, 232, s);
        },
        alt: B('Hai túi bi: túi M có 2 đỏ, 3 xanh; túi N có 4 đỏ, 4 xanh.',
          'Two bags: Bag M has 2 red, 3 blue; Bag N has 4 red, 4 blue.'),
        options: [
          { text: B('Túi N dễ được bi đỏ hơn', 'Bag N is more likely to give red') },
          { text: B('Túi M dễ được bi đỏ hơn', 'Bag M is more likely to give red'),
            hint: B('Hãy tính tỉ số bi đỏ trên tổng số bi của từng túi: túi M có 2/5, còn túi N có 4/8.',
              'Compute red over total for each bag: Bag M is 2/5 and Bag N is 4/8.') },
          { text: B('Bằng nhau vì túi nào cũng có bi đỏ', 'Equal because both bags have red marbles'),
            hint: B('Quy đồng hai phân số 2/5 và 4/8 (bằng 1/2) rồi so sánh xem chúng có bằng nhau không.',
              'Compare 2/5 and 4/8 (which equals 1/2) to see if they are equal.') },
          { text: B('Không so được vì tổng số bi khác nhau', 'Cannot compare because total marbles differ'),
            hint: B('Ta vẫn so sánh được bằng cách lập tỉ số bi đỏ trên tổng số bi rồi quy đồng hai phân số 2/5 và 4/8.',
              'You can compare them using ratios: rewrite 2/5 and 4/8 with a common denominator.') }
        ],
        correct: 0,
        proof: B('P(M) = 2/5 = 4/10; P(N) = 4/8 = 1/2 = 5/10. Vì 5/10 > 4/10 nên túi N dễ rút được bi đỏ hơn.',
          'P(M) = 2/5 = 4/10; P(N) = 4/8 = 1/2 = 5/10. Since 5/10 > 4/10, Bag N is more likely to give red.')
      }
    ],
    done: B('Muốn so sánh khả năng xảy ra giữa hai túi, luôn so sánh tỉ số kết quả thuận lợi trên tổng số kết quả đồng khả năng.',
      'To compare chances between two bags, always compare the ratio of favorable outcomes to total equally likely outcomes.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
