/* Phòng thử · Toán 3 · m3-two-step-cakes · bài m3-two-step · kỹ năng ts-plan (Lô VD-6).
 * Two-step word problems: find the intermediate quantity needed by the question before doing the second step.
 * Simulated data ("Số giả sử"): 6 cakes per box, boxes in [3, 4, 5], eaten in [4, 5, 10] -> 9 combos.
 * Equal-remaining pair: (3 boxes, 4 eaten) and (4 boxes, 10 eaten) both leave 14 cakes.
 * Grade 3 rules: font-size >= 22 in 400 px viewBox; no %, no decimals, no >=/<=.
 * Hints never write out the calculation to the answer (luật 19).
 * Question ids xp-tc-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 3 KNTT Bài 34–35 (Giải bài toán có đến hai bước tính), REPO-GOC commit 8f71218 (lessons/m3-two-step/lesson.js); lời, số giả sử, câu hỏi và hình SVG tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var AMBER = '#d97706', AMBER_BG = '#fef3c7', AMBER_ST = '#b45309';
  var EATEN_BG = '#e2e8f0', EATEN_ST = '#64748b', RED = '#b91c1c', GREEN = '#15803d';

  var PER_BOX = 6;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function drawBoxesGrid(boxes, eaten, startY, markEaten) {
    var boxW = 68, boxH = 104, gap = 7;
    var totalW = boxes * boxW + (boxes - 1) * gap;
    var x0 = Math.round((400 - totalW) / 2);
    var total = boxes * PER_BOX;
    var leftCount = total - eaten;
    var s = '';
    var idx = 0;

    for (var b = 0; b < boxes; b++) {
      var bx = x0 + b * (boxW + gap);
      s += '<rect data-box="' + (b + 1) + '" x="' + bx + '" y="' + startY + '" width="' + boxW + '" height="' + boxH + '" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>';
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 2; c++) {
          idx++;
          var cx = bx + 20 + c * 28;
          var cy = startY + 22 + r * 30;
          var isEaten = markEaten && idx > leftCount;
          if (isEaten) {
            s += '<circle data-cake="eaten" cx="' + cx + '" cy="' + cy + '" r="10" fill="' + EATEN_BG + '" stroke="' + EATEN_ST + '" stroke-width="2"/>';
            s += '<line x1="' + (cx - 6) + '" y1="' + (cy - 6) + '" x2="' + (cx + 6) + '" y2="' + (cy + 6) + '" stroke="' + RED + '" stroke-width="2.5" stroke-linecap="round"/>';
            s += '<line x1="' + (cx + 6) + '" y1="' + (cy - 6) + '" x2="' + (cx - 6) + '" y2="' + (cy + 6) + '" stroke="' + RED + '" stroke-width="2.5" stroke-linecap="round"/>';
          } else {
            s += '<circle data-cake="left" cx="' + cx + '" cy="' + cy + '" r="10" fill="' + AMBER_BG + '" stroke="' + AMBER_ST + '" stroke-width="2"/>';
            s += '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="' + AMBER + '"/>';
          }
        }
      }
    }
    return s;
  }

  function drawBase() {
    var s = '<rect width="400" height="360" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, '4 hộp bánh, mỗi hộp 6 cái', '4 cake boxes, 6 cakes each', { size: 22, weight: 800, fill: INK, anchor: 'middle' });
    s += drawBoxesGrid(4, 0, 74, false);
    s += T(200, 212, 'Cả nhà ăn 5 cái · còn mấy cái?', 'Family eats 5 · how many left?', { size: 22, weight: 800, fill: AMBER_ST, anchor: 'middle' });
    s += '<rect x="24" y="264" width="352" height="72" rx="10" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>';
    s += T(200, 294, 'Bin tính: 6 + 4 − 5 = 5 cái', 'Bin writes: 6 + 4 − 5 = 5 cakes', { size: 22, weight: 800, fill: RED, anchor: 'middle' });
    return svg(400, 360, s);
  }

  function drawModel(boxes, eaten) {
    var total = boxes * PER_BOX;
    var left = total - eaten;
    var s = '<rect width="400" height="430" rx="14" fill="#f8fafc"/>';
    s += T(200, 28, boxes + ' hộp, mỗi hộp 6 cái', boxes + ' boxes, 6 cakes each', { size: 22, weight: 800, fill: INK, anchor: 'middle' });

    s += drawBoxesGrid(boxes, eaten, 74, true);

    // Count legend
    s += '<circle cx="38" cy="204" r="9" fill="' + AMBER_BG + '" stroke="' + AMBER_ST + '" stroke-width="2"/>';
    s += '<circle cx="38" cy="204" r="3" fill="' + AMBER + '"/>';
    s += T(56, 210, 'Còn: ' + left + ' cái', 'Left: ' + left, { size: 22, weight: 800, fill: GREEN, anchor: 'start' });

    s += '<circle cx="222" cy="204" r="9" fill="' + EATEN_BG + '" stroke="' + EATEN_ST + '" stroke-width="2"/>';
    s += '<line x1="217" y1="199" x2="227" y2="209" stroke="' + RED + '" stroke-width="2.5" stroke-linecap="round"/>';
    s += '<line x1="227" y1="199" x2="217" y2="209" stroke="' + RED + '" stroke-width="2.5" stroke-linecap="round"/>';
    s += T(240, 210, 'Ăn: ' + eaten + ' cái', 'Eaten: ' + eaten, { size: 22, weight: 800, fill: RED, anchor: 'start' });

    // Two-step box
    s += '<rect x="18" y="254" width="364" height="156" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
    s += T(34, 286, 'Bước 1: 6 × ' + boxes + ' = ' + total + ' cái', 'Step 1: 6 × ' + boxes + ' = ' + total + ' cakes', { size: 22, weight: 800, fill: INK, anchor: 'start' });
    s += '<line x1="34" y1="332" x2="366" y2="332" stroke="#e2e8f0" stroke-width="2"/>';
    s += T(34, 362, 'Bước 2: ' + total + ' − ' + eaten + ' = ' + left + ' cái', 'Step 2: ' + total + ' − ' + eaten + ' = ' + left + ' cakes', { size: 22, weight: 800, fill: GREEN, anchor: 'start' });

    return svg(400, 430, s);
  }

  KL.labs.define({
    id: 'm3-two-step-cakes',
    lesson: 'm3-two-step',
    skill: 'ts-plan',
    minutes: [1, 3, 2],
    use: B('Đổi số hộp bánh và số bánh đã ăn để thấy bài toán hai bước cần tìm số trung gian (tổng số bánh) trước khi trừ.',
      'Change the number of cake boxes and eaten cakes to see why a two-step problem needs the intermediate total before subtracting.'),
    hero: {
      tag: B('Bài toán hai bước', 'Two-step problem'),
      question: B('Bài có hai bước: tìm gì trước?', 'Two-step problem: what to find first?'),
      lead: B('Đổi số hộp bánh và số cái đã ăn (số giả sử) rồi xem từng bước tính trên hình.',
        'Change the number of boxes and eaten cakes (simulated) and follow both steps on the picture.')
    },
    base: {
      text: B('Mẹ mua 4 hộp bánh, mỗi hộp 6 cái (số giả sử). Cả nhà ăn 5 cái. Hỏi còn lại mấy cái? Bin làm: "6 + 4 − 5 = 5 cái."',
        'Mum buys 4 boxes of cakes, 6 cakes per box (simulated). The family eats 5 cakes. How many are left? Bin writes: "6 + 4 − 5 = 5 cakes."'),
      draw: drawBase,
      alt: B('Hình 4 hộp bánh, mỗi hộp có 6 chấm bánh đếm được; bên dưới ghi cả nhà ăn 5 cái và cách tính của Bin là 6 + 4 − 5 = 5 cái.',
        'Four cake boxes with 6 countable cake dots each; below it notes 5 cakes eaten and Bin’s calculation 6 + 4 − 5 = 5 cakes.')
    },
    predict: {
      question: B('Theo con, Bin làm đúng không?', 'Do you think Bin is right?'),
      options: [
        B('Sai, phải tìm tổng số bánh trước', 'Wrong, must find the total cakes first'),
        B('Đúng', 'Right'),
        B('Sai, phải lấy 6 − 5 trước', 'Wrong, must do 6 − 5 first')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi số hộp bánh và số cái đã ăn', 'Change the boxes and eaten cakes'),
      keep: B('Giữ nguyên mỗi hộp có đúng 6 cái bánh (số giả sử).',
        'Keep 6 cakes in every box (simulated).'),
      controls: [
        {
          id: 'boxes', kind: 'choice',
          label: B('Số hộp bánh', 'Number of boxes'),
          values: [3, 4, 5], start: 4,
          text: function (n) { return B(n + ' hộp', n + ' boxes'); },
          spec: {
            change: B('số hộp bánh mẹ mua', 'number of cake boxes bought'),
            unit: B('hộp', 'boxes'),
            range: B('3, 4 hoặc 5 hộp', '3, 4, or 5 boxes'),
            keep: B('mỗi hộp 6 cái và số bánh đã ăn', '6 cakes per box and the number of cakes eaten'),
            rule: B('thêm 1 hộp thì tổng số bánh tăng thêm 6 cái, nên số bánh còn lại cũng tăng thêm 6 cái', 'adding 1 box increases both the total and remaining cakes by 6')
          }
        },
        {
          id: 'eaten', kind: 'choice',
          label: B('Số bánh đã ăn', 'Cakes eaten'),
          values: [4, 5, 10], start: 5,
          text: function (n) { return B(n + ' cái', n + ' cakes'); },
          spec: {
            change: B('số cái bánh cả nhà đã ăn', 'number of cakes eaten'),
            unit: B('cái', 'cakes'),
            range: B('4, 5 hoặc 10 cái', '4, 5, or 10 cakes'),
            keep: B('mỗi hộp 6 cái và số hộp bánh', '6 cakes per box and the number of boxes'),
            rule: B('ăn thêm bao nhiêu cái thì số bánh còn lại bớt đi đúng bấy nhiêu cái', 'eating more cakes reduces the remaining cakes by the same count')
          }
        }
      ],
      draw: function (v) { return drawModel(v.boxes, v.eaten); },
      alt: function (v) {
        var total = v.boxes * PER_BOX;
        var left = total - v.eaten;
        return B(v.boxes + ' hộp bánh, mỗi hộp 6 cái, tổng ' + total + ' cái; gạch bỏ ' + v.eaten + ' cái đã ăn, còn ' + left + ' cái.',
          v.boxes + ' cake boxes of 6 cakes each, ' + total + ' total; ' + v.eaten + ' crossed out as eaten, ' + left + ' left.');
      },
      readout: function (v) {
        var total = v.boxes * PER_BOX;
        var left = total - v.eaten;
        var lines = [
          B('Bước 1: 6 × ' + v.boxes + ' = ' + total + ' cái.',
            'Step 1: 6 × ' + v.boxes + ' = ' + total + ' cakes.'),
          B('Bước 2: ' + total + ' − ' + v.eaten + ' = ' + left + ' cái.',
            'Step 2: ' + total + ' − ' + v.eaten + ' = ' + left + ' cakes.')
        ];
        if ((v.boxes === 3 && v.eaten === 4) || (v.boxes === 4 && v.eaten === 10)) {
          lines.push(B('Ca 3 hộp ăn 4 cái và ca 4 hộp ăn 10 cái đều còn 14 cái, dù số hộp và tổng ban đầu khác nhau.',
            'Both 3 boxes minus 4 and 4 boxes minus 10 leave 14 cakes, even though box counts and totals differ.'));
        }
        return lines;
      }
    },
    explain: {
      title: B('Tìm số trung gian mà câu hỏi cần trước', 'Find the intermediate number needed first'),
      lines: [
        B('Không cộng 6 cái với 4 hộp vì hai số chỉ hai đại lượng khác nhau: 4 hộp, mỗi hộp 6 cái là 6 × 4 = 24 cái.',
          'Do not add 6 cakes and 4 boxes because they count different things: 4 boxes of 6 cakes make 6 × 4 = 24 cakes.'),
        B('Với bài hai bước, cần tìm số trung gian mà câu hỏi cần (ở đây là tổng số bánh) rồi mới làm bước sau.',
          'In a two-step problem, find the intermediate number needed by the question (here, total cakes) before the next step.'),
        B('Bước đầu là nhân, cộng hay trừ còn tùy câu hỏi của từng bài, không có một phép tính cố định cho mọi bài.',
          'Whether the first step is multiplying, adding, or subtracting depends on the question, not a single fixed operation.')
      ],
      limit: B('Bài giả sử mỗi hộp có đúng 6 cái bánh và các cái đã ăn đều lấy từ các hộp này.',
        'This problem assumes each box holds exactly 6 cakes and the eaten cakes come from these boxes.')
    },
    transfer: [
      {
        id: 'xp-tc-left',
        question: B('Có 5 túi cam, mỗi túi 8 quả (số giả sử). Cửa hàng bán đi 12 quả. Hỏi còn lại bao nhiêu quả cam?',
          'There are 5 bags of oranges, 8 oranges each (simulated). The shop sells 12 oranges. How many oranges are left?'),
        options: [
          { text: B('28 quả', '28 oranges') },
          { text: B('1 quả', '1 orange'),
            hint: B('Con vừa cộng số túi với số quả trong một túi thay vì tìm tổng số cam của 5 túi. Hãy tìm tổng số cam trước rồi mới trừ.',
              'You added the number of bags and oranges per bag instead of finding the total oranges. Find the total first, then subtract.') },
          { text: B('40 quả', '40 oranges'),
            hint: B('Đây mới là tổng số cam lúc đầu ở bước một. Con còn bước thứ hai là bớt đi số cam đã bán.',
              'That is only the starting total from step one. Do the second step to take away the oranges sold.') },
          { text: B('52 quả', '52 oranges'),
            hint: B('Cửa hàng bán đi nghĩa là số cam giảm bớt, không phải tăng thêm. Con xem lại phép tính ở bước thứ hai.',
              'Selling oranges means fewer remain, not more. Check the operation in the second step.') }
        ],
        correct: 0,
        proof: B('Bước 1 tìm tổng số cam: 8 × 5 = 40 quả. Bước 2 tìm số cam còn lại: 40 − 12 = 28 quả.',
          'Step 1 total oranges: 8 × 5 = 40. Step 2 remaining oranges: 40 − 12 = 28.')
      },
      {
        id: 'xp-tc-error',
        question: B('Tí giải bài: "Có 3 hàng ghế, mỗi hàng 7 ghế, kê thêm 4 ghế nữa. Có tất cả bao nhiêu ghế?" Tí viết: "7 + 3 + 4 = 14 ghế." Nhận xét nào đúng?',
          'Ti solves: "There are 3 rows of 7 chairs, and 4 more chairs are added. How many chairs in all?" Ti writes: "7 + 3 + 4 = 14 chairs." Which statement is right?'),
        options: [
          { text: B('Sai, cần tìm số ghế của 3 hàng trước là 21 ghế rồi cộng 4, được 25 ghế',
            'Wrong, find the chairs in 3 rows first as 21 chairs, then add 4 to get 25 chairs') },
          { text: B('Đúng, lấy 7 cộng 3 rồi cộng thêm 4 ghế thì được tất cả 14 ghế',
            'Right, adding 7 and 3 and 4 more chairs gives 14 chairs in all'),
            hint: B('Có 3 hàng, mỗi hàng 7 ghế chứ không phải một hàng 7 ghế cộng thêm 3 ghế. Hãy tìm tổng số ghế của 3 hàng trước.',
              'There are 3 rows of 7 chairs, not 7 chairs plus 3 chairs. Find the total in 3 rows first.') },
          { text: B('Sai, cần tìm số ghế của 3 hàng trước là 21 ghế rồi trừ 4, được 17 ghế',
            'Wrong, find the chairs in 3 rows first as 21 chairs, then subtract 4 to get 17 chairs'),
            hint: B('Đề bài nói "kê thêm 4 ghế nữa" nên tổng số ghế tăng lên, không phải bớt đi.',
              'The problem says 4 more chairs are added, so the total increases rather than decreases.') },
          { text: B('Sai, cần cộng 7 với 4 trước là 11 ghế rồi nhân 3, được 33 ghế',
            'Wrong, add 7 and 4 first as 11 chairs, then multiply by 3 to get 33 chairs'),
            hint: B('Chỉ kê thêm 4 ghế tất cả, không phải mỗi hàng đều kê thêm 4 ghế. Hãy tìm số ghế của 3 hàng trước.',
              'Only 4 chairs are added in total, not 4 per row. Find the chairs in 3 rows first.') }
        ],
        correct: 0,
        proof: B('Bước 1 tìm số ghế của 3 hàng: 7 × 3 = 21 ghế. Bước 2 cộng thêm 4 ghế: 21 + 4 = 25 ghế.',
          'Step 1 chairs in 3 rows: 7 × 3 = 21. Step 2 add 4 chairs: 21 + 4 = 25.')
      },
      {
        id: 'xp-tc-plan',
        question: B('Mẹ có 50 000 đồng, mua 3 quyển vở, mỗi quyển 8 000 đồng. Hỏi mẹ còn lại bao nhiêu tiền? Bước đầu tiên nên làm gì?',
          'Mum has 50 000 VND and buys 3 notebooks at 8 000 VND each. How much money is left? What should be the first step?'),
        options: [
          { text: B('Tìm số tiền mua 3 quyển vở', 'Find the cost of 3 notebooks') },
          { text: B('Lấy 50 000 trừ 8 000 rồi nhân 3', 'Subtract 8 000 from 50 000 then multiply by 3'),
            hint: B('Mẹ trả tiền cho cả 3 quyển vở rồi mới tính tiền còn lại, không nhân số tiền còn lại lên 3 lần.',
              'Mum pays for all 3 notebooks before finding what is left, rather than multiplying the remainder by 3.') },
          { text: B('Cộng 50 000 với 3', 'Add 50 000 and 3'),
            hint: B('50 000 là số tiền còn 3 là số quyển vở, hai số khác đơn vị không cộng thẳng với nhau được.',
              '50 000 is money while 3 is the number of notebooks; different quantities cannot be added directly.') },
          { text: B('Lấy 50 000 chia 3', 'Divide 50 000 by 3'),
            hint: B('Đề bài không chia đều 50 000 đồng cho 3 người mà mua 3 quyển vở có giá mỗi quyển đã biết.',
              'The problem does not split 50 000 VND equally into 3 parts; each notebook has a known price.') }
        ],
        correct: 0,
        proof: B('Muốn biết mẹ còn bao nhiêu tiền, bước đầu tìm số tiền mua 3 quyển vở (8 000 × 3 = 24 000 đồng), rồi lấy 50 000 − 24 000 = 26 000 đồng.',
          'First find the cost of 3 notebooks (8 000 × 3 = 24 000 VND), then subtract from 50 000 VND to get 26 000 VND.')
      }
    ],
    done: B('Với bài toán hai bước, cần tìm số trung gian mà câu hỏi cần trước rồi mới làm bước sau. Bước đầu dùng phép tính nào là tùy từng bài.',
      'In a two-step problem, find the intermediate number needed first, then do the second step. Which operation comes first depends on the problem.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
