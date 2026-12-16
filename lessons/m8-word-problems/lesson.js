/* [Qoder] Đợt 11 · Toán 8 tập hai, Bài 26 "Giải bài toán bằng cách lập phương trình".
 * Nguồn số liệu: SGK Toán 8 Kết nối tri thức, trang in 33–36 = trang PDF 34–37
 * (bài mở đầu hai xe 40/60 km/h, trang in 33; Ví dụ 1 cô Hương 500 triệu, lãi 8%/5%, tổng 35,5 triệu,
 *  trang in 33–34; Ví dụ 2 pha dung dịch 60%/30%, trang in 34; phần Tranh luận chọn ẩn giờ hay ẩn km,
 *  trang in 35; bài 7.7 lương và thưởng Tết, bài 7.11 hai gói cước điện thoại, trang in 35–36).
 * Chỉ lấy cảm hứng dữ liệu: mọi câu hỏi, biến thể, hình, lời giải và phản hồi đều tự viết.
 * Năm cụm kỹ năng kiểu IXL: xem năm chuỗi "why" có title "Cụm 1..5" và các câu practice/apply đi kèm.
 */
(function (root) {
  'use strict';
  var T = root.KL.svg.t, card = root.KL.svg.card;

  /* ---------- helpers: F = one formula line (identical in VI and EN), L = two-line label ---------- */
  function F(x, y, s, size, fill) { return T(x, y, s, s, { size: size || 18, weight: 800, fill: fill || '#1e293b' }); }
  function L(x, y, vi, en, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, anchor: anchor || 'middle' }); }
  function pill(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  function fit(w, len) { return Math.max(18, Math.min(18, Math.floor(w / (Math.max(1, len) * 0.58)))); }

  /** An SVG table. rows[0] is the header; a cell is a string (one line) or { vi, en } (two lines). */
  function drawTable(x, y, widths, rh, rows) {
    var out = '';
    rows.forEach(function (row, ri) {
      var cx = x;
      row.forEach(function (c, ci) {
        var w = widths[ci];
        var vi = typeof c === 'object' ? c.vi : String(c);
        var en = typeof c === 'object' ? (c.en || c.vi) : String(c);
        var two = en !== vi;
        out += '<rect x="' + cx + '" y="' + (y + ri * rh) + '" width="' + w + '" height="' + rh + '"' +
          ' fill="' + (ri === 0 ? '#e2e8f0' : '#ffffff') + '" stroke="#94a3b8" stroke-width="1.5"/>';
        out += T(cx + w / 2, y + ri * rh + (two ? 19 : 28), vi, en, { size: fit(w - 12, Math.max(vi.length, en.length)), weight: 800 });
        cx += w;
      });
    });
    return out;
  }
  function tableQ(x, y) {
    return drawTable(x, y, [92, 86, 86, 116], 46, [
      [{ vi: 'Xe', en: 'Veh.' }, 'v (km/h)', 't (h)', 'q (km)'],
      [{ vi: 'Xe máy', en: 'Bike' }, '40', 'x + 1', '40(x + 1)'],
      [{ vi: 'Ô tô', en: 'Car' }, '60', 'x', '60x']
    ]);
  }
  function tableI(x, y) {
    return drawTable(x, y, [82, 72, 96, 130], 46, [
      [{ vi: 'Sổ', en: 'Book' }, 'lãi suất', 'vốn', 'lãi'],
      [{ vi: 'Sổ 8%', en: '8% book' }, '0,08', 'x', '0,08x'],
      [{ vi: 'Sổ 5%', en: '5% book' }, '0,05', '500 − x', '0,05(500 − x)']
    ]);
  }

  /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 4 "Linear Equations and Linear Systems", CC BY 4.0; words and pictures our own) */
  /* practice what-if: the car now drives 120 km/h. NOT to scale on purpose: start x = 44, bike x = 154, meeting point x = 330,
   * so the gaps (110 px, 176 px; ratio 1.6) match none of the options (0.5 h, 2 h, 1/3 h). */
  var picCar120 = (function () {
    var s = '<line x1="24" y1="132" x2="376" y2="132" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>';
    /* the car at x = 44 */
    s += '<g class="car" data-x="44"><rect x="26" y="110" width="36" height="16" rx="4" fill="#1d4ed8"/><rect x="34" y="100" width="20" height="12" rx="3" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
      '<circle cx="34" cy="128" r="4.5" fill="#1e293b"/><circle cx="54" cy="128" r="4.5" fill="#1e293b"/></g>';
    /* the bike at x = 154 */
    s += '<g class="bike" data-x="154"><circle cx="142" cy="122" r="8" fill="none" stroke="#dc2626" stroke-width="3"/><circle cx="166" cy="122" r="8" fill="none" stroke="#dc2626" stroke-width="3"/>' +
      '<path d="M142,122 L152,108 L166,122 M152,108 L160,106" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>';
    /* dashed paths to the meeting point at x = 330 */
    s += '<path d="M70,150 L292,150" stroke="#1d4ed8" stroke-width="3" stroke-dasharray="8 6"/><path d="M282,144 L292,150 L282,156" fill="none" stroke="#1d4ed8" stroke-width="3"/>' +
      '<path d="M176,112 L292,112" stroke="#dc2626" stroke-width="3" stroke-dasharray="8 6"/><path d="M282,106 L292,112 L282,118" fill="none" stroke="#dc2626" stroke-width="3"/>';
    s += '<circle class="meet" data-x="330" cx="330" cy="132" r="36" fill="#fff7ed" stroke="#c2410c" stroke-width="3"/>' + F(330, 139, 'x = ?', 20, '#c2410c');
    s += T(24, 180, 'Ô tô: 120 km/h', 'Car: 120 km/h', { size: 18, weight: 800, fill: '#1d4ed8', anchor: 'start' }) +
      T(154, 62, 'Xe máy: 40 km/h', 'Bike: 40 km/h', { size: 18, weight: 800, fill: '#dc2626' }) +
      T(380, 30, 'hình không theo tỉ lệ', 'not to scale', { size: 18, weight: 700, fill: '#64748b', anchor: 'end' });
    return card(s, 220);
  })();

  root.KL.registerLesson({
    id: 'm8-word-problems',
    version: 5,
    minutes: 25,
    summary: {
      vi: 'Ba bước: chọn ẩn và đặt điều kiện, điền bảng để viết phương trình, giải rồi kiểm tra nghiệm. Con làm bài hai xe và bài tiền lãi.',
      en: 'Three steps: pick the unknown and bound it, fill the table to get an equation, then solve and check the root.'
    },
    terms: [
      { vi: 'ẩn số', en: 'unknown', note: { vi: 'Chữ x con chọn để đại diện cho cái bài toán chưa biết.', en: 'The letter x that stands for what the problem does not know yet.' } },
      { vi: 'điều kiện của ẩn', en: 'condition on the unknown', note: { vi: 'Giới hạn x phải nằm trong, ví dụ x > 0 hoặc 0 ≤ x ≤ 500.', en: 'The limits x has to respect, for example x > 0 or 0 ≤ x ≤ 500.' } },
      { vi: 'lập phương trình', en: 'set up an equation', note: { vi: 'Viết một đẳng thức nói lên quan hệ giữa các đại lượng.', en: 'Write one equality that states how the quantities are related.' } },
      { vi: 'bảng đại lượng', en: 'quantity table', note: { vi: 'Bảng q – v – t, hoặc bảng vốn – lãi suất – tiền lãi.', en: 'The distance–speed–time table, or the capital–rate–interest table.' } },
      { vi: 'đối chiếu điều kiện', en: 'check against the condition', note: { vi: 'Bước trả lời: nghiệm nằm ngoài điều kiện thì bị loại.', en: 'The answer step: a root outside the condition is rejected.' } }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Lập phương trình giải bài toán chuyển động thực tế', en: 'Set up linear equations for real-world motion problems' },
        url: 'https://www.youtube.com/watch?v=k10vkNlCHUw' },
      { kind: 'video', lang: 'vi', source: 'VioEdu TV', verified: '2026-12-16',
        title: { vi: 'Giải bài toán năng suất và vòi nước bằng phương trình', en: 'Solve work-rate and water-pipe problems with equations' },
        url: 'https://www.youtube.com/watch?v=GuPe1rUD0e0' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Quy trình 3 bước giải bài toán bằng lập phương trình', en: '3-step method to solve word problems using equations' },
        url: 'https://www.youtube.com/watch?v=tsW7S8MBuLE' },
      {
        kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Linear equation word problems', en: 'Linear equation word problems' },
        url: 'https://www.youtube.com/results?search_query=linear%20equation%20word%20problems'
      }
    ],
    steps: {

      /* ============================ 1. HOOK ============================ */
      hook: {
        scenario: {
          vi: 'Một xe máy rời Hà Nội đi Thanh Hoá lúc 6 giờ, chạy 40 km/h. Đúng một giờ sau, một ô tô cũng đi tuyến đường đó với 60 km/h.',
          en: 'A motorbike leaves Hanoi for Thanh Hoa at 6:00, riding 40 km/h. Exactly one hour later a car takes the same road at 60 km/h.'
        },
        prompt: {
          vi: 'Muốn biết ô tô đuổi kịp xe máy lúc mấy giờ, con viết điều gì?',
          en: 'To find when the car catches up, what do you write down?'
        },
        figure: {
          alt: { vi: 'Đường thời gian: vạch xanh của xe máy bắt đầu lúc 6 giờ, vạch cam của ô tô bắt đầu lúc 7 giờ, cả hai dừng ở một vạch đứt có dấu hỏi.', en: 'A timeline: the blue bar starts at 6:00, the orange bar at 7:00, both end at a dashed line marked with a question mark.' },
          svg: card(
            L(200, 32, 'Cùng một tuyến đường', 'One and the same road', 18) +
            pill(100, 58, 270, 26, '#dbeafe', '#2563eb') + F(235, 77, '40 km/h', 18) +
            pill(190, 102, 180, 26, '#ffedd5', '#ea580c') + F(280, 121, '60 km/h', 18) +
            L(94, 76, 'Xe máy', 'Bike', 18, 'end') +
            L(184, 120, 'Ô tô', 'Car', 18, 'end') +
            '<path d="M100,150 H370" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
            '<path d="M100,143 V157 M190,143 V157 M280,143 V157" stroke="#94a3b8" stroke-width="3"/>' +
            F(100, 178, '6 giờ', 18) + F(190, 178, '7 giờ', 18) + F(280, 178, '8 giờ', 18) +
            '<path d="M370,50 V150" stroke="#16a34a" stroke-width="3" stroke-dasharray="7 5"/>' +
            F(370, 42, '?', 24, '#16a34a'), 200)
        },
        options: [
          { text: { vi: 'Hai quãng đường đi được bằng nhau', en: 'The two distances travelled are equal' } },
          { text: { vi: 'Hai vận tốc bằng nhau lúc đuổi kịp', en: 'The two speeds become equal at that moment' } },
          { text: { vi: 'Hai xe khởi hành cùng một thời điểm', en: 'Both vehicles start at the same moment' } }
        ],
        answer: 0,
        reveal: {
          vi: 'Đuổi kịp nghĩa là hai xe đứng cùng một chỗ, tức là đi được hai quãng đường bằng nhau.',
          en: 'Catching up means standing at the same spot, so both vehicles have covered the same distance.'
        }
      },

      /* ============================ 2. EXPLORE ============================ */
      explore: {
        intro: {
          vi: 'Con đổi giờ xuất phát và vận tốc hai xe, thả biểu thức quãng đường vào bảng, rồi bấm sang bảng tiền lãi để tìm số tiền.',
          en: 'Change the start hour and the speeds, drop the distance expressions into the table, then switch to the interest table and find the amount.'
        },
        widget: 'm8-word-problems/table-lab',
        tasks: [
          { id: 'delay', auto: true, text: { vi: 'Đổi ô tô sang đi sau 2 giờ, xem cột thời gian đổi theo.', en: 'Set the car to start 2 hours later and watch the time column.' } },
          { id: 'fill', auto: true, text: { vi: 'Thả đúng hai biểu thức vào cột quãng đường.', en: 'Drop the two correct expressions into the distance column.' } },
          { id: 'interest', auto: true, text: { vi: 'Ở bảng tiền lãi, tìm số tiền cho đúng 35,5 triệu.', en: 'In the interest table, find the amount that gives 35.5 million.' } }
        ]
      },

      /* ============================ 3. WHY ============================ */
      why: {
        blocks: [
          {
            type: 'chain',
            title: { vi: 'Ba bước của SGK', en: 'The textbook three steps' },
            items: [
              {
                text: { vi: 'Bước 1: gọi x là số giờ ô tô chạy, với x > 0.', en: 'Step 1: let x be the car time in hours, with x > 0.' },
                alt: { vi: 'Dòng chữ gọi x là số giờ ô tô chạy, mũi tên xuống điều kiện x lớn hơn 0.', en: 'The line naming x as the car hours, an arrow down to the condition x > 0.' },
                svg: card(
                  L(200, 46, 'Gọi x (giờ) là thời gian ô tô chạy', 'Let x (hours) be the car time', 18) +
                  '<path d="M200,72 V93" stroke="#64748b" stroke-width="3"/>' +
                  box(120, 96, 160, 44, '#fee2e2', '#dc2626') + F(200, 124, 'x > 0', 22, '#dc2626') +
                  L(200, 176, 'Điều kiện của ẩn', 'The condition on x', 18), 210)
              },
              {
                text: { vi: 'Biểu diễn mỗi đại lượng theo ẩn, rồi viết phương trình.', en: 'Write every quantity in terms of x, then build the equation.' },
                alt: { vi: 'Bảng ba cột v, t, q với hai hàng xe máy và ô tô.', en: 'A table with columns v, t, q and two rows for bike and car.' },
                svg: card(
                  L(200, 30, 'Bảng đại lượng điền theo x', 'The table filled in x', 18) +
                  tableQ(10, 60), 206)
              },
              {
                text: { vi: 'Bước 2: giải phương trình, ở đây ra x = 2.', en: 'Step 2: solve it, which here gives x = 2.' },
                alt: { vi: 'Bốn dòng biến đổi: 40(x + 1) = 60x, 40x + 40 = 60x, 20x = 40, x = 2.', en: 'Four lines: 40(x + 1) = 60x, then 40x + 40 = 60x, then 20x = 40, then x = 2.' },
                svg: card(
                  F(200, 56, '40(x + 1) = 60x', 22) +
                  F(200, 98, '40x + 40 = 60x', 19, '#475569') +
                  F(200, 138, '20x = 40', 19, '#475569') +
                  F(200, 182, 'x = 2', 24, '#16a34a'), 205)
              },
              {
                text: { vi: 'Bước 3: kiểm tra x = 2 có thoả x > 0 rồi mới trả lời.', en: 'Step 3: check that x = 2 fits x > 0, only then answer.' },
                alt: { vi: 'x bằng 2 màu xanh, dòng thoả mãn điều kiện, kết luận ô tô đuổi kịp lúc 9 giờ.', en: 'x = 2 in green, the words fits the condition, and the conclusion: the car catches up at 9:00.' },
                svg: card(
                  F(200, 60, 'x = 2', 26, '#16a34a') +
                  L(200, 100, 'thoả mãn điều kiện', 'fits the condition', 18) +
                  '<path d="M200,124 V142" stroke="#64748b" stroke-width="3"/>' +
                  L(200, 172, 'Ô tô đuổi kịp lúc 9 giờ', 'The car catches up at 9:00', 18), 210)
              }
            ]
          },

          {
            type: 'chain',
            title: { vi: 'Cụm 1 · Chọn ẩn và đặt điều kiện', en: 'Skill 1 · Choose the unknown and bound it' },
            items: [
              {
                text: { vi: 'Chọn ẩn đúng bằng cái bài hỏi thì lời giải ngắn nhất.', en: 'Choosing the unknown the question asks about keeps the work short.' },
                alt: { vi: 'Thẻ x là số giờ có mũi tên xuống trả lời ngay; thẻ x là số km ghi còn phải đổi lại.', en: 'A card x = hours with an arrow down to answer at once; a card x = km labelled still needs a swap.' },
                svg: card(
                  L(200, 38, 'Bài hỏi gì, chọn cái đó làm ẩn', 'Pick what the question asks for', 18) +
                  box(28, 66, 168, 52, '#dbeafe', '#2563eb') + L(112, 88, 'x = số giờ', 'x = hours', 18) +
                  box(204, 66, 168, 52, '#f1f5f9', '#94a3b8') + L(288, 88, 'x = số km', 'x = km', 18) +
                  '<path d="M112,122 V152" stroke="#16a34a" stroke-width="3"/>' +
                  '<path d="M104,144 l8,10 l8,-10" fill="none" stroke="#16a34a" stroke-width="3"/>' +
                  L(112, 178, 'trả lời ngay', 'answer at once', 18) +
                  L(288, 178, 'còn phải đổi lại', 'a step more', 18), 210)
              },
              {
                text: { vi: 'Điều kiện phải chặn cả hai phần của tổng: 0 ≤ x ≤ 500.', en: 'The condition bounds both parts of the total: 0 ≤ x ≤ 500.' },
                alt: { vi: 'Dải xanh từ 0 đến 500, hai phần x và 500 trừ x nằm trong dải, bên dưới ghi 0 ≤ x ≤ 500.', en: 'A green band from 0 to 500 with x and 500 − x inside it, and 0 ≤ x ≤ 500 below.' },
                svg: card(
                  L(200, 38, 'Hai phần đều phải không âm', 'Both parts stay non-negative', 18) +
                  '<rect x="40" y="104" width="320" height="22" rx="11" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
                  F(150, 96, 'x', 18, '#166534') + F(280, 96, '500 − x', 18, '#166534') +
                  F(40, 154, '0', 18) + F(360, 154, '500', 18) +
                  F(200, 198, '0 ≤ x ≤ 500', 22, '#dc2626'), 215)
              }
            ]
          },

          {
            type: 'chain',
            title: { vi: 'Cụm 2 · Bảng đại lượng', en: 'Skill 2 · The quantity table' },
            items: [
              {
                text: { vi: 'Bảng q – v – t: mỗi hàng một xe, mỗi cột một đại lượng.', en: 'The q – v – t table: one row per vehicle, one column per quantity.' },
                alt: { vi: 'Bảng ba cột v, t, q; hàng xe máy 40, x + 1, 40(x + 1); hàng ô tô 60, x, 60x.', en: 'Columns v, t, q; bike row 40, x + 1, 40(x + 1); car row 60, x, 60x.' },
                svg: card(
                  L(200, 30, 'q = v · t, viết theo ẩn', 'q = v · t, written in x', 18) +
                  tableQ(10, 60), 206)
              },
              {
                text: { vi: 'Bảng lãi: vốn nhân lãi suất ra tiền lãi của từng sổ.', en: 'The interest table: capital times rate gives each account interest.' },
                alt: { vi: 'Bảng lãi hai hàng: sổ 8% vốn x lãi 0,08x; sổ 5% vốn 500 trừ x lãi 0,05(500 − x).', en: 'Two rows: the 8% account capital x interest 0.08x; the 5% account capital 500 − x interest 0.05(500 − x).' },
                svg: card(
                  L(200, 30, 'Tiền lãi = vốn × lãi suất', 'Interest = capital × rate', 18) +
                  tableI(10, 60), 206)
              }
            ]
          },

          {
            type: 'chain',
            title: { vi: 'Cụm 3 · Lập phương trình', en: 'Skill 3 · Writing the equation' },
            items: [
              {
                text: { vi: 'Đuổi kịp thì hai quãng đường bằng nhau.', en: 'Catching up means the two distances are equal.' },
                alt: { vi: 'Hai biểu thức 40(x + 1) và 60x ngăn cách bởi dấu bằng, bên dưới là phương trình.', en: 'The expressions 40(x + 1) and 60x split by an equals sign, with the equation below.' },
                svg: card(
                  F(105, 70, '40(x + 1)', 20) + F(200, 70, '=', 26, '#dc2626') + F(295, 70, '60x', 20) +
                  L(200, 116, 'cùng một chỗ trên đường', 'the same point on the road', 18) +
                  '<path d="M200,140 V158" stroke="#64748b" stroke-width="3"/>' +
                  F(200, 190, '40(x + 1) = 60x', 22, '#16a34a'), 210)
              },
              {
                text: { vi: 'Tổng tiền lãi 35,5 triệu thì cộng hai sổ lại.', en: 'A total interest of 35.5 million means adding the two accounts.' },
                alt: { vi: '0,08x cộng 0,05(500 − x) bằng 35,5.', en: '0.08x plus 0.05(500 − x) equals 35.5.' },
                svg: card(
                  F(95, 66, '0,08x', 19) + F(185, 66, '+', 24, '#dc2626') + F(295, 66, '0,05(500 − x)', 19) +
                  L(200, 112, 'bằng đúng số lãi nhận được', 'equals the interest actually paid', 18) +
                  '<path d="M200,136 V156" stroke="#64748b" stroke-width="3"/>' +
                  F(200, 186, '0,08x + 0,05(500 − x) = 35,5', 18, '#16a34a'), 206)
              }
            ]
          },

          {
            type: 'chain',
            title: { vi: 'Cụm 4 · Nghiệm phải hợp điều kiện', en: 'Skill 4 · The root must fit the condition' },
            items: [
              {
                text: { vi: 'Nghiệm 620 vượt 500 nên bị loại.', en: 'The root 620 is above 500, so it is rejected.' },
                alt: { vi: 'Dải xanh từ 0 đến 500, điểm đỏ 620 nằm ngoài dải bên phải.', en: 'A green band from 0 to 500 with a red point 620 outside it on the right.' },
                svg: card(
                  L(200, 38, 'Vẽ điều kiện lên trục số', 'Draw the condition on a line', 18) +
                  '<rect x="30" y="96" width="270" height="20" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
                  '<path d="M30,120 V138 M300,120 V138" stroke="#94a3b8" stroke-width="3"/>' +
                  F(30, 160, '0', 18) + F(300, 160, '500', 18) +
                  '<circle cx="345" cy="106" r="11" fill="#dc2626"/>' + F(345, 160, '620', 18, '#dc2626') +
                  L(200, 200, 'nghiệm ngoài khoảng, loại', 'a root outside, reject it', 18), 234)
              },
              {
                text: { vi: 'Loại hết nghiệm thì kết luận bài không có cách thoả mãn.', en: 'If every root is rejected, conclude that no solution fits.' },
                alt: { vi: 'x bằng trừ 4 màu đỏ gạch chéo, bên dưới là kết luận không có năm nào thoả mãn.', en: 'x = −4 in red with crossing lines, and the conclusion below: no year works.' },
                svg: card(
                  F(200, 62, 'x = −4', 26, '#dc2626') +
                  '<path d="M152,44 L248,74 M248,44 L152,74" stroke="#dc2626" stroke-width="3" opacity="0.4"/>' +
                  L(200, 112, 'trái với điều kiện x > 0', 'it breaks the condition x > 0', 18) +
                  '<path d="M200,142 V160" stroke="#64748b" stroke-width="3"/>' +
                  L(200, 186, 'không có năm nào thoả mãn', 'no year works', 18), 210)
              }
            ]
          },

          {
            type: 'callout',
            kind: 'tip',
            text: {
              vi: '**Cùng một dữ kiện, hai cách chọn ẩn cho hai phương trình khác nhau.** Chọn ẩn đúng bằng đại lượng bài đang hỏi thường gọn hơn, vì khỏi phải đổi ngược lại.',
              en: '**One set of data, two choices of unknown, two different equations.** Picking the quantity the question asks about is usually shorter, since nothing has to be converted back.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              vi: '**20 phút không phải là 20 giờ.** Vận tốc đang tính theo km mỗi giờ, nên phải đổi 20 phút = 1/3 giờ trước khi viết biểu thức.',
              en: '**20 minutes is not 20 hours.** The speed is in km per hour, so convert 20 minutes into 1/3 hour before writing any expression.'
            }
          },
          {
            type: 'callout',
            kind: 'myth',
            text: {
              vi: '**Xe đi trước thì thời gian là x − 1.** Sai chiều. Xe khởi hành trước chạy lâu hơn, nên thời gian của nó là x + 1.',
              en: '**The vehicle that left earlier has time x − 1.** Wrong way round. It travels longer, so its time is x + 1.'
            }
          },

          {
            type: 'check',
            question: {
              id: 'check-unknown',
              type: 'mcq',
              kind: 'explain',
              skills: ['concept', 'reason'],
              prompt: { vi: 'Vì sao bài chia 500 triệu phải ghi điều kiện 0 ≤ x ≤ 500?', en: 'Why must the 500 million split state the condition 0 ≤ x ≤ 500?' },
              explain: { vi: 'Vì khoản thứ hai là 500 − x, nó cũng phải không âm.', en: 'Because the second part is 500 − x, and it must not be negative either.' },
              figure: {
                alt: { vi: 'Thanh 500 chia hai phần x và 500 trừ x, bên dưới ghi 0 ≤ x ≤ 500.', en: 'A 500 bar split into x and 500 − x, with 0 ≤ x ≤ 500 below.' },
                svg: card(
                  '<rect x="40" y="66" width="150" height="30" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
                  '<rect x="190" y="66" width="170" height="30" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>' +
                  F(115, 88, 'x', 18) + F(275, 88, '500 − x', 18) +
                  L(200, 130, 'cộng lại đúng 500 triệu', 'the two parts add to 500', 18) +
                  F(200, 184, '0 ≤ x ≤ 500', 20, '#dc2626'), 206)
              },
              options: [
                {
                  text: { vi: 'Vì 500 − x cũng phải không âm', en: 'Because 500 − x must also be non-negative' },
                  feedback: { vi: 'Đúng. Nếu x vượt 500 thì khoản còn lại thành âm, vô nghĩa.', en: 'Right. Past 500 the second part turns negative, which makes no sense.' },
                  correct: true
                },
                {
                  text: { vi: 'Vì x là số triệu đồng nên phải là số nguyên dương', en: 'Because x counts millions, so it must be a whole positive number' },
                  feedback: { vi: 'Tiền có thể là 350,5 triệu, không cần số nguyên. Cái cần chặn là phía trên.', en: 'Money can be 350.5 million, so wholeness is not the point. The upper bound is.' },
                  gate: {
                    prompt: { vi: 'Số nào sau đây KHÔNG thể là x?', en: 'Which of these can NOT be x?' },
                    options: [
                      { text: { vi: 'x = 520', en: 'x = 520' }, correct: true },
                      { text: { vi: 'x = 350,5', en: 'x = 350.5' } },
                      { text: { vi: 'x = 0', en: 'x = 0' } }
                    ]
                  }
                },
                {
                  text: { vi: 'Vì hai lãi suất đều là số nhỏ hơn 1', en: 'Because both interest rates are numbers below 1' },
                  feedback: { vi: 'Lãi suất chỉ đổi 8% thành 0,08. Nó không giới hạn số tiền.', en: 'The rate only turns 8% into 0.08. It does not limit the money.' }
                }
              ]
            }
          },

          {
            type: 'check',
            question: {
              id: 'check-table',
              type: 'mcq',
              kind: 'find-error',
              skills: ['reason', 'visual'],
              prompt: { vi: 'Ô tô xuất phát sau xe máy 1 giờ. Dòng nào trong bảng là sai?', en: 'The car leaves 1 hour after the bike. Which table row is wrong?' },
              explain: { vi: 'Xe máy chạy lâu hơn ô tô 1 giờ, nên thời gian của nó là x + 1.', en: 'The bike travels 1 hour longer than the car, so its time is x + 1.' },
              figure: {
                alt: { vi: 'Hai vạch trên trục: vạch xe máy dài hơn, chìa về phía trước một khoảng 1 giờ so với vạch ô tô.', en: 'Two bars on a line: the bike bar is longer and sticks out one hour ahead of the car bar.' },
                svg: card(
                  pill(60, 58, 280, 24, '#dbeafe', '#2563eb') + F(255, 76, '40 km/h', 18) +
                  pill(160, 98, 180, 24, '#ffedd5', '#ea580c') + F(250, 116, '60 km/h', 18) +
                  '<path d="M160,50 V132" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/>' +
                  L(200, 156, '1 giờ xe máy đi một mình', 'one hour with the bike alone', 18), 190)
              },
              options: [
                {
                  text: { vi: 'Hàng xe máy ghi thời gian là x − 1', en: 'The bike row gives the time as x − 1' },
                  feedback: { vi: 'Đây chính là chỗ sai: đi trước thì chạy lâu hơn, phải là x + 1.', en: 'This is the mistake: leaving earlier means travelling longer, so it is x + 1.' },
                  correct: true
                },
                {
                  text: { vi: 'Hàng ô tô ghi quãng đường là 60x', en: 'The car row gives the distance as 60x' },
                  feedback: { vi: 'Dòng đó đúng. Ô tô chạy x giờ với 60 km/h nên đi được 60x.', en: 'That row is right. The car runs x hours at 60 km/h, so it covers 60x.' },
                  gate: {
                    prompt: { vi: 'Ô tô chạy x giờ, xe máy đi trước 1 giờ. Thời gian xe máy chạy là gì?', en: 'The car runs x hours and the bike left 1 hour earlier. What is the bike time?' },
                    options: [
                      { text: { vi: 'x + 1, vì xe máy chạy lâu hơn', en: 'x + 1, since the bike runs longer' }, correct: true },
                      { text: { vi: 'x − 1, vì xe máy đi trước', en: 'x − 1, since the bike left earlier' } },
                      { text: { vi: 'x, vì hai xe gặp nhau cùng lúc', en: 'x, since they meet at the same moment' } }
                    ]
                  }
                },
                {
                  text: { vi: 'Hàng xe máy ghi quãng đường là 40(x + 1)', en: 'The bike row gives the distance as 40(x + 1)' },
                  feedback: { vi: 'Dòng đó đúng, vì 40 nhân với thời gian x + 1 của xe máy.', en: 'That row is right too: 40 times the bike time x + 1.' }
                }
              ]
            }
          }
        ]
      },

      /* ============================ 4. SUMMARY ============================ */
      summary: {
        figure: {
          alt: { vi: 'Sơ đồ bốn ô nối từ ô Lập phương trình: chọn ẩn kèm x lớn hơn 0, bảng q bằng v nhân t, phương trình 40(x + 1) = 60x, đối chiếu x bằng 2.', en: 'A map of four boxes under Set up an equation: the unknown with x > 0, the table q = v · t, the equation 40(x + 1) = 60x, and the check x = 2.' },
          svg: card(
            box(100, 8, 200, 50, '#ddd6fe', '#7c3aed') + L(200, 29, 'Lập phương trình', 'Set up an equation', 18) +
            '<path d="M200,58 V68" stroke="#94a3b8" stroke-width="2"/>' +
            box(10, 68, 185, 86, '#ffffff', '#cbd5e1') + L(102, 92, 'Chọn ẩn', 'Unknown', 18) + F(102, 140, 'x > 0', 18, '#dc2626') +
            box(205, 68, 185, 86, '#ffffff', '#cbd5e1') + L(297, 92, 'Bảng q – v – t', 'Table q – v – t', 18) + F(297, 140, 'q = v · t', 18) +
            box(10, 164, 185, 86, '#ffffff', '#cbd5e1') + L(102, 188, 'Phương trình', 'Equation', 18) + F(102, 236, '40(x + 1) = 60x', 18) +
            box(205, 164, 185, 86, '#ffffff', '#cbd5e1') + L(297, 188, 'Đối chiếu', 'Check', 18) + F(297, 236, 'x = 2 → 9 giờ', 18, '#16a34a') +
            '<path d="M195,111 H205 M195,207 H205" stroke="#94a3b8" stroke-width="2"/>' +
            L(200, 278, 'bốn ô theo thứ tự', 'four boxes in order', 18), 308)
        },
        keyPoints: [
          {
            text: { vi: 'Chọn ẩn là cái bài hỏi, đặt điều kiện cho ẩn.', en: 'Choose the unknown the question asks for, and bound it.' },
            alt: { vi: 'Thẻ gọi x là cái bài hỏi, hộp đỏ ghi 0 ≤ x ≤ 500.', en: 'A card naming x as what is asked, with a red box 0 ≤ x ≤ 500.' },
            svg: card(
              L(200, 56, 'Gọi x là cái bài hỏi', 'Let x be what is asked', 18) +
              box(90, 84, 220, 54, '#fee2e2', '#dc2626') + F(200, 118, '0 ≤ x ≤ 500', 22, '#dc2626'), 170)
          },
          {
            text: { vi: 'Mỗi hàng một xe, mỗi cột một đại lượng.', en: 'One row per vehicle, one column per quantity.' },
            alt: { vi: 'Bảng q – v – t hai hàng.', en: 'A two row q – v – t table.' },
            svg: card(tableQ(10, 16), 165)
          },
          {
            text: { vi: 'Đuổi kịp nghĩa là hai quãng đường bằng nhau.', en: 'Catching up means equal distances.' },
            alt: { vi: 'Hai biểu thức nối nhau bằng dấu bằng.', en: 'Two expressions joined by an equals sign.' },
            svg: card(
              F(110, 70, '40(x + 1)', 20) + F(200, 70, '=', 26, '#dc2626') + F(290, 70, '60x', 20) +
              L(200, 122, 'ý của bài thành một đẳng thức', 'the story becomes one equality', 18), 160)
          },
          {
            text: { vi: 'Đổi phút ra giờ trước khi viết biểu thức.', en: 'Convert minutes to hours before writing expressions.' },
            alt: { vi: '20 phút đổi thành 1/3 giờ.', en: '20 minutes becomes 1/3 hour.' },
            svg: card(
              F(200, 62, '20 phút = 1/3 giờ', 20) +
              L(200, 112, 'vì 1 giờ = 60 phút', 'because 1 hour = 60 minutes', 18), 150)
          },
          {
            text: { vi: 'Nghiệm không hợp điều kiện thì loại.', en: 'Reject any root that breaks the condition.' },
            alt: { vi: 'Điểm 620 nằm ngoài dải từ 0 đến 500.', en: 'The point 620 lies outside the band from 0 to 500.' },
            svg: card(
              '<rect x="40" y="58" width="250" height="20" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
              '<circle cx="330" cy="68" r="10" fill="#dc2626"/>' +
              F(40, 104, '0', 18) + F(290, 104, '500', 18) + F(330, 104, '620', 18, '#dc2626') +
              L(200, 142, 'loại nghiệm', 'reject it', 18), 165)
          }
        ],
        links: [
          {
            lesson: 'm8-linear-eq',
            note: { vi: 'Bước 2 của bài này chính là giải phương trình bậc nhất một ẩn ở bài trước.', en: 'Step 2 here is exactly solving a linear equation in one unknown, as in the previous lesson.' }
          },
          {
            lesson: 'm7-proportion',
            note: { vi: 'Tỉ số giúp con đổi phút ra giờ và chia phần trong bảng.', en: 'Ratios help convert minutes into hours and split the parts inside the table.' }
          }
        ]
      },

      /* ============================ 5. PRACTICE ============================ */
      practice: {
        questions: [
          {
            id: 'p-condition',
            type: 'mcq',
            kind: 'find-error',
            skills: ['concept', 'reason'],
            prompt: { vi: 'Bạn Hà chọn ẩn x là số tiền mua trái phiếu và chỉ ghi x > 0. Bạn ấy thiếu gì?', en: 'Ha chooses x as the money spent on bonds and writes only x > 0. What is missing?' },
            explain: { vi: 'Khoản còn lại là 500 − x, nên x không được vượt 500.', en: 'The other part is 500 − x, so x may not pass 500.' },
            options: [
              {
                text: { vi: 'Chặn trên, vì 500 − x cũng phải không âm', en: 'An upper bound, since 500 − x must stay non-negative' },
                feedback: { vi: 'Đúng. Điều kiện đầy đủ là 0 ≤ x ≤ 500.', en: 'Right. The full condition is 0 ≤ x ≤ 500.' },
                correct: true
              },
              {
                text: { vi: 'Cần ghi thêm đơn vị triệu đồng ngay sau chữ x', en: 'The unit million dong has to follow x' },
                feedback: { vi: 'Đơn vị viết ở câu gọi ẩn. Cái thiếu thật là chặn trên của x.', en: 'Units belong in the sentence naming x. The real gap is the upper bound.' }
              },
              {
                text: { vi: 'Cần ghi thêm điều kiện x là số nguyên', en: 'A condition that x must be a whole number' },
                feedback: { vi: 'Tiền không cần nguyên. Điều kiện thiếu là x ≤ 500.', en: 'Money need not be whole. What is missing is x ≤ 500.' },
                gate: {
                  prompt: { vi: 'Nếu x = 600 thì khoản còn lại 500 − x bằng bao nhiêu?', en: 'If x = 600, what is the other part 500 − x?' },
                  options: [
                    { text: { vi: '−100 triệu, vô lí, nên cần x ≤ 500', en: '−100 million, impossible, so x ≤ 500 is needed' }, correct: true },
                    { text: { vi: '100 triệu, vẫn được', en: '100 million, that is fine' } },
                    { text: { vi: '−100 triệu, vẫn được vì x > 0', en: '−100 million, still fine since x > 0' } }
                  ]
                }
              }
            ]
          },
          {
            id: 'p-minutes',
            type: 'mcq',
            kind: 'what-if',
            skills: ['reason', 'compute'],
            prompt: { vi: 'Thay vì 1 giờ, ô tô đi sau đúng 20 phút. Thời gian xe máy theo x là gì?', en: 'Instead of 1 hour, the car leaves 20 minutes later. What is the bike time in x?' },
            explain: { vi: '20 phút = 1/3 giờ, xe máy đi trước nên chạy x + 1/3 giờ.', en: '20 minutes = 1/3 hour, and the bike started first, so it runs x + 1/3 hours.' },
            options: [
              {
                text: { vi: 'x + 20', en: 'x + 20' },
                feedback: { vi: '20 ở đây là phút, còn x tính bằng giờ. Hai số khác đơn vị không cộng được.', en: 'The 20 is minutes while x is hours. Different units cannot be added.' },
                gate: {
                  prompt: { vi: '20 phút bằng bao nhiêu giờ?', en: '20 minutes is how many hours?' },
                  options: [
                    { text: { vi: '1/3 giờ', en: '1/3 hour' }, correct: true },
                    { text: { vi: '0,2 giờ', en: '0.2 hour' } },
                    { text: { vi: '1/20 giờ', en: '1/20 hour' } }
                  ]
                }
              },
              {
                text: { vi: 'x + 1/3', en: 'x + 1/3' },
                feedback: { vi: 'Đúng. Đổi 20 phút thành 1/3 giờ rồi cộng.', en: 'Right. Turn 20 minutes into 1/3 hour, then add.' },
                correct: true
              },
              {
                text: { vi: 'x − 1/3', en: 'x − 1/3' },
                feedback: { vi: 'Đổi đơn vị đúng, nhưng ngược chiều: xe đi trước chạy lâu hơn.', en: 'The unit is right, the direction is not: the earlier vehicle runs longer.' },
                gate: {
                  prompt: { vi: 'Ô tô chạy x giờ. Thời gian xe máy chạy so với ô tô thế nào?', en: 'The car runs x hours. How long does the bike run compared with the car?' },
                  options: [
                    { text: { vi: 'Lâu hơn 1/3 giờ', en: '1/3 hour longer' }, correct: true },
                    { text: { vi: 'Ít hơn 1/3 giờ', en: '1/3 hour less' } },
                    { text: { vi: 'Bằng ô tô, vì hai xe gặp nhau', en: 'The same, since they meet' } }
                  ]
                }
              }
            ]
          },
          {
            id: 'p-equation',
            type: 'mcq',
            kind: 'real-world',
            skills: ['apply', 'reason'],
            prompt: { vi: 'Xe máy đi trước 1 giờ, hai xe chạy cùng tuyến. Phương trình nào chỉ lúc ô tô đuổi kịp?', en: 'The bike leaves 1 hour earlier on the same road. Which equation marks when the car catches up?' },
            explain: { vi: 'Hai quãng đường bằng nhau: 40(x + 1) = 60x.', en: 'Equal distances: 40(x + 1) = 60x.' },
            variants: [
              {
                prompt: { vi: 'Tổ dự định sơn 24 bàn mỗi ngày. Thực tế sơn 30 bàn nên xong sớm 1 ngày. Phương trình nào?', en: 'A team planned 24 desks a day. It did 30 and finished 1 day early. Which equation?' },
                explain: { vi: 'Cùng số bàn phải sơn: 24x = 30(x − 1), với x là số ngày dự định.', en: 'The same number of desks: 24x = 30(x − 1), with x the planned days.' },
                options: [
                  { text: { vi: '24x = 30(x − 1)', en: '24x = 30(x − 1)' }, feedback: { vi: 'Đúng. Làm nhanh hơn nên số ngày ít hơn 1.', en: 'Right. Faster work means one day fewer.' }, correct: true },
                  { text: { vi: '30x = 24(x − 1)', en: '30x = 24(x − 1)' }, feedback: { vi: 'Đảo chỗ rồi: x là ngày dự định, ứng với 24 bàn mỗi ngày.', en: 'Swapped: x is the planned days, which match 24 desks a day.' } },
                  { text: { vi: '24x = 30(x + 1)', en: '24x = 30(x + 1)' }, feedback: { vi: 'Sai chiều: xong sớm nghĩa là ít ngày hơn, phải là x − 1.', en: 'Wrong way round: finishing early means fewer days, so x − 1.' } }
                ]
              },
              {
                prompt: { vi: 'Mẹ 40 tuổi, con 12 tuổi. Sau x năm tuổi mẹ gấp đôi tuổi con. Phương trình nào?', en: 'Mum is 40 and the child is 12. After x years her age is twice the child age. Which equation?' },
                explain: { vi: 'Mỗi người thêm x tuổi: 40 + x = 2(12 + x).', en: 'Both grow by x years: 40 + x = 2(12 + x).' },
                options: [
                  { text: { vi: '40 + x = 2(12 + x)', en: '40 + x = 2(12 + x)' }, feedback: { vi: 'Đúng. Sau x năm thì cả hai cùng lớn thêm x.', en: 'Right. In x years both grow by x.' }, correct: true },
                  { text: { vi: '40 + x = 2 · 12 + x', en: '40 + x = 2 · 12 + x' }, feedback: { vi: 'Gấp đôi thì phải nhân cả phần x của con: 2(12 + x).', en: 'Doubling must cover the child x as well: 2(12 + x).' } },
                  { text: { vi: '40 = 2(12 + x)', en: '40 = 2(12 + x)' }, feedback: { vi: 'Quên cộng x vào tuổi mẹ sau x năm.', en: 'The extra x years on the mother age are missing.' } }
                ]
              }
            ],
            options: [
              {
                text: { vi: '40(x + 1) = 60x', en: '40(x + 1) = 60x' },
                feedback: { vi: 'Đúng. Xe máy chạy x + 1 giờ, ô tô chạy x giờ, hai quãng đường bằng nhau.', en: 'Right. The bike runs x + 1 hours, the car x hours, equal distances.' },
                correct: true
              },
              {
                text: { vi: '40x = 60(x + 1)', en: '40x = 60(x + 1)' },
                feedback: { vi: 'Ghép nhầm chỗ: chính xe máy mới là xe chạy thêm 1 giờ.', en: 'Mismatched: it is the bike that travels the extra hour.' }
              },
              {
                text: { vi: '40(x − 1) = 60x', en: '40(x − 1) = 60x' },
                feedback: { vi: 'Sai chiều thời gian. Đi trước thì chạy lâu hơn, phải là x + 1.', en: 'Time runs the wrong way. Leaving earlier means travelling longer, so x + 1.' },
                gate: {
                  prompt: { vi: 'Xe nào chạy lâu hơn trong bài này?', en: 'Which vehicle travels longer here?' },
                  options: [
                    { text: { vi: 'Xe máy, vì nó đi trước', en: 'The bike, since it started first' }, correct: true },
                    { text: { vi: 'Ô tô, vì nó nhanh hơn', en: 'The car, since it is faster' } },
                    { text: { vi: 'Hai xe chạy bằng nhau', en: 'Both travel the same time' } }
                  ]
                }
              }
            ]
          },
          {
            id: 'p-interest',
            type: 'mcq',
            kind: 'real-world',
            skills: ['apply', 'compute'],
            prompt: { vi: 'Bà An chia 500 triệu vào hai sổ lãi 8% và 5%, sổ 8% là x triệu. Tổng lãi một năm là biểu thức nào?', en: 'Grandma splits 500 million between accounts paying 8% and 5%; the 8% one is x million. Which expression is the yearly interest?' },
            explain: { vi: 'Sổ 5% giữ 500 − x triệu, nên tổng lãi là 0,08x + 0,05(500 − x).', en: 'The 5% account holds 500 − x million, so the interest is 0.08x + 0.05(500 − x).' },
            hint: { vi: '8% nghĩa là 0,08, và nhớ ngoặc quanh 500 − x.', en: '8% means 0.08, and keep brackets around 500 − x.' },
            variants: [
              {
                prompt: { vi: 'Cần trộn x gam dung dịch 60% với dung dịch 30% để được 300 gam dung dịch 50%. Phương trình nào?', en: 'Mix x grams of 60% solution with 30% solution to get 300 g of 50% solution. Which equation?' },
                explain: { vi: 'Lượng nguyên chất: 0,6x + 0,3(300 − x) = 0,5 · 300 = 150.', en: 'Pure substance: 0.6x + 0.3(300 − x) = 0.5 · 300 = 150.' },
                options: [
                  { text: { vi: '0,6x + 0,3(300 − x) = 150', en: '0.6x + 0.3(300 − x) = 150' }, feedback: { vi: 'Đúng. Cộng lượng nguyên chất của hai lọ.', en: 'Right. Add the pure amount from both bottles.' }, correct: true },
                  { text: { vi: '0,6x + 0,3 · 300 − x = 150', en: '0.6x + 0.3 · 300 − x = 150' }, feedback: { vi: 'Mất ngoặc: phải trừ x trước rồi mới nhân 0,3.', en: 'Brackets lost: subtract x first, then multiply by 0.3.' } },
                  { text: { vi: '6x + 3(300 − x) = 150', en: '6x + 3(300 − x) = 150' }, feedback: { vi: '60% là 0,6 chứ không phải 6.', en: '60% is 0.6, not 6.' } }
                ]
              },
              {
                prompt: { vi: 'Gói C có phí cố định 32 nghìn và 0,9 nghìn mỗi phút gọi. Gói T có phí cố định 38 nghìn và 0,7 nghìn mỗi phút. Phương trình nào nói hai gói trả như nhau?', en: 'Plan C charges 32 thousand a month plus 0.9 thousand per call minute. Plan T charges 38 thousand plus 0.7 thousand per minute. Which equation says the two bills match?' },
                explain: { vi: 'Cho hai số tiền bằng nhau: 32 + 0,9x = 38 + 0,7x.', en: 'Set the two bills equal: 32 + 0.9x = 38 + 0.7x.' },
                options: [
                  { text: { vi: '32 + 0,9x = 38 + 0,7x', en: '32 + 0.9x = 38 + 0.7x' }, feedback: { vi: 'Đúng, với x là số phút gọi trong tháng.', en: 'Right, with x the minutes called in a month.' }, correct: true },
                  { text: { vi: '32 + 0,7x = 38 + 0,9x', en: '32 + 0.7x = 38 + 0.9x' }, feedback: { vi: 'Đổi chỗ đơn giá hai gói rồi: gói C là 0,9, gói T là 0,7.', en: 'The two unit prices are swapped: plan C is 0.9, plan T is 0.7.' } },
                  { text: { vi: '0,9x = 0,7x', en: '0.9x = 0.7x' }, feedback: { vi: 'Bỏ quên tiền thuê bao cố định của mỗi gói.', en: 'The fixed monthly fee of each plan was dropped.' } }
                ]
              }
            ],
            options: [
              {
                text: { vi: '0,08x + 0,05(500 − x)', en: '0.08x + 0.05(500 − x)' },
                feedback: { vi: 'Đúng. Mỗi sổ lấy vốn nhân lãi suất, rồi cộng hai sổ.', en: 'Right. Each account: capital times rate, then add the two.' },
                correct: true
              },
              {
                text: { vi: '0,08x + 0,05 · 500 − x', en: '0.08x + 0.05 · 500 − x' },
                feedback: { vi: 'Thiếu ngoặc: 0,05 phải nhân với cả hiệu 500 − x.', en: 'Brackets missing: 0.05 multiplies the whole difference 500 − x.' },
                gate: {
                  prompt: { vi: 'Sổ thứ hai có 500 − x triệu, lãi 5%. Tiền lãi của sổ này viết thế nào?', en: 'The second account holds 500 − x million at 5%. How is its interest written?' },
                  options: [
                    { text: { vi: '0,05(500 − x)', en: '0.05(500 − x)' }, correct: true },
                    { text: { vi: '0,05 · 500 − x', en: '0.05 · 500 − x' } },
                    { text: { vi: '5(500 − x)', en: '5(500 − x)' } }
                  ]
                }
              },
              {
                text: { vi: '8x + 5(500 − x)', en: '8x + 5(500 − x)' },
                feedback: { vi: 'Quên đổi phần trăm: 8% phải viết thành 0,08.', en: 'The percent was not converted: 8% has to be 0.08.' }
              }
            ]
          },
          {
            id: 'p-solve',
            type: 'mcq',
            kind: 'compute',
            skills: ['compute'],
            prompt: { vi: 'Giải 0,08x + 0,05(500 − x) = 35,5 ta được x bằng bao nhiêu?', en: 'Solving 0.08x + 0.05(500 − x) = 35.5 gives which value of x?' },
            explain: { vi: 'Bỏ ngoặc được 0,03x = 10,5, nên x = 350.', en: 'Opening brackets gives 0.03x = 10.5, so x = 350.' },
            options: [
              { text: { vi: 'x = 350', en: 'x = 350' }, feedback: { vi: 'Đúng: 0,08x + 25 − 0,05x = 35,5.', en: 'Right: 0.08x + 25 − 0.05x = 35.5.' }, correct: true },
              { text: { vi: 'x = 150', en: 'x = 150' }, feedback: { vi: '150 là sổ còn lại 500 − x, không phải x.', en: '150 is the other account 500 − x, not x.' } },
              { text: { vi: 'x = 1183', en: 'x = 1183' }, feedback: { vi: 'Số này quên trừ 25 ở vế trái.', en: 'This one forgets to take away the 25.' } }
            ]
          },
          {
            id: 'p-answer-time',
            type: 'mcq',
            kind: 'find-error',
            skills: ['reason', 'apply'],
            prompt: { vi: 'Xe máy khởi hành 6 giờ. Giải ra x = 2 là số giờ ô tô chạy. Một bạn trả lời ô tô đuổi kịp lúc 8 giờ. Bạn ấy sai ở đâu?', en: 'The bike starts at 6:00. Solving gives x = 2, the car running hours. A friend answers that the car catches up at 8:00. Where is the mistake?' },
            explain: { vi: 'Ô tô xuất phát lúc 7 giờ, chạy 2 giờ nên đuổi kịp lúc 9 giờ.', en: 'The car starts at 7:00 and runs 2 hours, so it catches up at 9:00.' },
            options: [
              {
                text: { vi: 'Quên mốc giờ: ô tô đi lúc 7 giờ chứ không phải 6 giờ', en: 'The clock is forgotten: the car leaves at 7:00, not 6:00' },
                feedback: { vi: 'Đúng. x là số giờ chạy, phải cộng vào giờ xuất phát của ô tô.', en: 'Right. x counts running hours, so add it to the start time of the car.' },
                correct: true
              },
              {
                text: { vi: 'Quên đổi đơn vị: phải viết 2 giờ thành 120 phút trước khi cộng', en: 'Units were not converted: 2 hours must become 120 minutes first' },
                feedback: { vi: 'Mọi đại lượng ở đây đã tính theo giờ nên không cần đổi. Lỗi nằm ở mốc giờ.', en: 'Everything here is already in hours, so no conversion is needed. The clock is the issue.' },
                gate: {
                  prompt: { vi: 'Ô tô xuất phát lúc mấy giờ, và đuổi kịp lúc mấy giờ?', en: 'When does the car leave, and when does it catch up?' },
                  options: [
                    { text: { vi: 'Đi lúc 7 giờ, kịp lúc 9 giờ', en: 'Leaves at 7:00, catches up at 9:00' }, correct: true },
                    { text: { vi: 'Đi lúc 6 giờ, kịp lúc 8 giờ', en: 'Leaves at 6:00, catches up at 8:00' } },
                    { text: { vi: 'Đi lúc 7 giờ, kịp lúc 8 giờ', en: 'Leaves at 7:00, catches up at 8:00' } }
                  ]
                }
              },
              {
                text: { vi: 'Quên kiểm tra điều kiện x > 0 trước khi kết luận', en: 'The condition x > 0 was not checked before concluding' },
                feedback: { vi: 'x = 2 rõ ràng thoả x > 0. Việc còn thiếu là đổi sang giờ trong ngày.', en: 'x = 2 plainly fits x > 0. What is missing is the conversion to a clock time.' }
              }
            ]
          },
          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 4 "Linear Equations and Linear Systems", CC BY 4.0; words and pictures our own) */
          {
            id: 'm8-wp-whatif-car-120',
            type: 'mcq',
            kind: 'what-if',
            skills: ['reason', 'apply'],
            prompt: { vi: 'Xe máy chạy 40 km/h đi trước 1 giờ. Nếu ô tô chạy 120 km/h (thay vì 60 km/h, cùng tuyến), sau bao lâu ô tô đuổi kịp xe máy?', en: 'A motorbike at 40 km/h leaves 1 hour earlier. If the car drives at 120 km/h instead of 60 km/h on the same route, how long until it catches up?' },
            figure: {
              svg: picCar120,
              alt: { vi: 'Sơ đồ tuyến đường (hình không theo tỉ lệ) có ô tô 120 km/h đuổi theo xe máy 40 km/h đi trước 1 giờ, điểm gặp nhau có dấu hỏi thời gian đuổi kịp.', en: 'Route diagram (not to scale) with a 120 km/h car chasing a 40 km/h motorbike that left 1 hour earlier, with a question mark at the meeting point.' }
            },
            explain: { vi: 'Khi ô tô đi được x giờ thì xe máy đi (x + 1) giờ. Giải 40(x + 1) = 120x được x = 0,5 giờ = 30 phút.', en: 'When the car drives x hours, the motorbike drives x + 1 hours. Solving 40(x + 1) = 120x gives x = 0.5 h = 30 min.' },
            options: [
              { text: { vi: '30 phút', en: '30 minutes' }, feedback: { vi: 'Đúng! Giải phương trình 40(x + 1) = 120x được 80x = 40, suy ra x = 0,5 giờ, tức 30 phút.', en: 'Right! Solving 40(x + 1) = 120x gives 80x = 40, so x = 0.5 hours, or 30 minutes.' }, correct: true },
              { text: { vi: '2 giờ', en: '2 hours' }, feedback: { vi: '2 giờ là thời gian khi ô tô chạy 60 km/h. Chạy 120 km/h thì hiệu vận tốc tăng lên 80 km/h nên đuổi kịp nhanh hơn nhiều.', en: '2 hours is for 60 km/h. At 120 km/h, the speed gap jumps to 80 km/h, so it catches up much faster.' } },
              { text: { vi: '20 phút', en: '20 minutes' }, feedback: { vi: '20 phút ứng với 40 : 120 = 1/3 giờ, tức là quên trừ vận tốc 40 km/h của xe máy đang chạy phía trước.', en: '20 minutes comes from 40 / 120 = 1/3 hour, forgetting that the motorbike keeps moving ahead at 40 km/h.' } }
            ]
          }
        ]
      },

      /* ============================ 6. APPLY ============================ */
      apply: {
        intro: {
          vi: 'Bốn tình huống: dùng lại cách giải phương trình bậc nhất, chọn cách chọn ẩn, kiểm tra nghiệm và tính lương.',
          en: 'Four situations: reuse the linear-equation solving step, choose a way to set the unknown, test a root, work out a salary.'
        },
        questions: [
          {
            id: 'a-connect',
            type: 'mcq',
            kind: 'connect',
            skills: ['concept', 'reason'],
            prompt: { vi: 'Bước 2 là giải phương trình bậc nhất. Phương trình 40(x + 1) = 60x đưa về dạng nào?', en: 'Step 2 solves the linear equation. Which form does 40(x + 1) = 60x become?' },
            figure: {
              svg: "<svg viewBox=\"0 0 400 424\" role=\"img\" aria-label=\"Sơ đồ nối lập phương trình từ bài toán lời văn với giải phương trình bậc nhất\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"164\" rx=\"12\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"48\" font-size=\"22\">Bước 1: Lập từ bảng</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#1D4ED8\" font-weight=\"700\" y=\"71\" font-size=\"18\">Step 1: From the table</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#1E3A8A\" font-weight=\"700\" y=\"105\" font-size=\"24\">40(x + 1) = 60x</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"137\" font-size=\"22\">Quãng đường hai xe bằng nhau</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#334155\" y=\"160\" font-size=\"18\">Equal distances</text></g><path d=\"M200,184 L200,212 M193,203 L200,212 L207,203\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"218\" width=\"372\" height=\"192\" rx=\"12\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"252\" font-size=\"22\">Bước 2: Bài trước (ax + b =</text><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"280\" font-size=\"22\">0)</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" font-weight=\"700\" y=\"303\" font-size=\"18\">Step 2: Earlier (ax + b = 0)</text></g><text x=\"200\" text-anchor=\"middle\" fill=\"#065F46\" font-weight=\"700\" y=\"337\" font-size=\"24\">40x + 40 = 60x</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"369\" font-size=\"22\">Chuyển vế → dạng ax + b = 0</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#047857\" y=\"392\" font-size=\"18\">Transpose → form ax + b = 0</text></g></svg>",
              alt: { vi: 'Sau khi lập phương trình từ bài toán lời văn, bước 2 quay về kỹ năng giải phương trình bậc nhất.', en: 'Once the word problem yields an equation, step 2 uses the linear-equation skills from earlier.' }
            },
            explain: { vi: 'Bỏ ngoặc rồi chuyển hạng tử chứa x sang một vế: 20x − 40 = 0, nên x = 2.', en: 'Open brackets, move the x terms to one side: 20x − 40 = 0, so x = 2.' },
            options: [
              {
                text: { vi: '20x − 40 = 0', en: '20x − 40 = 0' },
                feedback: { vi: 'Đúng, dùng hai quy tắc chuyển vế và nhân hai vế với cùng một số ở bài Phương trình bậc nhất một ẩn.', en: 'Right, using the transpose rule and the multiply-both-sides rule from the linear-equation lesson.' },
                correct: true
              },
              {
                text: { vi: '100x − 40 = 0', en: '100x − 40 = 0' },
                feedback: { vi: 'Cộng gộp hai vế thì ra 100x, nhưng hạng tử 40 phải chuyển vế và đổi dấu.', en: 'Adding both sides gives 100x, but the 40 has to cross over with a sign change.' }
              },
              {
                text: { vi: '20x + 40 = 0', en: '20x + 40 = 0' },
                feedback: { vi: 'Dấu của 40 bị ngược; chuyển sang vế trái nó thành −40.', en: 'The sign of 40 is flipped the wrong way; moved left it becomes −40.' }
              }
            ]
          },
          {
            id: 'a-choose-short',
            type: 'mcq',
            kind: 'what-if',
            skills: ['reason', 'concept'],
            prompt: { vi: 'Hai xe cách nhau 120 km, đi ngược chiều, xe máy đi trước 20 phút. Chọn ẩn là số giờ hay số km thì lời giải gọn hơn?', en: 'Two vehicles 120 km apart travel towards each other, the bike starts 20 minutes earlier. Is the unknown better chosen in hours or in km?' },
            explain: { vi: 'Chọn x là số giờ kể từ lúc xe máy khởi hành: 40x + 60(x − 1/3) = 120, ra x = 1,4 giờ, đúng cái bài hỏi.', en: 'Take x as hours since the bike started: 40x + 60(x − 1/3) = 120, giving x = 1.4 hours, exactly what is asked.' },
            figure: {
              alt: { vi: 'Đoạn đường 120 km, hai vạch đi ngược chiều gặp nhau tại một điểm có dấu hỏi.', en: 'A 120 km road, two bars heading towards each other and meeting at a point marked with a question.' },
              svg: card(
                L(200, 30, 'Hai xe ngược chiều', 'Two vehicles, one road', 18) +
                '<path d="M40,102 H360" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
                '<path d="M40,88 V116 M360,88 V116" stroke="#94a3b8" stroke-width="3"/>' +
                F(200, 82, '120 km', 18) +
                pill(40, 126, 130, 26, '#dbeafe', '#2563eb') + F(105, 145, '40 km/h', 18) +
                pill(230, 126, 130, 26, '#ffedd5', '#ea580c') + F(295, 145, '60 km/h', 18) +
                '<path d="M200,124 V156" stroke="#16a34a" stroke-width="3" stroke-dasharray="6 5"/>' +
                L(200, 184, 'gặp nhau ở đâu, lúc nào?', 'where and when do they meet?', 18), 216)
            },
            options: [
              {
                text: { vi: 'Số giờ, vì bài hỏi thời gian', en: 'Hours, since the question asks for time' },
                feedback: { vi: 'Đúng. Ẩn trùng với câu hỏi nên giải ra là trả lời được ngay.', en: 'Right. The unknown is the question, so the answer comes straight out.' },
                correct: true
              },
              {
                text: { vi: 'Số km, vì quãng đường luôn dương', en: 'Kilometres, since a distance is always positive' },
                feedback: { vi: 'Điều kiện dương không làm lời giải ngắn hơn. Chọn km còn phải chia thêm để ra giờ.', en: 'Positivity does not shorten the work. Choosing km still needs a division to get hours.' }
              },
              {
                text: { vi: 'Số km, vì phương trình không có phân số', en: 'Kilometres, since the equation then has no fraction' },
                feedback: { vi: 'Có phân số thì nhân hai vế với 3 là hết. Bù lại phải tính thêm một bước để đổi ra giờ.', en: 'A fraction vanishes after multiplying both sides by 3. The cost is one extra step back to hours.' },
                gate: {
                  prompt: { vi: 'Chọn x là số km xe máy đi thì phương trình còn phân số không?', en: 'With x as the kilometres the bike covers, does the equation still have fractions?' },
                  options: [
                    { text: { vi: 'Còn, ví dụ x/40 là thời gian xe máy', en: 'Yes, for example x/40 is the bike time' }, correct: true },
                    { text: { vi: 'Không còn, chỉ có số nguyên', en: 'No, only whole numbers are left' } },
                    { text: { vi: 'Không còn, vì số km luôn là số nguyên', en: 'No, since kilometres are always whole' } }
                  ]
                }
              }
            ]
          },
          {
            id: 'a-check-root',
            type: 'mcq',
            kind: 'predict',
            skills: ['reason', 'concept'],
            prompt: { vi: 'Bài chia 500 triệu giải ra x = 620. Con kết luận gì?', en: 'A 500 million split problem solves to x = 620. What do you conclude?' },
            explain: { vi: 'Điều kiện là 0 ≤ x ≤ 500. Nghiệm 620 không thoả, nên kết luận không có cách chia.', en: 'The condition is 0 ≤ x ≤ 500. The root 620 breaks it, so no split works.' },
            options: [
              {
                text: { vi: 'Loại vì 620 vượt 500', en: 'Reject it, 620 passes 500' },
                feedback: { vi: 'Đúng. Bước trả lời là kiểm tra điều kiện, không phải cứ giải ra là nhận.', en: 'Right. The answer step tests the condition; a root is not accepted just because it came out.' },
                correct: true
              },
              {
                text: { vi: 'Nhận vì 620 là số dương và lớn hơn 0', en: 'Accept it, since 620 is positive' },
                feedback: { vi: 'Dương mới là chặn dưới. Chặn trên 500 mới quyết định.', en: 'Being positive only clears the lower bound. The upper bound of 500 decides.' },
                gate: {
                  prompt: { vi: 'Với x = 620, khoản còn lại 500 − x bằng bao nhiêu?', en: 'With x = 620, what is the other part 500 − x?' },
                  options: [
                    { text: { vi: '−120 triệu, vô lí nên loại', en: '−120 million, impossible, so reject' }, correct: true },
                    { text: { vi: '120 triệu, vẫn nhận', en: '120 million, so accept' } },
                    { text: { vi: '−120 triệu, vẫn nhận vì x dương', en: '−120 million, still accept since x is positive' } }
                  ]
                }
              },
              {
                text: { vi: 'Nhận, nhưng hạ nghiệm xuống đúng bằng 500', en: 'Accept it, but pull the root down to 500' },
                feedback: { vi: 'Không được sửa nghiệm cho khớp đề. Nghiệm sai thì loại.', en: 'You may not bend a root to fit the problem. A bad root is rejected.' }
              }
            ]
          },
          {
            id: 'a-shopping',
            type: 'mcq',
            kind: 'real-world',
            skills: ['apply', 'compute'],
            prompt: { vi: 'Minh mua vở giá 12 000 đồng/quyển và bút giá 6 000 đồng/chiếc, hết 132 000 đồng. Số bút nhiều hơn số vở 4 chiếc. Minh mua bao nhiêu quyển vở?', en: 'Minh buys notebooks at 12 000 dong each and pens at 6 000 dong each, paying 132 000 dong. He buys 4 more pens than notebooks. How many notebooks?' },
            explain: { vi: 'Gọi x là số vở, số bút là x + 4: 12 000x + 6 000(x + 4) = 132 000, nên 18 000x = 108 000 và x = 6. Kiểm tra: 6 · 12 000 + 10 · 6 000 = 132 000.', en: 'Let x be the notebooks, so pens are x + 4: 12 000x + 6 000(x + 4) = 132 000, so 18 000x = 108 000 and x = 6. Check: 6 · 12 000 + 10 · 6 000 = 132 000.' },
            options: [
              { text: { vi: '6 quyển', en: '6 notebooks' }, feedback: { vi: 'Đúng. 6 quyển vở và 10 chiếc bút: 72 000 + 60 000 = 132 000 đồng.', en: 'Right. 6 notebooks and 10 pens: 72 000 + 60 000 = 132 000 dong.' }, correct: true },
              { text: { vi: '7 quyển', en: '7 notebooks' }, feedback: { vi: 'Thử lại: 7 vở và 11 bút là 84 000 + 66 000 = 150 000 đồng, nhiều hơn số tiền đã trả.', en: 'Check: 7 notebooks and 11 pens cost 84 000 + 66 000 = 150 000 dong, more than he paid.' } },
              { text: { vi: '10 quyển', en: '10 notebooks' }, feedback: { vi: '10 là số bút, không phải số vở. Đọc lại con đã gọi ẩn x là gì.', en: '10 is the number of pens, not notebooks. Check what you called x.' } },
              { text: { vi: '8 quyển', en: '8 notebooks' }, feedback: { vi: '8 là 132 000 : 18 000 làm tròn, quên 4 chiếc bút thêm (24 000 đồng).', en: '8 comes from 132 000 : 18 000 rounded, forgetting the 4 extra pens (24 000 dong).' } }
            ]
          },
          {
            id: 'a-salary',
            type: 'mcq',
            kind: 'compute',
            skills: ['compute', 'apply'],
            prompt: { vi: 'Chị Lan được thưởng Tết bằng 2,5 tháng lương. Tổng thu nhập một năm là 290 triệu. Lương mỗi tháng bao nhiêu?', en: 'Lan gets a Tet bonus of 2.5 monthly salaries. Her whole year income is 290 million. What is one monthly salary?' },
            explain: { vi: 'Gọi x là lương tháng: 12x + 2,5x = 290, tức 14,5x = 290, nên x = 20 triệu.', en: 'Let x be the monthly pay: 12x + 2.5x = 290, so 14.5x = 290 and x = 20 million.' },
            options: [
              { text: { vi: '20 triệu', en: '20 million' }, feedback: { vi: 'Đúng. Kiểm tra: 12 · 20 + 2,5 · 20 = 240 + 50 = 290.', en: 'Right. Check: 12 · 20 + 2.5 · 20 = 240 + 50 = 290.' }, correct: true },
              { text: { vi: '24,2 triệu', en: '24.2 million' }, feedback: { vi: '24,2 là 290 : 12, tức là bỏ hẳn khoản thưởng Tết.', en: '24.2 comes from 290 : 12, which drops the bonus entirely.' },
                gate: {
                  prompt: { vi: '290 triệu ứng với bao nhiêu tháng lương?', en: '290 million is how many months of pay?' },
                  options: [
                    { text: { vi: '14,5 tháng (12 + 2,5)', en: '14.5 months (12 + 2.5)' }, correct: true },
                    { text: { vi: '12 tháng', en: '12 months' } },
                    { text: { vi: '2,5 tháng', en: '2.5 months' } }
                  ]
                }
              },
              { text: { vi: '23,2 triệu', en: '23.2 million' }, feedback: { vi: '23,2 là 290 : 12,5, tức tính thưởng chỉ 0,5 tháng.', en: '23.2 comes from 290 : 12.5, counting the bonus as only 0.5 months.' } }
            ]
          }
        ]
      },

      /* ============================ 7. REVIEW ============================ */
      review: {
        cards: [
          { id: 'wp-steps', front: { vi: 'Ba bước của bài toán lập phương trình là gì?', en: 'What are the three steps of an equation problem?' }, back: { vi: 'Lập phương trình: chọn ẩn, đặt điều kiện, biểu diễn đại lượng, viết phương trình. Rồi giải. Rồi trả lời kèm kiểm tra điều kiện.', en: 'Set up: choose the unknown, bound it, express the quantities, write the equation. Then solve. Then answer after checking the condition.' } },
          { id: 'wp-condition', front: { vi: 'Điều kiện của ẩn đến từ đâu?', en: 'Where does the condition on the unknown come from?' }, back: { vi: 'Từ chính đề bài: mỗi phần của tổng phải không âm, thời gian và tuổi phải dương.', en: 'From the problem itself: every part of a total stays non-negative, time and age stay positive.' } },
          { id: 'wp-table', front: { vi: 'Bảng đại lượng giúp gì?', en: 'What does the quantity table help with?' }, back: { vi: 'Viết từng ô theo ẩn một cách có trật tự, để phương trình hiện ra từ hàng cuối.', en: 'It writes each cell in terms of the unknown in order, so the equation appears on the last line.' } },
          { id: 'wp-minutes', front: { vi: '20 phút đổi ra giờ thế nào?', en: 'How do you turn 20 minutes into hours?' }, back: { vi: 'Lấy 20 chia 60, được 1/3 giờ, vì vận tốc đang tính theo km mỗi giờ.', en: 'Divide 20 by 60 to get 1/3 hour, because the speed is in km per hour.' } },
          { id: 'wp-direction', front: { vi: 'Xe khởi hành trước thì ghi x + 1 hay x − 1?', en: 'For the vehicle that left earlier, write x + 1 or x − 1?' }, back: { vi: 'x + 1, vì nó chạy lâu hơn xe khởi hành sau.', en: 'x + 1, since it runs longer than the one that started later.' } },
          { id: 'wp-reject', front: { vi: 'Nghiệm không thoả điều kiện thì làm gì?', en: 'What if a root breaks the condition?' }, back: { vi: 'Loại nó. Nếu mọi nghiệm đều bị loại thì kết luận bài không có cách thoả mãn.', en: 'Reject it. If every root is rejected, say that no solution fits.' } },
          { id: 'wp-answer', front: { vi: 'Tìm ra x rồi đã trả lời xong chưa?', en: 'Is finding x the same as finishing the answer?' }, back: { vi: 'Chưa. Phải đổi x về câu hỏi: cộng mốc giờ xuất phát, nêu đơn vị, rồi kết luận.', en: 'Not yet. Convert x back into the question: add the start time, give the unit, then conclude.' } }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
