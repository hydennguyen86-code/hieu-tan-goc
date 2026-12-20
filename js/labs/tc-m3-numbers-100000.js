/* Con thử làm thầy cô · Toán 3 · m3-numbers-100000 · kỹ năng n5-compare (Lô TC-2, Đợt B).
 * Cáo Nhỏ says: "Between two numbers, the one with more 9s is always larger."
 * Fixed number A = 19 999 (four 9s, ten-thousands digit 1). Control b in {9999, 14999, 18999, 20000, 30100}
 * (5 settings; start = 14 999 is not a counterexample).
 * Counterexamples: b = 20 000 (example) and b = 30 100 (zero 9s < four 9s, yet b > 19 999).
 * Special cases where A has more 9s AND A is larger: b = 14 999 and b = 18 999.
 * Question ids xp-tc-nc-* are new and appear in no lesson or existing lab.
 * Nguồn tham khảo: đề xuất TC-1 (PHONG-THU/TC-1/DE-XUAT-THAY-CO.md, mẫu 3, 18/12/2026), khuôn mẫu
 * REPO-GOC/js/labs/tc-m3-perimeter-area.js (commit 8f71218), SGK Toán 3 Kết nối tri thức (bài So sánh
 * các số trong phạm vi 100 000); lời, số và đồ hoạ tự biên soạn.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569', LINE = '#94a3b8';
  var NINE_BG = '#fef3c7', NINE_BD = '#d97706';
  var LEAD_BG = '#e0f2fe', LEAD_BD = '#0284c7';
  var COL_A = '#b07246', COL_B = '#0f766e';
  var FIXED_A = 19999;

  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function fmtNum(n) {
    var s = String(n);
    return s.length > 3 ? s.slice(0, s.length - 3) + ' ' + s.slice(s.length - 3) : s;
  }
  function count9(n) {
    var s = String(n), c = 0;
    for (var i = 0; i < s.length; i++) if (s.charAt(i) === '9') c++;
    return c;
  }
  function digits5(n) {
    var s = String(n);
    while (s.length < 5) s = ' ' + s;
    return s.split('');
  }
  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function drawRow(y, tag, num, rowColor) {
    var ds = digits5(num);
    var xStart = 54, cellW = 68, cellH = 38;
    var s = '<g data-row="' + tag + '" data-num="' + num + '" data-nines="' + count9(num) + '">';
    s += T(26, y + 26, tag.toUpperCase(), tag.toUpperCase(), { size: 22, weight: 700, fill: rowColor, anchor: 'middle' });
    for (var i = 0; i < 5; i++) {
      var x = xStart + i * cellW;
      var ch = ds[i];
      var isNine = ch === '9';
      var isLead = i === 0;
      var fill = isLead ? LEAD_BG : (isNine ? NINE_BG : '#ffffff');
      var stroke = isLead ? LEAD_BD : (isNine ? NINE_BD : LINE);
      var sw = (isLead || isNine) ? '2.2' : '1.5';
      s += '<rect x="' + x + '" y="' + y + '" width="' + (cellW - 8) + '" height="' + cellH + '" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
      if (ch !== ' ') {
        s += T(x + (cellW - 8) / 2, y + 26, ch, ch, { size: 22, weight: 700, fill: INK, anchor: 'middle' });
      }
    }
    return s + '</g>';
  }
  function scene(b) {
    var xStart = 54, cellW = 68;
    var heads = ['10 000', '1 000', '100', '10', '1'];
    var s = '';
    for (var i = 0; i < 5; i++) {
      var hx = xStart + i * cellW + (cellW - 8) / 2;
      s += T(hx, 26, heads[i], heads[i], { size: 20, weight: 700, fill: i === 0 ? LEAD_BD : MUTED, anchor: 'middle' });
    }
    s += drawRow(56, 'a', FIXED_A, COL_A);
    s += drawRow(112, 'b', b, COL_B);

    // Number line 0..40 000: A strictly above axis, B strictly below axis
    var lx0 = 36, lx1 = 364, ly = 216, maxV = 40000;
    function xOf(val) { return lx0 + (val / maxV) * (lx1 - lx0); }
    s += '<line data-axis="numberline" x1="' + lx0 + '" y1="' + ly + '" x2="' + lx1 + '" y2="' + ly + '" stroke="' + INK + '" stroke-width="2.5"/>';
    var ticks = [0, 10000, 20000, 30000, 40000];
    var tickLabels = ['0', '10k', '20k', '30k', '40k'];
    for (var t = 0; t < ticks.length; t++) {
      var tx = xOf(ticks[t]);
      s += '<line x1="' + fmt(tx) + '" y1="' + (ly - 6) + '" x2="' + fmt(tx) + '" y2="' + (ly + 6) + '" stroke="' + INK + '" stroke-width="2"/>';
      s += T(tx, ly + 78, tickLabels[t], tickLabels[t], { size: 20, weight: 700, fill: MUTED, anchor: 'middle' });
    }
    var xa = xOf(FIXED_A), xb = xOf(b);
    s += '<circle data-dot="a" data-val="' + FIXED_A + '" cx="' + fmt(xa) + '" cy="' + (ly - 11) + '" r="7" fill="' + COL_A + '" stroke="#fff" stroke-width="2"/>';
    s += T(xa, ly - 44, 'A', 'A', { size: 20, weight: 700, fill: COL_A, anchor: 'middle' });
    s += '<circle data-dot="b" data-val="' + b + '" cx="' + fmt(xb) + '" cy="' + (ly + 11) + '" r="7" fill="' + COL_B + '" stroke="#fff" stroke-width="2"/>';
    s += T(xb, ly + 36, 'B', 'B', { size: 20, weight: 700, fill: COL_B, anchor: 'middle' });

    var c9a = count9(FIXED_A), c9b = count9(b);
    s += T(200, 336, 'A: ' + c9a + ' chữ số 9 · B: ' + c9b + ' chữ số 9', 'A: ' + c9a + ' nines · B: ' + c9b + ' nines', { size: 20, weight: 700, fill: INK, anchor: 'middle' });
    return svg(400, 372, s);
  }
  function cmp(a, b) {
    return a < b ? B('bé hơn', 'smaller than') : a > b ? B('lớn hơn', 'greater than') : B('bằng', 'equal to');
  }

  KL.labs.define({
    id: 'tc-m3-numbers-100000', kind: 'teacher',
    lesson: 'm3-numbers-100000', skill: 'n5-compare', minutes: [1, 3, 2],
    use: B('Giữ nguyên số A = 19 999 (có bốn chữ số 9) rồi đổi số B trên bảng hàng và trục số để xem số nào lớn hơn.',
      'Keep A = 19 999 (four 9s) fixed and change B on the place-value chart and number line to see which is larger.'),
    character: {
      name: B('Cáo Nhỏ', 'Little Fox'),
      says: B('“Trong hai số, số nào có nhiều chữ số 9 hơn thì luôn lớn hơn.”',
        '“Between two numbers, the one with more 9s is always larger.”')
    },
    hero: {
      tag: B('Con thử làm thầy cô', 'You be the teacher'),
      question: B('Cáo Nhỏ nói số nào có nhiều chữ số 9 hơn thì luôn lớn hơn. Bạn ấy nói đúng không?',
        'Little Fox says the number with more 9s is always larger. Is that right?'),
      lead: B('Đổi số B rồi so với số A = 19 999 trên bảng hàng và trục số nhé.',
        'Change number B and compare it with A = 19 999 on the chart and number line.')
    },
    base: {
      text: B('Số A giữ cố định là 19 999, có tới bốn chữ số 9. Số B đang là 14 999, chỉ có ba chữ số 9. Con thử chọn các số B khác.',
        'Number A is fixed at 19 999 with four 9s. Number B starts at 14 999 with three 9s. Try choosing other values for B.'),
      draw: function () { return scene(14999); },
      alt: B('Bảng hàng và trục số so sánh A = 19 999 (bốn chữ số 9) với B = 14 999 (ba chữ số 9).',
        'Place-value chart and number line comparing A = 19 999 (four 9s) with B = 14 999 (three 9s).')
    },
    predict: {
      question: B('Cáo Nhỏ nói đúng không?', 'Is Little Fox right?'),
      options: [
        B('Sai: cần so từ hàng lớn nhất trước, không đếm chữ số 9', 'Wrong: compare from the largest place value first, not by counting 9s'),
        B('Đúng: chữ số 9 lớn nhất nên nhiều chữ số 9 thì số lớn hơn', 'Right: 9 is the largest digit so more 9s makes a bigger number'),
        B('Chỉ đúng khi cả hai số đều có năm chữ số bằng nhau', 'Only right when both numbers have five digits')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi số B để so với A = 19 999', 'Change number B to compare with A = 19 999'),
      keep: B('Giữ nguyên số A = 19 999 (bốn chữ số 9, chữ số hàng chục nghìn là 1).',
        'Keep A = 19 999 fixed (four 9s, ten-thousands digit 1).'),
      controls: [
        {
          id: 'b', kind: 'choice',
          label: B('Chọn số B', 'Pick number B'),
          values: [9999, 14999, 18999, 20000, 30100], start: 14999,
          text: function (b) { return B(fmtNum(b), fmtNum(b)); },
          spec: {
            change: B('số B đem so với A = 19 999', 'number B compared against A = 19 999'),
            unit: B('đơn vị', 'units'),
            range: B('9 999, 14 999, 18 999, 20 000 hoặc 30 100', '9 999, 14 999, 18 999, 20 000, or 30 100'),
            keep: B('số A = 19 999 trên bảng hàng và trục số 0 đến 40 000', 'A = 19 999 on the place-value chart and 0 to 40 000 number line'),
            rule: B('so số chữ số trước; nếu bằng nhau thì so từ hàng chục nghìn sang phải',
              'compare digit count first; if equal, compare from ten-thousands to the right')
          }
        }
      ],
      /** Counterexample: B has fewer 9s than A = 19 999, yet B is strictly larger than A. */
      counter: function (v) { return v.b > FIXED_A && count9(v.b) < count9(FIXED_A); },
      /** Special case: A has more 9s than B and A really is larger than B. */
      special: function (v) { return v.b < FIXED_A && count9(v.b) < count9(FIXED_A); },
      example: { b: 20000 },
      draw: function (v) { return scene(v.b); },
      alt: function (v) {
        var c = cmp(v.b, FIXED_A);
        return B('Bảng hàng và trục số: A = 19 999 có 4 chữ số 9, B = ' + fmtNum(v.b) + ' có ' + count9(v.b) + ' chữ số 9; B ' + c.vi + ' A.',
          'Chart and number line: A = 19 999 has 4 nines, B = ' + fmtNum(v.b) + ' has ' + count9(v.b) + ' nines; B is ' + c.en + ' A.');
      },
      readout: function (v) {
        var c = cmp(v.b, FIXED_A);
        return [
          B('A = 19 999 (4 chữ số 9) · B = ' + fmtNum(v.b) + ' (' + count9(v.b) + ' chữ số 9).',
            'A = 19 999 (4 nines) · B = ' + fmtNum(v.b) + ' (' + count9(v.b) + ' nines).'),
          B('Trên trục số: B ' + c.vi + ' A (chênh lệch ' + fmtNum(Math.abs(v.b - FIXED_A)) + ').',
            'On the number line: B is ' + c.en + ' A (difference ' + fmtNum(Math.abs(v.b - FIXED_A)) + ').')
        ];
      }
    },
    explain: {
      title: B('So số từ hàng lớn nhất trước, không đếm chữ số 9', 'Compare from the largest place value first, not by counting 9s'),
      lines: [
        B('Số 19 999 có tới bốn chữ số 9, nhưng chữ số hàng chục nghìn chỉ là 1.',
          'The number 19 999 has four 9s, yet its ten-thousands digit is only 1.'),
        B('Số 20 000 không có chữ số 9 nào, nhưng chữ số hàng chục nghìn là 2, lớn hơn 1.',
          'The number 20 000 has zero 9s, yet its ten-thousands digit is 2, which beats 1.'),
        B('Vì 20 000 > 19 999 dù có ít chữ số 9 hơn, câu nói của Cáo Nhỏ sai.',
          'Since 20 000 > 19 999 with fewer 9s, Little Fox is wrong.')
      ],
      limit: B('Số có nhiều chữ số 9 hơn có lúc lớn hơn (19 999 > 14 999), có lúc bé hơn (19 999 < 20 000): phải so từ hàng cao nhất.',
        'A number with more 9s is sometimes larger (19 999 > 14 999) and sometimes smaller (19 999 < 20 000): always compare from the highest place value.')
    },
    transfer: [
      {
        id: 'xp-tc-nc-explain',
        question: B('Con dạy lại Cáo Nhỏ cách so sánh hai số có năm chữ số thế nào cho đúng?',
          'How should you teach Little Fox to compare two five-digit numbers?'),
        options: [
          { text: B('So từng hàng từ trái sang phải, bắt đầu từ hàng chục nghìn.',
            'Compare place by place from left to right, starting with ten-thousands.') },
          { text: B('Đếm xem số nào có nhiều chữ số 9 hơn, nếu bằng nhau mới xem hàng chục nghìn.',
            'Count which number has more 9s first, and check ten-thousands only on a tie.'),
            hint: B('Con thử chọn B = 20 000 trên mô hình: 20 000 có 0 chữ số 9 còn 19 999 có 4 chữ số 9, số nào đứng bên phải trên trục số?',
              'Try B = 20 000 on the model: 20 000 has zero 9s while 19 999 has four 9s—which sits further right on the number line?') },
          { text: B('Cộng tất cả các chữ số của mỗi số lại rồi so hai tổng đó với nhau.',
            'Add all the digits of each number together and compare those two sums.'),
            hint: B('Tổng chữ số của 20 000 chỉ là 2, còn của 19 999 là 37, nhưng số nào lớn hơn?',
              'The digits of 20 000 add up to just 2, while 19 999 adds up to 37—yet which number is larger?') }
        ],
        correct: 0,
        proof: B('Với hai số cùng có năm chữ số, hàng chục nghìn có giá trị lớn nhất nên phải so từ trái sang phải.',
          'For two five-digit numbers, the ten-thousands place carries the most weight, so compare left to right.')
      },
      {
        id: 'xp-tc-nc-when',
        question: B('Trong cặp số nào thì số có nhiều chữ số 9 hơn lại thật sự lớn hơn?',
          'In which pair is the number with more 9s actually the larger number?'),
        options: [
          { text: B('19 999 và 14 999', '19 999 and 14 999') },
          { text: B('19 999 và 20 000', '19 999 and 20 000'),
            hint: B('So hàng chục nghìn của hai số: 1 so với 2. Số 20 000 không có chữ số 9 nào nhưng vẫn lớn hơn.',
              'Compare the ten-thousands digits: 1 vs 2. The number 20 000 has no 9s yet is still larger.') },
          { text: B('29 999 và 30 000', '29 999 and 30 000'),
            hint: B('29 999 có bốn chữ số 9 nhưng hàng chục nghìn là 2, bé hơn hàng chục nghìn 3 của 30 000.',
              '29 999 has four 9s, but its ten-thousands digit 2 is smaller than 3 in 30 000.') },
          { text: B('9 999 và 10 000', '9 999 and 10 000'),
            hint: B('9 999 chỉ có 4 chữ số, còn 10 000 có 5 chữ số nên 10 000 lớn hơn.',
              '9 999 has 4 digits while 10 000 has 5 digits, so 10 000 is larger.') }
        ],
        correct: 0,
        proof: B('Hai số 19 999 và 14 999 có cùng hàng chục nghìn là 1; sang hàng nghìn, 9 > 4 nên 19 999 > 14 999.',
          'Both 19 999 and 14 999 start with 1 in the ten-thousands place; in the thousands place 9 > 4, so 19 999 > 14 999.')
      },
      {
        id: 'xp-tc-nc-books',
        question: B('Hội sách buổi sáng bán được 40 120 quyển, buổi chiều bán được 39 999 quyển. Buổi nào bán nhiều hơn và nhiều hơn bao nhiêu quyển?',
          'A book fair sold 40 120 books in the morning and 39 999 books in the afternoon. Which session sold more, and by how many books?'),
        options: [
          { text: B('Buổi sáng, nhiều hơn 121 quyển', 'Morning, by 121 books') },
          { text: B('Buổi chiều, nhiều hơn 121 quyển', 'Afternoon, by 121 books'),
            hint: B('So hàng chục nghìn trước: 40 120 có chữ số 4, còn 39 999 có chữ số 3. Buổi nào có số lớn hơn?',
              'Compare the ten-thousands digits first: 4 in 40 120 vs 3 in 39 999. Which session is higher?') },
          { text: B('Buổi sáng, nhiều hơn 221 quyển', 'Morning, by 221 books'),
            hint: B('Từ 39 999 thêm 1 được 40 000, rồi thêm 120 nữa được 40 120. Con cộng 1 + 120 xem ra bao nhiêu.',
              'Adding 1 to 39 999 reaches 40 000, then adding 120 reaches 40 120. What is 1 + 120?') },
          { text: B('Buổi chiều, nhiều hơn 879 quyển', 'Afternoon, by 879 books'),
            hint: B('39 999 có bốn chữ số 9 nhưng vẫn bé hơn 40 120. Con tính 40 120 − 39 999 nhé.',
              '39 999 has four 9s but is still smaller than 40 120. Calculate 40 120 - 39 999.') }
        ],
        correct: 0,
        proof: B('Hàng chục nghìn 4 > 3 nên 40 120 > 39 999. Hiệu là 40 120 − 39 999 = 121 quyển.',
          'Ten-thousands 4 > 3 so 40 120 > 39 999. The difference is 40 120 - 39 999 = 121 books.')
      }
    ],
    done: B('Con đã chỉ cho Cáo Nhỏ: so số phải xem số chữ số rồi so từ hàng lớn nhất sang phải, không đếm chữ số 9.',
      'You showed Little Fox: compare digit count first, then place by place from the left, never by counting 9s.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
