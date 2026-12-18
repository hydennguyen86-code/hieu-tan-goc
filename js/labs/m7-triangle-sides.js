/* Phòng thử · Toán 7 · m7-triangle-sides · kỹ năng tri-ineq (Lô PT-1).
 * Three sticks: fixed a = 3 cm, b in {4, 5} cm, c in 1..8 cm at fixed scale 32 px/cm.
 * Guide arcs of radius a (from left end) and b (from right end) show triangle / flat / gap states.
 * Strictly triangle inequality only (no Pythagorean theorem).
 * Question ids xp-ti-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 7 Kết nối tri thức (bài Quan hệ giữa ba cạnh của một tam giác); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var COL_A = '#c2410c', COL_B = '#2563eb', COL_C = '#153b39', OK_FILL = '#dcfce7', GAP_C = '#dc2626', FLAT_C = '#b45309';
  var A_FIXED = 3, SCALE = 32, YBASE = 196;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }

  function classify(a, b, c) {
    var diff = Math.abs(a - b);
    var sum = a + b;
    if (c > diff && c < sum) return 'triangle';
    if (c === diff || c === sum) return 'flat';
    return 'gap';
  }

  function drawScene(a, b, c) {
    var state = classify(a, b, c);
    var xA = 200 - (c * SCALE) / 2;
    var xB = 200 + (c * SCALE) / 2;
    var rA = a * SCALE;
    var rB = b * SCALE;

    var s = '<defs><clipPath id="ti-clip"><rect x="12" y="38" width="376" height="168"/></clipPath></defs>';
    // Guide circles clipped to upper drawing box
    s += '<g clip-path="url(#ti-clip)">';
    s += '<circle cx="' + fmt(xA) + '" cy="' + YBASE + '" r="' + fmt(rA) + '" fill="none" stroke="' + COL_A + '" stroke-width="1.5" stroke-dasharray="5,5" opacity="0.55"/>';
    s += '<circle cx="' + fmt(xB) + '" cy="' + YBASE + '" r="' + fmt(rB) + '" fill="none" stroke="' + COL_B + '" stroke-width="1.5" stroke-dasharray="5,5" opacity="0.55"/>';
    s += '</g>';

    var statusVi, statusEn, statusFill;
    if (state === 'triangle') {
      var dx = (c * c + a * a - b * b) / (2 * c);
      var dy = Math.sqrt(Math.max(0, a * a - dx * dx));
      var xC = xA + dx * SCALE;
      var yC = YBASE - dy * SCALE;
      statusVi = 'Ghép được tam giác (' + a + ' + ' + b + ' > ' + c + ')';
      statusEn = 'Forms a triangle (' + a + ' + ' + b + ' > ' + c + ')';
      statusFill = '#15803d';
      s += '<g data-state="triangle">';
      s += '<polygon points="' + fmt(xA) + ',' + YBASE + ' ' + fmt(xB) + ',' + YBASE + ' ' + fmt(xC) + ',' + fmt(yC) + '" fill="' + OK_FILL + '" opacity="0.8"/>';
      s += '<line data-side="c" x1="' + fmt(xA) + '" y1="' + YBASE + '" x2="' + fmt(xB) + '" y2="' + YBASE + '" stroke="' + COL_C + '" stroke-width="4.5" stroke-linecap="round"/>';
      s += '<line data-side="a" x1="' + fmt(xA) + '" y1="' + YBASE + '" x2="' + fmt(xC) + '" y2="' + fmt(yC) + '" stroke="' + COL_A + '" stroke-width="4.5" stroke-linecap="round"/>';
      s += '<line data-side="b" x1="' + fmt(xB) + '" y1="' + YBASE + '" x2="' + fmt(xC) + '" y2="' + fmt(yC) + '" stroke="' + COL_B + '" stroke-width="4.5" stroke-linecap="round"/>';
      s += '<circle cx="' + fmt(xC) + '" cy="' + fmt(yC) + '" r="4.5" fill="' + INK + '"/>';
      s += '</g>';
    } else if (state === 'flat') {
      var isSum = c === a + b;
      statusVi = isSum ? ('Thẳng hàng (' + a + ' + ' + b + ' = ' + c + ')') : ('Thẳng hàng (' + b + ' − ' + a + ' = ' + c + ')');
      statusEn = isSum ? ('Flat line (' + a + ' + ' + b + ' = ' + c + ')') : ('Flat line (' + b + ' - ' + a + ' = ' + c + ')');
      statusFill = FLAT_C;
      s += '<g data-state="flat">';
      s += '<line data-side="c" x1="' + fmt(xA) + '" y1="' + (YBASE + 5) + '" x2="' + fmt(xB) + '" y2="' + (YBASE + 5) + '" stroke="' + COL_C + '" stroke-width="4.5" stroke-linecap="round"/>';
      if (isSum) {
        var xMeet = xA + rA;
        s += '<line data-side="a" x1="' + fmt(xA) + '" y1="' + (YBASE - 5) + '" x2="' + fmt(xMeet) + '" y2="' + (YBASE - 5) + '" stroke="' + COL_A + '" stroke-width="4.5" stroke-linecap="round"/>';
        s += '<line data-side="b" x1="' + fmt(xB) + '" y1="' + (YBASE - 5) + '" x2="' + fmt(xMeet) + '" y2="' + (YBASE - 5) + '" stroke="' + COL_B + '" stroke-width="4.5" stroke-linecap="round"/>';
        s += '<circle cx="' + fmt(xMeet) + '" cy="' + (YBASE - 5) + '" r="4.5" fill="' + FLAT_C + '"/>';
      } else {
        var xMeetL = xA - rA;
        s += '<line data-side="a" x1="' + fmt(xA) + '" y1="' + (YBASE - 6) + '" x2="' + fmt(xMeetL) + '" y2="' + (YBASE - 6) + '" stroke="' + COL_A + '" stroke-width="4.5" stroke-linecap="round"/>';
        s += '<line data-side="b" x1="' + fmt(xB) + '" y1="' + (YBASE - 16) + '" x2="' + fmt(xMeetL) + '" y2="' + (YBASE - 16) + '" stroke="' + COL_B + '" stroke-width="4.5" stroke-linecap="round"/>';
        s += '<circle cx="' + fmt(xMeetL) + '" cy="' + (YBASE - 11) + '" r="4.5" fill="' + FLAT_C + '"/>';
      }
      s += '</g>';
    } else {
      var tooLong = c > a + b;
      statusVi = tooLong ? ('Hở, không chạm (' + a + ' + ' + b + ' < ' + c + ')') : ('Không chạm: c quá ngắn (' + c + ' < ' + b + ' − ' + a + ')');
      statusEn = tooLong ? ('Gap: a + b too short (' + a + ' + ' + b + ' < ' + c + ')') : ('No contact: c too short (' + c + ' < ' + b + ' - ' + a + ')');
      statusFill = GAP_C;
      s += '<g data-state="gap">';
      s += '<line data-side="c" x1="' + fmt(xA) + '" y1="' + (YBASE + 5) + '" x2="' + fmt(xB) + '" y2="' + (YBASE + 5) + '" stroke="' + COL_C + '" stroke-width="4.5" stroke-linecap="round"/>';
      if (tooLong) {
        var xEndA = xA + rA;
        var xEndB = xB - rB;
        s += '<line data-side="a" x1="' + fmt(xA) + '" y1="' + (YBASE - 6) + '" x2="' + fmt(xEndA) + '" y2="' + (YBASE - 6) + '" stroke="' + COL_A + '" stroke-width="4.5" stroke-linecap="round"/>';
        s += '<line data-side="b" x1="' + fmt(xB) + '" y1="' + (YBASE - 6) + '" x2="' + fmt(xEndB) + '" y2="' + (YBASE - 6) + '" stroke="' + COL_B + '" stroke-width="4.5" stroke-linecap="round"/>';
        s += '<line x1="' + fmt(xEndA) + '" y1="' + (YBASE - 6) + '" x2="' + fmt(xEndB) + '" y2="' + (YBASE - 6) + '" stroke="' + GAP_C + '" stroke-width="2.5" stroke-dasharray="4,3"/>';
      } else {
        s += '<line data-side="a" x1="' + fmt(xA) + '" y1="' + (YBASE - 7) + '" x2="' + fmt(xA - rA) + '" y2="' + (YBASE - 7) + '" stroke="' + COL_A + '" stroke-width="4.5" stroke-linecap="round"/>';
        s += '<line data-side="b" x1="' + fmt(xB) + '" y1="' + (YBASE - 18) + '" x2="' + fmt(xB - rB) + '" y2="' + (YBASE - 18) + '" stroke="' + COL_B + '" stroke-width="4.5" stroke-linecap="round"/>';
      }
      s += '</g>';
    }

    s += '<circle cx="' + fmt(xA) + '" cy="' + YBASE + '" r="4" fill="' + COL_C + '"/>';
    s += '<circle cx="' + fmt(xB) + '" cy="' + YBASE + '" r="4" fill="' + COL_C + '"/>';
    s += T(200, 26, statusVi, statusEn, { size: 19, weight: 700, fill: statusFill, anchor: 'middle' });
    s += T(200, 232, 'a = ' + a + ' cm  ·  b = ' + b + ' cm  ·  c = ' + c + ' cm',
      'a = ' + a + ' cm  ·  b = ' + b + ' cm  ·  c = ' + c + ' cm',
      { size: 18, weight: 700, fill: MUTED, anchor: 'middle' });
    return svg(400, 248, s);
  }

  function drawBaseSticks() {
    var s = T(200, 28, 'Ba que rời đúng tỉ lệ', 'Three separate sticks to scale', { size: 19, weight: 700, fill: INK, anchor: 'middle' });
    var items = [
      { y: 74, len: 3, col: COL_A, vi: 'a = 3 cm', en: 'a = 3 cm' },
      { y: 126, len: 4, col: COL_B, vi: 'b = 4 cm', en: 'b = 4 cm' },
      { y: 178, len: 8, col: COL_C, vi: 'c = 8 cm', en: 'c = 8 cm' }
    ];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var x2 = 122 + it.len * SCALE;
      s += T(22, it.y + 6, it.vi, it.en, { size: 18, weight: 700, fill: it.col, anchor: 'start' });
      s += '<line x1="122" y1="' + it.y + '" x2="' + x2 + '" y2="' + it.y + '" stroke="' + it.col + '" stroke-width="6" stroke-linecap="round"/>';
    }
    return svg(400, 210, s);
  }

  KL.labs.define({
    lesson: 'm7-triangle-sides',
    skill: 'tri-ineq',
    minutes: [1, 3, 2],
    use: B('Thử đổi độ dài que đáy và một que bên để thấy khi nào hai cung tròn cắt nhau tạo thành tam giác.',
      'Change the base stick and one side stick to see when the two arcs intersect to form a triangle.'),
    hero: {
      tag: B('Ba que gỗ', 'Three wooden sticks'),
      question: B('Ba que dài 3 cm, 4 cm và 8 cm có ghép được một tam giác không?',
        'Can three sticks of 3 cm, 4 cm, and 8 cm form a triangle?'),
      lead: B('Con thử kéo độ dài que đáy c để xem khi nào hai đầu que a và b chạm nhau thành đỉnh nhé!',
        'Adjust the base stick c to see when the tips of sticks a and b meet at an apex!')
    },
    base: {
      text: B('Có ba que thẳng dài 3 cm, 4 cm và 8 cm vẽ đúng tỉ lệ. Thử đặt hai đầu que 3 cm và 4 cm vào hai đầu que 8 cm.',
        'Three straight sticks measure 3 cm, 4 cm, and 8 cm to scale. Try attaching the 3 cm and 4 cm sticks to the ends of the 8 cm stick.'),
      draw: drawBaseSticks,
      alt: B('Ba que vẽ đúng tỉ lệ: 3 cm, 4 cm và 8 cm xếp song song theo chiều ngang.',
        'Three sticks drawn to scale: 3 cm, 4 cm, and 8 cm stacked horizontally.')
    },
    predict: {
      question: B('Với ba que 3 cm, 4 cm và 8 cm, con đoán có ghép được tam giác không?',
        'With sticks of 3 cm, 4 cm, and 8 cm, can you form a triangle?'),
      options: [
        B('Không ghép được', 'Cannot form a triangle'),
        B('Ghép được', 'Can form a triangle'),
        B('Chỉ ghép được nếu đặt que 8 cm ở giữa', 'Only if the 8 cm stick is placed in the middle')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi que đáy c và que phải b (giữ a = 3 cm)', 'Change base c and right stick b (keep a = 3 cm)'),
      keep: B('Giữ cố định que trái a = 3 cm và giữ nguyên tỉ lệ vẽ cho mọi que.',
        'Keep the left stick fixed at a = 3 cm and keep one drawing scale for every stick.'),
      controls: [
        {
          id: 'c', kind: 'range',
          label: B('Độ dài que đáy c (cm)', 'Base stick length c (cm)'),
          values: [1, 2, 3, 4, 5, 6, 7, 8], start: 8,
          text: function (c) { return B(c + ' cm', c + ' cm'); },
          spec: {
            change: B('độ dài que đáy c', 'length of base stick c'),
            unit: B('cm', 'cm'),
            range: B('số nguyên từ 1 đến 8 cm', 'whole numbers 1 to 8 cm'),
            keep: B('que trái a = 3 cm, que phải b và tỉ lệ vẽ', 'left stick a = 3 cm, right stick b, and drawing scale'),
            rule: B('chỉ ghép được tam giác khi |a − b| < c < a + b', 'a triangle forms only when |a - b| < c < a + b')
          }
        },
        {
          id: 'b', kind: 'choice',
          label: B('Độ dài que phải b (cm)', 'Right stick length b (cm)'),
          values: [4, 5], start: 4,
          text: function (b) { return B(b + ' cm', b + ' cm'); },
          spec: {
            change: B('độ dài que phải b', 'length of right stick b'),
            unit: B('cm', 'cm'),
            range: B('4 cm hoặc 5 cm', '4 cm or 5 cm'),
            keep: B('que trái a = 3 cm và que đáy c', 'left stick a = 3 cm and base stick c'),
            rule: B('đổi b làm dịch chuyển cả hai mốc hiệu |a − b| và tổng a + b', 'changing b shifts both bounds |a - b| and a + b')
          }
        }
      ],
      draw: function (v) { return drawScene(A_FIXED, v.b, v.c); },
      alt: function (v) {
        var st = classify(A_FIXED, v.b, v.c);
        var vi = st === 'triangle' ? 'ghép thành tam giác' : (st === 'flat' ? 'nằm thẳng hàng' : 'không cắt nhau');
        var en = st === 'triangle' ? 'form a triangle' : (st === 'flat' ? 'lie collinearly' : 'do not meet');
        return B('Ba que dài 3 cm, ' + v.b + ' cm và ' + v.c + ' cm: ' + vi + '.',
          'Three sticks of 3 cm, ' + v.b + ' cm, and ' + v.c + ' cm: ' + en + '.');
      },
      readout: function (v) {
        var diff = Math.abs(A_FIXED - v.b), sum = A_FIXED + v.b;
        var st = classify(A_FIXED, v.b, v.c);
        var line1 = st === 'triangle'
          ? B('Đạt: ' + diff + ' < ' + v.c + ' < ' + sum + ' nên ghép được tam giác.',
              'Valid: ' + diff + ' < ' + v.c + ' < ' + sum + ', so a triangle forms.')
          : (st === 'flat'
              ? B('Thẳng hàng: c đúng bằng mốc ' + diff + ' hoặc ' + sum + ', không có đỉnh thứ ba.',
                  'Flat line: c hits the exact boundary (' + diff + ' or ' + sum + '), with no apex.')
              : B('Không ghép được: c nằm ngoài khoảng (' + diff + ', ' + sum + ').',
                  'No triangle: c lies outside the open interval (' + diff + ', ' + sum + ').'));
        return [
          line1,
          B('Với a = 3 cm và b = ' + v.b + ' cm, que c phải lớn hơn ' + diff + ' cm và nhỏ hơn ' + sum + ' cm.',
            'With a = 3 cm and b = ' + v.b + ' cm, stick c must be greater than ' + diff + ' cm and less than ' + sum + ' cm.')
        ];
      }
    },
    explain: {
      title: B('Tổng hai cạnh phải lớn hơn hẳn cạnh thứ ba', 'The sum of two sides must strictly exceed the third'),
      lines: [
        B('Khi 3 + 4 = 7 < 8, hai que ngắn duỗi hết cỡ vẫn thiếu 1 cm nên không chạm được vào nhau.',
          'When 3 + 4 = 7 < 8, the two shorter sticks fully stretched still fall 1 cm short.'),
        B('Ngay cả khi tổng vừa bằng cạnh thứ ba (3 + 4 = 7), ba điểm vẫn nằm thẳng hàng chứ không tạo thành tam giác.',
          'Even when the sum equals the third side (3 + 4 = 7), the sticks lie in a flat line instead of a triangle.'),
        B('Điều kiện đủ và cần cho cạnh thứ ba c là |a − b| < c < a + b (cả hai dấu đều chặt, không có dấu bằng).',
          'The third side c must satisfy |a - b| < c < a + b, with strict inequalities on both ends.')
      ],
      limit: B('Bất đẳng thức tam giác chỉ xét ba đoạn thẳng trên mặt phẳng; khi độ dài đúng bằng tổng hoặc hiệu thì ba đỉnh thẳng hàng.',
        'The triangle inequality applies to straight segments in a plane; equality at either bound produces three collinear points.')
    },
    transfer: [
      {
        id: 'xp-ti-valid',
        question: B('Bộ ba độ dài nào dưới đây ghép được thành một tam giác?',
          'Which set of three lengths below can form a triangle?'),
        options: [
          { text: B('5 cm, 6 cm và 10 cm', '5 cm, 6 cm, and 10 cm') },
          { text: B('5 cm, 6 cm và 11 cm (tổng hai cạnh bằng cạnh kia)', '5 cm, 6 cm, and 11 cm (sum equals third side)'),
            hint: B('Khi 5 + 6 đúng bằng 11, hai cạnh ngắn duỗi thẳng vừa khít cạnh 11 cm. Như vậy có tạo được góc nhô lên không?',
              'When 5 + 6 equals 11 exactly, the two shorter sticks lie flat along the 11 cm stick. Can they lift to form a corner?') },
          { text: B('4 cm, 5 cm và 10 cm', '4 cm, 5 cm, and 10 cm'),
            hint: B('Thử cộng hai cạnh ngắn hơn là 4 và 5 rồi so với cạnh dài nhất là 10.',
              'Add the two shorter lengths 4 and 5 and compare with the longest length 10.') },
          { text: B('3 cm, 4 cm và 9 cm', '3 cm, 4 cm, and 9 cm'),
            hint: B('Cộng 3 với 4 xem có vượt qua 9 được không.',
              'Add 3 and 4 to check whether they exceed 9.') }
        ],
        correct: 0,
        proof: B('Bộ 5, 6, 10 cm có 5 + 6 = 11 > 10 nên ghép được. Bộ 5, 6, 11 cm có 5 + 6 = 11, chỉ bằng cạnh kia; còn 4 + 5 < 10 và 3 + 4 < 9.',
          '5, 6, 10 cm works since 5 + 6 = 11 > 10. For 5, 6, 11 cm the sum only equals 11; 4 + 5 < 10 and 3 + 4 < 9.')
      },
      {
        id: 'xp-ti-range',
        question: B('Hai cạnh của một tam giác dài 4 cm và 9 cm. Độ dài cạnh thứ ba có thể là số nào dưới đây?',
          'Two sides of a triangle measure 4 cm and 9 cm. Which length below can be the third side?'),
        options: [
          { text: B('8 cm', '8 cm') },
          { text: B('5 cm (bằng hiệu 9 trừ 4)', '5 cm (equal to 9 minus 4)'),
            hint: B('Nếu cạnh thứ ba là 5 cm thì 4 + 5 đúng bằng 9: ba đoạn có tạo được đỉnh tam giác không hay bị bẹp thẳng hàng?',
              'If the third side is 5 cm, then 4 + 5 equals 9 exactly: do the segments form a triangle or collapse flat?') },
          { text: B('13 cm (bằng tổng 9 cộng 4)', '13 cm (equal to 9 plus 4)'),
            hint: B('Cạnh thứ ba phải nhỏ hơn hẳn tổng 4 + 9 chứ không được bằng.',
              'The third side must be strictly less than 4 + 9, not equal to it.') },
          { text: B('15 cm', '15 cm'),
            hint: B('So sánh 15 cm với tổng 4 + 9 = 13 cm.',
              'Compare 15 cm against the sum 4 + 9 = 13 cm.') }
        ],
        correct: 0,
        proof: B('Cạnh thứ ba phải thỏa 9 − 4 < c < 9 + 4, tức 5 < c < 13. Trong bốn số chỉ có 8 nằm trong khoảng này.',
          'The third side must satisfy 9 - 4 < c < 9 + 4, so 5 < c < 13. Only 8 lies in this interval.')
      },
      {
        id: 'xp-ti-counter',
        question: B('Nam nói: «Chỉ cần ba que khác độ dài và mỗi que ngắn hơn 10 cm là chắc chắn ghép được tam giác.» Bộ ba nào chứng tỏ Nam nói sai?',
          'Nam says: "Any three sticks of different lengths, each shorter than 10 cm, always form a triangle." Which triple proves Nam wrong?'),
        options: [
          { text: B('2 cm, 3 cm và 8 cm', '2 cm, 3 cm, and 8 cm') },
          { text: B('4 cm, 5 cm và 7 cm (cả ba đều dưới 10 cm)', '4 cm, 5 cm, and 7 cm (all under 10 cm)'),
            hint: B('Kiểm tra tổng hai cạnh ngắn: 4 + 5 = 9 lớn hơn 7 nên bộ này vẫn ghép được tam giác, không bác bỏ được câu của Nam.',
              'Check the two shorter sides: 4 + 5 = 9 > 7, so this triple forms a triangle and does not refute Nam.') },
          { text: B('3 cm, 4 cm và 12 cm', '3 cm, 4 cm, and 12 cm'),
            hint: B('Bộ này không ghép được tam giác, nhưng que 12 cm có thỏa điều kiện «mỗi que ngắn hơn 10 cm» mà Nam đặt ra không?',
              'This triple cannot form a triangle, but does the 12 cm stick satisfy Nam\'s condition that every stick is shorter than 10 cm?') },
          { text: B('5 cm, 6 cm và 8 cm', '5 cm, 6 cm, and 8 cm'),
            hint: B('Vì 5 + 6 = 11 > 8 nên bộ này ghép được tam giác, không phải phản ví dụ.',
              'Since 5 + 6 = 11 > 8, this triple forms a triangle rather than a counterexample.') }
        ],
        correct: 0,
        proof: B('Bộ 2 cm, 3 cm, 8 cm thỏa đủ điều kiện Nam nêu (khác nhau, đều dưới 10 cm) nhưng 2 + 3 = 5 < 8 nên không ghép được tam giác.',
          'The triple 2, 3, 8 cm meets Nam\'s premise (distinct and all under 10 cm) yet fails because 2 + 3 = 5 < 8.')
      }
    ],
    done: B('Ba đoạn a, b, c ghép thành tam giác khi và chỉ khi |a − b| < c < a + b; khi có dấu bằng, ba đỉnh thẳng hàng.',
      'Three segments a, b, c form a triangle if and only if |a - b| < c < a + b; equality only makes a flat line.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
