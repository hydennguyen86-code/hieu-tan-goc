/* Lesson: m6-decimals — Số thập phân, tính toán, làm tròn và ước lượng (Toán 6 KNTT · Chương VII Bài 28–30). */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, esc = KL.svg.esc;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#b91c1c', RUST = '#92400e', LINE = '#64748b';

  /* ---------- drawing kit: every point on a number line is measured again in the test ---------- */
  function tx(x, y, s, fill, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 24) + '" font-weight="700" fill="' + (fill || INK) + '">' + esc(s) + '</text>';
  }
  function en(s) { return s.replace(/(\d),(?=\d)/g, '$1.'); }
  /** A label with decimals: comma in Vietnamese, point in English. */
  function dec(x, y, s, fill, size) { return en(s) === s ? tx(x, y, s, fill, size || 23) : T(x, y, s, en(s), { size: size || 23, weight: 700, fill: fill || INK }); }
  function cap(x, y, vi, eng, fill) { return T(x, y, vi, eng, { size: 23, weight: 700, fill: fill || INK }); }
  function line(y, x1, x2) { return '<line class="axis" x1="' + (x1 || 22) + '" y1="' + y + '" x2="' + (x2 || 378) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function tick(x, y, big) { return '<line class="tick" x1="' + x + '" y1="' + (y - (big ? 11 : 6)) + '" x2="' + x + '" y2="' + (y + (big ? 11 : 6)) + '" stroke="' + INK + '" stroke-width="' + (big ? 2.5 : 1.5) + '"/>'; }
  function pt(x, y, fill) { return '<circle class="pt" cx="' + x + '" cy="' + y + '" r="7" fill="' + fill + '"/>'; }
  function span(x1, x2, y, fill) { return '<path class="span" d="M' + x1 + ',' + (y - 6) + ' V' + (y + 6) + ' M' + x1 + ',' + y + ' H' + x2 + ' M' + x2 + ',' + (y - 6) + ' V' + (y + 6) + '" fill="none" stroke="' + fill + '" stroke-width="2.5"/>'; }
  /** The decimal mark in a column sum: a round point, with a tail (a comma) wherever Vietnamese is shown. */
  function mark(x, y, fill) { return '<circle class="mark" cx="' + x + '" cy="' + (y - 3) + '" r="3.2" fill="' + fill + '"/><path class="vi" d="M' + (x + 1.6) + ',' + (y - 2) + ' L' + (x - 2.5) + ',' + (y + 6) + '" fill="none" stroke="' + fill + '" stroke-width="2.6"/>'; }

  /* ---------- opening: two readings of one digital thermometer ---------- */
  function meter(x, t, fill) {
    return '<rect x="' + x + '" y="118" width="172" height="104" rx="16" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/><rect x="' + (x + 9) + '" y="128" width="154" height="68" rx="8" fill="#ecfccb" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle cx="' + (x + 86) + '" cy="209" r="6" fill="' + LINE + '"/>' + dec(x + 86, 158, t, fill, 24);
  }
  var rays = [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = KL.svg.onCircle(296, 32, 17, i * 45), b = KL.svg.onCircle(296, 32, 24, i * 45); return '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="#f59e0b" stroke-width="3"/>'; }).join('');
  var picHook = card('<path d="M112,16 A22,22 0 1 0 124,52 A26,26 0 0 1 112,16 Z" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>' + rays + '<circle cx="296" cy="32" r="12" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>' +
    meter(18, '−3,25 °C', INK) + meter(210, '−3,8 °C', INK) + cap(104, 82, 'Tối qua', 'Last night') + cap(296, 82, 'Sáng sớm', 'Early morning'), 238);

  /* ---------- the chain ---------- */
  /* 100 px for 1 unit, zero at 330 */
  var picSize = card(line(110) + [-3, -2, -1, 0].map(function (k) { return tick(330 + 100 * k, 110, true) + tx(330 + 100 * k, 146, k < 0 ? '−' + -k : '0', INK, 23); }).join('') +
    pt(60, 110, RED) + span(60, 330, 70, BLUE) + cap(195, 28, 'phần số: 2,7', 'size: 2.7', BLUE) + dec(60, 186, '−2,7', RED), 220);

  /* 320 px for 1 unit: −3 at 40, −2 at 360 */
  var tenths = ''; for (var i = 0; i <= 10; i++) tenths += tick(40 + 32 * i, 90, i % 10 === 0);
  var picCompare = card(line(90) + tenths + pt(136, 90, RED) + pt(248, 90, BLUE) + dec(136, 38, '−2,7', RED) + dec(248, 38, '−2,35', BLUE) + tx(40, 128, '−3', INK, 23) + tx(360, 128, '−2', INK, 23) +
    arrow(180, 122, 100, 122, LINE, 4) + dec(200, 172, '−2,7 < −2,35', INK), 208);

  function row(y, a, b, fill) { return tx(162, y, a, fill, 28) + mark(192, y, RUST) + tx(218, y, b[0], fill, 28) + tx(250, y, b[1], fill, 28); }
  var picColumn = card('<rect x="182" y="14" width="20" height="142" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' + row(48, '2', '45', INK) + tx(122, 72, '+', INK, 28) + row(92, '1', '30', INK) +
    '<line x1="104" y1="110" x2="176" y2="110" stroke="' + INK + '" stroke-width="3"/><line x1="208" y1="110" x2="274" y2="110" stroke="' + INK + '" stroke-width="3"/>' + row(144, '3', '75', GREEN) +
    cap(200, 190, 'Thẳng cột dấu phẩy', 'Decimal points in one column', RUST), 226);

  /* 100 px for 1 unit, zero at 250 */
  var picSigns = card(line(130) + [-2, -1, 0, 1].map(function (k) { return tick(250 + 100 * k, 130, true) + tx(250 + 100 * k, 168, k < 0 ? '−' + -k : String(k), INK, 23); }).join('') + pt(100, 130, RED) + pt(190, 130, GREEN) +
    '<path class="jump" d="M100,118 Q145,64 190,118" fill="none" stroke="' + BLUE + '" stroke-width="3"/><path d="M178,110 L190,118 L192,104" fill="none" stroke="' + BLUE + '" stroke-width="3"/>' + dec(145, 40, '+0,9', BLUE) + dec(62, 90, '−1,5', RED) + dec(238, 90, '−0,6', GREEN) +
    dec(200, 210, '(−1,5) + 0,9 = −0,6', INK), 246);

  var cells = '';
  for (var r = 0; r < 10; r++) for (var c = 0; c < 10; c++) cells += '<rect class="' + (r < 3 && c < 5 ? 'both' : 'o') + '" x="' + (120 + 16 * c) + '" y="' + (62 + 16 * r) + '" width="16" height="16" fill="' + (r < 3 && c < 5 ? '#86efac' : r < 3 || c < 5 ? '#dbeafe' : '#fff') + '" stroke="' + LINE + '" stroke-width="1"/>';
  var picTimes = card(dec(160, 22, '0,5', BLUE) + span(120, 200, 52, BLUE) + cells + '<rect x="120" y="62" width="160" height="160" fill="none" stroke="' + INK + '" stroke-width="2.5"/><path class="span" d="M100,62 H112 M106,62 V110 M100,110 H112" fill="none" stroke="' + GREEN + '" stroke-width="2.5"/>' +
    dec(64, 82, '0,3', GREEN) + dec(200, 254, '0,3 · 0,5 = 0,15', INK), 290);

  /* 20 px for 0,1: the strip is 1,5 long and is cut into pieces of 0,3 */
  var pieces = ''; for (var k = 0; k < 15; k++) pieces += '<rect class="tenth" x="' + (50 + 20 * k) + '" y="70" width="20" height="40" fill="' + (Math.floor(k / 3) % 2 ? '#bfdbfe' : '#fde68a') + '" stroke="' + LINE + '" stroke-width="1"/>';
  var picDivide = card(dec(200, 24, '1,5', INK) + span(50, 350, 56, INK) + pieces + [0, 1, 2, 3, 4].map(function (j) { return '<rect class="piece" x="' + (50 + 60 * j) + '" y="70" width="60" height="40" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' + dec(80 + 60 * j, 138, '0,3', RUST); }).join('') +
    dec(200, 198, '1,5 : 0,3 = 15 : 3 = 5', INK), 234);

  /* 32 px for 0,01 */
  function roundLine(x, target, left, right, value, result) {
    var s = line(110), i;
    for (i = 0; i <= 10; i++) s += tick(40 + 32 * i, 110, i % 5 === 0);
    s += pt(x, 110, RED) + '<circle class="ring" cx="' + target + '" cy="110" r="12" fill="none" stroke="' + GREEN + '" stroke-width="3.5"/>';
    var dir = target > x ? 1 : -1;
    return s + arrow(x + 14 * dir, 82, target - 6 * dir, 82, GREEN, 4) + dec(x - 8 * dir, 38, value, RED) + dec(40, 150, left, target === 40 ? GREEN : INK) + dec(360, 150, right, target === 360 ? GREEN : INK) + dec(200, 204, value + ' ≈ ' + result, INK);
  }
  var picRound = card(roundLine(264, 360, '2,3', '2,4', '2,37', '2,4'), 240);
  var picRoundNeg = card(roundLine(136, 40, '−2,4', '−2,3', '−2,37', '−2,4'), 240);

  /* ---------- question p6: the unit square with one hundredth marked ---------- */
  var unit = '';
  for (r = 0; r < 10; r++) for (c = 0; c < 10; c++) unit += '<rect class="' + (r === 0 && c === 9 ? 'one' : 'o') + '" x="' + (60 + 16 * c) + '" y="' + (50 + 16 * r) + '" width="16" height="16" fill="' + (r === 0 && c === 9 ? '#fb923c' : '#fff') + '" stroke="' + LINE + '" stroke-width="1"/>';
  var picHundredth = card(tx(140, 32, '1', INK, 26) + unit + '<rect x="60" y="50" width="160" height="160" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' + arrow(284, 58, 226, 58, '#c2410c', 4) + dec(326, 64, '0,01', '#c2410c'), 226);

  /* ---------- summary ---------- */
  function digit(x, s, hot) { return '<rect x="' + x + '" y="156" width="42" height="50" rx="8" fill="' + (hot ? '#fef3c7' : '#fff') + '" stroke="' + (hot ? '#d97706' : LINE) + '" stroke-width="' + (hot ? 3.5 : 2) + '"/>' + tx(x + 21, 190, s, INK, 26); }
  var picSummary = card(line(34) + tick(330, 34, true) + tx(330, 72, '0', INK, 23) + pt(90, 34, RED) + pt(210, 34, BLUE) + arrow(196, 60, 104, 60, LINE, 4) + cap(200, 102, 'Âm: càng xa 0 càng bé', 'Farther below 0 is smaller') +
    digit(104, '5') + mark(155, 194, INK) + digit(164, '8') + digit(212, '2', true) + digit(260, '9') + arrow(233, 142, 233, 154, '#d97706', 3) + cap(200, 236, 'Làm tròn: xem một chữ số', 'Rounding: look at one digit'), 274);

  root.KL.registerLesson({
    id: 'm6-decimals',
    version: 2,
    minutes: 35,
    summary: {
      vi: 'So sánh và tính với số thập phân âm thế nào cho đúng? Làm tròn và ước lượng giúp gì khi con đi mua đồ?',
      en: 'How do you compare and compute with negative decimals? How do rounding and estimating help when you go shopping?'
    },
    terms: [
      { vi: 'phân số thập phân', en: 'decimal fraction' },
      { vi: 'số thập phân âm', en: 'negative decimal' },
      { vi: 'làm tròn số thập phân', en: 'rounding decimals' },
      { vi: 'ước lượng kết quả', en: 'estimating results' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Làm tròn và ước lượng', en: 'Rounding and estimating' }, url: 'https://www.youtube.com/watch?v=gGXVtSk9I9c' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tính toán với số thập phân', en: 'Computing with decimals' }, url: 'https://www.youtube.com/watch?v=KfdwK2qJXwo' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Số thập phân', en: 'Decimals' }, url: 'https://www.youtube.com/watch?v=4ylM53Hp5d4' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Comparing and computing negative decimals', en: 'Comparing and computing negative decimals' },
        url: 'https://www.youtube.com/results?search_query=comparing+and+computing+negative+decimals+middle+school'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Rounding decimals on a number line', en: 'Rounding decimals on a number line' },
        url: 'https://www.youtube.com/results?search_query=rounding+decimals+number+line+explained'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Giả sử trên đỉnh Mẫu Sơn, nhiệt kế tối qua chỉ −3,25 °C, sáng sớm nay chỉ −3,8 °C. Bạn An bảo: "Tối qua lạnh hơn, vì 25 lớn hơn 8."',
          en: 'Suppose a thermometer on Mau Son peak showed −3.25 °C last night and −3.8 °C early this morning. An says, "Last night was colder, because 25 is greater than 8."'
        },
        prompt: { vi: 'Theo con, lúc nào lạnh hơn?', en: 'What do you think: when was it colder?' },
        figure: { svg: picHook, alt: { vi: 'Nhiệt kế điện tử tối qua chỉ −3,25 °C và sáng sớm nay chỉ −3,8 °C', en: 'A digital thermometer showing −3.25 °C last night and −3.8 °C early this morning' } },
        options: [
          { text: { vi: 'Tối qua', en: 'Last night' } },
          { text: { vi: 'Sáng sớm nay', en: 'Early this morning' } },
          { text: { vi: 'Hai lúc lạnh như nhau', en: 'Both times were equally cold' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Sáng sớm nay lạnh hơn. Viết 3,8 thành 3,80 rồi so với 3,25: 3,80 lớn hơn. Vậy −3,8 nằm xa số 0 hơn về bên trái, tức là nhiệt độ thấp hơn.',
          en: 'Early this morning was colder. Write 3.8 as 3.80 and compare it with 3.25: 3.80 is greater. So −3.8 is farther to the left of 0, which means a lower temperature.'
        }
      },

      explore: {
        intro: { vi: 'Con đoán số làm tròn trước, trục số hiện ra sau. Đoán sai thì con làm đúng một số khác rồi mới quay lại số đó.', en: 'Guess the rounded number first; the number line appears afterwards. After a wrong guess, get another number right before coming back.' },
        widget: 'm6-decimals/round-line',
        tasks: [
          { id: 'round-down', text: { vi: 'Thẻ 1: tìm 2 số mà chữ số ở hàng làm tròn được giữ nguyên, đoán đúng ngay lần đầu.', en: 'Tab 1: find 2 numbers whose digit in the rounding place stays the same, and guess right the first time.' }, auto: true },
          { id: 'round-up', text: { vi: 'Thẻ 1: tìm 2 số mà chữ số ở hàng làm tròn phải tăng 1, đoán đúng ngay lần đầu.', en: 'Tab 1: find 2 numbers whose digit in the rounding place goes up by 1, and guess right the first time.' }, auto: true },
          { id: 'round-neg', text: { vi: 'Thẻ 2: làm tròn đúng ngay lần đầu 2 số thập phân âm.', en: 'Tab 2: round 2 negative decimals right the first time.' }, auto: true }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              { text: { vi: 'Bỏ dấu trừ của −2,7 thì còn 2,7, gọi là phần số của −2,7. Nó cho biết −2,7 cách số 0 bao xa.', en: 'Take the minus sign off −2.7 and 2.7 is left. We call 2.7 the size of −2.7. It tells how far −2.7 is from 0.' }, svg: picSize,
                alt: { vi: 'Trên trục số, −2,7 nằm bên trái số 0 và cách số 0 đúng 2,7 đơn vị', en: 'On a number line, −2.7 is to the left of 0, exactly 2.7 units away' } },
              { text: { vi: 'Với hai số âm, số nào có phần số lớn hơn thì nằm xa hơn về bên trái, nên bé hơn.', en: 'Of two negative numbers, the one with the larger size lies farther to the left, so it is smaller.' }, svg: picCompare,
                alt: { vi: 'Trục số phóng to từ −3 đến −2: −2,7 nằm bên trái −2,35', en: 'Number line enlarged from −3 to −2: −2.7 lies to the left of −2.35' } }
            ]
          },
          {
            type: 'chain',
            items: [
              { text: { vi: 'Đặt tính cộng, trừ: viết các dấu phẩy thẳng một cột. Khi đó các chữ số cùng hàng cũng thẳng cột với nhau.', en: 'In column addition and subtraction, write the decimal points in one column. Then digits of the same place line up too.' }, svg: picColumn,
                alt: { vi: 'Đặt tính 2,45 cộng 1,30 được 3,75, ba dấu phẩy thẳng một cột', en: 'Column sum 2.45 plus 1.30 makes 3.75, with the three decimal points in one column' } },
              { text: { vi: 'Cộng hai số khác dấu: lấy phần số lớn trừ phần số bé, rồi viết dấu của số có phần số lớn hơn.', en: 'To add numbers with different signs, subtract the smaller size from the larger, then write the sign of the number with the larger size.' }, svg: picSigns,
                alt: { vi: 'Trên trục số, từ −1,5 nhảy sang phải 0,9 đơn vị thì tới −0,6', en: 'On a number line, a jump of 0.9 to the right from −1.5 lands on −0.6' } },
              { text: { vi: 'Nhân như số tự nhiên: 3 · 5 = 15. Tích có 2 chữ số sau dấu phẩy, bằng hai thừa số cộng lại.', en: 'Multiply as whole numbers: 3 · 5 = 15. The two factors have 2 decimal places in all, so the product has 2 as well.' }, svg: picTimes,
                alt: { vi: 'Lưới 100 ô: 3 hàng và 5 cột giao nhau ở 15 ô, tức là 0,15', en: 'A grid of 100 squares: 3 rows and 5 columns cross in 15 squares, which is 0.15' } },
              { text: { vi: 'Chia cho số thập phân: nhân cả hai số với 10, 100… để số chia thành số tự nhiên. Thương không đổi.', en: 'To divide by a decimal, multiply both numbers by 10, 100… until the divisor is a whole number. The quotient stays the same.' }, svg: picDivide,
                alt: { vi: 'Băng dài 1,5 cắt thành các đoạn 0,3 được 5 đoạn', en: 'A strip of length 1.5 cut into pieces of 0.3 makes 5 pieces' } }
            ]
          },
          {
            type: 'chain',
            items: [
              { text: { vi: 'Làm tròn: xem chữ số ngay bên phải hàng làm tròn. Bé hơn 5 thì giữ nguyên, từ 5 trở lên thì tăng 1.', en: 'To round, look at the digit just right of the rounding place. Below 5, keep the digit; 5 or more, add 1.' }, svg: picRound,
                alt: { vi: 'Trục số từ 2,3 đến 2,4: 2,37 gần 2,4 hơn nên làm tròn thành 2,4', en: 'Number line from 2.3 to 2.4: 2.37 is closer to 2.4, so it rounds to 2.4' } },
              { text: { vi: 'Với số âm, con làm tròn phần số rồi viết lại dấu trừ.', en: 'For a negative number, round its size and then write the minus sign again.' }, svg: picRoundNeg,
                alt: { vi: 'Trục số từ −2,4 đến −2,3: −2,37 gần −2,4 hơn nên làm tròn thành −2,4', en: 'Number line from −2.4 to −2.3: −2.37 is closer to −2.4, so it rounds to −2.4' } }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: { vi: 'Số nguyên trừ số thập phân: viết thêm chữ số 0 cho đủ hàng. Ví dụ 5 − 1,35 viết thành 5,00 − 1,35 = 3,65.', en: 'Whole number minus decimal: write zeros to fill the places. For example 5 − 1.35 becomes 5.00 − 1.35 = 3.65.' }
          },
          {
            type: 'check',
            question: {
              id: 'm6de-c1', type: 'mcq', kind: 'explain',
              prompt: { vi: 'Làm tròn số 24,067 đến hàng phần mười thì được số nào?', en: 'What do you get when you round 24.067 to the nearest tenth?' },
              explain: { vi: 'Hàng phần mười là chữ số 0. Ngay bên phải là 6, lớn hơn 5, nên 0 tăng thành 1: 24,1.', en: 'The tenths digit is 0. Just to its right is 6, more than 5, so 0 goes up to 1: 24.1.' },
              options: [
                { text: { vi: '24,0', en: '24.0' }, feedback: { vi: 'Con chọn đúng hàng rồi. Giờ con xem lại chữ số ngay bên phải nó.', en: 'You have the right place. Now look again at the digit just to its right.' } },
                { text: { vi: '24,1', en: '24.1' }, correct: true, feedback: { vi: 'Đúng rồi! 24,067 gần số này hơn 24,0.', en: 'Right! 24.067 is closer to this than to 24.0.' } },
                { text: { vi: '24,07', en: '24.07' }, feedback: { vi: 'Con đã làm tròn đến hàng phần trăm. Hàng phần mười đứng ngay sau dấu phẩy.', en: 'You rounded to the nearest hundredth. The tenths place comes just after the decimal point.' } }
              ]
            }
          }
        ]
      },

      summary: {
        figure: { svg: picSummary, alt: { vi: 'Trên trục số, điểm âm xa số 0 hơn thì bé hơn; khi làm tròn chỉ xem một chữ số', en: 'On a number line, the negative point farther from 0 is smaller; when rounding, look at one digit only' } },
        keyPoints: [
          { text: { vi: 'Hai số âm: số nào có phần số lớn hơn thì bé hơn.', en: 'Two negative numbers: the one with the larger size is smaller.' }, svg: picCompare, alt: { vi: '−2,7 nằm bên trái −2,35', en: '−2.7 lies to the left of −2.35' } },
          { text: { vi: 'Cộng, trừ: dấu phẩy thẳng một cột, dấu tính như số nguyên.', en: 'Add, subtract: decimal points in one column, signs as with integers.' }, svg: picColumn, alt: { vi: 'Đặt tính thẳng cột dấu phẩy', en: 'A column sum with the decimal points in line' } },
          { text: { vi: 'Nhân: đếm chữ số sau dấu phẩy. Chia: đổi số chia thành số nguyên.', en: 'Multiply: count the decimal places. Divide: turn the divisor into a whole number.' }, svg: picDivide, alt: { vi: 'Băng 1,5 cắt thành 5 đoạn 0,3', en: 'A strip of 1.5 cut into 5 pieces of 0.3' } },
          { text: { vi: 'Làm tròn: xem chữ số ngay bên phải hàng làm tròn.', en: 'Rounding: look at the digit just right of the rounding place.' }, svg: picRound, alt: { vi: '2,37 làm tròn thành 2,4', en: '2.37 rounds to 2.4' } }
        ],
        links: [
          { lesson: 'm6-fractions', note: { vi: 'Số thập phân là cách viết khác của phân số có mẫu 10, 100, 1 000.', en: 'A decimal is another way to write a fraction with denominator 10, 100, 1 000.' } },
          { lesson: 'm5-decimals', note: { vi: 'Hàng phần mười, hàng phần trăm và cách đặt tính ở lớp 5 vẫn dùng cho số âm.', en: 'Tenths, hundredths and column sums from grade 5 still work with negative numbers.' } },
          { lesson: 'm6-percent', note: { vi: 'Khi tính phần trăm, con sẽ nhân, chia và làm tròn số thập phân rất nhiều.', en: 'Working with percentages needs a lot of multiplying, dividing and rounding of decimals.' } }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6de-p1', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Tính (−2,4) + 5,15.', en: 'Compute (−2.4) + 5.15.' },
            explain: { vi: 'Hai số khác dấu, 5,15 có phần số lớn hơn nên tổng dương: 5,15 − 2,40 = 2,75.', en: 'The signs differ and 5.15 has the larger size, so the sum is positive: 5.15 − 2.40 = 2.75.' },
            options: [
              { text: { vi: '2,75', en: '2.75' }, correct: true, feedback: { vi: 'Đúng rồi! Từ −2,4 đi sang phải 5,15 đơn vị thì vượt qua số 0.', en: 'Right! Going 5.15 units to the right from −2.4 takes you past 0.' } },
              { text: { vi: '7,55', en: '7.55' }, feedback: { vi: 'Con đã bỏ quên dấu trừ và cộng hai phần số. Con thử nhảy trên trục số từ −2,4.', en: 'You left out the minus sign and added the sizes. Try jumping on a number line from −2.4.' } },
              { text: { vi: '−2,75', en: '−2.75' }, feedback: { vi: 'Con xem lại dấu: số nào có phần số lớn hơn?', en: 'Check the sign: which number has the larger size?' } }
            ]
          },
          {
            id: 'm6de-p2', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'An tính 1,2 · 0,4 = 4,8. An đã sai ở đâu?', en: 'An worked out 1.2 · 0.4 = 4.8. Where did An go wrong?' },
            explain: { vi: '12 · 4 = 48 là đúng. Hai thừa số có tất cả 2 chữ số sau dấu phẩy nên tích là 0,48. Nhân với 0,4 thì tích bé hơn 1,2 là hợp lí.', en: '12 · 4 = 48 is right. The factors have 2 decimal places in all, so the product is 0.48. Multiplying by 0.4 should give less than 1.2.' },
            options: [
              { text: { vi: 'Sai phép nhân: 12 · 4 không bằng 48', en: 'The multiplication: 12 · 4 is not 48' }, feedback: { vi: 'Con nhẩm lại 12 · 4 xem. Phần đó An làm đúng.', en: 'Work out 12 · 4 again. An did that part right.' } },
              { text: { vi: 'Sai dấu phẩy: tích phải bé hơn 1,2', en: 'The point: the product must be under 1.2' }, correct: true, feedback: { vi: 'Đúng rồi! Lấy chưa tới một nửa của 1,2 thì không thể ra 4,8.', en: 'Right! Less than half of 1.2 cannot be 4.8.' } },
              { text: { vi: 'Sai dấu phẩy: tích phải là 48', en: 'The point: the product must be 48' }, feedback: { vi: 'Thừa số 0,4 bé hơn 1. Vậy tích phải lớn hơn hay bé hơn 1,2?', en: 'The factor 0.4 is less than 1. So should the product be more or less than 1.2?' } }
            ]
          },
          {
            id: 'm6de-p3', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Đánh dấu hai điểm −7,52 và −7,6 trên trục số. Điểm nào nằm bên phải, và hai điểm cách nhau bao nhiêu đơn vị?', en: 'Mark the points −7.52 and −7.6 on a number line. Which point is on the right, and how many units apart are they?' },
            explain: { vi: 'Viết −7,6 thành −7,60. Vì 7,52 < 7,60 nên −7,52 > −7,60 và nằm bên phải. Khoảng cách là 7,60 − 7,52 = 0,08.', en: 'Write −7.6 as −7.60. Since 7.52 < 7.60, −7.52 > −7.60 and lies on the right. The distance is 7.60 − 7.52 = 0.08.' },
            options: [
              { text: { vi: 'Điểm −7,52; cách nhau 0,08', en: 'Point −7.52; 0.08 apart' }, correct: true, feedback: { vi: 'Đúng rồi! Điểm này gần số 0 hơn một chút.', en: 'Right! This point is a little closer to 0.' } },
              { text: { vi: 'Điểm −7,6; cách nhau 0,46', en: 'Point −7.6; 0.46 apart' }, feedback: { vi: 'Con đã so 6 với 52. Con viết thêm chữ số 0 vào −7,6 rồi so lại.', en: 'You compared 6 with 52. Write a zero after −7.6 and compare again.' } },
              { text: { vi: 'Điểm −7,52; cách nhau 0,46', en: 'Point −7.52; 0.46 apart' }, feedback: { vi: 'Con chọn đúng điểm. Khi trừ, con đặt các dấu phẩy thẳng một cột nhé.', en: 'The point is right. When you subtract, keep the decimal points in one column.' } }
            ]
          },
          {
            id: 'm6de-p4', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Cần làm tròn 1,448 đến hàng phần mười. Bảo làm tròn đến hàng phần trăm trước, rồi lấy số đó làm tròn đến hàng phần mười. Kết quả của Bảo thế nào?', en: 'Round 1.448 to the nearest tenth. Bao first rounds to the nearest hundredth, then rounds that number to the nearest tenth. How does his result turn out?' },
            explain: { vi: 'Bảo làm 1,448 → 1,45 → 1,5. Làm một lần thì chữ số bên phải hàng phần mười là 4 nên được 1,4. Số 1,448 gần 1,4 hơn 1,5.', en: 'Bao gets 1.448 → 1.45 → 1.5. In one go, the digit right of the tenths place is 4, so it is 1.4. The number 1.448 is closer to 1.4 than to 1.5.' },
            options: [
              { text: { vi: 'Lớn hơn kết quả đúng', en: 'Greater than the right result' }, correct: true, feedback: { vi: 'Đúng rồi! Bước thứ nhất đã đẩy số lên quá sớm.', en: 'Right! The first step pushed the number up too early.' } },
              { text: { vi: 'Bằng kết quả đúng', en: 'Equal to the right result' }, feedback: { vi: 'Con viết ra số sau từng bước của Bảo, rồi so với khi làm tròn một lần.', en: 'Write down the number after each of Bao\'s steps, then compare with rounding in one go.' } },
              { text: { vi: 'Bé hơn kết quả đúng', en: 'Less than the right result' }, feedback: { vi: 'Con xem bước thứ nhất làm số 1,448 lớn lên hay bé đi.', en: 'Look at the first step: does it make 1.448 larger or smaller?' } }
            ]
          },
          {
            id: 'm6de-p5', type: 'mcq', kind: 'compute',
            prompt: { vi: 'Thang máy đang đi xuống. Giả sử mỗi giây độ cao của nó thay đổi −0,9 m. Sau mấy giây thì độ cao thay đổi tất cả −3,6 m?', en: 'A lift is going down. Suppose its height changes by −0.9 m every second. After how many seconds is the total change −3.6 m?' },
            explain: { vi: 'Tìm xem −3,6 gấp mấy lần −0,9: (−3,6) : (−0,9) = 36 : 9 = 4. Thử lại: 4 · (−0,9) = −3,6.', en: 'Find how many times −0.9 goes into −3.6: (−3.6) : (−0.9) = 36 : 9 = 4. Check: 4 · (−0.9) = −3.6.' },
            options: [
              { text: { vi: '4 giây', en: '4 seconds' }, correct: true, feedback: { vi: 'Đúng rồi! Cộng −0,9 từng giây một thì vừa đủ.', en: 'Right! Adding −0.9 second by second comes out exactly.' } },
              { text: { vi: '2,7 giây', en: '2.7 seconds' }, feedback: { vi: 'Con đã lấy 3,6 trừ 0,9. Mỗi giây thang lại xuống thêm một lần, con đếm số lần nhé.', en: 'You took 0.9 away from 3.6. The lift drops again every second, so count the drops.' } },
              { text: { vi: '0,4 giây', en: '0.4 seconds' }, feedback: { vi: 'Chưa hết giây đầu thì thang chưa xuống đủ 0,9 m. Con xem lại chỗ đặt dấu phẩy.', en: 'Before one second is over the lift has not even dropped 0.9 m. Check the decimal point.' } }
            ]
          },
          {
            id: 'm6de-p6', type: 'mcq', kind: 'connect',
            figure: { svg: picHundredth, alt: { vi: 'Hình vuông 1 đơn vị chia thành 100 ô nhỏ, một ô được tô là 0,01', en: 'A square of 1 unit cut into 100 small squares; one coloured square is 0.01' } },
            prompt: { vi: 'Con đếm xem 1 đơn vị có bao nhiêu ô 0,01. Từ đó tính nhẩm (−4,5) : (−0,01).', en: 'Count how many squares of 0.01 make 1 unit. Then work out (−4.5) : (−0.01) in your head.' },
            explain: { vi: 'Một đơn vị có 100 ô 0,01, nên 4,5 đơn vị có 4,5 · 100 = 450 ô. Hai số cùng dấu nên thương dương: 450.', en: 'One unit has 100 squares of 0.01, so 4.5 units have 4.5 · 100 = 450 squares. The signs are the same, so the quotient is positive: 450.' },
            options: [
              { text: { vi: '450', en: '450' }, correct: true, feedback: { vi: 'Đúng rồi! Chia cho 0,01 giống như nhân với 100.', en: 'Right! Dividing by 0.01 is like multiplying by 100.' } },
              { text: { vi: '−450', en: '−450' }, feedback: { vi: 'Con đếm số ô đúng rồi. Con xem lại dấu của thương hai số âm.', en: 'You counted the squares right. Check the sign when both numbers are negative.' } },
              { text: { vi: '0,045', en: '0.045' }, feedback: { vi: 'Con đã nhân với 0,01. Phép chia hỏi có bao nhiêu ô, nên phải ra số lớn.', en: 'You multiplied by 0.01. The division asks how many squares there are, so expect a large number.' } }
            ]
          }
        ]
      },

      apply: {
        intro: { vi: 'Mua cam, đo mực nước, cho xe qua cầu: số thập phân có mặt ở khắp nơi.', en: 'Buying oranges, measuring water, driving over a bridge: decimals are everywhere.' },
        questions: [
          {
            id: 'm6de-a1', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Huy có 120 000 đồng, chọn túi cam 2,9 kg, giá 38 000 đồng một ki-lô-gam (giả sử). Huy nhẩm 3 · 40 000 = 120 000. Huy có đủ tiền không?', en: 'Huy has 120 000 VND and picks a 2.9 kg bag of oranges at 38 000 VND per kilogram (assumed). He estimates 3 · 40 000 = 120 000. Does he have enough money?' },
            explain: { vi: 'Huy làm tròn cả hai số lên: 2,9 lên 3 và 38 000 lên 40 000. Tiền thật phải trả luôn ít hơn 120 000 đồng (đúng ra là 110 200 đồng).', en: 'Huy rounded both numbers up: 2.9 to 3 and 38 000 to 40 000. The real price is always less than 120 000 VND (exactly 110 200 VND).' },
            options: [
              { text: { vi: 'Chắc chắn đủ tiền', en: 'Yes, certainly enough' }, correct: true, feedback: { vi: 'Đúng rồi! Cả hai số đều được làm tròn lên nên ước lượng này an toàn.', en: 'Right! Both numbers were rounded up, so this estimate is safe.' } },
              { text: { vi: 'Có thể thiếu tiền', en: 'It may not be enough' }, feedback: { vi: 'Con so 2,9 với 3 và 38 000 với 40 000: Huy đã nhẩm nhiều hơn hay ít hơn thật?', en: 'Compare 2.9 with 3 and 38 000 with 40 000: is his estimate more or less than the real price?' } },
              { text: { vi: 'Phải đặt tính mới biết được', en: 'Only an exact sum can tell' }, feedback: { vi: 'Con thử xem Huy đã làm tròn hai số lên hay xuống. Biết điều đó là quyết định được.', en: 'See whether Huy rounded the two numbers up or down. That is enough to decide.' } }
            ]
          },
          {
            id: 'm6de-a2', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Trên thành giếng có vạch 0. Mặt nước đang ở mức −0,25 m, tức là thấp hơn vạch. Sau cơn mưa, nước dâng thêm 0,08 m (giả sử). Mặt nước ở mức nào?', en: 'A well has a 0 mark on its wall. The water is at −0.25 m, which is below the mark. After rain the water rises 0.08 m (assumed). What is the new level?' },
            explain: { vi: 'Nước dâng thêm nghĩa là cộng: (−0,25) + 0,08 = −(0,25 − 0,08) = −0,17 (m). Mặt nước vẫn thấp hơn vạch 0.', en: 'Rising means adding: (−0.25) + 0.08 = −(0.25 − 0.08) = −0.17 (m). The water is still below the 0 mark.' },
            options: [
              { text: { vi: '−0,17 m', en: '−0.17 m' }, correct: true, feedback: { vi: 'Đúng rồi! Nước lên gần vạch hơn nhưng chưa tới vạch.', en: 'Right! The water is closer to the mark but has not reached it.' } },
              { text: { vi: '−0,33 m', en: '−0.33 m' }, feedback: { vi: 'Mức này thấp hơn lúc đầu. Con đọc lại xem nước dâng lên hay hạ xuống.', en: 'This level is lower than before. Read again: did the water rise or fall?' } },
              { text: { vi: '0,17 m', en: '0.17 m' }, feedback: { vi: 'Mức này cao hơn vạch 0. Con xem nước dâng 0,08 m đã đủ để tới vạch chưa.', en: 'This level is above the 0 mark. Is a rise of 0.08 m enough to reach the mark?' } }
            ]
          },
          {
            id: 'm6de-a3', type: 'open', kind: 'real-world',
            prompt: { vi: 'Xe tải không hàng nặng 11,5 tấn, tính cả người lái. Xe chở 8 kiện hàng, mỗi kiện 1,4 tấn. Giả sử cầu chỉ cho xe và hàng không quá 23 tấn. Xe có được qua không? Con giải thích từng bước.', en: 'An empty truck weighs 11.5 tonnes, driver included. It carries 8 crates of 1.4 tonnes each. Suppose a bridge allows no more than 23 tonnes for truck and load. Can the truck cross? Explain each step.' },
            explain: { vi: 'Hàng nặng 8 · 1,4 = 11,2 tấn. Cả xe và hàng nặng 11,5 + 11,2 = 22,7 tấn, không quá 23 tấn. Xe được qua cầu.', en: 'The load is 8 · 1.4 = 11.2 tonnes. Truck and load are 11.5 + 11.2 = 22.7 tonnes, no more than 23 tonnes. The truck may cross.' },
            model: { vi: 'Khối lượng 8 kiện hàng: 8 · 1,4 = 11,2 (tấn). Khối lượng cả xe và hàng: 11,5 + 11,2 = 22,7 (tấn). Vì 22,7 < 23 nên xe được qua cầu. Ở đây con không nên làm tròn xuống để so, vì có thể tưởng xe nhẹ hơn thật.', en: 'The 8 crates: 8 · 1.4 = 11.2 (tonnes). Truck and load: 11.5 + 11.2 = 22.7 (tonnes). Since 22.7 < 23, the truck may cross. Do not round down before comparing here, because the truck would seem lighter than it really is.' },
            points: [
              { vi: 'Tính được khối lượng của 8 kiện hàng.', en: 'Finds the mass of the 8 crates.' },
              { vi: 'Cộng thêm khối lượng của xe, dấu phẩy thẳng cột.', en: 'Adds the mass of the truck with the decimal points in line.' },
              { vi: 'So tổng với 23 tấn rồi kết luận xe có được qua hay không.', en: 'Compares the total with 23 tonnes and says whether the truck may cross.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          { id: 'm6de-r1', front: { vi: 'So sánh hai số thập phân âm thế nào?', en: 'How do you compare two negative decimals?' }, back: { vi: 'So hai phần số (bỏ dấu trừ). Số nào có phần số lớn hơn thì bé hơn, ví dụ −6,3 < −6,18.', en: 'Compare their sizes (without the minus signs). The one with the larger size is smaller, for example −6.3 < −6.18.' } },
          { id: 'm6de-r2', front: { vi: 'Đặt dấu phẩy ở đâu khi nhân hai số thập phân?', en: 'Where does the decimal point go in a product of two decimals?' }, back: { vi: 'Nhân như số tự nhiên. Tích có số chữ số sau dấu phẩy bằng tổng số chữ số sau dấu phẩy của hai thừa số.', en: 'Multiply as whole numbers. The product has as many decimal places as the two factors have together.' } },
          { id: 'm6de-r3', front: { vi: 'Nhân, chia nhẩm với 0,1; 0,01; 0,001 thế nào?', en: 'How do you multiply or divide by 0.1, 0.01, 0.001 in your head?' }, back: { vi: 'Nhân thì chuyển dấu phẩy sang trái 1, 2, 3 hàng. Chia thì chuyển sang phải 1, 2, 3 hàng.', en: 'To multiply, move the decimal point 1, 2, 3 places left. To divide, move it 1, 2, 3 places right.' } },
          { id: 'm6de-r4', front: { vi: 'Làm tròn một số thập phân dương thế nào?', en: 'How do you round a positive decimal?' }, back: { vi: 'Xem chữ số ngay bên phải hàng làm tròn: bé hơn 5 thì giữ nguyên, từ 5 trở lên thì tăng 1. Các chữ số sau đó: bỏ ở phần thập phân, thay bằng 0 ở phần số nguyên.', en: 'Look at the digit just right of the rounding place: below 5, keep the digit; 5 or more, add 1. Later digits are dropped after the point and become 0 before it.' } },
          { id: 'm6de-r5', front: { vi: 'Làm tròn một số thập phân âm thế nào?', en: 'How do you round a negative decimal?' }, back: { vi: 'Làm tròn phần số rồi viết lại dấu trừ.', en: 'Round its size, then write the minus sign again.' } },
          { id: 'm6de-r6', front: { vi: 'Vì sao phải làm tròn một lần từ số ban đầu?', en: 'Why must you round in one go from the original number?' }, back: { vi: 'Làm tròn nối tiếp có thể đẩy số lên sai. Ví dụ 3,547 → 3,55 → 3,6, trong khi đúng ra là 3,5.', en: 'Rounding step after step can push the number up wrongly. For example 3.547 → 3.55 → 3.6, but the right result is 3.5.' } }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
