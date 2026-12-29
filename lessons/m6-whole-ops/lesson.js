/* Lesson: m6-whole-ops — Bốn phép tính với số tự nhiên (Toán 6 KNTT · Chương I Bài 4–5). */
/* Nâng cấp v2: đối chiếu Chương trình GDPT 2018 môn Toán lớp 6 (phép cộng, trừ, nhân, chia có dư số tự nhiên). */
(function (root) {
  'use strict';
  var card = root.KL.svg.card, esc = root.KL.svg.esc;
  var INK = '#0f172a', BLUE = '#1d4ed8', TEAL = '#0f766e', BROWN = '#92400e', RED = '#b91c1c', GREY = '#475569', GOLD = '#b45309';

  /* One bold label. The same text in both languages is one line without a class (it stays visible in EN mode). */
  function N(x, y, s, fill, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 23) + '" font-weight="700" fill="' + (fill || INK) + '">' + esc(s) + '</text>';
  }
  function T(x, y, vi, en, fill, anchor) {
    var a = 'text-anchor="' + (anchor || 'middle') + '" font-weight="700" fill="' + (fill || INK) + '"';
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" font-size="23" ' + a + '>' + esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + 25) + '" font-size="18" ' + a + '>' + esc(en) + '</text></g>';
  }
  function box(x, y, w, h, fill, stroke, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx === undefined ? 8 : rx) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"' + (extra || '') + '/>';
  }
  function line(x1, y1, x2, y2, stroke, w) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>';
  }
  function dots(n, cols, x, y, dx, dy, r, fill, cls) {   // n dots, row by row
    var s = '';
    for (var i = 0; i < n; i++) s += '<circle class="' + cls + '" cx="' + (x + (i % cols) * dx) + '" cy="' + (y + Math.floor(i / cols) * dy) + '" r="' + r + '" fill="' + fill + '"/>';
    return s;
  }

  /* Hook: two buses with 16 heads each, 13 children still waiting. */
  function bus(x) {
    return box(x, 18, 128, 92, '#dbeafe', '#2563eb', 12) + box(x + 7, 27, 114, 42, '#ffffff', '#60a5fa', 5) + dots(16, 8, x + 15, 38, 14, 20, 5, BLUE, 'seat') +
      '<circle cx="' + (x + 30) + '" cy="112" r="11" fill="#334155"/><circle cx="' + (x + 98) + '" cy="112" r="11" fill="#334155"/>';
  }
  var picHook = card(bus(10) + bus(146) + line(286, 123, 392, 123, '#a16207', 4) + dots(13, 5, 298, 48, 20, 28, 7, '#d97706', 'wait') +
    T(74, 146, '16 chỗ', '16 seats', BLUE) + T(210, 146, '16 chỗ', '16 seats', BLUE) + T(336, 146, '13 bạn', '13 kids', BROWN), 186);

  /* Chain 1: swapping. Two bars in both orders, one 3 x 5 block turned round. */
  function bar(x, y, w, s, blue) { return box(x, y, w, 36, blue ? '#dbeafe' : '#d1fae5', blue ? '#2563eb' : '#0f766e', 5) + N(x + w / 2, y + 26, s, blue ? BLUE : TEAL); }
  var picSwap = card(bar(20, 16, 64, 'a', true) + bar(84, 16, 104, 'b') + bar(20, 60, 104, 'b') + bar(124, 60, 64, 'a', true) + N(296, 62, 'a + b = b + a') +
    dots(15, 5, 34, 124, 18, 18, 6, '#7c3aed', 'wide') + dots(15, 3, 148, 116, 18, 18, 6, '#7c3aed', 'tall') + N(296, 160, 'a · b = b · a'), 206);

  /* Chain 2: grouping. The bars are 17, 6 and 4 units long; the frame shows what is added first. */
  function triple(y, first) {
    var u = 12, x = 38, w = [17 * u, 6 * u, 4 * u], names = ['17', '6', '4'], fills = [['#dbeafe', '#2563eb', BLUE], ['#d1fae5', '#0f766e', TEAL], ['#fef3c7', '#b45309', GOLD]], s = '', at = x;
    for (var i = 0; i < 3; i++) { s += box(at, y, w[i], 34, fills[i][0], fills[i][1], 4, ' class="unit"') + N(at + w[i] / 2, y + 25, names[i], fills[i][2]); at += w[i]; }
    var a = first ? x : x + w[0], b = first ? x + w[0] + w[1] : at;
    return s + '<path d="M' + a + ',' + (y + 42) + ' v8 H' + b + ' v-8" fill="none" stroke="' + RED + '" stroke-width="3"/>';
  }
  var picGroup = card(triple(12, true) + N(200, 92, '(17 + 6) + 4') + triple(114, false) + N(200, 194, '17 + (6 + 4)'), 212);

  /* Chain 3: 5 of 14 sweets are taken away; 14 of 5 cannot be. */
  function crossed(n, x, y, dx) { var s = ''; for (var i = 0; i < n; i++) s += line(x + i * dx - 8, y + 8, x + i * dx + 8, y - 8, RED, 3); return s; }
  var picSub = card(dots(14, 14, 30, 32, 26, 0, 9, '#f59e0b', 'have') + crossed(5, 30 + 9 * 26, 32, 26) + N(200, 80, '14 − 5 = 9', TEAL) + line(24, 100, 376, 100, '#cbd5e1', 2) +
    dots(5, 5, 30, 130, 26, 0, 9, '#f59e0b', 'few') + T(200, 178, '5 − 14: không đủ để bớt', '5 − 14: not enough to take', RED), 222);

  /* Chain 4: a tiled yard, 4 rows, 6 + 5 columns. */
  function tiles(x, y, cols, rows, a, fill, stroke, cls) {
    var s = '';
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) s += '<rect class="' + cls + '" x="' + (x + c * a) + '" y="' + (y + r * a) + '" width="' + a + '" height="' + a + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.5"/>';
    return s;
  }
  var picDist = card(tiles(64, 40, 6, 4, 26, '#dbeafe', '#2563eb', 'left') + tiles(220, 40, 5, 4, 26, '#d1fae5', '#0f766e', 'right') + N(36, 100, '4') + N(142, 28, '6', BLUE) + N(285, 28, '5', TEAL) +
    N(200, 176, '4·(6 + 5) = 4·6 + 4·5') + N(200, 212, 'a·(b + c) = a·b + a·c', '#7c3aed'), 230);

  /* Chain 5: egg trays of 5. 20 eggs fill 4 trays; 23 eggs leave 3. */
  function trays(y, n, cls) {
    var s = '', q = Math.floor(n / 5), r = n % 5;
    for (var i = 0; i < q; i++) s += box(12 + i * 76, y, 70, 46, '#dbeafe', '#2563eb', 8) + dots(5, 3, 27 + i * 76, y + 14, 20, 19, 7, '#f59e0b', cls);
    return s + dots(r, 3, 330, y + 23, 22, 0, 7, '#dc2626', cls);
  }
  var picEggs = card(trays(14, 20, 'e20') + N(200, 92, '20 = 5 · 4', TEAL) + trays(114, 23, 'e23') + N(200, 192, '23 = 5 · 4 + 3', BROWN), 210);

  /* Chain 6: the four names, each in its own colour. */
  function part(x, y, s, vi, en, fill, stroke, ink) { return box(x, y, 186, 78, fill, stroke, 10) + N(x + 19, y + 46, s, ink, 24) + T(x + 107, y + 34, vi, en, ink); }
  var picNames = card(N(200, 40, 'a = b · q + r', INK, 30) + part(8, 60, 'a', 'số bị chia', 'dividend', '#f1f5f9', '#475569', INK) + part(206, 60, 'b', 'số chia', 'divisor', '#dbeafe', '#2563eb', BLUE) +
    part(8, 148, 'q', 'thương', 'quotient', '#d1fae5', '#0f766e', TEAL) + part(206, 148, 'r', 'số dư', 'remainder', '#fee2e2', '#dc2626', RED) + N(200, 260, '0 ≤ r < b', RED, 28), 280);

  /* Chain 7: three number cards; the two that make 100 are joined first. */
  function num(x, s, fill, stroke, ink) { return box(x, 52, 76, 54, fill, stroke, 8) + N(x + 38, 88, s, ink, 28); }
  var picMental = card(num(42, '50', '#dbeafe', '#2563eb', BLUE) + num(162, '19', '#f1f5f9', '#475569', INK) + num(282, '2', '#dbeafe', '#2563eb', BLUE) + N(140, 87, '·') + N(260, 87, '·') +
    '<path d="M80,48 Q200,-20 320,48" fill="none" stroke="' + TEAL + '" stroke-width="3"/>' + N(200, 42, '100', TEAL) + N(200, 146, '(50 · 2) · 19 = 100 · 19') + N(200, 180, '= 1 900', TEAL), 198);

  /* Question p6: five rows of seats, every seat drawn. */
  var picSeats = card([11, 13, 15, 17, 19].map(function (n, i) {
    var y = 34 + i * 36, s = N(26, y + 8, String(n), GREY);
    for (var k = 0; k < n; k++) s += '<rect class="seat-' + n + '" x="' + (222 + (k - (n - 1) / 2) * 17 - 6) + '" y="' + (y - 9) + '" width="12" height="18" rx="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/>';
    return s;
  }).join(''), 212);

  /* Summary: three rows, a small drawing and a short label. */
  function row(i, icon, label, fill, stroke) { return box(10, 10 + i * 78, 380, 68, fill, stroke, 12) + icon + label; }
  var picSummary = card(
    row(0, box(24, 30, 26, 28, '#bfdbfe', '#2563eb', 4) + box(50, 30, 44, 28, '#a7f3d0', '#0f766e', 4), T(246, 38, 'Đổi chỗ, nhóm lại', 'Swap and regroup', BLUE), '#eff6ff', '#2563eb') +
    row(1, tiles(24, 104, 4, 3, 12, '#bfdbfe', '#2563eb', 's') + tiles(72, 104, 2, 3, 12, '#a7f3d0', '#0f766e', 's'), N(246, 130, 'a·(b + c) = a·b + a·c', TEAL, 21), '#ecfdf5', '#0f766e') +
    row(2, box(24, 182, 44, 36, '#dbeafe', '#2563eb', 6) + dots(5, 3, 34, 193, 12, 14, 4.5, '#f59e0b', 's') + dots(2, 2, 80, 200, 14, 0, 4.5, '#dc2626', 's'), N(246, 208, 'a = b·q + r, r < b', RED), '#fffbeb', '#b45309'), 248);

  root.KL.registerLesson({
    id: 'm6-whole-ops',
    version: 2,
    minutes: 30,
    summary: {
      vi: '45 học sinh đi xe 16 chỗ. Phép chia cho thương 2 và số dư 13. Vậy phải thuê mấy xe?',
      en: '45 students travel in 16-seat buses. The division gives quotient 2 and remainder 13. So how many buses do they need?'
    },
    terms: [
      { vi: 'tính chất giao hoán', en: 'commutative property' },
      { vi: 'tính chất kết hợp', en: 'associative property' },
      { vi: 'tính chất phân phối', en: 'distributive property' },
      { vi: 'phép chia có dư', en: 'division with remainder' },
      { vi: 'thương và số dư', en: 'quotient and remainder' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Phép nhân, phép chia số tự nhiên', en: 'Multiplying and dividing whole numbers' }, url: 'https://www.youtube.com/watch?v=WSrnBKeDed4' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Phép cộng, phép trừ số tự nhiên', en: 'Adding and subtracting whole numbers' }, url: 'https://www.youtube.com/watch?v=NUh2pcudjdQ' },
      { kind: 'video', lang: 'vi', source: 'THẦY QUANG', verified: '2026-12-17', title: { vi: 'Bài giảng phép nhân và phép chia', en: 'Lesson on multiplication and division' }, url: 'https://www.youtube.com/watch?v=RdHfwwmVKSU' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Distributive property of multiplication explained', en: 'Distributive property of multiplication explained' },
        url: 'https://www.youtube.com/results?search_query=distributive+property+of+multiplication+visual+explained'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Division with remainders word problems', en: 'Division with remainders word problems' },
        url: 'https://www.youtube.com/results?search_query=division+with+remainders+word+problems+math'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Lớp 6A có 45 học sinh (giả sử) đi tham quan bằng xe 16 chỗ cho học sinh. Bạn lớp trưởng tính: 45 = 16 · 2 + 13.',
          en: 'Class 6A has 45 students (assumed) going on a trip. Each bus has 16 seats for students. The class monitor works out: 45 = 16 · 2 + 13.'
        },
        prompt: {
          vi: 'Phải thuê ít nhất mấy xe để cả lớp cùng đi?',
          en: 'What is the smallest number of buses that takes the whole class?'
        },
        figure: {
          svg: picHook,
          alt: { vi: 'Hai xe, mỗi xe 16 chỗ đã kín, và 13 bạn đứng chờ', en: 'Two buses with all 16 seats taken, and 13 children waiting' }
        },
        options: [
          { text: { vi: 'Thuê 2 xe', en: 'Rent 2 buses' } },
          { text: { vi: 'Thuê 3 xe', en: 'Rent 3 buses' } },
          { text: { vi: 'Thuê 15 xe', en: 'Rent 15 buses' } }
        ],
        answer: 1,
        reveal: {
          vi: 'Hai xe chở được 16 · 2 = 32 bạn, còn 13 bạn chưa có chỗ nên phải thêm một xe nữa: 3 xe. Số dư 13 là số bạn, không phải số xe.',
          en: 'Two buses take 16 · 2 = 32 students. The other 13 still have no seat, so one more bus is needed: 3 buses. The remainder 13 counts students, not buses.'
        }
      },

      explore: {
        intro: {
          vi: 'Ở cả ba mục, con đoán trước rồi máy mới xếp quả vào khay. Mỗi phép chia chỉ tính lần đoán đầu.',
          en: 'In all three tabs you predict first, then the balls are packed into trays. Only your first try on each division counts.'
        },
        widget: 'm6-whole-ops/divmod-lab',
        tasks: [
          {
            id: 'exact',
            text: { vi: 'Mục 1: đoán đúng ngay lần đầu thương q, ở 2 phép chia hết khác nhau.', en: 'Tab 1: get the quotient q right on the first try, for 2 different exact divisions.' },
            auto: true
          },
          {
            id: 'remainder',
            text: { vi: 'Mục 2: đoán đúng ngay lần đầu số dư r, ở 2 phép chia có dư khác nhau.', en: 'Tab 2: get the remainder r right on the first try, for 2 different divisions with a remainder.' },
            auto: true
          },
          {
            id: 'change-divisor',
            text: { vi: 'Mục 3: kéo thanh trượt đổi số chia b. Đoán đúng ngay lần đầu ở 2 số chia cho hai số dư khác nhau.', en: 'Tab 3: slide to change the divisor b. Be right on the first try for 2 divisors that give two different remainders.' },
            auto: true
          }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Đổi chỗ hai số hạng, tổng không đổi. Đổi chỗ hai thừa số, tích không đổi. Đó là tính chất giao hoán.', en: 'Swap two addends and the sum stays the same. Swap two factors and the product stays the same. This is the commutative property.' },
                svg: picSwap,
                alt: { vi: 'Hai thanh a, b ghép theo hai thứ tự vẫn dài bằng nhau; 15 chấm xếp 3 hàng 5 hoặc 5 hàng 3', en: 'Bars a and b joined in either order have the same length; 15 dots as 3 rows of 5 or 5 rows of 3' }
              },
              {
                text: { vi: 'Cộng ba số, nhóm hai số nào trước cũng được. Nhân ba số cũng vậy. Đó là tính chất kết hợp.', en: 'When adding three numbers, you may group either pair first. The same holds for multiplying. This is the associative property.' },
                svg: picGroup,
                alt: { vi: 'Ba thanh 17, 6, 4: hàng trên nhóm 17 và 6 trước, hàng dưới nhóm 6 và 4 trước', en: 'Three bars 17, 6, 4: the top row groups 17 and 6 first, the bottom row groups 6 and 4 first' }
              },
              {
                text: { vi: 'Nhân một số với một tổng: nhân số đó với từng số hạng, rồi cộng lại. Đó là tính chất phân phối.', en: 'To multiply a number by a sum, multiply it by each addend, then add. This is the distributive property.' },
                svg: picDist,
                alt: { vi: 'Sân lát gạch 4 hàng, gồm phần 6 cột và phần 5 cột ghép lại', en: 'A tiled yard with 4 rows, made of a part with 6 columns and a part with 5 columns' }
              },
              {
                text: { vi: 'Khi tính nhẩm, ta đổi chỗ và nhóm các số để có tròn chục, tròn trăm, tròn nghìn trước.', en: 'In mental maths, swap and group the numbers to get whole tens, hundreds or thousands first.' },
                svg: picMental,
                alt: { vi: 'Ba thẻ 50, 19, 2: nối 50 với 2 trước để được 100', en: 'Three cards 50, 19, 2: join 50 and 2 first to get 100' }
              }
            ]
          },
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Phép trừ thì khác. Trong tập hợp số tự nhiên ℕ, a − b chỉ tính được khi a ≥ b.', en: 'Subtraction is different. In the set of natural numbers ℕ, a − b can be done only when a ≥ b.' },
                svg: picSub,
                alt: { vi: 'Có 14 viên kẹo, bớt 5 còn 9; có 5 viên thì không bớt được 14', en: 'From 14 sweets, 5 are taken and 9 are left; from 5 sweets you cannot take 14' }
              },
              {
                text: { vi: 'Xếp trứng vào khay 5 quả. 20 quả vừa hết 4 khay: chia hết. 23 quả còn lẻ 3: chia có dư.', en: 'Pack eggs in trays of 5. 20 eggs fill 4 trays exactly: an exact division. 23 eggs leave 3: a division with remainder.' },
                svg: picEggs,
                alt: { vi: 'Bốn khay 5 quả đựng hết 20 quả; với 23 quả thì còn 3 quả ngoài khay', en: 'Four trays of 5 hold all 20 eggs; with 23 eggs, 3 stay outside' }
              },
              {
                text: { vi: 'Chia a cho b (b khác 0) được thương q và số dư r. Số dư luôn nhỏ hơn số chia.', en: 'Dividing a by b (b not 0) gives a quotient q and a remainder r. The remainder is always smaller than the divisor.' },
                svg: picNames,
                alt: { vi: 'a = b · q + r với a là số bị chia, b là số chia, q là thương, r là số dư', en: 'a = b · q + r where a is the dividend, b the divisor, q the quotient and r the remainder' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Lỗi hay gặp: đổi chỗ hai số trong phép chia. Chia 12 cái bánh cho 4 bạn, mỗi bạn được 3 cái. Chia 4 cái bánh cho 12 bạn thì khác hẳn.',
              en: 'Common trap: swapping the numbers in a division. Share 12 buns among 4 children and each gets 3. Sharing 4 buns among 12 children is quite different.'
            }
          },
          {
            type: 'check',
            question: {
              id: 'm6wo-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Cô Hà xếp trứng vào các khay 7 quả cho tới khi không đầy thêm được khay nào (giả sử). Nhiều nhất có thể còn lẻ mấy quả?',
                en: 'Ms Ha packs eggs into trays of 7 until no other tray can be filled (assumed). What is the largest number of eggs that can be left over?'
              },
              explain: {
                vi: 'Số quả lẻ là số dư khi chia cho 7, nên phải nhỏ hơn 7. Số lớn nhất nhỏ hơn 7 là 6.',
                en: 'The eggs left over are the remainder when dividing by 7, so there are fewer than 7. The largest number less than 7 is 6.'
              },
              options: [
                {
                  text: { vi: '6', en: '6' },
                  correct: true,
                  feedback: { vi: 'Đúng rồi! Thêm một quả nữa là đầy một khay.', en: 'Right! One more egg would fill a tray.' }
                },
                {
                  text: { vi: '7', en: '7' },
                  feedback: { vi: 'Còn lẻ 7 quả thì cô Hà có xếp thêm được khay nào không?', en: 'With 7 eggs left, could Ms Ha fill another tray?' }
                },
                {
                  text: { vi: '0', en: '0' },
                  feedback: { vi: '0 quả là khi vừa khít. Câu hỏi cần trường hợp còn lẻ nhiều nhất.', en: '0 is when they fit exactly. The question asks for the largest possible number left.' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt: giao hoán và kết hợp, phân phối, phép chia có dư', en: 'Summary: commutative and associative, distributive, division with remainder' }
        },
        keyPoints: [
          {
            text: { vi: 'Phép cộng và phép nhân được đổi chỗ, nhóm lại.', en: 'In addition and multiplication you may swap and regroup.' },
            svg: picSwap,
            alt: { vi: 'Hai thanh a, b và 15 chấm xếp theo hai cách', en: 'Bars a and b, and 15 dots, arranged in two ways' }
          },
          {
            text: { vi: 'Phân phối: a·(b + c) = a·b + a·c.', en: 'Distributive: a·(b + c) = a·b + a·c.' },
            svg: picDist,
            alt: { vi: 'Sân gạch 4 hàng, 6 cột và 5 cột', en: 'A tiled yard with 4 rows, 6 and 5 columns' }
          },
          {
            text: { vi: 'Phép chia có dư: số dư luôn nhỏ hơn số chia.', en: 'Division with remainder: the remainder is always smaller than the divisor.' },
            svg: picEggs,
            alt: { vi: 'Khay trứng 5 quả: 20 quả vừa hết, 23 quả còn lẻ 3', en: 'Trays of 5 eggs: 20 fit exactly, 23 leave 3' }
          },
          {
            text: { vi: 'Tính nhẩm: tìm số tròn trăm, tròn nghìn trước.', en: 'Mental maths: look for whole hundreds or thousands first.' },
            svg: picMental,
            alt: { vi: 'Nối thẻ 50 với thẻ 2 trước', en: 'Join cards 50 and 2 first' }
          }
        ],
        links: [
          {
            lesson: 'm6-sets',
            note: {
              vi: 'Bài trước cho biết ℕ gồm những số nào. Vì thế 5 − 14 không có kết quả trong ℕ.',
              en: 'The earlier lesson says which numbers are in ℕ. That is why 5 − 14 has no result in ℕ.'
            }
          },
          {
            lesson: 'm6-powers',
            note: {
              vi: 'Nhân nhiều thừa số bằng nhau thì có cách viết gọn hơn: luỹ thừa.',
              en: 'Multiplying many equal factors has a shorter way of writing: powers.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6wo-p1',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Tính bằng cách nhanh nhất: 37 · 99 + 37.',
              en: 'Work out the quickest way: 37 · 99 + 37.'
            },
            explain: {
              vi: '37 chính là 37 · 1. Vậy 37 · 99 + 37 · 1 = 37 · (99 + 1) = 37 · 100 = 3 700.',
              en: '37 is the same as 37 · 1. So 37 · 99 + 37 · 1 = 37 · (99 + 1) = 37 · 100 = 3 700.'
            },
            options: [
              {
                text: { vi: '3 700', en: '3 700' },
                correct: true,
                feedback: { vi: 'Đúng rồi! 99 lần 37, thêm một lần 37 nữa là 100 lần.', en: 'Right! 99 times 37 and one more 37 make 100 times.' }
              },
              {
                text: { vi: '3 663', en: '3 663' },
                feedback: { vi: 'Con mới tính 37 · 99, còn phải cộng thêm 37.', en: 'That is only 37 · 99. There is still 37 to add.' }
              },
              {
                text: { vi: '7 326', en: '7 326' },
                feedback: { vi: 'Con đã cộng 37 với 37 rồi mới nhân 99. Số 37 đứng sau chỉ cộng một lần.', en: 'You added 37 and 37, then multiplied by 99. The last 37 is added only once.' }
              }
            ]
          },
          {
            id: 'm6wo-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Có 53 cái bánh, xếp vào hộp 6 cái (giả sử). Bình viết 53 = 6 · 7 + 11 rồi ghi: “7 hộp đầy, lẻ 11 cái”. Sửa lại thế nào?',
              en: 'There are 53 cakes for boxes of 6 (assumed). Binh writes 53 = 6 · 7 + 11 and notes: “7 full boxes, 11 left”. How should it be corrected?'
            },
            explain: {
              vi: '11 cái lẻ vẫn đầy thêm được một hộp 6 cái và còn 5 cái: 53 = 6 · 8 + 5.',
              en: 'The 11 left over can still fill one more box of 6, leaving 5: 53 = 6 · 8 + 5.'
            },
            options: [
              {
                text: { vi: '9 hộp đầy, lẻ 1 cái', en: '9 full boxes, 1 left' },
                feedback: { vi: 'Con thử 6 · 9 xem có đủ bánh không.', en: 'Work out 6 · 9. Are there enough cakes?' }
              },
              {
                text: { vi: '8 hộp đầy, lẻ 5 cái', en: '8 full boxes, 5 left' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Phép tính của Bình không sai, nhưng số lẻ còn lớn hơn một hộp.', en: 'Right! Binh’s sum is not wrong, but the number left is more than one box.' }
              },
              {
                text: { vi: '8 hộp đầy, lẻ 11 cái', en: '8 full boxes, 11 left' },
                feedback: { vi: 'Thêm một hộp đầy thì số bánh lẻ cũng phải bớt đi.', en: 'If one more box is filled, the number left must go down too.' }
              }
            ]
          },
          {
            id: 'm6wo-p3',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'An nhập hai số tự nhiên a, b. Máy tính a − b và a : b (chia hết hoặc có dư). Chỉ dùng số tự nhiên, cặp nào máy tính được cả hai?',
              en: 'An types two natural numbers a, b. The machine works out a − b and a : b (exact or with remainder). Using only natural numbers, which pair lets it do both?'
            },
            explain: {
              vi: '8 − 8 = 0 và 8 : 8 = 1. Còn 5 − 8 không có trong ℕ, và không chia được cho 0.',
              en: '8 − 8 = 0 and 8 : 8 = 1. But 5 − 8 is not in ℕ, and dividing by 0 is impossible.'
            },
            options: [
              {
                text: { vi: 'a = 8 và b = 8', en: 'a = 8 and b = 8' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Hai số bằng nhau vẫn trừ được, kết quả là 0.', en: 'Right! Two equal numbers can be subtracted; the result is 0.' }
              },
              {
                text: { vi: 'a = 5 và b = 8', en: 'a = 5 and b = 8' },
                feedback: { vi: 'Phép chia này được: thương 0, dư 5. Con thử lại phép trừ.', en: 'This division works: quotient 0, remainder 5. Check the subtraction.' }
              },
              {
                text: { vi: 'a = 8 và b = 0', en: 'a = 8 and b = 0' },
                feedback: { vi: 'Phép trừ này được. Con xem lại số chia.', en: 'This subtraction works. Look at the divisor again.' }
              }
            ]
          },
          {
            id: 'm6wo-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Số tự nhiên a chia cho 9 được thương q, dư 5. Thêm 4 vào a rồi lại chia cho 9 thì thương và số dư thay đổi thế nào?',
              en: 'A natural number a divided by 9 gives quotient q and remainder 5. Add 4 to a and divide by 9 again. How do the quotient and remainder change?'
            },
            explain: {
              vi: 'Phần lẻ 5 thêm 4 thành 9, vừa đủ một nhóm nữa. Vậy a + 4 = 9 · (q + 1): thương tăng 1, dư 0.',
              en: 'The 5 left over plus 4 makes 9, exactly one more group. So a + 4 = 9 · (q + 1): the quotient goes up by 1, the remainder is 0.'
            },
            options: [
              {
                text: { vi: 'Thương vẫn là q, dư 9', en: 'Quotient still q, remainder 9' },
                feedback: { vi: 'Con xem 9 đơn vị lẻ có gom thành nhóm được nữa không.', en: 'Can the 9 left over still make a group?' }
              },
              {
                text: { vi: 'Thương là q + 1, dư 0', en: 'Quotient q + 1, remainder 0' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Phần lẻ vừa đủ thêm một nhóm 9.', en: 'Right! What was left over now makes one more group of 9.' }
              },
              {
                text: { vi: 'Thương là q + 4, dư 5', en: 'Quotient q + 4, remainder 5' },
                feedback: { vi: 'Muốn thương tăng 4 thì phải thêm vào a bốn nhóm 9.', en: 'For the quotient to go up by 4, four groups of 9 must be added to a.' }
              }
            ]
          },
          {
            id: 'm6wo-p5',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Con tính nhẩm: 25 · 17 · 4 bằng bao nhiêu?',
              en: 'Work it out in your head: what is 25 · 17 · 4?'
            },
            explain: {
              vi: 'Nhân 25 với 4 trước: 25 · 17 · 4 = (25 · 4) · 17 = 100 · 17 = 1 700.',
              en: 'Multiply 25 by 4 first: 25 · 17 · 4 = (25 · 4) · 17 = 100 · 17 = 1 700.'
            },
            options: [
              {
                text: { vi: '1 700', en: '1 700' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Con đã tìm ra hai số có tích tròn trăm.', en: 'Right! You found the two numbers whose product is a whole hundred.' }
              },
              {
                text: { vi: '1 070', en: '1 070' },
                feedback: { vi: 'Con xem lại cách nhân một số với 100: hai chữ số 0 đứng ở đâu?', en: 'Check how to multiply by 100: where do the two zeros go?' }
              },
              {
                text: { vi: '425', en: '425' },
                feedback: { vi: 'Đó mới là 25 · 17. Con còn một thừa số chưa nhân.', en: 'That is only 25 · 17. One factor is still missing.' }
              }
            ]
          },
          {
            id: 'm6wo-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picSeats,
              alt: { vi: 'Năm hàng ghế có 11, 13, 15, 17 và 19 ghế', en: 'Five rows with 11, 13, 15, 17 and 19 seats' }
            },
            prompt: {
              vi: 'Rạp chiếu phim nhỏ có năm hàng ghế như hình (giả sử). Phép nhân nào cho đúng tổng số ghế?',
              en: 'A small cinema has five rows of seats as in the picture (assumed). Which product gives the total number of seats?'
            },
            explain: {
              vi: 'Nhóm lại: 11 + 19 = 30, 13 + 17 = 30, còn 15. Tổng là 75, bằng năm hàng đều 15 ghế: 15 là số trung bình cộng.',
              en: 'Regroup: 11 + 19 = 30, 13 + 17 = 30, and 15. The total is 75, the same as five equal rows of 15: 15 is the average.'
            },
            options: [
              {
                text: { vi: '5 · 15', en: '5 · 15' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Dời ghế từ hàng dài sang hàng ngắn thì năm hàng bằng nhau.', en: 'Right! Move seats from the long rows to the short ones and all five rows are equal.' }
              },
              {
                text: { vi: '5 · 11', en: '5 · 11' },
                feedback: { vi: 'Phép này coi hàng nào cũng ngắn như hàng đầu.', en: 'This treats every row as short as the first one.' }
              },
              {
                text: { vi: '5 · 19', en: '5 · 19' },
                feedback: { vi: 'Phép này coi hàng nào cũng dài như hàng cuối.', en: 'This treats every row as long as the last one.' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Con dùng phép chia có dư và cách tính nhanh để đóng hàng, kiểm kho, mua vở.',
          en: 'Use division with remainder and quick calculation to pack goods, check stock and buy notebooks.'
        },
        questions: [
          {
            id: 'm6wo-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Xưởng có 140 chai nước, đóng thùng 12 chai (giả sử). Thùng nào đủ 12 chai mới được giao. Hôm nay giao được mấy thùng, để lại mấy chai?',
              en: 'A workshop has 140 bottles of water, packed 12 to a box (assumed). Only boxes with all 12 bottles are sent out. How many boxes go today, and how many bottles stay?'
            },
            explain: {
              vi: '140 = 12 · 11 + 8. Giao 11 thùng, để lại 8 chai. Ở đây không thêm thùng cho phần dư, khác với bài thuê xe.',
              en: '140 = 12 · 11 + 8. 11 boxes go and 8 bottles stay. Here no box is added for the remainder, unlike the bus problem.'
            },
            options: [
              {
                text: { vi: 'Giao 11 thùng, để lại 8 chai', en: '11 boxes go, 8 bottles stay' },
                correct: true,
                feedback: { vi: 'Đúng rồi! 8 chai không đủ một thùng nên phải để lại.', en: 'Right! 8 bottles do not fill a box, so they stay.' }
              },
              {
                text: { vi: 'Giao 10 thùng, để lại 20 chai', en: '10 boxes go, 20 bottles stay' },
                feedback: { vi: '20 chai để lại có đóng thêm được thùng nào không?', en: 'Can the 20 bottles left fill another box?' }
              },
              {
                text: { vi: 'Giao 12 thùng, để lại 0 chai', en: '12 boxes go, 0 bottles stay' },
                feedback: { vi: 'Con tính 12 · 12 xem xưởng có đủ chai không.', en: 'Work out 12 · 12. Does the workshop have enough bottles?' }
              }
            ]
          },
          {
            id: 'm6wo-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Hiệu sách nhập 8 thùng vở kẻ ngang, mỗi thùng 25 quyển, và 8 thùng vở ô li, mỗi thùng ít hơn 10 quyển (giả sử). Nhập về tất cả bao nhiêu quyển?',
              en: 'A bookshop receives 8 boxes of lined notebooks, 25 in each, and 8 boxes of squared notebooks, with 10 fewer in each (assumed). How many notebooks arrive in all?'
            },
            explain: {
              vi: 'Mỗi thùng vở ô li có 25 − 10 = 15 quyển. Tổng là 8 · 25 + 8 · 15 = 8 · (25 + 15) = 8 · 40 = 320 quyển.',
              en: 'Each box of squared notebooks has 25 − 10 = 15. In all: 8 · 25 + 8 · 15 = 8 · (25 + 15) = 8 · 40 = 320 notebooks.'
            },
            options: [
              {
                text: { vi: '280 quyển', en: '280 notebooks' },
                feedback: { vi: 'Con đã lấy 8 · 25 + 8 · 10. Số 10 là phần ít hơn, chưa phải số vở trong thùng.', en: 'You took 8 · 25 + 8 · 10. The 10 is how many fewer, not how many are in a box.' }
              },
              {
                text: { vi: '320 quyển', en: '320 notebooks' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Ghép mỗi thùng kẻ ngang với một thùng ô li được 40 quyển, có 8 cặp.', en: 'Right! Pair each lined box with a squared box: 40 notebooks, and there are 8 pairs.' }
              },
              {
                text: { vi: '390 quyển', en: '390 notebooks' },
                feedback: { vi: 'Con mới bớt 10 quyển một lần. Mỗi thùng vở ô li đều ít hơn 10 quyển.', en: 'You took away 10 only once. Every squared box has 10 fewer.' }
              }
            ]
          },
          {
            id: 'm6wo-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Con có 200 000 đồng, mỗi quyển vở giá 12 000 đồng (giả sử). Con mua được nhiều nhất mấy quyển, còn thừa bao nhiêu tiền? Con viết phép tính và giải thích vì sao con trả lời như vậy.',
              en: 'You have 200 000 VND and each notebook costs 12 000 VND (assumed). What is the largest number of notebooks you can buy, and how much money is left? Write the calculation and explain your answer.'
            },
            explain: {
              vi: 'Chia 200 000 cho 12 000: 200 000 = 12 000 · 16 + 8 000. Mua được nhiều nhất 16 quyển, còn thừa 8 000 đồng.',
              en: 'Divide 200 000 by 12 000: 200 000 = 12 000 · 16 + 8 000. You can buy at most 16 notebooks with 8 000 VND left.'
            },
            model: {
              vi: 'Ta thực hiện phép chia có dư: 200 000 = 12 000 · 16 + 8 000 (vì 12 000 · 16 = 192 000 và 8 000 < 12 000). Vì 8 000 đồng không đủ mua thêm 1 quyển nên con mua được nhiều nhất 16 quyển vở và còn thừa 8 000 đồng.',
              en: 'Using division with remainder: 200 000 = 12 000 · 16 + 8 000 (since 12 000 · 16 = 192 000 and 8 000 < 12 000). Because 8 000 VND is not enough for another notebook, you can buy at most 16 notebooks and have 8 000 VND left.'
            },
            points: [
              { vi: 'Viết đúng phép chia có dư 200 000 = 12 000 · 16 + 8 000.', en: 'Write the exact remainder division 200 000 = 12 000 · 16 + 8 000.' },
              { vi: 'Kết luận mua được nhiều nhất 16 quyển (không làm tròn lên).', en: 'Conclude at most 16 notebooks (do not round up).' },
              { vi: 'Nêu đúng số tiền thừa là 8 000 đồng (nhỏ hơn giá 1 quyển).', en: 'State the leftover change of 8 000 VND (less than one notebook).' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm6wo-r1',
            front: { vi: 'Các tính chất của phép cộng số tự nhiên?', en: 'Properties of natural number addition?' },
            back: { vi: 'Giao hoán (a + b = b + a), kết hợp ((a + b) + c = a + (b + c)), và cộng với 0 (a + 0 = a).', en: 'Commutative (a + b = b + a), associative ((a + b) + c = a + (b + c)), and adding 0 (a + 0 = a).' }
          },
          {
            id: 'm6wo-r2',
            front: { vi: 'Khi nào phép trừ a − b thực hiện được trong ℕ?', en: 'When is a − b possible in ℕ?' },
            back: { vi: 'Khi số bị trừ lớn hơn hoặc bằng số trừ: a ≥ b.', en: 'When the minuend is greater than or equal to the subtrahend: a ≥ b.' }
          },
          {
            id: 'm6wo-r3',
            front: { vi: 'Tính chất phân phối của phép nhân với phép cộng?', en: 'Distributive property of multiplication over addition?' },
            back: { vi: 'a · (b + c) = a · b + a · c (và tương tự với phép trừ: a · (b − c) = a · b − a · c).', en: 'a · (b + c) = a · b + a · c (and over subtraction: a · (b − c) = a · b − a · c).' }
          },
          {
            id: 'm6wo-r4',
            front: { vi: 'Công thức và điều kiện của phép chia có dư?', en: 'Formula and condition of division with remainder?' },
            back: { vi: 'a = b · q + r với b ≠ 0 và 0 ≤ r < b (a: số bị chia, b: số chia, q: thương, r: số dư).', en: 'a = b · q + r with b ≠ 0 and 0 ≤ r < b (dividend a, divisor b, quotient q, remainder r).' }
          },
          {
            id: 'm6wo-r5',
            front: { vi: 'Hai cặp tích tròn trăm, tròn nghìn hay dùng để tính nhẩm?', en: 'Two friendly products used for fast mental maths?' },
            back: { vi: '25 · 4 = 100 và 125 · 8 = 1 000.', en: '25 · 4 = 100 and 125 · 8 = 1 000.' }
          },
          {
            id: 'm6wo-r6',
            front: { vi: 'Trong bài toán thực tế, khi nào lấy thương q, khi nào lấy q + 1?', en: 'In word problems, when do you take q, and when q + 1?' },
            back: { vi: 'Hỏi có mấy hộp đầy, mua được nhiều nhất mấy món: lấy q. Hỏi cần ít nhất mấy xe, mấy hộp để chứa hết mà còn dư: lấy q + 1.', en: 'How many full boxes, or how many things you can buy at most: take q. The fewest buses or boxes that hold everything when something is left over: take q + 1.' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
