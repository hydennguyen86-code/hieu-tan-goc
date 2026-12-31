/* CHỜ ĐỐI CHIẾU SGK
 * m5-repeat-count — Tung nhiều lần: mặt này ra mấy lần? (Toán 5 · Thống kê và khả năng).
 * Nội dung và hình vẽ tự biên soạn mới 100% theo Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * Không sao chép SGK, không dùng lại hình hay câu hỏi bên ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#047857', AMBER = '#b45309', ORANGE = '#c2410c', RED = '#b91c1c', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }

  function tallySvg(count, startX, y, color) {
    var out = '';
    var full = Math.floor(count / 5);
    var rem = count % 5;
    var gx = startX;
    for (var g = 0; g < full; g++) {
      out += '<g class="obj-bundle">';
      for (var i = 0; i < 4; i++) {
        var lx = gx + i * 8;
        out += '<line class="obj-tally" x1="' + lx + '" y1="' + y + '" x2="' + lx + '" y2="' + (y + 26) + '" stroke="' + color + '" stroke-width="3" stroke-linecap="round"/>';
      }
      out += '<line class="obj-tally" x1="' + (gx - 3) + '" y1="' + (y + 22) + '" x2="' + (gx + 27) + '" y2="' + (y + 4) + '" stroke="' + color + '" stroke-width="3" stroke-linecap="round"/>';
      out += '</g>';
      gx += 42;
    }
    if (rem > 0) {
      out += '<g class="obj-bundle">';
      for (var j = 0; j < rem; j++) {
        var rx = gx + j * 8;
        out += '<line class="obj-tally" x1="' + rx + '" y1="' + y + '" x2="' + rx + '" y2="' + (y + 26) + '" stroke="' + color + '" stroke-width="3" stroke-linecap="round"/>';
      }
      out += '</g>';
    }
    return out;
  }

  /* ---------- Hook: Túi 3 viên bi (đỏ, vàng, xanh), 10 lần rút: 6 đỏ, 4 vàng, 0 xanh ---------- */
  var figHook = (function () {
    var s = '';
    s += '<g class="obj-bag">';
    s += '<path d="M40,62 Q40,38 68,38 L100,38 Q128,38 128,62 L136,154 Q136,170 118,170 L50,170 Q32,170 32,154 Z" fill="#fef3c7" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += '<line x1="50" y1="50" x2="118" y2="50" stroke="' + AMBER + '" stroke-width="2.5"/>';
    s += '<circle class="obj-marble" cx="62" cy="110" r="14" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>';
    s += '<circle class="obj-marble" cx="102" cy="108" r="14" fill="#facc15" stroke="#a16207" stroke-width="2"/>';
    s += '<circle class="obj-marble" cx="82" cy="142" r="14" fill="#2563eb" stroke="#1e40af" stroke-width="2"/>';
    s += '</g>';
    s += '<rect x="156" y="18" width="228" height="164" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>';
    s += T(270, 50, 'Đỏ: 6', 'Red: 6', { size: 22, weight: 800, fill: RED, enSize: 17 });
    s += T(270, 102, 'Vàng: 4', 'Yellow: 4', { size: 22, weight: 800, fill: AMBER, enSize: 17 });
    s += T(270, 154, 'Xanh: 0', 'Blue: 0', { size: 22, weight: 800, fill: BLUE, enSize: 17 });
    s += T(200, 214, '10 lần rút có trả lại', '10 draws, put back each time', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 254);
  })();

  /* ---------- Chain (3 items): Túi viên gỗ tròn/vuông 20 lần (9/20) và 100 lần (48/100) ---------- */
  var picChain1 = (function () {
    var s = '';
    s += '<rect x="14" y="14" width="372" height="72" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>';
    s += T(62, 46, 'Tròn', 'Round', { size: 22, weight: 800, fill: AMBER, enSize: 17 });
    s += tallySvg(9, 126, 36, AMBER);
    s += '<rect x="14" y="98" width="372" height="72" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>';
    s += T(62, 130, 'Vuông', 'Square', { size: 22, weight: 800, fill: BLUE, enSize: 17 });
    s += tallySvg(11, 126, 120, BLUE);
    return card(s, 186);
  })();

  var picChain2 = (function () {
    var s = '';
    s += T(200, 42, '9 lần tròn trong 20 lần', '9 round in 20 draws', { size: 22, weight: 800, fill: INK, enSize: 18 });
    s += '<rect x="132" y="88" width="136" height="82" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<text x="200" y="122" text-anchor="middle" font-size="26" font-weight="800" fill="' + BLUE + '">9</text>';
    s += '<line x1="166" y1="130" x2="234" y2="130" stroke="' + BLUE + '" stroke-width="2.5"/>';
    s += '<text x="200" y="160" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">20</text>';
    return card(s, 186);
  })();

  var picChain3 = (function () {
    var s = '';
    s += T(200, 38, 'Thử càng nhiều càng ổn định', 'More trials vary less', { size: 22, weight: 800, fill: GREEN, enSize: 18 });
    s += '<g class="obj-bar"><rect x="20" y="88" width="170" height="86" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>';
    s += T(105, 120, '20 lần', '20 trials', { size: 22, weight: 800, fill: AMBER, enSize: 17 });
    s += '<text x="105" y="162" text-anchor="middle" font-size="18" font-weight="700" fill="' + SLATE + '">9/20, 12/20</text></g>';
    s += '<g class="obj-bar"><rect x="210" y="88" width="170" height="86" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>';
    s += T(295, 120, '100 lần', '100 trials', { size: 22, weight: 800, fill: GREEN, enSize: 17 });
    s += '<text x="295" y="162" text-anchor="middle" font-size="18" font-weight="700" fill="' + SLATE + '">48/100, 51/100</text></g>';
    return card(s, 190);
  })();

  /* ---------- Question figures ---------- */
  var figC1 = (function () {
    var s = '';
    s += '<rect x="14" y="14" width="372" height="74" rx="10" fill="#fff7ed" stroke="#f97316" stroke-width="1.5"/>';
    s += T(64, 48, 'Cam', 'Orange', { size: 22, weight: 800, fill: ORANGE, enSize: 17 });
    s += tallySvg(14, 130, 38, ORANGE);
    s += '<rect x="14" y="100" width="372" height="74" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>';
    s += T(64, 134, 'Trắng', 'White', { size: 22, weight: 800, fill: BLUE, enSize: 17 });
    s += tallySvg(11, 130, 124, BLUE);
    return card(s, 190);
  })();

  var figC2 = (function () {
    var s = '';
    [[20, '6 / 16', BLUE, 'Lượt 1', 'Run 1', '#eff6ff'], [210, '? / 16', GREEN, 'Lượt 2', 'Run 2', '#ecfdf5']].forEach(function (r) {
      s += '<g class="obj-run"><rect x="' + r[0] + '" y="18" width="170" height="162" rx="12" fill="' + r[5] + '" stroke="' + r[2] + '" stroke-width="2"/>';
      s += T(r[0] + 85, 48, r[3], r[4], { size: 22, weight: 800, fill: r[2], enSize: 17 });
      s += '<text x="' + (r[0] + 85) + '" y="112" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">' + r[1] + '</text>';
      s += T(r[0] + 85, 144, 'màu xanh', 'green', { size: 22, weight: 700, fill: SLATE, enSize: 17 }) + '</g>';
    });
    return card(s, 198);
  })();

  var figP1 = (function () {
    var s = '';
    s += '<rect x="18" y="18" width="172" height="148" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>';
    s += T(104, 54, 'Ngửa: 11', 'Up: 11', { size: 22, weight: 800, fill: INK, enSize: 17 });
    s += T(104, 122, 'Sấp: 7', 'Down: 7', { size: 22, weight: 800, fill: INK, enSize: 17 });
    s += '<rect x="210" y="18" width="172" height="148" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="2"/>';
    s += T(296, 54, 'An viết', 'An wrote', { size: 22, weight: 800, fill: AMBER, enSize: 17 });
    s += '<text x="296" y="132" text-anchor="middle" font-size="30" font-weight="800" fill="' + INK + '">11 / 7</text>';
    return card(s, 184);
  })();

  var figP2 = (function () {
    var s = '';
    for (var i = 0; i < 4; i++) {
      var cx = 50 + i * 70;
      s += '<g class="obj-coin"><circle cx="' + cx + '" cy="64" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>';
      s += '<text x="' + cx + '" y="72" text-anchor="middle" font-size="22" font-weight="800" fill="' + AMBER + '">N</text></g>';
    }
    s += '<g class="obj-coin"><circle cx="342" cy="64" r="26" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="5 3"/>';
    s += '<text x="342" y="73" text-anchor="middle" font-size="24" font-weight="800" fill="' + BLUE + '">?</text></g>';
    s += T(200, 128, 'Lần tung thứ 5', 'The 5th toss', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 170);
  })();

  var figP3 = (function () {
    var s = '';
    s += '<g class="obj-player"><rect x="20" y="18" width="170" height="156" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<text x="105" y="58" text-anchor="middle" font-size="24" font-weight="800" fill="' + BLUE + '">Chi</text>';
    s += '<text x="105" y="106" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">13 / 20</text>';
    s += T(105, 140, 'lần trúng', 'hits', { size: 20, weight: 700, fill: SLATE, enSize: 16 }) + '</g>';
    s += '<g class="obj-player"><rect x="210" y="18" width="170" height="156" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(295, 50, 'Tú', 'Tu', { size: 22, weight: 800, fill: GREEN, enSize: 16 });
    s += '<text x="295" y="106" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">23 / 40</text>';
    s += T(295, 140, 'lần trúng', 'hits', { size: 20, weight: 700, fill: SLATE, enSize: 16 }) + '</g>';
    return card(s, 194);
  })();

  var figP4 = (function () {
    var s = '';
    s += T(200, 44, 'Ô cam: 17 trong 50 lần', 'Orange: 17 out of 50', { size: 22, weight: 800, fill: ORANGE, enSize: 18 });
    s += '<rect x="108" y="96" width="184" height="52" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += '<text x="200" y="130" text-anchor="middle" font-size="24" font-weight="800" fill="' + INK + '">17 / 50 = ? %</text>';
    return card(s, 168);
  })();

  var figA1 = (function () {
    var s = '';
    s += T(200, 40, 'Tháng 9: 30 ngày', 'September: 30 days', { size: 22, weight: 800, fill: BLUE, enSize: 18 });
    s += '<g class="obj-card"><rect x="20" y="88" width="170" height="84" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(105, 126, 'Mưa: 12', 'Rainy: 12', { size: 22, weight: 800, fill: BLUE, enSize: 17 }) + '</g>';
    s += '<g class="obj-card"><rect x="210" y="88" width="170" height="84" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>';
    s += T(295, 126, 'Khô: 18', 'Dry: 18', { size: 22, weight: 800, fill: SLATE, enSize: 17 }) + '</g>';
    return card(s, 190);
  })();

  var figA2 = (function () {
    var s = '';
    s += '<g class="obj-week"><rect x="20" y="18" width="170" height="148" rx="12" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="2"/>';
    s += T(105, 52, 'Tuần 1', 'Week 1', { size: 22, weight: 800, fill: ORANGE, enSize: 17 });
    s += '<text x="105" y="130" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">7 / 10</text></g>';
    s += '<g class="obj-week"><rect x="210" y="18" width="170" height="148" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(295, 52, 'Tuần 2', 'Week 2', { size: 22, weight: 800, fill: GREEN, enSize: 17 });
    s += '<text x="295" y="130" text-anchor="middle" font-size="26" font-weight="800" fill="' + INK + '">58 / 100</text></g>';
    return card(s, 186);
  })();

  /* ---------- Summary 4-box map & key-point SVGs ---------- */
  var picKp4 = (function () {
    var s = '';
    s += '<rect x="44" y="34" width="136" height="90" rx="12" fill="#fdf2f8" stroke="#db2777" stroke-width="2"/>';
    s += T(112, 74, 'Lượt 1', 'Run 1', { size: 22, weight: 800, fill: '#9d174d', enSize: 17 });
    s += '<rect x="220" y="34" width="136" height="90" rx="12" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="2"/>';
    s += T(288, 74, 'Lượt 2', 'Run 2', { size: 22, weight: 800, fill: BLUE, enSize: 17 });
    s += T(200, 158, 'Khác nhau là bình thường', 'Different runs are normal', { size: 22, weight: 800, fill: INK, enSize: 18 });
    return card(s, 198);
  })();

  var figSummary = (function () {
    var W = 400, H = 416;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + W + '" height="' + H + '" fill="#f8fafc"/>';
    var bar = function (x, y, h, c) { return '<rect x="' + x + '" y="' + (y - h) + '" width="16" height="' + h + '" rx="3" fill="' + c + '"/>'; };
    var bars = function (list, x, y, c) { return list.map(function (h, i) { return bar(x + i * 24, y, h, c); }).join(''); };
    var boxes = [
      { x: 10, y: 12, col: AMBER, bg: '#fef3c7', vi: '1. Ghi vạch', en: '1. Tally', v2: 'gom bó 5 vạch', e2: 'bundle in fives', pic: tallySvg(8, 66, 86, AMBER) },
      { x: 204, y: 12, col: BLUE, bg: '#e0f2fe', vi: '2. Lập tỉ số', en: '2. Ratio', v2: 'số lần ra / tổng', e2: 'count / total', pic: '<text x="297" y="108" text-anchor="middle" font-size="28" font-weight="800" fill="' + INK + '">8 / 20</text>' },
      { x: 10, y: 214, col: '#be185d', bg: '#fce7f3', vi: '3. Lặp lại', en: '3. Repeat', v2: 'có thể khác', e2: 'runs can differ', pic: bars([22, 40, 16, 34], 59, 322, '#be185d') },
      { x: 204, y: 214, col: GREEN, bg: '#dcfce7', vi: '4. Thử nhiều', en: '4. More trials', v2: 'ít dao động hơn', e2: 'vary less', pic: bars([30, 33, 29, 32], 253, 322, GREEN) }
    ];
    boxes.forEach(function (b) {
      s += '<rect class="sum-box" x="' + b.x + '" y="' + b.y + '" width="186" height="190" rx="14" fill="' + b.bg + '" stroke="' + b.col + '" stroke-width="2.5"/>';
      s += T(b.x + 93, b.y + 32, b.vi, b.en, { size: 22, weight: 800, fill: b.col, enSize: 18 }) + b.pic;
      s += T(b.x + 93, b.y + 148, b.v2, b.e2, { size: 22, weight: 700, fill: INK, enSize: 18 });
    });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm5-repeat-count',
    version: 1,
    minutes: 25,
    summary: q('Ghi vạch theo bó 5 khi lặp lại phép thử nhiều lần, lập tỉ số số lần xuất hiện trên tổng số lần và nhận ra tỉ số ít dao động hơn khi thử nhiều.',
      'Tally repeated trials in fives, write ratios of occurrences over total trials, and see that ratios vary less with more trials.'),

    terms: [
      { vi: 'bảng kiểm đếm', en: 'tally chart', note: q('bảng ghi từng vạch cho mỗi kết quả, gom thành bó 5 để đếm nhanh', 'a table marking one stroke per result, bundled in fives for quick counting') },
      { vi: 'tỉ số số lần lặp lại', en: 'trial ratio', note: q('số lần ra một kết quả đặt trên tổng số lần thực hiện phép thử', 'the count of one outcome placed over the total number of trials') },
      { vi: 'dao động', en: 'variation', note: q('sự thay đổi khác nhau giữa các lượt khi lặp lại cùng một phép thử', 'natural differences in counts when repeating the same experiment') }
    ],

    videos: [
      { kind: 'search', lang: 'vi', source: 'YouTube',
        title: q('Toán 5: Tỉ số của số lần lặp lại một sự kiện', 'Grade 5 Maths: Ratio of repeated events (Vietnamese)'),
        url: search('Toán lớp 5 tỉ số của số lần lặp lại một sự kiện') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Thí nghiệm lặp lại và ghi vạch kiểm đếm (tiếng Anh)', 'Repeated trials and tally ratios for kids (English)'),
        url: search('tally chart experimental trials ratio kids maths') }
    ],

    steps: {
      /* 1. HOOK */
      hook: {
        scenario: q('Trong túi có 3 viên bi đỏ, vàng và xanh. Bình rút 1 viên xem màu rồi trả lại túi, làm 10 lần: 6 lần đỏ, 4 lần vàng, 0 lần xanh. Bình bảo bi xanh không bao giờ ra.',
          'A bag holds red, yellow, and blue marbles. Binh draws and replaces 10 times: 6 red, 4 yellow, 0 blue. Binh says blue can never appear.'),
        figure: { svg: figHook, alt: q('Túi đựng 3 viên bi đỏ, vàng, xanh và bảng ghi 10 lần rút: Đỏ 6, Vàng 4, Xanh 0.', 'Bag with red, yellow, and blue marbles and a 10-draw table: Red 6, Yellow 4, Blue 0.') },
        prompt: q('Con nghĩ nhận xét của Bình thế nào?', 'What do you think of Binh’s claim?'),
        options: [
          { text: q('Chưa ra lần nào, vẫn có thể ra', 'Not drawn yet, still possible') },
          { text: q('Mười lần không ra nên không thể ra', 'Zero in ten means it is impossible') },
          { text: q('Lần thứ mười một chắc chắn ra xanh', 'The eleventh draw must be blue') }
        ],
        answer: 0,
        reveal: q('Bi xanh vẫn nằm trong túi, nên chưa xuất hiện sau 10 lần không có nghĩa là không thể ra. Những lần rút sau vẫn có thể gặp bi xanh.',
          'The blue marble is still inside the bag, so not appearing in 10 draws does not make it impossible. Later draws can still pick it.')
      },

      /* 2. EXPLORE */
      explore: {
        intro: q('**Phòng thử tung và quay:** bấm thử nhiều lần, tự đếm vạch để chọn tỉ số, rồi vào **Đoán trước** xem 6 lượt mẫu.',
          '**Toss and spin lab:** run trials, count tallies to pick the ratio, then open **Predict** for 6 sample runs.'),
        widget: 'm5-repeat-count/toss',
        tasks: [
          { id: 't-coin', auto: true, text: q('Tung đồng xu ít nhất 10 lần, đếm vạch và chọn đúng tỉ số.', 'Toss the coin at least 10 times, count tallies, and pick the ratio.') },
          { id: 't-spin', auto: true, text: q('Quay vòng quay ít nhất 10 lần, đếm vạch và chọn đúng tỉ số.', 'Spin the wheel at least 10 times, count tallies, and pick the ratio.') },
          { id: 't-predict', auto: true, text: q('Vào mục **Đoán trước**, chọn dự đoán rồi xem 6 lượt tung mẫu.', 'Open **Predict**, choose your guess, and view the 6 sample runs.') }
        ]
      },

      /* 3. WHY */
      why: {
        blocks: [
          { type: 'chain', title: q('Từ vạch đếm đến tỉ số ổn định', 'From tally marks to steadier ratios'), items: [
            { svg: picChain1, alt: q('Bảng vạch 20 lần rút viên gỗ: Tròn 9 vạch, Vuông 11 vạch.', 'Tally chart of 20 draws: Round 9 tallies, Square 11 tallies.'),
              text: q('Mỗi lần thử ghi một vạch, gom từng bó 5 để đếm nhanh.', 'Mark one tally per trial and bundle fives to count fast.') },
            { svg: picChain2, alt: q('Biểu diễn 9 lần tròn trong 20 lần rút thành tỉ số 9/20.', 'Writing 9 round draws out of 20 as the ratio 9/20.'),
              text: q('Lập tỉ số: số lần ra kết quả đó trên tổng số lần thử.', 'Write the ratio: outcome count over total number of trials.') },
            { svg: picChain3, alt: q('So sánh 20 lần rút và 100 lần rút: thử nhiều lần tỉ số ít dao động hơn.', 'Comparing 20 draws and 100 draws: more trials vary less.'),
              text: q('Làm nhiều lần hơn thì tỉ số thường ít dao động hơn.', 'With more trials, the ratio usually varies less.') }
          ] },

          { type: 'callout', kind: 'myth', text: q('**“Tung 10 lần phải ra đúng 5 lần ngửa.”** Sai rồi! Mỗi lượt tung là ngẫu nhiên nên số lần ngửa ở các lượt khác nhau có thể khác nhau.',
            '**“Ten tosses must give exactly 5 heads.”** Wrong! Each toss is random, so the number of heads can differ between runs.') },

          { type: 'check', question: { id: 'm5rc-c1', type: 'mcq',
            prompt: q('Mai rút thẻ màu rồi trả lại hộp 25 lần. Nhìn bảng vạch, tỉ số lần ra thẻ cam là bao nhiêu?',
              'Mai draws and replaces a card 25 times. From the tally chart, what is the orange ratio?'),
            figure: { svg: figC1, alt: q('Bảng vạch 25 lần rút thẻ: hàng Cam có 2 bó 5 và 4 vạch, hàng Trắng có 2 bó 5 và 1 vạch.', 'Tally chart of 25 draws: Orange has two 5-bundles and 4 marks; White has two 5-bundles and 1 mark.') },
            options: [
              { text: q('14/25', '14/25'), correct: true, feedback: { vi: 'Đúng rồi. Hàng Cam có 2 bó 5 và 4 vạch là 14, trên tổng 25 lần rút.', en: 'Right. Orange has two 5-bundles and 4 marks, making 14 out of 25 draws.' } },
              { text: q('14/11', '14/11'), feedback: { vi: 'Con cộng số vạch của cả hai hàng để tìm tổng số lần rút làm mẫu số.', en: 'Add the tallies in both rows to find the total trials for the denominator.' } },
              { text: q('11/25', '11/25'), feedback: { vi: 'Con đếm lại số vạch ở hàng thẻ Cam, không phải hàng thẻ Trắng.', en: 'Recount the tallies in the Orange row rather than the White row.' } }
            ],
            explain: q('Thẻ cam có 14 vạch, thẻ trắng có 11 vạch, tổng 25 lần rút. Tỉ số số lần ra thẻ cam là 14/25.',
              'Orange has 14 tallies and white has 11, totalling 25 draws. The orange ratio is 14/25.') } },

          { type: 'check', question: { id: 'm5rc-c2', type: 'mcq',
            prompt: q('Khoa quay con quay 16 lần, được 6 lần xanh. Khoa sắp quay thêm 16 lần nữa. Điều nào đúng?', 'Khoa spins 16 times and gets 6 green. Khoa will spin another 16 times. Which is true?'),
            figure: { svg: figC2, alt: q('Hai lượt quay 16 lần: Lượt 1 được 6/16 xanh, Lượt 2 chưa biết.', 'Two runs of 16 spins: Run 1 got 6/16 green, Run 2 is not known yet.') },
            options: [
              { text: q('Lượt sau cũng sẽ được đúng 6 lần xanh', 'The next run will also give exactly 6 green'), feedback: q('Con xem lại sáu lượt tung ở phần Khám phá: các cột có cao bằng nhau không?', 'Look back at the six runs in Explore. Are the bars all the same height?') },
              { text: q('Lượt sau có thể được 6, cũng có thể khác 6', 'The next run may give 6 or another number'), correct: true, feedback: q('Đúng rồi. Con quay không nhớ lượt trước, nên chưa biết trước được số lần xanh.', 'Right. The spinner does not remember the last run, so we cannot know the count in advance.') },
              { text: q('Lượt sau phải nhiều xanh hơn để bù lại', 'The next run must give more green to catch up'), feedback: q('Con quay có biết lượt trước ra mấy lần xanh không?', 'Does the spinner know how many greens came up last time?') }
            ],
            explain: q('Mỗi lượt quay là một lần thử mới. Số lần xanh có thể giống, có thể khác lượt trước, không ai biết trước được.', 'Each run is a fresh try. The green count may match the last run or not, and nobody can know in advance.') } }
        ]
      },

      /* 4. SUMMARY */
      summary: {
        figure: { svg: figSummary,
          alt: q('Sơ đồ 4 ô: 1. Ghi vạch gom bó 5; 2. Lập tỉ số số lần trên tổng; 3. Lặp lại tỉ số có thể đổi; 4. Thử nhiều ít dao động hơn.',
            '4-box summary: 1. Tally in fives; 2. Ratio is count over total; 3. Repeated runs can vary; 4. More trials vary less.'),
          caption: q('Bốn điều cần nhớ khi lặp lại phép thử nhiều lần.', 'Four key ideas for repeating trials.') },
        keyPoints: [
          { svg: picChain1, alt: q('Bảng ghi vạch kiểm đếm theo bó 5.', 'Tally chart bundled in fives.'),
            text: q('Ghi từng vạch theo bó 5 để đếm.', 'Record tallies in fives to count.') },
          { svg: picChain2, alt: q('Viết tỉ số số lần ra trên tổng số lần.', 'Writing outcome count over total trials.'),
            text: q('Tỉ số là số lần ra trên tổng.', 'Ratio is outcome count over total.') },
          { svg: picKp4, alt: q('Hai lượt thử khác nhau có thể ra kết quả khác nhau.', 'Two runs can give different results.'),
            text: q('Hai lượt lặp lại có thể khác nhau.', 'Two repeated runs can differ.') },
          { svg: picChain3, alt: q('So sánh thử 20 lần và 100 lần.', 'Comparing 20 trials and 100 trials.'),
            text: q('Thử nhiều lần, tỉ số ít dao động.', 'With more trials, ratios vary less.') }
        ],
        links: [
          { lesson: 'm3-chance', note: q('Các từ chắc chắn, có thể, không thể đã học ở lớp 3 giúp con nhận ra kết quả nào vẫn còn khả năng xảy ra.', 'Certain, possible, and impossible from grade 3 help spot which outcomes can still happen.') }
        ]
      },

      /* 5. PRACTICE (4 MCQ questions) */
      practice: {
        questions: [
          { id: 'm5rc-p1', type: 'mcq', kind: 'find-error',
            prompt: q('An tung nắp chai 18 lần: được 11 lần ngửa và 7 lần sấp. An viết tỉ số mặt ngửa là 11/7. An đã làm gì chưa đúng?',
              'An tosses a bottle cap 18 times: 11 up and 7 down. An writes the up ratio as 11/7. What did An do wrong?'),
            figure: { svg: figP1, alt: q('Bảng ghi Ngửa 11, Sấp 7 và ô ghi An viết 11/7.', 'Table showing Up 11, Down 7, and a box showing An wrote 11/7.') },
            options: [
              { text: q('Đặt số lần ngửa ở dưới mẫu số', 'Put the up count in the denominator'), feedback: { vi: 'Con nhìn lại xem số 11 đang nằm ở tử số hay mẫu số trong 11/7.', en: 'Check whether 11 is in the numerator or denominator of 11/7.' } },
              { text: q('Cộng thừa một lần vào số lần ngửa', 'Added one extra to the up count'), feedback: { vi: 'Số lần ngửa đúng là 11. Con kiểm tra lại số ở mẫu số An đã viết.', en: 'The up count is indeed 11. Check the denominator An wrote instead.' } },
              { text: q('So với số lần sấp thay vì tổng', 'Compared with down instead of total'), correct: true, feedback: { vi: 'Chính xác. Mẫu số phải là tổng 18 lần tung, nên tỉ số đúng là 11/18.', en: 'Exactly. The denominator must be the total 18 tosses, giving 11/18.' } }
            ],
            explain: q('Tổng số lần tung là 11 cộng 7 bằng 18. Tỉ số mặt ngửa phải so với tổng là 11/18, không phải 11/7.',
              'Total tosses are 11 plus 7, making 18. The up ratio compares with the total: 11/18, not 11/7.') },

          { id: 'm5rc-p2', type: 'mcq', kind: 'what-if',
            prompt: q('Thảo tung một đồng xu 4 lần liền đều ra mặt ngửa. Nếu Thảo tung lần thứ 5 thì điều gì xảy ra?',
              'Thao tosses a coin 4 times in a row and gets heads each time. What happens on the 5th toss?'),
            figure: { svg: figP2, alt: q('Bốn đồng xu liên tiếp ghi chữ N và đồng xu thứ năm ghi dấu chấm hỏi.', 'Four coins in a row marked N and a fifth coin marked with a question mark.') },
            options: [
              { text: q('Vẫn có thể ra ngửa hoặc ra sấp', 'Still could land on heads or tails'), correct: true, feedback: { vi: 'Đúng rồi. Đồng xu không nhớ 4 lần trước nên lần 5 vẫn có thể ra ngửa hoặc sấp.', en: 'Right. A coin has no memory, so toss 5 can still be heads or tails.' } },
              { text: q('Chắc chắn ra sấp để bù bốn lần', 'Must land on tails to balance four'), feedback: { vi: 'Đồng xu không biết 4 lần trước đã ra mặt nào. Con thử nghĩ lại xem.', en: 'A coin cannot remember the previous 4 tosses. Think again.' } },
              { text: q('Chắc chắn ra ngửa theo đà vừa rồi', 'Must land on heads keeping the run'), feedback: { vi: 'Mỗi lần tung đều độc lập như nhau, không có đà kéo mặt cũ ra tiếp.', en: 'Each toss is separate, with no momentum pulling the same face again.' } }
            ],
            explain: q('Các lần tung trước không làm thay đổi đồng xu. Lần tung thứ 5 vẫn có thể ra mặt ngửa hoặc mặt sấp.',
              'Previous tosses do not alter the coin. The 5th toss can still land on heads or tails.') },

          { id: 'm5rc-p3', type: 'mcq', kind: 'compute',
            prompt: q('Ném vòng vào cọc: Chi ném 20 lần trúng 13 lần; Tú ném 40 lần trúng 23 lần. Ai có tỉ số trúng lớn hơn?', 'Ring toss: Chi hits 13 of 20 throws; Tu hits 23 of 40 throws. Whose hit ratio is greater?'),
            figure: { svg: figP3, alt: q('So sánh Chi trúng 13/20 và Tú trúng 23/40.', 'Comparing Chi with 13/20 hits and Tu with 23/40 hits.') },
            options: [
              { text: q('Tú, vì 23 lần trúng nhiều hơn 13 lần', 'Tu, as 23 hits is more than 13 hits'), feedback: q('Hai bạn ném số lần khác nhau. Con đưa hai tỉ số về cùng mẫu số rồi so.', 'They made different numbers of throws. Give both ratios the same denominator, then compare.') },
              { text: q('Chi, vì 26/40 lớn hơn 23/40', 'Chi, as 26/40 is more than 23/40'), correct: true, feedback: q('Đúng rồi. 13/20 = 26/40, lớn hơn 23/40.', 'Right. 13/20 = 26/40, which is more than 23/40.') },
              { text: q('Hai bạn bằng nhau, vì đều trúng quá nửa', 'They are equal, as both hit over half'), feedback: q('Cùng quá nửa nhưng chưa chắc bằng nhau. Con tìm một mẫu số chung cho 20 và 40.', 'Both are over half, but that does not make them equal. Find a common denominator for 20 and 40.') }
            ],
            explain: q('Đưa về mẫu số 40: 13/20 = 26/40. Vì 26/40 lớn hơn 23/40 nên tỉ số trúng của Chi lớn hơn.', 'Use denominator 40: 13/20 = 26/40. Since 26/40 is more than 23/40, Chi’s hit ratio is greater.') },

          { id: 'm5rc-p4', type: 'mcq', kind: 'compute',
            prompt: q('Nối bài Phần trăm: Nam quay mũi tên 50 lần, dừng ở ô cam 17 lần. Tỉ số này viết theo phần trăm là bao nhiêu?',
              'Connecting to percentages: Nam spins an arrow 50 times and lands on orange 17 times. What is this as a percentage?'),
            figure: { svg: figP4, alt: q('Ô cam ra 17 lần trong 50 lần quay, cần đổi 17/50 sang phần trăm.', 'Orange landed 17 times out of 50 spins; convert 17/50 to a percentage.') },
            options: [
              { text: q('17%', '17%'), feedback: { vi: 'Phần trăm tính trên 100 lần, còn ở đây Nam mới quay 50 lần. Con quy mẫu số lên 100.', en: 'Percentages are out of 100, while Nam spun 50 times. Change the denominator to 100.' } },
              { text: q('33%', '33%'), feedback: { vi: 'Đây là số lần không dừng ở ô cam. Con xem lại đề hỏi màu nào.', en: 'This is how many spins did not land on orange. Check which colour is asked.' } },
              { text: q('34%', '34%'), correct: true, feedback: { vi: 'Đúng rồi. 17/50 = 34/100, tức là 34%.', en: 'Right. 17/50 = 34/100, which is 34%.' } }
            ],
            explain: q('Tỉ số là 17/50. Nhân cả tử và mẫu với 2 được 34/100, viết theo phần trăm là 34%.',
              'The ratio is 17/50. Multiplying numerator and denominator by 2 gives 34/100, or 34%.') }
        ]
      },

      /* 6. APPLY (2 real-world MCQ questions) */
      apply: {
        intro: q('Trong đời sống, ta thường ghi chép thời tiết hoặc luyện tập thể thao nhiều lần để có tỉ số đáng tin hơn.',
          'In daily life, people record the weather or sports practice many times to get ratios they can trust.'),
        questions: [
          { id: 'm5rc-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Trong 30 ngày tháng 9, lớp 5A ghi có 12 ngày mưa và 18 ngày khô. Tỉ số số ngày mưa so với tổng số ngày là bao nhiêu?',
              'Across 30 days in September, Class 5A logged 12 rainy days and 18 dry days. What is the rainy-day ratio?'),
            figure: { svg: figA1, alt: q('Sổ thời tiết tháng 9 gồm 30 ngày: 12 ngày mưa và 18 ngày khô.', 'September weather log of 30 days: 12 rainy days and 18 dry days.') },
            options: [
              { text: q('12/30', '12/30'), correct: true, feedback: { vi: 'Chính xác. Có 12 ngày mưa trên tổng 30 ngày của tháng 9 nên tỉ số là 12/30.', en: 'Exactly. There are 12 rainy days out of 30 total days, so the ratio is 12/30.' } },
              { text: q('12/18', '12/18'), feedback: { vi: 'Số 18 là số ngày khô. Con dùng tổng số ngày cả tháng 9 làm mẫu số.', en: '18 is the dry-day count. Use the total days in September as denominator.' } },
              { text: q('18/30', '18/30'), feedback: { vi: 'Con nhìn lại sổ xem 18 là số ngày mưa hay số ngày khô.', en: 'Check the log to see whether 18 is rainy days or dry days.' } }
            ],
            explain: q('Đặt số ngày mưa là 12 trên tổng 30 ngày của tháng 9, ta được tỉ số 12/30.',
              'Place the 12 rainy days over the 30 total days in September to get 12/30.') },

          { id: 'm5rc-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Minh tập ném bóng rổ. Tuần 1 ném 10 quả, vào 7. Tuần 2 ném 100 quả, vào 58. Muốn đoán sức ném của Minh, nên dựa vào tuần nào?', 'Minh practises basketball shots. Week 1: 7 in from 10 shots. Week 2: 58 in from 100 shots. Which week tells you more about how well Minh shoots?'),
            figure: { svg: figA2, alt: q('So sánh hai tuần tập ném bóng rổ: Tuần 1 là 7/10, Tuần 2 là 58/100.', 'Comparing two basketball practice weeks: Week 1 is 7/10, Week 2 is 58/100.') },
            options: [
              { text: q('Tuần 1, vì tỉ số 7/10 lớn hơn', 'Week 1, as the ratio 7/10 is greater'), feedback: q('Tỉ số lớn hơn chưa chắc đáng tin hơn. Nếu Minh ném thêm 10 quả nữa thì có chắc vẫn vào 7 không?', 'A greater ratio is not always more reliable. If Minh took 10 more shots, would 7 surely go in again?') },
              { text: q('Tuần 2, vì Minh ném nhiều lần hơn', 'Week 2, as Minh took more shots'), correct: true, feedback: q('Đúng rồi. Thử 100 lần thì tỉ số ít dao động hơn thử 10 lần.', 'Right. With 100 tries the ratio varies less than with 10.') },
              { text: q('Tuần nào cũng được, vì cùng một người ném', 'Either week, as the same person is shooting'), feedback: q('Cùng một người ném, nhưng số lần ném hai tuần có giống nhau không?', 'It is the same person, but are the numbers of shots the same?') }
            ],
            explain: q('Ném 10 quả thì chỉ một quả may cũng làm tỉ số đổi nhiều. Ném 100 quả, tỉ số ít dao động hơn nên đáng tin hơn.', 'With 10 shots, one lucky shot changes the ratio a lot. With 100 shots the ratio varies less, so you can trust it more.') }
        ],
        mission: q('**Thử ở nhà:** tung một chiếc nắp chai nhựa 20 lần, ghi vạch theo bó 5 cho mặt ngửa và mặt sấp rồi viết tỉ số mặt ngửa trên 20.',
          '**Try at home:** toss a plastic bottle cap 20 times, tally up and down in fives, and write the ratio of up to 20 tosses.')
      },

      /* 7. REVIEW (5 cards) */
      review: {
        cards: [
          { id: 'r-tally', front: q('Khi lặp lại nhiều lần, ghi kết quả thế nào cho dễ đếm?', 'How should we record many repeated trials for easy counting?'),
            back: q('Ghi từng vạch và gom mỗi 5 vạch thành một bó.', 'Mark one tally each time and bundle every 5 tallies.') },
          { id: 'r-ratio', front: q('Tỉ số số lần xuất hiện của một kết quả viết thế nào?', 'How is the ratio of an outcome written?'),
            back: q('Tử số là số lần ra kết quả đó; mẫu số là tổng số lần thử.', 'Numerator is times it occurred; denominator is total trials.') },
          { id: 'r-diff', front: q('Lặp lại cùng một phép thử hai lượt, tỉ số có phải bằng nhau không?', 'If we repeat the same experiment twice, must the ratios match?'),
            back: q('Không nhất thiết. Hai lượt có tỉ số khác nhau là chuyện bình thường.', 'Not always. It is normal for two runs to give different ratios.') },
          { id: 'r-comp', front: q('Muốn so hai bạn có tổng số lần thử khác nhau, ta làm gì?', 'How do we compare two pupils with different total trials?'),
            back: q('Quy hai tỉ số về cùng mẫu số hoặc đổi ra phần trăm rồi so.', 'Convert both ratios to a common denominator or percentages.') },
          { id: 'r-many', front: q('Điều gì xảy ra với tỉ số khi ta tăng số lần thử lên nhiều hơn?', 'What happens to the ratio as we increase the number of trials?'),
            back: q('Tỉ số thường ít dao động hơn, nên đáng tin hơn.', 'The ratio usually varies less, so we can trust it more.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
