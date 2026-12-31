/* [Qoder] Đợt 11 · Toán 8, "Giải bài toán bằng cách lập phương trình" (Chương trình GDPT 2018 lớp 8).
 * Mọi câu hỏi, biến thể, hình vẽ, lời giải và phản hồi đều tự biên soạn theo chuẩn chương trình lớp 8.
 * Mở bài và bảng chuyển động của thí nghiệm dùng 40 và 60 km/h; "Vì sao", "Tóm tắt" và bảng tiền lãi của thí nghiệm
 * dùng 15 và 25 km/h, giả sử chia 300 triệu lãi 7% và 4%. Không câu hỏi nào dùng lại phương trình hay đáp số của các phần đó.
 */
(function (root) {
  'use strict';
  var card = root.KL.svg.card, arrow = root.KL.svg.arrow;

  /* ---------- helpers: F = neutral formula (no .vi/.en), L = Rule 91 bilingual (.vi >= 21, .en >= 18) ---------- */
  function r1(v) { return Math.round(v * 10) / 10; }
  function F(x, y, s, size, fill, anchor) {
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 19) +
      '" font-weight="800" fill="' + (fill || '#1e293b') + '">' + s + '</text>';
  }
  function L(x, y, vi, en, size, anchor, fill) {
    var vs = Math.max(21, size || 21), es = 18, dy = Math.ceil(vs * 1.15) + 1;
    var anc = anchor || 'middle', col = fill || '#1e293b';
    return '<g class="bi-svg"><text class="vi" x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + anc + '" font-size="' + vs + '" font-weight="800" fill="' + col + '">' + vi + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + dy) + '" text-anchor="' + anc + '" font-size="' + es + '" font-weight="700" fill="' + col + '">' + en + '</text></g>';
  }
  function pill(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>'; }

  /* real object mini-silhouettes */
  function bikeIcon(x, y, col) {
    return '<circle cx="' + (x - 10) + '" cy="' + (y + 8) + '" r="6" fill="none" stroke="' + col + '" stroke-width="2.5"/>' +
      '<circle cx="' + (x + 10) + '" cy="' + (y + 8) + '" r="6" fill="none" stroke="' + col + '" stroke-width="2.5"/>' +
      '<path d="M' + (x - 10) + ',' + (y + 8) + ' L' + (x - 1) + ',' + (y - 3) + ' L' + (x + 10) + ',' + (y + 8) + ' M' + (x - 1) + ',' + (y - 3) + ' L' + (x + 6) + ',' + (y - 5) + '" fill="none" stroke="' + col + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /* e-bike: the same frame with a battery and a flash */
  function ebikeIcon(x, y, col) {
    return bikeIcon(x, y, col) + '<rect x="' + (x - 6) + '" y="' + (y + 1) + '" width="11" height="6" rx="1.5" fill="' + col + '"/>' +
      '<path d="M' + (x - 9) + ',' + (y - 17) + ' L' + (x - 14) + ',' + (y - 9) + ' L' + (x - 10) + ',' + (y - 9) + ' L' + (x - 13) + ',' + (y - 2) + ' L' + (x - 5) + ',' + (y - 11) + ' L' + (x - 9) + ',' + (y - 11) + ' Z" fill="#f59e0b"/>';
  }
  /* motorbike: thick wheels, engine, tank, long seat, handlebar */
  function motoIcon(x, y, col) {
    return '<circle cx="' + (x - 14) + '" cy="' + (y + 7) + '" r="6.5" fill="#f8fafc" stroke="#1e293b" stroke-width="4"/>' +
      '<circle cx="' + (x + 14) + '" cy="' + (y + 7) + '" r="6.5" fill="#f8fafc" stroke="#1e293b" stroke-width="4"/>' +
      '<path d="M' + (x + 14) + ',' + (y + 7) + ' L' + (x + 7) + ',' + (y - 12) + ' L' + (x + 1) + ',' + (y - 13) + '" fill="none" stroke="' + col + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M' + (x - 18) + ',' + (y - 5) + ' L' + (x - 2) + ',' + (y - 5) + ' L' + (x + 2) + ',' + (y - 8) + ' L' + (x + 9) + ',' + (y - 6) + ' L' + (x + 5) + ',' + (y + 7) + ' L' + (x - 9) + ',' + (y + 7) + ' Z" fill="' + col + '"/>' +
      '<rect x="' + (x - 18) + '" y="' + (y - 9) + '" width="17" height="4.5" rx="2" fill="#1e293b"/>';
  }
  function walkerIcon(x, y, col) {
    return '<circle cx="' + x + '" cy="' + (y - 18) + '" r="6" fill="' + col + '"/>' +
      '<path d="M' + x + ',' + (y - 11) + ' L' + x + ',' + (y + 3) + ' M' + (x - 9) + ',' + (y + 1) + ' L' + x + ',' + (y - 8) + ' L' + (x + 9) + ',' + (y - 1) + ' M' + (x - 9) + ',' + (y + 18) + ' L' + x + ',' + (y + 3) + ' L' + (x + 9) + ',' + (y + 18) + '" fill="none" stroke="' + col + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function carIcon(x, y, col, fill) {
    return '<rect x="' + (x - 16) + '" y="' + (y - 2) + '" width="32" height="12" rx="3" fill="' + col + '"/>' +
      '<rect x="' + (x - 9) + '" y="' + (y - 10) + '" width="18" height="9" rx="2.5" fill="' + fill + '" stroke="' + col + '" stroke-width="2"/>' +
      '<circle cx="' + (x - 9) + '" cy="' + (y + 11) + '" r="3.5" fill="#1e293b"/><circle cx="' + (x + 9) + '" cy="' + (y + 11) + '" r="3.5" fill="#1e293b"/>';
  }
  function passbookIcon(x, y, col, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="32" height="24" rx="4" fill="' + fill + '" stroke="' + col + '" stroke-width="2"/>' +
      '<line x1="' + (x + 6) + '" y1="' + (y + 9) + '" x2="' + (x + 26) + '" y2="' + (y + 9) + '" stroke="' + col + '" stroke-width="2"/>' +
      '<line x1="' + (x + 6) + '" y1="' + (y + 16) + '" x2="' + (x + 20) + '" y2="' + (y + 16) + '" stroke="' + col + '" stroke-width="2"/>';
  }

  /** Rule 91 SVG table: bilingual cells use .vi >= 21 / .en >= 18 with dy >= 25; neutral cells use plain <text >= 18>. */
  function drawTable(x, y, widths, rh, rows) {
    var out = '';
    rows.forEach(function (row, ri) {
      var cx = x;
      row.forEach(function (c, ci) {
        var w = widths[ci];
        var isBi = typeof c === 'object' && c.en && c.en !== c.vi;
        out += '<rect x="' + cx + '" y="' + (y + ri * rh) + '" width="' + w + '" height="' + rh + '"' +
          ' fill="' + (ri === 0 ? '#e2e8f0' : '#ffffff') + '" stroke="#94a3b8" stroke-width="1.5"/>';
        if (isBi) {
          out += L(cx + w / 2, y + ri * rh + 24, c.vi, c.en, 21, 'middle', '#1e293b');
        } else {
          out += F(cx + w / 2, y + ri * rh + Math.round(rh / 2) + 7, typeof c === 'object' ? c.vi : String(c), 18, '#1e293b');
        }
        cx += w;
      });
    });
    return out;
  }
  /* both vehicles leave the same place and stand at the same spot: the two arrows are equally long */
  function sameSpot() {
    return F(166, 32, '15(x + 1)', 20, '#1d4ed8') + arrow(44, 48, 284, 48, '#2563eb', 4) + bikeIcon(310, 42, '#2563eb') +
      '<path d="M36,76 H364" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>' +
      arrow(44, 104, 284, 104, '#ea580c', 4) + ebikeIcon(310, 102, '#ea580c') + F(166, 134, '25x', 20, '#c2410c') +
      '<path d="M44,40 V112" stroke="#64748b" stroke-width="3"/><path d="M340,20 V132" stroke="#16a34a" stroke-width="3" stroke-dasharray="7 5"/>';
  }

  /* Fresh why/summary example: bicycle 15 km/h (leaves 7:00) vs e-bike 25 km/h (leaves 8:00), x = 1,5 h -> meet 9:30 */
  function tableQ(x, y) {
    return drawTable(x, y, [94, 92, 72, 122], 60, [
      [{ vi: 'Xe', en: 'Veh.' }, 'v (km/h)', 't (h)', 'q (km)'],
      [{ vi: 'Xe đạp', en: 'Bike' }, '15', 'x + 1', '15(x + 1)'],
      [{ vi: 'Xe điện', en: 'E-bike' }, '25', 'x', '25x']
    ]);
  }
  /* Fresh why/summary example: suppose 300 million split into 7% and 4%, total 18 million -> x = 200 */
  function tableI(x, y) {
    return drawTable(x - 2, y, [74, 62, 82, 166], 60, [
      [{ vi: 'Sổ', en: 'Book' }, { vi: 'Lãi', en: 'Rate' }, { vi: 'Vốn', en: 'Cap.' }, { vi: 'Tiền lãi', en: 'Int.' }],
      [{ vi: 'Sổ 7%', en: '7%' }, { vi: '0,07', en: '0.07' }, 'x', { vi: '0,07x', en: '0.07x' }],
      [{ vi: 'Sổ 4%', en: '4%' }, { vi: '0,04', en: '0.04' }, '300 − x', { vi: '0,04(300 − x)', en: '0.04(300 − x)' }]
    ]);
  }

  /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 4 "Linear Equations and Linear Systems", CC BY 4.0; words and pictures our own) */
  /* practice what-if: the car now drives 75 km/h. NOT to scale on purpose: start x = 44, bike x = 154, meeting point x = 330,
   * so the gaps (110 px, 176 px; ratio 1.6) match none of the options (1/2 h, 2/3 h, 1/3 h). */
  var picCar75 = (function () {
    var s = '<line x1="24" y1="154" x2="376" y2="154" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>';
    /* the car at x = 44 */
    s += '<g class="car" data-x="44"><rect x="26" y="132" width="36" height="16" rx="4" fill="#1d4ed8"/><rect x="34" y="122" width="20" height="12" rx="3" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>' +
      '<circle cx="34" cy="150" r="4.5" fill="#1e293b"/><circle cx="54" cy="150" r="4.5" fill="#1e293b"/></g>';
    /* the bike at x = 154 */
    s += '<g class="bike" data-x="154">' + motoIcon(154, 141, '#dc2626') + '</g>';
    /* dashed paths to the meeting point at x = 330 */
    s += '<path d="M70,172 L292,172" stroke="#1d4ed8" stroke-width="3" stroke-dasharray="8 6"/><path d="M282,166 L292,172 L282,178" fill="none" stroke="#1d4ed8" stroke-width="3"/>' +
      '<path d="M176,134 L292,134" stroke="#dc2626" stroke-width="3" stroke-dasharray="8 6"/><path d="M282,128 L292,134 L282,140" fill="none" stroke="#dc2626" stroke-width="3"/>';
    s += '<circle class="meet" data-x="330" cx="330" cy="154" r="34" fill="#fff7ed" stroke="#c2410c" stroke-width="3"/>' + F(330, 161, 'x = ?', 20, '#c2410c');
    s += L(24, 212, 'Ô tô: 75 km/h', 'Car: 75 km/h', 21, 'start', '#1d4ed8') +
      L(154, 86, 'Xe máy: 25 km/h', 'Motorbike: 25 km/h', 21, 'middle', '#dc2626') +
      L(386, 26, 'hình không theo tỉ lệ', 'not to scale', 21, 'end', '#64748b');
    return card(s, 254);
  })();

  root.KL.registerLesson({
    id: 'm8-word-problems',
    version: 6,
    minutes: 25,
    summary: {
      vi: 'Ba bước: chọn ẩn và đặt điều kiện, điền bảng để viết phương trình, giải rồi đối chiếu nghiệm. Con làm bài chuyển động và bài chia tiền lãi.',
      en: 'Three steps: pick the unknown and bound it, fill the table to get an equation, then solve and check the root.'
    },
    terms: [
      { vi: 'ẩn số', en: 'unknown', note: { vi: 'Chữ x con chọn để đại diện cho cái bài toán chưa biết.', en: 'The letter x that stands for what the problem does not know yet.' } },
      { vi: 'điều kiện của ẩn', en: 'condition on the unknown', note: { vi: 'Giới hạn x phải thoả mãn, ví dụ x > 0 hoặc 0 ≤ x ≤ 300.', en: 'The limits x has to respect, for example x > 0 or 0 ≤ x ≤ 300.' } },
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
          alt: { vi: 'Đường thời gian có hình xe máy chạy 40 km/h từ 6 giờ và ô tô chạy 60 km/h từ 7 giờ, cả hai dừng ở vạch đứt có dấu hỏi.', en: 'A timeline with a 40 km/h motorbike starting at 6:00 and a 60 km/h car at 7:00, both ending at a dashed line with a question mark.' },
          svg: card(
            L(200, 26, 'Cùng một tuyến đường', 'One and the same road', 21) +
            motoIcon(48, 90, '#2563eb') +
            pill(100, 78, 270, 26, '#dbeafe', '#2563eb') + F(235, 97, '40 km/h', 18, '#1d4ed8') +
            carIcon(142, 134, '#ea580c', '#fed7aa') +
            pill(190, 124, 180, 26, '#ffedd5', '#ea580c') + F(280, 143, '60 km/h', 18, '#c2410c') +
            '<path d="M100,174 H378" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>' +
            '<path d="M100,167 V181 M190,167 V181 M280,167 V181" stroke="#94a3b8" stroke-width="3"/>' +
            F(100, 204, '6:00', 18) + F(190, 204, '7:00', 18) + F(280, 204, '8:00', 18) +
            '<path d="M370,66 V174" stroke="#16a34a" stroke-width="3" stroke-dasharray="7 5"/>' +
            F(370, 58, '?', 24, '#16a34a'), 224)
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
          vi: 'Con đổi giờ xuất phát và vận tốc hai xe, thả biểu thức quãng đường vào bảng, rồi bấm sang bảng tiền lãi giả sử để tìm số tiền.',
          en: 'Change the start hour and the speeds, drop the distance expressions into the table, then switch to the assumed interest table and find the amount.'
        },
        widget: 'm8-word-problems/table-lab',
        tasks: [
          { id: 'delay', auto: true, text: { vi: 'Đổi ô tô sang đi sau 2 giờ, xem cột thời gian đổi theo.', en: 'Set the car to start 2 hours later and watch the time column.' } },
          { id: 'fill', auto: true, text: { vi: 'Thả đúng hai biểu thức vào cột quãng đường.', en: 'Drop the two correct expressions into the distance column.' } },
          { id: 'interest', auto: true, text: { vi: 'Ở bảng tiền lãi, tìm số tiền cho đúng 18 triệu.', en: 'In the interest table, find the amount that gives 18 million.' } }
        ]
      },

      /* ============================ 3. WHY ============================ */
      why: {
        blocks: [
          {
            type: 'chain',
            title: { vi: 'Ba bước lập phương trình', en: 'The three setup steps' },
            items: [
              {
                text: { vi: 'Bước 1: 7 giờ xe đạp đi, 15 km/h; 8 giờ xe điện đi, 25 km/h, chạy x giờ (x > 0).', en: 'Step 1: a bike leaves at 7:00 at 15 km/h; an e-bike leaves at 8:00 at 25 km/h, rides x hours (x > 0).' },
                alt: { vi: 'Xe đạp đi lúc 7 giờ, 15 km/h; xe điện đi lúc 8 giờ, 25 km/h; mũi tên xuống hộp điều kiện x > 0.', en: 'A bike leaves at 7:00 at 15 km/h, an e-bike at 8:00 at 25 km/h; an arrow leads down to the condition x > 0.' },
                svg: card(
                  bikeIcon(62, 32, '#2563eb') + pill(100, 18, 260, 32, '#dbeafe', '#2563eb') + F(170, 41, '7:00', 20, '#1d4ed8') + F(278, 41, '15 km/h', 20, '#1d4ed8') +
                  ebikeIcon(62, 76, '#ea580c') + pill(100, 62, 260, 32, '#ffedd5', '#ea580c') + F(170, 85, '8:00', 20, '#c2410c') + F(278, 85, '25 km/h', 20, '#c2410c') +
                  L(200, 124, 'x: số giờ xe điện chạy', 'x: hours the e-bike rides', 21) +
                  arrow(200, 160, 200, 182, '#64748b', 3) +
                  box(120, 188, 160, 44, '#fee2e2', '#dc2626') + F(200, 217, 'x > 0', 22, '#dc2626'), 244)
              },
              {
                text: { vi: 'Biểu diễn mỗi đại lượng theo ẩn x trong bảng q – v – t rồi viết phương trình.', en: 'Write every quantity in terms of x in the q – v – t table, then build the equation.' },
                alt: { vi: 'Bảng ba cột v, t, q với hàng xe đạp 15, x + 1, 15(x + 1) và hàng xe điện 25, x, 25x.', en: 'Table with columns v, t, q: bicycle row 15, x + 1, 15(x + 1) and e-bike row 25, x, 25x.' },
                svg: card(
                  L(200, 26, 'Bảng đại lượng theo x', 'Quantity table in x', 21) +
                  tableQ(10, 66), 258)
              },
              {
                text: { vi: 'Bước 2: giải phương trình 15(x + 1) = 25x, được x = 1,5.', en: 'Step 2: solve 15(x + 1) = 25x to get x = 1.5.' },
                alt: { vi: 'Hai thanh dài bằng nhau: 15x và 15; 15x và 10x. Bỏ phần 15x chung thì 10x = 15, nên x = 1,5.', en: 'Two bars of equal length: 15x and 15; 15x and 10x. Take away the shared 15x and 10x = 15, so x = 1.5.' },
                svg: card(
                  /* to scale at x = 1.5: 8 px per km, so 15x = 180, 15 = 120, 10x = 120 */
                  F(200, 34, '15(x + 1) = 25x', 22) +
                  '<rect class="part" data-km="22.5" x="50" y="50" width="180" height="34" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><rect class="part" data-km="15" x="230" y="50" width="120" height="34" fill="#93c5fd" stroke="#2563eb" stroke-width="2"/>' +
                  F(140, 74, '15x', 20, '#1d4ed8') + F(290, 74, '15', 20, '#1e3a8a') +
                  '<rect class="part" data-km="22.5" x="50" y="94" width="180" height="34" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/><rect class="part" data-km="15" x="230" y="94" width="120" height="34" fill="#fdba74" stroke="#ea580c" stroke-width="2"/>' +
                  F(140, 118, '15x', 20, '#c2410c') + F(290, 118, '10x', 20, '#7c2d12') +
                  arrow(290, 134, 290, 154, '#64748b', 3) + F(290, 178, '10x = 15', 20) +
                  L(110, 178, 'x = 1,5', 'x = 1.5', 24, 'middle', '#15803d'), 220)
              },
              {
                text: { vi: 'Bước 3: kiểm tra x = 1,5 thoả x > 0 rồi trả lời: gặp lúc 9 giờ 30 phút.', en: 'Step 3: check x = 1.5 fits x > 0, then answer: they meet at 9:30.' },
                alt: { vi: 'Trục giờ từ 7:00 đến 10:00. Thanh xe đạp bắt đầu lúc 7:00, thanh xe điện lúc 8:00, cả hai dừng ở vạch 9:30.', en: 'A time line from 7:00 to 10:00. The bike bar starts at 7:00, the e-bike bar at 8:00, and both stop at 9:30.' },
                svg: card(
                  /* to scale: 90 px per hour from 7:00 at x = 70 */
                  F(295, 28, '9:30', 21, '#15803d') +
                  '<path d="M295,36 V126" stroke="#16a34a" stroke-width="3" stroke-dasharray="7 5"/>' +
                  bikeIcon(38, 54, '#2563eb') + '<rect class="ride" data-h="2.5" x="70" y="46" width="225" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' + F(182, 66, 'x + 1', 19, '#1d4ed8') +
                  ebikeIcon(128, 96, '#ea580c') + '<rect class="ride" data-h="1.5" x="160" y="86" width="135" height="28" rx="6" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>' + F(227, 106, 'x', 19, '#c2410c') +
                  '<path d="M70,132 H352" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/><path d="M70,126 V138 M160,126 V138 M250,126 V138 M340,126 V138" stroke="#94a3b8" stroke-width="3"/>' +
                  F(70, 160, '7:00', 18) + F(160, 160, '8:00', 18) + F(250, 160, '9:00', 18) + F(340, 160, '10:00', 18) +
                  L(200, 194, '1,5 > 0: nhận nghiệm', '1.5 > 0: keep the root', 21), 234)
              }
            ]
          },

          {
            type: 'chain',
            title: { vi: 'Cụm 1 · Chọn ẩn và đặt điều kiện', en: 'Skill 1 · Choose the unknown and bound it' },
            items: [
              {
                text: { vi: 'Chọn ẩn đúng bằng cái bài hỏi thì lời giải ngắn nhất.', en: 'Choosing the unknown the question asks about keeps the work short.' },
                alt: { vi: 'Thẻ x = số giờ có mũi tên xuống “trả lời ngay”; thẻ x = số km có mũi tên xuống “còn đổi lại”.', en: 'Card x = hours points down to “answer now”; card x = km points down to “extra step”.' },
                svg: card(
                  L(200, 26, 'Hỏi gì chọn cái đó làm ẩn', 'Pick what is asked as x', 21) +
                  box(24, 68, 168, 64, '#dbeafe', '#2563eb') + L(108, 94, 'x = số giờ', 'x = hours', 21) +
                  box(208, 68, 168, 64, '#f1f5f9', '#94a3b8') + L(292, 94, 'x = số km', 'x = km', 21) +
                  arrow(108, 138, 108, 166, '#16a34a', 3) + arrow(292, 138, 292, 166, '#94a3b8', 3) +
                  L(108, 192, 'trả lời ngay', 'answer now', 21) +
                  L(292, 192, 'còn đổi lại', 'extra step', 21), 234)
              },
              {
                text: { vi: 'Giả sử chia 300 triệu vào hai sổ: điều kiện phải chặn cả hai phần, 0 ≤ x ≤ 300.', en: 'Suppose 300 million is split into two books: the condition bounds both parts, 0 ≤ x ≤ 300.' },
                alt: { vi: 'Hai cuốn sổ, dưới là dải từ 0 đến 300 có vạch ngăn hai phần x và 300 − x, không theo tỉ lệ; dòng cuối ghi 0 ≤ x ≤ 300.', en: 'Two passbooks above a band from 0 to 300 with a line between the parts x and 300 − x, not to scale; the last line reads 0 ≤ x ≤ 300.' },
                svg: card(
                  L(200, 26, 'Hai phần đều không âm', 'Neither part is negative', 21) +
                  passbookIcon(84, 62, '#2563eb', '#dbeafe') + passbookIcon(244, 62, '#ea580c', '#ffedd5') +
                  F(100, 108, 'x', 20, '#1d4ed8') + F(260, 108, '300 − x', 20, '#c2410c') +
                  '<rect x="40" y="118" width="120" height="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><rect x="160" y="118" width="200" height="24" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>' +
                  F(40, 166, '0', 18) + F(360, 166, '300', 18) +
                  F(200, 184, '0 ≤ x ≤ 300', 22, '#b91c1c') +
                  L(200, 216, 'hình không theo tỉ lệ', 'not to scale', 21, 'middle', '#64748b'), 256)
              }
            ]
          },

          {
            type: 'chain',
            title: { vi: 'Cụm 2 · Bảng đại lượng', en: 'Skill 2 · The quantity table' },
            items: [
              {
                text: { vi: 'Bảng q – v – t: mỗi hàng một xe, mỗi cột một đại lượng.', en: 'The q – v – t table: one row per vehicle, one column per quantity.' },
                alt: { vi: 'Bảng ba cột v, t, q; hàng xe đạp 15, x + 1, 15(x + 1); hàng xe điện 25, x, 25x.', en: 'Columns v, t, q; bicycle row 15, x + 1, 15(x + 1); e-bike row 25, x, 25x.' },
                svg: card(
                  L(200, 26, 'q = v · t viết theo ẩn', 'q = v · t written in x', 21) +
                  tableQ(10, 66), 258)
              },
              {
                text: { vi: 'Bảng lãi (giả sử 7% và 4% trên 300 triệu): vốn nhân lãi suất ra tiền lãi từng sổ.', en: 'Interest table (suppose 7% and 4% on 300M): capital times rate gives each account interest.' },
                alt: { vi: 'Bảng lãi hai hàng: sổ 7% vốn x lãi 0,07x; sổ 4% vốn 300 − x lãi 0,04(300 − x).', en: 'Two rows: 7% book capital x interest 0.07x; 4% book capital 300 − x interest 0.04(300 − x).' },
                svg: card(
                  L(200, 26, 'Tiền lãi = vốn × lãi suất', 'Interest = capital × rate', 21) +
                  tableI(10, 66), 258)
              }
            ]
          },

          {
            type: 'chain',
            title: { vi: 'Cụm 3 · Lập phương trình', en: 'Skill 3 · Writing the equation' },
            items: [
              {
                text: { vi: 'Đuổi kịp thì hai quãng đường bằng nhau.', en: 'Catching up means the two distances are equal.' },
                alt: { vi: 'Xe đạp và xe điện đứng cùng một chỗ trên đường; hai mũi tên dài bằng nhau ghi 15(x + 1) và 25x; dưới là 15(x + 1) = 25x.', en: 'The bike and the e-bike stand at the same spot; two equally long arrows read 15(x + 1) and 25x, with 15(x + 1) = 25x below.' },
                svg: card(
                  sameSpot() +
                  L(200, 164, 'cùng một chỗ trên đường', 'same spot on the road', 21) +
                  arrow(200, 198, 200, 218, '#64748b', 3) +
                  F(200, 244, '15(x + 1) = 25x', 22, '#15803d'), 260)
              },
              {
                text: { vi: 'Giả sử tổng lãi một năm là 18 triệu thì cộng tiền lãi hai sổ lại.', en: 'Suppose total yearly interest is 18 million: add the two accounts.' },
                alt: { vi: 'Hai cuốn sổ, một ghi 0,07x, một ghi 0,04(300 − x), ở giữa là dấu cộng; mũi tên xuống tổng bằng 18.', en: 'Two passbooks, one reading 0.07x and one 0.04(300 − x), with a plus sign between them; an arrow leads down to the total 18.' },
                svg: card(
                  passbookIcon(70, 14, '#2563eb', '#dbeafe') + passbookIcon(270, 14, '#ea580c', '#ffedd5') +
                  L(86, 64, '0,07x', '0.07x', 21, 'middle', '#1d4ed8') + F(166, 66, '+', 24, '#dc2626') + L(286, 64, '0,04(300 − x)', '0.04(300 − x)', 21, 'middle', '#c2410c') +
                  L(200, 124, 'cộng lại được 18 triệu', 'together they make 18 million', 21) +
                  arrow(200, 158, 200, 178, '#64748b', 3) +
                  L(200, 206, '0,07x + 0,04(300 − x) = 18', '0.07x + 0.04(300 − x) = 18', 21, 'middle', '#15803d'), 246)
              }
            ]
          },

          {
            type: 'chain',
            title: { vi: 'Cụm 4 · Nghiệm phải hợp điều kiện', en: 'Skill 4 · The root must fit the condition' },
            items: [
              {
                text: { vi: 'Với tổng 300 triệu, nghiệm 380 vượt 300 nên bị loại.', en: 'For a 300 million total, the root 380 passes 300 and is rejected.' },
                alt: { vi: 'Dải xanh từ 0 đến 300, điểm đỏ 380 nằm ngoài dải bên phải.', en: 'A green band from 0 to 300 with a red point 380 outside on the right.' },
                svg: card(
                  L(200, 26, 'Vẽ điều kiện lên trục số', 'Draw condition on a line', 21) +
                  '<rect x="30" y="92" width="260" height="20" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
                  '<path d="M30,116 V134 M290,116 V134" stroke="#94a3b8" stroke-width="3"/>' +
                  F(30, 156, '0', 18) + F(290, 156, '300', 18) +
                  '<path d="M290,102 H384" stroke="#94a3b8" stroke-width="3"/><path d="M359.3,116 V134" stroke="#94a3b8" stroke-width="3"/><circle cx="359.3" cy="102" r="9" fill="#dc2626"/>' + F(359.3, 156, '380', 18, '#dc2626') +
                  L(200, 196, 'ngoài khoảng nên loại', 'outside range, reject', 21), 238)
              },
              {
                text: { vi: 'Loại hết nghiệm thì kết luận bài không có cách thoả mãn.', en: 'If every root is rejected, conclude that no solution fits.' },
                alt: { vi: 'Trục số: dải xanh là phần x > 0, chấm đỏ −4 nằm bên trái số 0; kết luận không có năm nào thoả mãn.', en: 'A number line: the green band is x > 0, a red dot at −4 lies left of 0; conclusion: no year works.' },
                svg: card(
                  L(200, 26, 'x là số năm, x > 0', 'x is years, x > 0', 21) +
                  /* 35 px per unit, 0 at x = 200 */
                  '<rect x="200" y="74" width="176" height="20" fill="#dcfce7"/><path d="M24,84 H384" stroke="#94a3b8" stroke-width="3"/><path d="M60,76 V92 M200,76 V92 M340,76 V92" stroke="#64748b" stroke-width="3"/>' +
                  '<circle cx="60" cy="84" r="9" fill="#dc2626"/>' + F(60, 118, '−4', 20, '#dc2626') + F(200, 118, '0', 18) + F(340, 118, '4', 18) +
                  arrow(200, 130, 200, 150, '#64748b', 3) +
                  L(200, 178, 'không có năm thoả mãn', 'no year works', 21), 218)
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
              vi: '**15 phút không phải là 15 giờ.** Vận tốc tính theo km mỗi giờ, nên phải đổi 15 phút = 1/4 giờ trước khi viết biểu thức.',
              en: '**15 minutes is not 15 hours.** The speed is in km per hour, so convert 15 minutes into 1/4 hour before writing any expression.'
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
              prompt: { vi: 'Nhiều bạn cứ gọi ẩn là ghi ngay x > 0. Với ẩn nào dưới đây, điều kiện x > 0 là sai?', en: 'Many pupils write x > 0 for every unknown. For which unknown below is x > 0 wrong?' },
              explain: { vi: 'Điều kiện lấy từ ý nghĩa của ẩn: thời gian, chiều dài thì dương, còn nhiệt độ có thể âm.', en: 'The condition comes from what x means: times and lengths are positive, but a temperature can be negative.' },
              figure: {
                alt: { vi: 'Ba hình: nhiệt kế có vạch 0 ở giữa, đồng hồ và mảnh vườn.', en: 'Three pictures: a thermometer with 0 in the middle, a clock and a garden.' },
                svg: card(
                  '<path d="M74,26 V104" stroke="#cbd5e1" stroke-width="16" stroke-linecap="round"/><path d="M74,26 V104" stroke="#ffffff" stroke-width="11" stroke-linecap="round"/><path d="M74,84 V110" stroke="#dc2626" stroke-width="6"/><circle cx="74" cy="116" r="12" fill="#dc2626"/>' +
                  '<path d="M86,36 H94 M86,50 H94 M86,64 H100 M86,78 H94 M86,92 H94" stroke="#64748b" stroke-width="2.5"/>' + F(112, 71, '0', 19) +
                  '<circle cx="200" cy="76" r="44" fill="#ffffff" stroke="#1e293b" stroke-width="3"/><path d="M200,38 V46 M238,76 H230 M200,114 V106 M162,76 H170 M200,76 V50 M200,76 L218,88" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>' +
                  '<rect x="274" y="42" width="108" height="66" fill="#bbf7d0" stroke="#15803d" stroke-width="3"/><path d="M286,62 H370 M286,76 H370 M286,90 H370" stroke="#15803d" stroke-width="3" stroke-dasharray="6 7"/>' +
                  L(72, 156, 'nhiệt độ', 'temperature', 21) + L(200, 156, 'thời gian', 'time', 21) + L(328, 156, 'chiều dài', 'length', 21), 196)
              },
              options: [
                {
                  text: { vi: 'x là nhiệt độ buổi sáng (°C)', en: 'x is a morning temperature (°C)' },
                  feedback: { vi: 'Đúng. Nhiệt độ có thể bằng 0 hoặc âm, nên ghi x > 0 sẽ loại mất nghiệm đúng.', en: 'Right. A temperature can be zero or negative, so x > 0 would throw away good answers.' },
                  correct: true
                },
                {
                  text: { vi: 'x là thời gian xe chạy (giờ)', en: 'x is the driving time (hours)' },
                  feedback: { vi: 'Xe đã chạy thì thời gian phải dương. Điều kiện x > 0 đúng.', en: 'If the car has been driving, the time is positive. So x > 0 is right.' },
                  gate: {
                    prompt: { vi: 'Giá trị nào không thể là thời gian xe đã chạy (giờ)?', en: 'Which value cannot be a driving time in hours?' },
                    options: [
                      { text: { vi: '−2', en: '−2' }, correct: true },
                      { text: { vi: '0,5', en: '0.5' } },
                      { text: { vi: '3', en: '3' } }
                    ]
                  }
                },
                {
                  text: { vi: 'x là chiều dài mảnh vườn (m)', en: 'x is the length of a garden (m)' },
                  feedback: { vi: 'Mảnh vườn có thật thì chiều dài phải dương. Điều kiện x > 0 đúng.', en: 'A real garden has a positive length. So x > 0 is right.' }
                }
              ]}
          },

          {
            type: 'check',
            question: {
              id: 'check-table',
              type: 'mcq',
              kind: 'find-error',
              skills: ['reason', 'visual'],
              prompt: { vi: 'Người đi bộ 5 km/h đi trước 2 giờ. Người đi xe đạp 12 km/h chạy x giờ thì đuổi kịp. Ô nào trong bảng ghi sai?', en: 'A walker at 5 km/h leaves 2 hours earlier. A cyclist at 12 km/h catches up after x hours. Which table cell is wrong?' },
              explain: { vi: 'Quãng đường = vận tốc × thời gian. Thời gian là một tổng thì phải đặt trong ngoặc.', en: 'Distance = speed × time. When the time is a sum, it goes in brackets.' },
              figure: {
                alt: { vi: 'Người đi bộ 5 km/h đi trước 2 giờ, người đi xe đạp 12 km/h đi x giờ.', en: 'A walker at 5 km/h leaves 2 hours earlier; a cyclist at 12 km/h rides x hours.' },
                svg: card(
                  walkerIcon(46, 46, '#2563eb') + box(84, 14, 300, 62, '#dbeafe', '#2563eb') + L(234, 41, '5 km/h, đi trước 2 giờ', '5 km/h, 2 h earlier', 21, 'middle', '#1d4ed8') +
                  bikeIcon(46, 116, '#ea580c') + box(84, 90, 300, 62, '#ffedd5', '#ea580c') + L(234, 117, '12 km/h, x giờ', '12 km/h, x hours', 21, 'middle', '#c2410c'), 166)
              },
              options: [
                {
                  text: { vi: 'Quãng đường đi bộ: 5x + 2', en: 'Walking distance: 5x + 2' },
                  feedback: { vi: 'Đúng. 5 phải nhân với cả x + 2: quãng đường là 5(x + 2) = 5x + 10.', en: 'Right. 5 must multiply all of x + 2: the distance is 5(x + 2) = 5x + 10.' },
                  correct: true
                },
                {
                  text: { vi: 'Quãng đường xe đạp: 12x', en: 'Cycling distance: 12x' },
                  feedback: { vi: 'Ô này đúng: 12 km/h trong x giờ được 12x km.', en: 'This cell is right: 12 km/h for x hours gives 12x km.' },
                  gate: {
                    prompt: { vi: 'Đi 5 km/h trong x + 2 giờ thì quãng đường là gì?', en: 'What distance is 5 km/h for x + 2 hours?' },
                    options: [
                      { text: { vi: '5(x + 2)', en: '5(x + 2)' }, correct: true },
                      { text: { vi: '5x + 2', en: '5x + 2' } },
                      { text: { vi: '5 + x + 2', en: '5 + x + 2' } }
                    ]
                  }
                },
                {
                  text: { vi: 'Thời gian đi bộ: x + 2 giờ', en: 'Walking time: x + 2 hours' },
                  feedback: { vi: 'Ô này đúng: người đi bộ đi trước nên đi lâu hơn 2 giờ.', en: 'This cell is right: the walker left first, so walks 2 hours longer.' }
                }
              ]}
          }
        ]
      },

      /* ============================ 4. SUMMARY ============================ */
      summary: {
        figure: {
          alt: { vi: 'Sơ đồ bốn ô nối từ ô Lập phương trình: chọn ẩn x > 0, bảng q = v · t, phương trình 15(x + 1) = 25x, đối chiếu x = 1,5.', en: 'Map of four boxes under Set up an equation: unknown x > 0, table q = v · t, equation 15(x + 1) = 25x, check x = 1.5.' },
          svg: card(
            box(86, 8, 228, 60, '#ddd6fe', '#7c3aed') + L(200, 32, 'Lập phương trình', 'Set up an equation', 21) +
            '<path d="M200,68 V78" stroke="#94a3b8" stroke-width="2"/>' +
            box(10, 78, 185, 96, '#ffffff', '#cbd5e1') + L(102, 102, 'Chọn ẩn', 'Unknown', 21) + F(102, 158, 'x > 0', 19, '#dc2626') +
            box(205, 78, 185, 96, '#ffffff', '#cbd5e1') + L(297, 102, 'Bảng q – v – t', 'Table q – v – t', 21) + F(297, 158, 'q = v · t', 19) +
            box(10, 184, 185, 114, '#ffffff', '#cbd5e1') + L(102, 208, 'Phương trình', 'Equation', 21) + F(102, 272, '15(x + 1) = 25x', 18) +
            box(205, 184, 185, 114, '#ffffff', '#cbd5e1') + L(297, 208, 'Đối chiếu', 'Check', 21) + L(297, 262, 'x = 1,5 → 9:30', 'x = 1.5 → 9:30', 21, 'middle', '#15803d') +
            '<path d="M195,126 H205 M195,232 H205" stroke="#94a3b8" stroke-width="2"/>' +
            L(200, 326, 'bốn ô theo thứ tự', 'four boxes in order', 21), 364)
        },
        keyPoints: [
          {
            text: { vi: 'Chọn ẩn là cái bài hỏi, đặt điều kiện cho ẩn.', en: 'Choose the unknown the question asks for, and bound it.' },
            alt: { vi: 'Thẻ gọi x là cái bài hỏi, hộp đỏ ghi 0 ≤ x ≤ 300.', en: 'Card naming x as what is asked, red box 0 ≤ x ≤ 300.' },
            svg: card(
              L(200, 36, 'Gọi x là cái bài hỏi', 'Let x be what is asked', 21) +
              box(90, 82, 220, 52, '#fee2e2', '#dc2626') + F(200, 115, '0 ≤ x ≤ 300', 22, '#dc2626'), 154)
          },
          {
            text: { vi: 'Mỗi hàng một xe, mỗi cột một đại lượng.', en: 'One row per vehicle, one column per quantity.' },
            alt: { vi: 'Khung bảng: hai hàng là xe đạp và xe điện, ba cột là v, t và q = v · t; các ô để trống.', en: 'An empty table: the two rows are a bike and an e-bike, the three columns are v, t and q = v · t.' },
            svg: card(drawTable(20, 16, [90, 70, 70, 130], 46, [['', 'v', 't', 'q = v · t'], ['', '', '', ''], ['', '', '', '']]) +
              bikeIcon(65, 84, '#2563eb') + ebikeIcon(65, 132, '#ea580c'), 172)
          },
          {
            text: { vi: 'Đuổi kịp nghĩa là hai quãng đường bằng nhau.', en: 'Catching up means equal distances.' },
            alt: { vi: 'Hai xe đứng cùng một chỗ, hai mũi tên dài bằng nhau ghi 15(x + 1) và 25x.', en: 'Two vehicles at the same spot, with equally long arrows reading 15(x + 1) and 25x.' },
            svg: card(sameSpot() + F(200, 168, '15(x + 1) = 25x', 22, '#15803d'), 184)
          },
          {
            text: { vi: 'Đổi phút ra giờ trước khi viết biểu thức.', en: 'Convert minutes to hours before writing expressions.' },
            alt: { vi: 'Mặt đồng hồ tô một phần tư: 15 phút đổi thành 1/4 giờ vì 1 giờ bằng 60 phút.', en: 'A clock face with one quarter shaded: 15 minutes becomes 1/4 hour because 1 hour is 60 minutes.' },
            svg: card(
              /* a clock: 15 minutes is a quarter of the round */
              '<circle cx="66" cy="70" r="46" fill="#ffffff" stroke="#1e293b" stroke-width="3"/><path d="M66,70 L66,24 A46,46 0 0,1 112,70 Z" fill="#93c5fd" stroke="#2563eb" stroke-width="2"/>' +
              '<path d="M66,24 V31 M112,70 H105 M66,116 V109 M20,70 H27" stroke="#1e293b" stroke-width="3"/>' +
              L(256, 48, '15 phút = 1/4 giờ', '15 min = 1/4 hour', 21) +
              L(256, 102, 'vì 1 giờ = 60 phút', 'since 1 hour = 60 min', 21), 142)
          },
          {
            text: { vi: 'Nghiệm không hợp điều kiện thì loại.', en: 'Reject any root that breaks the condition.' },
            alt: { vi: 'Điểm 380 nằm ngoài dải từ 0 đến 300.', en: 'Point 380 lies outside the band from 0 to 300.' },
            svg: card(
              '<rect x="40" y="34" width="250" height="20" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>' +
              /* 250 px for 300, so 380 is at 40 + 250 · 380/300 = 356.7 */
              '<path d="M290,44 H384" stroke="#94a3b8" stroke-width="3"/><circle cx="356.7" cy="44" r="9" fill="#dc2626"/>' +
              F(40, 80, '0', 18) + F(290, 80, '300', 18) + F(356.7, 80, '380', 18, '#dc2626') +
              L(200, 120, 'loại nghiệm', 'reject it', 21), 162)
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
            prompt: { vi: 'Uốn sợi dây 60 cm thành hình chữ nhật. Hà gọi x (cm) là một cạnh và chỉ ghi x > 0. Điều kiện còn thiếu gì?', en: 'A 60 cm wire is bent into a rectangle. Ha lets x (cm) be one side and writes only x > 0. What is missing?' },
            explain: { vi: 'Điều kiện phải giữ cho mọi đại lượng đều hợp lí: x > 0 và 30 − x > 0, tức 0 < x < 30.', en: 'The condition must keep every quantity sensible: x > 0 and 30 − x > 0, so 0 < x < 30.' },
            options: [
              {
                text: { vi: 'Thiếu x < 30', en: 'x < 30 is missing' },
                feedback: { vi: 'Đúng. Hai cạnh kề cộng lại bằng 30, nên cạnh kia là 30 − x và phải dương.', en: 'Right. Two adjacent sides add to 30, so the other side is 30 − x and must be positive.' },
                correct: true
              },
              {
                text: { vi: 'Thiếu x < 60', en: 'x < 60 is missing' },
                feedback: { vi: '60 là chu vi, gồm bốn cạnh. Thử x = 40: riêng hai cạnh dài đã hết 80 cm.', en: '60 is the perimeter of all four sides. Try x = 40: two such sides already need 80 cm.' }
              },
              {
                text: { vi: 'Thiếu x nguyên', en: 'A whole x is missing' },
                feedback: { vi: 'Độ dài không cần là số nguyên.', en: 'A length need not be a whole number.' },
                gate: {
                  prompt: { vi: 'Một cạnh dài 12,5 cm thì cạnh kề dài bao nhiêu?', en: 'One side is 12.5 cm. How long is the adjacent side?' },
                  options: [
                    { text: { vi: '17,5 cm', en: '17.5 cm' }, correct: true },
                    { text: { vi: '47,5 cm', en: '47.5 cm' } },
                    { text: { vi: '12,5 cm', en: '12.5 cm' } }
                  ]
                }
              }
            ]},
          {
            id: 'p-minutes',
            type: 'mcq',
            kind: 'what-if',
            skills: ['reason', 'compute'],
            prompt: { vi: 'Xe máy đi trước, ô tô đi sau 20 phút. Ô tô chạy x giờ thì đuổi kịp. Lúc đó xe máy đã chạy bao nhiêu giờ?', en: 'A motorbike leaves first, a car 20 minutes later. The car catches up after x hours. How many hours has the motorbike run by then?' },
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
            prompt: { vi: 'Hai xe cách nhau 180 km, xuất phát cùng lúc và đi ngược chiều: xe máy 40 km/h, ô tô 50 km/h. Sau x giờ hai xe gặp nhau. Phương trình nào đúng?', en: 'Two vehicles 180 km apart start together and drive towards each other: motorbike 40 km/h, car 50 km/h. They meet after x hours. Which equation is right?' },
            explain: { vi: 'Đi ngược chiều thì cộng hai quãng đường: 40x + 50x = 180, nên x = 2.', en: 'For opposite directions add the distances: 40x + 50x = 180, so x = 2.' },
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
                text: { vi: '40x + 50x = 180', en: '40x + 50x = 180' },
                feedback: { vi: 'Đúng. Khi gặp nhau, hai quãng đường cộng lại vừa đủ 180 km.', en: 'Right. When they meet, the two distances add up to exactly 180 km.' },
                correct: true
              },
              {
                text: { vi: '50x − 40x = 180', en: '50x − 40x = 180' },
                feedback: { vi: 'Trừ hai quãng đường là khi hai xe đi cùng chiều. Ở đây hai xe đi ngược chiều.', en: 'Subtracting fits vehicles going the same way. Here they go in opposite directions.' }
              },
              {
                text: { vi: '40x = 50x + 180', en: '40x = 50x + 180' },
                feedback: { vi: 'Hai quãng đường không bằng nhau và không hơn nhau 180 km. Chúng ghép lại thành 180 km.', en: 'The distances do not differ by 180 km. They join up to make 180 km.' },
                gate: {
                  prompt: { vi: 'Lúc gặp nhau, cả hai xe đi được tổng cộng bao nhiêu ki-lô-mét?', en: 'When they meet, how many kilometres have both driven in total?' },
                  options: [
                    { text: { vi: '180 km', en: '180 km' }, correct: true },
                    { text: { vi: '90 km', en: '90 km' } },
                    { text: { vi: '360 km', en: '360 km' } }
                  ]
                }
              }
            ]},
          {
            id: 'p-interest',
            type: 'mcq',
            kind: 'real-world',
            skills: ['apply', 'compute'],
            prompt: { vi: 'Giả sử bà An chia 500 triệu vào hai sổ lãi suất 8% và 5%, sổ 8% là x triệu. Tổng lãi một năm là biểu thức nào?', en: 'Suppose Mrs An splits 500 million between accounts paying 8% and 5%; the 8% one is x million. Which expression is the yearly interest?' },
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
                prompt: { vi: 'Giả sử gói C có phí cố định 32 nghìn và 0,9 nghìn mỗi phút gọi; gói T có phí cố định 38 nghìn và 0,7 nghìn mỗi phút. Phương trình nào nói hai gói trả như nhau?', en: 'Suppose Plan C charges 32 thousand a month plus 0.9 thousand per minute, and Plan T charges 38 thousand plus 0.7 thousand per minute. Which equation says the two bills match?' },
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
              { text: { vi: 'x = 35', en: 'x = 35' }, feedback: { vi: 'Con chia 10,5 : 0,03 lệch dấu phẩy. Nhân cả hai với 100: 1050 : 3.', en: 'The decimal point slipped in 10.5 : 0.03. Multiply both by 100: 1050 : 3.' } }
            ]
          },
          {
            id: 'p-answer-time',
            type: 'mcq',
            kind: 'find-error',
            skills: ['reason', 'apply'],
            prompt: { vi: 'Xe máy đi lúc 7 giờ, ô tô đi sau 1 giờ 30 phút. Ô tô chạy x = 2 giờ thì đuổi kịp. Bình trả lời: “lúc 9 giờ”. Bình sai ở đâu?', en: 'A motorbike leaves at 7:00 and a car 1 hour 30 minutes later. The car catches up after x = 2 hours. Binh answers “at 9:00”. What went wrong?' },
            explain: { vi: 'Ô tô đi lúc 8 giờ 30 phút, chạy 2 giờ, nên đuổi kịp lúc 10 giờ 30 phút.', en: 'The car leaves at 8:30 and drives 2 hours, so it catches up at 10:30.' },
            options: [
              {
                text: { vi: 'Cộng x vào giờ xe máy đi', en: 'Added x to the bike start' },
                feedback: { vi: 'Đúng. x là số giờ ô tô chạy, nên cộng vào giờ ô tô đi: 8 giờ 30 phút + 2 giờ.', en: 'Right. x counts the car\'s hours, so add it to the car\'s start: 8:30 + 2 hours.' },
                correct: true
              },
              {
                text: { vi: 'Chưa đổi 2 giờ ra phút', en: 'Did not turn 2 h into min' },
                feedback: { vi: 'Cộng giờ với giờ được ngay, không cần đổi ra phút.', en: 'Hours add to hours directly; no minutes are needed.' },
                gate: {
                  prompt: { vi: 'Ô tô xuất phát lúc mấy giờ?', en: 'When does the car leave?' },
                  options: [
                    { text: { vi: '8 giờ 30 phút', en: '8:30' }, correct: true },
                    { text: { vi: '7 giờ', en: '7:00' } },
                    { text: { vi: '5 giờ 30 phút', en: '5:30' } }
                  ]
                }
              },
              {
                text: { vi: 'Chưa kiểm tra x > 0', en: 'Did not check that x > 0' },
                feedback: { vi: 'x = 2 thoả mãn x > 0. Lỗi nằm ở bước trả lời.', en: 'x = 2 fits x > 0. The slip is in the answer step.' }
              }
            ]},
          /* Added 12/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 4 "Linear Equations and Linear Systems", CC BY 4.0; words and pictures our own) */
          {
            id: 'm8-wp-whatif-car-120',
            type: 'mcq',
            kind: 'what-if',
            skills: ['reason', 'apply'],
            prompt: { vi: 'Xe máy 25 km/h đi trước 1 giờ. Ô tô 50 km/h thì mất 1 giờ để đuổi kịp. Nếu ô tô chạy 75 km/h thì mất bao lâu?', en: 'A motorbike at 25 km/h leaves 1 hour earlier. A car at 50 km/h needs 1 hour to catch up. How long would it take at 75 km/h?' },
            figure: {
              svg: picCar75,
              alt: { vi: 'Sơ đồ tuyến đường (hình không theo tỉ lệ) có ô tô 75 km/h đuổi theo xe máy 25 km/h đi trước 1 giờ, điểm gặp nhau có dấu hỏi thời gian đuổi kịp.', en: 'Route diagram (not to scale) with a 75 km/h car chasing a 25 km/h motorbike that left 1 hour earlier, with a question mark at the meeting point.' }
            },
            explain: { vi: 'Ô tô chạy x giờ thì xe máy chạy x + 1 giờ. Giải 25(x + 1) = 75x được x = 0,5 giờ = 30 phút.', en: 'The car drives x hours, the motorbike x + 1. Solving 25(x + 1) = 75x gives x = 0.5 hours = 30 minutes.' },
            options: [
              {
                text: { vi: '30 phút', en: '30 minutes' },
                feedback: { vi: 'Đúng. 25(x + 1) = 75x nên 50x = 25, x = 0,5 giờ, tức 30 phút.', en: 'Right. 25(x + 1) = 75x, so 50x = 25 and x = 0.5 hours, or 30 minutes.' },
                correct: true
              },
              {
                text: { vi: '40 phút', en: '40 minutes' },
                feedback: { vi: 'Con lấy 50 · 60 : 75 = 40, coi quãng đường đuổi không đổi. Đuổi nhanh hơn thì xe máy cũng đi thêm được ít hơn.', en: 'You did 50 · 60 : 75 = 40, keeping the distance fixed. In a quicker chase the motorbike also covers less extra road.' }
              },
              {
                text: { vi: '20 phút', en: '20 minutes' },
                feedback: { vi: '25 : 75 = 1/3 giờ là quên rằng xe máy vẫn đang chạy tiếp.', en: '25 : 75 = 1/3 hour forgets that the motorbike keeps moving.' }
              }
            ]}
        ]
      },

      /* ============================ 6. APPLY ============================ */
      apply: {
        intro: {
          vi: 'Năm tình huống: dùng lại cách giải phương trình bậc nhất, chọn cách đặt ẩn, kiểm tra nghiệm, mua vở bút và tính lương.',
          en: 'Five situations: reuse the linear-equation solving step, choose a way to set the unknown, test a root, shop for supplies and work out a salary.'
        },
        questions: [
          {
            id: 'a-connect',
            type: 'mcq',
            kind: 'connect',
            skills: ['concept', 'reason'],
            prompt: { vi: 'Bước 2 là giải phương trình bậc nhất. Phương trình 35(x + 2) = 45x đưa về dạng nào?', en: 'Step 2 solves the linear equation. Which form does 35(x + 2) = 45x become?' },
            figure: {
              svg: card(
                motoIcon(46, 42, '#2563eb') + carIcon(354, 42, '#ea580c', '#fed7aa') +
                F(200, 48, '35(x + 2) = 45x', 22, '#1e3a8a') +
                '<path d="M200,64 V92 M193,84 L200,92 L207,84" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
                /* balance beam icon for step 2 */
                '<line x1="70" y1="126" x2="330" y2="126" stroke="#059669" stroke-width="4" stroke-linecap="round"/>' +
                '<polygon points="200,126 186,154 214,154" fill="#a7f3d0" stroke="#059669" stroke-width="2.5"/>' +
                F(126, 116, '35x + 70', 20, '#047857') + F(274, 116, '45x', 20, '#047857') +
                L(200, 188, 'Đưa về dạng ax + b = 0', 'Rewrite as ax + b = 0', 21, 'middle', '#047857'), 230),
              alt: { vi: 'Từ bài toán hai xe 35(x + 2) = 45x chuyển sang cân phương trình 35x + 70 = 45x để đưa về dạng ax + b = 0.', en: 'From the two-vehicle equation 35(x + 2) = 45x to a balance with 35x + 70 and 45x, rewriting as ax + b = 0.' }
            },
            explain: { vi: 'Bỏ ngoặc rồi chuyển hạng tử chứa x sang một vế: 10x − 70 = 0, nên x = 7.', en: 'Open brackets, move the x terms to one side: 10x − 70 = 0, so x = 7.' },
            options: [
              {
                text: { vi: '10x − 70 = 0', en: '10x − 70 = 0' },
                feedback: { vi: 'Đúng, dùng hai quy tắc chuyển vế và nhân hai vế với cùng một số ở bài Phương trình bậc nhất một ẩn.', en: 'Right, using the transpose rule and the multiply-both-sides rule from the linear-equation lesson.' },
                correct: true
              },
              {
                text: { vi: '80x − 70 = 0', en: '80x − 70 = 0' },
                feedback: { vi: 'Con cộng 45x với 35x rồi. Chuyển 35x sang vế kia thì phải đổi dấu trước khi thu gọn.', en: 'You added 45x and 35x. Change the sign of 35x when moving it to the other side before simplifying.' }
              },
              {
                text: { vi: '10x + 70 = 0', en: '10x + 70 = 0' },
                feedback: { vi: 'Dấu của 70 bị ngược: khi chuyển +70 sang vế có 45x thì phải đổi dấu.', en: 'The sign of 70 is reversed: change its sign when moving +70 to the side with 45x.' }
              }
            ]
          },
          {
            id: 'a-choose-short',
            type: 'mcq',
            kind: 'what-if',
            skills: ['reason', 'concept'],
            prompt: { vi: 'Đi từ A đến B 40 km/h, về 50 km/h, cả đi lẫn về 4,5 giờ. Bình gọi x là số giờ lúc đi, giải ra x = 2,5. Quãng đường AB dài bao nhiêu?', en: 'From A to B at 40 km/h, back at 50 km/h, 4.5 hours in all. Binh lets x be the hours going and finds x = 2.5. How long is AB?' },
            explain: { vi: 'Bình không gọi thẳng quãng đường là ẩn nên còn một bước: 40 · 2,5 = 100. Thử lại: 100 : 50 = 2 giờ và 2,5 + 2 = 4,5.', en: 'Binh did not let x be the distance, so one step remains: 40 · 2.5 = 100. Check: 100 : 50 = 2 hours and 2.5 + 2 = 4.5.' },
            figure: {
              alt: { vi: 'Đoạn đường AB, đi 40 km/h, về 50 km/h, độ dài chưa biết.', en: 'The road AB, 40 km/h going and 50 km/h coming back, length unknown.' },
              svg: card(
                F(200, 34, '40 km/h', 20, '#1d4ed8') + arrow(56, 48, 344, 48, '#2563eb', 4) +
                carIcon(200, 81, '#ea580c', '#fed7aa') +
                '<path d="M52,98 H348" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/><path d="M52,86 V110 M348,86 V110" stroke="#475569" stroke-width="4"/>' +
                F(30, 105, 'A', 22) + F(370, 105, 'B', 22) +
                arrow(344, 126, 56, 126, '#16a34a', 4) + F(200, 154, '50 km/h', 20, '#15803d') +
                F(200, 192, 'AB = ? km', 22), 208)
            },
            options: [
              {
                text: { vi: '100 km', en: '100 km' },
                feedback: { vi: 'Đúng. x là số giờ lúc đi, nên AB = 40 · 2,5 = 100 km.', en: 'Right. x is the time going, so AB = 40 · 2.5 = 100 km.' },
                correct: true
              },
              {
                text: { vi: '112,5 km', en: '112.5 km' },
                feedback: { vi: 'Con lấy 2,5 nhân với vận tốc trung bình cộng 45 km/h. Lúc đi, xe chạy 40 km/h.', en: 'You multiplied 2.5 by the mean speed 45 km/h. On the way out the speed is 40 km/h.' }
              },
              {
                text: { vi: '125 km', en: '125 km' },
                feedback: { vi: 'Con lấy 2,5 giờ lúc đi nhân với vận tốc lúc về.', en: 'You multiplied the time going by the speed coming back.' },
                gate: {
                  prompt: { vi: 'x = 2,5 giờ là thời gian chạy với vận tốc nào?', en: 'At which speed were the x = 2.5 hours driven?' },
                  options: [
                    { text: { vi: '40 km/h', en: '40 km/h' }, correct: true },
                    { text: { vi: '50 km/h', en: '50 km/h' } },
                    { text: { vi: '45 km/h', en: '45 km/h' } }
                  ]
                }
              }
            ]},
          {
            id: 'a-check-root',
            type: 'mcq',
            kind: 'predict',
            skills: ['reason', 'concept'],
            prompt: { vi: 'Tú muốn mua vở giá 8 nghìn đồng một quyển sao cho hết đúng 100 nghìn. Gọi x là số quyển, giải ra x = 12,5. Tú kết luận gì?', en: 'Tu wants 8 thousand dong notebooks that cost exactly 100 thousand in all. With x notebooks, x = 12.5. What should Tu conclude?' },
            explain: { vi: 'Phương trình 8x = 100 giải đúng, nhưng nghiệm 12,5 trái điều kiện x nguyên dương. Bài toán không có cách mua thoả mãn.', en: '8x = 100 is solved correctly, but 12.5 breaks the whole-number condition. No purchase fits.' },
            options: [
              {
                text: { vi: 'Không có cách mua như vậy', en: 'There is no way to do that' },
                feedback: { vi: 'Đúng. Số quyển phải là số nguyên, nên x = 12,5 bị loại.', en: 'Right. The number of notebooks must be whole, so x = 12.5 is rejected.' },
                correct: true
              },
              {
                text: { vi: 'Làm tròn, mua 13 quyển vở', en: 'Round up and buy 13 books' },
                feedback: { vi: '13 quyển hết 104 nghìn, không phải đúng 100 nghìn. Không được sửa nghiệm cho khớp.', en: '13 books cost 104 thousand, not exactly 100. You may not bend the root to fit.' },
                gate: {
                  prompt: { vi: '12 quyển hết bao nhiêu nghìn đồng?', en: 'How many thousand dong do 12 books cost?' },
                  options: [
                    { text: { vi: '96', en: '96' }, correct: true },
                    { text: { vi: '100', en: '100' } },
                    { text: { vi: '104', en: '104' } }
                  ]
                }
              },
              {
                text: { vi: 'Mua 12 quyển và nửa quyển', en: 'Buy 12 books and half a book' },
                feedback: { vi: 'Cửa hàng không bán nửa quyển vở. Điều kiện của ẩn là x nguyên dương.', en: 'A shop does not sell half a notebook. The condition is that x is a positive whole number.' }
              }
            ]},
          {
            id: 'a-shopping',
            type: 'mcq',
            kind: 'real-world',
            skills: ['apply', 'compute'],
            prompt: { vi: 'Minh mua vở giá 12 000 đồng/quyển và bút giá 6 000 đồng/chiếc, hết 132 000 đồng. Số bút nhiều hơn số vở 4 chiếc. Minh mua bao nhiêu quyển vở?', en: 'Minh buys notebooks at 12 000 dong each and pens at 6 000 dong each, paying 132 000 dong. There are 4 more pens than notebooks. How many notebooks?' },
            explain: { vi: 'Gọi x là số vở, số bút là x + 4: 12 000x + 6 000(x + 4) = 132 000, nên 18 000x = 108 000 và x = 6. Kiểm tra: 6 · 12 000 + 10 · 6 000 = 132 000.', en: 'Let x be the notebooks, so pens are x + 4: 12 000x + 6 000(x + 4) = 132 000, so 18 000x = 108 000 and x = 6. Check: 6 · 12 000 + 10 · 6 000 = 132 000.' },
            options: [
              { text: { vi: '6 quyển', en: '6 notebooks' }, feedback: { vi: 'Đúng. 6 quyển vở và 10 chiếc bút: 72 000 + 60 000 = 132 000 đồng.', en: 'Right. 6 notebooks and 10 pens: 72 000 + 60 000 = 132 000 dong.' }, correct: true },
              { text: { vi: '7 quyển', en: '7 notebooks' }, feedback: { vi: 'Con lấy 132 000 : 18 000 ≈ 7,3 rồi làm tròn, quên 4 chiếc bút thêm (24 000 đồng).', en: 'You rounded 132 000 : 18 000 ≈ 7.3 and forgot the 4 extra pens (24 000 dong).' } },
              { text: { vi: '10 quyển', en: '10 notebooks' }, feedback: { vi: '10 là số bút, không phải số vở. Đọc lại con đã gọi ẩn x là gì.', en: '10 is the number of pens, not notebooks. Check what you called x.' } },
              { text: { vi: '8 quyển', en: '8 notebooks' }, feedback: { vi: 'Thử lại: 8 vở và 12 bút là 96 000 + 72 000 = 168 000 đồng, nhiều hơn số tiền đã trả.', en: 'Check: 8 notebooks and 12 pens cost 96 000 + 72 000 = 168 000 dong, more than Minh paid.' } }
            ]
          },
          {
            id: 'a-salary',
            type: 'mcq',
            kind: 'compute',
            skills: ['compute', 'apply'],
            prompt: { vi: 'Giả sử chị Lan được thưởng Tết bằng 2,5 tháng lương và tổng thu nhập một năm là 290 triệu. Lương mỗi tháng bao nhiêu?', en: 'Suppose Lan gets a Tet bonus of 2.5 monthly salaries and her whole year income is 290 million. What is one monthly salary?' },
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
          { id: 'wp-condition', front: { vi: 'Điều kiện của ẩn đến từ đâu?', en: 'Where does the condition on the unknown come from?' }, back: { vi: 'Từ chính đề bài: số đếm phải nguyên dương, mỗi phần của tổng phải không âm, thời gian phải dương.', en: 'From the problem itself: counts are positive integers, parts of a total stay non-negative, time stays positive.' } },
          { id: 'wp-table', front: { vi: 'Bảng đại lượng giúp gì?', en: 'What does the quantity table help with?' }, back: { vi: 'Viết từng ô theo ẩn một cách có trật tự, để phương trình hiện ra từ hàng cuối.', en: 'It writes each cell in terms of the unknown in order, so the equation appears on the last line.' } },
          { id: 'wp-minutes', front: { vi: '15 phút đổi ra giờ thế nào?', en: 'How do you turn 15 minutes into hours?' }, back: { vi: 'Lấy 15 chia 60, được 1/4 giờ, vì vận tốc đang tính theo km mỗi giờ.', en: 'Divide 15 by 60 to get 1/4 hour, because the speed is in km per hour.' } },
          { id: 'wp-direction', front: { vi: 'Xe khởi hành trước thì ghi x + 1 hay x − 1?', en: 'For the vehicle that left earlier, write x + 1 or x − 1?' }, back: { vi: 'x + 1, vì nó chạy lâu hơn xe khởi hành sau.', en: 'x + 1, since it runs longer than the one that started later.' } },
          { id: 'wp-reject', front: { vi: 'Nghiệm không thoả điều kiện thì làm gì?', en: 'What if a root breaks the condition?' }, back: { vi: 'Loại nó. Nếu mọi nghiệm đều bị loại thì kết luận bài không có cách thoả mãn.', en: 'Reject it. If every root is rejected, say that no solution fits.' } },
          { id: 'wp-answer', front: { vi: 'Tìm ra x rồi đã trả lời xong chưa?', en: 'Is finding x the same as finishing the answer?' }, back: { vi: 'Chưa. Phải đổi x về câu hỏi: cộng mốc giờ xuất phát, nêu đơn vị, rồi kết luận.', en: 'Not yet. Convert x back into the question: add the start time, give the unit, then conclude.' } }
        ]
      }
    }
  });
})(typeof window === 'undefined' ? globalThis : window);
