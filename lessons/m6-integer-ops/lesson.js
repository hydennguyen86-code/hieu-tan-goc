/* Lesson: m6-integer-ops — Dấu ngoặc, nhân và chia hết số nguyên (Toán 6 KNTT · Chương III Bài 15–17). */
/* Nâng cấp v2: đối chiếu Chương trình GDPT 2018 môn Toán lớp 6 (quy tắc dấu ngoặc, phép nhân và chia hết trong ℤ). */
(function (root) {
  'use strict';
  var S = root.KL.svg, card = S.card;
  var INK = '#0f172a', RED = '#b91c1c', GREEN = '#166534', BLUE = '#1e3a8a', AMBER = '#92400e';
  function lab(x, y, vi, en, fill, size, anchor) { return S.t(x, y, vi, en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, size, anchor) { return lab(x, y, s, s, fill, size, anchor); }

  /* Four penalty cards, each −5; the cross stands under the number. */
  function penalty(x) {
    return '<rect class="penalty" x="' + x + '" y="16" width="80" height="100" rx="10" fill="#ffffff" stroke="#dc2626" stroke-width="3"/>' + same(x + 40, 52, '−5', RED, 26) +
      '<path class="cross" d="M' + (x + 28) + ',72 l24,24 M' + (x + 52) + ',72 l-24,24" fill="none" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>';
  }
  var picHook = card([22, 114, 206, 298].map(penalty).join('') +
    '<rect x="70" y="132" width="260" height="66" rx="12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5"/>' + lab(200, 160, 'Điểm của đội: ?', 'Team score: ?', BLUE), 212);

  /* A purse with 30, a note of 10 and change of 3 (thousand dong); arrows show what goes in and what goes out. */
  function purse(x, y) {
    return '<path d="M' + (x + 30) + ',' + (y + 8) + ' Q' + (x + 55) + ',' + (y - 26) + ' ' + (x + 80) + ',' + (y + 8) + '" fill="none" stroke="#92400e" stroke-width="5"/>' +
      '<rect x="' + x + '" y="' + (y + 8) + '" width="110" height="76" rx="16" fill="#fde68a" stroke="#92400e" stroke-width="3"/>';
  }
  function money(x, y, s, fill, line) {
    return '<rect x="' + x + '" y="' + y + '" width="100" height="42" rx="6" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>' + same(x + 50, y + 30, s, INK);
  }
  function picMoney(sign) {
    var add = sign === '+';
    return card(purse(18, 30) + same(73, 86, '30', AMBER, 26) +
      money(284, 18, '10', '#dcfce7', '#15803d') + money(284, 84, '3', '#dbeafe', '#1d4ed8') +
      (add ? S.arrow(274, 39, 142, 60, '#15803d') + S.arrow(142, 92, 274, 105, '#dc2626') : S.arrow(142, 60, 274, 39, '#dc2626') + S.arrow(274, 105, 142, 92, '#15803d')) +
      same(208, 32, add ? '+ 10' : '− 10', add ? GREEN : RED) + same(208, 134, add ? '− 3' : '+ 3', add ? RED : GREEN) +
      same(200, 170, '30 ' + (add ? '+' : '−') + ' (10 − 3)', INK) + same(200, 204, '= 30 ' + (add ? '+ 10 − 3' : '− 10 + 3'), BLUE), 220);
  }
  var picPlus = picMoney('+'), picMinus = picMoney('−');

  /* 3 · (−2): three cards of −2. */
  var picCards = card([62, 160, 258].map(function (x) {
    return '<rect class="minus2" x="' + x + '" y="18" width="80" height="70" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>' + same(x + 40, 62, '−2', RED, 28);
  }).join('') + same(200, 126, '(−2) + (−2) + (−2) = −6') + same(200, 162, '3 · (−2) = −6', BLUE), 180);

  /* The ladder: one (−3) fewer on every line, so the product goes up by 3. */
  var LADDER = [[3, -9], [2, -6], [1, -3], [0, 0], [-1, 3]];
  function n(v) { return v < 0 ? '−' + (-v) : String(v); }
  var picLadder = card(LADDER.map(function (r, i) {
    var y = 14 + i * 46, last = i === 4;
    return '<rect x="20" y="' + y + '" width="250" height="38" rx="8" fill="' + (last ? '#dcfce7' : '#eff6ff') + '" stroke="' + (last ? '#15803d' : '#3b82f6') + '" stroke-width="2"/>' +
      same(145, y + 27, (r[0] < 0 ? '(' + n(r[0]) + ')' : r[0]) + ' · (−3) = ' + n(r[1]), last ? GREEN : BLUE) +
      (i ? '<path d="M276,' + (y - 27) + ' Q306,' + (y - 4) + ' 278,' + (y + 19) + ' M279,' + (y + 7) + ' L278,' + (y + 19) + ' L290,' + (y + 17) + '" fill="none" stroke="#b45309" stroke-width="3"/>' + same(338, y + 4, '+ 3', AMBER) : '');
  }).join(''), 250);

  /* Division read back from the product. */
  function back(y, p, q, fill, line, ink) {
    return '<rect x="50" y="' + y + '" width="300" height="82" rx="12" fill="' + fill + '" stroke="' + line + '" stroke-width="2.5"/>' + same(200, y + 32, p, INK) + same(200, y + 66, q, ink);
  }
  var picDiv = card(back(14, '(−6) · 4 = −24', '(−24) : (−6) = 4', '#ecfdf5', '#0f766e', GREEN) + back(108, '6 · (−4) = −24', '(−24) : 6 = −4', '#fef2f2', '#dc2626', RED), 204);

  /* Divisors of 4 on a number line, 40 units for 1; each arc joins a pair of opposites. */
  var picDivisors = card([[1, 28], [2, 58], [4, 104]].map(function (p) {
    var a = 200 - 40 * p[0], b = 200 + 40 * p[0];
    return '<path class="pair" d="M' + a + ',130 Q200,' + (130 - 2 * p[1]) + ' ' + b + ',130" fill="none" stroke="#7c3aed" stroke-width="3"/>' +
      '<circle class="div" cx="' + a + '" cy="130" r="7" fill="#dc2626"/><circle class="div" cx="' + b + '" cy="130" r="7" fill="#1d4ed8"/>' +
      same(a, 166, '−' + p[0], RED) + same(b, 166, String(p[0]), BLUE);
  }).join('') + '<line x1="14" y1="130" x2="386" y2="130" stroke="#475569" stroke-width="2.5"/>' + [-3, 0, 3].map(function (v) {
    return '<line x1="' + (200 + 40 * v) + '" y1="123" x2="' + (200 + 40 * v) + '" y2="137" stroke="#475569" stroke-width="2.5"/>';
  }).join('') + same(200, 166, '0') + same(200, 202, '4 = (−2) · (−2)', INK), 220);

  /* Question p6: multiples of 5 known from the natural numbers, 7.6 units for 1; the left side is left open. */
  function at(v) { return +(200 + 7.6 * v).toFixed(1); }
  var picConnect = card('<line x1="14" y1="86" x2="386" y2="86" stroke="#475569" stroke-width="2.5"/>' + [-22, 22].map(function (v) {
    return '<line class="edge" x1="' + at(v) + '" y1="70" x2="' + at(v) + '" y2="102" stroke="#dc2626" stroke-width="3.5"/>' + same(at(v), 128, n(v), RED);
  }).join('') + [0, 5, 10, 15, 20].map(function (v) {
    return '<circle class="known" cx="' + at(v) + '" cy="86" r="6" fill="#1d4ed8"/>' + same(at(v), 60, String(v), BLUE);
  }).join('') + same(116, 60, '?', AMBER, 28) + lab(200, 164, 'Chấm: bội của 5 trong ℕ', 'Dots: multiples of 5 in ℕ', INK), 204);

  /* Summary: the purse, the sign rule, the pairs. */
  function row(y, h) { return '<rect x="12" y="' + y + '" width="376" height="' + h + '" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>'; }
  var picSummary = card(row(10, 90) + same(200, 44, '30 − (10 − 3)', INK) + same(200, 82, '= 30 − 10 + 3', BLUE) +
    row(110, 90) + same(200, 144, '(−) · (−) → (+)', GREEN) + same(200, 182, '(+) · (−) → (−)', RED) +
    row(210, 84) + '<path d="M128,268 Q200,194 272,268" fill="none" stroke="#7c3aed" stroke-width="3"/>' + same(104, 278, '−2', RED) + same(200, 278, '0') + same(294, 278, '2', BLUE), 304);

  root.KL.registerLesson({
    id: 'm6-integer-ops',
    version: 2,
    minutes: 35,
    summary: { vi: 'Xoá một điểm phạt thì điểm tăng hay giảm? Bỏ ngoặc, nhân và chia với số âm: dấu của kết quả từ đâu mà ra?', en: 'If a penalty is cancelled, does the score go up or down? Brackets, products and quotients with negatives: where does the sign come from?' },
    terms: [
      { vi: 'quy tắc dấu ngoặc', en: 'bracket removal rule' },
      { vi: 'nhân hai số nguyên', en: 'multiplying integers' },
      { vi: 'phép chia hết trong ℤ', en: 'integer divisibility' },
      { vi: 'ước của số nguyên', en: 'divisor of an integer' },
      { vi: 'bội của số nguyên', en: 'multiple of an integer' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Quy tắc dấu ngoặc', en: 'The bracket rule' }, url: 'https://www.youtube.com/watch?v=_3INCKZfhAw' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Phép nhân số nguyên', en: 'Multiplying integers' }, url: 'https://www.youtube.com/watch?v=eS3gwJAe_hA' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Chia hết, ước và bội số nguyên', en: 'Divisors and multiples of integers' }, url: 'https://www.youtube.com/watch?v=FVw9F_jVPZ0' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Why is negative times negative positive', en: 'Why is negative times negative positive' },
        url: 'https://www.youtube.com/results?search_query=why+is+negative+times+negative+positive+explained'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Multiplying and dividing integers rules', en: 'Multiplying and dividing integers rules' },
        url: 'https://www.youtube.com/results?search_query=multiplying+and+dividing+integers+rules+middle+school'
      }
    ],
    steps: {
      hook: {
        scenario: { vi: 'Trong trò đố vui (giả sử), mỗi câu sai bị một thẻ phạt −5 điểm. Trọng tài chấm nhầm nên xoá 4 thẻ phạt của đội con.', en: 'In a quiz game (assumed), each wrong answer gets a −5 penalty card. The referee made a mistake and cancels 4 of your team’s cards.' },
        prompt: { vi: 'Điểm của đội con thay đổi thế nào?', en: 'How does your team’s score change?' },
        figure: {
          svg: picHook,
          alt: { vi: 'Bốn thẻ phạt ghi −5, dưới mỗi số có dấu gạch chéo xoá thẻ. Bảng điểm của đội để dấu hỏi.', en: 'Four penalty cards showing −5, each with a cancel cross under the number. The team score is a question mark.' }
        },
        options: [
          { text: { vi: 'Giảm 20 điểm', en: 'Down 20 points' } },
          { text: { vi: 'Tăng 20 điểm', en: 'Up 20 points' } },
          { text: { vi: 'Không thay đổi', en: 'No change' } }
        ],
        answer: 1,
        reveal: { vi: 'Điểm tăng 20. Xoá một thẻ −5 thì đội được trả lại 5 điểm, xoá 4 thẻ thì được trả lại 20 điểm. Xoá 4 lần viết là −4, nên (−4) · (−5) = 20.', en: 'The score goes up 20. Cancelling one −5 card gives back 5 points, so 4 cards give back 20. Four cancelled is written −4, so (−4) · (−5) = 20.' }
      },

      explore: {
        intro: { vi: '**Bỏ dấu ngoặc:** con chọn dấu cho từng số rồi mới kiểm tra. **Thẻ ước:** con chọn các thẻ là ước của một số. Mỗi bài chỉ tính lần kiểm tra đầu tiên.', en: '**Remove brackets:** choose the sign of each number, then check. **Divisor cards:** pick the cards that divide a number. Only the first check of each one counts.' },
        widget: 'm6-integer-ops/bracket-lab',
        tasks: [
          { id: 'minus-bracket', text: { vi: 'Bỏ ngoặc đúng ngay lần đầu ở 2 biểu thức có dấu (−) trước ngoặc.', en: 'Remove the brackets right the first time in 2 expressions with (−) before the brackets.' }, auto: true },
          { id: 'plus-bracket', text: { vi: 'Bỏ ngoặc đúng ngay lần đầu ở 2 biểu thức có dấu (+) trước ngoặc.', en: 'Remove the brackets right the first time in 2 expressions with (+) before the brackets.' }, auto: true },
          { id: 'divisors', text: { vi: 'Mở Thẻ ước. Với 2 số khác nhau, chọn đúng ngay lần đầu tất cả các thẻ là ước.', en: 'Open Divisor cards. For 2 different numbers, pick all the divisor cards right the first time.' }, auto: true }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: { vi: 'Mẹ cho 10 nghìn rồi lấy lại 3 nghìn: ví thêm (10 − 3). Dấu (+) trước ngoặc: giữ nguyên các dấu.', en: 'Mum gives 10 thousand, then takes back 3 thousand: add (10 − 3). With (+) before the brackets, keep the signs.' },
                svg: picPlus, alt: { vi: 'Ví có 30 nghìn, tờ 10 đi vào, tờ 3 đi ra. 30 + (10 − 3) = 30 + 10 − 3.', en: 'A purse with 30 thousand; 10 goes in, 3 goes out. 30 + (10 − 3) = 30 + 10 − 3.' } },
              { text: { vi: 'Mua bút 7 nghìn: đưa 10, nhận lại 3. Dấu (−) trước ngoặc: đổi mọi dấu trong ngoặc.', en: 'A pen costs 7 thousand: give 10, get 3 back. With (−) before the brackets, flip every sign inside.' },
                svg: picMinus, alt: { vi: 'Ví có 30 nghìn, tờ 10 đi ra, tờ 3 đi vào. 30 − (10 − 3) = 30 − 10 + 3.', en: 'A purse with 30 thousand; 10 goes out, 3 comes in. 30 − (10 − 3) = 30 − 10 + 3.' } },
              { text: { vi: 'Ba thẻ −2 cộng lại được −6. Nhân hai số khác dấu thì tích là số âm.', en: 'Three cards of −2 add up to −6. Two numbers with different signs have a negative product.' },
                svg: picCards, alt: { vi: 'Ba thẻ ghi −2; 3 · (−2) = −6.', en: 'Three cards showing −2; 3 · (−2) = −6.' } },
              { text: { vi: 'Mỗi dòng bớt một lần (−3) thì tích tăng 3. Xuống tới (−1) · (−3), tích là 3: âm nhân âm ra dương.', en: 'Each line has one (−3) fewer, so the product goes up 3. At (−1) · (−3) it is 3: negative times negative is positive.' },
                svg: picLadder, alt: { vi: 'Năm dòng từ 3 · (−3) = −9 xuống (−1) · (−3) = 3, mỗi dòng tích tăng 3.', en: 'Five lines from 3 · (−3) = −9 down to (−1) · (−3) = 3; the product goes up 3 each line.' } },
              { text: { vi: 'Chia là tìm thừa số còn thiếu, nên dấu của thương cũng theo quy tắc dấu của tích.', en: 'Dividing means finding the missing factor, so a quotient follows the same sign rule as a product.' },
                svg: picDiv, alt: { vi: 'Từ (−6) · 4 = −24 suy ra (−24) : (−6) = 4; từ 6 · (−4) = −24 suy ra (−24) : 6 = −4.', en: 'From (−6) · 4 = −24 we get (−24) : (−6) = 4; from 6 · (−4) = −24 we get (−24) : 6 = −4.' } },
              { text: { vi: '4 = (−2) · (−2) nên −2 cũng là ước của 4. Ước đi theo từng cặp số đối nhau.', en: '4 = (−2) · (−2), so −2 is also a divisor of 4. Divisors come in pairs of opposites.' },
                svg: picDivisors, alt: { vi: 'Trục số có các ước của 4: −4, −2, −1, 1, 2, 4; mỗi cung nối hai số đối nhau.', en: 'A number line with the divisors of 4: −4, −2, −1, 1, 2, 4; each arc joins two opposites.' } }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: { vi: 'Số 0 dễ gây nhầm: 0 = 3 · 0 nên 0 là bội của 3, và là bội của mọi số nguyên khác 0. Nhưng 0 không là ước của số nào, vì không có phép chia cho 0.', en: '0 is easy to mix up: 0 = 3 · 0, so 0 is a multiple of 3 and of every integer other than 0. But 0 is a divisor of no number, because you cannot divide by 0.' }
          },
          {
            type: 'check',
            question:
              {
                id: 'm6io-c1', type: 'mcq', kind: 'explain',
                prompt: { vi: 'Mai có 20 nghìn đồng (giả sử). Hộp màu 15 nghìn, được bớt 8 nghìn, giấy gói thêm 3 nghìn. Còn lại 20 − (15 − 8 + 3). Bỏ ngoặc được gì?', en: 'Mai has 20 thousand dong (assumed). Paints cost 15 thousand, 8 thousand off, plus 3 thousand for wrapping. That leaves 20 − (15 − 8 + 3). Without brackets?' },
                explain: { vi: 'Trả 15 thì trừ 15. Được bớt 8 thì cộng lại 8. Trả thêm 3 thì trừ thêm 3. Vậy là 20 − 15 + 8 − 3 = 10, còn 10 nghìn đồng.', en: 'Paying 15 takes away 15. The 8 off comes back. Paying 3 more takes away 3. So it is 20 − 15 + 8 − 3 = 10, and 10 thousand dong is left.' },
                options: [
                  { text: { vi: '20 − 15 − 8 + 3', en: '20 − 15 − 8 + 3' },
                    feedback: { vi: 'Mai được bớt 8 nghìn. Được bớt thì tiền trong túi nhiều lên hay ít đi?', en: 'Mai got 8 thousand off. Does that leave more money or less?' } },
                  { text: { vi: '20 − 15 + 8 − 3', en: '20 − 15 + 8 − 3' }, correct: true,
                    feedback: { vi: 'Đúng. Dấu của cả ba số hạng trong ngoặc đều đổi, khớp với chuyện mua hàng.', en: 'Right. All three terms inside the brackets change sign, which matches the shopping.' } },
                  { text: { vi: '20 − 15 + 8 + 3', en: '20 − 15 + 8 + 3' },
                    feedback: { vi: 'Con xem lại tiền giấy gói: Mai trả thêm hay nhận về?', en: 'Look at the wrapping again: does Mai pay it or get it back?' } }
                ]
              }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Ba thẻ: bỏ ngoặc sau dấu trừ; quy tắc dấu của tích; −2 và 2 đối nhau qua 0.', en: 'Three cards: removing brackets after a minus; the sign rule of products; −2 and 2 opposite each other across 0.' }
        },
        keyPoints: [
          { text: { vi: 'Trước ngoặc là dấu (−): bỏ ngoặc thì đổi dấu mọi số hạng.', en: 'Minus before brackets: removing them flips every term.' },
            svg: picMinus, alt: { vi: 'Đưa 10, nhận lại 3', en: 'Give 10, get 3 back' } },
          { text: { vi: 'Nhân hai số cùng dấu ra dương, khác dấu ra âm.', en: 'Same signs multiply to positive, different signs to negative.' },
            svg: picLadder, alt: { vi: 'Bậc thang nhân với −3', en: 'The ladder of products with −3' } },
          { text: { vi: 'Dấu của thương theo quy tắc dấu của tích.', en: 'A quotient follows the sign rule of a product.' },
            svg: picDiv, alt: { vi: 'Phép chia suy từ phép nhân', en: 'Division read back from multiplication' } },
          { text: { vi: 'Ước đi theo cặp đối nhau; 0 là bội, không là ước.', en: 'Divisors come in opposite pairs; 0 is a multiple, never a divisor.' },
            svg: picDivisors, alt: { vi: 'Các ước của 4 trên trục số', en: 'The divisors of 4 on a number line' } }
        ],
        links: [
          { lesson: 'm6-integers', note: { vi: 'Cộng, trừ số nguyên và số đối là chỗ bắt đầu của quy tắc dấu ngoặc.', en: 'Adding and subtracting integers, and opposites, are where the bracket rule starts.' } },
          { lesson: 'm6-divisibility', note: { vi: 'Ước và bội trong ℕ nay có thêm các số âm khi sang ℤ.', en: 'Divisors and multiples from ℕ gain negative numbers in ℤ.' } }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6io-p1', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Tính nhanh: (−125) · 7 · (−8).', en: 'Work out quickly: (−125) · 7 · (−8).' },
            explain: { vi: 'Đổi chỗ để nhân (−125) với (−8) trước: được 1 000. Nhân tiếp với 7 thì được 7 000.', en: 'Swap the order and multiply (−125) by (−8) first: that makes 1 000. Then times 7 makes 7 000.' },
            options: [
              { text: { vi: '7 000', en: '7 000' }, correct: true,
                feedback: { vi: 'Đúng. Hai thừa số âm ghép với nhau ra 1 000, rất dễ nhân tiếp.', en: 'Right. The two negative factors make 1 000, which is easy to multiply on.' } },
              { text: { vi: '−7 000', en: '−7 000' },
                feedback: { vi: 'Phần số đúng rồi. Con đếm lại xem tích có mấy thừa số âm.', en: 'The number part is right. Count how many negative factors there are.' } },
              { text: { vi: '−700', en: '−700' },
                feedback: { vi: 'Con tính lại 125 · 8, rồi xem lại dấu của tích.', en: 'Work out 125 · 8 again, then look at the sign of the product.' } }
            ]
          },
          {
            id: 'm6io-p2', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hùng viết 95 − 38 − 62 = 95 − (38 − 62) rồi tính ra 119. Trừ đi hai lần mà kết quả lại lớn hơn 95! Phải sửa vế phải thế nào?', en: 'Hung wrote 95 − 38 − 62 = 95 − (38 − 62) and got 119. Taking away twice gave more than 95! How should the right side be fixed?' },
            explain: { vi: 'Bỏ ngoặc để thử: 95 − (38 + 62) = 95 − 38 − 62, đúng với đề. Tính nhanh: 95 − 100 = −5. Đặt ngoặc sau dấu (−) thì số hạng nào vào ngoặc cũng phải đổi dấu.', en: 'Remove the brackets to test: 95 − (38 + 62) = 95 − 38 − 62, as given. Quickly: 95 − 100 = −5. Terms put inside brackets after a minus must also change sign.' },
            options: [
              { text: { vi: '95 + (38 − 62)', en: '95 + (38 − 62)' },
                feedback: { vi: 'Con thử bỏ ngoặc: số 38 đang được cộng vào, trong khi đề bài trừ 38.', en: 'Remove the brackets to test: 38 is being added, but the question takes 38 away.' } },
              { text: { vi: '95 − (38 + 62)', en: '95 − (38 + 62)' }, correct: true,
                feedback: { vi: 'Đúng. Trừ 38 rồi trừ 62 cũng là trừ cả tổng của chúng.', en: 'Right. Taking away 38 and then 62 is the same as taking away their sum.' } },
              { text: { vi: '(95 − 38) + 62', en: '(95 − 38) + 62' },
                feedback: { vi: 'Con thử bỏ ngoặc: số 62 đang được cộng vào, trong khi đề bài trừ 62.', en: 'Remove the brackets to test: 62 is being added, but the question takes 62 away.' } }
            ]
          },
          {
            id: 'm6io-p3', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Số −6 có tất cả bao nhiêu ước nguyên?', en: 'How many integer divisors does −6 have in all?' },
            explain: { vi: '−6 chia hết cho 1; 2; 3; 6 và cho cả bốn số đối −1; −2; −3; −6. Có tất cả 8 ước nguyên. Dấu của −6 không làm bớt ước nào.', en: '−6 is divisible by 1; 2; 3; 6 and by their four opposites −1; −2; −3; −6. That is 8 integer divisors. The sign of −6 removes none of them.' },
            options: [
              { text: { vi: '4 ước nguyên', en: '4 integer divisors' },
                feedback: { vi: 'Con thử thêm: −6 chia cho 2 ra số nào? Chia cho −2 ra số nào?', en: 'Try some more: what is −6 divided by 2? And divided by −2?' } },
              { text: { vi: '8 ước nguyên', en: '8 integer divisors' }, correct: true,
                feedback: { vi: 'Đúng. Con đã đếm đủ cả số dương và số âm.', en: 'Right. You counted both the positive and the negative ones.' } },
              { text: { vi: 'Vô số ước nguyên', en: 'Infinitely many' },
                feedback: { vi: 'Con thử một số lớn: −6 có chia hết cho 100 không?', en: 'Try a big number: is −6 divisible by 100?' } }
            ]
          },
          {
            id: 'm6io-p4', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Tích của năm số nguyên khác 0 đang là một số âm. Nếu đổi dấu cả năm thừa số thì tích mới thế nào?', en: 'Five integers, none of them 0, have a negative product. If all five change sign, what is the new product like?' },
            explain: { vi: 'Đổi dấu một thừa số thì tích đổi dấu một lần. Đổi năm lần: âm, dương, âm, dương, âm rồi dương. Thử: (−1) · 1 · 1 · 1 · 1 = −1, còn 1 · (−1) · (−1) · (−1) · (−1) = 1.', en: 'Changing the sign of one factor flips the product once. Five flips: negative, positive, negative, positive, negative, then positive. Test: (−1) · 1 · 1 · 1 · 1 = −1, but 1 · (−1) · (−1) · (−1) · (−1) = 1.' },
            options: [
              { text: { vi: 'Tích đổi thành số dương', en: 'The product becomes positive' }, correct: true,
                feedback: { vi: 'Đúng. Năm lần đổi dấu là một số lẻ lần, nên dấu của tích đổi hẳn.', en: 'Right. Five is an odd number of flips, so the sign of the product ends up changed.' } },
              { text: { vi: 'Tích vẫn là số âm', en: 'The product stays negative' },
                feedback: { vi: 'Con thử với năm số nhỏ, chẳng hạn một số −1 và bốn số 1.', en: 'Test it with five small numbers, such as one −1 and four 1s.' } },
              { text: { vi: 'Chưa biết, còn tuỳ năm số đó', en: 'Unknown, it depends on the five' },
                feedback: { vi: 'Con thử hai bộ năm số khác nhau rồi so dấu của tích trước và sau khi đổi.', en: 'Test two different sets of five and compare the signs before and after.' } }
            ]
          },
          {
            id: 'm6io-p5', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Tính hợp lí: 118 − (118 − 15) + (−48) : 6.', en: 'Work out the smart way: 118 − (118 − 15) + (−48) : 6.' },
            explain: { vi: 'Bỏ ngoặc: 118 − 118 + 15, còn 15. Chia: (−48) : 6 = −8. Cộng lại: 15 + (−8) = 7.', en: 'Remove the brackets: 118 − 118 + 15 leaves 15. Divide: (−48) : 6 = −8. Add: 15 + (−8) = 7.' },
            options: [
              { text: { vi: '−23', en: '−23' },
                feedback: { vi: 'Con bỏ ngoặc lại rồi nhìn kĩ dấu trước số 15.', en: 'Remove the brackets again and look closely at the sign before 15.' } },
              { text: { vi: '7', en: '7' }, correct: true,
                feedback: { vi: 'Đúng. Bỏ ngoặc thì 118 bị trừ mất, không cần tính 118 − 15.', en: 'Right. Without brackets the 118s cancel, so there is no need for 118 − 15.' } },
              { text: { vi: '23', en: '23' },
                feedback: { vi: 'Con xem lại thương (−48) : 6: hai số này có cùng dấu không?', en: 'Look at (−48) : 6 again: do the two numbers have the same sign?' } }
            ]
          },
          {
            id: 'm6io-p6', type: 'mcq', kind: 'connect',
            figure: { svg: picConnect, alt: { vi: 'Trục số có hai vạch đỏ ở −22 và 22. Bên phải có chấm xanh ở 0, 5, 10, 15, 20; bên trái là dấu hỏi.', en: 'A number line with red marks at −22 and 22. Blue dots at 0, 5, 10, 15, 20 on the right; a question mark on the left.' } },
            prompt: { vi: 'Trong ℕ, có 5 bội của 5 bé hơn 22 (chấm xanh trong hình). Trong ℤ, có bao nhiêu bội của 5 nằm giữa −22 và 22?', en: 'In ℕ there are 5 multiples of 5 below 22 (blue dots). In ℤ, how many multiples of 5 lie between −22 and 22?' },
            explain: { vi: 'Bên trái có thêm −5; −10; −15; −20. Số 0 là bội của 5 nhưng không có bạn đối riêng, nên chỉ đếm một lần: 4 + 1 + 4 = 9.', en: 'On the left there are also −5; −10; −15; −20. 0 is a multiple of 5 but is its own opposite, so it counts once: 4 + 1 + 4 = 9.' },
            options: [
              { text: { vi: '9 bội', en: '9 multiples' }, correct: true,
                feedback: { vi: 'Đúng. Số 0 chỉ được đếm một lần.', en: 'Right. 0 is counted only once.' } },
              { text: { vi: '10 bội', en: '10 multiples' },
                feedback: { vi: 'Con thử viết hết các số ra. Có số nào bị đếm hai lần không?', en: 'Write them all out. Is any number counted twice?' } },
              { text: { vi: '5 bội', en: '5 multiples' },
                feedback: { vi: 'Đó là số bội trong ℕ. Con nhìn sang bên trái số 0 nữa.', en: 'That is the count in ℕ. Look to the left of 0 as well.' } }
            ]
          }
        ]
      },

      apply: {
        intro: { vi: 'Con dùng phép tính với số nguyên để theo dõi kho lạnh và tính điểm thi.', en: 'Use integer operations to follow a cold store and work out a contest score.' },
        questions: [
          {
            id: 'm6io-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Một kho lạnh đang ở 0 °C. Giả sử nhiệt độ giảm đều 3 °C mỗi giờ. Sau 6 giờ, nhiệt kế trong kho chỉ bao nhiêu?', en: 'A cold store is at 0 °C. Suppose it cools steadily by 3 °C every hour. What does its thermometer read after 6 hours?' },
            explain: { vi: 'Mỗi giờ nhiệt độ thay đổi −3 °C. Sau 6 giờ: 6 · (−3) = −18. Nhiệt kế chỉ −18 °C.', en: 'Each hour the change is −3 °C. After 6 hours: 6 · (−3) = −18. The thermometer reads −18 °C.' },
            options: [
              { text: { vi: '−18 °C', en: '−18 °C' }, correct: true,
                feedback: { vi: 'Đúng. Sáu lần giảm 3 độ, bắt đầu từ 0.', en: 'Right. Six drops of 3 degrees, starting from 0.' } },
              { text: { vi: '18 °C', en: '18 °C' },
                feedback: { vi: 'Kho đang lạnh dần. Từ 0 °C lạnh thêm thì lên trên hay xuống dưới 0?', en: 'The store is getting colder. From 0 °C, does that go above or below 0?' } },
              { text: { vi: '−9 °C', en: '−9 °C' },
                feedback: { vi: 'Con thử tính từng giờ: sau 1 giờ, sau 2 giờ, sau 3 giờ…', en: 'Go hour by hour: after 1 hour, after 2 hours, after 3 hours…' } }
            ]
          },
          {
            id: 'm6io-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trong một cuộc thi toán (giả sử), mỗi câu đúng được 6 điểm, mỗi câu sai bị trừ 4 điểm. Lan đúng 5 câu, sai 7 câu. Lan được bao nhiêu điểm?', en: 'In a maths contest (assumed), each right answer earns 6 points and each wrong one loses 4 points. Lan got 5 right and 7 wrong. What is Lan’s score?' },
            explain: { vi: '5 · 6 + 7 · (−4) = 30 + (−28) = 2. Sai nhiều câu hơn mà điểm vẫn dương, vì mỗi câu đúng được nhiều điểm hơn.', en: '5 · 6 + 7 · (−4) = 30 + (−28) = 2. There are more wrong answers, yet the score is positive because each right answer is worth more.' },
            options: [
              { text: { vi: '−2 điểm', en: '−2 points' },
                feedback: { vi: 'Con so lại tổng điểm được cộng với tổng điểm bị trừ, xem phần nào nhiều hơn.', en: 'Compare the points earned with the points lost: which is more?' } },
              { text: { vi: '2 điểm', en: '2 points' }, correct: true,
                feedback: { vi: 'Đúng. Phần được cộng nhiều hơn phần bị trừ một chút.', en: 'Right. The points earned are just above the points lost.' } },
              { text: { vi: '58 điểm', en: '58 points' },
                feedback: { vi: 'Con xem lại 7 câu sai: chúng làm điểm tăng lên hay giảm đi?', en: 'Look at the 7 wrong answers again: do they raise or lower the score?' } }
            ]
          },
          {
            id: 'm6io-a3', type: 'open', kind: 'real-world',
            prompt: { vi: 'Trong ℕ, hai số khác 0 mà chia hết cho nhau thì bằng nhau. Trong ℤ, con hãy tìm hai số khác nhau mà vẫn chia hết cho nhau, rồi giải thích vì sao.', en: 'In ℕ, two numbers other than 0 that divide each other are equal. In ℤ, find two different numbers that still divide each other, and explain why.' },
            explain: { vi: 'Ví dụ 5 và −5: 5 = (−5) · (−1) nên 5 ⋮ (−5); −5 = 5 · (−1) nên (−5) ⋮ 5.', en: 'For example 5 and −5: 5 = (−5) · (−1), so 5 ⋮ (−5); −5 = 5 · (−1), so (−5) ⋮ 5.' },
            model: { vi: 'Hai số đối nhau khác 0, chẳng hạn 5 và −5. Vì 5 = (−5) · (−1) nên 5 chia hết cho −5. Vì −5 = 5 · (−1) nên −5 chia hết cho 5. Trong ℤ có số −1, nên nhân với −1 ra một số khác mà hai số vẫn chia hết cho nhau.', en: 'Two opposites other than 0, such as 5 and −5. Since 5 = (−5) · (−1), 5 is divisible by −5. Since −5 = 5 · (−1), −5 is divisible by 5. ℤ contains −1, so multiplying by −1 gives a different number while the two still divide each other.' },
            points: [
              { vi: 'Tìm được hai số khác nhau, đều khác 0.', en: 'Finds two different numbers, neither of them 0.' },
              { vi: 'Viết được mỗi số bằng số kia nhân với một số nguyên.', en: 'Writes each number as the other times an integer.' },
              { vi: 'Nói được ℤ có thêm số nào mà ℕ không có để làm được việc này.', en: 'Says which number of ℤ, missing from ℕ, makes this possible.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          { id: 'm6io-r1', front: { vi: 'Bỏ ngoặc có dấu (+) đằng trước thì làm thế nào?', en: 'How do you remove brackets with (+) in front?' },
            back: { vi: 'Giữ nguyên dấu của các số hạng trong ngoặc: a + (b − c) = a + b − c.', en: 'Keep the sign of every term inside: a + (b − c) = a + b − c.' } },
          { id: 'm6io-r2', front: { vi: 'Bỏ ngoặc có dấu (−) đằng trước thì làm thế nào?', en: 'How do you remove brackets with (−) in front?' },
            back: { vi: 'Đổi dấu tất cả các số hạng trong ngoặc: a − (b − c) = a − b + c.', en: 'Change the sign of every term inside: a − (b − c) = a − b + c.' } },
          { id: 'm6io-r3', front: { vi: 'Quy tắc dấu khi nhân hai số nguyên?', en: 'What is the sign rule for multiplying two integers?' },
            back: { vi: 'Cùng dấu ra số dương, khác dấu ra số âm. Nhân với 0 thì bằng 0.', en: 'Same signs give a positive, different signs a negative. Times 0 is 0.' } },
          { id: 'm6io-r4', front: { vi: 'Khi nào số nguyên a chia hết cho số nguyên b khác 0?', en: 'When is an integer a divisible by an integer b other than 0?' },
            back: { vi: 'Khi có số nguyên q để a = b · q. Viết là a ⋮ b, và a : b = q.', en: 'When there is an integer q with a = b · q. We write a ⋮ b, and a : b = q.' } },
          { id: 'm6io-r5', front: { vi: 'Tìm mọi ước nguyên của một số khác 0 thế nào?', en: 'How do you find all integer divisors of a number other than 0?' },
            back: { vi: 'Tìm các ước dương, rồi thêm số đối của từng ước. Số 0 không là ước của số nào.', en: 'Find the positive divisors, then add the opposite of each. 0 is never a divisor.' } },
          { id: 'm6io-r6', front: { vi: 'Tích nhiều số nguyên khác 0 khi nào dương, khi nào âm?', en: 'When is a product of integers (no 0) positive, when negative?' },
            back: { vi: 'Đếm thừa số âm: số chẵn thì tích dương, số lẻ thì tích âm.', en: 'Count the negative factors: an even number gives a positive product, an odd number a negative one.' } }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
