/* Phòng thử · Toán 3 · m3-mul-div · kỹ năng md-rem (Lô PT-1).
 * Sharing 12..20 oranges into plates of 3, 4, or 5 oranges each.
 * Draws exact count of full plates (q = floor(total / per)), exact oranges per plate, and exact remainder in basket.
 * Question ids xp-dr-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 3 Kết nối tri thức (bài Phép chia hết, phép chia có dư); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', ORANGE = '#e67e22', ORANGE_STROKE = '#9c4a0a', PLATE = '#e8f4f1', PLATE_STROKE = '#28684c', BASKET = '#f9ebd2', BASKET_STROKE = '#9a5b2b';

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function orangeDot(cx, cy, kind) {
    return '<circle data-orange="' + kind + '" cx="' + cx + '" cy="' + cy + '" r="8" fill="' + ORANGE + '" stroke="' + ORANGE_STROKE + '" stroke-width="1.6"/>';
  }

  function drawBase17() {
    var s = T(20, 28, '17 quả cam (mỗi đĩa 5 quả)', '17 oranges (5 per plate)', { size: 22, weight: 700, fill: INK, anchor: 'start' });
    s += '<rect x="16" y="64" width="368" height="84" rx="14" fill="' + BASKET + '" stroke="' + BASKET_STROKE + '" stroke-width="2"/>';
    for (var i = 0; i < 17; i++) {
      var row = i < 9 ? 0 : 1;
      var col = i < 9 ? i : i - 9;
      var cx = row === 0 ? 48 + col * 38 : 67 + col * 38;
      var cy = row === 0 ? 90 : 124;
      s += orangeDot(cx, cy, 'base');
    }
    return svg(400, 162, s);
  }

  function drawModel(v) {
    var total = v.total, per = v.per;
    var q = Math.floor(total / per), r = total % per;
    var s = T(20, 28, q + ' đĩa đầy (mỗi đĩa ' + per + ' quả)', q + ' full plates (' + per + ' each)', { size: 22, weight: 700, fill: INK, anchor: 'start' });
    // Up to 6 plates in 2 rows of 3
    for (var p = 0; p < q; p++) {
      var row = Math.floor(p / 3), col = p % 3;
      var px = 16 + col * 124, py = 62 + row * 70;
      s += '<rect data-plate="full" x="' + px + '" y="' + py + '" width="114" height="58" rx="14" fill="' + PLATE + '" stroke="' + PLATE_STROKE + '" stroke-width="2"/>';
      for (var k = 0; k < per; k++) {
        var cx, cy;
        if (per <= 3) {
          cx = px + 24 + k * 33; cy = py + 29;
        } else if (per === 4) {
          cx = px + 34 + (k % 2) * 46; cy = py + 17 + Math.floor(k / 2) * 24;
        } else {
          if (k < 3) { cx = px + 24 + k * 33; cy = py + 17; }
          else { cx = px + 40 + (k - 3) * 34; cy = py + 41; }
        }
        s += orangeDot(cx, cy, 'plate');
      }
    }
    var by = q > 3 ? 210 : 144;
    s += T(20, by + 18, 'Rổ thừa: ' + r + ' quả', 'Leftover basket: ' + r, { size: 22, weight: 700, fill: BASKET_STROKE, anchor: 'start' });
    s += '<rect x="16" y="' + (by + 48) + '" width="368" height="44" rx="12" fill="' + BASKET + '" stroke="' + BASKET_STROKE + '" stroke-width="2" stroke-dasharray="6,4"/>';
    for (var j = 0; j < r; j++) {
      s += orangeDot(52 + j * 38, by + 70, 'rem');
    }
    return svg(400, by + 104, s);
  }

  KL.labs.define({
    lesson: 'm3-mul-div',
    skill: 'md-rem',
    minutes: [1, 3, 2],
    use: B('Xếp cam vào từng đĩa đều nhau để thấy thương là số đĩa đầy và số dư luôn bé hơn số cam mỗi đĩa.',
      'Pack oranges onto equal plates to see that the quotient is full plates and the remainder is always less than the plate size.'),
    hero: {
      tag: B('Xếp cam vào đĩa', 'Oranges on plates'),
      question: B('Xếp 17 quả cam vào đĩa, mỗi đĩa 5 quả: được mấy đĩa, thừa mấy quả?',
        'Put 17 oranges on plates, 5 per plate: how many full plates and how many left over?'),
      lead: B('Con thử đổi tổng số cam và số cam mỗi đĩa để xem phần thừa thay đổi ra sao!',
        'Try changing the total oranges and oranges per plate to watch the remainder!')
    },
    base: {
      text: B('Có 17 quả cam, xếp đều vào các đĩa, mỗi đĩa 5 quả. Đếm xem được mấy đĩa đầy và còn thừa mấy quả.',
        'There are 17 oranges packed onto plates of 5 each. Find how many full plates you get and how many oranges are left over.'),
      draw: drawBase17,
      alt: B('17 quả cam nằm trong rổ, chuẩn bị xếp mỗi đĩa 5 quả.', '17 oranges in a basket, ready to be packed 5 per plate.')
    },
    predict: {
      question: B('Xếp 17 quả cam, mỗi đĩa 5 quả, con đoán được kết quả nào?',
        'Packing 17 oranges with 5 per plate, which result do you guess?'),
      options: [
        B('3 đĩa, thừa 2 quả', '3 plates, 2 left over'),
        B('2 đĩa, thừa 7 quả', '2 plates, 7 left over'),
        B('4 đĩa, thiếu 3 quả', '4 plates, 3 short')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi số cam và số quả mỗi đĩa', 'Change total oranges and plate size'),
      keep: B('Mỗi đĩa đầy có đúng số cam đã chọn; phần không đủ một đĩa đặt riêng vào rổ.',
        'Every full plate holds the chosen number; any leftover fewer than a plate sits in the basket.'),
      controls: [
        {
          id: 'total', kind: 'range',
          label: B('Tổng số quả cam', 'Total oranges'),
          values: [12, 13, 14, 15, 16, 17, 18, 19, 20], start: 17,
          text: function (n) { return B(n + ' quả', n + ' oranges'); },
          spec: {
            change: B('tổng số quả cam', 'total number of oranges'),
            unit: B('quả', 'oranges'),
            range: B('từ 12 đến 20 quả', '12 to 20 oranges'),
            keep: B('mỗi đĩa đầy có đúng số quả đã chọn', 'every full plate holds the chosen size'),
            rule: B('số đĩa × mỗi đĩa + dư = tổng, với dư < mỗi đĩa', 'plates × per plate + remainder = total, remainder < per plate')
          }
        },
        {
          id: 'per', kind: 'choice',
          label: B('Số quả mỗi đĩa', 'Oranges per plate'),
          values: [3, 4, 5], start: 5,
          text: function (p) { return B(p + ' quả/đĩa', p + ' per plate'); },
          spec: {
            change: B('số quả cam trên mỗi đĩa đầy', 'oranges on each full plate'),
            unit: B('quả/đĩa', 'oranges/plate'),
            range: B('3, 4 hoặc 5 quả', '3, 4 or 5 oranges'),
            keep: B('tổng số quả cam hiện có', 'current total number of oranges'),
            rule: B('số dư luôn bé hơn số chia (mỗi đĩa)', 'remainder is always strictly less than the divisor')
          }
        }
      ],
      draw: drawModel,
      alt: function (v) {
        var q = Math.floor(v.total / v.per), r = v.total % v.per;
        return B(q + ' đĩa đầy, mỗi đĩa ' + v.per + ' quả cam, và ' + r + ' quả thừa trong rổ (tổng ' + v.total + ' quả).',
          q + ' full plates of ' + v.per + ' oranges each, and ' + r + ' leftover in the basket (' + v.total + ' total).');
      },
      readout: function (v) {
        var q = Math.floor(v.total / v.per), r = v.total % v.per;
        return [
          B(v.total + ' : ' + v.per + ' = ' + q + ' (dư ' + r + ')', v.total + ' ÷ ' + v.per + ' = ' + q + ' (remainder ' + r + ')'),
          B('Thử lại: ' + q + ' × ' + v.per + ' + ' + r + ' = ' + v.total + ' · Số dư ' + r + ' < ' + v.per + '.',
            'Check: ' + q + ' × ' + v.per + ' + ' + r + ' = ' + v.total + ' · Remainder ' + r + ' < ' + v.per + '.')
        ];
      }
    },
    explain: {
      title: B('Xếp tối đa số đĩa, phần dư phải bé hơn số chia', 'Fill as many plates as possible; remainder < divisor'),
      lines: [
        B('Với 17 quả cam, mỗi đĩa 5 quả: xếp được 3 đĩa (3 × 5 = 15 quả) và còn thừa 2 quả.',
          'With 17 oranges and 5 per plate: 3 full plates use 3 × 5 = 15 oranges, leaving 2 over.'),
        B('Không dừng ở 2 đĩa thừa 7 quả, vì 7 quả thừa vẫn xếp thêm được 1 đĩa 5 quả nữa.',
          'You cannot stop at 2 plates with 7 left over, because 7 oranges can still fill 1 more plate of 5.'),
        B('Thử lại bằng phép nhân cộng dư: 3 × 5 + 2 = 17.',
          'Check back with multiplication plus remainder: 3 × 5 + 2 = 17.')
      ],
      limit: B('Số dư luôn bé hơn số chia; nếu phần dư bằng hoặc lớn hơn số chia thì còn xếp thêm được ít nhất một đĩa nữa.',
        'The remainder is always less than the divisor; if it equals or exceeds the divisor, at least one more full plate can be filled.')
    },
    transfer: [
      {
        id: 'xp-dr-boats',
        question: B('Có 23 bạn cần sang sông, mỗi thuyền chở nhiều nhất 4 bạn. Cần ít nhất mấy chiếc thuyền để chở hết cả 23 bạn?',
          '23 children need to cross a river, and each boat holds at most 4 children. At least how many boats are needed to carry all 23?'),
        options: [
          { text: B('6 chiếc thuyền', '6 boats') },
          { text: B('5 chiếc thuyền', '5 boats'),
            hint: B('Thử tính: 5 chiếc thuyền chở nhiều nhất 5 × 4 = 20 bạn. Còn 3 bạn nữa có lên hết được không?',
              'Check: 5 boats carry at most 5 × 4 = 20 children. What happens to the remaining 3 children?') },
          { text: B('7 chiếc thuyền', '7 boats'),
            hint: B('23 : 4 = 5 (dư 3). Chỉ cần thêm đúng 1 chiếc cho 3 bạn còn lại là đủ, không cần thêm 2 chiếc.',
              '23 ÷ 4 = 5 remainder 3. You only need 1 extra boat for the 3 leftover children, not 2.') }
        ],
        correct: 0,
        proof: B('23 : 4 = 5 (dư 3). 5 thuyền chỉ chở được 20 bạn nên bắt buộc thêm 1 thuyền cho 3 bạn dư: cần ít nhất 6 chiếc thuyền.',
          '23 ÷ 4 = 5 remainder 3. 5 boats carry only 20, so 1 more boat is required for the 3 remaining children: at least 6 boats.')
      },
      {
        id: 'xp-dr-error',
        question: B('Bạn Minh viết: 29 : 5 = 4 (dư 9). Bạn Minh sai ở chỗ nào?',
          'Minh writes: 29 ÷ 5 = 4 (remainder 9). What is Minh\'s mistake?'),
        options: [
          { text: B('Số dư 9 lớn hơn số chia 5', 'Remainder 9 is greater than divisor 5') },
          { text: B('Vì 4 × 5 + 9 không bằng 29', 'Because 4 × 5 + 9 does not equal 29'),
            hint: B('Thử cộng lại: 4 × 5 = 20, rồi 20 + 9 bằng mấy? Phép thử lại đó vẫn ra 29, nhưng còn quy tắc nào của số dư?',
              'Check: 4 × 5 = 20, and 20 + 9 equals 29. What other rule must every remainder follow?') },
          { text: B('Vì 29 chia hết cho 5, không có dư', 'Because 29 is divisible by 5 with zero remainder'),
            hint: B('Các số chia hết cho 5 có chữ số tận cùng là 0 hoặc 5. Số 29 tận cùng bằng 9 nên có chia hết cho 5 không?',
              'Numbers divisible by 5 end in 0 or 5. Does 29 divide evenly by 5?') }
        ],
        correct: 0,
        proof: B('Trong phép chia cho 5, số dư phải bé hơn 5. Vì 9 > 5 nên vẫn chia tiếp được 1 lần nữa: 29 : 5 = 5 (dư 4).',
          'When dividing by 5, the remainder must be less than 5. Since 9 > 5, one more group fits: 29 ÷ 5 = 5 (remainder 4).')
      },
      {
        id: 'xp-dr-maxrem',
        question: B('Khi chia một số cho 6, số dư lớn nhất có thể là số nào?',
          'When dividing a whole number by 6, what is the largest possible remainder?'),
        options: [
          { text: B('5', '5') },
          { text: B('6', '6'),
            hint: B('Nếu còn dư 6 khi chia cho 6, con có xếp thêm được 1 nhóm 6 nữa để số dư thành 0 không?',
              'If 6 were left over when dividing by 6, could you form 1 more full group of 6 so the remainder becomes 0?') },
          { text: B('4', '4'),
            hint: B('Thử lấy 11 : 6 xem số dư bằng mấy. Có số dư nào lớn hơn 4 mà vẫn bé hơn 6 không?',
              'Try 11 ÷ 6 to see its remainder. Is there a remainder bigger than 4 that is still less than 6?') }
        ],
        correct: 0,
        proof: B('Số dư luôn bé hơn số chia 6, nên các số dư có thể là 0, 1, 2, 3, 4, 5; lớn nhất là 5 (ví dụ 11 : 6 = 1 dư 5).',
          'The remainder must be less than 6, so possible remainders are 0, 1, 2, 3, 4, 5; the largest is 5 (e.g. 11 ÷ 6 = 1 R 5).')
      }
    ],
    done: B('Trong phép chia có dư, số dư luôn bé hơn số chia và thương × số chia + số dư = số bị chia.',
      'In division with remainder, the remainder is always less than the divisor, and quotient × divisor + remainder = dividend.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
