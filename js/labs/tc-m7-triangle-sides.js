/* Con thử làm thầy cô · Toán 7 · m7-triangle-sides · kỹ năng tri-ineq (Lô TC-2, Đợt A).
 * Minh says: "any three line segments can be joined end-to-end to form a triangle".
 * Predict answer: "Chỉ đúng khi..." (only right when the two shorter segments add up to more than the longest).
 * Base stick stays fixed at c = 8 cm; child picks a in {2, 3, 4, 5} cm and b in {3, 4, 5} cm (12 pairs, start a = 5, b = 5
 * forms a triangle so start is not a counterexample). Counterexamples (9 pairs): 6 gaps (a + b < 8) and 3 flat lines (a + b = 8).
 * Special cases (3 pairs): (4, 5), (5, 4), (5, 5) where a + b > 8.
 * Cách vẽ cung compa và tam giác từ 3 cạnh chép và chỉnh từ js/labs/m7-triangle-sides.js (cố định đáy c = 8 cm, tỉ lệ 34 px/cm).
 * Question ids xp-tc-ti-* are new and appear in no lesson or existing lab.
 * Nguồn tham khảo: đề xuất TC-1 (PHONG-THU/TC-1/DE-XUAT-THAY-CO.md, 18/12/2026), khuôn mẫu REPO-GOC/js/labs/tc-m3-perimeter-area.js
 * (commit 8f71218), SGK Toán 7 Kết nối tri thức (Bài 33 Quan hệ giữa ba cạnh của một tam giác); lời, số và câu hỏi tự biên soạn.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var COL_A = '#c2410c', COL_B = '#2563eb', COL_C = '#153b39', OK_FILL = '#dcfce7', GAP_C = '#dc2626', FLAT_C = '#b45309';
  var C_FIXED = 8, SCALE = 34, YBASE = 192;

  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function classify(a, b) {
    var sum = a + b;
    if (sum > C_FIXED) return 'triangle';
    if (sum === C_FIXED) return 'flat';
    return 'gap';
  }
  function drawBase() {
    var s = T(200, 28, 'Ba đoạn thẳng rời nhau', 'Three separate line segments', { size: 19, weight: 700, fill: INK });
    var items = [
      { y: 80, len: 5, col: COL_A, vi: 'a = 5 cm', en: 'a = 5 cm' },
      { y: 132, len: 5, col: COL_B, vi: 'b = 5 cm', en: 'b = 5 cm' },
      { y: 184, len: 8, col: COL_C, vi: 'c = 8 cm', en: 'c = 8 cm' }
    ];
    for (var i = 0; i < items.length; i++) {
      var it = items[i], x1 = 112, x2 = x1 + it.len * SCALE;
      s += T(18, it.y + 6, it.vi, it.en, { size: 18, weight: 700, fill: it.col, anchor: 'start' });
      s += '<line data-base="' + i + '" x1="' + x1 + '" y1="' + it.y + '" x2="' + x2 + '" y2="' + it.y + '" stroke="' + it.col + '" stroke-width="6" stroke-linecap="round"/>';
    }
    return svg(400, 218, s);
  }
  function drawScene(a, b) {
    var c = C_FIXED, state = classify(a, b);
    var xA = 200 - (c * SCALE) / 2, xB = 200 + (c * SCALE) / 2;
    var rA = a * SCALE, rB = b * SCALE;

    var s = '<defs><clipPath id="tc-ti-clip"><rect x="12" y="54" width="376" height="150"/></clipPath></defs>';
    s += '<g clip-path="url(#tc-ti-clip)">';
    s += '<circle cx="' + fmt(xA) + '" cy="' + YBASE + '" r="' + fmt(rA) + '" fill="none" stroke="' + COL_A + '" stroke-width="1.5" stroke-dasharray="5,5" opacity="0.55"/>';
    s += '<circle cx="' + fmt(xB) + '" cy="' + YBASE + '" r="' + fmt(rB) + '" fill="none" stroke="' + COL_B + '" stroke-width="1.5" stroke-dasharray="5,5" opacity="0.55"/>';
    s += '</g>';

    var statusVi, statusEn, statusFill;
    if (state === 'triangle') {
      var dx = (c * c + a * a - b * b) / (2 * c);
      var dy = Math.sqrt(Math.max(0, a * a - dx * dx));
      var xC = xA + dx * SCALE, yC = YBASE - dy * SCALE;
      statusVi = 'Ghép được tam giác (' + a + ' + ' + b + ' > ' + c + ')';
      statusEn = 'Forms a triangle (' + a + ' + ' + b + ' > ' + c + ')';
      statusFill = '#15803d';
      s += '<g data-state="triangle">';
      s += '<polygon points="' + fmt(xA) + ',' + YBASE + ' ' + fmt(xB) + ',' + YBASE + ' ' + fmt(xC) + ',' + fmt(yC) + '" fill="' + OK_FILL + '" opacity="0.8"/>';
      s += '<line data-side="c" x1="' + fmt(xA) + '" y1="' + YBASE + '" x2="' + fmt(xB) + '" y2="' + YBASE + '" stroke="' + COL_C + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<line data-side="a" x1="' + fmt(xA) + '" y1="' + YBASE + '" x2="' + fmt(xC) + '" y2="' + fmt(yC) + '" stroke="' + COL_A + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<line data-side="b" x1="' + fmt(xB) + '" y1="' + YBASE + '" x2="' + fmt(xC) + '" y2="' + fmt(yC) + '" stroke="' + COL_B + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<circle cx="' + fmt(xC) + '" cy="' + fmt(yC) + '" r="4.5" fill="' + INK + '"/>';
      s += '</g>';
    } else if (state === 'flat') {
      var xMeet = xA + rA;
      statusVi = 'Thẳng hàng (' + a + ' + ' + b + ' = ' + c + ')';
      statusEn = 'Collinear (' + a + ' + ' + b + ' = ' + c + ')';
      statusFill = FLAT_C;
      s += '<g data-state="flat">';
      s += '<line data-side="c" x1="' + fmt(xA) + '" y1="' + (YBASE + 5) + '" x2="' + fmt(xB) + '" y2="' + (YBASE + 5) + '" stroke="' + COL_C + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<line data-side="a" x1="' + fmt(xA) + '" y1="' + (YBASE - 5) + '" x2="' + fmt(xMeet) + '" y2="' + (YBASE - 5) + '" stroke="' + COL_A + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<line data-side="b" x1="' + fmt(xB) + '" y1="' + (YBASE - 5) + '" x2="' + fmt(xMeet) + '" y2="' + (YBASE - 5) + '" stroke="' + COL_B + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<circle cx="' + fmt(xMeet) + '" cy="' + (YBASE - 5) + '" r="4.5" fill="' + FLAT_C + '"/>';
      s += '</g>';
    } else {
      var xEndA = xA + rA, xEndB = xB - rB;
      statusVi = 'Hở ' + (c - a - b) + ' cm (' + a + ' + ' + b + ' < ' + c + ')';
      statusEn = 'Gap ' + (c - a - b) + ' cm (' + a + ' + ' + b + ' < ' + c + ')';
      statusFill = GAP_C;
      s += '<g data-state="gap">';
      s += '<line data-side="c" x1="' + fmt(xA) + '" y1="' + (YBASE + 5) + '" x2="' + fmt(xB) + '" y2="' + (YBASE + 5) + '" stroke="' + COL_C + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<line data-side="a" x1="' + fmt(xA) + '" y1="' + (YBASE - 6) + '" x2="' + fmt(xEndA) + '" y2="' + (YBASE - 6) + '" stroke="' + COL_A + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<line data-side="b" x1="' + fmt(xB) + '" y1="' + (YBASE - 6) + '" x2="' + fmt(xEndB) + '" y2="' + (YBASE - 6) + '" stroke="' + COL_B + '" stroke-width="5" stroke-linecap="round"/>';
      s += '<line data-gap="1" x1="' + fmt(xEndA) + '" y1="' + (YBASE - 6) + '" x2="' + fmt(xEndB) + '" y2="' + (YBASE - 6) + '" stroke="' + GAP_C + '" stroke-width="3" stroke-dasharray="4,3"/>';
      s += '</g>';
    }

    s += '<circle cx="' + fmt(xA) + '" cy="' + YBASE + '" r="4" fill="' + COL_C + '"/>';
    s += '<circle cx="' + fmt(xB) + '" cy="' + YBASE + '" r="4" fill="' + COL_C + '"/>';
    s += T(200, 24, statusVi, statusEn, { size: 18, weight: 700, fill: statusFill });
    s += T(200, 228, 'a = ' + a + ' cm  ·  b = ' + b + ' cm  ·  c = 8 cm',
      'a = ' + a + ' cm  ·  b = ' + b + ' cm  ·  c = 8 cm', { size: 18, weight: 700, fill: MUTED });
    return svg(400, 258, s);
  }

  KL.labs.define({
    id: 'tc-m7-triangle-sides', kind: 'teacher',
    lesson: 'm7-triangle-sides', skill: 'tri-ineq', minutes: [1, 3, 2],
    use: B('Giữ thanh đáy 8 cm và đổi hai thanh còn lại để tìm bộ ba đoạn không ghép được thành tam giác.',
      'Keep the 8 cm base and change the other two segments to find triples that cannot form a triangle.'),
    character: {
      name: B('Minh', 'Minh'),
      says: B('“Cứ lấy ba đoạn thẳng bất kì là ghép đầu chạm nhau thành một tam giác được.”',
        '“Any three line segments can be joined end-to-end to form a triangle.”')
    },
    hero: {
      tag: B('Con thử làm thầy cô', 'You be the teacher'),
      question: B('Minh nói cứ lấy ba đoạn thẳng bất kì là ghép được tam giác. Bạn ấy nói đúng không?',
        'Minh says any three line segments can form a triangle. Is that right?'),
      lead: B('Đổi độ dài hai thanh a và b trên thanh đáy 8 cm rồi kiểm tra nhé.',
        'Change the lengths of segments a and b on the 8 cm base to check.')
    },
    base: {
      text: B('Thanh đáy c giữ cố định 8 cm. Con tự chọn độ dài hai thanh a và b rồi thử ghép đầu chúng chạm nhau.',
        'The base segment c stays fixed at 8 cm. You choose the lengths of segments a and b and try joining their ends.'),
      draw: drawBase,
      alt: B('Ba đoạn thẳng rời nhau vẽ đúng tỉ lệ: a dài 5 cm, b dài 5 cm, c dài 8 cm.',
        'Three separate line segments drawn to scale: a is 5 cm, b is 5 cm, c is 8 cm.')
    },
    predict: {
      question: B('Minh nói đúng không?', 'Is Minh right?'),
      options: [
        B('Chỉ đúng khi tổng hai đoạn ngắn lớn hơn đoạn dài nhất', 'Only right when the two shorter segments add up to more than the longest'),
        B('Sai hoàn toàn: ba đoạn thẳng không bao giờ ghép được tam giác', 'Completely wrong: three line segments can never form a triangle'),
        B('Đúng: hễ có đủ ba đoạn thẳng là luôn ghép được tam giác', 'Right: having any three line segments is always enough for a triangle')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi độ dài thanh trái a và thanh phải b', 'Change left segment a and right segment b'),
      keep: B('Giữ cố định thanh đáy c = 8 cm và giữ một tỉ lệ vẽ cho cả ba đoạn.',
        'Keep the base fixed at c = 8 cm and keep one drawing scale for all three segments.'),
      controls: [
        {
          id: 'a', kind: 'range',
          label: B('Độ dài thanh trái a', 'Length of left segment a'),
          values: [2, 3, 4, 5], start: 5,
          text: function (x) { return B(x + ' cm', x + ' cm'); },
          spec: {
            change: B('độ dài thanh trái a', 'the length of left segment a'),
            unit: B('cm', 'cm'),
            range: B('từ 2 cm đến 5 cm', 'from 2 cm to 5 cm'),
            keep: B('thanh đáy c = 8 cm và thanh phải b', 'base c = 8 cm and right segment b'),
            rule: B('ghép được tam giác khi và chỉ khi tổng a + b lớn hơn hẳn 8 cm',
              'a triangle forms if and only if a + b is strictly greater than 8 cm')
          }
        },
        {
          id: 'b', kind: 'choice',
          label: B('Độ dài thanh phải b', 'Length of right segment b'),
          values: [3, 4, 5], start: 5,
          text: function (x) { return B(x + ' cm', x + ' cm'); },
          spec: {
            change: B('độ dài thanh phải b', 'the length of right segment b'),
            unit: B('cm', 'cm'),
            range: B('3 cm, 4 cm hoặc 5 cm', '3 cm, 4 cm, or 5 cm'),
            keep: B('thanh đáy c = 8 cm và thanh trái a', 'base c = 8 cm and left segment a'),
            rule: B('khi a + b = 8 cm ba đoạn nằm thẳng hàng; khi a + b < 8 cm hai đầu hở nhau',
              'when a + b = 8 cm the segments lie collinearly; when a + b < 8 cm a gap remains')
          }
        }
      ],
      /** Counterexample: a + b <= 8 (gap or collinear — cannot form a triangle). */
      counter: function (v) { return v.a + v.b <= C_FIXED; },
      /** Special case: a + b > 8 — forms a real triangle. */
      special: function (v) { return v.a + v.b > C_FIXED; },
      example: { a: 2, b: 4 },
      draw: function (v) { return drawScene(v.a, v.b); },
      alt: function (v) {
        var st = classify(v.a, v.b);
        var vi = st === 'triangle' ? 'ghép thành tam giác' : (st === 'flat' ? 'nằm thẳng hàng' : 'còn hở ' + (C_FIXED - v.a - v.b) + ' cm');
        var en = st === 'triangle' ? 'form a triangle' : (st === 'flat' ? 'lie collinearly' : 'leave a ' + (C_FIXED - v.a - v.b) + ' cm gap');
        return B('Ba đoạn thẳng ' + v.a + ' cm, ' + v.b + ' cm và 8 cm: ' + vi + '.',
          'Three segments of ' + v.a + ' cm, ' + v.b + ' cm, and 8 cm: ' + en + '.');
      },
      readout: function (v) {
        var sum = v.a + v.b, st = classify(v.a, v.b);
        var cmpVi = sum > C_FIXED ? 'lớn hơn 8 cm' : (sum === C_FIXED ? 'bằng 8 cm (ba đoạn thẳng hàng)' : 'nhỏ hơn 8 cm (hở ' + (C_FIXED - sum) + ' cm)');
        var cmpEn = sum > C_FIXED ? 'greater than 8 cm' : (sum === C_FIXED ? 'equal to 8 cm (collinear)' : 'less than 8 cm (' + (C_FIXED - sum) + ' cm gap)');
        return [
          B('Tổng hai đoạn ngắn: ' + v.a + ' + ' + v.b + ' = ' + sum + ' cm, ' + cmpVi + '.',
            'Sum of the two shorter segments: ' + v.a + ' + ' + v.b + ' = ' + sum + ' cm, ' + cmpEn + '.'),
          B(st === 'triangle' ? 'Hai cung tròn cắt nhau phía trên thanh đáy.' : (st === 'flat' ? 'Hai đầu chạm nhau ngay trên thanh đáy, không có đỉnh nhô lên.' : 'Hai cung tròn không chạm nhau.'),
            st === 'triangle' ? 'The two arcs cross above the base.' : (st === 'flat' ? 'The ends meet right on the base, with no apex above.' : 'The two arcs do not meet.'))
        ];
      }
    },
    explain: {
      title: B('Chỉ ghép được tam giác khi tổng hai đoạn ngắn lớn hơn hẳn đoạn dài nhất', 'A triangle forms only when the two shorter segments add up to more than the longest'),
      lines: [
        B('Với a = 2 cm, b = 4 cm và đáy c = 8 cm: 2 + 4 = 6 cm < 8 cm, còn hở 2 cm nên hai đầu không chạm nhau.',
          'With a = 2 cm, b = 4 cm, and base c = 8 cm: 2 + 4 = 6 cm < 8 cm, leaving a 2 cm gap.'),
        B('Ngay cả khi a = 3 cm, b = 5 cm (3 + 5 = 8 cm), ba đoạn nằm thẳng hàng chứ không tạo thành tam giác.',
          'Even when a = 3 cm and b = 5 cm (3 + 5 = 8 cm), the three segments lie collinearly and make no triangle.'),
        B('Chỉ khi a + b > 8 cm (như 5 cm, 5 cm, 8 cm) hai đoạn ngắn mới đủ dài để dựng thành đỉnh tam giác.',
          'Only when a + b > 8 cm (such as 5 cm, 5 cm, 8 cm) can the two shorter segments lift to form an apex.')
      ],
      limit: B('Tổng hai đoạn ngắn lớn hơn hẳn đoạn dài nhất là điều kiện vừa cần vừa đủ để ba đoạn thẳng ghép thành một tam giác trên mặt phẳng.',
        'The sum of the two shorter segments being strictly greater than the longest is both necessary and sufficient for three segments in a plane to form a triangle.')
    },
    transfer: [
      {
        id: 'xp-tc-ti-explain',
        question: B('Con giải thích lại cho Minh thế nào là đúng?', 'Which explanation should you give Minh?'),
        options: [
          { text: B('Ba đoạn thẳng chỉ ghép được tam giác khi tổng hai đoạn ngắn lớn hơn hẳn đoạn dài nhất.',
            'Three segments form a triangle only when the sum of the two shorter ones is strictly greater than the longest.') },
          { text: B('Chỉ cần tổng hai đoạn ngắn bằng đúng đoạn dài nhất là đủ để ghép thành một tam giác.',
            'Having the two shorter segments add up to exactly the longest is enough to form a triangle.'),
            hint: B('Con chọn a = 3 cm và b = 5 cm với đáy 8 cm trên mô hình xem ba đoạn tạo ra tam giác hay nằm thẳng hàng.',
              'Set a = 3 cm and b = 5 cm on the 8 cm base in the model to see whether they make a triangle or lie collinearly.') },
          { text: B('Chỉ cần có hai đoạn nào đó cộng lại lớn hơn đoạn còn lại là ba đoạn chắc chắn ghép được tam giác.',
            'As long as some pair of segments adds up to more than the remaining one, a triangle is guaranteed.'),
            hint: B('Với bộ 2 cm, 4 cm, 8 cm, ta có 4 + 8 = 12 > 2, nhưng con nhìn trên mô hình xem bộ đó có khép kín được không.',
              'For 2 cm, 4 cm, 8 cm, we have 4 + 8 = 12 > 2, yet check on the model whether those three segments close up.') }
        ],
        correct: 0,
        proof: B('Với đáy 8 cm: 2 + 4 < 8 bị hở, 3 + 5 = 8 nằm thẳng hàng, chỉ 4 + 5 > 8 mới ghép được tam giác.',
          'With an 8 cm base: 2 + 4 < 8 leaves a gap, 3 + 5 = 8 lies collinearly, and only 4 + 5 > 8 forms a triangle.')
      },
      {
        id: 'xp-tc-ti-cond',
        question: B('Với ba đoạn thẳng có độ dài a, b, c (c dài nhất), điều kiện nào vừa cần vừa đủ để ghép thành một tam giác?',
          'For three segments of lengths a, b, c (with c longest), which condition is both necessary and sufficient to form a triangle?'),
        options: [
          { text: B('Tổng a + b lớn hơn hẳn c', 'The sum a + b is strictly greater than c') },
          { text: B('Tổng a + b lớn hơn hoặc bằng c', 'The sum a + b is greater than or equal to c'),
            hint: B('Thử a = 4 cm, b = 4 cm với c = 8 cm trên mô hình: khi a + b đúng bằng c thì ba đoạn nằm thế nào?',
              'Try a = 4 cm, b = 4 cm with c = 8 cm on the model: when a + b equals c, how do the three segments lie?') },
          { text: B('Độ dài a và b khác nhau', 'Lengths a and b are different'),
            hint: B('Thử a = 5 cm, b = 5 cm rồi thử a = 2 cm, b = 4 cm trên mô hình: a và b khác nhau có giúp ghép được không?',
              'Try a = 5 cm, b = 5 cm and then a = 2 cm, b = 4 cm on the model: does having a and b different make a triangle?') },
          { text: B('Mỗi đoạn đều ngắn hơn 8 cm', 'Each segment is shorter than 8 cm'),
            hint: B('Xét bộ 2 cm, 3 cm, 7 cm: cả ba đoạn đều ngắn hơn 8 cm, nhưng tổng 2 + 3 so với 7 thế nào?',
              'Consider 2 cm, 3 cm, 7 cm: all three are under 8 cm, yet how does 2 + 3 compare with 7?') }
        ],
        correct: 0,
        proof: B('Khi a + b > c thì hai cung tròn cắt nhau tạo đỉnh tam giác; khi a + b = c thì thẳng hàng; khi a + b < c thì hở.',
          'When a + b > c the arcs intersect at an apex; when a + b = c they lie flat; when a + b < c there is a gap.')
      },
      {
        id: 'xp-tc-ti-wood',
        question: B('Khung gỗ tam giác đã có hai thanh dài 5 cm và 8 cm. Hùng lấy thêm thanh dài 13 cm, Lan lấy thêm thanh dài 11 cm. Ai ghép được thành tam giác?',
          'A wooden triangle frame already has bars of 5 cm and 8 cm. Hung picks a 13 cm bar and Lan picks an 11 cm bar. Who can form a triangle?'),
        options: [
          { text: B('Chỉ Lan ghép được', 'Only Lan can') },
          { text: B('Cả Hùng và Lan đều ghép được', 'Both Hung and Lan can'),
            hint: B('Với thanh 13 cm của Hùng, tính 5 + 8 rồi so với 13: bằng nhau có dựng được đỉnh tam giác không?',
              'For Hung\'s 13 cm bar, compare 5 + 8 with 13: when they are equal, can an apex lift off the base?') },
          { text: B('Chỉ Hùng ghép được', 'Only Hung can'),
            hint: B('So tổng 5 + 8 với thanh 11 cm của Lan và thanh 13 cm của Hùng xem bên nào có tổng lớn hơn hẳn cạnh dài nhất.',
              'Compare 5 + 8 against Lan\'s 11 cm bar and Hung\'s 13 cm bar to see which sum strictly beats the longest bar.') },
          { text: B('Cả hai bạn đều không ghép được', 'Neither of them can'),
            hint: B('Kiểm tra bộ 5 cm, 8 cm, 11 cm của Lan: tổng hai thanh ngắn là bao nhiêu so với thanh dài nhất 11 cm?',
              'Check Lan\'s triple 5 cm, 8 cm, 11 cm: how does the sum of the two shorter bars compare with 11 cm?') }
        ],
        correct: 0,
        proof: B('Lan có 5 + 8 = 13 > 11 nên ghép được tam giác. Hùng có 5 + 8 = 13 bằng đúng thanh thứ ba nên ba thanh nằm thẳng hàng.',
          'Lan has 5 + 8 = 13 > 11, which forms a triangle. Hung has 5 + 8 = 13 equal to the third bar, so the bars lie collinearly.')
      }
    ],
    done: B('Con đã chỉ cho Minh: ba đoạn thẳng chỉ ghép thành tam giác khi tổng hai đoạn ngắn lớn hơn hẳn đoạn dài nhất.',
      'You showed Minh: three segments form a triangle only when the two shorter ones add up to more than the longest.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
