/* Phòng thử · Toán 3 · m3-money · kỹ năng mo-change (Lô PT-2).
 * Proportional money bar (50 000 dong = 350 px, i.e. 7 px per 1 000 dong) split into price + change,
 * plus fewest-notes change drawing using 20 000, 10 000, 5 000, 2 000, 1 000 dong rectangles (no portraits).
 * Question ids xp-mo-* are new and appear in no lesson.
 * Nguồn tham khảo: SGK Toán 3 Kết nối tri thức (bài Tiền Việt Nam); lời, số và hình tự viết.
 */
(function (KL) {
  'use strict';
  if (!KL || !KL.labs || !KL.svg) return;
  var T = KL.svg.t;
  function B(vi, en) { return { vi: vi, en: en }; }
  var INK = '#153b39', MUTED = '#475569';
  var PRICE_C = '#d97706', CHG_C = '#0f766e', PAID_C = '#2563eb', ERR_C = '#b91c1c';
  var DENOMS = [20000, 10000, 5000, 2000, 1000];
  var BILL_COL = { 20000: '#1d4ed8', 10000: '#b45309', 5000: '#047857', 2000: '#475569', 1000: '#92400e' };
  var SCALE = 7 / 1000; // 350 px for 50 000 dong
  var X0 = 25;

  function svg(w, h, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function viNum(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function enNum(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function greedyNotes(amount) {
    var out = [], rem = amount;
    for (var i = 0; i < DENOMS.length; i++) {
      var d = DENOMS[i];
      while (rem >= d) { out.push(d); rem -= d; }
    }
    return out;
  }

  function drawNote(x, y, w, h, val, tag) {
    var col = BILL_COL[val] || '#334155';
    var s = '<rect ' + (tag ? ('data-bill="' + val + '" ') : '') +
      'x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + col + '" stroke="#0f172a" stroke-width="1.5"/>';
    s += '<rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="3" fill="none" stroke="#fff" stroke-width="1" opacity="0.45"/>';
    var lbl = viNum(val);
    s += T(x + w / 2, y + h / 2 + 7, lbl, lbl, { size: 20, weight: 700, fill: '#ffffff', anchor: 'middle' });
    return s;
  }

  function drawModel(price, paid) {
    var s = '';
    if (paid < price) {
      var short = price - paid;
      s += T(200, 26, 'Chưa đủ tiền! Thiếu ' + viNum(short) + ' đồng', 'Not enough! Short by ' + enNum(short) + ' dong', { size: 21, weight: 700, fill: ERR_C, anchor: 'middle' });
      s += T(X0, 82, 'Tiền đưa: ' + viNum(paid) + ' đồng', 'Paid: ' + enNum(paid) + ' dong', { size: 20, weight: 700, fill: PAID_C, anchor: 'start' });
      s += '<rect data-bar="paid" x="' + X0 + '" y="114" width="' + fmt(paid * SCALE) + '" height="28" rx="4" fill="' + PAID_C + '"/>';
      s += T(X0, 174, 'Giá món: ' + viNum(price) + ' đồng', 'Price: ' + enNum(price) + ' dong', { size: 20, weight: 700, fill: PRICE_C, anchor: 'start' });
      s += '<rect data-bar="price" x="' + X0 + '" y="206" width="' + fmt(price * SCALE) + '" height="28" rx="4" fill="' + PRICE_C + '"/>';
      s += '<rect x="' + fmt(X0 + paid * SCALE) + '" y="206" width="' + fmt(short * SCALE) + '" height="28" rx="3" fill="none" stroke="' + ERR_C + '" stroke-width="2.5" stroke-dasharray="4,3"/>';
      s += T(200, 268, 'Không có tiền trả lại', 'No change returned', { size: 20, weight: 700, fill: MUTED, anchor: 'middle' });
      return svg(400, 306, s);
    }

    var change = paid - price;
    var notes = greedyNotes(change);
    var wPaid = paid * SCALE;
    var wPrice = price * SCALE;
    var wChg = change * SCALE;

    s += T(200, 26, 'Trả lại: ' + viNum(change) + ' đồng', 'Change: ' + enNum(change) + ' dong', { size: 22, weight: 700, fill: CHG_C, anchor: 'middle' });
    s += T(X0, 78, 'Tiền đưa: ' + viNum(paid) + ' đồng', 'Paid: ' + enNum(paid) + ' dong', { size: 20, weight: 700, fill: INK, anchor: 'start' });

    s += '<rect data-bar="paid" x="' + X0 + '" y="110" width="' + fmt(wPaid) + '" height="32" rx="4" fill="none" stroke="#0f172a" stroke-width="2"/>';
    s += '<rect data-bar="price" x="' + X0 + '" y="110" width="' + fmt(wPrice) + '" height="32" rx="3" fill="' + PRICE_C + '"/>';
    s += '<rect data-bar="change" x="' + fmt(X0 + wPrice) + '" y="110" width="' + fmt(wChg) + '" height="32" rx="3" fill="' + CHG_C + '"/>';

    s += T(X0, 174, 'Giá ' + viNum(price) + ' · Trả lại ' + viNum(change) + ' (' + notes.length + ' tờ)',
      'Price ' + enNum(price) + ' · Change ' + enNum(change) + ' (' + notes.length + ' notes)',
      { size: 20, weight: 700, fill: MUTED, anchor: 'start' });

    for (var i = 0; i < notes.length; i++) {
      var col = i % 3;
      var row = Math.floor(i / 3);
      var bx = 26 + col * 120;
      var by = 208 + row * 52;
      s += drawNote(bx, by, 108, 42, notes[i], true);
    }
    var h = notes.length > 3 ? 314 : 266;
    return svg(400, h, s);
  }

  KL.labs.define({
    lesson: 'm3-money',
    skill: 'mo-change',
    minutes: [1, 3, 2],
    use: B('Thử đổi giá món hàng và tờ tiền đưa để thấy tiền trả lại bằng tiền đưa trừ giá món và cách trả bằng ít tờ nhất.',
      'Change the item price and the bill paid to see how change equals paid minus price and how to make change with the fewest notes.'),
    hero: {
      tag: B('Tính tiền trả lại', 'Making change'),
      question: B('Mua món 12 000 đồng, đưa tờ 20 000 đồng hay 50 000 đồng thì được trả lại nhiều hơn?',
        'For a 12,000 dong item, do you get more change when paying with a 20,000 dong note or a 50,000 dong note?'),
      lead: B('Con thử đổi giá món hàng và tờ tiền đưa rồi nhìn thanh tiền chia thành hai phần nhé!',
        'Try changing the price and the bill paid and watch the money bar split into price and change!')
    },
    base: {
      text: B('Món đồ có giá 12 000 đồng. Con đang cầm một tờ 20 000 đồng để trả.',
        'The item costs 12,000 dong. You are paying with one 20,000 dong note.'),
      draw: function () {
        var s = T(200, 26, 'Giá món: 12 000 đồng', 'Item price: 12,000 dong', { size: 22, weight: 700, fill: PRICE_C, anchor: 'middle' });
        s += T(200, 92, 'Tờ tiền con đưa:', 'Note you pay with:', { size: 20, weight: 700, fill: INK, anchor: 'middle' });
        s += drawNote(120, 128, 160, 56, 20000, false);
        return svg(400, 204, s);
      },
      alt: B('Giá món đồ 12 000 đồng và một tờ tiền mệnh giá 20 000 đồng.',
        'Item price 12,000 dong and one 20,000 dong note.')
    },
    predict: {
      question: B('Cùng mua món 12 000 đồng, đưa tờ nào được trả lại nhiều tiền hơn?',
        'Buying the same 12,000 dong item, which note gives more change back?'),
      options: [
        B('Đưa tờ 50 000 đồng được trả lại nhiều hơn', 'Paying with 50,000 dong gives more change'),
        B('Hai cách được trả lại bằng nhau', 'Both give the same change'),
        B('Đưa tờ 20 000 đồng được trả lại nhiều hơn', 'Paying with 20,000 dong gives more change')
      ],
      answer: 0
    },
    model: {
      title: B('Đổi giá món hàng và tờ tiền đưa', 'Change item price and bill paid'),
      keep: B('Giữ một tỉ lệ vẽ cho mọi số tiền và luôn trả lại bằng ít tờ tiền nhất.',
        'Keep the same scale for all amounts and always return change using the fewest notes.'),
      controls: [
        {
          id: 'price', kind: 'range',
          label: B('Giá món hàng (đồng)', 'Item price (dong)'),
          values: [8000, 12000, 15000, 23000], start: 12000,
          text: function (p) { return B(viNum(p) + ' đồng', enNum(p) + ' dong'); },
          spec: {
            change: B('giá tiền của món hàng', 'price of the item'),
            unit: B('đồng', 'dong'),
            range: B('8 000, 12 000, 15 000 hoặc 23 000 đồng', '8,000, 12,000, 15,000, or 23,000 dong'),
            keep: B('tờ tiền đưa và tỉ lệ vẽ thanh tiền', 'note paid and money bar scale'),
            rule: B('giá càng cao thì tiền trả lại càng ít; giá lớn hơn tiền đưa thì chưa đủ tiền', 'higher price leaves less change; price above paid means not enough money')
          }
        },
        {
          id: 'paid', kind: 'choice',
          label: B('Tờ tiền đưa', 'Note paid'),
          values: [20000, 50000], start: 20000,
          text: function (p) { return B('Tờ ' + viNum(p) + ' đồng', enNum(p) + ' dong note'); },
          spec: {
            change: B('mệnh giá tờ tiền đưa cho người bán', 'denomination of the note paid'),
            unit: B('đồng', 'dong'),
            range: B('20 000 đồng hoặc 50 000 đồng', '20,000 dong or 50,000 dong'),
            keep: B('giá món hàng và cách đổi ít tờ nhất', 'item price and fewest-notes rule'),
            rule: B('đưa tờ lớn hơn cùng một giá món thì tiền trả lại tăng đúng bằng phần chênh lệch', 'paying with a larger note for the same price increases change by the difference')
          }
        }
      ],
      draw: function (v) { return drawModel(v.price, v.paid); },
      alt: function (v) {
        if (v.paid < v.price) {
          return B('Tiền đưa ' + viNum(v.paid) + ' đồng ít hơn giá ' + viNum(v.price) + ' đồng: chưa đủ tiền, thiếu ' + viNum(v.price - v.paid) + ' đồng.',
            'Paid ' + enNum(v.paid) + ' dong is less than price ' + enNum(v.price) + ' dong: short by ' + enNum(v.price - v.paid) + ' dong.');
        }
        var chg = v.paid - v.price;
        var notes = greedyNotes(chg);
        return B('Thanh tiền đưa ' + viNum(v.paid) + ' đồng gồm giá ' + viNum(v.price) + ' đồng và trả lại ' + viNum(chg) + ' đồng bằng ' + notes.length + ' tờ.',
          'Paid bar of ' + enNum(v.paid) + ' dong splits into ' + enNum(v.price) + ' dong price and ' + enNum(chg) + ' dong change in ' + notes.length + ' notes.');
      },
      readout: function (v) {
        if (v.paid < v.price) {
          var short = v.price - v.paid;
          return [
            B('Chưa đủ tiền: ' + viNum(v.paid) + ' đồng nhỏ hơn ' + viNum(v.price) + ' đồng.',
              'Not enough money: ' + enNum(v.paid) + ' dong is less than ' + enNum(v.price) + ' dong.'),
            B('Cần thêm ít nhất ' + viNum(short) + ' đồng mới mua được món hàng này.',
              'You need at least ' + enNum(short) + ' dong more to buy this item.')
          ];
        }
        var chg = v.paid - v.price;
        var notes = greedyNotes(chg);
        return [
          B(viNum(v.paid) + ' − ' + viNum(v.price) + ' = ' + viNum(chg) + ' đồng trả lại.',
            enNum(v.paid) + ' - ' + enNum(v.price) + ' = ' + enNum(chg) + ' dong in change.'),
          B('Đổi bằng ' + notes.length + ' tờ ít nhất: ' + notes.map(viNum).join(' + ') + ' đồng.',
            'Fewest notes (' + notes.length + '): ' + notes.map(enNum).join(' + ') + ' dong.')
        ];
      }
    },
    explain: {
      title: B('Tiền trả lại bằng tiền đưa trừ giá món hàng', 'Change equals amount paid minus item price'),
      lines: [
        B('Cùng mua món 12 000 đồng: đưa 20 000 đồng được trả lại 8 000 đồng, còn đưa 50 000 đồng được trả lại 38 000 đồng.',
          'For a 12,000 dong item, paying 20,000 dong returns 8,000 dong, while paying 50,000 dong returns 38,000 dong.'),
        B('Đưa tờ lớn hơn giúp nhận lại nhiều tiền thừa hơn, nhưng số tiền con thật sự bỏ ra vẫn đúng bằng giá món hàng.',
          'Paying with a larger note returns more change, while the amount you actually spend still equals the item price.'),
        B('Muốn trả lại bằng ít tờ nhất, ta chọn lần lượt từ tờ mệnh giá lớn nhất không vượt quá số tiền còn lại.',
          'To use the fewest notes, repeatedly pick the largest note that does not exceed the remaining change.')
      ],
      limit: B('Công thức tiền trả lại = tiền đưa − giá tiền chỉ dùng khi tiền đưa đủ hoặc nhiều hơn giá, và cùng đơn vị đồng.',
        'Change = paid - price applies only when the amount paid is at least the price, with both in dong.')
    },
    transfer: [
      {
        id: 'xp-mo-count',
        question: B('Con mua hộp bút 37 000 đồng và đưa tờ 50 000 đồng. Cô bán hàng trả lại bao nhiêu tiền?',
          'You buy a pencil case for 37,000 dong and pay with a 50,000 dong note. How much change do you get back?'),
        options: [
          { text: B('13 000 đồng', '13,000 dong') },
          { text: B('27 000 đồng (ở hàng nghìn lấy 7 − 0)', '27,000 dong (taking 7 - 0 in the thousands place)'),
            hint: B('Thử đếm thêm từ 37 000 đồng lên 40 000 đồng rồi lên 50 000 đồng xem tổng cộng thêm mấy nghìn nhé.',
              'Try counting up from 37,000 dong to 40,000 dong and then to 50,000 dong to check the total.') },
          { text: B('17 000 đồng', '17,000 dong'),
            hint: B('Kiểm tra ngược lại bằng phép cộng: 37 000 + 17 000 có bằng 50 000 không?',
              'Check by adding back: does 37,000 + 17,000 equal 50,000?') },
          { text: B('87 000 đồng', '87,000 dong'),
            hint: B('Tiền trả lại phải ít hơn tờ tiền con đưa ra; ở đây con cần trừ chứ không cộng.',
              'Change must be less than the note you paid with; subtract instead of adding.') }
        ],
        correct: 0,
        proof: B('Đếm thêm: từ 37 000 đồng lên 40 000 đồng là 3 000 đồng. Từ 40 000 đồng lên 50 000 đồng thêm 10 000 đồng. Vậy tiền trả lại là 13 000 đồng.',
          'Count up: 37,000 to 40,000 is 3,000 dong. From 40,000 to 50,000 is 10,000 dong. Total change is 13,000 dong.')
      },
      {
        id: 'xp-mo-error',
        question: B('Mua quyển truyện 18 000 đồng, đưa tờ 50 000 đồng. Nam lấy 18 000 trừ 50 000 không được nên cộng hai số lại thành 68 000 đồng. Nam sai ở đâu?',
          'Buying an 18,000 dong book with a 50,000 dong note, Nam tries 18,000 minus 50,000, cannot subtract, and adds them to get 68,000 dong. What is Nam\'s mistake?'),
        options: [
          { text: B('Phải lấy tiền đưa trừ giá tiền (50 000 − 18 000)', 'You must subtract the price from the amount paid (50,000 - 18,000)') },
          { text: B('Nam cộng sai, 50 000 cộng 18 000 phải bằng 78 000 đồng', 'Nam added wrong; 50,000 plus 18,000 should be 78,000 dong'),
            hint: B('Khi mua hàng, cô bán hàng lấy bớt tiền giá món từ tờ tiền con đưa, nên không dùng phép cộng.',
              'When buying an item, the seller takes the price out of the note you pay, so you do not add.') },
          { text: B('Tờ 50 000 đồng chưa đủ tiền mua quyển truyện 18 000 đồng', 'A 50,000 dong note is not enough to buy an 18,000 dong book'),
            hint: B('So sánh 50 000 với 18 000: số nào lớn hơn?',
              'Compare 50,000 with 18,000: which amount is greater?') },
          { text: B('Nam làm đúng vì 68 000 đồng lớn hơn cả hai số', 'Nam is right because 68,000 dong is larger than both numbers'),
            hint: B('Con đưa 50 000 đồng mà nhận lại 68 000 đồng thì tiền trả lại lại nhiều hơn tiền con đưa — có hợp lí không?',
              'If you pay 50,000 dong and get 68,000 dong back, your change exceeds what you paid—does that make sense?') }
        ],
        correct: 0,
        proof: B('Tiền đưa (50 000 đồng) lớn hơn giá quyển truyện (18 000 đồng). Phải lấy 50 000 − 18 000 = 32 000 đồng, không lấy giá trừ tiền đưa và không cộng hai số lại.',
          'Amount paid (50,000 dong) exceeds the price (18,000 dong). Subtract 50,000 - 18,000 = 32,000 dong instead of reversing the subtraction or adding.')
      },
      {
        id: 'xp-mo-two',
        question: B('Con mua một thước kẻ 9 000 đồng và một hộp sáp màu 17 000 đồng, rồi đưa tờ 50 000 đồng. Con được trả lại bao nhiêu tiền?',
          'You buy a 9,000 dong ruler and a 17,000 dong crayon box, then pay with a 50,000 dong note. How much change do you get back?'),
        options: [
          { text: B('24 000 đồng', '24,000 dong') },
          { text: B('33 000 đồng (chỉ trừ riêng tiền hộp sáp màu)', '33,000 dong (subtracting only the crayon box)'),
            hint: B('Con mua cả hai món nên phải cộng giá thước kẻ và hộp sáp màu trước, rồi mới lấy 50 000 đồng trừ đi tổng đó.',
              'You bought both items, so add the ruler and crayon prices first before subtracting from 50,000 dong.') },
          { text: B('41 000 đồng', '41,000 dong'),
            hint: B('41 000 đồng là mới trừ riêng chiếc thước kẻ 9 000 đồng. Còn tiền hộp sáp màu 17 000 đồng nữa!',
              '41,000 dong only subtracts the 9,000 dong ruler. Remember to subtract the 17,000 dong crayon box too!') },
          { text: B('26 000 đồng', '26,000 dong'),
            hint: B('26 000 đồng là tổng tiền hai món con phải trả. Con đưa 50 000 đồng thì cô trả lại phần còn lại là bao nhiêu?',
              '26,000 dong is what the two items cost. You paid 50,000 dong, so how much is left to give back?') }
        ],
        correct: 0,
        proof: B('Tổng tiền hai món là 9 000 + 17 000 = 26 000 đồng. Tiền trả lại là 50 000 − 26 000 = 24 000 đồng.',
          'Total cost of both items is 9,000 + 17,000 = 26,000 dong. Change is 50,000 - 26,000 = 24,000 dong.')
      }
    ],
    done: B('Tiền trả lại bằng tiền đưa trừ tổng giá tiền các món đã mua, và chỉ có khi tiền đưa đủ hoặc nhiều hơn giá.',
      'Change equals amount paid minus the total price of items bought, and only exists when you pay at least the price.')
  });
})((typeof window !== 'undefined' ? window : globalThis).KL);
