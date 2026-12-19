/* Con thử làm thầy cô · Toán 3 · m3-times-more-less · kỹ năng tm-scale (Lô TC-2, Đợt B).
 * Sóc Đỏ says: "Multiplying a number by a factor and adding that same number always give the same result, like 2 × 2 = 2 + 2 = 4."
 * Two marble rows: top shows k equal groups of a marbles (a * k), bottom shows a marbles plus k marbles (a + k).
 * Controls: a in {1, 2, 3, 4, 5}, k in {2, 3, 4} (15 settings; start { a: 2, k: 2 } is the special case 4 = 4, not a counterexample).
 * Counterexamples: all 14 settings where a * k !== a + k (example: { a: 4, k: 3 } -> 12 vs 7).
 * Cách vẽ hai hàng bi chép và chỉnh từ js/labs/m3-times-more-less.js (gom khung k nhóm bằng nhau cho hàng gấp, giữ tối đa 20 bi/hàng).
 * Question ids xp-tc-tm-* are new and appear in no lesson or existing lab.
 * Nguồn tham khảo: đề xuất TC-1 (PHONG-THU/TC-1/DE-XUAT-THAY-CO.md, mẫu 4, 18/12/2026), khuôn mẫu
 * REPO-GOC/js/labs/tc-m3-perimeter-area.js (commit 8f71218), SGK Toán 3 Kết nối tri thức (bài Gấp một số lên một số lần);
 * lời, số và câu hỏi tự biên soạn.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var BASE_C = '#d97706', MUL_C = '#0f766e', ADD_C = '#2563eb', GRP_BG = '#f0fdfa', GRP_BD = '#5eead4';

  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function scene(a, k) {
    var mul = a * k, add = a + k;
    var step = 17, r = 6.2, x0 = 32;
    var s = '';

    // Row 1: Gấp k lần (k groups of a)
    var y1 = 84;
    s += T(24, 28, 'Gấp ' + k + ' lần: ' + a + ' × ' + k + ' = ' + mul, '×' + k + ' groups: ' + a + ' × ' + k + ' = ' + mul, { size: 21, weight: 700, fill: MUL_C, anchor: 'start' });
    s += '<g data-row="mul" data-total="' + mul + '">';
    for (var g = 0; g < k; g++) {
      var gx = x0 + g * a * step - 8;
      var gw = a * step;
      s += '<rect x="' + fmt(gx) + '" y="' + (y1 - 14) + '" width="' + fmt(gw - 2) + '" height="28" rx="7" fill="' + GRP_BG + '" stroke="' + GRP_BD + '" stroke-width="1.5"/>';
      for (var i = 0; i < a; i++) {
        var cx = x0 + (g * a + i) * step;
        s += '<circle data-marble="mul" cx="' + fmt(cx) + '" cy="' + y1 + '" r="' + r + '" fill="' + (g === 0 ? BASE_C : MUL_C) + '"/>';
      }
    }
    s += '</g>';

    // Row 2: Thêm k (a + k)
    var y2 = 192;
    s += T(24, 136, 'Thêm ' + k + ': ' + a + ' + ' + k + ' = ' + add, 'Add ' + k + ': ' + a + ' + ' + k + ' = ' + add, { size: 21, weight: 700, fill: ADD_C, anchor: 'start' });
    s += '<g data-row="add" data-total="' + add + '">';
    for (var j = 0; j < add; j++) {
      var cx2 = x0 + j * step + (j >= a ? 10 : 0);
      s += '<circle data-marble="add" cx="' + fmt(cx2) + '" cy="' + y2 + '" r="' + r + '" fill="' + (j < a ? BASE_C : ADD_C) + '"/>';
    }
    var divX = x0 + a * step - 3;
    s += '<line x1="' + fmt(divX) + '" y1="' + (y2 - 14) + '" x2="' + fmt(divX) + '" y2="' + (y2 + 14) + '" stroke="' + MUTED + '" stroke-width="1.8" stroke-dasharray="3,3"/>';
    s += '</g>';

    var diff = Math.abs(mul - add);
    var footVi = diff === 0 ? ('Hai hàng bằng nhau: cùng ' + mul + ' viên') : ('Chênh nhau ' + diff + ' viên bi');
    var footEn = diff === 0 ? ('Both rows match: ' + mul + ' marbles each') : ('Difference: ' + diff + ' marbles');
    s += T(200, 240, footVi, footEn, { size: 21, weight: 700, fill: INK, anchor: 'middle' });
    return svg(400, 276, s);
  }

  KL.labs.define({
    id: 'tc-m3-times-more-less', kind: 'teacher',
    lesson: 'm3-times-more-less', skill: 'tm-scale', minutes: [1, 3, 2],
    use: B('Đổi số bi ban đầu và số lần gấp để so trực tiếp hai hàng bi: hàng gấp lên k lần và hàng chỉ thêm k.',
      'Change the starting marbles and factor k to compare two rows directly: multiplying by k vs adding k.'),
    character: {
      name: B('Sóc Đỏ', 'Red Squirrel'),
      says: B('“Gấp một số lên mấy lần với thêm bấy nhiêu vào số đó lúc nào cũng bằng nhau, như 2 × 2 = 2 + 2 = 4.”',
        '“Multiplying a number by a factor and adding that factor to it always match, just like 2 × 2 = 2 + 2 = 4.”')
    },
    hero: {
      tag: B('Con thử làm thầy cô', 'You be the teacher'),
      question: B('Sóc Đỏ nói gấp lên mấy lần với thêm bấy nhiêu lúc nào cũng bằng nhau. Bạn ấy nói đúng không?',
        'Red Squirrel says multiplying by a number and adding that same number always match. Is that right?'),
      lead: B('Đổi số bi ban đầu hoặc số lần gấp rồi đếm hai hàng bi xem chúng có còn bằng nhau không nhé.',
        'Change the starting marbles or the factor and count both rows to see if they still match.')
    },
    base: {
      text: B('Bắt đầu với 2 viên bi, gấp 2 lần (2 × 2 = 4) và thêm 2 (2 + 2 = 4) đang bằng nhau. Con thử đổi sang số khác.',
        'Starting with 2 marbles, multiplying by 2 (2 × 2 = 4) and adding 2 (2 + 2 = 4) match. Try other numbers.'),
      draw: function () { return scene(2, 2); },
      alt: B('Hai hàng bi cùng có 4 viên: hàng trên 2 nhóm 2 viên (2 × 2 = 4), hàng dưới 2 viên thêm 2 viên (2 + 2 = 4).',
        'Two rows of 4 marbles: top has 2 groups of 2 (2 × 2 = 4), bottom has 2 plus 2 (2 + 2 = 4).')
    },
    predict: {
      question: B('Sóc Đỏ nói đúng không?', 'Is Red Squirrel right?'),
      options: [
        B('Sai: gấp lên tạo nhiều nhóm bằng nhau nên thường khác với cộng thêm', 'Wrong: multiplying makes equal groups so it usually differs from adding'),
        B('Đúng: gấp lên 3 lần cũng giống như cộng thêm 3 vào số ban đầu', 'Right: multiplying by 3 is the same as adding 3 to the starting number'),
        B('Chỉ đúng khi số ban đầu là một số chẵn lớn hơn 1', 'Only right when the starting number is an even number above 1')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi số bi ban đầu và số lần gấp', 'Change starting marbles and factor'),
      keep: B('Cả hai hàng đều bắt đầu từ cùng số bi cam ban đầu (a).',
        'Both rows start from the same orange starting marbles (a).'),
      controls: [
        {
          id: 'a', kind: 'choice',
          label: B('Số bi ban đầu (a)', 'Starting marbles (a)'),
          values: [1, 2, 3, 4, 5], start: 2,
          text: function (a) { return B(a + ' viên', a + ' marbles'); },
          spec: {
            change: B('số bi ban đầu a', 'the starting number of marbles a'),
            unit: B('viên bi', 'marbles'),
            range: B('1, 2, 3, 4 hoặc 5 viên', '1, 2, 3, 4, or 5 marbles'),
            keep: B('số lần gấp / số cộng thêm k', 'the factor / added amount k'),
            rule: B('hàng trên có a × k viên (k nhóm), hàng dưới có a + k viên (thêm k viên)',
              'top row has a × k marbles (k groups), bottom row has a + k marbles (add k)')
          }
        },
        {
          id: 'k', kind: 'choice',
          label: B('Số lần gấp / số thêm vào (k)', 'Factor / amount added (k)'),
          values: [2, 3, 4], start: 2,
          text: function (k) { return B(String(k), String(k)); },
          spec: {
            change: B('số lần gấp và số cộng thêm k', 'the multiplier and added amount k'),
            unit: B('lần / viên', 'times / marbles'),
            range: B('2, 3 hoặc 4', '2, 3, or 4'),
            keep: B('số bi ban đầu a', 'the starting marbles a'),
            rule: B('tăng k làm hàng gấp tăng thêm cả nhóm a viên, còn hàng thêm chỉ tăng 1 viên mỗi bước',
              'raising k adds a whole group of a marbles to the top row, but only 1 marble to the bottom row')
          }
        }
      ],
      /** Counterexample: multiplying by k gives a different result from adding k. */
      counter: function (v) { return v.a * v.k !== v.a + v.k; },
      /** Special case: only a = 2, k = 2 makes a * k === a + k in this range. */
      special: function (v) { return v.a * v.k === v.a + v.k; },
      example: { a: 4, k: 3 },
      draw: function (v) { return scene(v.a, v.k); },
      alt: function (v) {
        return B('Hàng gấp: ' + v.a + ' × ' + v.k + ' = ' + (v.a * v.k) + ' viên; hàng thêm: ' + v.a + ' + ' + v.k + ' = ' + (v.a + v.k) + ' viên.',
          'Multiply row: ' + v.a + ' × ' + v.k + ' = ' + (v.a * v.k) + ' marbles; add row: ' + v.a + ' + ' + v.k + ' = ' + (v.a + v.k) + ' marbles.');
      },
      readout: function (v) {
        var mul = v.a * v.k, add = v.a + v.k;
        var line1 = B('Gấp ' + v.k + ' lần: ' + v.a + ' × ' + v.k + ' = ' + mul + ' · Thêm ' + v.k + ': ' + v.a + ' + ' + v.k + ' = ' + add + '.',
          'Times ' + v.k + ': ' + v.a + ' × ' + v.k + ' = ' + mul + ' · Plus ' + v.k + ': ' + v.a + ' + ' + v.k + ' = ' + add + '.');
        if (mul === add) {
          return [line1, B('Hai kết quả bằng nhau.', 'Both results are equal.')];
        }
        var rel = mul > add ? B('nhiều hơn', 'more than') : B('ít hơn', 'fewer than');
        return [
          line1,
          B('Kết quả gấp ' + rel.vi + ' kết quả thêm ' + Math.abs(mul - add) + ' đơn vị.',
            'Multiplying gives ' + Math.abs(mul - add) + ' ' + rel.en + ' adding.')
        ];
      }
    },
    explain: {
      title: B('Gấp lên là nhân thành nhiều nhóm, không phải cộng thêm', 'Multiplying repeats whole groups, unlike adding'),
      lines: [
        B('Thử với 4 viên bi và số 3: gấp 3 lần được 3 nhóm, tức 4 × 3 = 12 viên.',
          'Try 4 marbles with 3: multiplying by 3 makes 3 groups, giving 4 × 3 = 12 marbles.'),
        B('Cũng 4 viên bi đó, thêm 3 chỉ là cộng thêm 3 viên rời, được 4 + 3 = 7 viên.',
          'Adding 3 to the same 4 marbles adds just 3 single marbles, giving 4 + 3 = 7 marbles.'),
        B('12 khác hẳn 7, nên câu của Sóc Đỏ sai.',
          '12 is not equal to 7, so Red Squirrel is wrong.')
      ],
      limit: B('Với các số con thử, chỉ có cặp 2 × 2 = 2 + 2 = 4 là hai kết quả bằng nhau; mọi cặp khác đều cho kết quả khác nhau.',
        'With the numbers you can test here, only 2 × 2 = 2 + 2 = 4 matches; every other pair gives different totals.')
    },
    transfer: [
      {
        id: 'xp-tc-tm-explain',
        question: B('Con giải thích cho Sóc Đỏ điểm khác nhau giữa «gấp 3 lần» và «thêm 3» thế nào?',
          'How do you explain the difference between "3 times as many" and "3 more" to Red Squirrel?'),
        options: [
          { text: B('Gấp 3 lần là lấy 3 nhóm giống hệt số ban đầu, còn thêm 3 chỉ cộng thêm 3 đơn vị.',
            '3 times as many takes 3 full copies of the starting number, while 3 more adds just 3 units.') },
          { text: B('Gấp 3 lần luôn cho kết quả lớn hơn thêm 3 đúng 3 đơn vị ở mọi số ban đầu.',
            '3 times as many is always exactly 3 more than adding 3 for every starting number.'),
            hint: B('Thử a = 4, k = 3 trên mô hình: 12 hơn 7 bao nhiêu đơn vị, có phải 3 không?',
              'Check a = 4, k = 3 on the model: how much more is 12 than 7—is it 3?') },
          { text: B('Gấp 3 lần chỉ khác thêm 3 khi số ban đầu lớn hơn 3, còn nhỏ hơn 3 thì bằng nhau.',
            '3 times as many differs from adding 3 only above 3; below 3 they match.'),
            hint: B('Thử a = 1, k = 3 trên mô hình: 1 × 3 = 3 còn 1 + 3 = 4, chúng có bằng nhau không?',
              'Check a = 1, k = 3 on the model: 1 × 3 = 3 while 1 + 3 = 4—do they match?') }
        ],
        correct: 0,
        proof: B('Gấp 3 lần là phép nhân (a × 3), còn thêm 3 là phép cộng (a + 3).',
          '3 times as many means multiplication (a × 3), while 3 more means addition (a + 3).')
      },
      {
        id: 'xp-tc-tm-special',
        question: B('Với cặp số (a, k) nào dưới đây thì a × k bằng đúng a + k?',
          'For which pair (a, k) below does a × k equal a + k?'),
        options: [
          { text: B('a = 2, k = 2', 'a = 2, k = 2') },
          { text: B('a = 3, k = 3', 'a = 3, k = 3'),
            hint: B('Con tính 3 × 3 và 3 + 3 xem hai kết quả có bằng nhau không.',
              'Compute 3 × 3 and 3 + 3 to see if they match.') },
          { text: B('a = 4, k = 2', 'a = 4, k = 2'),
            hint: B('Con tính 4 × 2 = 8 còn 4 + 2 = 6; chúng chênh nhau 2 đơn vị.',
              '4 × 2 = 8 while 4 + 2 = 6; they differ by 2.') },
          { text: B('a = 1, k = 3', 'a = 1, k = 3'),
            hint: B('Con tính 1 × 3 = 3 còn 1 + 3 = 4; phép cộng còn lớn hơn phép nhân.',
              '1 × 3 = 3 while 1 + 3 = 4; adding is even larger than multiplying here.') }
        ],
        correct: 0,
        proof: B('Chỉ với a = 2, k = 2 ta có 2 × 2 = 4 và 2 + 2 = 4.',
          'Only for a = 2, k = 2 do we get 2 × 2 = 4 and 2 + 2 = 4.')
      },
      {
        id: 'xp-tc-tm-notebooks',
        question: B('Minh có 7 quyển vở. Hà có số vở gấp 3 lần Minh, còn Tuấn có nhiều hơn Minh 3 quyển. Hà có nhiều hơn Tuấn bao nhiêu quyển vở?',
          'Minh has 7 notebooks. Ha has 3 times as many as Minh, while Tuan has 3 more than Minh. How many more notebooks does Ha have than Tuan?'),
        options: [
          { text: B('11 quyển', '11 notebooks') },
          { text: B('21 quyển', '21 notebooks'),
            hint: B('21 là tổng số vở của Hà (7 × 3). Con cần trừ đi số vở của Tuấn (7 + 3 = 10).',
              '21 is Ha\'s total (7 × 3). Subtract Tuan\'s total (7 + 3 = 10).') },
          { text: B('10 quyển', '10 notebooks'),
            hint: B('10 là số vở của Tuấn (7 + 3). Con lấy số vở của Hà trừ đi 10 nhé.',
              '10 is Tuan\'s total (7 + 3). Subtract 10 from Ha\'s total.') },
          { text: B('4 quyển', '4 notebooks'),
            hint: B('Con kiểm tra lại: Hà có 7 × 3 = 21 quyển, Tuấn có 7 + 3 = 10 quyển. Hiệu 21 − 10 bằng mấy?',
              'Check again: Ha has 7 × 3 = 21 and Tuan has 7 + 3 = 10. What is 21 - 10?') }
        ],
        correct: 0,
        proof: B('Hà có 7 × 3 = 21 quyển, Tuấn có 7 + 3 = 10 quyển. Hà nhiều hơn Tuấn 21 − 10 = 11 quyển.',
          'Ha has 7 × 3 = 21 notebooks and Tuan has 7 + 3 = 10. Ha has 21 - 10 = 11 more.')
      }
    ],
    done: B('Con đã giúp Sóc Đỏ phân biệt rõ: gấp lên là nhân thành nhiều nhóm, chỉ riêng 2 × 2 mới tình cờ bằng 2 + 2.',
      'You helped Red Squirrel see: multiplying repeats whole groups; only 2 × 2 happens to match 2 + 2.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
