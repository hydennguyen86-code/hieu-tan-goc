/* Phòng thử · Toán 3 · m3-times-more-less · kỹ năng tm-scale (Lô PT-2).
 * Two parallel rows of marbles at the same spacing (17 px per marble):
 * Top row: "gấp k lần" = k groups of a marbles (total a * k).
 * Bottom row: "thêm k" = a original marbles + k added marbles in contrast color (total a + k).
 * Question ids xp-tm-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 3 Kết nối tri thức (bài Gấp một số lên một số lần, Giảm một số đi một số lần); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var MUL_C = '#0f766e', ADD_C = '#d97706', BOX_BG = '#f0fdfa', BOX_ST = '#5eead4', EQ_C = '#1d4ed8';
  var X0 = 26, STEP = 17, R = 6.2;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function drawModel(a, k) {
    var mul = a * k;
    var add = a + k;
    var s = '';

    // Top row: multiply (k groups of a)
    s += T(X0, 26, 'Gấp ' + k + ' lần: ' + a + ' × ' + k + ' = ' + mul + ' viên',
      'Times ' + k + ': ' + a + ' × ' + k + ' = ' + mul, { size: 20, weight: 700, fill: MUL_C, anchor: 'start' });
    var yMul = 82;
    for (var g = 0; g < k; g++) {
      var gx = X0 + g * a * STEP - 8;
      var gw = (a - 1) * STEP + 16;
      s += '<rect x="' + gx + '" y="' + (yMul - 13) + '" width="' + gw + '" height="26" rx="8" fill="' + BOX_BG + '" stroke="' + BOX_ST + '" stroke-width="1.5"/>';
    }
    for (var i = 0; i < mul; i++) {
      s += '<circle data-row="mul" cx="' + (X0 + i * STEP) + '" cy="' + yMul + '" r="' + R + '" fill="' + MUL_C + '" stroke="#134e4a" stroke-width="1.2"/>';
    }

    // Bottom row: add (a original + k added)
    s += T(X0, 146, 'Thêm ' + k + ': ' + a + ' + ' + k + ' = ' + add + ' viên',
      'Add ' + k + ': ' + a + ' + ' + k + ' = ' + add, { size: 20, weight: 700, fill: ADD_C, anchor: 'start' });
    var yAdd = 202;
    for (var j = 0; j < add; j++) {
      var isAdded = j >= a;
      s += '<circle data-row="add" data-kind="' + (isAdded ? 'added' : 'orig') + '" cx="' + (X0 + j * STEP) + '" cy="' + yAdd + '" r="' + R +
        '" fill="' + (isAdded ? ADD_C : MUL_C) + '" stroke="' + (isAdded ? '#92400e' : '#134e4a') + '" stroke-width="1.2"/>';
    }

    // Comparison footer
    var diff = mul - add;
    var footVi = diff === 0
      ? ('Hai hàng bằng nhau: ' + mul + ' = ' + add + ' viên')
      : ('Gấp ' + k + ' lần nhiều hơn thêm ' + k + ' là ' + diff + ' viên');
    var footEn = diff === 0
      ? ('Both rows are equal: ' + mul + ' = ' + add)
      : ('Times ' + k + ' has ' + diff + ' more than add ' + k);
    s += T(200, 250, footVi, footEn, { size: 20, weight: 700, fill: diff === 0 ? EQ_C : INK, anchor: 'middle' });
    return svg(400, 290, s);
  }

  KL.labs.define({
    lesson: 'm3-times-more-less',
    skill: 'tm-scale',
    minutes: [1, 3, 2],
    use: B('So sánh hai hàng viên bi cùng khoảng cách để phân biệt rõ «gấp lên một số lần» (nhân) và «thêm vào» (cộng).',
      'Compare two marble rows on the same scale to distinguish multiplying ("times k") from adding ("plus k").'),
    hero: {
      tag: B('Gấp lên hay thêm vào', 'Multiply or add'),
      question: B('Có 4 viên bi. Gấp lên 3 lần và thêm 3 viên: cách nào được nhiều bi hơn?',
        'You have 4 marbles. Multiplying by 3 or adding 3: which gives more marbles?'),
      lead: B('Con thử đổi số bi ban đầu và số k để xem hai hàng dài ngắn khác nhau ra sao nhé!',
        'Try changing the starting marbles and k to compare the lengths of the two rows!')
    },
    base: {
      text: B('Ban đầu con có đúng 4 viên bi xếp thành một hàng.',
        'You start with 4 marbles lined up in a row.'),
      draw: function () {
        var s = T(200, 28, 'Ban đầu: 4 viên bi', 'Start: 4 marbles', { size: 22, weight: 700, fill: INK, anchor: 'middle' });
        for (var i = 0; i < 4; i++) {
          s += '<circle data-row="base" cx="' + (140 + i * 40) + '" cy="108" r="13" fill="' + MUL_C + '" stroke="#134e4a" stroke-width="2"/>';
        }
        return svg(400, 148, s);
      },
      alt: B('Bốn viên bi tròn màu xanh xếp thẳng hàng ngang.',
        'Four teal marbles lined up in a horizontal row.')
    },
    predict: {
      question: B('Từ 4 viên bi, gấp lên 3 lần và thêm 3 viên: cách nào cho nhiều bi hơn?',
        'Starting from 4 marbles, does multiplying by 3 or adding 3 give more marbles?'),
      options: [
        B('Gấp lên 3 lần được nhiều hơn', 'Multiplying by 3 gives more'),
        B('Thêm 3 viên được nhiều hơn', 'Adding 3 gives more'),
        B('Hai cách bằng nhau', 'Both give the same amount')
      ],
      answer: 0
    },
    model: {
      title: B('So sánh hàng «gấp k lần» và hàng «thêm k»', 'Compare "times k" and "add k"'),
      keep: B('Giữ nguyên khoảng cách và kích thước mọi viên bi ở cả hai hàng để nhìn thẳng độ dài mà so.',
        'Keep every marble the same size and spacing in both rows so the row lengths compare directly.'),
      controls: [
        {
          id: 'a', kind: 'range',
          label: B('Số bi ban đầu (a)', 'Starting marbles (a)'),
          values: [2, 3, 4, 5], start: 4,
          text: function (a) { return B(a + ' viên', a + ' marbles'); },
          spec: {
            change: B('số viên bi có lúc ban đầu', 'starting number of marbles'),
            unit: B('viên bi', 'marbles'),
            range: B('từ 2 đến 5 viên', '2 to 5 marbles'),
            keep: B('số k đã chọn và kích thước viên bi', 'chosen k and marble spacing'),
            rule: B('a càng lớn thì a × k càng nhiều hơn a + k', 'the larger a is, the more a × k exceeds a + k')
          }
        },
        {
          id: 'k', kind: 'choice',
          label: B('Số lần gấp hoặc số bi thêm (k)', 'Factor or amount added (k)'),
          values: [2, 3, 4], start: 3,
          text: function (k) { return B(k + ' lần / thêm ' + k, '×' + k + ' / +' + k); },
          spec: {
            change: B('số lần gấp ở hàng trên và số bi thêm ở hàng dưới', 'multiplier in the top row and addend in the bottom row'),
            unit: B('lần hoặc viên', 'times or marbles'),
            range: B('2, 3 hoặc 4', '2, 3, or 4'),
            keep: B('số bi ban đầu a và khoảng cách giữa các viên bi', 'starting marbles a and marble spacing'),
            rule: B('gấp k lần là a × k, thêm k là a + k; chỉ bằng nhau khi a = 2 và k = 2', 'times k gives a × k, add k gives a + k; equal only when a = 2 and k = 2')
          }
        }
      ],
      draw: function (v) { return drawModel(v.a, v.k); },
      alt: function (v) {
        return B('Hàng trên gấp ' + v.k + ' lần có ' + (v.a * v.k) + ' viên bi; hàng dưới thêm ' + v.k + ' có ' + (v.a + v.k) + ' viên bi.',
          'Top row (times ' + v.k + ') has ' + (v.a * v.k) + ' marbles; bottom row (add ' + v.k + ') has ' + (v.a + v.k) + ' marbles.');
      },
      readout: function (v) {
        var mul = v.a * v.k, add = v.a + v.k;
        var cmpVi = mul === add
          ? 'Trường hợp đặc biệt: 2 × 2 = 2 + 2 = 4 nên hai cách bằng nhau.'
          : ('Gấp ' + v.k + ' lần (' + mul + ') nhiều hơn thêm ' + v.k + ' (' + add + ') là ' + (mul - add) + ' viên.');
        var cmpEn = mul === add
          ? 'Special case: 2 × 2 = 2 + 2 = 4, so both rows match.'
          : ('Times ' + v.k + ' (' + mul + ') beats add ' + v.k + ' (' + add + ') by ' + (mul - add) + ' marbles.');
        return [
          B('Gấp ' + v.k + ' lần: ' + v.a + ' × ' + v.k + ' = ' + mul + ' · Thêm ' + v.k + ': ' + v.a + ' + ' + v.k + ' = ' + add + '.',
            'Times ' + v.k + ': ' + v.a + ' × ' + v.k + ' = ' + mul + ' · Add ' + v.k + ': ' + v.a + ' + ' + v.k + ' = ' + add + '.'),
          B(cmpVi, cmpEn)
        ];
      }
    },
    explain: {
      title: B('Gấp lên nhiều lần là nhân, thêm vào là cộng', 'Multiplying by k repeats groups; adding k appends items'),
      lines: [
        B('Gấp 4 viên bi lên 3 lần nghĩa là lấy 3 nhóm giống nhau, mỗi nhóm 4 viên: 4 × 3 = 12 viên.',
          'Multiplying 4 marbles by 3 means 3 equal groups of 4: 4 × 3 = 12 marbles.'),
        B('Thêm 3 viên vào 4 viên là phép cộng: 4 + 3 = 7 viên, ít hơn 12 viên tới 5 viên.',
          'Adding 3 marbles to 4 gives 4 + 3 = 7 marbles, which is 5 fewer than 12.'),
        B('Tương tự, giảm một số đi k lần là chia cho k, khác với bớt đi k là phép trừ.',
          'Likewise, reducing a number by a factor of k means dividing by k, unlike subtracting k.')
      ],
      limit: B('Với một số a từ 2 trở lên và k từ 2 trở lên, a × k chỉ bằng a + k ở đúng một trường hợp a = 2 và k = 2 (2 × 2 = 2 + 2 = 4).',
        'For whole numbers a and k at least 2, a × k equals a + k only in the single case a = 2 and k = 2 (2 × 2 = 2 + 2 = 4).')
    },
    transfer: [
      {
        id: 'xp-tm-flower',
        question: B('Bình có 6 bông hoa. Số hoa của Mai gấp 2 lần số hoa của Bình. Số hoa của Lan nhiều hơn Bình 2 bông. Mai có nhiều hơn Lan mấy bông hoa?',
          'Binh has 6 flowers. Mai has 2 times as many flowers as Binh, and Lan has 2 more flowers than Binh. How many more flowers does Mai have than Lan?'),
        options: [
          { text: B('4 bông hoa', '4 flowers') },
          { text: B('0 bông hoa (vì hai bạn có số hoa bằng nhau)', '0 flowers (because both have the same number)'),
            hint: B('Mai là «gấp 2 lần» nên dùng phép nhân (6 × 2), còn Lan là «nhiều hơn 2 bông» nên dùng phép cộng (6 + 2). Hai kết quả có bằng nhau không?',
              'Mai is "2 times" (6 × 2), while Lan is "2 more" (6 + 2). Are those two results equal?') },
          { text: B('6 bông hoa', '6 flowers'),
            hint: B('Tính riêng số hoa của Mai (6 × 2) và của Lan (6 + 2), rồi lấy số hoa của Mai trừ số hoa của Lan.',
              'Find Mai\'s flowers (6 × 2) and Lan\'s flowers (6 + 2), then subtract Lan from Mai.') },
          { text: B('2 bông hoa', '2 flowers'),
            hint: B('2 là phần Lan nhiều hơn Bình, không phải phần Mai nhiều hơn Lan. Hãy tính 12 trừ 8 nhé.',
              '2 is how many more Lan has than Binh, not Mai over Lan. Compute 12 minus 8.') }
        ],
        correct: 0,
        proof: B('Mai có 6 × 2 = 12 bông hoa. Lan có 6 + 2 = 8 bông hoa. Mai có nhiều hơn Lan 12 − 8 = 4 bông hoa.',
          'Mai has 6 × 2 = 12 flowers. Lan has 6 + 2 = 8 flowers. Mai has 12 - 8 = 4 more flowers than Lan.')
      },
      {
        id: 'xp-tm-counter',
        question: B('Hùng nói: «Với mọi số, gấp lên 2 lần và thêm 2 lúc nào cũng cho kết quả bằng nhau.» Số nào dưới đây chứng tỏ Hùng nói sai?',
          'Hung says: "For every number, multiplying by 2 and adding 2 always give the same result." Which option below proves Hung wrong?'),
        options: [
          { text: B('Số 5', 'The number 5') },
          { text: B('Số 2', 'The number 2'),
            hint: B('Thử tính với số 2: 2 × 2 = 4 và 2 + 2 = 4. Hai kết quả đang bằng nhau nên số 2 không bác bỏ được lời của Hùng.',
              'Check 2: 2 × 2 = 4 and 2 + 2 = 4. Since they match, 2 does not disprove Hung.') },
          { text: B('Không có số nào, vì Hùng nói đúng với mọi số', 'No number, because Hung is right for every number'),
            hint: B('Thử thay một số khác 2 (chẳng hạn 5) vào cả hai phép tính: gấp lên 2 lần so với thêm 2 có còn bằng nhau không?',
              'Try a number other than 2 (such as 5) in both operations: do multiplying by 2 and adding 2 still match?') }
        ],
        correct: 0,
        proof: B('Với số 5: gấp lên 2 lần được 5 × 2 = 10. Thêm 2 được 5 + 2 = 7. Vì 10 khác 7 nên câu nói «lúc nào cũng bằng nhau» của Hùng là sai.',
          'For 5: multiplying by 2 gives 5 × 2 = 10. Adding 2 gives 5 + 2 = 7. Since 10 != 7, Hung\'s claim is false.')
      },
      {
        id: 'xp-tm-reduce',
        question: B('Một cuộn ruy-băng dài 24 m. Nếu cắt để độ dài giảm đi 4 lần, cuộn ruy-băng còn lại dài bao nhiêu mét?',
          'A ribbon is 24 m long. If its length is reduced by a factor of 4, how many meters long is it now?'),
        options: [
          { text: B('6 m', '6 m') },
          { text: B('20 m (lấy 24 trừ đi 4)', '20 m (subtracting 4 from 24)'),
            hint: B('24 − 4 là «bớt đi 4 m». Còn đề bài nói «giảm đi 4 lần» thì dùng phép chia hay phép trừ?',
              '24 - 4 means "4 m shorter". When a problem says "reduced by a factor of 4", do you divide or subtract?') },
          { text: B('96 m', '96 m'),
            hint: B('Độ dài được giảm đi nên kết quả phải ngắn hơn 24 m, không thể nhân lên thành 96 m.',
              'The length is reduced, so the answer must be shorter than 24 m, not multiplied to 96 m.') },
          { text: B('8 m', '8 m'),
            hint: B('Kiểm tra bảng nhân 4: 4 × 8 = 32, vậy 4 nhân mấy thì bằng 24?',
              'Check the 4 times table: 4 × 8 = 32, so 4 times what equals 24?') }
        ],
        correct: 0,
        proof: B('Giảm 24 m đi 4 lần là lấy 24 : 4 = 6 m.',
          'Reducing 24 m by a factor of 4 gives 24 ÷ 4 = 6 m.')
      }
    ],
    done: B('Gấp lên k lần là nhân với k, giảm đi k lần là chia cho k; khác hẳn với thêm k (cộng) và bớt k (trừ).',
      'Multiplying by k and dividing by k scale a quantity, unlike adding k or subtracting k.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
