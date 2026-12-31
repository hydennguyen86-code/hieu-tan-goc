/* CHỜ ĐỐI CHIẾU SGK — Chương trình GDPT 2018 (Toán 5: Làm tròn số thập phân).
 * Tự soạn mới 100% nội dung, câu hỏi, đồ hoạ SVG và mô phỏng; không sao chép hay chuyển thể từ nguồn ngoài.
 */
(function (root) {
  'use strict';

  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  /* 1. Hook SVG: Wooden bench + number line from 3 m to 4 m with 3.47 m dot (no answer leaked) */
  var figHook = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="196" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>',
      /* Wooden bench illustration */
      '<rect x="52" y="34" width="206" height="16" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2"/>',
      '<rect x="68" y="50" width="12" height="26" fill="#92400e"/>',
      '<rect x="230" y="50" width="12" height="26" fill="#92400e"/>',
      /* Tape measure / number line 3 m to 4 m */
      '<line x1="52" y1="112" x2="348" y2="112" stroke="#334155" stroke-width="3"/>',
      '<line x1="52" y1="98" x2="52" y2="126" stroke="#1d4ed8" stroke-width="3"/>',
      '<line x1="200" y1="100" x2="200" y2="124" stroke="#64748b" stroke-width="2" stroke-dasharray="3,3"/>',
      '<line x1="348" y1="98" x2="348" y2="126" stroke="#b45309" stroke-width="3"/>',
      /* Dot at 3.47 -> 52 + 0.47 * 296 = 191.1 */
      '<circle cx="191" cy="112" r="7.5" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>',
      '<text x="52" y="150" text-anchor="middle" font-size="20" font-weight="800" fill="#1d4ed8">3 m</text>',
      '<text x="348" y="150" text-anchor="middle" font-size="20" font-weight="800" fill="#b45309">4 m</text>',
      T(200, 174, 'Băng ghế dài 3,47 m', 'Bench length: 3.47 m', { size: 21, weight: 800, fill: INK }),
    ].join('');
    return card(s, 222);
  })();

  /* 2. Chain cards (4 visual cards) */
  var picChain1 = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="148" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>',
      '<line x1="56" y1="64" x2="344" y2="64" stroke="#334155" stroke-width="3"/>',
      '<line x1="56" y1="52" x2="56" y2="76" stroke="#1d4ed8" stroke-width="3"/>',
      '<line x1="344" y1="52" x2="344" y2="76" stroke="#b45309" stroke-width="3"/>',
      '<circle cx="114" cy="64" r="7" fill="#dc2626"/>',
      '<text x="56" y="96" text-anchor="middle" font-size="18" font-weight="800" fill="#1d4ed8">1</text>',
      '<text x="344" y="96" text-anchor="middle" font-size="18" font-weight="800" fill="#b45309">2</text>',
      T(200, 118, '1. Chọn mốc gần hơn', '1. Pick closer tick', { size: 21, weight: 800, fill: BLUE }),
    ].join('');
    return card(s, 172);
  })();

  var picChain2 = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="148" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>',
      '<rect x="54" y="24" width="136" height="60" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>',
      T(122, 46, '0–4: giữ', '0–4: keep', { size: 20, weight: 800, fill: '#14532d' }),
      '<rect x="210" y="24" width="136" height="60" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>',
      T(278, 46, '5–9: +1', '5–9: add 1', { size: 20, weight: 800, fill: '#92400e' }),
      T(200, 118, '2. Nhìn 1 chữ số ngay sau', '2. Check next digit only', { size: 21, weight: 800, fill: GREEN }),
    ].join('');
    return card(s, 172);
  })();

  var picChain3 = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="148" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>',
      '<line x1="68" y1="60" x2="332" y2="60" stroke="#334155" stroke-width="3"/>',
      '<circle cx="200" cy="60" r="7" fill="#dc2626"/>',
      '<path d="M214,44 Q264,26 312,48" fill="none" stroke="#b45309" stroke-width="3"/>',
      '<polygon points="316,50 304,42 308,55" fill="#b45309"/>',
      '<text x="68" y="88" text-anchor="middle" font-size="18" font-weight="800" fill="#334155">2</text>',
      T(200, 84, '2,5', '2.5', { size: 18, weight: 800, fill: '#dc2626' }),
      '<text x="332" y="88" text-anchor="middle" font-size="18" font-weight="800" fill="#b45309">3</text>',
      T(200, 126, '3. Đúng giữa: làm tròn lên', '3. Halfway: round up', { size: 21, weight: 800, fill: AMBER }),
    ].join('');
    return card(s, 172);
  })();

  var picChain4 = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="148" rx="12" fill="#f0fdfa" stroke="#0f766e" stroke-width="2"/>',
      '<rect x="78" y="34" width="60" height="50" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>',
      '<path d="M88,34 Q108,16 128,34" fill="none" stroke="#0284c7" stroke-width="2.5"/>',
      '<rect x="244" y="50" width="84" height="18" rx="4" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>',
      '<line x1="272" y1="42" x2="272" y2="76" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="3,2"/>',
      '<line x1="300" y1="42" x2="300" y2="76" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="3,2"/>',
      T(200, 118, '4. Ngoài đời tuỳ việc cụ thể', '4. Real life depends on task', { size: 20, weight: 800, fill: TEAL }),
    ].join('');
    return card(s, 172);
  })();

  /* A number card; the decimal mark follows the language */
  function nb(x, y, w, vi, en, col, bg) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="66" rx="10" fill="' + bg + '" stroke="' + col + '" stroke-width="2.5"/>' + T(x + w / 2, y + 32, vi, en, { size: 27, weight: 800, fill: col });
  }
  function goArrow(x1, x2, y, col) {
    return '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - 10) + '" y2="' + y + '" stroke="' + col + '" stroke-width="3.5"/><polygon points="' + x2 + ',' + y + ' ' + (x2 - 13) + ',' + (y - 8) + ' ' + (x2 - 13) + ',' + (y + 8) + '" fill="' + col + '"/>';
  }

  var picOnce = (function () {
    var s = '<rect x="14" y="12" width="372" height="148" rx="12" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>';
    s += nb(66, 24, 120, '3,748', '3.748', INK, '#ffffff') + goArrow(196, 244, 57, GREEN) + nb(254, 24, 70, '4', '4', GREEN, '#dcfce7').replace(/<text class="en[^>]*>[^<]*<\/text>/, '');
    s += T(200, 122, '3. Một lần, từ số gốc', '3. Once, from the start', { size: 21, weight: 800, fill: AMBER });
    return card(s, 172);
  })();

  /* 3. Check 1 SVG: 7.96 on number line between 7.9 and 8.0 */
  var figC1 = (function () {
    var s = [
      '<rect x="14" y="12" width="372" height="176" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>',
      '<line x1="52" y1="74" x2="348" y2="74" stroke="#334155" stroke-width="3"/>',
      '<line x1="52" y1="60" x2="52" y2="88" stroke="#1d4ed8" stroke-width="3"/>',
      '<line x1="200" y1="64" x2="200" y2="84" stroke="#64748b" stroke-width="2"/>',
      '<line x1="348" y1="60" x2="348" y2="88" stroke="#15803d" stroke-width="3"/>',
      '<circle cx="230" cy="74" r="7.5" fill="#dc2626" stroke="#ffffff" stroke-width="2"/>',
      T(52, 110, '7,9', '7.9', { size: 20, weight: 800, fill: '#1d4ed8' }),
      '<text x="348" y="110" text-anchor="middle" font-size="20" font-weight="800" fill="#15803d">?</text>',
      T(200, 158, 'Làm tròn 7,96 tới phần mười', 'Round 7.96 to tenths', { size: 21, weight: 800, fill: INK }),
    ].join('');
    return card(s, 198);
  })();

  /* 4. Check 2 SVG: Number line around 4.30 with unknown maximum 2dp dot */
  var figC2 = (function () {
    var s = '<line x1="48" y1="60" x2="352" y2="60" stroke="#334155" stroke-width="3"/>';
    for (var k = 0; k <= 20; k++) {
      var x = 48 + k * 15.2, h = k % 10 === 0 ? 15 : 7;
      s += '<line x1="' + x.toFixed(1) + '" y1="' + (60 - h) + '" x2="' + x.toFixed(1) + '" y2="' + (60 + h) + '" stroke="' + (k === 10 ? GREEN : '#334155') + '" stroke-width="' + (k % 10 === 0 ? 3 : 1.6) + '"/>';
    }
    [[48, '4,20', '4.20'], [200, '4,30', '4.30'], [352, '4,40', '4.40']].forEach(function (m) { s += T(m[0], 100, m[1], m[2], { size: 20, weight: 800, fill: INK }); });
    s += T(200, 154, 'Số nào làm tròn thành 4,3?', 'Which numbers round to 4.3?', { size: 22, weight: 800, fill: INK });
    return card(s, 192);
  })();

  /* 5. Summary 4-box illustrated overview (real icons in every box) */
  var figSummary = (function () {
    var W = 400, H = 360;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    /* Box 1: Nearest tick */
    s += '<rect x="10" y="12" width="186" height="162" rx="14" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<line x1="34" y1="64" x2="172" y2="64" stroke="#334155" stroke-width="3"/>';
    s += '<line x1="34" y1="54" x2="34" y2="74" stroke="' + BLUE + '" stroke-width="3"/>';
    s += '<line x1="172" y1="54" x2="172" y2="74" stroke="' + AMBER + '" stroke-width="3"/>';
    s += '<circle cx="72" cy="64" r="6" fill="#dc2626"/>';
    s += T(103, 118, '1. Mốc gần nhất', '1. Nearest tick', { size: 20, weight: 800, fill: BLUE });

    /* Box 2: Next digit 0-4 / 5-9 */
    s += '<rect x="204" y="12" width="186" height="162" rx="14" fill="#f0fdf4" stroke="' + GREEN + '" stroke-width="2.5"/>';
    s += '<rect x="224" y="42" width="66" height="36" rx="6" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>';
    s += '<text x="257" y="66" text-anchor="middle" font-size="18" font-weight="800" fill="#14532d">0–4</text>';
    s += '<rect x="304" y="42" width="66" height="36" rx="6" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2"/>';
    s += '<text x="337" y="66" text-anchor="middle" font-size="18" font-weight="800" fill="#92400e">5–9</text>';
    s += T(297, 118, '2. Số ngay sau', '2. Next digit only', { size: 20, weight: 800, fill: GREEN });

    /* Box 3: Round once */
    s += '<rect x="10" y="186" width="186" height="162" rx="14" fill="#fef2f2" stroke="' + RED + '" stroke-width="2.5"/>';
    s += '<path d="M40,238 Q103,206 160,238" fill="none" stroke="' + GREEN + '" stroke-width="3.5"/>';
    s += '<polygon points="164,240 152,232 155,244" fill="' + GREEN + '"/>';
    s += T(103, 292, '3. Làm một lần', '3. Round once', { size: 20, weight: 800, fill: RED });

    /* Box 4: Real-world up/down */
    s += '<rect x="204" y="186" width="186" height="162" rx="14" fill="#fefce8" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += '<rect x="234" y="218" width="44" height="38" rx="5" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>';
    s += '<rect x="304" y="228" width="58" height="18" rx="4" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>';
    s += T(297, 292, '4. Tuỳ việc thực tế', '4. Fit the task', { size: 20, weight: 800, fill: AMBER });

    return s + '</svg>';
  })();

  /* 6. P1 SVG: Hung's chained rounding on 1.448 (find-error) */
  var figP1 = (function () {
    var s = nb(34, 20, 136, '12,38', '12.38', BLUE, '#eff6ff') + goArrow(180, 222, 53, INK) + nb(230, 20, 136, '12,48', '12.48', AMBER, '#fffbeb');
    s += T(200, 124, 'Hùng làm tròn tới phần mười', 'Hung rounds to tenths', { size: 22, weight: 800, fill: INK });
    return card(s, 162);
  })();

  /* 7. P2 SVG: Changing last digit of 6.241 -> 6.249 (what-if) */
  var figP2 = (function () {
    var s = nb(34, 20, 136, '6,241', '6.241', BLUE, '#eff6ff') + goArrow(180, 222, 53, INK) + nb(230, 20, 136, '6,249', '6.249', AMBER, '#fffbeb');
    s += T(200, 124, 'Đổi chữ số cuối: 1 thành 9', 'Last digit: 1 becomes 9', { size: 22, weight: 800, fill: INK });
    return card(s, 162);
  })();

  /* 8. P3 SVG: 60 m running race table (data lives ONLY in this table, not in prompt!) */
  var figP3 = (function () {
    var s = '<rect x="14" y="10" width="372" height="212" rx="12" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/><rect x="15" y="11" width="370" height="50" rx="11" fill="#dbeafe"/>';
    s += T(200, 34, 'Chạy 60 m (giây)', '60 m run (seconds)', { size: 22, weight: 800, fill: BLUE });
    [['An', 'An', '9,42', '9.42'], ['Bình', 'Binh', '9,44', '9.44'], ['Chi', 'Chi', '9,53', '9.53']].forEach(function (r, i) {
      var y = 86 + i * 52;
      if (i) s += '<line x1="30" y1="' + (y - 26) + '" x2="370" y2="' + (y - 26) + '" stroke="#cbd5e1" stroke-width="1.5"/>';
      s += T(110, y, r[0], r[1], { size: 22, weight: 800, fill: INK }) + T(280, y, r[2], r[3], { size: 22, weight: 800, fill: INK });
    });
    return card(s, 232);
  })();

  /* 9. P4 SVG: Connect to Grade 4 rounding on 8.62 */
  var figP4 = (function () {
    var s = '<rect x="50" y="34" width="300" height="26" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2"/>';
    for (var i = 1; i < 4; i++) s += '<line x1="' + (50 + i * 75) + '" y1="34" x2="' + (50 + i * 75) + '" y2="60" stroke="#92400e" stroke-width="1.2"/>';
    s += '<path d="M50 78 H350 M58 71 L50 78 L58 85 M342 71 L350 78 L342 85" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
    s += T(200, 106, '4,0 m', '4.0 m', { size: 26, weight: 800, fill: BLUE }) + T(200, 158, 'Đã làm tròn tới phần mười', 'Rounded to the nearest tenth', { size: 22, weight: 800, fill: INK });
    return card(s, 196);
  })();

  /* 10. A1 SVG: Paint tins needed for 3.2 tins (must round UP) */
  var figA1 = (function () {
    var s = '<rect x="36" y="18" width="186" height="100" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="2"/><path d="M36 18 H136 V60 L122 118 H36 Z" fill="#60a5fa"/><rect x="118" y="46" width="44" height="18" rx="6" fill="#1d4ed8"/><path d="M162 55 H176 V84 H148 V104" fill="none" stroke="#475569" stroke-width="4"/>';
    s += '<g class="obj-tin"><path d="M280 48 Q312 14 344 48" fill="none" stroke="#475569" stroke-width="3"/><rect x="276" y="46" width="72" height="72" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/><rect x="276" y="66" width="72" height="30" fill="#60a5fa"/></g>';
    s += T(129, 146, 'Cần 5,3 thùng', 'Needs 5.3 tins', { size: 22, weight: 800, fill: INK }) + T(312, 146, 'Chỉ bán cả thùng', 'Whole tins only', { size: 20, weight: 800, fill: BLUE });
    return card(s, 184);
  })();

  /* 11. A2 SVG: Ribbon strip cut into 4.8 bows (must round DOWN) */
  var figA2 = (function () {
    var s = '<rect x="38" y="24" width="324" height="24" rx="4" fill="#fb923c" stroke="#9a3412" stroke-width="2"/><path d="M38 64 H362 M46 57 L38 64 L46 71 M354 57 L362 64 L354 71" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
    s += T(200, 92, '4,8 m', '4.8 m', { size: 26, weight: 800, fill: '#9a3412' });
    s += '<g class="obj-bow"><path d="M92 150 L58 132 V168 Z M92 150 L126 132 V168 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2" stroke-linejoin="round"/><circle cx="92" cy="150" r="7" fill="#ea580c"/></g>';
    s += T(248, 148, 'Mỗi chiếc nơ cần 1 m', 'Each bow needs 1 m', { size: 22, weight: 800, fill: INK });
    return card(s, 186);
  })();

  KL.registerLesson({
    id: 'm5-round-decimals',
    version: 1,
    minutes: 25,
    summary: q('Làm tròn số thập phân tới số tự nhiên, hàng phần mười, hàng phần trăm; tránh lỗi làm tròn nối tiếp và chọn cách làm tròn ngoài đời.',
      'Round decimals to whole numbers, tenths, and hundredths; avoid chained rounding and choose real-world rounding.'),

    terms: [
      { vi: 'làm tròn số thập phân', en: 'rounding decimals', note: q('chọn mốc gần nhất theo hàng cần làm tròn', 'picking the nearest tick at the required place value') },
      { vi: 'quy ước chung', en: 'shared convention', note: q('khi nằm đúng giữa hai mốc (chữ số tiếp là 5) thì làm tròn lên', 'when halfway between two ticks (next digit 5), round up') },
      { vi: 'làm tròn nối tiếp', en: 'chained rounding', note: q('cách làm sai khi làm tròn từng hàng một thay vì một lần từ số gốc', 'wrong method of rounding place by place instead of once from the start') },
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Toán 5: Làm tròn số thập phân', 'Grade 5 Maths: Rounding decimals (Vietnamese)'),
        url: search('Toán lớp 5 làm tròn số thập phân') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Làm tròn số thập phân trên trục số (tiếng Anh)', 'Rounding decimals on a number line (English)'),
        url: search('rounding decimals on a number line primary maths') },
    ],

    steps: {
      hook: {
        scenario: q('Minh đo chiều dài chiếc băng ghế gỗ trong lớp được 3,47 m.',
          'Minh measures a wooden classroom bench and gets 3.47 m.'),
        figure: { svg: figHook, alt: q('Băng ghế gỗ và trục số từ 3 m đến 4 m có chấm đỏ đặt tại 3,47 m.', 'A wooden bench and number line from 3 m to 4 m with a red dot at 3.47 m.') },
        prompt: q('Theo con, băng ghế dài 3,47 m gần 3 m hay 4 m hơn?',
          'Is the 3.47 m bench closer to 3 m or 4 m?'),
        options: [
          { text: q('Gần 3 m hơn', 'Closer to 3 m') },
          { text: q('Gần 4 m hơn', 'Closer to 4 m') },
          { text: q('Cách đều 3 m và 4 m', 'Halfway between 3 m and 4 m') },
        ],
        answer: 0,
        reveal: q('Vạch giữa là 3,5 m. Vì 3,47 m nằm bên trái vạch giữa nên nó gần 3 m hơn; làm tròn tới số tự nhiên được 3 m.',
          'The halfway mark is 3.5 m. Since 3.47 m lies left of 3.5 m, it is closer to 3 m and rounds to 3 m.'),
      },

      explore: {
        intro: q('**Trục số phóng to:** đặt cờ mốc gần nhất cho 5,368 ở cả 3 mức, tìm 3 số cùng làm tròn thành 6,4 rồi thử **Đoán trước**.',
          '**Zoomable number line:** flag the closest tick for 5.368 at all 3 levels, find 3 numbers rounding to 6.4, then try **Predict**.'),
        widget: 'm5-round-decimals/zoom',
        tasks: [
          { id: 't-zoom', auto: true, text: q('Đặt cờ đúng mốc gần nhất cho **5,368** ở cả **3 mức** phóng to.', 'Flag the closer tick for **5.368** at all **3 zoom levels**.') },
          { id: 't-find', auto: true, text: q('Vào **Tìm 3 số cùng mốc**, lưu **3 số** hai chữ số thập phân cùng tròn thành **6,4** (có cả hai phía).', 'Open **Find 3 numbers** and save **3** two-decimal numbers rounding to **6.4** (on both sides).') },
          { id: 't-predict', auto: true, text: q('Vào **Đoán trước**, đoán xem làm tròn thẳng và nối tiếp có luôn giống nhau không rồi bấm **Xem hai đường chạy**.', 'Open **Predict**, guess if direct and chained rounding always match, then tap **Compare both paths**.') },
        ],
      },

      why: {
        blocks: [
          { type: 'chain', title: q('Bốn điều cần nhớ khi làm tròn', 'Four things to know about rounding'), items: [
            { svg: picChain1, alt: q('Trục số từ 1 đến 2 với chấm gần mốc 1 hơn.', 'Number line from 1 to 2 with dot closer to 1.'),
              text: q('Làm tròn là chọn mốc gần nhất theo hàng yêu cầu.', 'Rounding picks the closest tick for the required place.') },
            { svg: picChain2, alt: q('Hai khung ghi 0–4 giữ nguyên và 5–9 cộng thêm 1.', 'Two boxes showing 0–4 keep and 5–9 add 1.'),
              text: q('Chỉ nhìn đúng một chữ số ngay sau hàng cần làm tròn.', 'Look only at the single digit right after the target place.') },
            { svg: picChain3, alt: q('Trục số từ 2 đến 3 với chấm ở đúng giữa 2,5 và mũi tên lên 3.', 'Number line from 2 to 3 with dot at halfway 2.5 curving up to 3.'),
              text: q('Đúng giữa hai mốc thì mọi người thống nhất làm tròn lên.', 'Exactly halfway between two marks, everyone agrees to round up.') },
            { svg: picChain4, alt: q('Thùng sơn và dải ruy-băng chia đoạn ngoài đời.', 'Paint tin and segmented ribbon in real life.'),
              text: q('Ngoài đời, xem việc đang làm rồi mới chọn lấy dư hay lấy bớt.', 'In real life, look at the job before you round up or down.') },
          ] },

          { type: 'callout', kind: 'myth', text: q('**“Làm tròn xuống thì phải bớt 1: 3,2 thành 2.”** Không phải. Giữ nguyên chữ số ở hàng đó rồi bỏ phần sau: 3,2 thành 3.',
            '**“To round down, take away 1: 3.2 becomes 2.”** Not so. Keep the digit in that place and drop the rest: 3.2 becomes 3.') },

          { type: 'check', question: { id: 'm5rd-c1', type: 'mcq',
            prompt: q('Làm tròn 7,96 tới hàng phần mười thì được số nào?', 'Round 7.96 to the nearest tenth. What do you get?'),
            figure: { svg: figC1, alt: q('Trục số từ 7,9 tới một mốc ghi dấu hỏi, chấm đỏ ở 7,96.', 'A number line from 7.9 to a mark with a question mark; the red dot is at 7.96.') },
            options: [
              { text: q('7,9', '7.9'), feedback: q('Chấm đỏ đã qua vạch giữa chưa? Con xem mốc nào gần hơn.', 'Has the red dot passed the middle? See which mark is closer.') },
              { text: q('7,10', '7.10'), feedback: q('7,10 chính là 7,1. Số đó còn bé hơn 7,96 nhiều. 9 phần mười thêm 1 phần mười là mấy đơn vị?', '7.10 is the same as 7.1, much less than 7.96. What do 9 tenths and 1 more tenth make?') },
              { text: q('8,0', '8.0'), correct: true, feedback: q('Đúng rồi. 9 phần mười thêm 1 phần mười là 1 đơn vị, nhớ sang 7 thành 8,0.', 'Right. 9 tenths and 1 more tenth make 1 whole, so 7 becomes 8.0.') }
            ],
            explain: q('Chữ số hàng phần trăm là 6 nên thêm 1 vào hàng phần mười. 9 thêm 1 thành 10, nhớ 1 sang hàng đơn vị: 8,0.', 'The hundredths digit is 6, so add 1 to the tenths. 9 and 1 make 10, so carry 1 to the ones: 8.0.') } },

          { type: 'check', question: { id: 'm5rd-c2', type: 'mcq',
            prompt: q('Số lớn nhất có hai chữ số thập phân mà làm tròn tới hàng phần mười được 4,3 là số nào?', 'What is the largest number with two decimal places that rounds to 4.3?'),
            figure: { svg: figC2, alt: q('Trục số từ 4,20 tới 4,40 chia vạch 0,01.', 'A number line from 4.20 to 4.40 with marks every 0.01.') },
            options: [
              { text: q('4,35', '4.35'), feedback: q('4,35 nằm đúng giữa 4,30 và 4,40. Theo quy ước, đúng giữa thì làm tròn thế nào?', '4.35 is halfway between 4.30 and 4.40. What do we do with a halfway number?') },
              { text: q('4,34', '4.34'), correct: true, feedback: q('Đúng rồi. Thêm 0,01 nữa là tới điểm giữa, phải làm tròn lên.', 'Right. Add 0.01 more and you reach halfway, which rounds up.') },
              { text: q('4,39', '4.39'), feedback: q('Con tìm 4,39 trên trục số: nó gần 4,30 hay 4,40 hơn?', 'Find 4.39 on the line. Is it closer to 4.30 or 4.40?') }
            ],
            explain: q('Các số từ 4,25 tới 4,34 đều làm tròn thành 4,3. Số lớn nhất là 4,34.', 'Numbers from 4.25 to 4.34 all round to 4.3. The largest is 4.34.') } },
        ],
      },

      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô minh hoạ: 1. Mốc gần nhất; 2. Nhìn chữ số ngay sau 0–4 hay 5–9; 3. Tròn thẳng 1 lần; 4. Tuỳ việc ngoài đời.',
            '4-box illustrated summary: 1. Nearest tick; 2. Check next digit 0–4 or 5–9; 3. Round once; 4. Fit the real-world task.'),
          caption: q('Bốn ý chính khi làm tròn số thập phân.', 'Four key ideas for rounding decimals.') },
        keyPoints: [
          { svg: picChain1, alt: q('Làm tròn là chọn mốc gần nhất.', 'Rounding picks the closest tick.'),
            text: q('Làm tròn là chọn mốc gần nhất.', 'Rounding picks the closest tick.') },
          { svg: picChain2, alt: q('Nhìn một chữ số ngay sau hàng tròn.', 'Check only the next digit.'),
            text: q('Nhìn một chữ số ngay sau hàng tròn.', 'Check only the next digit.') },
          { svg: picOnce, alt: q('Số 3,748 làm tròn một lần thành 4.', '3.748 rounds in one step to 4.'),
            text: q('Làm tròn thẳng một lần từ số gốc.', 'Always round once from the start.') },
          { svg: picChain4, alt: q('Ngoài đời chọn lấy dư hay lấy bớt.', 'Real life chooses up or down.'),
            text: q('Ngoài đời chọn lấy dư hay lấy bớt.', 'Real life chooses up or down.') },
        ],
        links: [
          { lesson: 'm5-decimals', note: q('Ở bài Số thập phân, con đã biết giá trị hàng phần mười, phần trăm và phần nghìn.', 'From Decimals, you already know tenths, hundredths and thousandths places.') },
          { lesson: 'm4-compare-round', note: q('Ở bài So sánh và làm tròn số lớp 4, con đã dùng quy tắc 0–4 giữ, 5–9 thêm 1.', 'From Grade 4 Comparing and rounding, you already used 0–4 keep, 5–9 add 1.') },
        ],
      },

      practice: {
        questions: [
          { id: 'm5rd-p1', type: 'mcq', kind: 'find-error',
            prompt: q('Làm tròn 12,38 tới hàng phần mười, Hùng viết 12,48. Hùng nhầm ở đâu?', 'Hung rounds 12.38 to the nearest tenth and writes 12.48. What is his mistake?'),
            figure: { svg: figP1, alt: q('Hai thẻ số: 12,38 và mũi tên sang 12,48.', 'Two number cards: 12.38 with an arrow to 12.48.') },
            options: [
              { text: q('Chưa bỏ chữ số 8 ở phía sau', 'He did not drop the 8 at the end'), correct: true, feedback: q('Đúng rồi. Thêm 1 vào hàng phần mười xong phải bỏ chữ số phía sau: 12,4.', 'Right. After adding 1 to the tenths, drop the digits behind it: 12.4.') },
              { text: q('Phải giữ nguyên chữ số 3', 'He should keep the 3 as it is'), feedback: q('Ngay sau chữ số 3 là 8. Gặp 8 thì giữ hay thêm 1?', 'Just after the 3 comes an 8. With an 8, do you keep or add 1?') },
              { text: q('Phải thêm 1 vào số 12', 'He should add 1 to the 12'), feedback: q('Đề cần làm tròn tới hàng phần mười. Chữ số nào ở hàng phần mười?', 'The task is to round to tenths. Which digit is in the tenths place?') }
            ],
            explain: q('Chữ số ngay sau hàng phần mười là 8 nên 3 thành 4. Các chữ số phía sau bỏ đi, còn 12,4.', 'The digit after the tenths is 8, so 3 becomes 4. Drop what follows, which leaves 12.4.') },

          { id: 'm5rd-p2', type: 'mcq', kind: 'what-if',
            prompt: q('6,241 làm tròn tới hàng phần mười được 6,2. Nếu đổi chữ số cuối thành 9 thì kết quả thế nào?', '6.241 rounds to 6.2 at the tenths place. If the last digit becomes 9, what is the result?'),
            figure: { svg: figP2, alt: q('Hai thẻ số: 6,241 và mũi tên sang 6,249.', 'Two number cards: 6.241 with an arrow to 6.249.') },
            options: [
              { text: q('Thành 6,3', 'It becomes 6.3'), feedback: q('Con đang nhìn chữ số cuối. Chữ số ngay sau hàng phần mười là số nào?', 'You are looking at the last digit. Which digit comes just after the tenths?') },
              { text: q('Thành 6,25', 'It becomes 6.25'), feedback: q('6,25 là làm tròn tới hàng phần trăm. Đề hỏi hàng nào?', '6.25 is rounded to hundredths. Which place does the task ask for?') },
              { text: q('Vẫn là 6,2', 'It is still 6.2'), correct: true, feedback: q('Đúng rồi. Ngay sau hàng phần mười vẫn là 4.', 'Right. The digit just after the tenths is still 4.') }
            ],
            explain: q('Chỉ xét chữ số hàng phần trăm. Chữ số đó vẫn là 4 nên 6,249 cũng làm tròn thành 6,2.', 'Only the hundredths digit counts. It is still 4, so 6.249 also rounds to 6.2.') },

          { id: 'm5rd-p3', type: 'mcq', kind: 'explain',
            prompt: q('Đọc bảng kết quả. Nếu chỉ dán lên bảng tin số đã làm tròn tới hàng phần mười thì điều gì xảy ra?', 'Read the results. What happens if only times rounded to tenths go on the notice board?'),
            figure: { svg: figP3, alt: q('Bảng chạy 60 m: An 9,42 giây, Bình 9,44 giây, Chi 9,53 giây.', '60 m run table: An 9.42 s, Binh 9.44 s, Chi 9.53 s.') },
            options: [
              { text: q('Bình và Chi trông như về cùng lúc', 'Binh and Chi seem to finish together'), feedback: q('Con làm tròn từng số: của Bình thành số nào, của Chi thành số nào?', 'Round each one. What does Binh’s time become, and Chi’s?') },
              { text: q('An và Bình trông như về cùng lúc', 'An and Binh seem to finish together'), correct: true, feedback: q('Đúng rồi. Cả hai số đều thành 9,4 nên không còn thấy ai nhanh hơn.', 'Right. Both become 9.4, so you can no longer see who was faster.') },
              { text: q('Vẫn thấy rõ ai nhất, nhì, ba', 'First, second and third are still clear'), feedback: q('Con thử làm tròn cả ba số rồi xem có hai số nào giống nhau không.', 'Round all three times. Are any two the same?') }
            ],
            explain: q('9,42 và 9,44 đều làm tròn thành 9,4; còn 9,53 thành 9,5. Làm tròn làm mất khác biệt nhỏ, nên thi chạy phải giữ số đo kĩ hơn.', '9.42 and 9.44 both round to 9.4, while 9.53 rounds to 9.5. Rounding hides small differences, so races keep the finer times.') },

          { id: 'm5rd-p4', type: 'mcq', kind: 'connect',
            prompt: q('Nối bài Số thập phân: 4,0 = 4. Nhưng tấm ván ghi 4,0 m, đã làm tròn tới hàng phần mười. Chiều dài thật có thể là số nào?', 'Connecting to Decimals: 4.0 = 4. But this board is marked 4.0 m, rounded to the nearest tenth. What could its real length be?'),
            figure: { svg: figP4, alt: q('Tấm ván gỗ ghi 4,0 m.', 'A wooden board marked 4.0 m.') },
            options: [
              { text: q('4,03 m', '4.03 m'), correct: true, feedback: q('Đúng rồi. 4,03 làm tròn tới hàng phần mười được 4,0.', 'Right. 4.03 rounds to 4.0 at the tenths place.') },
              { text: q('4,30 m', '4.30 m'), feedback: q('4,30 làm tròn tới hàng phần mười được 4,3. Con tìm số ở sát mốc 4,0 hơn.', '4.30 rounds to 4.3 at the tenths place. Look for a number closer to 4.0.') },
              { text: q('3,80 m', '3.80 m'), feedback: q('Làm tròn tới số tự nhiên thì được 4. Còn tới hàng phần mười thì sao?', 'To a whole number, that gives 4. But what about to the nearest tenth?') }
            ],
            explain: q('Chữ số 0 trong 4,0 cho biết đã làm tròn tới hàng phần mười. Chỉ 4,03 làm tròn thành 4,0.', 'The 0 in 4.0 tells you it was rounded to tenths. Only 4.03 rounds to 4.0.') },
        ],
      },

      apply: {
        intro: q('Ngoài đời không phải lúc nào cũng làm tròn theo mốc gần nhất: có việc phải lấy dư cho đủ, có việc chỉ tính phần trọn vẹn.',
          'In real life we do not always pick the nearest tick: some tasks need rounding up, others rounding down.'),
        questions: [
          { id: 'm5rd-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Sơn hết bức tường cần 5,3 thùng sơn. Cửa hàng chỉ bán cả thùng. Phải mua ít nhất mấy thùng?', 'Painting the wall takes 5.3 tins of paint. The shop sells whole tins only. What is the fewest you must buy?'),
            figure: { svg: figA1, alt: q('Bức tường đang sơn dở, ghi cần 5,3 thùng; bên cạnh là một thùng sơn.', 'A half-painted wall marked 5.3 tins, next to one paint tin.') },
            options: [
              { text: q('5 thùng, vì 5,3 gần 5 hơn', '5 tins, as 5.3 is closer to 5'), feedback: q('Mua 5 thùng thì còn thiếu mấy phần thùng? Tường có sơn hết được không?', 'With 5 tins, how much is still missing? Can the wall be finished?') },
              { text: q('5 thùng rưỡi, để dư một chút', '5 and a half tins, with some spare'), feedback: q('Cửa hàng có bán nửa thùng không? Con đọc lại đề nhé.', 'Does the shop sell half tins? Read the question again.') },
              { text: q('6 thùng, vì 5 thùng chưa đủ', '6 tins, as 5 are not enough'), correct: true, feedback: q('Đúng rồi. Còn thiếu 0,3 thùng nên phải mua thêm một thùng nữa.', 'Right. You are still 0.3 of a tin short, so you must buy one more.') }
            ],
            explain: q('5,3 gần 5 hơn, nhưng 5 thùng không đủ sơn hết tường. Việc này phải lấy dư: 6 thùng.', '5.3 is closer to 5, but 5 tins will not finish the wall. This job needs rounding up: 6 tins.') },

          { id: 'm5rd-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Cuộn ruy-băng dài 4,8 m. Mỗi chiếc nơ cần một đoạn liền 1 m. Cô thắt được nhiều nhất mấy chiếc nơ?', 'A ribbon is 4.8 m long. Each bow needs one 1 m piece. What is the most bows the teacher can make?'),
            figure: { svg: figA2, alt: q('Dải ruy-băng dài 4,8 m; mỗi chiếc nơ cần 1 m.', 'A ribbon 4.8 m long; each bow needs 1 m.') },
            options: [
              { text: q('5 chiếc, vì 4,8 gần 5 hơn', '5 bows, as 4.8 is closer to 5'), feedback: q('Con thử cắt từng mét: sau vài đoạn thì còn lại bao nhiêu?', 'Try cutting 1 m at a time. What is left at the end?') },
              { text: q('4 chiếc, vì 0,8 m chưa đủ một nơ', '4 bows, as 0.8 m is not enough for one'), correct: true, feedback: q('Đúng rồi. Cắt 4 đoạn 1 m, còn dư 0,8 m.', 'Right. Cut four 1 m pieces, and 0.8 m is left over.') },
              { text: q('6 chiếc, vì phải lấy dư như mua sơn', '6 bows, rounding up as with paint'), feedback: q('Mua sơn thì mua thêm được. Còn ruy-băng này có dài thêm được không?', 'You can buy more paint. Can this ribbon get any longer?') }
            ],
            explain: q('Phần dư 0,8 m không đủ làm một chiếc nơ. Việc này phải lấy ít hơn: 4 chiếc.', 'The 0.8 m left over is too short for a bow. This job needs rounding down: 4 bows.') },
        ],
        mission: q('**Thử ở nhà:** đo chiều cao chiếc bàn học bằng thước mét (tới centimet như 0,74 m) rồi thử làm tròn tới hàng phần mười mét.',
          '**Try at home:** measure your desk height with a metre tape (e.g. 0.74 m) and round it to the nearest tenth of a metre.'),
      },

      review: {
        cards: [
          { id: 'r-near', front: q('Nhìn trên trục số, làm tròn là làm gì?', 'On a number line, what does rounding mean?'),
            back: q('Chọn mốc gần chấm số nhất trên trục số; đúng giữa thì quy ước làm tròn lên.', 'Pick the closest tick on the number line; at halfway, convention rounds up.') },
          { id: 'r-digit', front: q('Muốn làm tròn tới một hàng, ta nhìn chữ số nào?', 'To round to a place, which digit do you check?'),
            back: q('Chỉ nhìn đúng một chữ số ngay sau hàng đó: 0–4 giữ nguyên, 5–9 cộng thêm 1.', 'Check only the single digit right after it: 0–4 keep, 5–9 add 1.') },
          { id: 'r-carry', front: q('Khi làm tròn 7,96 tới hàng phần mười, vì sao viết 8,0?', 'When rounding 7.96 to tenths, why write 8.0?'),
            back: q('9 phần mười thêm 1 nhớ sang hàng đơn vị thành 8,0; giữ ,0 để rõ đã tròn tới hàng phần mười.', '9 tenths plus 1 carries to 8.0; keeping .0 shows it was rounded to tenths.') },
          { id: 'r-once', front: q('Vì sao không làm tròn nối tiếp từng hàng (như 2,449 → 2,45 → 2,5 → 3)?', 'Why must we not round step by step (like 2.449 → 2.45 → 2.5 → 3)?'),
            back: q('Mỗi bước có thể đẩy số lên một chút, cuối cùng vượt qua điểm giữa và sai.', 'Each step can push the number up a little, until it passes halfway and goes wrong.') },
          { id: 'r-real', front: q('Khi nào ngoài đời phải lấy dư lên, khi nào lấy phần nguyên xuống?', 'When does real life round up versus round down?'),
            back: q('Mua sơn, mua vải cho đủ thì lấy lên; cắt đoạn trọn vẹn thì lấy xuống.', 'Buying supplies to have enough rounds up; cutting whole pieces rounds down.') },
        ],
      },
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
