/* Lesson: m6-sets — Tập hợp và số tự nhiên (Toán 6 KNTT · Chương I Bài 1–3). */
/* Nâng cấp v2: đối chiếu Chương trình GDPT 2018 môn Toán lớp 6 (tập hợp, hệ thập phân, số La Mã 1–30, tia số). */
(function (root) {
  'use strict';
  var card = root.KL.svg.card, esc = root.KL.svg.esc;
  var INK = '#0f172a', BLUE = '#1d4ed8', TEAL = '#0f766e', BROWN = '#92400e', RED = '#b91c1c', GREY = '#475569';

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
  /* A wooden number token, wide enough for two digits. */
  function token(x, y, s, fill, stroke, ink) {
    return '<circle cx="' + x + '" cy="' + y + '" r="26" fill="' + (fill || '#ffffff') + '" stroke="' + (stroke || '#3b82f6') + '" stroke-width="2"/>' + N(x, y + 8, s, ink);
  }
  /* A digit card on a tray. */
  function digit(x, y, s, fill) { return box(x, y, 46, 54, '#ffffff', '#94a3b8', 7) + N(x + 23, y + 37, s, fill, 28); }

  /* Hook: the same three digit cards on two trays, 205 and 502. */
  function tray(x, digits, fill, stroke) {
    return box(x, 60, 176, 84, fill, stroke, 12) + digits.map(function (d, i) { return digit(x + 12 + i * 53, 75, String(d), d === 5 ? RED : d === 2 ? BLUE : GREY); }).join('');
  }
  var picHook = card(T(200, 28, 'Cùng ba thẻ 0; 2; 5', 'The same cards 0; 2; 5', BROWN) + tray(14, [2, 0, 5], '#eff6ff', '#2563eb') + tray(210, [5, 0, 2], '#ecfdf5', '#0f766e') +
    N(200, 178, '502 − 205 = 297'), 196);

  /* Chain 1 and 2: the set H of four tokens in a ring. 15 lies outside. */
  function ring() {
    return '<ellipse cx="150" cy="86" rx="132" ry="72" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>' +
      token(96, 58, '11') + token(182, 52, '12') + token(120, 118, '13') + token(206, 112, '14');
  }
  var picList = card(ring() + N(312, 62, 'H', BLUE, 34) + N(200, 192, 'H = {11; 12; 13; 14}'), 210);
  var picIn = card(ring() + token(338, 86, '15', '#fee2e2', '#dc2626', '#991b1b') + N(110, 192, '12 ∈ H', TEAL) + N(312, 192, '15 ∉ H', RED), 210);

  /* Chain 3: two shelves of tokens, the second one without 0. */
  function shelf(y, name, list, fill, stroke, ink) {
    return N(36, y + 8, name, ink, 28) + list.map(function (n) { return token(100 + n * 62, y, String(n), fill, stroke, ink); }).join('') + N(352, y + 6, '…', ink, 28) + line(68, y + 34, 384, y + 34, '#a16207', 5);
  }
  var picN = card(shelf(42, 'ℕ', [0, 1, 2, 3], '#eff6ff', '#2563eb', BLUE) + shelf(128, 'ℕ*', [1, 2, 3], '#ecfdf5', '#0f766e', TEAL), 180);

  /* Number ray: value -> x, equal steps, arrow at the right end. */
  function ray(y, x0, step, from, to, end) {
    var s = line(x0, y, end, y, INK, 3) + '<polygon points="' + end + ',' + (y - 8) + ' ' + (end + 14) + ',' + y + ' ' + end + ',' + (y + 8) + '" fill="' + INK + '"/>';
    for (var n = from; n <= to; n++) s += line(x0 + (n - from) * step, y - 7, x0 + (n - from) * step, y + 7, INK, 2.5);
    return s;
  }
  /* Chain 4: the same H between the two gates 10 and 15. */
  var picRule = card(ray(74, 40, 62, 10, 15, 366) +
    [11, 12, 13, 14].map(function (n) { return '<circle class="in" cx="' + (40 + (n - 10) * 62) + '" cy="74" r="9" fill="#2563eb"/>'; }).join('') +
    [10, 15].map(function (n) { return line(40 + (n - 10) * 62, 30, 40 + (n - 10) * 62, 86, '#dc2626', 5); }).join('') +
    [10, 11, 12, 13, 14, 15].map(function (n) { return N(40 + (n - 10) * 62, 114, String(n), n === 10 || n === 15 ? RED : BLUE); }).join('') +
    N(200, 160, 'H = {x ∈ ℕ | 10 < x < 15}'), 180);

  /* Chain 5: ten units make one ten, ten tens make one hundred; the digit 4 in three places. */
  function grid(x, y, cols, rows, a, fill, stroke) {
    var s = '';
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) s += '<rect class="cell" x="' + (x + c * a) + '" y="' + (y + r * a) + '" width="' + a + '" height="' + a + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>';
    return s;
  }
  var arrowBack = root.KL.svg.arrow;
  var picTen = card(grid(24, 16, 10, 10, 9, '#dbeafe', '#2563eb') + grid(202, 16, 1, 10, 9, '#d1fae5', '#0f766e') + grid(340, 97, 1, 1, 9, '#fef3c7', '#b45309') +
    arrowBack(182, 60, 132, 60, '#64748b', 4) + arrowBack(322, 60, 232, 60, '#64748b', 4) +
    N(69, 140, '100', BLUE) + N(207, 140, '10', TEAL) + N(344, 140, '1', '#b45309') +
    box(20, 156, 360, 46, '#ffffff', '#94a3b8') + N(200, 187, '444 = 400 + 40 + 4'), 216);

  /* Chain 6: a clock with Roman numerals at 9 o'clock, the five parts, one number put together. */
  function tile(x, y, w, s, fill, stroke, ink) { return box(x, y, w, 46, fill, stroke) + N(x + w / 2, y + 31, s, ink); }
  var picRoman = card('<circle cx="92" cy="96" r="80" fill="#ffffff" stroke="#b45309" stroke-width="4"/>' + N(92, 44, 'XII', BROWN) + N(141, 104, 'III', BROWN) + N(92, 164, 'VI', BROWN) + N(44, 104, 'IX', BROWN) +
    line(92, 96, 92, 54, INK, 3) + line(92, 96, 72, 96, '#dc2626', 5) + '<circle cx="92" cy="96" r="5" fill="' + INK + '"/>' +
    tile(190, 18, 94, 'I = 1', '#eff6ff', '#2563eb', BLUE) + tile(294, 18, 94, 'V = 5', '#eff6ff', '#2563eb', BLUE) + tile(190, 74, 198, 'X = 10', '#eff6ff', '#2563eb', BLUE) +
    tile(184, 130, 100, 'IV = 4', '#ecfdf5', '#0f766e', TEAL) + tile(290, 130, 100, 'IX = 9', '#ecfdf5', '#0f766e', TEAL) + N(200, 212, 'XVIII = 10 + 5 + 3 = 18'), 230);

  /* Chain 7: the ray from the origin O. */
  var picRay = card(ray(84, 40, 62, 0, 5, 366) + '<circle cx="164" cy="84" r="9" fill="#0f766e"/><circle cx="350" cy="84" r="9" fill="#0f766e"/>' + N(40, 64, 'O', RED) +
    [0, 1, 2, 3, 4, 5].map(function (n) { return N(40 + n * 62, 122, String(n), n === 2 || n === 5 ? TEAL : INK); }).join('') +
    '<path d="M164,68 Q257,20 350,68" fill="none" stroke="#0f766e" stroke-width="3"/>' + N(257, 34, '2 < 5', TEAL) + T(200, 156, 'Bên trái: số nhỏ hơn', 'On the left: smaller', INK), 200);

  /* Question p6: what 10, 10² and 10³ look like. The number of the question is not in the picture. */
  function plates(x, y, n) {   // ten plates of 10 x 10 seen from the front, shifted: 10 x 10 x 10
    var s = '';
    for (var i = n - 1; i > 0; i--) s += '<rect class="plate" x="' + (x + i * 4) + '" y="' + (y - i * 4) + '" width="60" height="60" fill="#fde68a" stroke="#b45309" stroke-width="1"/>';
    return s + grid(x, y, 10, 10, 6, '#fef3c7', '#b45309');
  }
  var picConnect = card(grid(22, 24, 10, 1, 10, '#d1fae5', '#0f766e') + N(134, 37, '10', TEAL, 23, 'start') +
    grid(38, 58, 10, 10, 6, '#dbeafe', '#2563eb') + N(134, 96, '10² = 10 · 10', BLUE, 23, 'start') +
    plates(22, 176, 10) + N(134, 200, '10³ = 10 · 10 · 10', '#b45309', 23, 'start'), 250);

  /* Summary: four rows, a small drawing and a short label. */
  function row(i, icon, vi, en, fill, stroke, ink) { return box(10, 10 + i * 78, 380, 68, fill, stroke, 12) + icon + T(244, 38 + i * 78, vi, en, ink); }
  var picSummary = card(
    row(0, '<ellipse cx="54" cy="44" rx="32" ry="24" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><circle cx="44" cy="44" r="6" fill="#2563eb"/><circle cx="64" cy="44" r="6" fill="#2563eb"/><circle cx="96" cy="44" r="6" fill="#dc2626"/>', 'Tập hợp: ∈ hoặc ∉', 'Sets: ∈ or ∉', '#eff6ff', '#2563eb', BLUE) +
    row(1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (k) { return grid(24 + (k % 4) * 13, 104 + Math.floor(k / 4) * 13, 1, 1, 8, '#fef3c7', '#b45309'); }).join('') + root.KL.svg.arrow(78, 119, 90, 119, '#64748b', 2) + grid(98, 97, 1, 10, 5, '#d1fae5', '#0f766e'), '10 đơn vị = 1 chục', '10 ones = 1 ten', '#ecfdf5', '#0f766e', TEAL) +
    row(2, '<circle cx="62" cy="200" r="26" fill="#ffffff" stroke="#b45309" stroke-width="3"/>' + line(62, 200, 62, 184, INK, 2.5) + line(62, 200, 50, 200, '#dc2626', 4), 'Số La Mã 1–30', 'Roman numerals 1–30', '#fffbeb', '#b45309', BROWN) +
    row(3, line(24, 278, 82, 278, INK, 3) + '<polygon points="82,270 96,278 82,286" fill="' + INK + '"/><circle cx="34" cy="278" r="6" fill="#0f766e"/><circle cx="66" cy="278" r="6" fill="#0f766e"/>', 'Tia số: trái < phải', 'Ray: left < right', '#f8fafc', '#475569', INK), 326);

  root.KL.registerLesson({
    id: 'm6-sets',
    version: 2,
    minutes: 30,
    summary: {
      vi: 'Cùng ba chữ số 0, 2, 5: đổi chỗ trong tập hợp thì không sao, vì sao đổi chỗ trong một số thì 205 thành 502?',
      en: 'The same digits 0, 2, 5: swapping them in a set changes nothing, so why does swapping them in a number turn 205 into 502?'
    },
    terms: [
      { vi: 'tập hợp', en: 'set' },
      { vi: 'phần tử', en: 'element' },
      { vi: 'tập hợp số tự nhiên (ℕ, ℕ*)', en: 'natural numbers (ℕ, ℕ*)' },
      { vi: 'hệ thập phân', en: 'decimal system' },
      { vi: 'số La Mã', en: 'Roman numerals' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Tập hợp và phần tử', en: 'Sets and elements' }, url: 'https://www.youtube.com/watch?v=vWh41JLvOTM' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-17', title: { vi: 'Cách ghi số tự nhiên', en: 'Writing natural numbers' }, url: 'https://www.youtube.com/watch?v=_H9gdHRcu2I' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-17', title: { vi: 'Thứ tự trong tập số tự nhiên', en: 'Order of natural numbers' }, url: 'https://www.youtube.com/watch?v=ZOcFMRZ20D8' },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Introduction to sets and elements math', en: 'Introduction to sets and elements math' },
        url: 'https://www.youtube.com/results?search_query=introduction+to+sets+and+elements+middle+school+math'
      },
      {
        lang: 'en',
        kind: 'search',
        source: 'YouTube',
        title: { vi: 'Place value and Roman numerals explained', en: 'Place value and Roman numerals explained' },
        url: 'https://www.youtube.com/results?search_query=decimal+place+value+and+Roman+numerals+explained'
      }
    ],
    steps: {
      hook: {
        scenario: {
          vi: 'Từ cùng tập hợp ba thẻ chữ số {0; 2; 5}, Minh xếp thành số 205. Nam đổi chỗ hai thẻ và được số 502.',
          en: 'From the same set of three digit cards {0; 2; 5}, Minh makes 205. Nam swaps two cards and gets 502.'
        },
        prompt: {
          vi: 'Vẫn ba chữ số 0, 2, 5, vì sao 502 lớn hơn 205 tới 297 đơn vị?',
          en: 'The digits are still 0, 2, 5, so why is 502 larger than 205 by as much as 297?'
        },
        figure: {
          svg: picHook,
          alt: { vi: 'Hai khay cùng ba thẻ chữ số: một khay xếp 205, một khay xếp 502', en: 'Two trays with the same three digit cards: one shows 205, the other 502' }
        },
        options: [
          { text: { vi: 'Chữ số đứng bên trái đáng giá hơn', en: 'A digit further left is worth more' } },
          { text: { vi: 'Các chữ số của 502 có tổng lớn hơn', en: 'The digits of 502 have a larger sum' } },
          { text: { vi: 'Tập hợp {5; 0; 2} lớn hơn {2; 0; 5}', en: 'The set {5; 0; 2} is larger than {2; 0; 5}' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Chữ số 5 ở hàng trăm đáng giá 500, ở hàng đơn vị chỉ đáng giá 5. Tập hợp thì khác: {2; 0; 5} và {5; 0; 2} là một, vì thứ tự viết không quan trọng.',
          en: 'The digit 5 is worth 500 in the hundreds place but only 5 in the ones place. A set is different: {2; 0; 5} and {5; 0; 2} are the same set, because the order of writing does not matter.'
        }
      },

      explore: {
        intro: {
          vi: 'Ở cả ba mục, con đoán trước rồi máy mới cho xem kết quả. Mỗi số chỉ tính lần đoán đầu.',
          en: 'In all three tabs you predict first, then the result appears. Only your first try on each number counts.'
        },
        widget: 'm6-sets/place-value',
        tasks: [
          {
            id: 'inspect',
            text: { vi: 'Mục 1: đoán đúng ngay lần đầu giá trị của chữ số viền đỏ, ở 2 số khác nhau.', en: 'Tab 1: get the value of the red-framed digit right on the first try, for 2 different numbers.' },
            auto: true
          },
          {
            id: 'change-digit',
            text: { vi: 'Mục 2: thêm 1 đơn vị, 1 chục hoặc 1 trăm. Đoán đúng ngay lần đầu số mới, ở 2 số khác nhau.', en: 'Tab 2: add 1 one, 1 ten or 1 hundred. Get the new number right on the first try, for 2 different numbers.' },
            auto: true
          },
          {
            id: 'roman',
            text: { vi: 'Mục 3: đoán đúng ngay lần đầu cách viết bằng số La Mã, ở 2 số khác nhau.', en: 'Tab 3: get the Roman numeral right on the first try, for 2 different numbers.' },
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
                text: { vi: 'Đặt tên tập hợp bằng chữ in hoa. Viết các phần tử trong dấu { }, cách nhau bởi dấu chấm phẩy.', en: 'Name a set with a capital letter. Write its elements inside { }, separated by semicolons.' },
                svg: picList,
                alt: { vi: 'Vòng tròn tên H chứa bốn thẻ số 11, 12, 13, 14', en: 'A ring named H holding the four tokens 11, 12, 13, 14' }
              },
              {
                text: { vi: 'Số 12 nằm trong H: 12 ∈ H, đọc là “12 thuộc H”. Số 15 nằm ngoài: 15 ∉ H, “không thuộc”.', en: '12 is inside H: 12 ∈ H, read “12 belongs to H”. 15 is outside: 15 ∉ H, “does not belong”.' },
                svg: picIn,
                alt: { vi: 'Thẻ 12 ở trong vòng H, thẻ 15 ở ngoài vòng', en: 'Token 12 is inside the ring H, token 15 is outside' }
              },
              {
                text: { vi: 'Các số 0; 1; 2; 3; … tạo thành tập hợp số tự nhiên ℕ. Bỏ số 0 ra thì được ℕ*.', en: 'The numbers 0; 1; 2; 3; … form the set of natural numbers ℕ. Take out 0 and you get ℕ*.' },
                svg: picN,
                alt: { vi: 'Kệ ℕ có các thẻ 0, 1, 2, 3 và tiếp nữa; kệ ℕ* bắt đầu từ thẻ 1', en: 'Shelf ℕ holds tokens 0, 1, 2, 3 and so on; shelf ℕ* starts at token 1' }
              },
              {
                text: { vi: 'Thay vì liệt kê, có thể nêu dấu hiệu đặc trưng của các phần tử. Dấu gạch đứng đọc là “sao cho”.', en: 'Instead of listing, you can state what all the elements have in common. The vertical bar is read “such that”.' },
                svg: picRule,
                alt: { vi: 'Trên tia số, các số 11, 12, 13, 14 nằm giữa hai vạch chắn 10 và 15', en: 'On the number ray, 11, 12, 13, 14 lie between the two gates 10 and 15' }
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: 'Lỗi hay gặp: viết lặp một phần tử. Tập hợp các chữ cái trong từ “NGANG” là {N; G; A}, dù N và G đều xuất hiện hai lần.',
              en: 'Common trap: writing an element twice. The set of letters in the Vietnamese word “NGANG” is {N; G; A}, even though N and G both appear twice.'
            }
          },
          {
            type: 'chain',
            items: [
              {
                text: { vi: 'Trong hệ thập phân, cứ 10 đơn vị ở một hàng thì bằng 1 đơn vị ở hàng liền trước, bên trái nó.', en: 'In the decimal system, 10 units in one place make 1 unit in the next place to the left.' },
                svg: picTen,
                alt: { vi: 'Mười ô ghép thành một thanh, mười thanh ghép thành một tấm; 444 = 400 + 40 + 4', en: 'Ten squares make a rod, ten rods make a plate; 444 = 400 + 40 + 4' }
              },
              {
                text: { vi: 'Số La Mã từ 1 đến 30 ghép từ năm phần: I, V, X, IV, IX. Số La Mã không có số 0.', en: 'Roman numerals from 1 to 30 are built from five parts: I, V, X, IV, IX. There is no Roman zero.' },
                svg: picRoman,
                alt: { vi: 'Đồng hồ số La Mã và năm thẻ I = 1, V = 5, X = 10, IV = 4, IX = 9', en: 'A clock with Roman numerals and five tiles I = 1, V = 5, X = 10, IV = 4, IX = 9' }
              },
              {
                text: { vi: 'Trên tia số gốc O, số nằm bên trái nhỏ hơn số nằm bên phải.', en: 'On the number ray from O, a number on the left is smaller than a number on the right.' },
                svg: picRay,
                alt: { vi: 'Tia số gốc O có các vạch từ 0 đến 5; điểm 2 ở bên trái điểm 5', en: 'The number ray from O with marks 0 to 5; point 2 is to the left of point 5' }
              }
            ]
          },
          {
            type: 'check',
            question: {
              id: 'm6st-c1',
              type: 'mcq',
              kind: 'explain',
              prompt: {
                vi: 'Mỗi ngày lớp 6B ghi lại số bạn vắng mặt. Hôm nay cả lớp đi học đủ. Số ghi hôm nay thuộc tập hợp nào?',
                en: 'Every day class 6B writes down how many students are absent. Today everyone came. Which set does today’s number belong to?'
              },
              explain: {
                vi: 'Đi học đủ nghĩa là vắng 0 bạn. Số 0 thuộc ℕ, nhưng đã bị bỏ ra khỏi ℕ*.',
                en: 'Everyone came, so 0 students are absent. 0 belongs to ℕ, but it was taken out of ℕ*.'
              },
              options: [
                {
                  text: { vi: 'Thuộc cả ℕ và ℕ*', en: 'Both ℕ and ℕ*' },
                  feedback: { vi: 'Con viết ra số bạn vắng hôm nay, rồi tìm số đó trên từng kệ ℕ và ℕ*.', en: 'Write down how many are absent today, then look for that number on each shelf, ℕ and ℕ*.' }
                },
                {
                  text: { vi: 'Thuộc ℕ, không thuộc ℕ*', en: 'In ℕ, but not in ℕ*' },
                  correct: true,
                  feedback: { vi: 'Đúng rồi! Hôm nay vắng 0 bạn, và số 0 chỉ có trong ℕ.', en: 'Right! 0 students are absent today, and 0 is only in ℕ.' }
                },
                {
                  text: { vi: 'Không thuộc ℕ, không thuộc ℕ*', en: 'In neither ℕ nor ℕ*' },
                  feedback: { vi: 'Không vắng bạn nào thì vẫn ghi được một số. Con nghĩ xem đó là số mấy.', en: 'Even when nobody is absent there is a number to write. Which one is it?' }
                }
              ]
            }
          }
        ]
      },

      summary: {
        figure: {
          svg: picSummary,
          alt: { vi: 'Tóm tắt: tập hợp, hệ thập phân, số La Mã và tia số', en: 'Summary: sets, the decimal system, Roman numerals and the number ray' }
        },
        keyPoints: [
          {
            text: { vi: 'Mỗi phần tử của tập hợp chỉ viết một lần.', en: 'Write each element of a set only once.' },
            svg: picIn,
            alt: { vi: 'Vòng H chứa 11, 12, 13, 14; số 15 ở ngoài', en: 'Ring H holds 11, 12, 13, 14; 15 is outside' }
          },
          {
            text: { vi: 'ℕ có số 0, còn ℕ* thì không.', en: 'ℕ contains 0, but ℕ* does not.' },
            svg: picN,
            alt: { vi: 'Kệ ℕ có thẻ 0, kệ ℕ* bắt đầu từ 1', en: 'Shelf ℕ has token 0, shelf ℕ* starts at 1' }
          },
          {
            text: { vi: 'Một chữ số đáng giá bao nhiêu là tuỳ hàng nó đứng.', en: 'What a digit is worth depends on its place.' },
            svg: picTen,
            alt: { vi: 'Ô, thanh 10 ô và tấm 100 ô', en: 'A square, a rod of 10 and a plate of 100' }
          },
          {
            text: { vi: 'Số La Mã 1–30 ghép từ I, V, X, IV, IX.', en: 'Roman numerals 1–30 are built from I, V, X, IV, IX.' },
            svg: picRoman,
            alt: { vi: 'Đồng hồ và các thẻ số La Mã', en: 'A clock and Roman numeral tiles' }
          },
          {
            text: { vi: 'Trên tia số, số nhỏ hơn nằm bên trái.', en: 'On the number ray, the smaller number is on the left.' },
            svg: picRay,
            alt: { vi: 'Tia số từ 0 đến 5', en: 'The number ray from 0 to 5' }
          }
        ],
        links: [
          {
            lesson: 'm6-powers',
            note: {
              vi: 'Giá trị các hàng 10, 100, 1 000 chính là các luỹ thừa của 10.',
              en: 'The place values 10, 100, 1 000 are the powers of 10.'
            }
          }
        ]
      },

      practice: {
        questions: [
          {
            id: 'm6st-p1',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Cho tập hợp A = {x ∈ ℕ | 3 < x ≤ 7}. Liệt kê các phần tử của A thế nào là đúng?',
              en: 'Given the set A = {x ∈ ℕ | 3 < x ≤ 7}, which list of its elements is correct?'
            },
            explain: {
              vi: '3 < x nên không lấy số 3. x ≤ 7 nên lấy cả số 7. Vậy A = {4; 5; 6; 7}.',
              en: '3 < x, so 3 is left out. x ≤ 7, so 7 is included. Hence A = {4; 5; 6; 7}.'
            },
            options: [
              {
                text: { vi: 'A = {3; 4; 5; 6; 7}', en: 'A = {3; 4; 5; 6; 7}' },
                feedback: { vi: 'Con xem lại 3 < x: số 3 có lớn hơn chính nó không?', en: 'Look at 3 < x again: is 3 greater than itself?' }
              },
              {
                text: { vi: 'A = {4; 5; 6; 7}', en: 'A = {4; 5; 6; 7}' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Dấu < bỏ số 3, dấu ≤ giữ số 7.', en: 'Right! The sign < drops 3, the sign ≤ keeps 7.' }
              },
              {
                text: { vi: 'A = {4; 5; 6}', en: 'A = {4; 5; 6}' },
                feedback: { vi: 'Con xem lại dấu ≤: đọc là “nhỏ hơn hoặc bằng”.', en: 'Look at the sign ≤ again: it reads “less than or equal to”.' }
              }
            ]
          },
          {
            id: 'm6st-p2',
            type: 'mcq',
            kind: 'find-error',
            prompt: {
              vi: 'Lan viết số 24 bằng số La Mã là XXIIII và bị cô giáo gạch. Cách nào sửa đúng?',
              en: 'Lan wrote 24 in Roman numerals as XXIIII and the teacher crossed it out. Which correction is right?'
            },
            explain: {
              vi: '24 gồm 2 chục và 4 đơn vị: phần chục viết trước, còn 4 viết là IV. Ghép lại được XXIV. Chữ I không viết quá ba lần liền nhau.',
              en: '24 is 2 tens and 4 ones: the tens come first, and 4 is written IV. Together: XXIV. The letter I is never written more than three times in a row.'
            },
            options: [
              {
                text: { vi: 'XXVI', en: 'XXVI' },
                feedback: { vi: 'Phần cuối VI là 5 + 1. Con so với 4.', en: 'The ending VI is 5 + 1. Compare it with 4.' }
              },
              {
                text: { vi: 'XXIV', en: 'XXIV' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Bốn chữ I được thay bằng cụm IV.', en: 'Right! The four I’s are replaced by the pair IV.' }
              },
              {
                text: { vi: 'IVXX', en: 'IVXX' },
                feedback: { vi: 'Con xem lại thứ tự: phần chục phải đứng trước phần đơn vị.', en: 'Check the order: the tens must stand before the ones.' }
              }
            ]
          },
          {
            id: 'm6st-p3',
            type: 'mcq',
            kind: 'compute',
            prompt: {
              vi: 'Đồng hồ xe buýt chỉ 27 405 km (giả sử). Khi chép vào sổ, bác tài ghi nhầm chữ số 7 thành 0. Số trong sổ thiếu bao nhiêu?',
              en: 'A bus odometer shows 27 405 km (assumed). Copying it down, the driver writes 0 instead of the digit 7. How much is missing in the notebook?'
            },
            explain: {
              vi: 'Đếm từ phải sang trái: đơn vị, chục, trăm, nghìn. Chữ số 7 ở hàng nghìn nên đáng giá 7 000. Ghi thành 0 là thiếu 7 000 km.',
              en: 'From right to left: ones, tens, hundreds, thousands. The digit 7 is in the thousands place, so it is worth 7 000. Writing 0 loses 7 000 km.'
            },
            options: [
              {
                text: { vi: '7 km', en: '7 km' },
                feedback: { vi: 'Con đếm từ phải sang trái xem chữ số 7 đứng ở hàng nào.', en: 'Count from right to left: which place is the digit 7 in?' }
              },
              {
                text: { vi: '7 000 km', en: '7 000 km' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Sổ ghi 20 405 km, còn đồng hồ chỉ 27 405 km.', en: 'Right! The notebook says 20 405 km, the odometer 27 405 km.' }
              },
              {
                text: { vi: '70 000 km', en: '70 000 km' },
                feedback: { vi: 'Con đếm lại: chữ số đứng đầu là 2, chữ số 7 đứng ngay sau nó.', en: 'Count again: the first digit is 2, and 7 comes right after it.' }
              }
            ]
          },
          {
            id: 'm6st-p4',
            type: 'mcq',
            kind: 'what-if',
            prompt: {
              vi: 'Bảng đếm khách đang hiện 3 418 (giả sử). Người trực tăng chữ số hàng nghìn thêm 5, rồi giảm chữ số hàng đơn vị đi 5. Số trên bảng thay đổi thế nào?',
              en: 'A visitor counter shows 3 418 (assumed). The keeper raises the thousands digit by 5, then lowers the ones digit by 5. How does the number change?'
            },
            explain: {
              vi: 'Tăng 5 nghìn rồi giảm 5 đơn vị: 5 000 − 5 = 4 995. Thử lại: số mới là 8 413, và 8 413 − 3 418 = 4 995.',
              en: 'Up by 5 thousands, then down by 5 ones: 5 000 − 5 = 4 995. Check: the new number is 8 413, and 8 413 − 3 418 = 4 995.'
            },
            options: [
              {
                text: { vi: 'Tăng thêm 5 000', en: 'It goes up by 5 000' },
                feedback: { vi: 'Con mới tính hàng nghìn. Hàng đơn vị cũng đổi nữa.', en: 'You only counted the thousands. The ones changed too.' }
              },
              {
                text: { vi: 'Tăng thêm 4 995', en: 'It goes up by 4 995' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Tăng 5 nghìn nhưng chỉ giảm 5 đơn vị.', en: 'Right! Up by 5 thousands, but down by only 5 ones.' }
              },
              {
                text: { vi: 'Vẫn giữ nguyên', en: 'It stays the same' },
                feedback: { vi: 'Con so hai lần đổi: một lần ở hàng nghìn, một lần ở hàng đơn vị. Chúng có bằng nhau không?', en: 'Compare the two changes: one in the thousands place, one in the ones place. Are they equal?' }
              }
            ]
          },
          {
            id: 'm6st-p5',
            type: 'mcq',
            kind: 'explain',
            prompt: {
              vi: 'Trên tia số, điểm a nằm bên trái điểm b, điểm b nằm bên trái điểm c. Kết luận nào luôn đúng?',
              en: 'On the number ray, point a is to the left of b, and b is to the left of c. Which conclusion is always true?'
            },
            explain: {
              vi: 'a < b và b < c thì a < c. Đó là tính chất bắc cầu của thứ tự.',
              en: 'If a < b and b < c, then a < c. This is the transitive property of order.'
            },
            options: [
              {
                text: { vi: 'a < c và b nằm giữa a và c', en: 'a < c and b lies between a and c' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Điểm a còn ở bên trái điểm c xa hơn cả điểm b.', en: 'Right! Point a is even further left of c than b is.' }
              },
              {
                text: { vi: 'a, b, c là ba số liên tiếp', en: 'a, b, c are three numbers in a row' },
                feedback: { vi: 'Con thử a = 1, b = 4, c = 10 xem có đúng như đề không.', en: 'Try a = 1, b = 4, c = 10. Does that fit the question?' }
              },
              {
                text: { vi: 'c < a và b nằm giữa a và c', en: 'c < a and b lies between a and c' },
                feedback: { vi: 'Con vẽ tia số, chấm ba điểm theo đề, rồi so lại a với c.', en: 'Draw a ray, mark the three points as described, then compare a and c again.' }
              }
            ]
          },
          {
            id: 'm6st-p6',
            type: 'mcq',
            kind: 'connect',
            figure: {
              svg: picConnect,
              alt: { vi: 'Thanh 10 ô; tấm 10² = 10 · 10 ô; khối 10³ = 10 · 10 · 10 ô', en: 'A rod of 10 squares; a plate of 10² = 10 · 10; a block of 10³ = 10 · 10 · 10' }
            },
            prompt: {
              vi: 'Hình cho thấy 10² và 10³ là gì. Tổng nào bằng số 5 307?',
              en: 'The picture shows what 10² and 10³ mean. Which sum equals 5 307?'
            },
            explain: {
              vi: '10³ = 1 000 và 10² = 100. Số 5 307 có 5 nghìn, 3 trăm, 0 chục, 7 đơn vị nên bằng 5 · 10³ + 3 · 10² + 7.',
              en: '10³ = 1 000 and 10² = 100. The number 5 307 has 5 thousands, 3 hundreds, 0 tens and 7 ones, so it equals 5 · 10³ + 3 · 10² + 7.'
            },
            options: [
              {
                text: { vi: '5 · 10³ + 3 · 10² + 7', en: '5 · 10³ + 3 · 10² + 7' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Hàng chục là 0 nên không cần viết.', en: 'Right! There are 0 tens, so that part is not written.' }
              },
              {
                text: { vi: '5 · 10⁴ + 3 · 10³ + 7', en: '5 · 10⁴ + 3 · 10³ + 7' },
                feedback: { vi: 'Con tính 10³ được bao nhiêu, rồi nhân với 3 để so.', en: 'Work out 10³, multiply it by 3 and compare.' }
              },
              {
                text: { vi: '5 · 10³ + 3 · 10 + 7', en: '5 · 10³ + 3 · 10 + 7' },
                feedback: { vi: '3 · 10 chỉ là 3 chục. Con xem chữ số 3 đứng ở hàng nào.', en: '3 · 10 is only 3 tens. Which place is the digit 3 in?' }
              }
            ]
          }
        ]
      },

      apply: {
        intro: {
          vi: 'Con dùng số La Mã, tập hợp và hệ thập phân vào sách truyện, tờ lịch và thẻ chữ số.',
          en: 'Use Roman numerals, sets and the decimal system with a storybook, a calendar and digit cards.'
        },
        questions: [
          {
            id: 'm6st-a1',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Một cuốn truyện đánh số chương bằng số La Mã. Con vừa đọc xong chương XIX. Chương tiếp theo ghi số nào?',
              en: 'A storybook numbers its chapters in Roman numerals. You have just finished chapter XIX. What is written on the next chapter?'
            },
            explain: {
              vi: 'XIX = 10 + 9 = 19. Số liền sau là 20, viết là XX.',
              en: 'XIX = 10 + 9 = 19. The next number is 20, written XX.'
            },
            options: [
              {
                text: { vi: 'Chương XX', en: 'Chapter XX' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Sau 19 là 20.', en: 'Right! After 19 comes 20.' }
              },
              {
                text: { vi: 'Chương XIXI', en: 'Chapter XIXI' },
                feedback: { vi: 'Không thêm I vào sau cụm IX được. Con đổi XIX ra số thường trước.', en: 'You cannot add I after the pair IX. Turn XIX into an ordinary number first.' }
              },
              {
                text: { vi: 'Chương XXI', en: 'Chapter XXI' },
                feedback: { vi: 'Con đổi XIX và XXI ra số thường xem cách nhau mấy đơn vị.', en: 'Turn XIX and XXI into ordinary numbers. How far apart are they?' }
              }
            ]
          },
          {
            id: 'm6st-a2',
            type: 'mcq',
            kind: 'real-world',
            prompt: {
              vi: 'Gọi T là tập hợp các tháng dương lịch có đúng 30 ngày. Khẳng định nào đúng?',
              en: 'Let T be the set of calendar months that have exactly 30 days. Which statement is true?'
            },
            explain: {
              vi: 'T = {tháng 4; tháng 6; tháng 9; tháng 11}. Tháng 9 có trong T. Tháng 7 có 31 ngày nên không thuộc T.',
              en: 'T = {April; June; September; November}. September is in T. July has 31 days, so it is not in T.'
            },
            options: [
              {
                text: { vi: 'Tháng 2 ∈ T và tháng 7 ∉ T', en: 'February ∈ T and July ∉ T' },
                feedback: { vi: 'Con xem lại tháng 2: tháng này có mấy ngày?', en: 'Check February again: how many days does it have?' }
              },
              {
                text: { vi: 'Tháng 9 ∈ T và tháng 7 ∉ T', en: 'September ∈ T and July ∉ T' },
                correct: true,
                feedback: { vi: 'Đúng rồi! Cả hai kí hiệu đều dùng đúng.', en: 'Right! Both symbols are used correctly.' }
              },
              {
                text: { vi: 'Tháng 4 ∈ T và tháng 8 ∈ T', en: 'April ∈ T and August ∈ T' },
                feedback: { vi: 'Con xem lại tháng 8 trên tờ lịch: tháng này có mấy ngày?', en: 'Check August on a calendar: how many days does it have?' }
              }
            ]
          },
          {
            id: 'm6st-a3',
            type: 'open',
            kind: 'real-world',
            prompt: {
              vi: 'Cho tập hợp bốn thẻ chữ số {0; 2; 5; 8}. Dùng cả bốn thẻ, con xếp số có bốn chữ số lớn nhất và số có bốn chữ số nhỏ nhất. Vì sao con xếp như vậy?',
              en: 'Given four digit cards {0; 2; 5; 8}, use all four to make the largest and the smallest four-digit number. Why did you arrange them that way?'
            },
            explain: {
              vi: 'Số lớn nhất xếp chữ số lớn nhất ở hàng cao nhất: 8 520. Số nhỏ nhất đặt chữ số khác 0 nhỏ nhất (2) ở hàng nghìn rồi xếp tăng dần: 2 058.',
              en: 'Largest puts biggest digits in highest places: 8 520. Smallest puts the smallest nonzero digit (2) in thousands, then ascending: 2 058.'
            },
            model: {
              vi: 'Số lớn nhất là 8 520 vì ta xếp các chữ số giảm dần từ hàng nghìn đến hàng đơn vị (8 > 5 > 2 > 0). Số nhỏ nhất là 2 058 vì hàng nghìn không thể là 0 nên chọn 2, sau đó xếp 0, 5, 8 tăng dần ở các hàng còn lại.',
              en: 'The largest is 8 520 by placing digits in descending order from thousands to ones (8 > 5 > 2 > 0). The smallest is 2 058 because thousands cannot be 0, so 2 goes first, followed by 0, 5, 8 ascending.'
            },
            points: [
              { vi: 'Tìm đúng số lớn nhất là 8 520 (xếp giảm dần từ trái sang phải).', en: 'Find the largest number 8 520 (descending left to right).' },
              { vi: 'Tìm đúng số nhỏ nhất là 2 058 (không đặt 0 ở hàng nghìn).', en: 'Find the smallest number 2 058 (avoiding 0 in the thousands place).' },
              { vi: 'Giải thích dựa trên giá trị hàng trong hệ thập phân.', en: 'Explain using decimal place values.' }
            ]
          }
        ]
      },

      review: {
        cards: [
          {
            id: 'm6st-r1',
            front: { vi: 'Hai cách mô tả một tập hợp là gì?', en: 'What are the two ways to describe a set?' },
            back: { vi: '(1) Liệt kê các phần tử trong { ... } cách nhau bằng dấu ; (mỗi phần tử một lần); (2) Nêu dấu hiệu đặc trưng.', en: '(1) List elements inside { ... } separated by semicolons (each once); (2) State a defining property.' }
          },
          {
            id: 'm6st-r2',
            front: { vi: 'Kí hiệu ∈ và ∉ đọc là gì?', en: 'What do ∈ and ∉ mean?' },
            back: { vi: 'a ∈ A đọc là "a thuộc A" (a là phần tử của A); b ∉ A đọc là "b không thuộc A".', en: 'a ∈ A means "a belongs to A"; b ∉ A means "b does not belong to A".' }
          },
          {
            id: 'm6st-r3',
            front: { vi: 'Tập hợp ℕ và ℕ* khác nhau ở điểm nào?', en: 'How do ℕ and ℕ* differ?' },
            back: { vi: 'ℕ = {0; 1; 2; 3; ...} có số 0, còn ℕ* = {1; 2; 3; ...} chỉ gồm các số tự nhiên khác 0.', en: 'ℕ = {0; 1; 2; 3; ...} includes 0, whereas ℕ* = {1; 2; 3; ...} excludes 0.' }
          },
          {
            id: 'm6st-r4',
            front: { vi: 'Nguyên tắc cơ bản của hệ thập phân?', en: 'Core rule of the decimal system?' },
            back: { vi: 'Dùng 10 chữ số 0–9; cứ 10 đơn vị ở một hàng bằng 1 đơn vị ở hàng liền trước bên trái.', en: 'Uses digits 0–9; 10 units in any place equal 1 unit in the place to its left.' }
          },
          {
            id: 'm6st-r5',
            front: { vi: 'Viết các số 4, 9, 14, 19, 29 bằng số La Mã?', en: 'Write 4, 9, 14, 19, 29 in Roman numerals?' },
            back: { vi: '4 = IV, 9 = IX, 14 = XIV, 19 = XIX, 29 = XXIX (hệ số La Mã không có số 0).', en: '4 = IV, 9 = IX, 14 = XIV, 19 = XIX, 29 = XXIX (no zero in Roman numerals).' }
          },
          {
            id: 'm6st-r6',
            front: { vi: 'So sánh hai số tự nhiên a < b trên tia số?', en: 'How does a < b appear on the number ray?' },
            back: { vi: 'Điểm a nằm bên trái điểm b; nếu a < b và b < c thì a < c (tính chất bắc cầu).', en: 'Point a lies to the left of b; if a < b and b < c then a < c (transitivity).' }
          }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
